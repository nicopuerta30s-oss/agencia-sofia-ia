// Genera un sketch animado de personajes: node generar-dialogo.mjs <carpeta> [--cuadro 10,200] [--solo-props]
// Voces con edge-tts (voces neuronales colombianas) → tiempos por línea → boca sincronizada (envolvente de volumen) → Remotion → mezcla con sonidos.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, renameSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { bundle } from '@remotion/bundler'
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer'
import { rutaSfx } from '../src/sfx.js'

const AQUI = import.meta.dirname
const carpeta = resolve(AQUI, process.argv[2] ?? 'dialogo-permisos')
const SOLO_PROPS = process.argv.includes('--solo-props')
const CUADROS = process.argv.includes('--cuadro') ? process.argv[process.argv.indexOf('--cuadro') + 1].split(',').map(Number) : null
const BUILD = resolve(carpeta, 'build')
const VOZ = resolve(BUILD, 'voz')
mkdirSync(VOZ, { recursive: true })
const FPS = 30
const EDGE = resolve(AQUI, '../tts-venv/bin/edge-tts')

const run = (cmd, args, opts) => new Promise((ok, fail) => {
  const p = spawn(cmd, args, opts)
  let err = '', out = []
  p.stdout.on('data', (d) => out.push(d))
  p.stderr.on('data', (d) => (err += d))
  p.on('close', (c) => (c === 0 ? ok(Buffer.concat(out)) : fail(new Error(`${cmd}: ${err.slice(-300)}`))))
})

const guion = JSON.parse(readFileSync(resolve(carpeta, 'guion.json'), 'utf8'))
const { sonidosDialogo } = await import(guion.sonidos ?? './tiempos-dialogo.js')

