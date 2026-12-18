import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { rutaSfx } from './sfx.js'
import { renderOverlay } from './overlay.js'
import { tieneAudio } from './transcribe.js'
import { aOriginal } from './cortes.js'
import { elegirMusica } from './musica.js'
import { capaDetras } from './mascara.js'
import { revisarVisual } from './revisar.js'
import { infoFuente } from './fuentes.js'

const ROOT = resolve(import.meta.dirname, '..')
const ASSETS = resolve(ROOT, 'assets')

const POSICIONES = {
  'arriba-derecha': (m) => `W-w-${m}:${m}`,
  'arriba-izquierda': (m) => `${m}:${m}`,
  'abajo-derecha': (m) => `W-w-${m}:H-h-${m}`,
  'abajo-izquierda': (m) => `${m}:H-h-${m}`,
}

function run(cmd, args) {
  return new Promise((ok, fail) => {
    const p = spawn(cmd, args)
    let err = ''
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => (c === 0 ? ok() : fail(new Error(err.split('\n').slice(-8).join('\n')))))
  })
}

function leer(cmd, args) {
  return new Promise((ok, fail) => {
    const p = spawn(cmd, args)
    let o = ''
    p.stdout.on('data', (d) => (o += d))
    p.on('close', (c) => (c === 0 ? ok(o) : fail(new Error(`${cmd} falló`))))
  })
}

// Dimensiones tal como se ven (aplicando la rotación de los videos de iPhone) y duración.
export async function medir(ruta) {
  const j = JSON.parse(
    await leer('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,color_transfer,avg_frame_rate:stream_side_data=rotation:format=duration', '-of', 'json', ruta]),
  )
  const s = j.streams[0]
  const rot = Math.abs(s.side_data_list?.find((d) => d.rotation !== undefined)?.rotation ?? 0)
  const girado = rot === 90 || rot === 270
  return {
    width: girado ? s.height : s.width,
    height: girado ? s.width : s.height,
    duration: Math.round(Number(j.format.duration)),
    segundos: Number(j.format.duration),
    fps: (([a, b]) => a / (b || 1))(s.avg_frame_rate.split('/').map(Number)) || 30,
    hdr: s.color_transfer === 'arib-std-b67' || s.color_transfer === 'smpte2084', // iPhone graba HDR (HLG)
  }
}

// Brillo medio (0-1) de una franja del video a 4 muestras/s: sirve para reforzar el contraste del texto donde el fondo es claro.
async function brillo(entrada, x, y, w, h, hdr) {
  const filtro = `fps=4,crop=iw*${w}:ih*${h}:iw*${x}:ih*${y},scale=1:1:flags=area,format=gray`
  const buf = await new Promise((ok) => {
    const p = spawn('ffmpeg', ['-v', 'error', '-i', entrada, '-an', '-vf', filtro, '-f', 'rawvideo', '-'])
    const trozos = []
    p.stdout.on('data', (d) => trozos.push(d))
    p.on('close', () => ok(Buffer.concat(trozos)))
  })
  // en HDR la señal HLG ya es perceptual: se usa tal cual
  return [...buf].map((v) => ((v - 16) / 219) * (hdr ? 1 : 1))
}

const mediaEn = (muestras, t0, t1) => {
  const a = muestras.slice(Math.floor(t0 * 4), Math.max(Math.floor(t0 * 4) + 1, Math.ceil(t1 * 4)))
  return a.length ? Math.max(0, Math.min(1, a.reduce((s, v) => s + v, 0) / a.length)) : 0.4
}

const par = (n) => Math.max(2, Math.round(n / 2) * 2)

