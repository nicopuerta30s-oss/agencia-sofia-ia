// Diseño «humo2» (NIOVA · «te vendieron humo», versión ágil): tu cara alterna con planos de pantalla completa (cada idea tiene su propio mundo y su propia transición),
// zooms de golpe, texto cinético y un colchón de sonido (música con ducking + efectos en cada elemento). Los tiempos salen de tus palabras.
import { hitos as base, zooms as _z } from './tiempos-humo.js'

export function hitos(fr, grupos) {
  const E = base(fr, grupos), h = E[0].h
  h.c = {
    c1: [h.ofr - 0.25, h.ofr + 3.3], c2: [h.you - 0.3, h.age + 1.7], c3: [h.pri - 0.25, h.emp + 1.0],
    c4: [h.cla - 0.35, h.emp2 + 0.9], c5: [h.fun - 0.35, h.fac + 1.7],
    c6a: [h.err - 0.35, h.cre - 0.3], c6b: [h.cre - 0.3, h.vul - 0.3], c6c: [h.vul - 0.3, h.vul + 2.0],
    c7: [h.cae - 0.25, h.ver2 - 0.1], c8: [h.aut2 - 0.4, h.clo + 0.9], cta: h.pag - 0.15,
  }
  return E
}

export const zooms = (h) => [
  [0, 1.0, 0.1], [h.med - 0.12, 1.12, 0.14], [h.med + 1.0, 1.0, 0.3], [h.exp - 0.1, 1.08, 0.15], [h.exp + 1.0, 1.0, 0.3],
  [13.4, 1.12, 0.14], [14.2, 1.0, 0.3], [17.3, 1.12, 0.14], [h.hac + 0.1, 1.0, 0.3], [h.hac + 0.7, 1.1, 0.15],
  [23.55, 1.12, 0.14], [24.7, 1.0, 0.3], [25.2, 1.1, 0.15],
  [h.c.c7[1] + 0.05, 1.12, 0.14], [h.c.c7[1] + 0.8, 1.0, 0.3],
  [h.c.c8[1] + 0.1, 1.12, 0.14], [h.com - 0.1, 1.0, 0.3], [h.reu - 0.1, 1.1, 0.15], [h.ase, 1.0, 0.3],
  [h.gra - 0.1, 1.12, 0.14], [h.gra + 0.9, 1.0, 0.3], [h.min - 0.05, 1.1, 0.14], [h.min + 0.8, 1.0, 0.3],
].sort((a, b) => a[0] - b[0])

export function sonidosHumo2(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h, c = h.c
  // gancho
  p(0, 'swipe', 0.3); p(0.08, 'impact', 0.5); p(0.1, 'drop', 0.26); p(h.aut, 'pop', 0.26); p(h.med - 0.25, 'riser', 0.24); p(h.med, 'impact', 0.42); p(h.exp, 'pop', 0.26)
  // entradas de plano (riser + swipe + golpe)
  Object.entries(c).filter(([k]) => k !== 'cta').forEach(([k, [a]]) => { p(a - 0.35, 'riser', 0.16); p(a - 0.02, 'swipe', 0.3); p(a + 0.12, 'hit', 0.26) })
  // c1 multitud
  for (let i = 0; i < 16; i++) p(c.c1[0] + 0.4 + i * 0.17, i % 4 === 0 ? 'pop' : 'tick', i % 4 === 0 ? 0.22 : 0.12)
  p(h.ofr + 0.9, 'impact', 0.3)
  // c2 youtube → agencia
  for (let i = 0; i < 8; i++) p(c.c2[0] + 0.5 + i * 0.1, 'tick', 0.13)
  p(h.you + 0.2, 'click', 0.3); p(h.age - 0.1, 'reverse', 0.16); p(h.age + 0.05, 'impact', 0.42); p(h.age + 0.12, 'shimmer', 0.26); p(h.age + 0.6, 'ding', 0.26)
  // c3 cero
  p(h.pri, 'drop', 0.3); p(h.pri + 0.05, 'impact', 0.34); for (let i = 0; i < 5; i++) p(h.pri + 0.35 + i * 0.12, 'tick', 0.14); p(h.emp - 0.1, 'hit', 0.4); p(h.emp, 'impact', 0.36)
  // c4 nodos
  p(h.cla - 0.05, 'pop', 0.3); p(h.cla + 0.05, 'swipe', 0.2); p(h.n8n - 0.05, 'pop', 0.3); p(h.n8n + 0.3, 'click', 0.34); p(h.n8n + 0.34, 'shimmer', 0.26); p(h.n8n + 0.5, 'impact', 0.28)
  for (let i = 0; i < 6; i++) p(h.n8n + 0.7 + i * 0.12, 'tick', 0.12)
  // c5 funciona más o menos → facturar
  for (let i = 0; i < 6; i++) p(h.fun + i * 0.17, 'tick', 0.15); p(h.bie, 'reverse', 0.2)
  p(h.fac - 0.2, 'riser', 0.24); p(h.fac + 0.05, 'impact', 0.46); p(h.fac + 0.08, 'ding', 0.34)
  for (let i = 0; i < 6; i++) p(h.fac + 0.3 + i * 0.15, 'ding', 0.16)
  // c6 carencias
  p(h.err, 'impact', 0.4); for (let i = 0; i < 5; i++) p(h.err + 0.12 + i * 0.16, 'hit', 0.2)
  p(h.cre, 'impact', 0.36); p(h.cre + 0.6, 'drop', 0.32)
  p(h.vul - 0.1, 'click', 0.34); p(h.vul + 0.1, 'impact', 0.4); p(h.vul + 0.2, 'reverse', 0.18)
  // c7 caída
  p(h.cae, 'drop', 0.4); p(h.cae + 0.05, 'impact', 0.38); for (let i = 0; i < 4; i++) p(h.cae + 0.5 + i * 0.5, 'tick', 0.22)
  p(h.nad, 'pop', 0.26); p(h.cli - 0.1, 'ding', 0.4); p(h.cli + 0.35, 'impact', 0.3)
  // c8 demo y factura
  p(h.aut2 - 0.1, 'pop', 0.26); p(h.dem - 0.2, 'riser', 0.26); p(h.dem + 0.03, 'impact', 0.55); p(h.dem + 0.08, 'drop', 0.3)
  p(h.fct - 0.05, 'swipe', 0.26); p(h.fct + 0.1, 'pop', 0.3); p(h.clo - 0.05, 'click', 0.3); p(h.clo + 0.05, 'impact', 0.36); p(h.clo + 0.1, 'ding', 0.3)
  // cta
  p(h.pag, 'pop', 0.26); p(c.cta, 'swipe', 0.28)
  for (let i = 0; i < 8; i++) p(h.reu - 0.25 + i * 0.105, 'tick', 0.16)
  p(h.reu + 0.9, 'click', 0.42); p(h.reu + 0.95, 'ding', 0.34)
  p(h.ase - 0.05, 'pop', 0.28); p(h.gra - 0.05, 'impact', 0.36); p(h.gra, 'shimmer', 0.3); p(h.min, 'pop', 0.28); p(h.neg, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
