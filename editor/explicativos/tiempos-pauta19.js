// Diseño «pauta19» (NIOVA · Clínicas 2 «Lo voy a pensar»): TABLERO KANBAN de presupuestos (ventana de app clara, índigo/violeta). La tarjeta del paciente avanza de Valoración a Presupuesto y se queda
// atascada en «Lo voy a pensar…» con telarañas mientras nadie llama; al activarse el seguimiento las tarjetas pasan solas a «Cerrado ✓» y el tablero muestra los números.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { val: /valoraci/i, pre: /presupuesto/i, cli: /cliente/i, dic: /dice/i, pen: /pensar/i },
  { qui: /qui[eé]n/i, lla: /llamar/i, nad: /nadie/i },
  { pla: /plata/i, fac: /f[aá]cil/i, fue: /fueron/i, con: /conocen/i, pre: /precio/i },
  { sol: /solo/i, fal: /falt/i, seg: /seguimiento/i },
  { age: /agencia/i, ins: /instalamos/i, sis: /sistema/i, seg: /seguimiento/i, jus: /justo/i, tab: /tablero/i, cer: /cerrando/i, rea: /realidad/i },
  { cur: /curioso/i, con: /control/i, ver: /verdaderamente/i, num: /n[uú]meros/i },
  { bot: /bot[oó]n/i, lla: /llamada/i, gra: /gratuita/i, cas: /caso/i },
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
  k(W[0].pre - 0.08, 1.1); k(W[0].pen - 0.12, 1.15); k(W[0].pen + 0.7, 1.0)
  k(W[1].qui - 0.05, 1.12); k(W[1].nad - 0.1, 1.17); k(W[1].nad + 0.6, 1.0)
  k(W[2].pla - 0.08, 1.12); k(W[2].fue - 0.08, 1.1); k(W[2].pre - 0.08, 1.14); k(W[2].pre + 0.6, 1.0)
  k(W[3].seg - 0.1, 1.15); k(W[3].seg + 0.7, 1.0)
  k(W[4].ins - 0.08, 1.1); k(W[4].tab - 0.08, 1.13); k(W[4].cer - 0.1, 1.16); k(W[4].rea + 0.5, 1.0)
  k(W[5].con - 0.08, 1.12); k(W[5].num - 0.1, 1.16); k(W[5].num + 0.7, 1.0)
  k(W[6].bot - 0.08, 1.12); k(W[6].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta19(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.28); p(0.08, 'pop', 0.34); p(W[0].val, 'click', 0.3); p(W[0].pre, 'swipe', 0.26); p(W[0].pre + 0.05, 'click', 0.3)
  p(W[0].pen - 0.2, 'riser', 0.26); p(W[0].pen, 'impact', 0.46); p(W[0].pen + 0.05, 'drop', 0.3)
  p(S[1] - 0.08, 'swipe', 0.3); for (let i = 0; i < 4; i++) p(W[1].lla + 0.1 + i * 0.3, 'tick', 0.18); p(W[1].nad, 'impact', 0.5); p(W[1].nad + 0.05, 'hit', 0.36)
  p(S[2] - 0.08, 'swipe', 0.3); p(W[2].pla, 'ding', 0.4); p(W[2].pla + 0.05, 'shimmer', 0.3); p(W[2].fue, 'pop', 0.3); p(W[2].con, 'pop', 0.3); p(W[2].pre, 'pop', 0.3); p(W[2].pre + 0.1, 'ding', 0.34)
  p(S[3] - 0.08, 'swipe', 0.3); p(W[3].seg - 0.1, 'riser', 0.24); p(W[3].seg, 'ding', 0.44); p(W[3].seg + 0.05, 'shimmer', 0.34)
  p(S[4] - 0.2, 'reverse', 0.3); p(W[4].ins, 'click', 0.36); p(W[4].ins + 0.1, 'impact', 0.42); p(W[4].seg, 'pop', 0.3); p(W[4].seg + 0.2, 'pop', 0.26); p(W[4].seg + 0.4, 'pop', 0.26)
  p(W[4].jus, 'click', 0.3); p(W[4].tab, 'swipe', 0.3); p(W[4].tab + 0.1, 'pop', 0.3)
  for (let i = 0; i < 3; i++) { p(W[4].cer + i * 0.45, 'click', 0.3); p(W[4].cer + i * 0.45 + 0.1, 'ding', 0.36) }
  p(W[4].rea, 'shimmer', 0.36)
  p(S[5] - 0.08, 'swipe', 0.3); p(W[5].cur, 'pop', 0.3); p(W[5].con, 'click', 0.3); p(W[5].ver - 0.2, 'riser', 0.26); p(W[5].ver, 'hit', 0.34); p(W[5].num, 'impact', 0.5); p(W[5].num + 0.05, 'shimmer', 0.4)
  p(S[6] - 0.1, 'swipe', 0.34); p(W[6].bot, 'click', 0.36); p(W[6].lla, 'click', 0.3); p(W[6].gra - 0.25, 'riser', 0.3); p(W[6].gra, 'impact', 0.5); p(W[6].gra + 0.05, 'shimmer', 0.4)
  return s
}
