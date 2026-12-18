// Diseño «humo» (NIOVA · «te vendieron humo»): estética de monitor de estado (navy, mono, rojo de alerta y ámbar) sobre TU video horizontal.
// Cada escena enseña lo que dices: del curso de YouTube a la «agencia», Claude + n8n, las tres carencias, el sistema caído sin alerta y la factura de una demo.
import { pal } from './tiempos-cara.js'

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const h = {
    s: fr.map((f) => f.ini),
    aut: pal(fr, 0, /automatizaciones/i), med: pal(fr, 0, /mediocres/i), exp: pal(fr, 1, /explico/i),
    ofr: pal(fr, 2, /ofrecen/i), you: pal(fr, 2, /youtube/i), vie: pal(fr, 2, /vieron/i), age: pal(fr, 2, /agencia/i), ver: pal(fr, 2, /verdad/i), pri: pal(fr, 2, /primer/i), emp: pal(fr, 2, /empresa/i),
    hac: pal(fr, 3, /ahorita/i), cla: pal(fr, 3, /claude|cloud/i), n8n: pal(fr, 3, /n8n/i), emp2: pal(fr, 3, /empiezan/i), fun: pal(fr, 3, /funcionar/i), bie: pal(fr, 3, /bien/i), fac: pal(fr, 3, /facturar/i),
    err: pal(fr, 4, /errores/i), cre: pal(fr, 4, /crecer/i), vul: pal(fr, 4, /vulnerab/i),
    cae: pal(fr, 5, /cae/i), nad: pal(fr, 5, /nadie/i), cli: pal(fr, 5, /cliente/i),
    ver2: pal(fr, 6, /verdad/i), aut2: pal(fr, 6, /automatizaci/i), dem: pal(fr, 6, /demo/i), fct: pal(fr, 6, /factura/i), clo: pal(fr, 6, /cloud|claude/i),
    pag: pal(fr, 7, /pagar/i), com: pal(fr, 7, /comenta/i), reu: pal(fr, 7, /reuni/i), ase: pal(fr, 7, /asesor/i), gra: pal(fr, 7, /gratuita/i), min: pal(fr, 7, /minutos/i), neg: pal(fr, 7, /negocio/i),
    fin: total,
  }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

export const zooms = (h) => [
  [0, 1.0, 0.2], [h.med - 0.15, 1.08, 0.18], [h.med + 0.9, 1.0, 0.35],
  [h.you - 0.1, 1.06, 0.25], [h.you + 1.0, 1.0, 0.4],
  [h.age - 0.1, 1.07, 0.22], [h.pri - 0.05, 1.0, 0.3], [h.pri + 0.1, 1.07, 0.22], [h.emp + 0.5, 1.0, 0.4],
  [h.cla - 0.1, 1.06, 0.25], [h.fun - 0.2, 1.0, 0.35], [h.fac - 0.1, 1.09, 0.2], [h.fac + 1.0, 1.0, 0.35],
  [h.err - 0.1, 1.06, 0.22], [h.cre - 0.1, 1.0, 0.25], [h.vul - 0.1, 1.08, 0.2], [h.vul + 1.2, 1.0, 0.35],
  [h.nad - 0.1, 1.07, 0.22], [h.cli - 0.1, 1.0, 0.25], [h.cli + 0.05, 1.08, 0.2], [h.cli + 1.0, 1.0, 0.35],
  [h.dem - 0.15, 1.1, 0.2], [h.fct - 0.1, 1.0, 0.25], [h.clo + 0.6, 1.0, 0.3],
  [h.com - 0.1, 1.06, 0.25], [h.reu - 0.1, 1.0, 0.25], [h.gra - 0.1, 1.08, 0.2], [h.min + 0.4, 1.0, 0.4],
].sort((a, b) => a[0] - b[0])

export function sonidosHumo(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h
  p(0, 'swipe', 0.3); p(0.1, 'hit', 0.22); p(0.1, 'impact', 0.46); p(0.13, 'drop', 0.22); p(h.aut, 'pop', 0.26)
  p(h.med - 0.2, 'riser', 0.24); p(h.med + 0.02, 'impact', 0.5); p(h.med + 0.05, 'drop', 0.26)
  // escenas
  grupos.forEach((g, i) => { if (i > 0) { p(fr[g.ids[0]].ini - 0.12, 'swipe', 0.26); p(fr[g.ids[0]].ini, 'hit', 0.16) } })
  // youtube + agencia
  p(h.you - 0.05, 'pop', 0.3); p(h.you + 0.2, 'click', 0.28); p(h.age, 'impact', 0.34); p(h.age + 0.05, 'ding', 0.26)
  p(h.pri, 'pop', 0.26); p(h.emp, 'drop', 0.3); p(h.emp + 0.02, 'impact', 0.3)
  // claude + n8n
  p(h.cla - 0.05, 'pop', 0.3); p(h.n8n - 0.05, 'pop', 0.3); p(h.n8n + 0.3, 'click', 0.3); p(h.n8n + 0.35, 'shimmer', 0.22)
  p(h.fun, 'tick', 0.2); p(h.fun + 0.3, 'tick', 0.2); p(h.bie, 'reverse', 0.18)
  p(h.fac - 0.05, 'riser', 0.22); p(h.fac + 0.1, 'impact', 0.4); p(h.fac + 0.15, 'ding', 0.34)
  // carencias
  p(h.err - 0.05, 'impact', 0.34); p(h.err + 0.05, 'drop', 0.2); p(h.cre - 0.05, 'impact', 0.3); p(h.vul - 0.05, 'impact', 0.34); p(h.vul + 0.2, 'reverse', 0.16)
  // caída
  p(h.cae, 'drop', 0.3); p(h.nad - 0.1, 'pop', 0.26); p(h.nad + 0.3, 'tick', 0.2); p(h.cli - 0.05, 'ding', 0.34); p(h.cli + 0.4, 'impact', 0.3)
  // demo y factura
  p(h.dem - 0.1, 'riser', 0.22); p(h.dem + 0.05, 'impact', 0.5); p(h.dem + 0.1, 'drop', 0.26); p(h.fct, 'pop', 0.28); p(h.clo, 'impact', 0.32); p(h.clo + 0.05, 'ding', 0.26)
  // cta
  p(h.pag, 'pop', 0.24)
  for (let k = 0; k < 7; k++) p(h.reu - 0.2 + k * 0.11, 'tick', 0.15)
  p(h.reu + 0.9, 'click', 0.4); p(h.reu + 0.95, 'ding', 0.34)
  p(h.ase - 0.05, 'pop', 0.26); p(h.gra - 0.05, 'impact', 0.3); p(h.gra, 'shimmer', 0.28); p(h.min, 'pop', 0.26); p(h.neg, 'shimmer', 0.28)
  return s.sort((x, y) => x[0] - y[0])
}
