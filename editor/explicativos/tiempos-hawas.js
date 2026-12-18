// Diseño «hawas» (Elmejorperfume · guía de la línea Hawas de Rasasi): fondo azul noche con oro, frascos dibujados y estelas de aroma.
// `hitos` da, por escena, los segundos de cada palabra clave. Tiempos absolutos del video final.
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
  f(0, { cual: pal(fr, 0, /cu[aá]l/i), has: pal(fr, 0, /hawas/i), ras: pal(fr, 0, /rasasi/i), con: pal(fr, 0, /contigo/i), tod: pal(fr, 1, /todos/i), nom: pal(fr, 1, /llaman/i), hue: pal(fr, 1, /huelen/i), igu: pal(fr, 1, /igual/i) })
  f(1, { lin: pal(fr, 2, /l[ií]neas/i), ped: pal(fr, 2, /pedidas/i), ver: pal(fr, 2, /versiones/i), ras: pal(fr, 2, /rasasi/i) })
  f(2, { cla: pal(fr, 3, /cl[aá]sica/i), fre: pal(fr, 3, /fresca/i), acu: pal(fr, 3, /acu[aá]tica/i), cal: pal(fr, 3, /calor/i) })
  f(3, { ice: pal(fr, 4, /ice/i), fri: pal(fr, 4, /fr[ií]a/i), tod: pal(fr, 4, /todav[ií]a/i) })
  f(4, { ton: pal(fr, 5, /tono/i), dul: pal(fr, 5, /dulces/i), int: pal(fr, 5, /intensas/i), otr: pal(fr, 5, /otras/i) })
  f(5, { dia: pal(fr, 6, /d[ií]a/i), fres: pal(fr, 6, /frescas/i), noc: pal(fr, 6, /noche/i), dul: pal(fr, 6, /dulces/i) })
  f(6, { nin: pal(fr, 7, /ninguna/i), mej: pal(fr, 7, /mejor/i), pie: pal(fr, 7, /piel/i), cli: pal(fr, 7, /clima/i) })
  f(7, { com: pal(fr, 8, /comenta/i), has: pal(fr, 8, /hawas/i), esc: pal(fr, 8, /escoger/i), tuy: pal(fr, 8, /tuya/i) })
  return esc
}

export function sonidosHawas(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.26); p(e.s0, 'hit', 0.16) } })
  const [a, b, c, d, e, f, g, h] = E.map((x) => x.h)
  // 1 pregunta
  p(0.25, 'pop', 0.26); p(a.has, 'impact', 0.34); p(a.ras, 'pop', 0.26); p(a.con, 'ding', 0.3)
  p(a.tod, 'pop', 0.22); p(a.nom, 'tick', 0.2); p(a.hue, 'riser', 0.2); p(a.igu, 'impact', 0.34); p(a.igu + 0.05, 'shimmer', 0.22)
  // 2 línea
  p(b.ras - 0.1, 'swipe', 0.24); p(b.ped - 0.2, 'riser', 0.2); p(b.ped + 0.15, 'impact', 0.36); p(b.ped + 0.2, 'ding', 0.3)
  for (let k = 0; k < 5; k++) p(b.ver + k * 0.12, 'pop', 0.22)
  // 3 clásica
  p(c.cla, 'impact', 0.34); p(c.fre, 'pop', 0.28); p(c.fre + 0.04, 'shimmer', 0.2); p(c.acu, 'pop', 0.28); p(c.acu + 0.05, 'reverse', 0.16); p(c.cal, 'impact', 0.3); p(c.cal + 0.05, 'ding', 0.28)
  // 4 ice
  p(d.tod - 0.1, 'swipe', 0.2); p(d.ice, 'impact', 0.42); p(d.ice + 0.05, 'shimmer', 0.3); p(d.ice + 0.1, 'ding', 0.34); p(d.fri, 'drop', 0.22); p(d.fri + 0.05, 'shimmer', 0.26)
  // 5 dulces
  p(e.otr, 'pop', 0.24); p(e.ton - 0.4, 'riser', 0.22); p(e.ton, 'impact', 0.32); p(e.dul, 'pop', 0.3); p(e.dul + 0.05, 'ding', 0.26); p(e.int, 'impact', 0.4); p(e.int + 0.05, 'shimmer', 0.26)
  // 6 día / noche
  p(f.dia, 'pop', 0.28); p(f.dia + 0.05, 'ding', 0.26); p(f.fres, 'pop', 0.26); p(f.noc - 0.3, 'reverse', 0.2); p(f.noc, 'impact', 0.34); p(f.noc + 0.05, 'shimmer', 0.26); p(f.dul, 'pop', 0.28)
  // 7 piel y clima
  p(g.nin, 'pop', 0.24); p(g.mej, 'impact', 0.36); p(g.pie, 'pop', 0.3); p(g.pie + 0.05, 'tick', 0.2); p(g.cli, 'pop', 0.3); p(g.cli + 0.05, 'shimmer', 0.22)
  // 8 comenta
  for (let k = 0; k < 6; k++) p(h.com + 0.1 + k * 0.13, 'tick', 0.16)
  p(h.has + 0.3, 'click', 0.4); p(h.has + 0.35, 'ding', 0.34); p(h.esc, 'pop', 0.28); p(h.tuy, 'impact', 0.36); p(h.tuy + 0.05, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
