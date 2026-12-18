import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { TIPOS_SFX } from './sfx.js'

const ESTILO = readFileSync(resolve(import.meta.dirname, 'estilo.md'), 'utf8')

const PROMPT = `Eres editor de video de marca personal. Recibes un video hablado dividido en frases numeradas (con tiempos) y decides la edición.
Criterio: PREMIUM = sobrio, con intención y bien organizado. Menos es más. Nada de efectos al azar ni repetidos mecánicamente.

${ESTILO}

Devuelve SOLO un JSON (sin markdown ni texto extra):
{
  "zooms": [{ "frase": 2, "fuerza": 1.10 }],
  "sfx": [{ "frase": 2, "tipo": "whoosh", "vol": 0.4 }],
  "transiciones": [{ "frase": 7 }],
  "titulos": [{ "frase": 1, "texto": "Arriesgarse" }],
  "enfasis": [{ "frase": 3, "palabra": "100.000" }]
}
Reglas:
- Todo se refiere a frases por su número; los efectos arrancan al inicio de esa frase.
- zooms: acercamiento suave que se mantiene durante TODA la frase y vuelve a plano normal. Solo en frases con una afirmación fuerte, una cifra, un giro o la idea central. Nunca en frases consecutivas; deja varias frases de aire entre uno y otro. "fuerza" entre 1.06 y 1.12, varíala.
- transiciones: solo cuando empieza un tema nuevo (un acercamiento rápido con whoosh). Puede no haber ninguna; en videos de menos de 30 s casi nunca.
- sfx (tipos: ${TIPOS_SFX.join(', ')}): muy pocos y discretos, solo donde refuerzan algo (ej. "pop" en una cifra, "hit" en una afirmación contundente). "vol" 0.2-0.5. No pongas uno por zoom.
- titulos: 0 a 2 por video. Una sola palabra o máximo 3 que resuman la idea de esa frase (como "Focus" o "Arriesgarse"), en mayúscula inicial. Solo si realmente aportan.
- enfasis: 1 palabra clave de la frase para resaltarla en negrita en el subtítulo (máximo 1 por frase, no en todas).
- Si el video es muy corto o simple, devuelve listas casi vacías.`

function claude(entrada, extra = '') {
  return new Promise((ok, fail) => {
    const p = spawn('claude', ['-p', PROMPT + extra, '--model', 'sonnet', '--output-format', 'text'], { stdio: ['pipe', 'pipe', 'pipe'] })
    let out = ''
    let err = ''
    const timer = setTimeout(() => p.kill(), 120_000)
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => {
      clearTimeout(timer)
      c === 0 ? ok(out) : fail(new Error(err.trim().slice(-200) || `claude salió con ${c}`))
    })
    p.stdin.end(entrada)
  })
}

// Divide las palabras en frases (puntuación, pausas largas o 14 palabras).
export function frases(palabras) {
  const out = []
  let cur = []
  const cerrar = () => {
    if (cur.length) out.push({ i: out.length + 1, t0: cur[0].t0, t1: cur.at(-1).t1, palabras: cur, texto: cur.map((p) => p.w).join(' ') })
    cur = []
  }
  for (const p of palabras) {
    if (cur.length && p.t0 - cur.at(-1).t1 > 0.5) cerrar()
    cur.push(p)
    if ((/[.!?]$/.test(p.w) && cur.length >= 3) || cur.length >= 14) cerrar()
  }
  cerrar()
  return out
}

const num = (v, min, max, def) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : def)

