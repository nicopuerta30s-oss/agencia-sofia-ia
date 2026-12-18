// Diseño «fundadores» (anuncio de Facebook de nómina y seguridad social, solo voz). `hitos` da, por escena, los segundos de cada palabra clave
// (los usan Remotion y los sonidos). Tiempos absolutos del video final.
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
  f(0, { mes: pal(fr, 0, /^mes/i), ali: pal(fr, 0, /^alguien/i), dia: pal(fr, 0, /^días/i), nom: pal(fr, 0, /^nómina/i) })
  f(1, { cal: pal(fr, 1, /^calcular/i), liq: pal(fr, 1, /^liquidar/i), seg: pal(fr, 1, /^seguridad/i), cor: pal(fr, 1, /^corregir/i), neg: pal(fr, 1, /^negocio/i) })
  f(2, { fal: pal(fr, 2, /^falla/i), mul: pal(fr, 2, /^multa/i) })
  f(3, { nos: pal(fr, 3, /^Nosotros/i), man: pal(fr, 3, /^manejamos/i), ust: pal(fr, 3, /^usted/i) })
  f(4, { liq: pal(fr, 4, /^Liquidamos/i), pag: pal(fr, 4, /^pagamos/i), ent: pal(fr, 4, /^entregamos/i), usu: pal(fr, 4, /^Usted/i), pla: pal(fr, 4, /^planilla/i) })
  f(5, { lle: pal(fr, 5, /^Llen[ae]/i), for: pal(fr, 5, /^formulario/i), min: pal(fr, 5, /^minuto/i) })
  f(6, { des: pal(fr, 6, /^después/i), hab: pal(fr, 6, /^hablando/i), wha: pal(fr, 6, /^whatsapp/i), ell: pal(fr, 6, /^Ellos/i), exp: pal(fr, 6, /^explican/i), dud: pal(fr, 6, /^dudas/i) })
  f(7, { toq: pal(fr, 7, /^Toque/i), bot: pal(fr, 7, /^botón/i), for: pal(fr, 7, /^formulario/i), hab: pal(fr, 7, /^hablemos/i), wha: pal(fr, 7, /^whatsapp/i) })
  return esc
}

export function sonidosFundadores(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.28); p(e.s0, 'hit', 0.2) } })
  const [a, b, c, d, e, g, h, i] = E.map((x) => x.h)
  for (let k = 0; k < 9; k++) p(a.mes + 0.1 + k * 0.22, 'tick', 0.16); p(a.dia, 'impact', 0.3)
  p(b.cal, 'pop', 0.3); p(b.liq, 'pop', 0.3); p(b.seg, 'pop', 0.3); p(b.cor, 'pop', 0.3); p(b.neg, 'drop', 0.24)
  p(c.fal, 'riser', 0.2); p(c.mul - 0.05, 'impact', 0.4); p(c.mul, 'drop', 0.26)
  p(d.nos - 0.15, 'impact', 0.36); p(d.nos, 'shimmer', 0.26); p(d.man, 'ding', 0.34)
  p(e.liq, 'pop', 0.3); p(e.liq + 0.6, 'ding', 0.26); p(e.pag, 'pop', 0.3); p(e.pag + 0.6, 'ding', 0.26); p(e.ent, 'pop', 0.3); p(e.ent + 0.6, 'ding', 0.26); p(e.pla - 0.1, 'impact', 0.38); p(e.pla, 'shimmer', 0.28)
  for (let k = 0; k < 16; k++) p(g.lle + 0.1 + k * 0.11, 'tick', 0.1)
  p(g.min, 'pop', 0.3); p(g.min + 0.1, 'click', 0.36); p(g.min + 0.15, 'ding', 0.34)
  p(h.des, 'pop', 0.26); p(h.ell, 'ding', 0.3); p(h.exp, 'pop', 0.26); p(h.dud, 'ding', 0.3); p(h.wha, 'pop', 0.3)
  p(i.toq - 0.1, 'impact', 0.36); p(i.for - 0.1, 'click', 0.4); p(i.for, 'ding', 0.34); p(i.hab - 0.1, 'impact', 0.34); p(i.hab, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
