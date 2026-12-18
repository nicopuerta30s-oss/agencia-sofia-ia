// Diseño «razones» (NIOVA · «10 razones por las que expones los datos de tus clientes»): tu cara alterna entre planos de pantalla completa (razones impares)
// y paneles al lado de tu cara (razones pares); cada razón tiene su propia escena y su sonido. Los tiempos salen de tus palabras.
import { pal } from './tiempos-cara.js'

// palabras clave de cada frase (índice = razón; la 0 es el gancho y la 11 el cierre)
const CLAVES = [
  { diez: /^10/, exp: /expuestos/i, cli: /clientes/i, cue: /cuenta/i, cum: /cumpliendo/i },
  { pri: /primero/i, key: /keys/i, cod: /código/i, wf: /workflow/i },
  { end: /endpoints/i, web: /webhooks/i, aut: /autenticaci/i },
  { val: /validas/i, san: /sanitizas/i, inp: /input/i },
  { pro: /prompt/i, ins: /instrucciones/i, usu: /usuario/i },
  { llm: /LLM/i, sen: /sensibles/i, fil: /filtrar/i },
  { lim: /l[ií]mites/i, tok: /tokens/i, req: /requests/i, cos: /costo/i },
  { per: /permisos/i, amp: /amplios/i, nec: /necesitan/i },
  { err: /errores/i, rei: /reintentar/i },
  { rat: /rate/i, col: /cola/i },
  { mon: /monitoreo/i, log: /logs/i, ale: /alertas/i },
  { aut: /automatizar/i, com: /comenta/i, aud: /auditor/i, lla: /llamada/i, min: /minutos/i, gra: /gratuita/i },
]

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const w = CLAVES.map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
  // entrada y salida de cada escena (la 1 a la 10 son razones; se pisan 0,25 s para que nunca quede hueco)
  const r = fr.map((f, i) => ({ a: f.ini - 0.2, b: (fr[i + 1]?.ini ?? total) - 0.2 + 0.25, w: w[i] }))
  const h = { r, w: w, s: fr.map((f) => f.ini), fin: total }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => {
  const z = [[0, 1.0, 0.1], [h.w[0].exp - 0.1, 1.12, 0.14], [h.w[0].exp + 1.0, 1.0, 0.3], [h.w[0].cue - 0.1, 1.1, 0.15]]
  ;[2, 4, 6, 8, 10].forEach((i) => { const { a, b } = h.r[i]; z.push([a + 0.1, 1.12, 0.14], [a + 1.6, 1.0, 0.3], [b - 1.2, 1.08, 0.2], [b - 0.4, 1.0, 0.3]) })
  const c = h.w[11]
  z.push([c.com - 0.1, 1.1, 0.15], [c.aud + 0.9, 1.0, 0.3], [c.gra - 0.1, 1.12, 0.14], [c.gra + 0.9, 1.0, 0.3], [c.min - 0.05, 1.1, 0.14], [c.min + 0.8, 1.0, 0.3])
  return z.sort((x, y) => x[0] - y[0])
}

