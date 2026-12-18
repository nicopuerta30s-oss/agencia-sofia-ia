// Diseño «tomas» (NIOVA · lo que aprendí en la consultoría): tu video completo con zooms, clips de la llamada y tarjetas arriba, sin tapar la cara.
// `hitos` devuelve en cada escena el mismo conjunto de segundos clave de todo el video (los usan Remotion y los sonidos).
import { pal } from './tiempos-cara.js'

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const h = {
    pub: pal(fr, 0, /publicando/i), cli: pal(fr, 0, /cliente/i), nue: pal(fr, 0, /nuevo/i),
    uno: pal(fr, 1, /^uno$/i), tom: pal(fr, 1, /tom[aá]s/i), mar: pal(fr, 1, /marcas/i),
    inc: pal(fr, 2, /inc[oó]modo/i), tod: pal(fr, 2, /^todo$/i), mun: pal(fr, 2, /mundo/i),
    nad: pal(fr, 3, /nadie/i),
    vis: pal(fr, 4, /vistas/i), nun: pal(fr, 4, /nunca/i), con: pal(fr, 4, /contratar/i),
    tre: pal(fr, 5, /^tres$/i), cos: pal(fr, 5, /cosas/i),
    pri: pal(fr, 6, /primero/i), mpe: pal(fr, 6, /personal/i),
    seg: pal(fr, 7, /segundo/i), due: pal(fr, 7, /due[ñn]os/i),
    ter: pal(fr, 8, /tercero/i), cnt: pal(fr, 8, /contenido/i), esp: pal(fr, 8, /espec/i),
    vid: pal(fr, 9, /videos/i), due2: pal(fr, 9, /due[ñn]os/i), dep: pal(fr, 9, /dependa/i),
    com: pal(fr, 10, /comenta/i), ctl: pal(fr, 10, /control/i), min: pal(fr, 10, /minutos/i), gra: pal(fr, 10, /gratis/i), dia: pal(fr, 10, /diagn/i),
    f1: fr[1].ini, f2: fr[2].ini, f4: fr[4].ini,
    fin: total,
  }
  return grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// Cortes de zoom: [segundo, escala]; cada uno empuja o suelta el plano en 0.22 s y lo sostiene hasta el siguiente
export const zooms = (h) => [
  [0, 1.28], [0.3, 1.0], [0.5, 1.07], [0.72, 1.0], [1.2, 1.1], [1.55, 1.0], [h.cli - 0.1, 1.09], [h.nue + 0.5, 1.0],
  [h.inc - 0.1, 1.08], [h.tod - 0.05, 1.14], [h.nad + 0.35, 1.0],
  [h.nun - 0.1, 1.1], [h.con + 0.5, 1.0],
  [h.cos - 0.15, 1.1], [h.pri + 0.6, 1.0], [h.due - 0.1, 1.08], [h.ter - 0.05, 1.0],
  [h.vid - 0.05, 1.08], [h.due2 - 0.05, 1.14], [h.dep + 0.2, 1.04], [h.dep + 1.1, 1.0],
  [h.ctl - 0.1, 1.1], [h.min - 0.15, 1.0], [h.gra - 0.1, 1.1], [h.dia + 0.7, 1.03],
]

export function sonidosTomas(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h
  p(0, 'impact', 0.4); p(0.02, 'swipe', 0.3)
  p(0.5, 'hit', 0.4); p(0.52, 'drop', 0.24); p(1.2, 'pop', 0.34); p(1.22, 'ding', 0.22); p(1.7, 'swipe', 0.22)
  for (let k = 0; k < 6; k++) p(2.1 + k * 0.42, 'tick', 0.12)
  p(h.cli - 0.35, 'riser', 0.2); p(h.cli + 0.1, 'impact', 0.42); p(h.cli + 0.12, 'drop', 0.2)
  // clips de la llamada
  p(h.uno - 0.9, 'swipe', 0.26); p(h.tom, 'pop', 0.26); p(h.mar - 0.2, 'tick', 0.18)
  p(h.inc - 0.55, 'swipe', 0.24); p(h.inc + 0.9, 'pop', 0.3); p(h.inc + 0.95, 'ding', 0.2)
  p(h.tod - 0.05, 'hit', 0.2); p(h.nad, 'hit', 0.18)
  p(h.vis - 0.35, 'swipe', 0.24); p(h.nun - 0.1, 'reverse', 0.16)
  // tres cosas
  p(h.cos - 0.3, 'swipe', 0.22); p(h.cos, 'impact', 0.3); p(h.cos + 0.05, 'shimmer', 0.18)
  ;[h.pri, h.seg, h.ter].forEach((t) => { p(t - 0.05, 'pop', 0.3); p(t + 0.02, 'tick', 0.2) })
  p(h.seg - 0.25, 'swipe', 0.22); p(h.due, 'ding', 0.22)
  // para dueños de negocio
  p(h.vid - 0.15, 'swipe', 0.2); p(h.due2 - 0.05, 'pop', 0.3); p(h.due2 + 0.02, 'impact', 0.26); p(h.dep - 0.05, 'pop', 0.28); p(h.dep + 0.02, 'impact', 0.3)
  // llamada a la acción
  for (let k = 0; k < 7; k++) p(h.com + 0.35 + k * 0.1, 'tick', 0.14)
  p(h.ctl + 0.55, 'click', 0.4); p(h.ctl + 0.6, 'ding', 0.32)
  p(h.min - 0.1, 'pop', 0.26); p(h.gra - 0.05, 'impact', 0.3); p(h.gra, 'shimmer', 0.28); p(h.dia, 'pop', 0.26)
  return s.sort((x, y) => x[0] - y[0])
}
