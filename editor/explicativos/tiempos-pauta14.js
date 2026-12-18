// Diseño «pauta14» (NIOVA · Solar 1 «¿Cuántas cerraste?», 9:16 con tu cara real a pantalla completa, pared blanca arriba para los gráficos).
// Look sticker: amarillo sol + azul noche, tarjetas con borde y sombra dura. Hook de texto desde el segundo 0 (la pregunta entera) y un cambio visual por frase.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { pan: /paneles/i, sol: /solares/i, ras: /r[aá]pido/i },
  { cot: /cotizaciones/i, nue: /nuevas/i, env: /enviaste/i, cer: /cerraste/i },
  { pen: /pensarlo/i, con: /control/i, ven: /ventas/i },
  { cli: /cliente/i, pid: /pidi[oó]/i, man: /mandaste/i, nad: /nadie/i, esc: /escribir/i },
  { per: /perdi[oó]/i, lle: /llev[oó]/i, otr: /otro/i, ins: /instalador/i },
  { sis: /sistema/i, men: /mensaje/i, ins: /instante/i },
  { vis: /visita/i, tec: /t[eé]cnica/i, seg: /seguimiento/i, res: /respuesta/i, si: /^s[ií]$/i, no: /^no/i },
  { bot: /bot[oó]n/i, tre: /tres/i, pre: /preguntas/i, lla: /llamada/i, gra: /gratis/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.5
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// punch-in de énfasis sobre tu cara (recorte de tu propia imagen)
export const zooms = (h) => {
  const W = h.w, S = h.s, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.08) => z.push([t, v, d])
  k(W[0].ras - 0.05, 1.12); k(W[0].ras + 0.7, 1.0)
  k(S[1] + 0.02, 1.06); k(W[1].cer - 0.08, 1.15); k(W[1].cer + 0.9, 1.0)
  k(W[2].con - 0.08, 1.14); k(W[2].ven + 0.5, 1.0)
  k(W[3].nad - 0.08, 1.13); k(W[3].esc + 0.4, 1.0)
  k(W[4].lle - 0.1, 1.15); k(W[4].ins + 0.5, 1.0)
  k(S[5] + 0.02, 1.06); k(W[5].ins - 0.08, 1.13); k(W[5].ins + 0.7, 1.0)
  k(W[6].seg - 0.08, 1.12); k(W[6].si - 0.1, 1.14); k(W[6].no + 0.6, 1.0)
  k(W[7].bot - 0.08, 1.12); k(W[7].gra - 0.1, 1.16)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta14(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  // gancho: la pregunta entera cae de golpe
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.42); for (let i = 0; i < 5; i++) p(0.2 + i * 0.12, 'tick', 0.16)
  p(W[0].ras - 0.5, 'pop', 0.3); for (let i = 0; i < 4; i++) p(W[0].ras - 0.3 + i * 0.18, 'tick', 0.16); p(W[0].ras, 'ding', 0.34)
  // F1
  p(S[1] - 0.08, 'swipe', 0.32); for (let i = 0; i < 9; i++) p(W[1].cot + i * 0.09, 'click', 0.2)
  p(W[1].cer - 0.2, 'riser', 0.28); p(W[1].cer, 'impact', 0.5); p(W[1].cer + 0.05, 'drop', 0.3)
  // F2
  p(S[2] - 0.08, 'swipe', 0.32); p(W[2].pen, 'pop', 0.3); p(W[2].con - 0.35, 'riser', 0.26); p(W[2].con, 'drop', 0.45); p(W[2].ven - 0.1, 'impact', 0.5)
  // F3
  p(S[3] - 0.08, 'swipe', 0.32); p(W[3].cli, 'pop', 0.3); p(W[3].man, 'click', 0.3); p(W[3].man + 0.1, 'ding', 0.26)
  p(W[3].nad, 'hit', 0.4); for (let i = 0; i < 3; i++) p(W[3].nad + 0.2 + i * 0.25, 'tick', 0.18); p(W[3].esc, 'impact', 0.42)
  // F4
  p(S[4] - 0.08, 'swipe', 0.32); p(W[4].per, 'click', 0.3); p(W[4].lle - 0.2, 'reverse', 0.3); p(W[4].lle, 'swipe', 0.4); p(W[4].otr + 0.25, 'impact', 0.55)
  // F5 solución
  p(S[5] - 0.2, 'reverse', 0.3); p(S[5] - 0.05, 'impact', 0.42); p(W[5].sis, 'ding', 0.34); p(W[5].men, 'pop', 0.3); p(W[5].ins - 0.2, 'riser', 0.26); p(W[5].ins, 'impact', 0.5); p(W[5].ins + 0.05, 'shimmer', 0.36)
  // F6
  p(S[6] - 0.08, 'swipe', 0.32); p(W[6].vis, 'click', 0.3); p(W[6].tec + 0.15, 'ding', 0.3); p(W[6].seg, 'click', 0.3)
  for (let i = 0; i < 3; i++) p(W[6].seg + 0.4 + i * 0.35, 'tick', 0.2)
  p(W[6].si, 'ding', 0.4); p(W[6].no, 'hit', 0.34)
  // F7 CTA
  p(S[7] - 0.1, 'swipe', 0.36); p(W[7].bot, 'click', 0.36); p(W[7].tre, 'click', 0.3); p(W[7].lla, 'click', 0.3)
  p(W[7].gra - 0.25, 'riser', 0.3); p(W[7].gra, 'impact', 0.55); p(W[7].gra + 0.05, 'shimmer', 0.4)
  return s
}
