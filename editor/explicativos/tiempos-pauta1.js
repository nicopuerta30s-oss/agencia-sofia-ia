// Diseño «pauta1» (NIOVA · portada de la página, 30 s): caos → «no tiene control» → «vive en tu cabeza» → sistemas a la medida → quiz + llamada gratis.
// Tu cara es la base; los gráficos salen en la palabra exacta que dices. Los tiempos salen de tus palabras.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { neg: /negocio/i, enc: /encima/i, tod: /todo/i, tre: /^30$/, seg: /segundos/i },
  { wa: /whatsapp/i, cua: /cuaderno/i, cue: /cuentas/i, exc: /excel/i, des: /desorganizado/i },
  { dem: /demuestran/i, neg: /negocio/i, ctl: /control/i },
  { fal: /falta/i, esf: /esfuerzo/i, tod: /todo/i, sis: /sistemas/i },
  { ia: /inteligencia/i, art: /artificial/i, sis: /sistemas/i, med: /medida/i },
  { aut: /automatizado/i, men: /mensajes/i, cob: /cobros/i, nec: /necesites/i },
  { res: /responde/i, cin: /^5$/, pre: /preguntas/i, aba: /abajo/i, vei: /^20$/, lla: /llamada/i, dia: /diagn/i, gra: /gratis/i },
  { nos: /nos/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w
  const z = [[0, 1.0, 0.1], [W[0].enc - 0.1, 1.1, 0.14], [W[0].enc + 0.8, 1.0, 0.3], [W[0].tre - 0.1, 1.12, 0.14], [W[0].tre + 0.9, 1.0, 0.3]]
  z.push([W[1].wa - 0.1, 1.08, 0.14], [W[1].cua - 0.1, 1.0, 0.2], [W[1].exc - 0.1, 1.08, 0.14], [W[1].exc + 0.9, 1.0, 0.3])
  z.push([W[2].ctl - 0.12, 1.14, 0.12], [W[2].ctl + 0.8, 1.0, 0.3])
  z.push([W[4].med - 0.1, 1.1, 0.14], [W[4].med + 0.8, 1.0, 0.3], [W[5].aut - 0.1, 1.08, 0.14], [W[5].cob + 0.4, 1.0, 0.3])
  z.push([W[6].cin - 0.1, 1.1, 0.14], [W[6].vei + 0.5, 1.0, 0.3], [W[6].gra - 0.1, 1.14, 0.12], [W[6].gra + 0.9, 1.0, 0.3])
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta1(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.45); p(W[0].neg, 'pop', 0.26); p(W[0].enc - 0.25, 'riser', 0.24); p(W[0].enc, 'impact', 0.42); p(W[0].tre, 'hit', 0.34); p(W[0].tre + 0.05, 'drop', 0.26)
  // caos: cada tarjeta con su ping
  p(W[1].wa, 'pop', 0.3); for (let i = 0; i < 4; i++) p(W[1].wa + 0.2 + i * 0.16, 'ding', 0.13)
  p(W[1].cua, 'swipe', 0.26); p(W[1].cua + 0.1, 'click', 0.3); p(W[1].exc, 'pop', 0.3); for (let i = 0; i < 6; i++) p(W[1].exc + 0.12 + i * 0.07, 'tick', 0.12); p(W[1].des + 0.1, 'hit', 0.3)
  // sin control
  p(W[2].ctl - 0.3, 'riser', 0.26); p(W[2].ctl, 'impact', 0.5); p(W[2].ctl + 0.05, 'drop', 0.3); p(W[2].ctl + 0.3, 'reverse', 0.16)
  // vive en tu cabeza
  p(h.s[3] - 0.15, 'swipe', 0.34); p(h.s[3] + 0.05, 'impact', 0.36); p(W[3].esf + 0.1, 'hit', 0.34); p(W[3].tod - 0.1, 'riser', 0.22); p(W[3].sis, 'impact', 0.4)
  // solución
  p(h.s[4] - 0.2, 'swipe', 0.34); p(h.s[4], 'shimmer', 0.24); p(W[4].med, 'impact', 0.4); p(W[4].med + 0.05, 'ding', 0.3)
  p(W[5].men, 'pop', 0.3); p(W[5].men + 0.25, 'ding', 0.26); p(W[5].cob, 'pop', 0.3); p(W[5].cob + 0.3, 'ding', 0.3); p(W[5].nec, 'click', 0.28); for (let i = 0; i < 4; i++) p(W[5].nec + 0.1 + i * 0.1, 'tick', 0.12)
  // quiz + llamada
  p(W[6].res, 'swipe', 0.28); p(W[6].cin, 'pop', 0.3); for (let i = 0; i < 5; i++) p(W[6].cin + 0.18 + i * 0.12, 'click', 0.2)
  p(W[6].aba, 'hit', 0.3); p(W[6].vei, 'pop', 0.3); for (let i = 0; i < 5; i++) p(W[6].vei + 0.15 + i * 0.1, 'tick', 0.12)
  p(W[6].lla, 'swipe', 0.28); p(W[6].dia, 'click', 0.3); p(W[6].gra - 0.25, 'riser', 0.24); p(W[6].gra, 'impact', 0.5); p(W[6].gra + 0.05, 'drop', 0.3); p(W[6].gra + 0.12, 'shimmer', 0.3)
  p(W[7].nos, 'pop', 0.3); p(W[7].nos + 0.1, 'ding', 0.3)
  return s
}
