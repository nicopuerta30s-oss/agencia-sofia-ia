// Diseño «linkedin2» (parte 2 del video de LinkedIn, solo voz): explica cómo funciona la herramienta. `hitos` da, por escena, los segundos
// de cada palabra clave (los usan Remotion y los sonidos). Tiempos absolutos del video final.
import { inicios } from './tiempos-pro.js'

export const pal = (fr, fi, re, n = 0) => {
  const ws = fr[fi].palabras.filter((p) => re.test(p.w))
  return (ws[n] ?? ws[0])?.t0 ?? fr[fi].ini
}

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.1
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { cla: pal(fr, 0, /^Claude/i), chr: pal(fr, 0, /^Chrome/i), tra: pal(fr, 0, /^trabaja/i), har: pal(fr, 0, /^harías/i) })
  f(1, { lin: pal(fr, 1, /^LinkedIn/i), abi: pal(fr, 1, /^abierto/i), con: pal(fr, 1, /^contraseña/i) })
  f(2, { lee: pal(fr, 2, /^lee/i), hoj: pal(fr, 2, /^hoja/i), esc: pal(fr, 2, /^escribe/i), inv: pal(fr, 2, /^inventa/i) })
  f(3, { per: pal(fr, 3, /^perfil/i), arr: pal(fr, 3, /^arregla/i), tit: pal(fr, 3, /^titular/i), des: pal(fr, 3, /^descripción/i), exp: pal(fr, 3, /^experiencia/i), nov: pal(fr, 3, /^noventa/i), apt: pal(fr, 3, /^aptitudes/i) })
  f(4, { bus: pal(fr, 4, /^busca/i), tra: pal(fr, 4, /^trabajos/i), van: pal(fr, 4, /^van/i), pos: pal(fr, 4, /^postula/i), car: pal(fr, 4, /^carta/i), ing: pal(fr, 4, /^inglés/i), sab: pal(fr, 4, /^sabe/i), pre: pal(fr, 4, /^pregunta/i) })
  f(5, { pos: pal(fr, 5, /^posts/i), sem: pal(fr, 5, /^semana/i), pro: pal(fr, 5, /^programados/i) })
  f(6, { tra: pal(fr, 6, /^trabajo/i), cli: pal(fr, 6, /^clientes/i), per: pal(fr, 6, /^perfil/i) })
  f(7, { com: pal(fr, 7, /^Comenta/i), lin: pal(fr, 7, /^LinkedIn/i), exp: pal(fr, 7, /^explico/i), con: pal(fr, 7, /^configurarlo/i) })
  return esc
}

export function sonidosLinkedin2(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.28); p(e.s0, 'hit', 0.2) } })
  const [a, b, c, d, e, g, h, i] = E.map((x) => x.h)
  p(a.cla - 0.15, 'impact', 0.36); p(a.cla, 'shimmer', 0.26); p(a.chr - 0.1, 'pop', 0.3); p(a.chr + 0.5, 'click', 0.3)
  p(b.abi - 0.1, 'ding', 0.3); p(b.con - 0.1, 'impact', 0.38); p(b.con + 0.05, 'drop', 0.22)
  p(c.hoj - 0.1, 'pop', 0.3); for (let k = 0; k < 5; k++) p(c.lee + 0.6 + k * 0.35, 'pop', 0.22); p(c.inv, 'impact', 0.36); p(c.inv + 0.06, 'ding', 0.3)
  for (let k = 0; k < 10; k++) p(d.arr + k * 0.09, 'tick', 0.1)
  p(d.tit, 'ding', 0.26); p(d.des, 'ding', 0.26); p(d.exp, 'ding', 0.26)
  for (let k = 0; k < 9; k++) p(d.exp + 1.0 + k * 0.11, 'tick', 0.14)
  p(d.apt, 'impact', 0.36); p(d.apt + 0.05, 'shimmer', 0.26)
  p(e.tra, 'pop', 0.26); p(e.van, 'ding', 0.3); p(e.van + 0.15, 'tick', 0.2); p(e.pos, 'swipe', 0.26)
  for (let k = 0; k < 8; k++) p(e.pos + 0.3 + k * 0.12, 'tick', 0.1)
  p(e.ing, 'impact', 0.32); p(e.pre - 0.1, 'riser', 0.22); p(e.pre, 'ding', 0.34)
  p(g.pos, 'pop', 0.3); p(g.pro, 'ding', 0.3); p(g.pro + 0.3, 'ding', 0.26); p(g.pro + 0.6, 'ding', 0.26)
  p(h.tra, 'pop', 0.3); p(h.cli, 'pop', 0.3); p(h.per, 'pop', 0.3)
  p(i.com - 0.1, 'impact', 0.36); p(i.lin, 'pop', 0.3); for (let k = 0; k < 8; k++) p(i.lin + 0.2 + k * 0.1, 'tick', 0.12)
  p(i.exp - 0.3, 'click', 0.4); p(i.exp - 0.28, 'ding', 0.34); p(i.exp, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
