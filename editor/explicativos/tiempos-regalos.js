// Diseño «regalos» (Elmejorperfume · Navidad + Black Friday): etiquetas de regalo que cuelgan y se balancean sobre un fondo rojo con nieve.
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
  f(0, { reg: pal(fr, 0, /^regalos/i), nav: pal(fr, 0, /^navidad/i), bla: pal(fr, 0, /^Black/i), fri: pal(fr, 0, /^Friday/i), opo: pal(fr, 0, /^oportunidad/i) })
  f(1, { emp: pal(fr, 1, /^mejor/i), per: pal(fr, 1, /^perfumes/i), ori: pal(fr, 1, /^originales/i), mam: pal(fr, 1, /^mamá/i), pap: pal(fr, 1, /^papá/i), par: pal(fr, 1, /^pareja/i), ami: pal(fr, 1, /^amigos/i), des: pal(fr, 1, /^descuento/i), bue: pal(fr, 1, /^buen/i) })
  f(2, { reg: pal(fr, 2, /^regalos/i), vez: pal(fr, 2, /^vez/i), env: pal(fr, 2, /^envíos/i), pais: pal(fr, 2, /^país/i), todo: pal(fr, 2, /^todo/i) })
  f(3, { lin: pal(fr, 3, /^link/i), bio: pal(fr, 3, /^bio/i), esc: pal(fr, 3, /^escoge/i), uno: pal(fr, 3, /^uno/i), per: pal(fr, 3, /^persona/i), ped: pal(fr, 3, /^pedido/i), hoy: pal(fr, 3, /^hoy/i) })
  f(4, { com: pal(fr, 4, /^Comenta/i), reg: pal(fr, 4, /^regalo/i), rec: pal(fr, 4, /^recomendamos/i), per: pal(fr, 4, /^perfecto/i), uno: pal(fr, 4, /^uno/i) })
  return esc
}

export function sonidosRegalos(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.28); p(e.s0, 'hit', 0.18) } })
  const [a, b, c, d, e] = E.map((x) => x.h)
  // 1 navidad + black friday
  p(0.25, 'pop', 0.28); for (let k = 0; k < 4; k++) p(a.reg + k * 0.14, 'pop', 0.22)
  p(a.nav, 'shimmer', 0.26); p(a.nav + 0.05, 'ding', 0.28)
  p(a.bla - 0.1, 'swipe', 0.28); p(a.bla + 0.3, 'impact', 0.44); p(a.bla + 0.35, 'drop', 0.22)
  p(a.opo, 'impact', 0.36); p(a.opo + 0.05, 'ding', 0.32); p(a.opo + 0.08, 'shimmer', 0.26)
  // 2 perfumes
  p(b.emp - 0.1, 'swipe', 0.26); p(b.emp + 0.25, 'impact', 0.34); p(b.per, 'pop', 0.26); p(b.ori, 'pop', 0.28); p(b.ori + 0.05, 'shimmer', 0.2)
  ;[b.mam, b.pap, b.par, b.ami].forEach((t) => { p(t, 'pop', 0.3); p(t + 0.05, 'tick', 0.18) })
  p(b.bue - 0.1, 'riser', 0.2); p(b.bue + 0.25, 'impact', 0.4); p(b.des, 'ding', 0.34)
  // 3 envíos
  ;[0, 1, 2, 3].forEach((k) => { p(c.reg + 0.1 + k * 0.28, 'tick', 0.22); p(c.reg + 0.14 + k * 0.28, 'pop', 0.22) })
  p(c.vez, 'impact', 0.34); p(c.env - 0.1, 'swipe', 0.28); p(c.env, 'riser', 0.18); p(c.todo, 'pop', 0.28); p(c.pais, 'ding', 0.32)
  // 4 pedido
  p(d.lin - 0.3, 'pop', 0.26); p(d.lin, 'click', 0.36); p(d.lin + 0.02, 'tick', 0.26)
  ;[0, 1, 2, 3].forEach((k) => { p(d.uno + k * 0.26, 'pop', 0.26); p(d.uno + 0.06 + k * 0.26, 'tick', 0.2) })
  p(d.ped, 'pop', 0.3); p(d.hoy, 'impact', 0.4); p(d.hoy + 0.05, 'ding', 0.32)
  // 5 comenta
  for (let k = 0; k < 6; k++) p(e.com + 0.1 + k * 0.14, 'tick', 0.16)
  p(e.reg + 0.15, 'click', 0.4); p(e.reg + 0.2, 'ding', 0.34); p(e.reg + 0.22, 'shimmer', 0.26)
  ;[0, 1, 2, 3].forEach((k) => { p(e.rec + k * 0.33, 'pop', 0.28) })
  p(e.per, 'impact', 0.36); p(e.per + 0.05, 'ding', 0.34); p(e.per + 0.08, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
