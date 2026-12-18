// Diseño «pauta7» (NIOVA · «¿puedes responder estas 3 preguntas en 10 segundos?», 9:16). Concurso de TV: «EL EXAMEN DEL DUEÑO».
// Tu cara en el centro dentro de un marco de bombillos de teatro; arriba el letrero del programa + cronómetro LED que de verdad baja de 10 a 0 mientras haces
// las 3 preguntas; abajo las tarjetas de pregunta (karaoke), el marcador 0/3 → SIN CONTROL, la hoja de respuestas del sistema (3/3) y el premio: llamada gratis.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { due: /due[ñn]o/i, tre: /^tres$/i, pre: /preguntas/i, diez: /^10$|^diez$/i, seg: /segundos/i },
  { tod: /^todo$/i, mal: /^mal/i },
  { cob: /cobraste/i, deb: /deben/i, hoy: /^hoy$/i, exc: /excel/i, cua: /cuaderno/i, nad: /nada/i },
  { cli: /clientes/i, com: /compraban/i, vol: /volvieron/i },
  { per: /persona/i, equ: /equipo/i, mom: /momento/i },
  { dud: /dudas/i, ctl: /control/i },
  { con: /controla/i, esc: /escapa/i, dia: /d[ií]as/i },
  { sab: /saben/i, res: /respuestas/i, sis: /sistema/i, med: /medida/i },
  { age: /agenda/i, lla: /llamada/i, gra: /gratuita/i, cons: /constru/i, tuy: /tuyo/i },
  { lin: /link/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const s = fr.map((f) => f.ini), e = fr.map((f) => f.fin)
  // cronómetro: arranca con la pregunta 1 y llega a 0 cuando terminas la 3
  const reloj = { a: s[2], b: e[4] }
  const h = { w, s, e, fin: total, reloj }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, S = h.s, z = [[0, 1.12, 0.1]]
  const k = (t, v, d = 0.07) => z.push([t, v, d])
  k(0.35, 1.0, 0.25); k(W[0].tre - 0.05, 1.14); k(W[0].pre + 0.1, 1.0, 0.18); k(W[0].diez - 0.05, 1.2); k(S[1] + 0.02, 1.06)
  k(W[1].mal - 0.06, 1.38, 0.05)
  k(S[2] + 0.02, 1.0, 0.12); k(W[2].deb - 0.05, 1.16); k(W[2].exc - 0.05, 1.04); k(W[2].nad - 0.05, 1.2)
  k(S[3] + 0.02, 1.0); k(W[3].vol - 0.06, 1.24)
  k(S[4] + 0.02, 1.0); k(W[4].equ - 0.06, 1.14); k(W[4].mom - 0.06, 1.26)
  k(S[5] + 0.02, 1.0, 0.12); k(W[5].ctl - 0.06, 1.32, 0.05)
  k(S[6] + 0.02, 1.06); k(W[6].esc - 0.06, 1.22)
  k(S[7] + 0.02, 1.0, 0.14); k(W[7].sis - 0.06, 1.18); k(W[7].med + 0.25, 1.06, 0.2)
  k(S[8] + 0.02, 1.0); k(W[8].gra - 0.08, 1.28); k(W[8].cons - 0.05, 1.08, 0.15)
  k(S[9] + 0.02, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta7(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s, E = h.e, R = h.reloj
  // entrada del programa: golpe + bombillos encendiéndose
  p(0, 'impact', 0.5); p(0.02, 'swipe', 0.3)
  for (let n = 0; n < 6; n++) p(0.25 + n * 0.07, 'click', 0.14)
  p(W[0].tre - 0.02, 'pop', 0.3); p(W[0].tre + 0.12, 'pop', 0.26); p(W[0].tre + 0.24, 'pop', 0.26)
  p(W[0].diez - 0.2, 'riser', 0.26); p(W[0].diez, 'hit', 0.4)
  // «todo mal»: timbre de respuesta incorrecta
  p(W[1].mal - 0.03, 'impact', 0.62); p(W[1].mal, 'drop', 0.42); p(W[1].mal + 0.2, 'reverse', 0.2)
  // preguntas: tarjeta que gira + tic del cronómetro cada «segundo»
  for (const i of [2, 3, 4]) { p(S[i] - 0.12, 'swipe', 0.36); p(S[i] + 0.05, 'pop', 0.24) }
  const paso = (R.b - R.a) / 10
  for (let n = 1; n <= 10; n++) p(R.a + n * paso - 0.02, 'tick', n >= 8 ? 0.34 : 0.22)
  p(W[2].exc, 'hit', 0.26); p(W[2].cua, 'hit', 0.26)
  p(W[3].vol, 'drop', 0.28)
  p(W[4].mom, 'hit', 0.3)
  // ¡tiempo! + marcador 0/3
  p(R.b + 0.02, 'impact', 0.55); p(R.b + 0.05, 'drop', 0.4)
  p(W[5].ctl - 0.25, 'riser', 0.3); p(W[5].ctl, 'impact', 0.6); p(W[5].ctl + 0.06, 'drop', 0.36)
  // se te escapa
  p(W[6].esc - 0.1, 'whoosh', 0.4); for (let n = 0; n < 5; n++) p(W[6].esc + n * 0.12, 'swipe', 0.16)
  // respuestas del sistema: 3 aciertos
  p(S[7] - 0.15, 'reverse', 0.26); p(W[7].sab, 'shimmer', 0.32)
  for (let n = 0; n < 3; n++) p(W[7].sab + 0.35 + n * 0.45, 'ding', 0.3)
  p(W[7].sis - 0.05, 'impact', 0.45); p(W[7].sis + 0.1, 'shimmer', 0.3)
  // premio
  p(S[8] - 0.15, 'swipe', 0.4); p(W[8].lla, 'pop', 0.3); p(W[8].gra - 0.3, 'riser', 0.3); p(W[8].gra, 'impact', 0.58); p(W[8].gra + 0.05, 'shimmer', 0.4)
  p(W[8].tuy, 'pop', 0.3)
  p(W[9].lin, 'click', 0.36); p(W[9].aba, 'hit', 0.34); p(W[9].aba + 0.3, 'ding', 0.26)
  return s.filter(([t]) => t < (E.at(-1) + 0.4))
}
