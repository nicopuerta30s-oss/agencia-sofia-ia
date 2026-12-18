// Diseño «pauta21» (NIOVA · Clínicas 1 «¿Cuánto vale?»): PANTALLA DIVIDIDA de verdad. Arriba, el chat de Instagram (DM) a pantalla ancha; abajo, tu video en una ventana de 1080×900.
// Gancho: la pregunta «¿cuánto vale?» se repite y llena el chat desde el segundo 0 (insignia 99+). Luego: el precio que queda «en visto», el mensaje de las 10 p. m. que se enfría,
// el paciente que agenda en otra clínica, el anuncio pagado, y el sistema que responde al instante, lleva a la valoración y deja la cita agendada.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { cli: /cl[ií]nica/i, men: /mensaje/i, cos: /costando/i, pla: /plata/i, dia: /d[ií]as/i },
  { cua: /cu[aá]nto/i, val: /vale/i },
  { res: /respondas/i, pre: /precio/i, vis: /visto/i },
  { llg: /lleg/i, die: /^10$/, noc: /noche/i, nad: /nadie/i, otr: /^otro/i, dia: /^d[ií]a/i, lea: /lead/i, enf: /enfri/i },
  { otr: /otra/i, cli: /cl[ií]nica/i },
  { pag: /pagas/i, pau: /pauta/i, esc: /escriban/i },
  { nad: /nadie/i, rap: /r[aá]pido/i, bie: /bien/i, pla: /plata/i, pie: /pierde/i },
  { age: /agencia/i, sis: /sistema/i, res: /responde/i, ins: /instante/i, lle: /lleva/i, val: /valoraci/i, agd: /agendada/i, cit: /cita/i },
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
  k(W[0].men - 0.08, 1.08); k(W[0].pla - 0.1, 1.12); k(W[0].dia + 0.4, 1.0)
  k(S[1] + 0.02, 1.14); k(S[2] - 0.05, 1.0)
  k(W[2].pre - 0.08, 1.1); k(W[2].vis - 0.1, 1.14); k(W[2].vis + 0.5, 1.0)
  k(W[3].noc - 0.08, 1.1); k(W[3].otr - 0.08, 1.1); k(W[3].enf - 0.1, 1.15); k(W[3].enf + 0.6, 1.0)
  k(W[4].otr - 0.1, 1.13); k(W[4].cli + 0.5, 1.0)
  k(W[5].pau - 0.08, 1.12); k(W[5].esc + 0.5, 1.0)
  k(W[6].rap - 0.08, 1.1); k(W[6].pie - 0.1, 1.16); k(W[6].pie + 0.6, 1.0)
  k(W[7].sis - 0.08, 1.1); k(W[7].ins - 0.08, 1.14); k(W[7].agd - 0.1, 1.15); k(W[7].agd + 0.8, 1.0)
  k(W[8].bot - 0.08, 1.1); k(W[8].gra - 0.1, 1.15)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta21(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.28); for (let i = 0; i < 12; i++) { p(0.12 + i * 0.28, 'pop', 0.26); p(0.14 + i * 0.28, 'tick', 0.16) }
  p(W[0].pla - 0.15, 'riser', 0.26); p(W[0].pla, 'impact', 0.42); p(W[0].pla + 0.05, 'drop', 0.3)
  p(S[1], 'impact', 0.5); p(S[1] + 0.05, 'shimmer', 0.3)
  p(S[2] - 0.05, 'swipe', 0.3); p(W[2].res, 'pop', 0.3); p(W[2].pre, 'click', 0.3); p(W[2].pre + 0.2, 'swipe', 0.2); p(W[2].vis - 0.1, 'riser', 0.24); p(W[2].vis, 'hit', 0.42); p(W[2].vis + 0.05, 'click', 0.3)
  p(S[3] - 0.05, 'swipe', 0.3); p(W[3].llg, 'pop', 0.36); p(W[3].llg + 0.05, 'ding', 0.3); for (let i = 0; i < 6; i++) p(W[3].nad + 0.2 + i * 0.25, 'tick', 0.14)
  for (let i = 0; i < 10; i++) p(W[3].otr - 0.1 + i * 0.08, 'tick', 0.12); p(W[3].lea, 'click', 0.3); p(W[3].enf - 0.1, 'riser', 0.24); p(W[3].enf, 'drop', 0.42); p(W[3].enf + 0.05, 'impact', 0.4)
  p(S[4] - 0.05, 'swipe', 0.3); p(W[4].otr - 0.1, 'swipe', 0.3); p(W[4].otr + 0.2, 'ding', 0.36); p(W[4].cli, 'pop', 0.3)
  p(S[5] - 0.05, 'swipe', 0.3); p(W[5].pau - 0.1, 'pop', 0.3); for (let i = 0; i < 6; i++) p(W[5].pau + 0.1 + i * 0.16, 'ding', 0.12); p(W[5].esc, 'pop', 0.3); p(W[5].esc + 0.1, 'pop', 0.26)
  p(S[6] - 0.05, 'swipe', 0.3); p(W[6].rap, 'click', 0.3); p(W[6].bie, 'click', 0.3); p(W[6].pie - 0.2, 'riser', 0.26); p(W[6].pie, 'impact', 0.55); p(W[6].pie + 0.05, 'drop', 0.36)
  p(S[7] - 0.25, 'reverse', 0.3); p(S[7] - 0.05, 'impact', 0.4); p(W[7].age, 'ding', 0.3); p(W[7].sis, 'click', 0.34); p(W[7].ins - 0.05, 'pop', 0.34); p(W[7].ins, 'shimmer', 0.34)
  p(W[7].lle, 'pop', 0.3); p(W[7].val, 'pop', 0.3); p(W[7].agd - 0.2, 'riser', 0.26); p(W[7].agd, 'ding', 0.44); p(W[7].agd + 0.05, 'shimmer', 0.4)
  p(S[8] - 0.1, 'swipe', 0.34); p(W[8].bot, 'click', 0.36); p(W[8].lla, 'click', 0.3); p(W[8].gra - 0.25, 'riser', 0.3); p(W[8].gra, 'impact', 0.5); p(W[8].gra + 0.05, 'shimmer', 0.4)
  return s
}
