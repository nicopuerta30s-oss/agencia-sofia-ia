// Diseño «yara» (Velvet House · Yara o Yara Elixir): versus en rosa claro con dorado rosa, lupa sobre el nombre y deslizador delicada ↔ marcada.
import { inicios } from './tiempos-pro.js'
import { pal } from './tiempos-hawas.js'

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.4
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { yar: pal(fr, 0, /^yara$/i), eli: pal(fr, 0, /elixir/i), fra: pal(fr, 1, /frascos/i), igu: pal(fr, 1, /iguales/i), olo: pal(fr, 1, /olor/i) })
  f(1, { yar: pal(fr, 2, /^yara$/i), ped: pal(fr, 2, /pedidas/i), lat: pal(fr, 2, /lattafa/i), sua: pal(fr, 3, /suave/i), cre: pal(fr, 3, /cremosa/i), dul: pal(fr, 3, /dulce/i), ins: pal(fr, 3, /instante/i) })
  f(2, { eli: pal(fr, 4, /elixir/i), par: pal(fr, 4, /parecido/i), per: pal(fr, 4, /perfil/i), pro: pal(fr, 4, /profundo/i), int: pal(fr, 4, /intenso/i) })
  f(3, { con: pal(fr, 5, /confusi[oó]n/i), nom: pal(fr, 5, /nombre/i), pag: pal(fr, 5, /pagar/i) })
  f(4, { del: pal(fr, 6, /delicada/i), mar: pal(fr, 6, /marcada/i), des: pal(fr, 6, /destacar/i) })
  f(5, { cua: pal(fr, 7, /cu[aá]l/i), com: pal(fr, 7, /comenta/i), ole: pal(fr, 7, /oler/i) })
  return esc
}

export function sonidosYara(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const E = hitos(fr, grupos)
  E.forEach((e, i) => { if (i > 0) { p(e.s0 - 0.1, 'swipe', 0.26); p(e.s0, 'hit', 0.16) } })
  const [a, b, c, d, e, f] = E.map((x) => x.h)
  p(0.15, 'swipe', 0.28); p(a.yar, 'pop', 0.3); p(a.eli - 0.1, 'riser', 0.2); p(a.eli + 0.1, 'impact', 0.46); p(a.eli + 0.12, 'shimmer', 0.26)
  p(a.fra, 'pop', 0.26); p(a.igu, 'ding', 0.3); p(a.olo, 'drop', 0.24); p(a.olo + 0.2, 'impact', 0.34)
  p(b.yar, 'pop', 0.28); p(b.ped - 0.1, 'riser', 0.18); p(b.ped + 0.15, 'impact', 0.36); p(b.lat, 'ding', 0.28)
  ;[b.sua, b.cre, b.dul].forEach((t) => { p(t, 'pop', 0.3); p(t + 0.05, 'tick', 0.18) })
  p(b.ins, 'impact', 0.36); p(b.ins + 0.05, 'shimmer', 0.26)
  p(c.eli, 'impact', 0.38); p(c.eli + 0.05, 'shimmer', 0.26); p(c.par, 'pop', 0.26); p(c.per, 'pop', 0.26)
  p(c.pro - 0.1, 'riser', 0.2); p(c.pro + 0.1, 'pop', 0.3); p(c.int, 'impact', 0.4); p(c.int + 0.05, 'ding', 0.3)
  p(d.con, 'pop', 0.28); p(d.con + 0.1, 'reverse', 0.16); p(d.nom - 0.1, 'swipe', 0.24); p(d.nom + 0.1, 'click', 0.4); p(d.nom + 0.12, 'ding', 0.32); p(d.pag, 'impact', 0.34)
  p(e.del, 'pop', 0.28); p(e.del + 0.05, 'ding', 0.24); p(e.mar - 0.05, 'reverse', 0.18); p(e.mar + 0.1, 'impact', 0.36); p(e.des, 'impact', 0.4); p(e.des + 0.05, 'shimmer', 0.3)
  p(f.cua, 'pop', 0.28); p(f.cua + 0.3, 'tick', 0.2); p(f.cua + 0.7, 'tick', 0.2)
  for (let k = 0; k < 4; k++) p(f.com + 0.15 + k * 0.14, 'tick', 0.16)
  p(f.com + 0.8, 'click', 0.4); p(f.com + 0.85, 'ding', 0.34); p(f.ole, 'impact', 0.36); p(f.ole + 0.05, 'shimmer', 0.3)
  return s.sort((x, y) => x[0] - y[0])
}
