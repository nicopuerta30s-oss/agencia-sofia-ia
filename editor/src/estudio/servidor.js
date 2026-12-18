import { createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { randomBytes } from 'node:crypto'
import { pipeline } from 'node:stream/promises'
import { basename, extname, resolve } from 'node:path'
import { encolar, trabajosEnCola } from '../cola.js'
import { preparar, renderizar } from '../procesar.js'
import { editarConPlan } from '../edit.js'
import { FUENTES } from '../fuentes.js'
import { ajustar } from '../ajustar.js'
import { bajarVideo } from '../descarga.js'
import { textoPlan } from '../plan_texto.js'
import { DIR_MUSICA, listarMusica } from '../musica.js'
import { guardarImagen, listarImagenes } from '../imagenes.js'
import { analizarReferencia } from '../referencia.js'
import { activo, borrar, elegir, listar, renombrar, resumen } from '../estilos.js'
import { asegurarModos } from '../modos.js'

const ROOT = resolve(import.meta.dirname, '..', '..')
const WORK = resolve(ROOT, 'work', 'estudio')
const SALIDAS = resolve(ROOT, 'salidas')
const PUBLICO = resolve(import.meta.dirname, 'index.html')
const ENV = resolve(ROOT, '.env')
export const PUERTO = Number(process.env.ESTUDIO_PORT ?? 3989) // el 3000 es de otra app, 3987/3988 son de este proyecto
mkdirSync(WORK, { recursive: true })
mkdirSync(SALIDAS, { recursive: true })

const trabajos = new Map()
const MIME = { '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg' }

// ── utilidades HTTP ──
const json = (res, codigo, cuerpo) => {
  res.writeHead(codigo, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(JSON.stringify(cuerpo))
}
async function cuerpoJSON(req) {
  const trozos = []
  let n = 0
  for await (const t of req) {
    n += t.length
    if (n > 1_000_000) throw new Error('cuerpo demasiado grande')
    trozos.push(t)
  }
  return trozos.length ? JSON.parse(Buffer.concat(trozos).toString('utf8')) : {}
}
async function guardarCuerpo(req, destino) {
  await pipeline(req, createWriteStream(destino)) // en streaming: no importa el tamaño del video
}
function enviarArchivo(req, res, ruta, { descargar = null } = {}) {
  if (!existsSync(ruta)) return json(res, 404, { error: 'no existe' })
  const { size } = statSync(ruta)
  const tipo = MIME[extname(ruta).toLowerCase()] ?? 'application/octet-stream'
  const cab = { 'content-type': tipo, 'accept-ranges': 'bytes', ...(descargar ? { 'content-disposition': `attachment; filename="${descargar}"` } : {}) }
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '')
  if (m) {
    const a = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]))
    const b = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1
    res.writeHead(206, { ...cab, 'content-range': `bytes ${a}-${b}/${size}`, 'content-length': b - a + 1 })
    return createReadStream(ruta, { start: a, end: b }).pipe(res)
  }
  res.writeHead(200, { ...cab, 'content-length': size })
  createReadStream(ruta).pipe(res)
}

// ── trabajos ──
function nuevoTrabajo(nombre) {
  const id = randomBytes(5).toString('hex')
  const dir = resolve(WORK, id)
  mkdirSync(dir, { recursive: true })
  const t = { id, dir, nombre: nombre.slice(0, 80), estado: 'subiendo', mensajes: [], creado: Date.now(), oyentes: new Set(), prep: null, salida: null, error: null, revision: [], estiloId: undefined }
  trabajos.set(id, t)
  return t
}
function avisar(t, m) {
  t.mensajes.push({ t: Date.now(), m })
  if (t.mensajes.length > 60) t.mensajes.shift()
  emitir(t)
}
function emitir(t) {
  for (const r of t.oyentes) r.write(`data: ${Date.now()}\n\n`)
}
const cambiar = (t, estado) => {
  t.estado = estado
  emitir(t)
}

