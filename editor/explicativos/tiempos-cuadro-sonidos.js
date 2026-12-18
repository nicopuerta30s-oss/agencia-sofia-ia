// Sonidos del diseño «cuadro»: se leen los toques reales de la landing desde pauta-taps.json (solo en Node, no en Remotion).
import { readFileSync } from 'node:fs'
import { hitos } from './tiempos-cuadro.js'

const TAPS = JSON.parse(readFileSync(new URL('./remotion/pauta-taps.json', import.meta.url), 'utf8')).taps

export function sonidosCuadro(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.28); p(e.s0, 'hit', 0.18) } })
  const [a, b, c, d, e, g, h, i, j] = E.map((x) => x.h)
  // 1 pauta
  p(a.pau - 0.1, 'pop', 0.32); p(a.pau + 0.1, 'shimmer', 0.2)
  for (let k = 0; k < 5; k++) p(a.cli + k * 0.12, 'pop', 0.2)
  for (let k = 0; k < 9; k++) p(a.mil + k * 0.1, 'tick', 0.13)
  p(a.pes, 'impact', 0.38); p(a.pes + 0.05, 'ding', 0.3)
  // 2 automatización
  ;[5.55, 5.88, 6.21, 6.54].forEach((t) => { p(t, 'pop', 0.24); p(t + 0.35, 'tick', 0.22) })
  p(b.pro, 'impact', 0.34); p(b.pro + 0.05, 'ding', 0.3)
  // 3 agente
  ;[8.0, 9.4, 10.2, 10.9].forEach((t) => p(t, 'pop', 0.26)); p(8.75, 'tick', 0.14); p(9.0, 'tick', 0.14); p(c.pro, 'impact', 0.36); p(c.pro + 0.05, 'ding', 0.32)
  // 4 web
  ;[13.77, 14.0, 14.24, 14.5].forEach((t) => p(t, 'pop', 0.24)); p(d.con - 0.1, 'swipe', 0.26); p(d.uno, 'pop', 0.3); p(d.cre, 'riser', 0.2); p(d.neg, 'pop', 0.28); p(d.age, 'pop', 0.28); p(18.2, 'ding', 0.3)
  // 5 creativos
  ;[20.2, 20.55, 20.9].forEach((t) => p(t, 'pop', 0.28)); p(e.cre, 'shimmer', 0.24)
  ;[22.1, 22.35, 22.6, 22.85].forEach((t) => p(t, 'tick', 0.22)); p(e.con, 'impact', 0.36); p(e.con + 0.15, 'drop', 0.2)
  // 6 landing (celular)
  p(g.mue - 0.6, 'swipe', 0.3); p(g.mue - 0.2, 'pop', 0.3); p(g.mue + 0.3, 'shimmer', 0.2)
  // toques de la landing
  TAPS.forEach((q) => { p(q.t, 'tick', 0.26); p(q.t + 0.02, 'click', 0.22) })
  // 7 agenda (pasos)
  p(h.age, 'pop', 0.28)
  ;['dia', 'hora', 'interes'].forEach((k) => { const q = TAPS.find((x) => x.k === k); if (q) { p(q.t + 0.15, 'ding', 0.28); p(q.t + 0.2, 'pop', 0.22) } })
  p(h.aco, 'swipe', 0.26); p(h.aco + 0.15, 'pop', 0.3)
  // 8 próxima semana
  for (let k = 0; k < 7; k++) p(i.pro + 0.1 + k * 0.28, 'tick', 0.16)
  p(i.cam, 'pop', 0.3); p(i.res - 0.1, 'riser', 0.2); p(i.res, 'impact', 0.36); p(i.res + 0.05, 'shimmer', 0.24)
  // 9 seguir
  p(j.sig - 0.1, 'pop', 0.3); p(36.95, 'click', 0.4); p(36.97, 'ding', 0.34); p(37.2, 'ding', 0.3); p(37.22, 'shimmer', 0.26); p(j.res, 'pop', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
