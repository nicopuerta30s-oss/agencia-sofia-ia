// Diseño «sofia» (presentación de la herramienta de la agencia): lila claro editorial, tarjetas de vidrio, serif itálica + Syne.
// `hitos` da por escena los segundos de cada palabra clave (los usan Remotion y los sonidos). Tiempos absolutos del video final.
import { inicios } from './tiempos-pro.js'

export const pal = (fr, fi, re, n = 0) => {
  const ws = fr[fi].palabras.filter((p) => re.test(p.w))
  return (ws[n] ?? ws[0])?.t0 ?? fr[fi].ini
}

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.1
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { sof: pal(fr, 0, /^Sofi/i), age: pal(fr, 0, /^agencia/i), her: pal(fr, 0, /^herramienta/i) })
  f(1, { nic: pal(fr, 1, /^nicho/i), com: pal(fr, 1, /^competidor/i), inv: pal(fr, 1, /^investiga/i), x: pal(fr, 1, /^X/), ig: pal(fr, 1, /^Instagram/i), tt: pal(fr, 1, /^TikTok/i), don: pal(fr, 1, /^donde/i), pub: pal(fr, 1, /^público/i) })
  f(2, { enc: pal(fr, 2, /^Encuentra/i), die: pal(fr, 2, /^diez/i), pro: pal(fr, 2, /^promedio/i), fun: pal(fr, 2, /^funcionaron/i) })
  f(3, { por: pal(fr, 3, /^por/i), gan: pal(fr, 3, /^gancho/i), est: pal(fr, 3, /^estructura/i), emo: pal(fr, 3, /^emoción/i), lla: pal(fr, 3, /^llamada/i) })
  f(4, { ide: pal(fr, 4, /^ideas/i), esc: pal(fr, 4, /^escribe/i), gui: pal(fr, 4, /^guiones/i), ton: pal(fr, 4, /^tono/i), cli: pal(fr, 4, /^cliente/i) })
  f(5, { gra: pal(fr, 5, /^Grabas/i), edi: pal(fr, 5, /^edita/i), cor: pal(fr, 5, /^cortes/i), sub: pal(fr, 5, /^subtítulos/i), zoo: pal(fr, 5, /^zooms/i), son: pal(fr, 5, /^sonidos/i), est: pal(fr, 5, /^estilo/i) })
  f(6, { cri: pal(fr, 6, /^cripto/i), fin: pal(fr, 6, /^finanzas/i), der: pal(fr, 6, /^dermatología/i), est: pal(fr, 6, /^estética/i) })
  f(7, { usa: pal(fr, 7, /^usas/i), apr: pal(fr, 7, /^aprende/i), cor: pal(fr, 7, /^correcciones/i), ref: pal(fr, 7, /^referencias/i), mej: pal(fr, 7, /^mejor/i) })
  f(8, { tu: pal(fr, 8, /^Tú/i), est: pal(fr, 8, /^estrategia/i), ell: pal(fr, 8, /^Ella/i), tra: pal(fr, 8, /^trabajo/i), pes: pal(fr, 8, /^pesado/i) })
  return esc
}

export function sonidosSofia(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) p(e.s0 - 0.12, 'swipe', 0.22) })
  const [a, b, c, d, e, f, g, h, i] = E.map((x) => x.h)
  p(a.sof, 'shimmer', 0.22); p(a.age - 0.05, 'impact', 0.32); p(a.her, 'pop', 0.26)
  p(b.nic, 'pop', 0.24); p(b.com, 'pop', 0.24); p(b.inv, 'riser', 0.16)
  ;[b.x, b.ig, b.tt].forEach((t) => { p(t, 'pop', 0.3); p(t + 0.05, 'tick', 0.18) }); p(b.pub, 'ding', 0.26)
  for (let k = 0; k < 10; k++) p(c.enc + 0.15 + k * 0.08, 'tick', 0.12)
  p(c.die - 0.08, 'riser', 0.2); p(c.die + 0.1, 'impact', 0.38); p(c.fun, 'ding', 0.3)
  p(d.por, 'click', 0.36); ;[d.gan, d.est, d.emo, d.lla].forEach((t) => p(t, 'pop', 0.3))
  p(e.ide, 'pop', 0.28); for (let k = 0; k < 14; k++) p(e.gui + k * 0.07, 'tick', 0.1); p(e.ton, 'ding', 0.26)
  p(f.gra, 'click', 0.36); p(f.edi, 'shimmer', 0.2); p(f.cor, 'whoosh', 0.3); p(f.sub, 'pop', 0.28); p(f.zoo, 'impact', 0.3); p(f.son, 'ding', 0.28); p(f.est, 'pop', 0.26)
  p(g.cri, 'pop', 0.3); p(g.fin, 'tick', 0.24); p(g.der, 'pop', 0.3); p(g.est, 'shimmer', 0.24)
  p(h.apr - 0.05, 'impact', 0.3); p(h.cor, 'pop', 0.26); p(h.ref, 'pop', 0.26); p(h.mej, 'ding', 0.32)
  p(i.est - 0.05, 'impact', 0.34); p(i.tra - 0.05, 'impact', 0.34); p(i.pes + 0.1, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
