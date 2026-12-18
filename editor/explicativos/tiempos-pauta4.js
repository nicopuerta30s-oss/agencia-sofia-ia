// Diseño «pauta4» (NIOVA · «te escriben más de 20 personas al día al WhatsApp», 9:16): tu cara en bloque + gráficos que viven en el chat.
// Cortes a pantalla completa: bandeja de WhatsApp con mensajes sin responder, conversación real («ya te cuento»… 3 días después), tablero CRM con seguimiento automático.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { esc: /escriben/i, vei: /^20$|veinte/i, per: /personas/i, wa: /whatsapp/i },
  { sin: /sincero/i, cua: /cu[aá]ntas/i, res: /respuesta/i },
  { cua: /cu[aá]ntas/i, ya: /^ya$/i, con: /cuento/i, vol: /volviste/i, esc: /escribir/i },
  { cad: /cada/i, men: /mensaje/i, ven: /venta/i, com: /competencia/i, ni: /^ni$/i, ent: /enteraste/i },
  { sol: /soluci/i, con: /contratar/i, alg: /alguien/i },
  { nec: /necesitas/i, conv: /conversaci/i, reg: /registrada/i, seg: /seguimiento/i, aut: /autom/i },
  { lla: /llamada/i, dia: /diagn/i, gra: /gratuita/i, mon: /montar/i, per: /perder/i, cli: /click/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, S = h.s
  const z = [[0, 1.0, 0.1], [W[0].esc - 0.05, 1.12, 0.08], [W[0].vei - 0.08, 1.26, 0.07], [W[0].wa - 0.05, 1.0, 0.07], [S[1] - 0.3, 1.0, 0.07]]
  z.push([S[3] + 0.02, 1.14, 0.07], [W[3].ven - 0.08, 1.28, 0.07], [W[3].com - 0.05, 1.0, 0.07], [W[3].ni - 0.06, 1.26, 0.07], [W[3].ent + 0.5, 1.0, 0.12])
  z.push([S[4] + 0.02, 1.0, 0.07], [W[4].con - 0.06, 1.24, 0.07], [W[4].alg + 0.3, 1.0, 0.1])
  z.push([S[6] + 0.02, 1.14, 0.07], [W[6].dia - 0.05, 1.0, 0.07], [W[6].gra - 0.1, 1.3, 0.07], [W[6].gra + 0.9, 1.05, 0.2], [W[6].cli - 0.1, 1.2, 0.07])
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta4(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.05, 'impact', 0.45); p(W[0].esc, 'ding', 0.3)
  for (let i = 0; i < 10; i++) p(W[0].vei - 0.1 + i * 0.06, 'tick', 0.12); p(W[0].vei + 0.55, 'impact', 0.42); p(W[0].wa, 'ding', 0.3)
  // bandeja
  const c1 = S[1] - 0.05
  p(c1 - 0.2, 'swipe', 0.4); p(c1, 'impact', 0.34)
  for (let i = 0; i < 6; i++) { p(c1 + 0.2 + i * 0.2, 'pop', 0.22); p(c1 + 0.22 + i * 0.2, 'ding', 0.16) }
  p(W[1].res - 0.25, 'riser', 0.28); p(W[1].res, 'impact', 0.55); p(W[1].res + 0.05, 'drop', 0.34); p(W[1].res + 0.25, 'reverse', 0.2)
  // conversación
  const c2 = S[2] - 0.05
  p(c2 - 0.2, 'swipe', 0.4); p(c2, 'impact', 0.3); p(c2 + 0.3, 'pop', 0.26); p(W[2].ya, 'pop', 0.3); p(W[2].ya + 0.15, 'ding', 0.26)
  p(W[2].vol - 0.5, 'riser', 0.26); p(W[2].vol - 0.1, 'impact', 0.4); p(W[2].vol + 0.1, 'pop', 0.26); p(W[2].esc - 0.1, 'pop', 0.26); p(W[2].esc + 0.35, 'hit', 0.34); p(W[2].esc + 0.4, 'drop', 0.3)
  // venta perdida
  p(S[3] - 0.2, 'swipe', 0.4); p(W[3].ven - 0.15, 'riser', 0.26); p(W[3].ven, 'impact', 0.5); p(W[3].ven + 0.05, 'drop', 0.3)
  p(W[3].com - 0.1, 'swipe', 0.3); p(W[3].com + 0.15, 'hit', 0.34); p(W[3].ni - 0.05, 'pop', 0.3); p(W[3].ent, 'reverse', 0.2)
  // solución: no contratar
  p(S[4] - 0.15, 'swipe', 0.34); p(W[4].con - 0.05, 'impact', 0.4); p(W[4].con + 0.35, 'hit', 0.34)
  // tablero
  const c5 = S[5] - 0.05
  p(c5 - 0.2, 'swipe', 0.4); p(c5, 'shimmer', 0.26)
  for (let i = 0; i < 4; i++) p(W[5].conv + i * 0.12, 'pop', 0.2)
  p(W[5].reg, 'ding', 0.34); p(W[5].seg - 0.1, 'swipe', 0.3); for (let i = 0; i < 4; i++) p(W[5].seg + i * 0.14, 'click', 0.22)
  p(W[5].aut, 'riser', 0.26); p(W[5].aut + 0.3, 'impact', 0.46); p(W[5].aut + 0.35, 'ding', 0.34); p(W[5].aut + 0.5, 'shimmer', 0.3)
  // llamada
  p(S[6] - 0.2, 'swipe', 0.4); p(W[6].lla, 'pop', 0.3); p(W[6].dia, 'click', 0.3); p(W[6].gra - 0.25, 'riser', 0.26); p(W[6].gra, 'impact', 0.55); p(W[6].gra + 0.05, 'drop', 0.34); p(W[6].gra + 0.12, 'shimmer', 0.34)
  p(W[6].cli, 'click', 0.36); p(W[6].aba, 'hit', 0.34); p(W[6].aba + 0.3, 'ding', 0.26)
  return s
}
