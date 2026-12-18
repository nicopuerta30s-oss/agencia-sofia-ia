import { spawn } from 'node:child_process'
import { claudeJSON } from './claude.js'
import { frases } from './plan.js'

const PROMPT_REPETIDOS = `Eres editor de video. Recibes las frases numeradas de un video hablado (con tiempos). Marca SOLO las que deben ELIMINARSE:
- Tomas repetidas: la misma idea dicha dos o más veces seguidas; elimina los intentos peores o incompletos y conserva el último y mejor.
- Arranques falsos: frases abandonadas a medias que el hablante repite enseguida completas.
- Muletillas sueltas que sean una frase propia ("eh", "mmm", "este…").
Reglas: NUNCA elimines contenido nuevo, cifras, ejemplos ni cierres. Si dudas, no elimines. Lo normal es devolver pocas o ninguna.
Devuelve SOLO un JSON: { "eliminar": [numeros de frase], "motivo": "una línea" }`

// Frases que Claude considera repetidas o falsos arranques (conservador: ante la duda, ninguna).
export async function frasesARemover(palabras, duracion) {
  const fr = frases(palabras)
  if (fr.length < 3) return []
  const lista = fr.map((f) => `[${f.i}] ${f.t0.toFixed(1)}s-${f.t1.toFixed(1)}s: ${f.texto}`).join('\n')
  const j = await claudeJSON(PROMPT_REPETIDOS, `Duración: ${duracion.toFixed(1)} s\n\nFrases:\n${lista}`)
  const ids = (Array.isArray(j.eliminar) ? j.eliminar : []).map(Number).filter((n) => fr.some((f) => f.i === n))
  const quitado = fr.filter((f) => ids.includes(f.i)).reduce((s, f) => s + (f.t1 - f.t0), 0)
  const total = fr.reduce((s, f) => s + (f.t1 - f.t0), 0)
  return quitado > total * 0.3 ? [] : fr.filter((f) => ids.includes(f.i)) // tope: nunca más del 30 % del habla
}

// Silencios reales del audio (Whisper pega las palabras y no marca las pausas, por eso se miden aparte).
export async function detectarSilencios(video, duracion) {
  const ff = (args) =>
    new Promise((ok) => {
      const p = spawn('ffmpeg', ['-hide_banner', '-nostats', '-i', video, '-vn', ...args, '-f', 'null', '-'])
      let err = ''
      p.stderr.on('data', (d) => (err += d))
      p.on('close', () => ok(err))
    })
  // el umbral se adapta al volumen del video: unos 18 dB por debajo de la voz, entre -45 y -30 dB
  const media = Number((await ff(['-af', 'volumedetect'])).match(/mean_volume: (-?[\d.]+) dB/)?.[1] ?? -25)
  const umbralDb = Math.round(Math.max(-45, Math.min(-30, media - 18)))
  const log = await ff(['-af', `silencedetect=noise=${umbralDb}dB:d=0.25`])
  const out = []
  let ini = null
  for (const m of log.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
    if (m[1] === 'start') ini = Math.max(0, Number(m[2]))
    else if (ini !== null) {
      out.push({ a: ini, b: Math.min(duracion, Number(m[2])) })
      ini = null
    }
  }
  if (ini !== null) out.push({ a: ini, b: duracion }) // silencio que llega hasta el final
  return out
}

// Calcula los tramos que se CONSERVAN (tiempos del original): acorta las pausas largas (deja `pad` de respiro a
// cada lado), recorta el aire del principio y del final y quita las frases marcadas. null si no hay nada que cortar.
export function calcularCortes(palabras, duracion, { umbral = 0.5, pad = 0.12, quitar = [], silencios = [] } = {}) {
  let remover = []
  for (const s of silencios) {
    if (s.b - s.a < umbral) continue // pausa natural: se respeta
    if (s.a < 0.05) remover.push([0, Math.max(0, s.b - 0.25)]) // aire inicial: arranca justo antes de hablar
    else if (s.b > duracion - 0.05) remover.push([Math.min(duracion, s.a + 0.45), duracion]) // aire final
    else remover.push([s.a + pad, s.b - pad])
  }
  for (const f of quitar) remover.push([Math.max(0, f.t0 - 0.02), Math.min(duracion, f.t1 + 0.02)])
  remover = remover.filter(([a, b]) => b - a > 0.05).sort((x, y) => x[0] - y[0])

  const segs = []
  let cursor = 0
  for (const [a, b] of remover) {
    if (a > cursor) segs.push({ a: cursor, b: a })
    cursor = Math.max(cursor, b)
  }
  if (cursor < duracion) segs.push({ a: cursor, b: duracion })
  const validos = segs.filter((g) => g.b - g.a > 0.12)
  if (!validos.length) return null

  const total = validos.reduce((s, g) => s + (g.b - g.a), 0)
  if (duracion - total < 0.5) return null
  return { segmentos: validos, duracion: total, ahorro: duracion - total, quitadas: quitar.length, pausas: remover.length - quitar.length }
}

// Pasa los tiempos de las palabras del original a la línea de tiempo ya cortada.
export function remapear(palabras, segmentos) {
  const out = []
  let base = 0
  const desp = segmentos.map((s) => {
    const o = base
    base += s.b - s.a
    return o
  })
  for (const p of palabras) {
    const mid = (p.t0 + p.t1) / 2
    const i = segmentos.findIndex((s) => mid >= s.a && mid <= s.b)
    if (i < 0) continue
    const s = segmentos[i]
    out.push({ ...p, t0: desp[i] + Math.max(p.t0, s.a) - s.a, t1: desp[i] + Math.min(p.t1, s.b) - s.a })
  }
  return out
}

// Tiempo de la línea cortada → tiempo del original (para medir brillo, etc.).
export function aOriginal(t, segmentos) {
  let base = 0
  for (const s of segmentos) {
    const len = s.b - s.a
    if (t <= base + len) return s.a + Math.max(0, t - base)
    base += len
  }
  return segmentos.at(-1).b
}
