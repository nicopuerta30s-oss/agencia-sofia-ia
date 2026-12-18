// Diseño «pauta11» (ENSAYO · estilo ANTES/DESPUÉS de la referencia 2: panel grande de gráficos con brillo arriba, tu cara pequeña abajo, fondo azul líquido; video «costo del desorden», 9:16).
import { pal } from './tiempos-cara.js'

const CLAVES = [
  { cue: /cuentas/i },
  { cua: /cu[aá]ntas/i, cit: /citas/i, vei: /veinte/i },
  { cob: /cobras/i, och: /ochenta/i, pes: /pesos/i },
  { mil: /mill[oó]n/i, sei: /seiscientos/i, mes: /^mes/i },
  { doc: /doce/i, die: /diecinueve/i, ano: /a[ñn]o/i },
  { pie: /pierden/i, rob: /rob/i, des: /desorden/i },
  { rec: /recordatorios/i, age: /agendas/i, seg: /seguimiento/i },
  { sis: /sistema/i, fra: /fracci/i },
  { lla: /llamada/i, gra: /gratuita/i, sis: /sistema/i },
  { cli: /clic/i, aba: /abajo/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.5
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const W = h.w, z = [[0, 1.0, 0.1]]
  const k = (t, v, d = 0.08) => z.push([t, v, d])
  k(W[1].vei - 0.05, 1.08); k(W[1].vei + 0.7, 1.0); k(W[4].die - 0.05, 1.1); k(W[4].ano + 0.6, 1.0); k(W[5].des - 0.05, 1.1); k(W[5].des + 0.8, 1.0); k(W[8].gra - 0.1, 1.1); k(W[8].gra + 0.9, 1.0, 0.12)
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosPauta11(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w, S = h.s
  p(0, 'swipe', 0.3); p(0.06, 'impact', 0.4)
  for (let i = 0; i < 6; i++) p(W[0].cue + 0.1 + i * 0.12, 'tick', 0.16)
  S.slice(1).forEach((t) => p(t - 0.08, 'swipe', 0.3))
  for (let i = 0; i < 20; i++) p(W[1].cit + 0.05 + i * Math.max(0.05, (W[1].vei - W[1].cit) / 20), 'tick', 0.12)
  p(W[1].vei, 'impact', 0.46)
  p(W[2].cob, 'click', 0.3); p(W[2].och - 0.1, 'riser', 0.26); p(W[2].och, 'ding', 0.4); p(W[2].pes, 'click', 0.3)
  p(W[3].mil - 0.2, 'riser', 0.3); p(W[3].mil, 'impact', 0.5); p(W[3].mes, 'ding', 0.34)
  p(W[4].doc - 0.1, 'impact', 0.42); for (let i = 0; i < 12; i++) p(W[4].doc + 0.2 + i * 0.1, 'tick', 0.12); p(W[4].die - 0.15, 'riser', 0.3); p(W[4].die, 'impact', 0.6); p(W[4].die + 0.05, 'drop', 0.4); p(W[4].ano, 'hit', 0.34)
  p(W[5].pie, 'reverse', 0.24); p(W[5].rob, 'click', 0.3); p(W[5].des - 0.1, 'riser', 0.26); p(W[5].des, 'impact', 0.55); p(W[5].des + 0.04, 'drop', 0.34)
  ;[W[6].rec, W[6].age, W[6].seg].forEach((t) => { p(t, 'click', 0.3); p(t + 0.1, 'drop', 0.26) })
  p(W[7].sis, 'ding', 0.34); p(W[7].fra - 0.1, 'riser', 0.24); p(W[7].fra, 'impact', 0.4); p(W[7].fra + 0.1, 'shimmer', 0.32)
  p(W[8].lla, 'click', 0.3); p(W[8].gra - 0.2, 'riser', 0.26); p(W[8].gra, 'impact', 0.55); p(W[8].gra + 0.05, 'shimmer', 0.36); p(W[9].cli, 'click', 0.36); p(W[9].aba, 'ding', 0.3)
  return s
}