function empezar(t, entrada) {
  t.entrada = entrada
  cambiar(t, 'en-cola')
  encolar(async () => {
    try {
      cambiar(t, 'preparando')
      t.prep = await preparar({ entrada, dir: t.dir, avisar: (m) => avisar(t, m), estiloId: t.estiloId })
      cambiar(t, 'plan')
    } catch (e) {
      t.error = e.message
      avisar(t, `Error: ${e.message}`)
      cambiar(t, 'error')
    }
  })
}

// Comparación: el mismo video editado con cada estilo, para elegir viéndolos.
// La transcripción y los silencios se hacen una sola vez; la dirección (Claude mirando el video) corre en paralelo por estilo.
function empezarComparacion(t, entrada, ids) {
  t.entrada = entrada
  const todos = listar()
  const elegidos = (ids?.length ? ids.map((id) => todos.find((e) => e.id === id)).filter(Boolean) : todos).slice(0, 10)
  t.variantes = elegidos.map((e, i) => ({ i, id: e.id, nombre: e.nombre, estado: 'pendiente', prep: null, previa: null, error: null, dir: resolve(t.dir, `v${i}`) }))
  cambiar(t, 'en-cola')
  encolar(async () => {
    try {
      cambiar(t, 'comparando')
      const vs = t.variantes
      let cadena = Promise.resolve()
      const previa = (v) => {
        cadena = cadena.then(async () => {
          try {
            v.estado = 'renderizando'
            emitir(t)
            mkdirSync(v.dir, { recursive: true })
            const r = v.prep.receta
            const salida = resolve(v.dir, 'previa.mp4')
            await editarConPlan({ entrada, salida, dir: v.dir, receta: r, palabras: v.prep.palabras, plan: v.prep.plan, cortes: v.prep.cortes, crf: 30, previa: true })
            v.previa = salida
            v.estado = 'lista'
          } catch (e) {
            v.estado = 'error'
            v.error = e.message
            console.error('previa falló:', e.message)
          }
          emitir(t)
        })
      }
      const dirigir1 = async (v, base) => {
        mkdirSync(v.dir, { recursive: true })
        v.estado = 'dirigiendo'
        emitir(t)
        try {
          v.prep = await preparar({ entrada, dir: v.dir, estiloId: v.id, base, avisar: (m) => avisar(t, `${v.nombre}: ${m}`) })
        } catch (e) {
          v.estado = 'error'
          v.error = e.message
          emitir(t)
          return null
        }
        previa(v)
        return v.prep
      }
      avisar(t, 'Transcribiendo y buscando los cortes…')
      const base = await dirigir1(vs[0], null)
      if (!base) throw new Error(vs[0].error)
      const resto = vs.slice(1)
      await Promise.all(Array.from({ length: Math.min(3, resto.length) }, async () => {
        while (resto.length) await dirigir1(resto.shift(), base)
      }))
      await cadena
      avisar(t, 'Listo: elige la versión que más te guste.')
      cambiar(t, 'comparar')
    } catch (e) {
      t.error = e.message
      avisar(t, `Error: ${e.message}`)
      cambiar(t, 'error')
    }
  })
}

const lanzar = (t, entrada) => (t.modo === 'comparar' ? empezarComparacion(t, entrada, t.idsComparar) : empezar(t, entrada))
const aplicarModo = (t, v, ids) => {
  t.modo = v === 'comparar' ? 'comparar' : 'uno'
  t.idsComparar = ids
  t.estiloId = v === 'comparar' || v === 'activo' ? undefined : v ?? ''
}

const CATEGORIAS = ['zooms', 'sfx', 'transiciones', 'titulos', 'graficos', 'imagenes']

