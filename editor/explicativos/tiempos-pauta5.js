// Diseño «pauta5» (NIOVA · «el costo del desorden»: 20 citas × $80.000 × 12 meses = $19.200.000, 9:16). Mundo de papel: tu cara en un marco tipo foto con cinta,
// el recibo se imprime línea a línea al ritmo de tus cifras, billetes que se van volando, ráfaga de notas «DESORDEN», barras $19,2 M vs «una fracción», boleto GRATUITA.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { cue: /cuentas/i },
  { cua: /cu[aá]ntas/i, cit: /citas/i, cae: /caen/i, vei: /veinte/i },
  { cob: /cobras/i, och: /ochenta/i, pes: /pesos/i },
  { son: /^son$/i, mil: /mill[oó]n/i, sei: /seiscientos/i, mes: /^mes\.?$/i },
  { doc: /doce/i, die: /diecinueve/i, ano: /a[ñn]o/i },
  { peo: /peor/i, rob: /robe/i, pur: /puro/i, des: /desorden/i },
  { rec: /recordatorios/i, age: /agendas/i, seg: /seguimiento/i },
  { sis: /sistema/i, rec: /recuerde/i, fra: /fracci/i },
  { lla: /llamada/i, gra: /gratuita/i, sis: /sistema/i },
  { cli: /cl[ií]c/i, aba: /abajo/i, age: /agendar/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, S = h.s
  const z = [[0, 1.0, 0.1], [W[0].cue - 0.05, 1.22, 0.08], [S[1] - 0.02, 1.0, 0.08], [W[1].vei - 0.06, 1.3, 0.07], [S[2] - 0.02, 1.0, 0.08], [W[2].och - 0.06, 1.32, 0.07], [S[3] - 0.02, 1.08, 0.08], [W[3].mil - 0.06, 1.34, 0.07]]
  z.push([S[4] - 0.02, 1.0, 0.08], [W[4].doc - 0.06, 1.28, 0.07], [W[4].die - 0.06, 1.0, 0.07], [W[4].ano - 0.1, 1.32, 0.07], [S[5] - 0.02, 1.1, 0.08])
  z.push([S[6] - 0.02, 1.0, 0.08], [W[6].rec - 0.05, 1.22, 0.07], [W[6].age - 0.05, 1.0, 0.07], [W[6].seg - 0.05, 1.26, 0.07])
  z.push([S[8] - 0.02, 1.14, 0.08], [W[8].gra - 0.1, 1.34, 0.07], [W[8].gra + 0.9, 1.0, 0.1], [S[9] - 0.02, 1.2, 0.08])
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta5(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.4); p(W[0].cue, 'pop', 0.3)
  // el recibo imprime: ráfaga de ticks + ding de caja
  const imp = (t0, n = 7) => { for (let i = 0; i < n; i++) p(t0 + i * 0.045, 'tick', 0.14); p(t0 + n * 0.045, 'click', 0.26) }
  imp(S[0] + 0.7, 5); imp(W[1].cit - 0.1); p(W[1].vei, 'ding', 0.3); imp(W[2].cob - 0.1); p(W[2].och, 'ding', 0.3)
  imp(W[3].son - 0.1, 4); imp(W[3].mil - 0.1, 9); p(W[3].mil + 0.5, 'ding', 0.34)
  imp(W[4].doc - 0.1, 5); p(W[4].doc + 0.05, 'hit', 0.3); imp(W[4].die - 0.15, 12)
  p(W[4].ano - 0.25, 'riser', 0.3); p(W[4].ano, 'impact', 0.55); p(W[4].ano + 0.05, 'drop', 0.34); p(W[4].ano + 0.15, 'ding', 0.4)
  // billetes que se van
  for (let i = 0; i < 6; i++) p(W[5].rob - 0.05 + i * 0.1, 'swipe', 0.14)
  // ráfaga de notas
  const cA = W[5].pur - 0.1
  p(cA - 0.1, 'swipe', 0.4); for (let i = 0; i < 9; i++) p(cA + 0.05 + i * 0.09, 'hit', 0.2); p(W[5].des - 0.05, 'riser', 0.3); p(W[5].des + 0.1, 'impact', 0.58); p(W[5].des + 0.15, 'drop', 0.36)
  // lista de fallas
  p(S[6] - 0.2, 'swipe', 0.4); p(W[6].rec, 'click', 0.3); p(W[6].rec + 0.12, 'hit', 0.34); p(W[6].age, 'click', 0.3); p(W[6].age + 0.12, 'hit', 0.34); p(W[6].seg, 'click', 0.3); p(W[6].seg + 0.12, 'hit', 0.36)
  // barras
  p(S[7] - 0.25, 'swipe', 0.4); p(S[7] + 0.1, 'riser', 0.3); p(S[7] + 0.9, 'impact', 0.46); p(W[7].fra - 0.1, 'pop', 0.3); p(W[7].fra + 0.25, 'ding', 0.34); p(W[7].fra + 0.3, 'shimmer', 0.3)
  // boleto + botón
  p(S[8] - 0.2, 'swipe', 0.4); p(W[8].lla, 'pop', 0.3); p(W[8].gra - 0.25, 'riser', 0.26); p(W[8].gra, 'impact', 0.55); p(W[8].gra + 0.05, 'drop', 0.34); p(W[8].gra + 0.12, 'shimmer', 0.34)
  p(W[9].cli, 'click', 0.36); p(W[9].aba, 'hit', 0.34); p(W[9].aba + 0.3, 'ding', 0.26)
  return s
}
