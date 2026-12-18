import { createWriteStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import { randomBytes } from 'node:crypto'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { encolar } from './cola.js'
import { iniciarEstudio } from './estudio/servidor.js'
import { medir } from './edit.js'
import { preparar, renderizar } from './procesar.js'
import { ajustar } from './ajustar.js'
import { bajarVideo } from './descarga.js'
import { textoPlan } from './plan_texto.js'
import { DIR_MUSICA, listarMusica } from './musica.js'
import { iniciarServidorSalidas, linkSalida } from './servidor_salidas.js'
import { analizarReferencia, entrenarCarpeta } from './referencia.js'
import { asegurarModos } from './modos.js'
import { guardarImagen, listarImagenes } from './imagenes.js'
import { activo, borrar, elegir, listar, renombrar, resumen } from './estilos.js'

const TOKEN = process.env.TELEGRAM_TOKEN
const DUENOS = (process.env.ALLOWED_CHAT_IDS ?? '').split(',').map((s) => s.trim()).filter(Boolean)
if (!TOKEN) {
  console.error('Falta TELEGRAM_TOKEN en .env')
  process.exit(1)
}

const ROOT = resolve(import.meta.dirname, '..')
const API = `https://api.telegram.org/bot${TOKEN}`
const FILES = `https://api.telegram.org/file/bot${TOKEN}`
const LIMITE_MB = 20 // límite de descarga de la API pública de Telegram (más grande: por link de Drive)

const CACHE = resolve(ROOT, 'work', 'cache')
const RECETA = resolve(ROOT, 'src/recipe.json')
mkdirSync(CACHE, { recursive: true })
const modoReferencia = new Set() // chats que enviaron /referencia
const linksPend = new Map() // id corto → { url, nombre } mientras eliges qué hacer con un link
const pendientes = new Map() // chat → { prep, timer }: plan esperando tu aprobación
const ULTIMOS = resolve(CACHE, 'ultimos.json')
const ultimoVideo = new Map(existsSync(ULTIMOS) ? Object.entries(JSON.parse(readFileSync(ULTIMOS, 'utf8'))).filter(([, r]) => existsSync(r)).map(([c, r]) => [Number(c), { ruta: r }]) : [])
const guardarUltimos = () => writeFileSync(ULTIMOS, JSON.stringify(Object.fromEntries([...ultimoVideo].map(([c, v]) => [c, v.ruta]))))

// Borra un video en caché solo si ya nadie lo usa (ni como "último" ni en un plan pendiente).
function liberar(ruta) {
  if (!ruta || !ruta.startsWith(CACHE)) return
  const enUso = [...ultimoVideo.values()].some((v) => v.ruta === ruta) || [...pendientes.values()].some((p) => p.prep.entrada === ruta)
  if (!enUso) rm(ruta, { force: true }).catch(() => {})
}
function soltarPendiente(chat) {
  const p = pendientes.get(chat)
  if (!p) return
  clearTimeout(p.timer)
  pendientes.delete(chat)
  rm(p.prep.dir, { recursive: true, force: true }).catch(() => {})
  liberar(p.prep.entrada)
}

async function tg(metodo, cuerpo) {
  const r = await fetch(`${API}/${metodo}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(metodo === 'getUpdates' ? 45_000 : 60_000), // evita colgarse si se cae la red
  })
  const j = await r.json()
  if (!j.ok) throw new Error(`${metodo}: ${j.description}`)
  return j.result
}

const decir = (chat_id, text) => tg('sendMessage', { chat_id, text })

async function descargar(file_id, destino) {
  const { file_path } = await tg('getFile', { file_id })
  const r = await fetch(`${FILES}/${file_path}`)
  if (!r.ok) throw new Error(`descarga falló (${r.status})`)
  await pipeline(Readable.fromWeb(r.body), createWriteStream(destino))
}

async function enviarVideo(chat_id, ruta, como = 'video') {
  const form = new FormData()
  form.set('chat_id', String(chat_id))
  const blob = new Blob([readFileSync(ruta)], { type: 'video/mp4' })
  let metodo = 'sendVideo'
  if (como === 'documento') {
    metodo = 'sendDocument'
    form.set('document', blob, 'editado.mp4')
  } else {
    const m = await medir(ruta)
    form.set('supports_streaming', 'true')
    form.set('width', String(m.width))
    form.set('height', String(m.height))
    form.set('duration', String(m.duration))
    form.set('video', blob, 'editado.mp4')
  }
  const r = await fetch(`${API}/${metodo}`, { method: 'POST', body: form, signal: AbortSignal.timeout(180_000) })
  const j = await r.json()
  if (!j.ok) throw new Error(`${metodo}: ${j.description}`)
}

function descargarLink(url, nombre) {
  return new Promise((ok, fail) => {
    const cookies = process.env.YTDLP_COOKIES_BROWSER ? ['--cookies-from-browser', process.env.YTDLP_COOKIES_BROWSER] : []
    const p = spawn('yt-dlp', [...cookies, '-f', 'bv*[height<=1080]+ba/b[height<=1080]', '--merge-output-format', 'mp4', '--no-playlist', '-o', resolve(ROOT, 'references', `${nombre}.%(ext)s`), url])
    let err = ''
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => {
      if (c === 0) return ok()
      const ultimo = err.split('\n').filter(Boolean).pop() ?? ''
      const ig = /instagram/i.test(url) && /login|cookies|rate-limit|empty media|not available|private/i.test(err)
      fail(new Error(ig ? 'Instagram no me dejó bajar ese video (pide sesión o es privado). Alternativa: graba la pantalla mientras lo ves y mándame esa grabación como referencia con /referencia.' : `no pude descargar el link: ${ultimo}`))
    })
  })
}

function videoDe(msg) {
  if (msg.video) return msg.video
  if (msg.document?.mime_type?.startsWith('video/')) return msg.document
  return null
}

async function manejar(msg) {
  const chat = msg.chat.id
  if (DUENOS.length && !DUENOS.includes(String(chat))) return
  const texto = msg.text?.trim()

  if (texto === '/start' || texto === '/ayuda') {
    return decir(chat, `Tu ID de chat es ${chat}.

✂️ EDITAR: mándame el video como archivo (hasta 20 MB) o pega un link de Google Drive/Dropbox (sin límite de tamaño) y toca «Editar este video». Te muestro el plan, lo apruebas o me dices qué cambiar, y renderizo.

🎨 ESTILOS: /estilos para elegir cómo edito. Pega un link de Instagram/YouTube (o manda un video tras /referencia) y toca «Aprender su estilo» para crear uno nuevo; escribe un nombre junto al link para ponérselo.
/estilo <nombre> · /nombre <id> <nuevo> · /borrar <id> · /reeditar <nombre> (rehace tu último video con otro estilo)

✨ Al ver el plan puedes pedirme cosas como «pon los títulos detrás de mí», «sube los subtítulos», «sin música», «quita el zoom del 0:12».

🎵 MÚSICA: mándame audios (mp3, m4a…) y los guardo en la biblioteca. /musica para verla.
⚙️ /aprobacion on|off · /cancelar · /receta`)
  }
  if (texto?.startsWith('/entrenar')) {
    const [, ruta, ...resto] = texto.split(/\s+/)
    if (!ruta) return decir(chat, 'Uso: /entrenar <carpeta> [prefijo]\nEj: /entrenar ~/Desktop/referencias Camilo\nEstudio cada video de esa carpeta (hasta 10) y guardo un estilo por cada uno. Luego eliges con /estilos.')
    const carpeta = resolve(ruta.replace(/^~/, process.env.HOME))
    return encolar(async () => {
      const dir = resolve(ROOT, 'work', `entreno-${Date.now()}`)
      await mkdir(dir, { recursive: true })
      try {
        const es = await entrenarCarpeta({ carpeta, prefijo: resto.join(' '), dir, avisar: (m) => decir(chat, m).catch(() => {}) })
        await decir(chat, `Guardé ${es.length} estilos:\n\n${es.map((e) => `• ${e.id} — ${e.descripcion}`).join('\n')}\n\n/estilo <id> para elegir con cuál edito.`)
      } finally {
        await rm(dir, { recursive: true, force: true })
      }
    })
  }
  if (texto?.startsWith('/nombre')) {
    const [, id, ...resto] = texto.split(/\s+/)
    if (!id || !resto.length) return decir(chat, 'Uso: /nombre <id actual> <nombre nuevo>\nEj: /nombre presets-antes-despues Ritmo rápido\n(los ids salen en /estilos)')
    try {
      const e = renombrar(id, resto.join(' '))
      return decir(chat, `Listo. Ahora se llama "${e.nombre}" (id: ${e.id}).`)
    } catch (err) {
      return decir(chat, `${err.message}. Mira /estilos.`)
    }
  }
  if (texto?.startsWith('/borrar')) {
    const id = texto.split(/\s+/)[1]
    if (!id) return decir(chat, 'Uso: /borrar <id>')
    try {
      return decir(chat, `Borré el estilo "${borrar(id).nombre}".`)
    } catch (err) {
      return decir(chat, `${err.message}. Mira /estilos.`)
    }
  }
  if (texto?.startsWith('/reeditar')) {
    const v = ultimoVideo.get(chat)
    if (!v) return decir(chat, 'Aún no tengo un video tuyo guardado. Mándalo (o pega un link de Drive).')
    const id = texto.split(/\s+/).slice(1).join(' ')
    if (id) {
      try {
        elegir(id)
      } catch (err) {
        return decir(chat, `${err.message}. Mira /estilos.`)
      }
    }
    return encolar(() => editarVideo(chat, v))
  }
  if (texto === '/estilos' || texto === '/menu') {
    const lista = listar()
    const a = activo()
    if (!lista.length) return decir(chat, 'Aún no hay estilos. Pega un link (Instagram, YouTube…) o usa /referencia y mándame un video.')
    const botones = lista.map((e) => [{ text: `${a?.id === e.id ? '✅ ' : ''}${e.nombre}`, callback_data: `e:${e.id}`.slice(0, 64) }])
    botones.push([{ text: a ? 'Volver al estilo base' : '✅ Estilo base', callback_data: 'e:base' }])
    return tg('sendMessage', { chat_id: chat, text: `Elige cómo quieres que edite (activo: ${a ? a.nombre : 'base'}):\n\n${lista.map((e) => `• ${e.nombre}: ${e.descripcion}`).join('\n\n')}`, reply_markup: { inline_keyboard: botones } })
  }
  if (texto?.startsWith('/estilo')) {
    const id = texto.split(/\s+/)[1]
    if (!id) {
      const a = activo()
      return decir(chat, a ? `Estilo activo:\n${resumen(a)}` : 'Estilo activo: base (sin referencia). /estilos para ver los guardados.')
    }
    try {
      const e = elegir(id)
      return decir(chat, e ? `Listo. Desde ahora edito con:\n${resumen(e)}` : 'Listo. Vuelvo al estilo base.')
    } catch (e) {
      return decir(chat, `${e.message}. Mira /estilos.`)
    }
  }
  if (texto === '/cancelar') {
    const hay = pendientes.has(chat)
    soltarPendiente(chat)
    return decir(chat, hay ? 'Plan cancelado.' : 'No había ningún plan pendiente.')
  }
  if (texto?.startsWith('/aprobacion')) {
    const v = texto.split(/\s+/)[1]
    const receta = JSON.parse(readFileSync(RECETA, 'utf8'))
    if (v === 'on' || v === 'off') {
      receta.aprobacion = v === 'on'
      writeFileSync(RECETA, JSON.stringify(receta, null, 2))
    }
    return decir(chat, `Aprobación del plan: ${receta.aprobacion === false ? 'APAGADA (edito directo)' : 'ENCENDIDA (te muestro el plan antes de renderizar)'}.\n/aprobacion on · /aprobacion off`)
  }
  if (texto === '/musica') {
    const l = listarMusica()
    return decir(chat, l.length ? `Biblioteca de música (${l.length}):\n${l.map((f) => `• ${f}`).join('\n')}\n\nMándame más audios para agregar. La música se usa en los estilos que la traen (Dinámico, Impacto) o cuando dices «pon música» al ver el plan; baja sola cuando hablas.` : 'Aún no hay música. Mándame audios (mp3, m4a, wav) con música libre de derechos y los guardo. Sin pistas no se pone música.')
  }
  if (texto === '/receta') {
    return decir(chat, readFileSync(resolve(ROOT, 'src/recipe.json'), 'utf8'))
  }
  if (texto === '/referencia') {
    modoReferencia.add(chat)
    return decir(chat, 'Listo. Envíame el video de referencia (idealmente el original y el ya editado, uno tras otro).')
  }

  const link = texto?.match(/https?:\/\/\S+/)?.[0]
  if (link) {
    const id = randomBytes(3).toString('hex')
    linksPend.set(id, { url: link, nombre: texto.replace(link, '').trim() || null })
    if (linksPend.size > 50) linksPend.delete(linksPend.keys().next().value)
    return tg('sendMessage', {
      chat_id: chat,
      text: '¿Qué hago con este link?',
      reply_markup: { inline_keyboard: [[{ text: '✂️ Editar este video', callback_data: `l:e:${id}` }], [{ text: '🎨 Aprender su estilo (referencia)', callback_data: `l:r:${id}` }]] },
    })
  }

  // audios → biblioteca de música
  const audio = msg.audio ?? (msg.document?.mime_type?.startsWith('audio/') ? msg.document : null)
  if (audio) {
    const nombre = (audio.file_name ?? `${audio.title ?? 'pista'}.mp3`).replace(/[^\w.\- ()áéíóúñÁÉÍÓÚÑ]/g, '_')
    mkdirSync(DIR_MUSICA, { recursive: true })
    await descargar(audio.file_id, resolve(DIR_MUSICA, nombre))
    return decir(chat, `Guardé «${nombre}» en la biblioteca de música (${listarMusica().length} en total).`)
  }

  const foto = msg.photo?.at(-1) ?? (msg.document?.mime_type?.startsWith('image/') ? msg.document : null)
  if (foto) {
    // fotos → biblioteca de imágenes (el pie de foto las describe para que el editor sepa cuándo usarlas)
    const tmp = resolve(ROOT, 'work', `foto-${Date.now()}.jpg`)
    await descargar(foto.file_id, tmp)
    const desc = (msg.caption ?? '').trim()
    guardarImagen(readFileSync(tmp), { descripcion: desc })
    await rm(tmp, { force: true })
    return decir(chat, `Guardé la foto en la biblioteca de imágenes (${listarImagenes().length} en total).${desc ? '' : ' Tip: mándala con un pie de foto que diga qué es («mi logo», «foto del local») y la uso cuando la nombres en el video.'}`)
  }

  const v = videoDe(msg)
  if (!v) return texto && !texto.startsWith('/') ? corregir(chat, texto) : undefined

  if (v.file_size > LIMITE_MB * 1024 * 1024) {
    return decir(chat, `Ese video pesa ${(v.file_size / 1048576).toFixed(0)} MB y Telegram solo me deja descargar hasta ${LIMITE_MB} MB.\n\nSin límite: súbelo a Google Drive (o Dropbox), compártelo como «Cualquier persona con el enlace» y pégame el link aquí. Lo bajo en calidad original.`)
  }

  if (modoReferencia.has(chat)) {
    modoReferencia.delete(chat)
    const destino = resolve(ROOT, 'references', `${Date.now()}.mp4`)
    await descargar(v.file_id, destino)
    return encolar(() => aprenderEstilo(chat, destino, 'video enviado'))
  }

  // un video a la vez: el render usa todo el procesador
  return encolar(() => editarVideo(chat, { file_id: v.file_id }))
}

// Texto libre: si hay un plan esperando, es una corrección («sube los subtítulos», «quita el zoom del 0:12»…).
async function corregir(chat, texto) {
  const p = pendientes.get(chat)
  if (!p) return decir(chat, 'Mándame un video como archivo, o pega un link de Drive/Dropbox para editarlo. /ayuda para ver todo.')
  return encolar(async () => {
    await decir(chat, 'Entendido, ajusto el plan…')
    try {
      const mensaje = await ajustar(p.prep, texto, (m) => decir(chat, m).catch(() => {}))
      await decir(chat, mensaje)
    } catch (e) {
      await decir(chat, `No pude aplicar ese cambio (${e.message}). Dímelo de otra forma o toca Aprobar.`)
    }
    return mostrarPlan(chat, p.prep)
  })
}

async function boton(q) {
  const chat = q.message?.chat.id
  if (DUENOS.length && !DUENOS.includes(String(chat))) return
  const [tipo, a, b] = q.data.split(':')
  await tg('answerCallbackQuery', { callback_query_id: q.id }).catch(() => {})
  if (tipo === 'e') {
    try {
      const e = elegir(q.data.slice(2))
      const hayVideo = ultimoVideo.has(chat)
      return tg('sendMessage', {
        chat_id: chat,
        text: e ? `Listo. Edito con "${e.nombre}":\n${resumen(e)}\n\nMándame tu video como archivo o un link de Drive${hayVideo ? ', o rehago el último ahora' : ''}.` : 'Listo. Vuelvo al estilo base.',
        ...(hayVideo ? { reply_markup: { inline_keyboard: [[{ text: '🔁 Rehacer mi último video así', callback_data: 'r:1' }]] } } : {}),
      })
    } catch (err) {
      return decir(chat, err.message)
    }
  }
  if (tipo === 'r') {
    const v = ultimoVideo.get(chat)
    if (!v) return decir(chat, 'No tengo tu último video. Mándalo otra vez.')
    return encolar(() => editarVideo(chat, v))
  }
  if (tipo === 'l') {
    const l = linksPend.get(b)
    if (!l) return decir(chat, 'Ese link ya venció. Pégalo otra vez.')
    linksPend.delete(b)
    if (a === 'e') return encolar(() => editarVideo(chat, { url: l.url }))
    return encolar(async () => {
      await decir(chat, 'Descargando la referencia del link…')
      const nombre = `ref-${Date.now()}`
      const ruta = resolve(ROOT, 'references', `${nombre}.mp4`)
      try {
        await descargarLink(l.url, nombre)
      } catch (e) {
        return decir(chat, e.message)
      }
      modoReferencia.delete(chat)
      return aprenderEstilo(chat, ruta, l.url, l.nombre)
    })
  }
  if (tipo === 'a') {
    const p = pendientes.get(chat)
    if (!p) return decir(chat, 'No hay ningún plan pendiente. Mándame un video.')
    if (a === 'no') {
      soltarPendiente(chat)
      return decir(chat, 'Plan cancelado. Cuando quieras, mándame otro video.')
    }
    clearTimeout(p.timer)
    pendientes.delete(chat)
    return encolar(() => renderYEnviar(chat, p.prep))
  }
}


async function aprenderEstilo(chat, video, fuente, nombre = null) {
  const dir = resolve(ROOT, 'work', `ref-${Date.now()}`)
  await mkdir(dir, { recursive: true })
  try {
    await decir(chat, 'Estudiando la referencia: cortes, subtítulos, ritmo y tipo de efectos… (1-2 min)')
    const e = await analizarReferencia({ video, dir, fuente, nombre })
    elegir(e.id)
    await decir(chat, `Aprendí este estilo y quedó ACTIVO:\n\n${resumen(e)}\n\nCortes medidos: ${e.medidas.cortes_por_minuto} por minuto.\nMándame tu video y lo edito así. /estilo base para volver al original, /estilos para ver todos.`)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

// Consigue el video en disco (Telegram, link o el último que ya tenía) y lo deja en caché para /reeditar.
async function obtenerEntrada(chat, fuente) {
  if (fuente.ruta && existsSync(fuente.ruta)) return fuente.ruta
  const ruta = resolve(CACHE, `${chat}-${Date.now()}.mp4`)
  if (fuente.url) {
    await decir(chat, 'Bajando el video del link en calidad original…')
    await bajarVideo(fuente.url, ruta)
  } else await descargar(fuente.file_id, ruta)
  const previo = ultimoVideo.get(chat)
  ultimoVideo.set(chat, { ruta })
  guardarUltimos()
  if (previo) liberar(previo.ruta)
  return ruta
}

async function mostrarPlan(chat, prep) {
  return tg('sendMessage', {
    chat_id: chat,
    text: textoPlan(prep),
    reply_markup: { inline_keyboard: [[{ text: '✅ Aprobar y renderizar', callback_data: 'a:ok' }], [{ text: '❌ Cancelar', callback_data: 'a:no' }]] },
  })
}

async function editarVideo(chat, fuente) {
  soltarPendiente(chat)
  const dir = resolve(ROOT, 'work', String(Date.now()))
  await mkdir(dir, { recursive: true })
  let prep
  try {
    await decir(chat, 'Recibido. Preparo el plan de edición…')
    const entrada = await obtenerEntrada(chat, fuente)
    prep = await preparar({ entrada, dir, avisar: (m) => decir(chat, m).catch(() => {}) })
  } catch (e) {
    await rm(dir, { recursive: true, force: true })
    throw e
  }
  if (prep.receta.aprobacion === false) return renderYEnviar(chat, prep)
  const timer = setTimeout(() => soltarPendiente(chat), 2 * 3600_000) // si no apruebas en 2 h, se descarta
  pendientes.set(chat, { prep, timer })
  return mostrarPlan(chat, prep)
}

async function renderYEnviar(chat, prep) {
  const salida = resolve(prep.dir, 'salida.mp4')
  try {
    const r = await renderizar(prep, { salida, avisar: (m) => decir(chat, m).catch(() => {}), nombre: 'editado' })
    console.log('enviando', r.resumen, 'crf', r.crf)
    await enviarVideo(chat, salida, r.enviarComo)
    const x = r.resumen
    const partes = [
      x.cortes ? `${x.cortes.ahorro} s recortados` : null,
      `${x.subtitulos} bloques de subtítulos`,
      `${x.zooms} zooms`,
      `${x.sonidos} sonidos`,
      `${x.transiciones} transiciones`,
      `${x.titulos} títulos`,
      x.graficos ? `${x.graficos} gráficos` : null,
      x.imagenes ? `${x.imagenes} imágenes` : null,
      x.musica ? `música (${x.musica})` : null,
    ].filter(Boolean)
    await decir(chat, `Listo ✅ (estilo: ${r.estilo ?? 'base'}) ${partes.join(', ')}.${r.plan.origen === 'respaldo' ? '\n(No pude interpretar el contenido, usé el plan básico.)' : ''}`)
    if (r.revision?.length) await decir(chat, `🔎 Me revisé antes de entregar y corregí: ${r.revision.join('; ')}.`)
    if (r.completa) {
      const mb = (statSync(r.completa).size / 1048576).toFixed(0)
      await decir(chat, `⚠️ Telegram solo deja enviar hasta 50 MB, así que ese video va más liviano.\nLa versión COMPLETA (${mb} MB, calidad original) quedó en tu Mac: ${r.completa}\nDesde el iPhone, en el mismo Wi-Fi: ${linkSalida(r.completa)}`)
    }
  } finally {
    await rm(prep.dir, { recursive: true, force: true })
    liberar(prep.entrada)
  }
}

asegurarModos()
iniciarServidorSalidas()
iniciarEstudio()
let offset = 0
setInterval(() => {}, 60_000) // mantiene vivo el proceso aunque la red se caiga un rato
console.log('Bot de edición activo. Esperando mensajes…')
for (;;) {
  try {
    const updates = await tg('getUpdates', { offset, timeout: 30, allowed_updates: ['message', 'callback_query'] })
    for (const u of updates) {
      offset = u.update_id + 1
      if (u.callback_query) {
        boton(u.callback_query).catch((e) => {
          console.error(e)
          const c = u.callback_query.message?.chat.id
          if (c) decir(c, `Error: ${e.message}`).catch(() => {})
        })
        continue
      }
      if (!u.message) continue
      manejar(u.message).catch((e) => {
        console.error(e)
        decir(u.message.chat.id, `Error: ${e.message}`).catch(() => {})
      })
    }
  } catch (e) {
    console.error('polling:', e.message)
    await new Promise((r) => setTimeout(r, 5000))
  }
}