// Agrupa palabras en bloques cortos de subtítulo (2-3 palabras, corta en puntuación o pausas).
function bloques(palabras, porBloque, enfasis, duracion) {
  const out = []
  let actual = []
  const cerrar = () => {
    if (!actual.length) return
    out.push({
      t0: actual[0].t0,
      t1: actual.at(-1).t1,
      texto: actual.map((p) => p.w).join(' ').replace(/[¡¿]/g, '').replace(/[,.;:]+$/, ''),
      palabras: actual.map((p) => ({ ...p, w: p.w.replace(/[¡¿]/g, '').replace(/[,.;:]+$/, '') })),
      enfasis: actual.some((p) => enfasis.some((e) => Math.abs(e - p.t0) < 0.35)),
      enfasisIdx: actual.findIndex((p) => enfasis.some((e) => Math.abs(e - p.t0) < 0.35)),
    })
    actual = []
  }
  for (const p of palabras) {
    if (actual.length && p.t0 - actual.at(-1).t1 > 0.4) cerrar()
    actual.push(p)
    if (actual.length >= porBloque || /[.,!?;:]$/.test(p.w)) cerrar()
  }
  cerrar()
  // cada bloque se mantiene hasta que empieza el siguiente (máx. 0.5 s de cola)
  return out.map((b, i) => ({ ...b, t1: Math.min(duracion, Math.min(out[i + 1]?.t0 ?? b.t1 + 0.5, b.t1 + 0.5)) })).filter((b) => b.t1 > b.t0)
}

