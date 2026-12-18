// Diseño «pauta10» (ensayo del estilo REVISTA + CELULAR de las referencias 4 y 5: crema con semitonos rojo/negro, tu cara dentro de un celular, etiquetas pegadas, barra de pasos).
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { jam: /jam[aá]s/i, con: /controlado/i, cien: /100/i },
  { man: /manejando/i, neg: /negocio/i, ant: /antigua/i },
  { nom: /nicol[aá]s/i, sol: /soluciones/i, aut: /automatizadas/i, emp: /empresa/i, ser: /servicios/i },
  { mig: /migrar/i, sis: /sistema/i, aut: /automatizado/i },
  { lla: /llamada/i, gra: /gratuita/i, cli: /click/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.08) => z.push([t, v, d])
  k(W[0].jam - 0.05, 1.08); k(W[0].con, 1.0); k(W[1].ant - 0.05, 1.1); k(W[1].ant + 0.8, 1.0)
  k(W[2].nom - 0.05, 1.1); k(W[2].nom + 0.7, 1.0); k(W[3].mig - 0.05, 1.1); k(W[3].aut + 0.7, 1.0); k(W[4].gra - 0.1, 1.12); k(W[4].gra + 0.9, 1.0, 0.12)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta10(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.4)
  p(W[0].jam, 'hit', 0.4); p(W[0].con, 'click', 0.3); p(W[0].cien - 0.1, 'riser', 0.26); p(W[0].cien + 0.2, 'impact', 0.45)
  p(S[1] - 0.1, 'swipe', 0.32); p(W[1].man, 'click', 0.3); p(W[1].neg, 'click', 0.3); p(W[1].ant - 0.1, 'drop', 0.34); p(W[1].ant, 'impact', 0.4)
  p(S[2] - 0.1, 'swipe', 0.32); p(W[2].nom, 'ding', 0.34); p(W[2].sol, 'click', 0.3); p(W[2].aut, 'shimmer', 0.3); p(W[2].ser, 'click', 0.3)
  p(S[3] - 0.1, 'swipe', 0.32); p(W[3].mig - 0.1, 'riser', 0.28); p(W[3].mig, 'impact', 0.42); p(W[3].aut, 'ding', 0.36); p(W[3].aut + 0.1, 'shimmer', 0.32)
  p(S[4] - 0.1, 'swipe', 0.4); p(W[4].lla, 'click', 0.3); p(W[4].gra - 0.15, 'riser', 0.26); p(W[4].gra, 'impact', 0.55); p(W[4].gra + 0.05, 'shimmer', 0.34); p(W[4].cli, 'click', 0.36); p(W[4].aba, 'ding', 0.3)
  return s
}
