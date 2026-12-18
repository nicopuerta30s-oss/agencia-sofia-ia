// Diseño «pauta6» (NIOVA · «un colegio, una ferretería y un consultorio»: tres casos de sistemas a la medida, 9:16). Tu cara arriba (16:9 completo en un marco de cristal que cambia de color
// con cada caso) y abajo el escenario: tres mundos → SIN CONTROL → por caso: el caos de papeles se arremolina y se ordena en la pantalla del sistema (laptop en 3D) → los tres sistemas
// en abanico → llamada GRATUITA de 30 min. Datos de las pantallas: inventados (no son de clientes).
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { col: /colegio/i, fer: /ferreter/i, con: /consultorio/i },
  { tre: /^tres$/i, dif: /diferentes/i, pro: /problema/i },
  { cua: /cu[aá]l/i, con: /control/i, ope: /operaci/i },
  { col: /colegio/i, sab: /sab[ií]a/i, inf: /informaci/i },
  { aho: /ahora/i, sis: /sistema/i, per: /personalizado/i, sol: /solo/i, lug: /lugar/i },
  { fer: /ferreter/i, cua: /cu[aá]nto/i, ven: /vend[ií]a/i, inv: /inventario/i },
  { sol: /soluci/i, per: /personalizada/i, tod: /^todo$/i, res: /resuelto/i, lug: /lugar/i },
  { con: /consultorio/i, cit: /citas/i, pac: /pacientes/i, des: /desorden/i },
  { aho: /ahora/i, cit: /cita/i, pan: /pantalla/i, ctl: /controlados/i },
  { cad: /cada/i, dis: /distinto/i, neg: /negocio/i },
  { due: /due[ñn]o/i, ctl: /control/i, lla: /llamada/i, gra: /gratuita/i, min: /^30$|treinta/i, dia: /diagn/i },
  { cli: /cl[ií]c/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, S = h.s, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.07) => z.push([t, v, d])
  k(W[0].col - 0.05, 1.18); k(W[0].fer - 0.05, 1.0); k(W[0].con - 0.05, 1.22); k(S[1] + 0.02, 1.0); k(W[1].pro - 0.06, 1.3); k(S[2] + 0.02, 1.0); k(W[2].ctl - 0.06, 1.34)
  k(S[3] + 0.02, 1.08); k(W[3].inf - 0.06, 1.26); k(S[4] + 0.02, 1.0); k(W[4].per - 0.06, 1.28); k(S[5] + 0.02, 1.08); k(W[5].inv - 0.06, 1.28); k(S[6] + 0.02, 1.0); k(W[6].res - 0.06, 1.3)
  k(S[7] + 0.02, 1.08); k(W[7].des - 0.06, 1.3); k(S[8] + 0.02, 1.0); k(W[8].ctl - 0.06, 1.28); k(S[9] + 0.02, 1.1); k(W[9].dis - 0.06, 1.3)
  k(S[10] + 0.02, 1.0); k(W[10].gra - 0.1, 1.32); k(W[10].dia + 0.2, 1.0, 0.12); k(S[11] + 0.02, 1.2)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta6(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.4)
  p(W[0].col, 'pop', 0.32); p(W[0].fer, 'pop', 0.32); p(W[0].con, 'pop', 0.32)
  p(W[1].tre, 'hit', 0.3); p(W[1].pro - 0.2, 'riser', 0.28); p(W[1].pro, 'impact', 0.42)
  p(W[2].ctl - 0.25, 'riser', 0.3); p(W[2].ctl, 'impact', 0.58); p(W[2].ctl + 0.05, 'drop', 0.36); p(W[2].ctl + 0.25, 'reverse', 0.2)
  const caso = (i, wA) => { // entra la laptop, caos, orden
    p(S[i] - 0.2, 'swipe', 0.4); p(S[i] + 0.1, 'impact', 0.3)
    for (let n = 0; n < 5; n++) p(S[i] + 0.3 + n * 0.22, 'pop', 0.18)
    p(wA - 0.3, 'riser', 0.3); p(wA - 0.05, 'swipe', 0.34); p(wA + 0.1, 'impact', 0.5); p(wA + 0.15, 'shimmer', 0.34)
    for (let n = 0; n < 6; n++) p(wA + 0.3 + n * 0.16, 'click', 0.2)
    p(wA + 1.4, 'ding', 0.3)
  }
  caso(3, W[4].aho); caso(5, W[6].sol); caso(7, W[8].aho)
  p(S[9] - 0.2, 'swipe', 0.4); p(W[9].dis - 0.1, 'riser', 0.28); p(W[9].dis, 'impact', 0.5); p(W[9].dis + 0.05, 'drop', 0.34)
  for (let n = 0; n < 3; n++) p(S[9] + 0.15 + n * 0.2, 'pop', 0.26)
  p(S[10] - 0.2, 'swipe', 0.4); p(W[10].lla, 'pop', 0.3); p(W[10].gra - 0.25, 'riser', 0.28); p(W[10].gra, 'impact', 0.55); p(W[10].gra + 0.05, 'drop', 0.34); p(W[10].gra + 0.12, 'shimmer', 0.34)
  p(W[11].cli, 'click', 0.36); p(W[11].aba, 'hit', 0.34); p(W[11].aba + 0.3, 'ding', 0.26)
  return s
}
