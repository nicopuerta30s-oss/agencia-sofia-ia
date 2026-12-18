// Diseño «yaramp» (El Mejor Perfume · Yara o Yara Elixir): mismos hitos de palabras que «yara»; sonidos más secos y graves (negro + rojo).
import { hitos } from './tiempos-yara.js'
export { hitos }

export function sonidosYaramp(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.25, 'swipe', 0.28); p(e.s0 + 0.1, 'impact', 0.2) } })
  const [a, b, c, d, e, f] = E.map((x) => x.h)
  p(0, 'impact', 0.36); p(0.1, 'swipe', 0.3); p(a.yar, 'pop', 0.3); p(a.eli - 0.12, 'riser', 0.22); p(a.eli + 0.1, 'impact', 0.5); p(a.eli + 0.12, 'drop', 0.26)
  p(a.fra, 'tick', 0.22); p(a.fra + 0.4, 'riser', 0.16); p(a.igu, 'ding', 0.3); p(a.olo, 'reverse', 0.2); p(a.olo + 0.15, 'impact', 0.4)
  p(b.yar, 'pop', 0.28); p(b.ped - 0.1, 'riser', 0.18); p(b.ped + 0.15, 'impact', 0.36); p(b.lat, 'ding', 0.26)
  ;[b.sua, b.cre, b.dul].forEach((t) => { p(t - 0.05, 'swipe', 0.2); p(t + 0.1, 'click', 0.3); p(t + 0.15, 'pop', 0.26) })
  p(b.ins, 'impact', 0.36); p(b.ins + 0.05, 'shimmer', 0.3)
  p(c.eli, 'impact', 0.4); p(c.eli + 0.05, 'shimmer', 0.24); p(c.par, 'pop', 0.24); p(c.per, 'pop', 0.24)
  p(c.pro - 0.15, 'riser', 0.28); p(c.pro + 0.1, 'tick', 0.2); p(c.int - 0.05, 'reverse', 0.2); p(c.int + 0.1, 'impact', 0.5); p(c.int + 0.15, 'ding', 0.32)
  p(d.con, 'pop', 0.28); p(d.con + 0.1, 'reverse', 0.16); p(d.nom - 0.1, 'swipe', 0.24); p(d.nom + 0.1, 'click', 0.4); p(d.nom + 0.12, 'ding', 0.32); p(d.pag, 'impact', 0.36)
  p(e.del, 'pop', 0.28); p(e.del + 0.05, 'shimmer', 0.22); p(e.mar - 0.1, 'reverse', 0.2); p(e.mar + 0.1, 'impact', 0.38); p(e.des, 'impact', 0.42); p(e.des + 0.05, 'shimmer', 0.3)
  p(f.cua, 'pop', 0.28); p(f.cua + 0.3, 'tick', 0.2); p(f.cua + 0.7, 'tick', 0.2)
  for (let k = 0; k < 4; k++) p(f.com + 0.15 + k * 0.14, 'tick', 0.16)
  p(f.com + 0.8, 'click', 0.4); p(f.com + 0.85, 'ding', 0.34); p(f.ole, 'impact', 0.38); p(f.ole + 0.05, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
