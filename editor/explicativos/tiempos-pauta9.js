// Diseño «pauta9» (NIOVA · «por qué la posventa es lo más importante», 9:16, solo voz + animación). Mundo CLARO tipo keynote: fondo hielo, cobalto + coral + menta, Bricolage + Instrument Serif.
// Cada frase se EXPLICA con un diagrama: embudo de clientes nuevos que pagan y se desvanecen, costo del cliente nuevo, ciclo del cliente que vuelve, línea de tiempo «la venta empieza al cobrar», reloj sin tiempo y sistema de seguimiento automático.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { may: /mayor[ií]a/i, esf: /esfuerzo/i, nue: /nuevos/i, anu: /anuncios/i, pro: /promociones/i, des: /descuentos/i, pag: /^paga/i, dsp: /desaparecen/i },
  { nue: /nuevo/i, muc: /mucho/i, con: /conseguirlo/i },
  { con: /conf[ií]a/i, rap: /r[aá]pido/i, cmp: /^compra$/i, rec: /recomienda/i, gra: /gratis/i },
  { cob: /cobras/i, ape: /apenas/i, emp: /empieza/i },
  { pos: /posventa/i, tie: /tiempo/i },
  { aco: /acordarse/i, esc: /escribirle/i, pre: /preguntar/i, cab: /cabeza/i, pro: /proceso/i, aut: /automatizado/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.9
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export function sonidosPauta9(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s, E = h.e
  p(0, 'swipe', 0.3); p(0.05, 'impact', 0.35)
  // 0 · embudo
  p(W[0].anu, 'click', 0.34); p(W[0].pro, 'click', 0.34); p(W[0].des, 'click', 0.34)
  for (let i = 0; i < 14; i++) p(W[0].esf + 0.5 + i * ((W[0].pag - W[0].esf - 1.4) / 13), 'tick', 0.13)
  p(W[0].pag, 'ding', 0.4); p(W[0].pag + 0.12, 'shimmer', 0.3)
  p(W[0].dsp - 0.2, 'riser', 0.28); p(W[0].dsp, 'drop', 0.4); p(W[0].dsp + 0.05, 'impact', 0.35)
  // 1 · cuesta mucho
  p(S[1] - 0.08, 'swipe', 0.34); p(W[1].nue, 'click', 0.3)
  for (let i = 0; i < 6; i++) p(W[1].nue + 0.2 + i * 0.2, 'tick', 0.15)
  p(W[1].muc - 0.05, 'impact', 0.5); p(W[1].muc, 'drop', 0.3)
  // 2 · ciclo
  p(S[2] - 0.08, 'swipe', 0.34); p(W[2].con, 'ding', 0.3); p(W[2].rap, 'ding', 0.3); p(W[2].cmp, 'ding', 0.3); p(W[2].rec, 'ding', 0.34)
  p(W[2].gra - 0.2, 'riser', 0.26); p(W[2].gra, 'impact', 0.45); p(W[2].gra + 0.05, 'shimmer', 0.34)
  // 3 · la venta empieza
  p(S[3] - 0.08, 'swipe', 0.34); p(W[3].cob, 'impact', 0.42); p(W[3].cob + 0.05, 'click', 0.3)
  p(W[3].ape - 0.2, 'riser', 0.3); p(W[3].ape, 'hit', 0.4); p(W[3].emp - 0.1, 'shimmer', 0.32); p(W[3].emp + 0.15, 'ding', 0.34)
  // 4 · sin tiempo
  p(S[4] - 0.08, 'swipe', 0.34); p(W[4].pos, 'click', 0.3)
  for (let i = 0; i < 6; i++) p(W[4].pos + 0.5 + i * 0.28, 'tick', 0.16)
  p(W[4].tie - 0.1, 'impact', 0.5); p(W[4].tie, 'drop', 0.3)
  // 5 · acordarse / escribir / preguntar / cabeza / automático
  p(S[5] - 0.08, 'swipe', 0.34); p(W[5].aco, 'click', 0.3); p(W[5].esc, 'click', 0.3); p(W[5].pre, 'click', 0.3)
  p(W[5].cab - 0.15, 'riser', 0.3); p(W[5].cab, 'impact', 0.45)
  const T0 = W[5].pro - 0.1
  p(T0 - 0.2, 'riser', 0.3); p(T0, 'ding', 0.4); p(T0 + 0.1, 'shimmer', 0.34)
  for (let i = 0; i < 4; i++) p(T0 + 0.3 + i * 0.55, 'click', 0.28)
  for (let i = 0; i < 16; i++) p(T0 + 0.3 + i * 0.12, 'tick', 0.1)
  return s
}
