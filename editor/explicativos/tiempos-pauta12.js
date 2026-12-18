// Diseño «pauta12» (NIOVA · «RETO $1M»: con 1 millón de pauta → 5 clientes, 9:16 con tu cara real a pantalla completa).
// Tu video vertical queda intacto; sobre la pared blanca (arriba de tu cabeza) van los gráficos del reto, y en dos momentos hay cortes a pantalla completa con tu grabación de la campaña y de la landing.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { mil: /^mill[oó]n$/i, die: /^10$/, mls: /^millones$/i },
  { age: /agencia/i, ia: /inteligencia/i, niv: /nivel/i, pau: /pauta/i },
  { aut: /automatizaciones/i, nic: /nicho/i, ser: /servicios/i },
  { sol: /soluci[oó]n/i, dos: /^2$/, men: /mensualidad/i },
  { cam: /campa[ñn]a/i, cin: /^5$/, ang: /[aá]ngulos/i },
  { pag: /p[aá]gina/i, pre: /preguntas/i, lla: /llamada/i, tre: /^30$/ },
  { met: /meta/i, cer: /cerrar/i, cli: /clientes/i },
  { fac: /facturaci[oó]n/i, die: /^10$/, men: /mensualidades/i },
  { des: /descontando/i, mil: /^mill[oó]n$/i, nue: /^9$/, rei: /reinvertir/i },
  { hoy: /hoy/i, mos: /mostrar/i, fun: /funciona/i, cli: /clientes/i, lla: /llamadas/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.5
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// punch-in de énfasis sobre tu cara (el recorte es de tu propia imagen)
export const zooms = (h) => {
  const W = h.w, S = h.s, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.08) => z.push([t, v, d])
  k(W[0].mil - 0.05, 1.12); k(W[0].die - 0.1, 1.0, 0.1); k(S[1] + 0.02, 1.08); k(W[1].pau - 0.05, 1.14); k(W[1].pau + 0.9, 1.0)
  k(W[2].nic - 0.08, 1.14); k(W[2].nic + 0.9, 1.0); k(S[3] + 0.02, 1.06); k(W[3].dos - 0.08, 1.14); k(W[3].men + 0.9, 1.0)
  k(S[6] + 0.02, 1.1); k(W[6].cli - 0.08, 1.16); k(W[6].cli + 0.8, 1.0); k(W[7].die - 0.08, 1.14); k(W[7].men, 1.0)
  k(W[8].nue - 0.1, 1.16); k(W[8].rei + 0.9, 1.0); k(S[9] + 0.02, 1.08); k(W[9].cli - 0.08, 1.14); k(W[9].lla + 0.8, 1.0, 0.12)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta12(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.4)
  for (let i = 0; i < 8; i++) p(0.15 + i * 0.1, 'tick', 0.14)
  p(W[0].mil, 'ding', 0.34); p(W[0].die - 0.3, 'riser', 0.3); p(W[0].die, 'impact', 0.55); p(W[0].die + 0.05, 'shimmer', 0.36)
  p(S[1] - 0.08, 'swipe', 0.32); p(W[1].niv - 0.2, 'riser', 0.28); p(W[1].niv, 'ding', 0.4); p(W[1].pau, 'hit', 0.38)
  p(S[2] - 0.08, 'swipe', 0.32); p(W[2].aut, 'click', 0.3); p(W[2].aut + 0.15, 'ding', 0.28); p(W[2].nic, 'click', 0.3); p(W[2].nic + 0.15, 'ding', 0.3); p(W[2].ser, 'shimmer', 0.3)
  p(S[3] - 0.08, 'swipe', 0.32); p(W[3].dos - 0.15, 'riser', 0.26); p(W[3].dos, 'impact', 0.5); p(W[3].dos + 0.05, 'drop', 0.34); p(W[3].men, 'click', 0.32); p(W[3].men + 0.12, 'shimmer', 0.3)
  p(S[4] - 0.2, 'reverse', 0.3); p(S[4] - 0.05, 'impact', 0.42)
  for (let i = 0; i < 5; i++) p(W[4].cin + 0.3 + i * 0.4, 'click', 0.3)
  p(S[5] - 0.15, 'swipe', 0.36); p(W[5].pag, 'click', 0.3); p(W[5].pre, 'click', 0.3); p(W[5].lla, 'ding', 0.34); p(W[5].tre, 'impact', 0.4)
  p(S[6] - 0.15, 'reverse', 0.3); p(S[6], 'impact', 0.4)
  for (let i = 0; i < 5; i++) p(W[6].cer + 0.1 + i * 0.22, 'ding', 0.28)
  p(W[7].fac, 'click', 0.3); p(W[7].die - 0.3, 'riser', 0.3); p(W[7].die, 'impact', 0.6); p(W[7].die + 0.05, 'drop', 0.38); p(W[7].men, 'click', 0.3)
  p(W[8].des, 'click', 0.3); p(W[8].mil, 'drop', 0.34); p(W[8].nue - 0.25, 'riser', 0.3); p(W[8].nue, 'impact', 0.55); p(W[8].nue + 0.05, 'shimmer', 0.4); p(W[8].rei, 'ding', 0.34)
  p(S[9] - 0.08, 'swipe', 0.34); p(W[9].mos, 'click', 0.3); p(W[9].cli, 'click', 0.3); p(W[9].lla, 'click', 0.3); p(W[9].lla + 0.6, 'ding', 0.34); p(W[9].lla + 0.7, 'shimmer', 0.36)
  return s
}
