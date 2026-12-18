// Diseño «alerta» (anuncio de Facebook 2, solo voz): un error en nómina o seguridad social sale caro. `hitos` da, por escena, los segundos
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
  f(0, { err: pal(fr, 0, /^error/i), nom: pal(fr, 0, /^nómina/i), car: pal(fr, 0, /^caro/i) })
  f(1, { dig: pal(fr, 1, /^digitado/i), afi: pal(fr, 1, /^afiliar/i), mal: pal(fr, 1, /^mal/i, 1), mul: pal(fr, 1, /^multas/i), int: pal(fr, 1, /^intereses/i), rep: pal(fr, 1, /^reprocesos/i) })
  f(2, { pee: pal(fr, 2, /^peor/i), tar: pal(fr, 2, /^tarde/i), cob: pal(fr, 2, /^cobraron/i) })
  f(3, { sab: pal(fr, 3, /^saber/i), err: pal(fr, 3, /^error/i), cue: pal(fr, 3, /^cuesta/i), dem: pal(fr, 3, /^demasiado/i) })
  f(4, { mej: pal(fr, 4, /^mejor/i), esp: pal(fr, 4, /^especializado/i), rev: pal(fr, 4, /^revise/i), mes: pal(fr, 4, /^mes/i) })
  f(5, { fun: pal(fr, 5, /^Fundadores/i), rev: pal(fr, 5, /^revisamos/i), nom: pal(fr, 5, /^nómina/i), pla: pal(fr, 5, /^planilla/i), tar: pal(fr, 5, /^tarde/i), due: pal(fr, 5, /^duerma/i) })
  f(6, { lle: pal(fr, 6, /^Llen[ae]/i), for: pal(fr, 6, /^formulario/i), min: pal(fr, 6, /^minuto/i) })
  f(7, { des: pal(fr, 7, /^después/i), hab: pal(fr, 7, /^hablando/i), wha: pal(fr, 7, /^whatsapp/i), ell: pal(fr, 7, /^Ellos/i), exp: pal(fr, 7, /^explican/i), dud: pal(fr, 7, /^dudas/i) })
  f(8, { toq: pal(fr, 8, /^Toque/i), bot: pal(fr, 8, /^botón/i), for: pal(fr, 8, /^formulario/i), hab: pal(fr, 8, /^hablemos/i), wha: pal(fr, 8, /^whatsapp/i) })
  return esc
}

export function sonidosAlerta(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.28); p(e.s0, 'hit', 0.2) } })
  const [a, b, c, d, e, f, g, h, i] = E.map((x) => x.h)
  p(a.err - 0.05, 'impact', 0.4); p(a.err, 'drop', 0.26); p(a.car - 0.1, 'impact', 0.4)
  p(b.dig, 'pop', 0.3); p(b.afi, 'pop', 0.3); p(b.mal, 'pop', 0.3); p(b.mul, 'impact', 0.34); p(b.int, 'impact', 0.3); p(b.rep, 'impact', 0.3)
  p(c.pee, 'pop', 0.3); p(c.tar - 0.05, 'impact', 0.4); p(c.cob - 0.1, 'riser', 0.2); p(c.cob, 'drop', 0.3)
  p(d.sab, 'pop', 0.3); p(d.err, 'pop', 0.3); for (let k = 0; k < 9; k++) p(d.cue + k * 0.09, 'tick', 0.16); p(d.dem - 0.05, 'impact', 0.42)
  for (let k = 0; k < 5; k++) p(e.rev + 0.15 + k * 0.32, 'ding', 0.26); p(e.esp, 'pop', 0.3); p(e.mes - 0.05, 'impact', 0.34)
  p(f.fun - 0.15, 'impact', 0.36); p(f.fun, 'shimmer', 0.26); p(f.rev, 'ding', 0.3); p(f.pla, 'ding', 0.3); p(f.due, 'shimmer', 0.3)
  for (let k = 0; k < 16; k++) p(g.lle + 0.1 + k * 0.11, 'tick', 0.1)
  p(g.min, 'pop', 0.3); p(g.min + 0.1, 'click', 0.36); p(g.min + 0.15, 'ding', 0.34)
  p(h.des, 'pop', 0.26); p(h.ell, 'ding', 0.3); p(h.exp, 'pop', 0.26); p(h.dud, 'ding', 0.3); p(h.wha, 'pop', 0.3)
  p(i.toq - 0.1, 'impact', 0.36); p(i.for - 0.1, 'click', 0.4); p(i.for, 'ding', 0.34); p(i.hab - 0.1, 'impact', 0.34); p(i.hab, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