// 1) Voces
const lineas = []
let t = 0
// Dirección de voz: cada emoción cambia tono, velocidad y volumen; cada frase se sintetiza por partes (preguntas suben, exclamaciones empujan, suspensivos se arrastran)
const EMO_VOZ = { neutro: [0, 0, 0], molesto: [-5, 10, 25], nervioso: [10, 16, 0], asombro: [14, 4, 20], feliz: [8, 8, 12], esperanza: [4, 2, 5], triste: [-6, -8, -10] }
const num = (s) => parseInt(s, 10)
const fmt = (n, u) => `${n >= 0 ? '+' : ''}${Math.round(n)}${u}`
const EQ = {
  carlos: 'highpass=f=70,equalizer=f=140:t=q:w=1:g=3,equalizer=f=3000:t=q:w=1.2:g=1.5',
  laura: 'highpass=f=110,equalizer=f=3500:t=q:w=1:g=2,equalizer=f=9000:t=h:w=4000:g=1.5',
  nico: 'highpass=f=85,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.1:g=2',
}
const EQ_DEF = 'highpass=f=90,equalizer=f=200:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.1:g=2'
const eqDe = (q) => EQ[q] ?? guion.voces[q]?.eq ?? EQ_DEF
const trocear = (txt) => {
  const partes = txt.split(/(?<=[.,;:?!…])\s+/), out = []
  const pal = (p) => p.replace(/[*¡¿!?.,;:…]/g, '').trim().split(/\s+/).filter(Boolean).length
  for (let k = 0; k < partes.length; k++) {
    let p = partes[k]
    while (k < partes.length - 1 && !/(\.\.\.|…)$/.test(p) && (pal(p) < 2 || (/,$/.test(p) && pal(p) < 3))) { k++; p += ' ' + partes[k] }
    out.push(p)
  }
  return out
}
const pausaDe = (p) => (/(\.\.\.|…)$/.test(p) ? 0.2 : /\?$/.test(p) ? 0.1 : /!$/.test(p) ? 0.07 : /\.$/.test(p) ? 0.11 : /[,;:]$/.test(p) ? 0.06 : 0)
const recorta = 'silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse'
const edge = async (v, p, r, vol, txt, mp3) => {
  for (let intento = 1; !existsSync(mp3); intento++) {
    try { await run(EDGE, ['-v', v.voz, `--pitch=${fmt(p, 'Hz')}`, `--rate=${fmt(r, '%')}`, `--volume=${fmt(vol, '%')}`, '-t', txt, '--write-media', mp3 + '.tmp']); renameSync(mp3 + '.tmp', mp3) }
    catch (e) { if (intento >= 5) throw e; await new Promise((res) => setTimeout(res, 1500 * intento)) }
  }
}
const durDe = async (w) => parseFloat((await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', w])).toString())

async function lineaHumana(i, l, v) {
  const tts = (l.tts ?? l.texto).replace(/\*/g, ''), frT = trocear(tts), frX = trocear(l.texto)
  const [ep, er, ev] = EMO_VOZ[l.emo?.[l.quien] ?? 'neutro'] ?? [0, 0, 0]
  const hash = createHash('md5').update(JSON.stringify([tts, v, ep, er, ev, 'h2'])).digest('hex').slice(0, 8)
  const wav = resolve(VOZ, `h${i}-${hash}.wav`), meta = resolve(VOZ, `h${i}-${hash}.json`)
  if (existsSync(wav) && existsSync(meta)) return { wav, frags: JSON.parse(readFileSync(meta, 'utf8')), mismo: frT.length === frX.length, frX }
  const partes = []
  for (const [k, f] of frT.entries()) {
    let p = num(v.pitch) + ep, r = num(v.rate) + er, vol = ev
    if (/\?$/.test(f)) { p += 14; r -= 2 }
    if (/!$/.test(f)) { p += 6; vol += 12; r += 4 }
    if (/(\.\.\.|…)$/.test(f)) r -= 14
    if (k === 0) r += 2
    const h = createHash('md5').update(JSON.stringify([f, v.voz, p, r, vol])).digest('hex').slice(0, 8)
    const mp3 = resolve(VOZ, `f-${h}.mp3`), w = resolve(VOZ, `f-${h}.wav`)
    await edge(v, p, r, vol, f, mp3)
    if (!existsSync(w)) await run('ffmpeg', ['-y', '-v', 'error', '-i', mp3, '-af', recorta, '-ar', '24000', '-ac', '1', w])
    partes.push({ w, dur: await durDe(w), pausa: pausaDe(f) })
  }
  let pos = 0
  const frags = partes.map((q) => { const o = { t0: pos, t1: pos + q.dur }; pos += q.dur + q.pausa; return o })
  const total = frags.at(-1).t1
  const ent = partes.flatMap((q) => ['-i', q.w]), fil = partes.map((_, k) => `[${k}:a]adelay=${Math.round(frags[k].t0 * 1000)}:all=1[a${k}]`)
  await run('ffmpeg', ['-y', '-v', 'error', ...ent, '-filter_complex', `${fil.join(';')};${partes.map((_, k) => `[a${k}]`).join('')}amix=inputs=${partes.length}:normalize=0,${eqDe(l.quien)},acompressor=threshold=0.1:ratio=3:attack=4:release=70:makeup=2,atrim=0:${total.toFixed(3)}[o]`, '-map', '[o]', '-ar', '24000', '-ac', '1', wav])
  writeFileSync(meta, JSON.stringify(frags))
  return { wav, frags, mismo: frT.length === frX.length, frX }
}

for (const [i, l] of guion.lineas.entries()) {
  const v = guion.voces[l.quien]
  let wav, frags = null, frX = null, mismo = false
  if (guion.humano) ({ wav, frags, mismo, frX } = await lineaHumana(i, l, v))
  else {
    const txt = (l.tts ?? l.texto).replace(/\*/g, '')
    const hash = createHash('md5').update(JSON.stringify([txt, v])).digest('hex').slice(0, 8)
    const mp3 = resolve(VOZ, `l${i}-${hash}.mp3`)
    wav = resolve(VOZ, `l${i}-${hash}.wav`)
    if (!existsSync(wav)) {
      for (let intento = 1; !existsSync(mp3); intento++) {
        try { await run(EDGE, ['-v', v.voz, `--pitch=${v.pitch}`, `--rate=${v.rate}`, '-t', txt, '--write-media', mp3 + '.tmp']); renameSync(mp3 + '.tmp', mp3) }
        catch (e) { if (intento >= 5) throw e; console.log(`  línea ${i + 1}: reintento ${intento}`); await new Promise((r) => setTimeout(r, 1500 * intento)) }
      }
      await run('ffmpeg', ['-y', '-v', 'error', '-i', mp3, '-af', recorta, '-ar', '24000', '-ac', '1', wav])
    }
  }
  const dur = await durDe(wav)
  t += l.gap ?? 0.4
  const ini = t, fin = t + dur
  t = fin
  // envolvente de volumen (una cifra por fotograma) para mover la boca
  const raw = await run('ffmpeg', ['-v', 'error', '-i', wav, '-f', 's16le', '-ar', '24000', '-ac', '1', '-'])
  const n = Math.ceil(dur * FPS) + 1, win = 24000 / FPS, rms = []
  for (let f = 0; f < n; f++) {
    let s = 0, c = 0
    for (let k = Math.floor(f * win); k < Math.min(raw.length / 2, Math.floor((f + 1) * win)); k++) { const x = raw.readInt16LE(k * 2) / 32768; s += x * x; c++ }
    rms.push(c ? Math.sqrt(s / c) : 0)
  }
  const orden = [...rms].sort((a, b) => a - b), p95 = orden[Math.floor(orden.length * 0.95)] || 1
  const env = rms.map((x, k) => { const a = Math.min(1, x / p95), b = Math.min(1, (rms[k - 1] ?? x) / p95); return +Math.pow(Math.min(1, 0.7 * a + 0.3 * b), 0.85).toFixed(3) })
  // palabras: las marcas * pueden abarcar varias palabras («*más permisos*» → ambas son clave)
  const marcar = (txt) => {
    const ws = txt.split(/\s+/).filter(Boolean), toks = ws.map((w) => ({ w: w.replace(/\*/g, ''), k: /\*/.test(w) }))
    let abierto = false
    ws.forEach((w, j) => { const a = (w.match(/\*/g) ?? []).length; if (abierto || a > 0) toks[j].k = true; if (a === 1) abierto = !abierto })
    return toks
  }
  const reparte = (toks, a, b) => {
    const pesos = toks.map((x) => x.w.length + 2 + (/[,:;]$/.test(x.w) ? 3 : /[.?!…]$/.test(x.w) ? 5 : 0)), suma = pesos.reduce((p, q) => p + q, 0)
    let acc = 0
    return toks.map((x, j) => { const t0 = a + (acc / suma) * (b - a); acc += pesos[j]; return { ...x, t0: +t0.toFixed(3), t1: +(a + (acc / suma) * (b - a)).toFixed(3) } })
  }
  // los asteriscos se cierran dentro de una misma parte; si el texto se partió en medio de una marca, se marca por parte
  const palabras = frags && mismo
    ? frX.flatMap((f, k) => reparte(marcar(f), ini + frags[k].t0, ini + frags[k].t1))
    : reparte(marcar(l.texto), ini, fin)
  lineas.push({ quien: l.quien, texto: l.texto.replace(/\*/g, ''), ini: +ini.toFixed(3), fin: +fin.toFixed(3), palabras, env, emo: l.emo ?? {}, wav, escena: l.escena ?? 0, ev: l.ev, rotulo: l.rotulo, plano: l.plano })
}
const total = lineas.at(-1).fin + (guion.cola ?? 2)
const props = { lineas, fps: FPS, frames: Math.ceil(total * FPS), ...(guion.props ?? {}) }
writeFileSync(resolve(BUILD, 'props.json'), JSON.stringify(props))
console.log(`guion listo: ${total.toFixed(1)} s, ${lineas.length} líneas`)
if (SOLO_PROPS) process.exit(0)

// 2) Imágenes
const serveUrl = await bundle({ entryPoint: resolve(AQUI, 'remotion/index.jsx'), outDir: resolve(BUILD, 'bundle'), publicDir: resolve(AQUI, 'remotion/public') })
const comp = await selectComposition({ serveUrl, id: guion.comp ?? 'Dialogo', inputProps: props, port: 3986 })
if (CUADROS) {
  mkdirSync(resolve(BUILD, 'cuadros'), { recursive: true })
  for (const c of CUADROS) await renderStill({ composition: comp, serveUrl, inputProps: props, frame: c, output: resolve(BUILD, 'cuadros', `f${String(c).padStart(4, '0')}.png`), port: 3986, logLevel: 'error', chromiumOptions: { gl: 'angle' } })
  console.log(`cuadros: ${CUADROS.length}`)
  process.exit(0)
}
const mudo = resolve(BUILD, 'video-mudo.mp4')
await renderMedia({ composition: comp, serveUrl, inputProps: props, codec: 'h264', crf: 16, pixelFormat: 'yuv420p', x264Preset: 'medium', colorSpace: 'bt709', outputLocation: mudo, port: 3986, logLevel: 'error', concurrency: 4, chromiumOptions: { gl: 'angle' } })

import { musica, musicaNavidad } from './musica.mjs'

// 3) Audio: voces + sonidos
const ev = sonidosDialogo(lineas)
const rutas = {}
for (const tipo of new Set(ev.map((e) => e[1]))) rutas[tipo] = await rutaSfx(tipo)
const ent = [], fil = []
lineas.forEach((l, i) => { ent.push('-i', l.wav); fil.push(`[${i}:a]adelay=${Math.round(l.ini * 1000)}:all=1[v${i}]`) })
const nv = lineas.length
ev.forEach(([seg, tipo, vol], j) => { ent.push('-i', rutas[tipo]); fil.push(`[${nv + j}:a]volume=${vol},adelay=${Math.round(seg * 1000)}:all=1[s${j}]`) })
const audio = resolve(BUILD, 'audio.wav')
const mus = resolve(BUILD, 'musica.wav')
if (guion.musica) { (guion.musica === 'navidad' ? musicaNavidad : musica)(total, mus); ent.push('-i', mus) }
const iMus = nv + ev.length
await run('ffmpeg', ['-y', '-v', 'error', ...ent, '-filter_complex', [...fil,
  `${lineas.map((_, i) => `[v${i}]`).join('')}amix=inputs=${nv}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=15[voz]`,
  `${ev.map((_, j) => `[s${j}]`).join('')}amix=inputs=${ev.length}:normalize=0[sfx]`,
  guion.musica ? `[${iMus}:a]volume=${guion.musica_vol ?? 0.2},afade=t=in:d=1,afade=t=out:st=${total - 1.5}:d=1.5[mus];[voz][sfx][mus]amix=inputs=3:normalize=0,alimiter=limit=0.95,apad=whole_dur=${total}[a]` : `[voz][sfx]amix=inputs=2:normalize=0,alimiter=limit=0.95,apad=whole_dur=${total}[a]`].join(';'), '-map', '[a]', '-t', String(total), '-ar', '48000', '-ac', '2', audio])
const final = resolve(carpeta, `${guion.titulo.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')}.mp4`)
await run('ffmpeg', ['-y', '-v', 'error', '-i', mudo, '-i', audio, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-shortest', final])
const entrega = resolve(AQUI, '..', '..', 'entregas', carpeta.split('/').pop())
mkdirSync(entrega, { recursive: true })
copyFileSync(final, resolve(entrega, final.split('/').pop()))
console.log('LISTO →', final)
