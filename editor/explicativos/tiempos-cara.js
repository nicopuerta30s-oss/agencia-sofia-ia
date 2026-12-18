// Diseño «cara»: tu video a pantalla completa y, en la mitad de abajo, tomas animadas de CRM que salen en la palabra exacta que dices.
// `hitos` da, por escena, los segundos de cada palabra clave (los usan Remotion y los sonidos). Tiempos absolutos del video final.
import { inicios } from './tiempos-pro.js'

// segundo de la primera palabra que cumpla `re` dentro de la frase `fi` (o el inicio de la frase)
export const pal = (fr, fi, re, n = 0) => {
  const ws = fr[fi].palabras.filter((p) => re.test(p.w))
  return (ws[n] ?? ws[0])?.t0 ?? fr[fi].ini
}

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.4
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { wa: pal(fr, 0, /^WhatsApp/i), ex: pal(fr, 0, /^Excel/i), esc: pal(fr, 0, /^escapando/i), ven: pal(fr, 0, /^ventas/i) })
  f(1, { crm: pal(fr, 1, /^CRM/i), gua: pal(fr, 1, /^guardas/i), cli: pal(fr, 1, /^clientes/i), lug: pal(fr, 1, /^lugar/i) })
  f(2, { qui: pal(fr, 2, /^¿?Quién/i), com: pal(fr, 2, /^comprado/i), esc: pal(fr, 2, /^escribiste/i), toc: pal(fr, 2, /^toca/i) })
  f(3, { avi: pal(fr, 3, /^avisa/i), seg: pal(fr, 3, /^seguimiento/i), nin: pal(fr, 3, /^ningún/i), enf: pal(fr, 3, /^enfríe/i) })
  f(4, { eta: pal(fr, 4, /^etapa/i), int: pal(fr, 4, /^interesado/i), cot: pal(fr, 4, /^cotizado/i), cer: pal(fr, 4, /^cerrado/i) })
  f(5, { ven: pal(fr, 5, /^vendes/i), qui: pal(fr, 5, /^quién/i), esc: pal(fr, 5, /^escribirle/i), hoy: pal(fr, 5, /^hoy/i) })
  f(6, { com: pal(fr, 6, /^Comenta/i), crm: pal(fr, 6, /^CRM/i), cue: pal(fr, 6, /^cuento/i), tuy: pal(fr, 6, /^tuyo/i) })
  return esc
}

export function sonidosCara(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.08, 'swipe', 0.28); p(e.s0, 'hit', 0.18) } })
  const [a, b, c, d, e, g, h] = E.map((x) => x.h)
  // 1 problema
  p(a.wa - 0.1, 'pop', 0.3); p(a.ex - 0.1, 'pop', 0.3); p(a.esc, 'swipe', 0.26); p(a.ven, 'impact', 0.42); p(a.ven + 0.05, 'drop', 0.24)
  // 2 CRM
  p(b.crm, 'impact', 0.4); p(b.crm + 0.05, 'shimmer', 0.2)
  for (let k = 0; k < 5; k++) p(b.gua + 0.1 + k * 0.28, 'pop', 0.22)
  p(b.lug, 'ding', 0.32)
  // 3 ficha
  ;[c.qui, c.com, c.esc, c.toc].forEach((t) => { p(t - 0.05, 'tick', 0.22); p(t + 0.05, 'pop', 0.26) })
  // 4 alerta
  p(d.avi - 0.1, 'swipe', 0.26); p(d.avi + 0.1, 'ding', 0.36); p(d.avi + 0.28, 'ding', 0.26); p(d.nin, 'pop', 0.28); p(d.enf, 'impact', 0.34); p(d.enf + 0.08, 'tick', 0.2)
  // 5 etapas
  p(e.eta, 'pop', 0.26); p(e.int, 'tick', 0.24); p(e.cot - 0.1, 'swipe', 0.24); p(e.cot + 0.2, 'pop', 0.24); p(e.cer - 0.1, 'swipe', 0.24); p(e.cer + 0.2, 'ding', 0.36); p(e.cer + 0.25, 'shimmer', 0.26)
  // 6 resultado
  p(g.ven - 0.1, 'pop', 0.28); for (let k = 0; k < 8; k++) p(g.ven + k * 0.12, 'tick', 0.12)
  p(g.qui - 0.1, 'pop', 0.28); p(g.qui + 0.25, 'pop', 0.22); p(g.qui + 0.5, 'pop', 0.22); p(g.hoy, 'ding', 0.3)
  // 7 cta
  p(h.com, 'pop', 0.3); for (let k = 0; k < 3; k++) p(h.com + 0.25 + k * 0.18, 'tick', 0.2)
  p(h.crm + 0.35, 'click', 0.4); p(h.crm + 0.4, 'ding', 0.34); p(h.crm + 0.42, 'shimmer', 0.26); p(h.cue, 'swipe', 0.26); p(h.cue + 0.2, 'pop', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
