// Diseño «pauta20» (NIOVA · Clínicas 4 «Los que no vuelven»): EDITORIAL CÁLIDO (crema, terracota y café, serif itálica) con un CELULAR de lista de contactos que se desliza sin fin.
// Los pacientes están «dormidos» (grises) y despiertan uno a uno cuando el sistema les escribe justo antes del control; el marcador cuenta cuántos volvieron.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { cua: /cu[aá]ntos/i, pac: /pacientes/i, ano: /a[ñn]o/i },
  { vol: /volvieron/i, con: /control/i },
  { vol: /volvieron/i, con: /control/i, man: /mantenimiento/i, ret: /retoque/i },
  { bas: /base/i, pla: /plata/i, fac: /f[aá]cil/i, cli: /cl[ií]nica/i },
  { con: /conocen/i, fia: /conf[ií]an/i },
  { gra: /grande/i, nad: /nadie/i, esc: /escribe/i },
  { age: /agencia/i, sis: /sistema/i, cta: /contacta/i, jus: /justo/i, con: /control/i, man: /mantenimiento/i, sig: /siguiente/i, tra: /tratamiento/i, aut: /autom/i },
  { per: /perder/i, cli: /clientes/i, con: /conocen/i },
  { cli: /clic/i, lla: /llamada/i, gra: /gratuita/i, tre: /^30$/, min: /minutos/i },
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
  k(W[0].cua - 0.05, 1.1); k(W[0].ano + 0.4, 1.0)
  k(W[1].vol - 0.08, 1.14); k(W[1].con + 0.5, 1.0)
  k(W[2].man - 0.08, 1.12); k(W[2].ret + 0.5, 1.0)
  k(W[3].pla - 0.1, 1.14); k(W[3].fac + 0.5, 1.0)
  k(W[4].fia - 0.08, 1.12); k(W[4].fia + 0.5, 1.0)
  k(W[5].nad - 0.1, 1.17); k(W[5].esc + 0.5, 1.0)
  k(W[6].sis - 0.08, 1.1); k(W[6].cta - 0.08, 1.13); k(W[6].aut - 0.08, 1.15); k(W[6].aut + 0.7, 1.0)
  k(W[7].per - 0.08, 1.14); k(W[7].con + 0.6, 1.0)
  k(W[8].cli - 0.08, 1.12); k(W[8].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta20(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.28); p(0.08, 'pop', 0.3); for (let i = 0; i < 6; i++) p(0.3 + i * 0.28, 'tick', 0.12)
  p(W[0].cua, 'click', 0.3); p(W[0].pac, 'click', 0.3)
  p(S[1] - 0.08, 'swipe', 0.28); p(W[1].vol, 'ding', 0.34); p(W[1].vol + 0.5, 'ding', 0.34)
  p(S[2] - 0.08, 'swipe', 0.28); p(W[2].con, 'pop', 0.3); p(W[2].man, 'pop', 0.3); p(W[2].ret, 'pop', 0.3); p(W[2].ret + 0.1, 'ding', 0.3)
  p(S[3] - 0.08, 'swipe', 0.28); p(W[3].pla - 0.15, 'riser', 0.24); p(W[3].pla, 'ding', 0.4); p(W[3].pla + 0.05, 'shimmer', 0.32); p(W[3].fac, 'click', 0.3)
  p(S[4] - 0.08, 'swipe', 0.28); p(W[4].con, 'pop', 0.3); p(W[4].fia, 'ding', 0.4); p(W[4].fia + 0.05, 'shimmer', 0.3)
  p(S[5] - 0.08, 'swipe', 0.28); p(W[5].gra, 'hit', 0.34); p(W[5].nad - 0.15, 'riser', 0.24); p(W[5].nad, 'impact', 0.5); p(W[5].nad + 0.05, 'drop', 0.34)
  p(S[6] - 0.2, 'reverse', 0.3); p(S[6] - 0.05, 'impact', 0.4); p(W[6].age, 'ding', 0.34); p(W[6].sis, 'click', 0.34)
  p(W[6].cta, 'pop', 0.34); p(W[6].cta + 0.05, 'ding', 0.3); p(W[6].con, 'pop', 0.3); p(W[6].con + 0.05, 'ding', 0.3); p(W[6].man, 'pop', 0.3); p(W[6].man + 0.05, 'ding', 0.3); p(W[6].tra, 'pop', 0.3); p(W[6].tra + 0.05, 'ding', 0.3)
  p(W[6].aut - 0.2, 'riser', 0.26); p(W[6].aut, 'impact', 0.46); p(W[6].aut + 0.05, 'shimmer', 0.36)
  p(S[7] - 0.08, 'swipe', 0.28); for (let i = 0; i < 6; i++) p(W[7].per + i * 0.25, 'ding', 0.28); p(W[7].con, 'shimmer', 0.34)
  p(S[8] - 0.1, 'swipe', 0.34); p(W[8].cli, 'click', 0.36); p(W[8].lla, 'click', 0.3); p(W[8].gra - 0.25, 'riser', 0.3); p(W[8].gra, 'impact', 0.5); p(W[8].gra + 0.05, 'shimmer', 0.4); p(W[8].tre, 'pop', 0.34)
  return s
}