export function sonidosRazones(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, W = h.w
  // gancho
  p(0, 'swipe', 0.3); p(0.08, 'impact', 0.5); p(0.1, 'drop', 0.26); p(W[0].diez, 'pop', 0.28); p(W[0].exp - 0.3, 'riser', 0.26); p(W[0].exp, 'impact', 0.42); p(W[0].exp + 0.05, 'drop', 0.26)
  p(W[0].cue - 0.05, 'pop', 0.3); for (let i = 0; i < 10; i++) p(W[0].cue + 0.1 + i * 0.11, 'tick', 0.12)
  // entrada de cada razón: riser + swipe + golpe + número
  for (let i = 1; i <= 10; i++) { const a = h.r[i].a; p(a - 0.3, 'riser', 0.16); p(a - 0.02, 'swipe', 0.3); p(a + 0.1, 'hit', 0.28); p(a + 0.14, 'impact', 0.3) }
  // 1 api keys
  p(W[1].key, 'click', 0.3); p(W[1].key + 0.05, 'impact', 0.34); for (let i = 0; i < 7; i++) p(W[1].cod + 0.1 + i * 0.07, 'tick', 0.12); p(W[1].wf, 'pop', 0.3); p(W[1].wf + 0.7, 'impact', 0.4); p(W[1].wf + 0.75, 'drop', 0.26)
  // 2 endpoints
  p(W[2].end, 'pop', 0.3); p(W[2].web, 'pop', 0.3); p(W[2].aut - 0.05, 'click', 0.34); p(W[2].aut + 0.1, 'impact', 0.4); p(W[2].aut + 0.3, 'shimmer', 0.2)
  // 3 input
  for (let i = 0; i < 9; i++) p(h.r[3].a + 0.4 + i * 0.1, 'tick', 0.13); p(W[3].val, 'hit', 0.3); p(W[3].san, 'hit', 0.3); p(W[3].inp + 0.1, 'riser', 0.22); p(W[3].inp + 0.6, 'impact', 0.5); p(W[3].inp + 0.65, 'drop', 0.3)
  // 4 prompt
  p(W[4].pro, 'pop', 0.3); for (let i = 0; i < 8; i++) p(W[4].ins + i * 0.1, 'tick', 0.13); p(W[4].usu + 0.1, 'swipe', 0.26); p(W[4].usu + 0.5, 'hit', 0.34); p(W[4].usu + 0.55, 'reverse', 0.18)
  // 5 datos sensibles
  p(W[5].llm, 'pop', 0.3); for (let i = 0; i < 5; i++) p(W[5].sen + i * 0.14, 'swipe', 0.16); p(W[5].fil + 0.05, 'impact', 0.4); p(W[5].fil + 0.1, 'ding', 0.3)
  // 6 límites
  p(W[6].lim, 'pop', 0.3); p(W[6].tok, 'click', 0.28); p(W[6].req, 'click', 0.28); p(W[6].cos, 'click', 0.28); for (let i = 0; i < 6; i++) p(W[6].cos + 0.2 + i * 0.12, 'ding', 0.16); p(W[6].cos + 0.9, 'impact', 0.38)
  // 7 permisos
  p(W[7].per, 'pop', 0.28); for (let i = 0; i < 4; i++) p(W[7].amp - 0.2 + i * 0.22, 'click', 0.28); p(W[7].nec, 'impact', 0.34)
  // 8 errores
  p(W[8].err, 'impact', 0.44); p(W[8].err + 0.05, 'drop', 0.26); for (let i = 0; i < 4; i++) p(W[8].err + 0.2 + i * 0.12, 'hit', 0.18); p(W[8].rei, 'click', 0.3); p(W[8].rei + 0.3, 'impact', 0.36)
  // 9 rate limiting
  for (let i = 0; i < 12; i++) p(W[9].rat - 0.2 + i * 0.12, 'tick', 0.13); p(W[9].col - 0.1, 'riser', 0.22); p(W[9].col + 0.25, 'impact', 0.5); p(W[9].col + 0.3, 'drop', 0.3)
  // 10 monitoreo
  p(W[10].mon, 'drop', 0.3); p(W[10].log, 'click', 0.26); p(W[10].ale, 'click', 0.26); p(W[10].ale + 0.4, 'ding', 0.34); p(W[10].ale + 0.45, 'impact', 0.3)
  // cierre
  p(h.r[11].a, 'swipe', 0.28); p(W[11].aut, 'pop', 0.26)
  for (let i = 0; i < 9; i++) p(W[11].com + 0.35 + i * 0.1, 'tick', 0.16)
  p(W[11].aud + 0.9, 'click', 0.42); p(W[11].aud + 0.95, 'ding', 0.34)
  p(W[11].lla - 0.05, 'pop', 0.28); p(W[11].min - 0.05, 'impact', 0.34); p(W[11].min, 'shimmer', 0.28); p(W[11].gra - 0.05, 'pop', 0.28); p(fr.at(-1).fin - 0.5, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