// Lo que ve la interfaz: el plan como línea de tiempo + lo que el editor entendió.
function vista(t) {
  const base = { id: t.id, nombre: t.nombre, estado: t.estado, error: t.error, mensajes: t.mensajes.slice(-12).map((x) => x.m), revision: t.revision, creado: t.creado }
  if (t.salida) base.resultado = { mb: Math.round(statSync(t.salida).size / 104857.6) / 10, nombre: basename(t.salida) }
  if (t.variantes) {
    base.variantes = t.variantes.map((v) => {
      const p = v.prep?.plan
      return {
        i: v.i, id: v.id, nombre: v.nombre, estado: v.estado, error: v.error, lista: Boolean(v.previa),
        resumen: p ? { zooms: p.zooms.length, titulos: p.titulos.length, graficos: (p.graficos ?? []).length, imagenes: (p.imagenes ?? []).length, sonidos: p.sfx.length, transiciones: p.transiciones.length, cortes: v.prep.cortes?.ahorro ?? 0, subtitulos: `${v.prep.receta.subtitulos.palabras_por_bloque} palabra(s), ${v.prep.receta.subtitulos.estilo.peso}`, letra: FUENTES[v.prep.receta.subtitulos.estilo.fuente]?.nombre ?? 'Helvetica Neue', animacion: v.prep.receta.subtitulos.estilo.animacion ?? 'suave', letraTitulo: FUENTES[v.prep.receta.subtitulos.estilo.fuente_titulo]?.nombre ?? null, animTitulo: v.prep.receta.subtitulos.estilo.animacion_titulo ?? 'mascara' } : null,
      }
    })
  }
  const prep = t.prep
  if (!prep) return base
  const p = prep.plan
  const el = []
  p.zooms.forEach((z, i) => el.push({ cat: 'zooms', i, t: z.t, dur: z.dur, etiqueta: `Zoom ×${z.fuerza.toFixed(2)}` }))
  p.sfx.forEach((s, i) => el.push({ cat: 'sfx', i, t: s.t, dur: 0.4, etiqueta: `Sonido ${s.tipo}` }))
  p.transiciones.forEach((x, i) => el.push({ cat: 'transiciones', i, t: x.t, dur: 0.5, etiqueta: 'Transición' }))
  p.titulos.forEach((x, i) => el.push({ cat: 'titulos', i, t: x.t, dur: x.dur, etiqueta: `Título «${x.texto}»` }))
  ;(p.graficos ?? []).forEach((g, i) => el.push({ cat: 'graficos', i, t: g.t, dur: g.dur, etiqueta: `${g.tipo}: ${g.tipo === 'lista' ? g.items.join(' / ') : g.tipo === 'barras' ? g.datos.map((d) => `${d.etiqueta} ${d.valor}`).join(' / ') : g.texto || 'señalador'}` }))
  ;(p.imagenes ?? []).forEach((im, i) => el.push({ cat: 'imagenes', i, t: im.t, dur: im.dur, etiqueta: `Foto ${im.modo === 'completa' ? 'completa' : 'tarjeta'}: ${im.archivo || im.consulta}`, miniatura: true }))
  const r = prep.receta
  return {
    ...base,
    plan: {
      duracion: prep.duracion,
      original: prep.info.segundos,
      resolucion: `${prep.info.width}×${prep.info.height}`,
      hdr: prep.info.hdr,
      estilo: prep.estilo?.nombre ?? 'Base',
      cortes: prep.cortes ? { ahorro: prep.cortes.ahorro, pausas: prep.cortes.pausas, repetidos: prep.cortes.quitadas } : null,
      entendido: p.entendido ?? null,
      origen: p.origen,
      efectos: r.efectos,
      subtitulos: { activos: r.subtitulos.activos, palabras: r.subtitulos.palabras_por_bloque, ...r.subtitulos.estilo },
      elementos: el.sort((a, b) => a.t - b.t),
      texto: textoPlan(prep),
    },
  }
}

function limpiarViejos() {
  const limite = Date.now() - 3 * 86_400_000
  for (const d of readdirSync(WORK)) {
    const r = resolve(WORK, d)
    if (statSync(r).mtimeMs < limite) rmSync(r, { recursive: true, force: true })
  }
}

function estado() {
  const a = activo()
  return {
    estilos: listar().map((e) => ({ id: e.id, nombre: e.nombre, descripcion: e.descripcion, modo: e.modo ?? null, resumen: resumen(e), activo: a?.id === e.id })),
    musica: listarMusica(),
    imagenes: listarImagenes(),
    pexels: Boolean(process.env.PEXELS_API_KEY),
    enCola: trabajosEnCola(),
    trabajos: [...trabajos.values()].sort((a, b) => b.creado - a.creado).slice(0, 30).map((t) => ({ id: t.id, nombre: t.nombre, estado: t.estado, creado: t.creado })),
    resultados: readdirSync(SALIDAS).filter((f) => f.endsWith('.mp4')).map((f) => ({ nombre: f, mb: Math.round(statSync(resolve(SALIDAS, f)).size / 104857.6) / 10, fecha: statSync(resolve(SALIDAS, f)).mtimeMs })).sort((a, b) => b.fecha - a.fecha).slice(0, 20),
  }
}

