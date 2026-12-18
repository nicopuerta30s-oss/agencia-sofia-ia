// Diseño «pauta15» (NIOVA · Solar 2 «El recibo de las 9 de la noche»): noche → amanecer sobre la pared blanca. Pantalla de bloqueo con notificaciones, reloj que salta a «mañana»,
// tres competidores que responden, y el sistema que llega con el amanecer (estimado de ahorro + visita agendada + reloj de 24 h) y CTA tipo botón de WhatsApp.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { nue: /^9$/, noc: /noche/i, rec: /recibo/i, luz: /^luz/i },
  { cob: /cobras/i, ins: /instalaci/i, sol: /solar/i },
  { qui: /qui[eé]n/i, res: /responde/i },
  { man: /ma[ñn]ana/i, per: /perdiste/i },
  { rec: /recibo/i, tre: /tres/i, ins: /instaladores/i, mas: /m[aá]s/i },
  { ima: /imagina/i, est: /estimado/i, aho: /ahorro/i },
  { age: /agendada/i, vis: /visita/i, tec: /t[eé]cnica/i, ded: /dedo/i },
  { ins: /instalamos/i, wha: /whatsapp/i, v24: /^24$/, hor: /horas/i },
  { bot: /bot[oó]n/i, lla: /llamada/i, gra: /gratuita/i, dia: /diagn/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.5
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, S = h.s, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.08) => z.push([t, v, d])
  k(W[0].noc - 0.05, 1.1); k(W[0].noc + 0.7, 1.0)
  k(W[1].cob - 0.08, 1.12); k(W[1].sol + 0.4, 1.0)
  k(S[2] + 0.02, 1.15); k(W[2].res + 0.6, 1.0)
  k(W[3].man - 0.1, 1.12); k(W[3].per - 0.1, 1.17); k(W[3].per + 0.7, 1.0)
  k(W[4].tre - 0.1, 1.13); k(W[4].mas + 0.5, 1.0)
  k(W[5].ima - 0.05, 1.08); k(W[5].aho - 0.1, 1.13); k(W[5].aho + 0.7, 1.0)
  k(W[6].age - 0.08, 1.12); k(W[6].ded - 0.1, 1.15); k(W[6].ded + 0.7, 1.0)
  k(W[7].wha - 0.08, 1.13); k(W[7].hor + 0.7, 1.0)
  k(W[8].bot - 0.08, 1.12); k(W[8].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta15(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0.05, 'impact', 0.34); for (let i = 0; i < 6; i++) p(0.1 + i * 0.07, 'tick', 0.2)   // vibración del celular
  p(W[0].rec - 0.05, 'pop', 0.36); p(W[0].rec, 'ding', 0.3)
  p(W[1].cob - 0.05, 'pop', 0.34); p(W[1].cob, 'ding', 0.28)
  p(W[2].qui - 0.1, 'swipe', 0.3); p(W[2].qui, 'hit', 0.36)
  for (let i = 0; i < 10; i++) p(W[2].res + 0.1 + i * 0.12, 'tick', 0.1)
  p(W[3].man, 'click', 0.3); for (let i = 0; i < 12; i++) p(W[3].man + 0.2 + i * 0.1, 'tick', 0.12)
  p(W[3].per - 0.25, 'riser', 0.28); p(W[3].per, 'impact', 0.55); p(W[3].per + 0.05, 'drop', 0.36)
  p(W[4].tre, 'pop', 0.32); p(W[4].tre + 0.04, 'ding', 0.26); p(W[4].ins, 'pop', 0.32); p(W[4].ins + 0.04, 'ding', 0.26); p(W[4].mas, 'pop', 0.32); p(W[4].mas + 0.04, 'ding', 0.26); p(W[4].mas + 0.3, 'impact', 0.4)
  p(S[5] - 0.2, 'reverse', 0.32); p(W[5].ima, 'shimmer', 0.34); p(W[5].est, 'click', 0.3); p(W[5].aho - 0.2, 'riser', 0.26); p(W[5].aho, 'ding', 0.4); p(W[5].aho + 0.05, 'shimmer', 0.34)
  p(W[6].age, 'click', 0.32); p(W[6].age + 0.1, 'ding', 0.34); p(W[6].tec, 'pop', 0.28); p(W[6].ded, 'impact', 0.42)
  p(S[7] - 0.08, 'swipe', 0.3); p(W[7].wha, 'pop', 0.32); for (let i = 0; i < 8; i++) p(W[7].wha + 0.2 + i * 0.28, 'tick', 0.16); p(W[7].v24, 'impact', 0.5); p(W[7].v24 + 0.05, 'shimmer', 0.36)
  p(S[8] - 0.1, 'swipe', 0.34); p(W[8].bot, 'click', 0.36); p(W[8].lla, 'click', 0.3); p(W[8].gra - 0.25, 'riser', 0.3); p(W[8].gra, 'impact', 0.5); p(W[8].gra + 0.05, 'shimmer', 0.4); p(W[8].dia, 'ding', 0.34)
  return s
}
