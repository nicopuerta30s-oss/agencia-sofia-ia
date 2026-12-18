// Sonidos del diseño «velvet»: cada toque del dedo suena, y cada objeto que sale del celular tiene su efecto. Tiempos en segundos del video final.
import { readFileSync } from 'node:fs'

const TAPS = JSON.parse(readFileSync(new URL('./remotion/velvet-taps.json', import.meta.url), 'utf8')).taps
const palabra = (fr, fi, re) => fr[fi].palabras.find((p) => re.test(p.w))?.t0 ?? fr[fi].ini

export function sonidosVelvet(fr) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const fw = { mujer: palabra(fr, 2, /^mujer/i), hombre: palabra(fr, 2, /^hombre/i), arabes: palabra(fr, 2, /^árabes/i) }
  TAPS.forEach((q) => { const t = q.real ? q.t : fw[q.k] ?? q.t; p(t, q.k === 'cta' ? 'click' : 'tick', q.k === 'cta' ? 0.4 : 0.26); p(t + 0.02, 'click', 0.2) })
  const wV = palabra(fr, 0, /^veinte/i)
  p(0.1, 'swipe', 0.28); p(0.6, 'pop', 0.3)
  p(wV, 'impact', 0.4); p(wV + 0.05, 'shimmer', 0.22)
  p(7.0, 'pop', 0.26)
  for (let k = 0; k < 9; k++) p(7.4 + k * 0.17, 'tick', 0.1)
  p(9.9, 'pop', 0.26); p(palabra(fr, 1, /^Ofertas/i), 'pop', 0.3)
  ;[/^mujer/i, /^hombre/i, /^árabes/i, /^decants/i].forEach((re) => p(palabra(fr, 2, re), 'pop', 0.3))
  ;[18.2, 19.5, 22.2, 25.4].forEach((t) => p(t, 'pop', 0.22))
  const add = TAPS.find((q) => q.k === 'agregar').t
  p(add + 0.05, 'swipe', 0.26); p(add + 0.8, 'pop', 0.3)
  p(TAPS.find((q) => q.k === 'finalizar').t + 0.12, 'ding', 0.3)
  ;[/^tarjeta/i, /^PSE/i, /^Nequi/i, /^Bancolombia/i].forEach((re) => p(palabra(fr, 4, re), 'pop', 0.3))
  p(24.9, 'ding', 0.3)
  const wE = palabra(fr, 4, /^enviamos/i)
  p(wE - 0.2, 'swipe', 0.3); p(wE - 0.2, 'riser', 0.18); p(wE + 0.1, 'pop', 0.3); p(palabra(fr, 4, /^todo/i), 'pop', 0.3); p(palabra(fr, 4, /^guía/i), 'pop', 0.3); p(28.2, 'hit', 0.22)
  const wM = palabra(fr, 5, /^muestra/i)
  p(28.9, 'pop', 0.34); p(29.5, 'pop', 0.2); p(wM, 'shimmer', 0.3); p(wM + 0.03, 'ding', 0.3)
  const wB = palabra(fr, 6, /^mejor/i)
  p(wB - 0.3, 'impact', 0.4); for (let k = 0; k < 5; k++) p(wB + 0.2 + k * 0.18, 'tick', 0.2)
  p(palabra(fr, 6, /^acaban/i), 'drop', 0.26)
  p(34.9, 'riser', 0.22); p(35.3, 'pop', 0.34); p(35.35, 'impact', 0.32)
  const cta = TAPS.find((q) => q.k === 'cta').t
  p(cta + 0.05, 'ding', 0.34); p(cta + 0.08, 'shimmer', 0.28)
  return s.sort((a, b) => a[0] - b[0])
}
