// Diseño «fatiga» (Velvet House · por qué dejas de oler tu perfume): medidores, gráfica que cae, batería, figura con puntos de pulso.
import { inicios } from './tiempos-pro.js'
import { pal } from './tiempos-hawas.js'

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.4
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { ole: pal(fr, 0, /oler/i), per: pal(fr, 0, /perfume/i), dem: pal(fr, 0, /dem[aá]s/i), sie: pal(fr, 0, /sienten/i), ech: pal(fr, 1, /echas/i), min: pal(fr, 1, /minutos/i), hue: pal(fr, 1, /hueles/i) })
  f(1, { aca: pal(fr, 1, /acab[oó]/i), no: pal(fr, 1, /^no/i, 1), fat: pal(fr, 2, /fatiga/i), olf: pal(fr, 2, /olfativa/i) })
  f(2, { nar: pal(fr, 3, /nariz/i), aco: pal(fr, 3, /acostumbra/i), sie: pal(fr, 3, /siempre/i), avi: pal(fr, 3, /avisarte/i), aho: pal(fr, 4, /ahorrar/i), ene: pal(fr, 4, /energ[ií]a/i) })
  f(3, { dem: pal(fr, 5, /dem[aá]s/i), sig: pal(fr, 5, /siguen/i), nue: pal(fr, 5, /nuevo/i) })
  f(4, { ech: pal(fr, 6, /eches/i), mas: pal(fr, 6, /m[aá]s/i), pas: pal(fr, 6, /pasar[ií]as/i), dos: pal(fr, 6, /dosis/i) })
  f(5, { pul: pal(fr, 7, /pulso/i), cue: pal(fr, 7, /cuello/i), mun: pal(fr, 7, /mu[ñn]ecas/i), con: pal(fr, 7, /conf[ií]a/i) })
  f(6, { com: pal(fr, 8, /comenta/i), dur: pal(fr, 8, /duraci[oó]n/i), tru: pal(fr, 8, /trucos/i), dure: pal(fr, 8, /dure/i) })
  // la pregunta «¿Se acabó?» abre la escena del NO, que va antes de que empiece la frase siguiente
  esc[0].s1 = esc[1].s0 = esc[1].h.aca - 0.12
  return esc
}

export function sonidosFatiga(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.26); p(e.s0, 'hit', 0.16) } })
  const [a, b, c, d, e, f, g] = E.map((x) => x.h)
  p(0.2, 'pop', 0.26); p(a.ole, 'pop', 0.28); p(a.dem, 'pop', 0.26); p(a.sie, 'ding', 0.3)
  p(a.ech, 'swipe', 0.24); for (let k = 0; k < 6; k++) p(a.ech + 0.3 + k * ((a.hue - a.ech - 0.3) / 6), 'tick', 0.18)
  p(a.hue, 'drop', 0.26); p(a.hue + 0.05, 'impact', 0.34)
  p(b.no - 0.05, 'impact', 0.5); p(b.no, 'drop', 0.3); p(b.fat - 0.1, 'riser', 0.2); p(b.fat + 0.1, 'impact', 0.36); p(b.olf, 'shimmer', 0.28); p(b.olf + 0.05, 'ding', 0.3)
  p(c.nar, 'pop', 0.26); p(c.aco, 'reverse', 0.18); p(c.sie, 'pop', 0.26); p(c.avi, 'impact', 0.34); p(c.aho, 'pop', 0.26); p(c.ene, 'drop', 0.22); p(c.ene + 0.05, 'ding', 0.3)
  p(d.dem, 'pop', 0.28); p(d.sig, 'pop', 0.28); p(d.nue, 'impact', 0.34); p(d.nue + 0.05, 'shimmer', 0.28)
  ;[0, 1, 2, 3].forEach((k) => p(e.ech + k * 0.3, 'pop', 0.26))
  p(e.pas, 'riser', 0.22); p(e.pas + 0.4, 'impact', 0.44); p(e.dos, 'drop', 0.26); p(e.dos + 0.05, 'impact', 0.32)
  p(f.pul, 'pop', 0.28); p(f.pul + 0.05, 'tick', 0.2); p(f.cue, 'pop', 0.3); p(f.cue + 0.05, 'ding', 0.26); p(f.mun, 'pop', 0.3); p(f.mun + 0.05, 'ding', 0.26); p(f.con, 'shimmer', 0.26)
  for (let k = 0; k < 8; k++) p(g.com + 0.1 + k * 0.12, 'tick', 0.16)
  p(g.dur + 0.4, 'click', 0.4); p(g.dur + 0.45, 'ding', 0.34); p(g.tru - 0.1, 'pop', 0.26); p(g.tru + 0.1, 'pop', 0.26); p(g.tru + 0.3, 'pop', 0.26); p(g.dure, 'impact', 0.36); p(g.dure + 0.05, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
