// Diseño «pauta17» (NIOVA · Solar 4 «El dueño que hace todo»): pantalla ARCADE sobre la pared blanca. «Elige tu personaje» con los 4 roles del dueño (vendedor, técnico, secretaria, dueño),
// barras de vida de clientes que se enfrían, habilidades que se desbloquean (responder, agendar, seguimiento), «level up» de la agencia, el dueño enfocado en vender y «press start» como CTA.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { due: /due[ñn]o/i, ven: /vendedor/i, tec: /t[eé]cnico/i, wha: /whatsapp/i, cot: /cotizaciones/i },
  { tec: /techo/i, ins: /instalando/i, cua: /cuatro/i, cli: /clientes/i, enf: /enfriando/i, wha: /whatsapp/i },
  { hor: /horas/i, rep: /repetitivo/i, solo: /^solo/i, res: /responder/i, age: /agendar/i, seg: /seguimiento/i },
  { con: /construimos/i, age: /agencia/i, ia: /inteligencia/i },
  { aut: /automatizamos/i, tod: /^todo$/i, due: /due[ñn]o/i, enf: /enfoques/i, imp: /importa/i, ven: /vender/i },
  { cli: /clic/i, tre: /tres/i, lla: /llamada/i, gra: /gratuita/i },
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
  k(W[0].due - 0.08, 1.1); k(W[0].due + 0.5, 1.0); k(W[0].ven - 0.08, 1.12); k(W[0].ven + 0.5, 1.0); k(W[0].tec - 0.08, 1.12); k(W[0].tec + 0.5, 1.0); k(W[0].wha - 0.08, 1.12); k(W[0].cot + 0.6, 1.0)
  k(W[1].tec - 0.08, 1.12); k(W[1].cua - 0.08, 1.14); k(W[1].enf + 0.7, 1.0)
  k(W[2].hor - 0.1, 1.13); k(W[2].hor + 0.6, 1.0); k(W[2].rep - 0.08, 1.12); k(W[2].solo + 0.4, 1.0); k(W[2].seg - 0.08, 1.14); k(W[2].seg + 0.8, 1.0)
  k(W[3].con - 0.08, 1.14); k(W[3].ia + 0.7, 1.0)
  k(W[4].aut - 0.08, 1.12); k(W[4].enf - 0.08, 1.1); k(W[4].ven - 0.1, 1.17); k(W[4].ven + 0.8, 1.0)
  k(W[5].cli - 0.08, 1.12); k(W[5].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta17(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  // elige tu personaje: las 4 tarjetas caen de golpe
  p(0, 'swipe', 0.3); for (let i = 0; i < 4; i++) { p(0.12 + i * 0.2, 'pop', 0.3); p(0.14 + i * 0.2, 'ding', 0.2) }
  p(W[0].due, 'impact', 0.4); p(W[0].ven, 'ding', 0.34); p(W[0].tec, 'ding', 0.34); p(W[0].wha, 'ding', 0.34); p(W[0].cot, 'ding', 0.4)
  p(W[0].cot + 0.2, 'riser', 0.26); p(W[0].cot + 0.55, 'impact', 0.48)
  // F1
  p(S[1] - 0.08, 'swipe', 0.34); p(W[1].tec, 'pop', 0.3); for (let i = 0; i < 3; i++) p(W[1].ins + i * 0.25, 'click', 0.28)
  for (let i = 0; i < 4; i++) p(W[1].cua + i * 0.18, 'pop', 0.28)
  p(W[1].enf - 0.15, 'riser', 0.28); for (let i = 0; i < 6; i++) p(W[1].enf + i * 0.14, 'tick', 0.18); p(W[1].enf + 0.8, 'drop', 0.4); p(W[1].wha, 'impact', 0.42)
  // F2
  p(S[2] - 0.08, 'swipe', 0.34); p(W[2].hor, 'hit', 0.4); p(W[2].hor + 0.05, 'click', 0.3); for (let i = 0; i < 5; i++) p(W[2].rep + i * 0.2, 'tick', 0.16)
  p(W[2].solo - 0.2, 'riser', 0.26); p(W[2].solo, 'impact', 0.46); p(W[2].solo + 0.05, 'shimmer', 0.34)
  p(W[2].res, 'ding', 0.4); p(W[2].res + 0.05, 'shimmer', 0.3); p(W[2].age, 'ding', 0.4); p(W[2].age + 0.05, 'shimmer', 0.3); p(W[2].seg, 'ding', 0.44); p(W[2].seg + 0.05, 'shimmer', 0.36)
  // F3 level up
  p(S[3] - 0.25, 'reverse', 0.3); p(S[3] - 0.05, 'impact', 0.5); p(W[3].con, 'click', 0.3); p(W[3].con + 0.25, 'click', 0.3); p(W[3].age, 'ding', 0.4); p(W[3].age + 0.05, 'shimmer', 0.4)
  // F4
  p(S[4] - 0.08, 'swipe', 0.34); p(W[4].aut, 'click', 0.32); p(W[4].aut + 0.3, 'ding', 0.3); p(W[4].aut + 0.5, 'ding', 0.3); p(W[4].aut + 0.7, 'ding', 0.3)
  p(W[4].due, 'pop', 0.34); p(W[4].enf, 'click', 0.3); p(W[4].ven - 0.3, 'riser', 0.3); p(W[4].ven, 'impact', 0.55); for (let i = 0; i < 6; i++) p(W[4].ven + 0.1 + i * 0.12, 'ding', 0.22)
  // F5 CTA
  p(S[5] - 0.1, 'swipe', 0.36); p(W[5].cli, 'click', 0.36); p(W[5].tre, 'click', 0.3); p(W[5].lla, 'click', 0.3); p(W[5].gra - 0.25, 'riser', 0.3); p(W[5].gra, 'impact', 0.5); p(W[5].gra + 0.05, 'shimmer', 0.4)
  return s
}
