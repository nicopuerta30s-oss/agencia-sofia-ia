// Diseño «pauta8» (NIOVA · «¿te puedes ir de vacaciones una semana y que tu negocio siga funcionando igual?», 9:16). Sala de embarque al atardecer: tu cara en la VENTANILLA de un avión,
// un PANEL DE SALIDAS con letras que giran (split-flap) cuyo estado cambia con cada frase (vacaciones → FUNCIONANDO → NO ES NEGOCIO → DETENIDO → AUTÓNOMO) y un PASE DE ABORDAR para la llamada.
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { vac: /vacaciones/i, sem: /semana/i, fun: /funcionando/i, ig: /igual/i },
  { res: /respuesta/i, no: /^no[,.]?$/i, cab: /cabeza/i, exc: /excel/i, cua: /cuaderno/i },
  { fal: /faltas/i, fre: /frena/i, sol: /solamente/i, due: /due[ñn]o/i },
  { sac: /sacar/i, sis: /sistema/i, aut: /aut[oó]nomo/i, mom: /momento/i, lug: /lugar/i },
  { lla: /llamada/i, gra: /gratuita/i, cli: /click/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// estados del panel: cada fila cambia de texto en una palabra tuya (máx. 14 letras)
export const estados = (h) => {
  const W = h.w, S = h.s, tope = (t) => Math.min(t, S[4] - 0.3)
  return [
    { l: 'DESTINO', st: [{ t: W[0].vac - 0.1, v: 'VACACIONES', c: 'y' }, { t: W[2].fal - 0.05, v: 'TÚ: AUSENTE', c: 'r' }, { t: tope(W[3].lug - 0.2), v: 'DONDE SEA', c: 'g' }] },
    { l: 'TIEMPO', st: [{ t: W[0].sem - 0.1, v: '1 SEMANA', c: 'y' }, { t: tope(W[3].mom - 0.1), v: '24 / 7', c: 'g' }] },
    { l: 'NEGOCIO', st: [{ t: W[0].fun - 0.1, v: 'FUNCIONANDO', c: 'g' }, { t: W[1].no - 0.05, v: 'NO ES NEGOCIO', c: 'r' }, { t: W[2].fre - 0.05, v: 'DETENIDO', c: 'r' }, { t: W[3].aut - 0.1, v: 'AUTÓNOMO', c: 'g' }] },
    { l: 'INFORMACIÓN', st: [{ t: W[1].cab - 0.05, v: 'TU CABEZA', c: 'y' }, { t: W[1].exc - 0.05, v: 'UN EXCEL', c: 'y' }, { t: W[1].cua - 0.05, v: 'UN CUADERNO', c: 'y' }, { t: W[2].sol - 0.05, v: 'SOLO TÚ', c: 'r' }, { t: W[3].sis - 0.1, v: 'EN EL SISTEMA', c: 'g' }] },
  ]
}

export const zooms = (h) => {
  const W = h.w, S = h.s, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.07) => z.push([t, v, d])
  k(W[0].vac - 0.06, 1.2); k(W[0].sem - 0.05, 1.0); k(W[0].fun - 0.06, 1.28); k(W[0].ig - 0.05, 1.0)
  k(S[1] + 0.02, 1.1); k(W[1].no - 0.08, 1.32); k(W[1].cab - 0.06, 1.0); k(W[1].exc - 0.06, 1.24); k(W[1].cua - 0.06, 1.0)
  k(S[2] + 0.02, 1.12); k(W[2].fal - 0.06, 1.34); k(W[2].fre - 0.06, 1.0); k(W[2].sol - 0.06, 1.26)
  k(S[3] + 0.02, 1.0); k(W[3].sac - 0.06, 1.24); k(W[3].sis - 0.06, 1.0); k(W[3].aut - 0.06, 1.3); k(W[3].mom - 0.06, 1.0)
  k(S[4] + 0.02, 1.14); k(W[4].gra - 0.1, 1.34); k(W[4].gra + 0.9, 1.0, 0.12); k(W[4].cli - 0.1, 1.22)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta8(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.4); p(0.3, 'ding', 0.26); p(0.7, 'ding', 0.2)
  // cada cambio del panel: ráfaga de aletas + golpe si es rojo
  estados(h).forEach((r) => r.st.forEach((e) => {
    for (let i = 0; i < 9; i++) p(e.t + i * 0.035, 'tick', 0.13)
    p(e.t + 0.33, 'click', 0.26)
    if (e.c === 'r') { p(e.t + 0.3, 'impact', 0.44); p(e.t + 0.34, 'drop', 0.26) }
    if (e.c === 'g') p(e.t + 0.36, 'ding', 0.26)
  }))
  p(W[1].no - 0.3, 'riser', 0.28); p(W[2].fal - 0.3, 'riser', 0.3); p(W[2].fre + 0.3, 'reverse', 0.2)
  p(W[3].sac - 0.25, 'riser', 0.3); p(W[3].aut + 0.3, 'shimmer', 0.32)
  p(S[4] - 0.25, 'swipe', 0.4); p(W[4].lla, 'ding', 0.34); p(W[4].lla + 0.4, 'ding', 0.3); p(W[4].gra - 0.25, 'riser', 0.26); p(W[4].gra, 'impact', 0.55); p(W[4].gra + 0.05, 'drop', 0.34); p(W[4].gra + 0.12, 'shimmer', 0.34)
  p(W[4].cli, 'click', 0.36); p(W[4].aba, 'hit', 0.34); p(W[4].aba + 0.3, 'ding', 0.26)
  return s
}