// Convierte las decisiones de Claude (por número de frase) en tiempos exactos y las ordena:
// los efectos siempre arrancan en el inicio de una frase, con aire entre zooms.
export function resolver(raw, fr, duracion) {
  const porId = new Map(fr.map((f) => [f.i, f]))
  const zooms = []
  let libreDesde = 0
  for (const z of [...(raw.zooms ?? [])].sort((a, b) => a.frase - b.frase)) {
    const f = porId.get(z.frase)
    if (!f || f.t0 < libreDesde || f.t1 - f.t0 < 1.2) continue
    const dur = Math.min(f.t1 - f.t0, 5)
    zooms.push({ t: Math.max(0, f.t0 - 0.05), dur, fuerza: num(z.fuerza, 1.05, 1.15, 1.08), foco: { x: num(z.foco?.x, 0.15, 0.85, 0.5), y: num(z.foco?.y, 0.15, 0.85, 0.5) } })
    libreDesde = f.t0 + dur + 3 // al menos 3 s de plano normal entre zooms
  }

  const transiciones = []
  for (const x of raw.transiciones ?? []) {
    const f = porId.get(x.frase)
    if (!f || f.t0 < 1 || transiciones.some((q) => Math.abs(q.t - f.t0) < 8)) continue
    transiciones.push({ t: f.t0, tipo: 'punch' })
    zooms.push({ t: Math.max(0, f.t0 - 0.05), dur: 0.5, fuerza: 1.1, foco: { x: 0.5, y: 0.5 } })
  }
  zooms.sort((a, b) => a.t - b.t)

  const sfx = []
  const poner = (t, tipo, vol) => {
    if (sfx.every((s) => Math.abs(s.t - t) > 1.5)) sfx.push({ t, tipo, vol })
  }
  transiciones.forEach((x) => poner(Math.max(0, x.t - 0.15), 'whoosh', 0.35))
  for (const s of raw.sfx ?? []) {
    const f = porId.get(s.frase)
    if (f && TIPOS_SFX.includes(s.tipo)) poner(f.t0, s.tipo, num(s.vol, 0.15, 0.5, 0.3))
  }

  const titulos = []
  for (const x of raw.titulos ?? []) {
    const f = porId.get(x.frase)
    if (f && typeof x.texto === 'string' && x.texto.trim() && titulos.length < 2) titulos.push({ t: f.t0, dur: Math.min(2.2, Math.max(1.2, f.t1 - f.t0)), texto: x.texto.trim(), ...(Number.isFinite(Number(x.y)) ? { y: num(x.y, 0.12, 0.55, 0.3) } : {}) })
  }

  const enfasis = []
  for (const e of raw.enfasis ?? []) {
    const f = porId.get(e.frase)
    const w = f?.palabras.find((p) => p.w.toLowerCase().includes(String(e.palabra ?? '').toLowerCase()))
    if (w && e.palabra) enfasis.push(w.t0)
  }
  return { zooms, sfx: sfx.sort((a, b) => a.t - b.t), transiciones, titulos, enfasis }
}

export async function planear(palabras, duracion, estilo = null) {
  const vacio = { zooms: [], sfx: [], transiciones: [], titulos: [], enfasis: [] }
  if (!palabras.length) return { ...vacio, origen: 'sin-voz' }
  const fr = frases(palabras)
  const lista = fr.map((f) => `[${f.i}] ${f.t0.toFixed(1)}s-${f.t1.toFixed(1)}s: ${f.texto}`).join('\n')
  try {
    const extra = estilo ? `\n\nESTILO ELEGIDO POR EL CLIENTE: "${estilo.nombre}" (copiado de una referencia; manda sobre la guía general).\nRitmo deseado: zooms ${estilo.ritmo?.zooms}, sonidos ${estilo.ritmo?.sonidos}, transiciones ${estilo.ritmo?.transiciones}; fuerza de zoom máxima ${estilo.ritmo?.fuerza_zoom}.\n${estilo.guia}\n"pocos" = lo mínimo con intención; "medios" = uno cada pocas frases; "muchos" = ritmo marcado, siempre respetando el aire entre efectos.` : ''
    const texto = await claude(`Duración: ${duracion.toFixed(1)} s\n\nFrases:\n${lista}`, extra)
    const json = JSON.parse(texto.slice(texto.indexOf('{'), texto.lastIndexOf('}') + 1))
    return { ...resolver(json, fr, duracion), origen: 'claude' }
  } catch (e) {
    console.error('plan: usando respaldo →', e.message)
    // respaldo: un zoom suave en frases largas espaciadas, sin sonidos
    const zs = []
    let ult = -10
    for (const f of fr) if (f.t0 - ult > 8 && f.t1 - f.t0 > 2) { zs.push({ frase: f.i, fuerza: 1.08 }); ult = f.t0 }
    return { ...resolver({ zooms: zs }, fr, duracion), origen: 'respaldo' }
  }
}