function guardarEnv(clave, valor) {
  const lineas = existsSync(ENV) ? readFileSync(ENV, 'utf8').split('\n') : []
  const i = lineas.findIndex((l) => l.startsWith(`${clave}=`))
  const nueva = `${clave}=${valor}`
  if (i >= 0) lineas[i] = nueva
  else lineas.push(nueva)
  writeFileSync(ENV, lineas.filter((l, k) => l || k < lineas.length - 1).join('\n').replace(/\n*$/, '\n'))
  process.env[clave] = valor
}

const seguro = (s) => String(s ?? '').replace(/[^\w.\- ()áéíóúñÁÉÍÓÚÑ]/g, '_').slice(0, 100)

async function manejar(req, res) {
  const url = new URL(req.url, 'http://x')
  const ruta = url.pathname
  const m = req.method

  if (m === 'GET' && (ruta === '/' || ruta === '/index.html')) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })
    return res.end(readFileSync(PUBLICO))
  }
  if (m === 'GET' && ruta === '/api/estado') return json(res, 200, estado())

  // subir un video (cualquier tamaño) o pegar un link
  if (m === 'POST' && ruta === '/api/trabajos') {
    const nombre = seguro(url.searchParams.get('nombre') || 'video')
    const t = nuevoTrabajo(nombre)
    aplicarModo(t, url.searchParams.get('estilo') ?? 'comparar', (url.searchParams.get('ids') ?? '').split(',').filter(Boolean))
    const destino = resolve(t.dir, `entrada${extname(nombre) || '.mov'}`)
    await guardarCuerpo(req, destino)
    lanzar(t, destino)
    return json(res, 200, { id: t.id })
  }
  if (m === 'POST' && ruta === '/api/trabajos/enlace') {
    const { url: enlace, estilo = 'comparar', ids = [] } = await cuerpoJSON(req)
    if (!/^https?:\/\//.test(enlace ?? '')) return json(res, 400, { error: 'pega un link que empiece por http' })
    const t = nuevoTrabajo(enlace.replace(/^https?:\/\//, '').slice(0, 50))
    aplicarModo(t, estilo, ids)
    cambiar(t, 'descargando')
    avisar(t, 'Bajando el video del link en calidad original…')
    const destino = resolve(t.dir, 'entrada.mp4')
    bajarVideo(enlace, destino).then(() => lanzar(t, destino)).catch((e) => {
      t.error = e.message
      avisar(t, `Error: ${e.message}`)
      cambiar(t, 'error')
    })
    return json(res, 200, { id: t.id })
  }

  const mt = /^\/api\/trabajos\/([0-9a-f]{10})(?:\/(\w+)(?:\/(\d+))?)?$/.exec(ruta)
  if (mt) {
    const t = trabajos.get(mt[1])
    if (!t) return json(res, 404, { error: 'ese trabajo ya no existe' })
    const accion = mt[2]
    if (m === 'GET' && !accion) return json(res, 200, vista(t))
    if (m === 'GET' && accion === 'eventos') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' })
      res.write('retry: 2000\n\n')
      t.oyentes.add(res)
      req.on('close', () => t.oyentes.delete(res))
      return
    }
    if (m === 'GET' && accion === 'previa') return enviarArchivo(req, res, t.variantes?.[Number(mt[3])]?.previa ?? '')
    if (m === 'GET' && accion === 'video') return enviarArchivo(req, res, t.salida)
    if (m === 'GET' && accion === 'descargar') return enviarArchivo(req, res, t.salida, { descargar: `${t.nombre.replace(/\.[^.]+$/, '')}-editado.mp4` })
    if (m === 'GET' && accion === 'foto') return enviarArchivo(req, res, t.prep?.plan.imagenes?.[Number(mt[3])]?.ruta ?? '')

    if (m === 'POST' && ['ajustar', 'eliminar', 'efectos', 'aprobar', 'cancelar', 'rehacer', 'elegir', 'volver'].includes(accion)) {
      const cuerpo = await cuerpoJSON(req)
      if (accion === 'cancelar') {
        await rm(t.dir, { recursive: true, force: true })
        trabajos.delete(t.id)
        return json(res, 200, { ok: true })
      }
      if (accion === 'elegir') {
        const v = t.variantes?.[Number(cuerpo.i)]
        if (!v?.prep) return json(res, 409, { error: 'esa versión no está lista' })
        t.prep = v.prep
        t.estiloId = v.id
        cambiar(t, 'plan')
        return json(res, 200, vista(t))
      }
      if (accion === 'volver') {
        if (!t.variantes) return json(res, 409, { error: 'no hay comparación' })
        t.prep = null
        cambiar(t, 'comparar')
        return json(res, 200, vista(t))
      }
      if (accion === 'rehacer' && !t.prep && !t.variantes) return json(res, 409, { error: 'el plan todavía no está listo' })
      if (accion !== 'rehacer' && !t.prep) return json(res, 409, { error: 'el plan todavía no está listo' })
      if (accion === 'rehacer') {
        if (t.estado === 'renderizando') return json(res, 409, { error: 'espera a que termine el render' })
        t.salida = null
        t.revision = []
        t.error = null
        if (cuerpo.estilo !== undefined) aplicarModo(t, cuerpo.estilo, cuerpo.ids ?? [])
        t.prep = null
        t.variantes = null
        lanzar(t, t.entrada)
        return json(res, 200, { ok: true })
      }
      if (t.estado !== 'plan') return json(res, 409, { error: 'ahora no se puede cambiar el plan' })
      if (accion === 'eliminar') {
        if (!CATEGORIAS.includes(cuerpo.cat)) return json(res, 400, { error: 'categoría inválida' })
        const lista = t.prep.plan[cuerpo.cat]
        if (!Array.isArray(lista) || !(cuerpo.i >= 0 && cuerpo.i < lista.length)) return json(res, 400, { error: 'elemento inválido' })
        lista.splice(cuerpo.i, 1)
        return json(res, 200, vista(t))
      }
      if (accion === 'efectos') {
        for (const [k, v] of Object.entries(cuerpo)) if (typeof v === 'boolean') t.prep.receta.efectos[k] = v
        return json(res, 200, vista(t))
      }
      if (accion === 'ajustar') {
        const texto = String(cuerpo.texto ?? '').trim().slice(0, 600)
        if (!texto) return json(res, 400, { error: 'escribe qué quieres cambiar' })
        t.ajustando = true
        try {
          const mensaje = await encolar(() => ajustar(t.prep, texto, (x) => avisar(t, x)))
          return json(res, 200, { mensaje, ...vista(t) })
        } finally {
          t.ajustando = false
        }
      }
      if (accion === 'aprobar') {
        cambiar(t, 'renderizando')
        encolar(async () => {
          try {
            const tmp = resolve(t.dir, 'salida.mp4')
            const nombre = t.nombre.replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-').slice(0, 40) || 'video'
            const r = await renderizar(t.prep, { salida: tmp, avisar: (x) => avisar(t, x), nombre, sinLimite: true })
            const final = resolve(SALIDAS, `${nombre}-${Date.now()}.mp4`)
            const { copyFileSync } = await import('node:fs')
            copyFileSync(tmp, final)
            t.salida = final
            t.revision = r.revision ?? []
            avisar(t, 'Listo.')
            cambiar(t, 'listo')
          } catch (e) {
            t.error = e.message
            avisar(t, `Error al renderizar: ${e.message}`)
            cambiar(t, 'plan')
          }
        })
        return json(res, 200, { ok: true })
      }
    }
  }

  // resultados guardados
  const mr = /^\/api\/resultados\/([^/]+)$/.exec(ruta)
  if (m === 'GET' && mr) return enviarArchivo(req, res, resolve(SALIDAS, basename(decodeURIComponent(mr[1]))), { descargar: url.searchParams.has('d') ? basename(decodeURIComponent(mr[1])) : null })

  // estilos
  if (m === 'POST' && ruta === '/api/estilos/activo') {
    const { id } = await cuerpoJSON(req)
    elegir(id === 'base' ? '' : id)
    return json(res, 200, estado())
  }
  if (m === 'POST' && ruta === '/api/estilos/renombrar') {
    const { id, nombre } = await cuerpoJSON(req)
    renombrar(id, String(nombre ?? ''))
    return json(res, 200, estado())
  }
  if (m === 'POST' && ruta === '/api/estilos/borrar') {
    const { id } = await cuerpoJSON(req)
    borrar(id)
    return json(res, 200, estado())
  }
  if (m === 'POST' && ruta === '/api/estilos/aprender') {
    const { url: enlace, nombre } = await cuerpoJSON(req)
    if (!/^https?:\/\//.test(enlace ?? '')) return json(res, 400, { error: 'pega un link de Instagram, YouTube o un video directo' })
    const t = nuevoTrabajo(`Referencia ${enlace.replace(/^https?:\/\//, '').slice(0, 40)}`)
    t.tipo = 'referencia'
    cambiar(t, 'descargando')
    encolar(async () => {
      try {
        const destino = resolve(t.dir, 'ref.mp4')
        avisar(t, 'Descargando la referencia…')
        await bajarVideo(enlace, destino)
        cambiar(t, 'preparando')
        avisar(t, 'Estudiando cortes, subtítulos, ritmo y efectos (1-2 min)…')
        const e = await analizarReferencia({ video: destino, dir: t.dir, fuente: enlace, nombre: nombre || null })
        elegir(e.id)
        avisar(t, `Listo: aprendí «${e.nombre}» y quedó activo.`)
        cambiar(t, 'listo')
      } catch (e) {
        t.error = e.message
        avisar(t, `Error: ${e.message}`)
        cambiar(t, 'error')
      }
    })
    return json(res, 200, { id: t.id })
  }

  // biblioteca y ajustes
  if (m === 'POST' && ruta === '/api/musica') {
    const nombre = seguro(url.searchParams.get('nombre') || `pista-${Date.now()}.mp3`)
    mkdirSync(DIR_MUSICA, { recursive: true })
    await guardarCuerpo(req, resolve(DIR_MUSICA, nombre))
    return json(res, 200, estado())
  }
  if (m === 'POST' && ruta === '/api/imagenes') {
    const trozos = []
    for await (const c of req) trozos.push(c)
    const ext = extname(url.searchParams.get('nombre') || '.jpg').toLowerCase()
    guardarImagen(Buffer.concat(trozos), { descripcion: String(url.searchParams.get('descripcion') ?? '').slice(0, 120), ext: ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) ? ext : '.jpg' })
    return json(res, 200, estado())
  }
  if (m === 'POST' && ruta === '/api/config') {
    const { pexels } = await cuerpoJSON(req)
    if (typeof pexels === 'string' && /^[\w-]{20,200}$/.test(pexels.trim())) guardarEnv('PEXELS_API_KEY', pexels.trim())
    else return json(res, 400, { error: 'esa llave no tiene el formato esperado' })
    return json(res, 200, estado())
  }

  json(res, 404, { error: 'no encontrado' })
}

export function iniciarEstudio() {
  asegurarModos()
  limpiarViejos()
  const servidor = createServer(async (req, res) => {
    // solo desde este Mac: se rechazan otros hosts (evita ataques desde otras webs) y orígenes ajenos
    const host = (req.headers.host ?? '').split(':')[0]
    const origen = req.headers.origin ? new URL(req.headers.origin).hostname : host
    if (!['localhost', '127.0.0.1'].includes(host) || !['localhost', '127.0.0.1'].includes(origen)) {
      res.writeHead(403)
      return res.end('solo local')
    }
    try {
      await manejar(req, res)
    } catch (e) {
      console.error('estudio:', e.message)
      if (!res.headersSent) json(res, 500, { error: e.message })
      else res.end()
    }
  })
  servidor.on('error', (e) => console.error(`Estudio no pudo iniciar en el puerto ${PUERTO}: ${e.message}`))
  servidor.listen(PUERTO, '127.0.0.1', () => console.log(`Estudio de edición: http://localhost:${PUERTO}`))
  return servidor
}
