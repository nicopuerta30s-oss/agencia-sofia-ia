// Diseño «pauta16» (NIOVA · Solar 3 «¿Cuánto vendió cada asesor?»): la pared blanca se vuelve un TABLERO BLANCO escrito con marcador (texto que se escribe, trazos que se dibujan,
// borrador que limpia entre ideas). Hook: la pregunta escrita desde el segundo 0 con tres asesores con «?»; luego tú vs ellos, flujo del sistema, celular con tablero y checklist final.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { emp: /empresa/i, sol: /solar/i, con: /cont[eé]stame/i },
  { cua: /cu[aá]nto/i, ven: /vendi[oó]/i, ase: /asesores/i, mes: /^mes/i },
  { cot: /cotizaciones/i, abi: /abiertas/i, tie: /tiene/i, uno: /uno/i },
  { pre: /preguntarles/i, con: /control/i, tu: /^t[uú],?$/i, ell: /ellos/i },
  { age: /agencia/i, sis: /sistema/i, cli: /cliente/i, vis: /visita/i, cot: /cotizaci/i, reg: /registrada/i },
  { tab: /tablero/i, cel: /celular/i, per: /perseguir/i, nad: /nadie/i, exc: /excel/i },
  { bot: /bot[oó]n/i, tre: /tres/i, lla: /llamada/i, gra: /gratuita/i, rev: /revisemos/i },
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
  k(W[0].emp - 0.05, 1.1); k(W[0].con + 0.5, 1.0)
  k(W[1].ven - 0.08, 1.14); k(W[1].mes + 0.4, 1.0)
  k(W[2].cot - 0.08, 1.13); k(W[2].uno + 0.4, 1.0)
  k(W[3].con - 0.1, 1.15); k(W[3].tu - 0.08, 1.12); k(W[3].ell + 0.6, 1.0)
  k(W[4].sis - 0.08, 1.13); k(W[4].reg - 0.1, 1.16); k(W[4].reg + 0.8, 1.0)
  k(W[5].tab - 0.08, 1.12); k(W[5].nad - 0.08, 1.14); k(W[5].exc + 0.7, 1.0)
  k(W[6].bot - 0.08, 1.12); k(W[6].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta16(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  const rasga = (t, n = 6) => { for (let i = 0; i < n; i++) p(t + i * 0.07, 'tick', 0.12) }
  p(0.05, 'swipe', 0.3); p(0.1, 'impact', 0.36); rasga(0.15, 8); rasga(0.9, 8)
  p(W[1].ven, 'pop', 0.32); p(W[1].ven + 0.12, 'pop', 0.28); p(W[1].ven + 0.24, 'pop', 0.28); rasga(W[1].mes, 6)
  p(W[2].cot, 'pop', 0.3); p(W[2].cot + 0.12, 'pop', 0.26); p(W[2].cot + 0.24, 'pop', 0.26); rasga(W[2].abi, 6)
  for (let i = 0; i < 3; i++) p(W[2].uno - 0.55 + i * 0.25, 'click', 0.3)
  p(S[3] - 0.25, 'swipe', 0.4); rasga(W[3].pre, 7); p(W[3].con - 0.2, 'riser', 0.26); p(W[3].con, 'impact', 0.5); p(W[3].tu, 'hit', 0.4); p(W[3].ell, 'ding', 0.4); p(W[3].ell + 0.05, 'shimmer', 0.3)
  p(S[4] - 0.25, 'swipe', 0.4); rasga(W[4].age, 5); rasga(W[4].sis, 6)
  ;[W[4].cli, W[4].vis, W[4].cot].forEach((t) => { p(t, 'click', 0.3); p(t + 0.2, 'pop', 0.26) }); p(W[4].reg - 0.15, 'riser', 0.28); p(W[4].reg, 'impact', 0.5); p(W[4].reg + 0.05, 'shimmer', 0.4)
  p(S[5] - 0.25, 'swipe', 0.4); p(W[5].tab, 'click', 0.3); for (let i = 0; i < 4; i++) p(W[5].tab + 0.3 + i * 0.2, 'tick', 0.16); p(W[5].cel, 'pop', 0.3)
  p(W[5].per, 'click', 0.3); p(W[5].nad, 'impact', 0.42); p(W[5].exc, 'impact', 0.44)
  p(S[6] - 0.25, 'swipe', 0.4); ;[W[6].bot, W[6].tre, W[6].lla].forEach((t) => { rasga(t, 5); p(t + 0.5, 'click', 0.32); p(t + 0.55, 'ding', 0.28) })
  p(W[6].gra - 0.25, 'riser', 0.3); p(W[6].gra, 'impact', 0.5); p(W[6].gra + 0.05, 'shimmer', 0.4)
  return s
}
