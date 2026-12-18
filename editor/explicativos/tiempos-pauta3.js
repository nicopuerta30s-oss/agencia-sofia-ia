// Diseño «pauta3» (NIOVA · «jamás vas a poder tener controlado tu negocio al 100%», 4:5 para pauta de Facebook):
// cara arriba + medidor de control que nunca llega al 100% → contador que retrocede a 1995 («manera antigua») → presentación → migración al 100% → llamada gratuita.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { jam: /jam[aá]s/i, ctl: /controlado/i, neg: /negocio/i, cien: /100/ },
  { pas: /pasa/i, man: /manejando/i, neg: /negocio/i, ant: /antigua/i },
  { nom: /nicol/i, con: /construyo/i, sol: /soluciones/i, aut: /automatizadas/i, ser: /servicios/i },
  { hor: /hora/i, mig: /migrar/i, sis: /sistema/i, aut: /automatizado/i },
  { si: /^si$/i, lla: /llamada/i, dia: /diagn/i, gra: /gratuita/i, cli: /click/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, S = h.s
  const z = [[0, 1.0, 0.1], [W[0].jam - 0.04, 1.16, 0.07], [W[0].ctl - 0.05, 1.0, 0.07], [W[0].cien - 0.08, 1.26, 0.07], [W[0].cien + 0.7, 1.0, 0.1]]
  z.push([S[2] + 0.02, 1.0, 0.07], [W[2].nom - 0.05, 1.2, 0.07], [W[2].sol - 0.05, 1.0, 0.07], [W[2].ser - 0.1, 1.24, 0.07], [S[3] - 0.3, 1.0, 0.07])
  z.push([S[4] + 0.02, 1.14, 0.07], [W[4].dia - 0.05, 1.0, 0.07], [W[4].gra - 0.1, 1.3, 0.07], [W[4].gra + 0.9, 1.1, 0.2])
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta3(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.05, 'impact', 0.5); p(W[0].jam, 'hit', 0.34)
  for (let i = 0; i < 8; i++) p(W[0].ctl + i * 0.09, 'tick', 0.12)
  p(W[0].cien - 0.25, 'riser', 0.26); p(W[0].cien, 'impact', 0.5); p(W[0].cien + 0.04, 'drop', 0.34); p(W[0].cien + 0.25, 'reverse', 0.2)
  // frase 1: pasa a lo antiguo
  const T1 = S[1] - 0.05
  p(T1 - 0.1, 'swipe', 0.36); p(T1, 'impact', 0.36)
  for (let i = 0; i < 5; i++) { p(W[1].pas + i * 0.26, 'pop', 0.26); p(W[1].pas + 0.06 + i * 0.26, 'hit', 0.2) }
  for (let i = 0; i < 14; i++) p(W[1].man + 0.1 + i * 0.07, 'tick', 0.11)
  p(W[1].ant - 0.2, 'reverse', 0.26); p(W[1].ant, 'impact', 0.5); p(W[1].ant + 0.05, 'drop', 0.3)
  // frase 2: presentación
  p(S[2] - 0.15, 'swipe', 0.36); p(S[2], 'shimmer', 0.26); p(W[2].nom, 'pop', 0.34); p(W[2].nom + 0.05, 'ding', 0.3)
  p(W[2].con, 'click', 0.28); p(W[2].sol, 'pop', 0.28); p(W[2].aut, 'impact', 0.36); p(W[2].ser - 0.05, 'swipe', 0.3)
  for (let i = 0; i < 7; i++) p(W[2].ser + 0.1 + i * 0.1, 'pop', 0.16)
  // frase 3: migración
  p(S[3] - 0.15, 'swipe', 0.36); p(S[3], 'impact', 0.34); p(W[3].mig - 0.2, 'riser', 0.28)
  for (let i = 0; i < 4; i++) { p(W[3].mig + 0.1 + i * 0.28, 'click', 0.26); p(W[3].mig + 0.18 + i * 0.28, 'ding', 0.2) }
  p(W[3].aut + 0.35, 'impact', 0.55); p(W[3].aut + 0.4, 'drop', 0.34); p(W[3].aut + 0.45, 'shimmer', 0.34)
  // frase 4: llamada
  p(S[4] - 0.15, 'swipe', 0.36); p(W[4].lla, 'pop', 0.3); p(W[4].dia, 'click', 0.3); p(W[4].gra - 0.25, 'riser', 0.26); p(W[4].gra, 'impact', 0.55); p(W[4].gra + 0.05, 'drop', 0.34); p(W[4].gra + 0.12, 'shimmer', 0.34)
  p(W[4].cli, 'click', 0.36); p(W[4].aba, 'hit', 0.34); p(W[4].aba + 0.3, 'ding', 0.26)
  return s
}