export async function editarConPlan({ entrada, salida, dir, receta, palabras, plan, cortes = null, crf = receta.calidad?.crf ?? 18, revision = null, avisar = () => {}, previa = false }) {
  const info = await medir(entrada)
  const escala = Math.min(1, (previa ? 960 : (receta.formato?.max_lado ?? 1920)) / Math.max(info.width, info.height))
  const W = par(info.width * escala)
  const H = par(info.height * escala)
  const duracion = cortes ? cortes.duracion : info.segundos
  const orig = (t) => (cortes ? aOriginal(t, cortes.segmentos) : t) // tiempo en el video original
  const conAudio = await tieneAudio(entrada)
  const ef = receta.efectos
  const c = receta.color

  // ── imágenes de subtítulos y títulos ──
  const items = []
  const sub = receta.subtitulos
  if (sub.activos && palabras.length) {
    bloques(palabras, sub.palabras_por_bloque, plan.enfasis, duracion).forEach((b, i) =>
      items.push({ id: `s${i}`, tipo: 'subtitulo', palabras: b.palabras, enfasis: b.enfasis, enfasisIdx: b.enfasisIdx, minusculas: sub.estilo.minusculas, t0: b.t0, t1: b.t1 }),
    )
  }
  if (ef.titulos) plan.titulos.forEach((x, i) => items.push({ id: `t${i}`, tipo: 'titulo', texto: x.texto, y: x.y, anim: x.anim, t0: x.t, t1: x.t + x.dur }))
  const graficos = ef.graficos !== false ? (plan.graficos ?? []) : []
  graficos.forEach((g, i) => items.push({ id: `g${i}`, tipo: g.tipo, texto: g.texto, etiqueta: g.etiqueta, items: g.items, datos: g.datos, foco: g.foco, y: g.y, lado: g.lado, t0: g.t, t1: Math.min(duracion, g.t + g.dur) }))
  const fotos = ef.imagenes !== false ? (plan.imagenes ?? []).filter((im) => im.ruta && existsSync(im.ruta)) : []
  fotos.forEach((im, i) => items.push({ id: `i${i}`, tipo: 'imagen', modo: im.modo, ruta: im.ruta, hdr: info.hdr, y: im.y, lado: im.lado, t0: im.t, t1: Math.min(duracion, im.t + im.dur) }))

  const estilo = { ...sub.estilo }
  // en HDR (HLG) el blanco 100 % es el pico de brillo: el texto va a ~75 % para que no encandile
  estilo.fuenteInfo = infoFuente(estilo.fuente)
  estilo.tituloInfo = infoFuente(estilo.fuente_titulo ?? estilo.fuente)
  if (info.hdr) {
    estilo.color = estilo.color.map((v) => Math.round(v * 0.85))
    if (estilo.acento) estilo.acento = estilo.acento.map((v) => Math.round(v * 0.85))
  }
  if (plan.subtitulos_y) estilo.posicion_y = plan.subtitulos_y // el director la eligió viendo el encuadre
  if (W > H) estilo.posicion_y = Math.max(estilo.posicion_y, 0.84) // horizontal: abajo
  if (items.length) {
    // brillo del fondo en la franja de cada elemento (una medición por altura distinta)
    const franjas = new Map()
    const franja = async (y, alto) => {
      const k = `${y.toFixed(2)}-${alto}`
      if (!franjas.has(k)) franjas.set(k, await brillo(entrada, 0.1, Math.max(0, y - alto / 2), 0.8, alto, info.hdr))
      return franjas.get(k)
    }
    for (const it of items.filter((q) => q.tipo !== 'imagen')) {
      const y = it.tipo === 'subtitulo' ? estilo.posicion_y : (it.y ?? estilo.posicion_titulo)
      const l = mediaEn(await franja(y, it.tipo === 'subtitulo' ? 0.1 : 0.14), orig(it.t0), orig(it.t1))
      it.scrim = Math.round(Math.max(0, Math.min(1, (l - 0.38) / 0.4)) * 100) / 100 // 0 sobre fondo oscuro, 1 sobre fondo muy claro
    }
  }

  // ── video: escala → color → zoom/transiciones → overlays ──
  const cal = c.calidez ?? 0
  const f3 = (v) => v.toFixed(3)
  const cadena = ['setsar=1']
  if (W !== info.width || H !== info.height) cadena.push(`scale=${W}:${H}:flags=lanczos`)
  // el color solo se toca si la receta lo pide (y nunca sobre HDR, que ya viene bien calibrado)
  if (!info.hdr) {
    if (cal) cadena.push(`colorbalance=rs=${f3(0.05 * cal)}:rm=${f3(0.07 * cal)}:rh=${f3(0.05 * cal)}:bs=${f3(-0.06 * cal)}:bm=${f3(-0.07 * cal)}:bh=${f3(-0.05 * cal)}`)
    if (c.contraste !== 1 || c.saturacion !== 1 || c.brillo) cadena.push(`eq=contrast=${c.contraste}:saturation=${c.saturacion}:brightness=${c.brillo}`)
  }

  const zooms = ef.zooms ? [...plan.zooms] : []
  if (zooms.length) {
    // acercamiento desde el original con lanczos y curva suave; el punto de foco (la cara, el objeto) queda fijo mientras se acerca
    const peso = (q) => `st(0,min(clip((t-${q.t.toFixed(2)})/0.35,0,1),clip((${(q.t + q.dur + 0.45).toFixed(2)}-t)/0.45,0,1)));st(1,ld(0)*ld(0)*(3-2*ld(0)))`
    const suma = zooms.map((q) => `${peso(q)};st(2,ld(2)+${f3(q.fuerza - 1)}*ld(1))`).join(';')
    const z = `st(2,0);${suma};1+ld(2)`
    cadena.push(`scale=w='trunc(iw*(${z})/2)*2':h='trunc(ih*(${z})/2)*2':eval=frame:flags=lanczos`)
    // posición de la ventana: desplaza el recorte hacia el foco en proporción al peso de cada zoom
    const eje = (k, dim) => `st(2,0);st(3,0);${zooms.map((q) => `${peso(q)};st(2,ld(2)+ld(1)*${f3((q.foco?.[k] ?? 0.5) - 0.5)});st(3,ld(3)+ld(1))`).join(';')};(${dim})*clip(0.5+ld(2),0,1)`
    cadena.push(`crop=${W}:${H}:x='${eje('x', 'in_w-out_w')}':y='${eje('y', 'in_h-out_h')}'`)
  }

  // cortes (solo la parte de video; la de audio se arma más abajo)
  let preVideo = ''
  let vFuente = '[0:v]'
  if (cortes) {
    const t3 = (v) => v.toFixed(3)
    cortes.segmentos.forEach((g, i) => (preVideo += `[0:v]trim=start=${t3(g.a)}:end=${t3(g.b)},setpts=PTS-STARTPTS[cv${i}];`))
    preVideo += `${cortes.segmentos.map((_, i) => `[cv${i}]`).join('')}concat=n=${cortes.segmentos.length}:v=1:a=0[vcut];`
    vFuente = '[vcut]'
  }
  const fps = Math.min(60, Math.max(24, Math.round(info.fps)))

  // texto DETRÁS de la persona: cada título se pinta y se le recorta la persona (solo en la ventana del título)
  const detras = []
  if (ef.texto_detras && ef.titulos) {
    const candidatos = items.filter((it) => it.tipo === 'titulo')
    for (const [i, it] of candidatos.entries()) {
      const t1 = Math.min(duracion, it.t1)
      const r = await capaDetras({
        entrada, prefijo: preVideo, cadena: `${vFuente}${cadena.join(',')}`.replace(/^(\[[^\]]+\])/, '$1'), t0: it.t0, t1, W, H, fps, dir, i,
        renderTexto: (d) => renderOverlay({ items: [{ ...it, t0: 0, t1: t1 - it.t0 }], estilo, ancho: W, alto: H, fps, segundos: t1 - it.t0, dir: d }),
      })
      if (r) {
        detras.push(r)
        items.splice(items.indexOf(it), 1)
      }
    }
  }

  // orden de capas: fotos al fondo, luego gráficos, subtítulos y títulos arriba
  const CAPA = { imagen: 0, subtitulo: 2, titulo: 3 }
  items.sort((a, b) => (CAPA[a.tipo] ?? 1) - (CAPA[b.tipo] ?? 1))

  // autorrevisión: se ve el resultado en pequeño y se corrige lo que tape la cara, no se lea o no venga al caso
  if (revision && items.some((q) => q.tipo !== 'subtitulo')) {
    if (!revision.memoria) {
      try {
        const dicho = (t) => palabras.filter((p) => p.t0 >= t - 1.5 && p.t0 <= t + 2).map((p) => p.w).join(' ')
        revision.cambios = await revisarVisual({ items, estilo, W, H, fps, duracion, entrada, orig, dir, dicho, avisar })
        revision.memoria = items.filter((q) => q.tipo !== 'subtitulo').map(({ id, y, lado }) => ({ id, y, lado }))
      } catch (e) {
        console.error('autorrevisión falló, sigo sin ella →', e.message)
        revision.cambios = []
        revision.memoria = items.filter((q) => q.tipo !== 'subtitulo').map(({ id, y, lado }) => ({ id, y, lado }))
      }
    } else {
      for (const q of [...items]) {
        if (q.tipo === 'subtitulo') continue
        const m = revision.memoria.find((x) => x.id === q.id)
        if (!m) items.splice(items.indexOf(q), 1)
        else Object.assign(q, { y: m.y, lado: m.lado })
      }
    }
  }

  // capa de motion graphics (Remotion): subtítulos animados palabra por palabra y títulos con revelado
  const patron = items.length ? await renderOverlay({ items, estilo, ancho: W, alto: H, fps, segundos: duracion, dir }) : null

  // ── entradas ──
  const args = ['-y', '-i', entrada]
  const logo = receta.logo?.archivo && existsSync(resolve(ASSETS, receta.logo.archivo)) ? resolve(ASSETS, receta.logo.archivo) : null
  let n = 1
  const idx = {}
  if (logo) {
    args.push('-i', logo)
    idx.logo = n++
  }
  if (patron) {
    args.push('-framerate', String(fps), '-i', patron)
    idx.overlay = n++
  }
  idx.detras = []
  for (const d of detras) {
    args.push('-itsoffset', d.t0.toFixed(3), '-framerate', String(fps), '-i', d.patron)
    idx.detras.push(n++)
  }
  const sfx = conAudio && ef.sonidos ? plan.sfx : []
  const sfxIdx = []
  for (const s of sfx) {
    args.push('-i', await rutaSfx(s.tipo))
    sfxIdx.push(n++)
  }

  const pista = conAudio && ef.musica ? elegirMusica(receta, duracion) : null
  if (pista) {
    args.push('-stream_loop', '-1', '-i', pista)
    idx.musica = n++
  }

  // cortes: se recortan los tramos en la misma pasada (una sola recompresión, sin perder calidad)
  let filtro = preVideo
  let aFuente = '[0:a]'
  if (cortes && conAudio) {
    const segs = cortes.segmentos
    const t3 = (v) => v.toFixed(3)
    segs.forEach((g, i) => (filtro += `[0:a]atrim=start=${t3(g.a)}:end=${t3(g.b)},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st=${t3(g.b - g.a - 0.015)}:d=0.015[ca${i}];`))
    filtro += `${segs.map((_, i) => `[ca${i}]`).join('')}concat=n=${segs.length}:v=0:a=1[acut];`
    aFuente = '[acut]'
  }
  filtro += `${vFuente}${cadena.join(',')}[v0]`
  let actual = 'v0'
  if (logo) {
    filtro += `;[${idx.logo}:v]scale=${receta.logo.ancho}:-1[lg]`
    filtro += `;[${actual}][lg]overlay=${(POSICIONES[receta.logo.posicion] ?? POSICIONES['arriba-derecha'])(receta.logo.margen)}[vl]`
    actual = 'vl'
  }
  idx.detras.forEach((k, j) => {
    filtro += `;[${actual}][${k}:v]overlay=0:0:eof_action=pass:format=auto[vd${j}]`
    actual = `vd${j}`
  })
  if (patron) {
    filtro += `;[${actual}][${idx.overlay}:v]overlay=0:0:eof_action=pass:format=auto[vo]`
    actual = 'vo'
  }

  // ── audio: voz + efectos de sonido + música (que baja sola cuando hablas) ──
  let aOut = null
  if (conAudio) {
    const lufs = receta.audio.lufs ?? -14
    filtro += `;${aFuente}${receta.audio.normalizar ? `loudnorm=I=${lufs}:TP=-1.5:LRA=11` : 'anull'}[voz]`
    const mezcla = []
    if (pista) {
      const vol = receta.musica?.volumen ?? 0.16
      filtro += `;[voz]asplit=2[vm][vsc]`
      filtro += `;[${idx.musica}:a]atrim=duration=${duracion.toFixed(3)},asetpts=PTS-STARTPTS,volume=${vol},afade=t=in:d=1.2,afade=t=out:st=${Math.max(0, duracion - 1.8).toFixed(3)}:d=1.8[mus0]`
      filtro += `;[mus0][vsc]sidechaincompress=threshold=0.02:ratio=10:attack=15:release=400[musd]`
      mezcla.push('[vm]', '[musd]')
    } else mezcla.push('[voz]')
    sfx.forEach((s, i) => {
      const ms = Math.round(s.t * 1000)
      filtro += `;[${sfxIdx[i]}:a]volume=${(s.vol * receta.audio.volumen_sfx).toFixed(2)},adelay=${ms}|${ms}[x${i}]`
      mezcla.push(`[x${i}]`)
    })
    if (mezcla.length > 1) {
      filtro += `;${mezcla.join('')}amix=inputs=${mezcla.length}:duration=first:normalize=0,alimiter=limit=0.95[aud]`
      aOut = '[aud]'
    } else aOut = mezcla[0]
  }

  args.push('-filter_complex', filtro, '-map', `[${actual}]`)
  if (aOut) args.push('-map', aOut)
  if (info.hdr) {
    // HDR del iPhone: se conserva en HEVC 10 bits con sus etiquetas de color (HLG / BT.2020)
    args.push('-c:v', 'libx265', '-preset', previa ? 'veryfast' : 'medium', '-crf', String(crf + 2), '-pix_fmt', 'yuv420p10le', '-tag:v', 'hvc1')
    args.push('-x265-params', 'log-level=error:colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited')
    args.push('-color_primaries', 'bt2020', '-color_trc', 'arib-std-b67', '-colorspace', 'bt2020nc', '-color_range', 'tv')
  } else {
    args.push('-c:v', 'libx264', '-preset', previa ? 'veryfast' : 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709')
  }
  if (aOut) args.push('-c:a', 'aac', '-b:a', '192k')
  args.push('-movflags', '+faststart', '-t', String(duracion), salida)

  await run('ffmpeg', args)
  return {
    salida,
    revision: revision?.cambios ?? [],
    resumen: { musica: pista ? pista.split('/').pop() : null, cortes: cortes ? { ahorro: Math.round(cortes.ahorro * 10) / 10, pausas: cortes.pausas, repetidos: cortes.quitadas } : null, subtitulos: items.filter((i) => i.tipo === 'subtitulo').length, titulos: plan.titulos.length, zooms: zooms.length, graficos: graficos.length, imagenes: fotos.length, sonidos: sfx.length, transiciones: plan.transiciones.length },
  }
}
