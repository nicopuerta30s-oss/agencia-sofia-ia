// Diseño «pauta18» (NIOVA · Clínicas 3 «La silla vacía»): MONITOR DE SIGNOS VITALES (fósforo verde sobre negro). El latido corre normal hasta «no llegó», queda en LÍNEA PLANA mientras cuentas
// lo que cuesta la silla vacía, y el pulso vuelve cuando el sistema ofrece el espacio a otro paciente. Bucle abierto: ¿volverá el latido?
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { die: /^10$/, man: /ma[ñn]ana/i, no: /^no$/i, lle: /lleg/i },
  { sil: /silla/i, vac: /vac[ií]a/i, cos: /costando/i, pla: /plata/i, avi: /avis/i },
  { esp: /espacio/i, ven: /vender/i, equ: /equipo/i, cob: /cobra/i },
  { mul: /multiplica/i, cit: /citas/i, mes: /^mes/i, pie: /pierden/i },
  { age: /agencia/i, ins: /instalamos/i, con: /confirmaciones/i, aut: /autom/i, wha: /whatsapp/i },
  { can: /cancela/i, esp: /espacio/i, ofr: /ofrece/i, inm: /inmediat/i, otr: /otra/i, age: /agendar/i },
  { per: /perder/i, pla: /plata/i, gan: /ganando/i, cli: /cliente/i, aut: /autom/i },
  { bot: /bot[oó]n/i, cit: /cita/i, gra: /gratuita/i, con: /conmigo/i },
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
  k(W[0].man - 0.05, 1.1); k(W[0].lle - 0.1, 1.16); k(W[0].lle + 0.6, 1.0)
  k(W[1].sil - 0.08, 1.12); k(W[1].cos - 0.08, 1.14); k(W[1].avi + 0.5, 1.0)
  k(W[2].ven - 0.1, 1.13); k(W[2].cob - 0.08, 1.16); k(W[2].cob + 0.6, 1.0)
  k(W[3].mul - 0.08, 1.12); k(W[3].pie - 0.1, 1.15); k(W[3].pie + 0.6, 1.0)
  k(W[4].age - 0.08, 1.1); k(W[4].con - 0.08, 1.14); k(W[4].wha + 0.6, 1.0)
  k(W[5].can - 0.08, 1.13); k(W[5].inm - 0.08, 1.1); k(W[5].age - 0.1, 1.17); k(W[5].age + 0.7, 1.0)
  k(W[6].gan - 0.1, 1.15); k(W[6].aut + 0.5, 1.0)
  k(W[7].bot - 0.08, 1.12); k(W[7].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

// el latido vuelve en W[5].age: lo usa el diseño y el sonido
export function sonidosPauta18(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.28); for (let t = 0.3; t < W[0].lle; t += 0.85) p(t, 'tick', 0.3)
  p(W[0].lle - 0.1, 'drop', 0.5); p(W[0].lle, 'impact', 0.5); for (let i = 0; i < 8; i++) p(W[0].lle + 0.1 + i * 0.12, 'tick', 0.08)
  p(S[1] - 0.08, 'swipe', 0.3); p(W[1].cos, 'impact', 0.34); for (let i = 0; i < 6; i++) p(W[1].cos + 0.1 + i * 0.16, 'ding', 0.14); p(W[1].avi, 'hit', 0.4)
  p(S[2] - 0.08, 'swipe', 0.3); p(W[2].ven, 'click', 0.34); p(W[2].ven + 0.05, 'impact', 0.4); p(W[2].cob, 'ding', 0.34); p(W[2].cob + 0.05, 'hit', 0.34)
  p(S[3] - 0.08, 'swipe', 0.3); for (let i = 0; i < 14; i++) p(W[3].mul + 0.1 + i * 0.16, 'click', 0.2); p(W[3].pie, 'impact', 0.5); p(W[3].pie + 0.05, 'drop', 0.34)
  p(S[4] - 0.25, 'reverse', 0.3); p(S[4] - 0.05, 'impact', 0.4); p(W[4].age, 'ding', 0.34); p(W[4].con, 'pop', 0.34); p(W[4].con + 0.2, 'ding', 0.3); p(W[4].wha, 'pop', 0.3)
  p(S[5] - 0.08, 'swipe', 0.3); p(W[5].can, 'hit', 0.4); p(W[5].esp, 'click', 0.3); p(W[5].ofr, 'pop', 0.3); p(W[5].ofr + 0.15, 'pop', 0.26); p(W[5].ofr + 0.3, 'pop', 0.26)
  p(W[5].otr, 'ding', 0.4); p(W[5].age - 0.25, 'riser', 0.3); p(W[5].age, 'impact', 0.55); p(W[5].age + 0.05, 'shimmer', 0.4)
  for (let i = 0; i < 12; i++) p(W[5].age + 0.1 + i * 0.5, 'tick', 0.3)
  p(S[6] - 0.08, 'swipe', 0.3); p(W[6].per, 'click', 0.3); p(W[6].gan - 0.2, 'riser', 0.26); p(W[6].gan, 'ding', 0.44); p(W[6].gan + 0.05, 'shimmer', 0.36); p(W[6].cli, 'pop', 0.34)
  p(S[7] - 0.1, 'swipe', 0.34); p(W[7].bot, 'click', 0.36); p(W[7].gra - 0.25, 'riser', 0.3); p(W[7].gra, 'impact', 0.5); p(W[7].gra + 0.05, 'shimmer', 0.4)
  return s
}
