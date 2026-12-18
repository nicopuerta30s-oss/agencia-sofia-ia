// Diseño «fatigamati» (Santa Mati · fatiga olfativa): crema, dorado y negro. Medidor circular que se vacía, sello NO, señal que decae, personas que sí huelen,
// dosis, puntos de pulso, carrusel que reinicia la nariz y trucos bloqueados. Los hitos son las palabras exactas del audio.
import { inicios } from './tiempos-pro.js'
import { pal } from './tiempos-hawas.js'

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.4
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { ech: pal(fr, 0, /echas/i), min: pal(fr, 0, /minutos/i), hue: pal(fr, 0, /hueles/i) })
  f(1, { aca: pal(fr, 0, /acab[oó]/i), no: pal(fr, 0, /^no/i, 1), fat: pal(fr, 1, /fatiga/i), olf: pal(fr, 1, /olfativa/i) })
  f(2, { nar: pal(fr, 2, /nariz/i), aco: pal(fr, 2, /acostumbra/i), sie: pal(fr, 2, /siempre/i), avi: pal(fr, 2, /avisarte/i), aho: pal(fr, 3, /ahorrar/i), ene: pal(fr, 3, /energ[ií]a/i) })
  f(3, { dem: pal(fr, 4, /dem[aá]s/i), sig: pal(fr, 4, /siguen/i), nue: pal(fr, 4, /nuevo/i) })
  f(4, { ech: pal(fr, 5, /eches/i), mas: pal(fr, 5, /m[aá]s/i), pas: pal(fr, 5, /pasar[ií]as/i), dos: pal(fr, 5, /dosis/i) })
  f(5, { pul: pal(fr, 6, /pulso/i), cue: pal(fr, 6, /cuello/i), mun: pal(fr, 6, /mu[ñn]ecas/i), con: pal(fr, 7, /conf[ií]a/i) })
  f(6, { fra: pal(fr, 8, /fragancia/i), rei: pal(fr, 8, /reinicia/i), mas: pal(fr, 8, /m[aá]s/i, 1), san: pal(fr, 9, /santa/i), var: pal(fr, 9, /varias/i), for: pal(fr, 9, /fortuna/i) })
  f(7, { com: pal(fr, 10, /comenta/i), dur: pal(fr, 10, /duraci[oó]n/i), tru: pal(fr, 10, /trucos/i), dure: pal(fr, 10, /dure/i) })
  // «¿Se acabó? No.» abre la escena del NO, antes de que empiece la frase siguiente
  esc[0].s1 = esc[1].s0 = esc[1].h.aca - 0.12
  return esc
}

export function sonidosFatigamati(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.25, 'swipe', 0.26); p(e.s0 + 0.05, 'hit', 0.18) } })
  const [a, b, c, d, e, f, g, k] = E.map((x) => x.h)
  p(0, 'swipe', 0.3); p(0.1, 'pop', 0.26)
  for (let i = 0; i < 6; i++) p(a.ech + 0.3 + i * ((a.hue - a.ech - 0.3) / 6), 'tick', 0.18)
  p(a.hue, 'drop', 0.28); p(a.hue + 0.05, 'impact', 0.34)
  p(b.no - 0.05, 'impact', 0.52); p(b.no, 'drop', 0.3); p(b.fat - 0.12, 'riser', 0.22); p(b.fat + 0.08, 'impact', 0.38); p(b.olf, 'shimmer', 0.28); p(b.olf + 0.05, 'ding', 0.3)
  p(c.nar, 'pop', 0.26); p(c.aco, 'reverse', 0.18); p(c.sie, 'pop', 0.26); p(c.avi, 'impact', 0.34); p(c.aho, 'pop', 0.26); p(c.ene, 'drop', 0.22); p(c.ene + 0.05, 'ding', 0.3)
  p(d.dem, 'pop', 0.28); p(d.sig, 'pop', 0.28); p(d.nue, 'impact', 0.34); p(d.nue + 0.05, 'shimmer', 0.28)
  ;[0, 1, 2, 3].forEach((i) => p(e.ech + i * 0.3, 'pop', 0.26))
  p(e.pas - 0.1, 'riser', 0.22); p(e.pas + 0.4, 'impact', 0.44); p(e.dos, 'drop', 0.26); p(e.dos + 0.05, 'impact', 0.32)
  p(f.pul, 'pop', 0.28); p(f.cue, 'pop', 0.3); p(f.cue + 0.05, 'ding', 0.26); p(f.mun, 'pop', 0.3); p(f.mun + 0.05, 'ding', 0.26); p(f.con, 'shimmer', 0.26)
  p(g.fra, 'swipe', 0.26); p(g.rei - 0.1, 'reverse', 0.2); p(g.rei + 0.1, 'impact', 0.36); p(g.rei + 0.12, 'shimmer', 0.3); p(g.mas, 'ding', 0.3)
  p(g.san, 'pop', 0.3); p(g.var, 'pop', 0.26); p(g.for, 'drop', 0.24); p(g.for + 0.05, 'ding', 0.3)
  for (let i = 0; i < 8; i++) p(k.com + 0.1 + i * 0.12, 'tick', 0.16)
  p(k.dur + 0.4, 'click', 0.4); p(k.dur + 0.45, 'ding', 0.34); p(k.tru - 0.1, 'pop', 0.26); p(k.tru + 0.1, 'pop', 0.26); p(k.tru + 0.3, 'pop', 0.26); p(k.dure, 'impact', 0.36); p(k.dure + 0.05, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
