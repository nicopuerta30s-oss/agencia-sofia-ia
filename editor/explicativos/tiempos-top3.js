// Diseño «top3» (El Mejor Perfume · 3 perfumes en tendencia para regalar en Navidad): hitos por palabra y sonidos. Tipos: hook, uno, dos, tres, piel, cta.
import { inicios } from './tiempos-pro.js'
import { pal } from './tiempos-hawas.js'

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.4
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { nav: pal(fr, 0, /navidad/i), cua: pal(fr, 0, /cualquiera/i), reg: pal(fr, 0, /^regala/i), tre: pal(fr, 0, /^tres/i), ten: pal(fr, 0, /tendencia/i) })
  f(1, { num: pal(fr, 1, /^n[uú]mero/i), nom: pal(fr, 1, /^yara/i), dul: pal(fr, 1, /dulce/i), cre: pal(fr, 1, /cremoso/i), vai: pal(fr, 1, /vainilla/i), fru: pal(fr, 1, /fruta/i), ell: pal(fr, 1, /ella/i), rec: pal(fr, 1, /reconoce/i) })
  f(2, { num: pal(fr, 2, /^n[uú]mero/i), nom: pal(fr, 2, /khamrah/i), can: pal(fr, 2, /canela/i), vai: pal(fr, 2, /vainilla/i), cal: pal(fr, 2, /c[aá]lido/i), dic: pal(fr, 2, /diciembre/i), ell: pal(fr, 2, /ella/i), el: pal(fr, 2, /^[eé]l[.,]?$/i) })
  f(3, { num: pal(fr, 3, /^n[uú]mero|[uú]ltimo/i), nom: pal(fr, 3, /asad/i), int: pal(fr, 3, /intenso/i), pim: pal(fr, 3, /pimienta/i), tab: pal(fr, 3, /tabaco/i), hom: pal(fr, 3, /hombre/i), not: pal(fr, 3, /^note/i) })
  f(4, { mej: pal(fr, 4, /mejor/i), pie: pal(fr, 4, /piel/i), hor: pal(fr, 4, /hora/i) })
  f(5, { mej: pal(fr, 5, /mejor|mati/i), pre: pal(fr, 5, /49/), tie: pal(fr, 5, /tienes/i), com: pal(fr, 5, /comenta/i), reg: pal(fr, 5, /regalo/i), esc: pal(fr, 5, /escoger/i) })
  return esc
}

export function sonidosTop3(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.25, 'swipe', 0.3); p(e.s0 + 0.08, 'impact', 0.3) } })
  const [a, b, c, d, e, f] = E.map((x) => x.h)
  p(0, 'impact', 0.4); p(0.1, 'swipe', 0.3); p(a.nav, 'shimmer', 0.26); p(a.cua - 0.05, 'pop', 0.3); p(a.cua + 0.5, 'hit', 0.3); p(a.reg, 'swipe', 0.24)
  p(a.tre - 0.2, 'riser', 0.26); p(a.tre, 'impact', 0.5); p(a.tre + 0.05, 'drop', 0.26); for (let k = 0; k < 3; k++) p(a.tre + 0.2 + k * 0.18, 'pop', 0.24)
  p(a.ten - 0.05, 'impact', 0.36); p(a.ten + 0.05, 'ding', 0.32)
  const rec = (h, ks) => { p(h.num - 0.05, 'impact', 0.46); p(h.num, 'shimmer', 0.26); p(h.nom - 0.1, 'riser', 0.2); p(h.nom + 0.08, 'ding', 0.32); ks.forEach((t) => { p(t - 0.05, 'swipe', 0.18); p(t + 0.08, 'pop', 0.3) }) }
  rec(b, [b.dul, b.cre, b.vai, b.fru]); p(b.ell, 'ding', 0.3); p(b.rec, 'impact', 0.4); p(b.rec + 0.05, 'shimmer', 0.3)
  rec(c, [c.can, c.vai, c.cal]); p(c.dic, 'shimmer', 0.3); p(c.ell, 'ding', 0.26); p(c.el, 'ding', 0.3)
  rec(d, [d.pim, d.tab]); p(d.int - 0.15, 'riser', 0.28); p(d.int + 0.2, 'impact', 0.44); p(d.hom, 'ding', 0.3); p(d.not - 0.05, 'impact', 0.42); p(d.not, 'drop', 0.26)
  p(e.mej, 'pop', 0.3); p(e.pie - 0.1, 'riser', 0.22); p(e.pie + 0.1, 'impact', 0.42); p(e.hor - 0.05, 'reverse', 0.2); p(e.hor + 0.1, 'hit', 0.34)
  p(f.mej, 'impact', 0.36); if (f.pre > f.mej) p(f.pre, 'ding', 0.34); p(f.mej + 0.05, 'shimmer', 0.3); p(f.tie, 'pop', 0.28)
  for (let k = 0; k < 6; k++) p(f.com + 0.1 + k * 0.1, 'tick', 0.16)
  p(f.reg + 0.45, 'click', 0.4); p(f.reg + 0.5, 'ding', 0.34); p(f.esc, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
