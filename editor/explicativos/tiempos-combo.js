// Diseño «combo» (Santa Mati · combo de Navidad): una caja de regalo negra y dorada que se abre, se llena de fragancias y se cierra con moño.
// `hitos` da, por escena, los segundos de cada palabra clave (los usan Remotion y los sonidos). Tiempos absolutos del video final.
import { inicios } from './tiempos-pro.js'

export const pal = (fr, fi, re, n = 0) => {
  const ws = fr[fi].palabras.filter((p) => re.test(p.w))
  return (ws[n] ?? ws[0])?.t0 ?? fr[fi].ini
}

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.4
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { arm: pal(fr, 0, /^Arma/i), com: pal(fr, 0, /^combo/i), nav: pal(fr, 0, /^navidad/i), bla: pal(fr, 0, /^Black/i), san: pal(fr, 0, /^Santa/i) })
  f(1, { dos: pal(fr, 1, /^dos/i), tres: pal(fr, 1, /^tres/i), cua: pal(fr, 1, /^cuatro/i), ins: pal(fr, 1, /^inspiradas/i), exc: pal(fr, 1, /^excelente/i), des: pal(fr, 1, /^descuento/i) })
  f(2, { reg: pal(fr, 2, /^regalar/i), mam: pal(fr, 2, /^mamá/i), her: pal(fr, 2, /^hermana/i), ami: pal(fr, 2, /^amiga/i), par: pal(fr, 2, /^pareja/i), sin: pal(fr, 2, /^sin/i), for: pal(fr, 2, /^fortuna/i) })
  f(3, { lin: pal(fr, 3, /^link/i), bio: pal(fr, 3, /^bio/i), esc: pal(fr, 3, /^escoge/i), fav: pal(fr, 3, /^favoritas/i), ped: pal(fr, 3, /^pedido/i), hoy: pal(fr, 3, /^hoy/i) })
  f(4, { com: pal(fr, 4, /^comenta/i), cuan: pal(fr, 4, /^cuántas/i), fra: pal(fr, 4, /^fr[ai]gancias/i), lle: pal(fr, 4, /^llevar/i) })
  f(5, { san: pal(fr, 5, /^Santa/i), fra: pal(fr, 5, /^fr[ai]gancia/i), que: pal(fr, 5, /^quieres/i), pre: pal(fr, 5, /^precio/i), pue: pal(fr, 5, /^puedes/i) })
  return esc
}

export function sonidosCombo(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.26); p(e.s0, 'hit', 0.16) } })
  const [a, b, c, d, e, g] = E.map((x) => x.h)
  p(a.arm, 'pop', 0.3); p(a.com, 'impact', 0.34); p(a.nav, 'shimmer', 0.24); p(a.nav + 0.05, 'ding', 0.26)
  p(a.bla - 0.1, 'swipe', 0.3); p(a.bla + 0.25, 'impact', 0.4)
  p(a.san, 'pop', 0.34); p(a.san + 0.1, 'impact', 0.36); p(a.san + 0.15, 'shimmer', 0.26)
  p(b.dos - 0.5, 'swipe', 0.26); p(b.dos, 'drop', 0.26); p(b.dos + 0.08, 'pop', 0.28); p(b.dos + 0.3, 'pop', 0.26)
  p(b.tres, 'drop', 0.26); p(b.tres + 0.08, 'pop', 0.28); p(b.cua, 'drop', 0.26); p(b.cua + 0.08, 'pop', 0.3)
  p(b.ins, 'shimmer', 0.3); p(b.exc - 0.1, 'riser', 0.2); p(b.exc + 0.2, 'impact', 0.4); p(b.des, 'ding', 0.34)
  p(c.reg - 0.15, 'swipe', 0.28); p(c.reg + 0.2, 'pop', 0.3); p(c.reg + 0.3, 'ding', 0.26)
  ;[c.mam, c.her, c.ami, c.par].forEach((t) => { p(t, 'pop', 0.3); p(t + 0.05, 'tick', 0.18) })
  p(c.sin, 'impact', 0.32); p(c.for, 'ding', 0.34); p(c.for + 0.05, 'shimmer', 0.26)
  p(d.lin - 0.3, 'pop', 0.26); p(d.lin, 'click', 0.36); p(d.lin + 0.02, 'tick', 0.26)
  ;[0, 1, 2, 3].forEach((k) => { p(d.fav + k * 0.2, 'pop', 0.26) }); p(d.ped, 'pop', 0.3); p(d.hoy, 'impact', 0.4); p(d.hoy + 0.05, 'ding', 0.32)
  p(e.com, 'pop', 0.3); for (let k = 0; k < 3; k++) p(e.com + 0.35 + k * 0.2, 'tick', 0.18)
  p(e.fra + 0.3, 'click', 0.4); p(e.fra + 0.35, 'ding', 0.34); p(e.lle, 'pop', 0.3)
  p(g.san, 'impact', 0.36); p(g.san + 0.05, 'shimmer', 0.28); p(g.que, 'pop', 0.26); p(g.pre, 'pop', 0.26); p(g.pue, 'ding', 0.36); p(g.pue + 0.05, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
