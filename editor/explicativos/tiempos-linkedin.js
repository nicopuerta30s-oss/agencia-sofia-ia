// Diseño «linkedin»: tu cara a la izquierda (recortada del PiP del iPhone) y a la derecha / abajo, el escenario animado.
// `hitos` da, por escena, los segundos de cada palabra clave (los usan Remotion y los sonidos). Tiempos absolutos del video final.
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
  f(0, { per: pal(fr, 0, /^personas/i), lin: pal(fr, 0, /^LinkedIn/i) })
  f(1, { dat: pal(fr, 1, /^datos/i), man: pal(fr, 1, /^manual/i) })
  f(2, { her: pal(fr, 2, /^herramienta/i), ia: pal(fr, 2, /^inteligencia/i) })
  f(3, { hoj: pal(fr, 3, /^hoja/i), vid: pal(fr, 3, /^vida/i) })
  f(4, { con: pal(fr, 4, /^conectar/i), lin: pal(fr, 4, /^LinkedIn/i), tod: pal(fr, 4, /^todo/i), fun: pal(fr, 4, /^funciona/i) })
  return esc
}

export function sonidosLinkedin(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.28); p(e.s0, 'hit', 0.18) } })
  const [a, b, c, d, e] = E.map((x) => x.h)
  p(a.per - 0.1, 'pop', 0.26); p(a.lin - 0.1, 'impact', 0.34); p(a.lin, 'ding', 0.3)
  for (let k = 0; k < 8; k++) p(b.dat + 0.2 + k * 0.3, 'tick', 0.12)
  p(b.man - 0.05, 'impact', 0.3); p(b.man + 0.05, 'drop', 0.2)
  p(c.her - 0.1, 'pop', 0.3); p(c.her + 0.1, 'shimmer', 0.22); p(c.ia - 0.1, 'riser', 0.22); p(c.ia + 0.3, 'ding', 0.3)
  p(d.hoj - 0.2, 'pop', 0.28); p(d.vid, 'swipe', 0.26); p(d.vid + 0.5, 'ding', 0.3)
  p(e.con - 0.1, 'pop', 0.28)
  for (let k = 0; k < 6; k++) p(e.tod - 0.9 + k * 0.28, 'tick', 0.22)
  p(e.tod, 'impact', 0.36); p(e.tod + 0.05, 'shimmer', 0.26); p(e.fun - 0.1, 'pop', 0.3); p(e.fun + 0.1, 'ding', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
