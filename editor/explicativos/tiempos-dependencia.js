// Diseño «dependencia» (NIOVA · «si yo falto, mi negocio se cae»): tu video horizontal en un cuadro a tamaño real dentro del vertical,
// y arriba una semana que cambia: la semana en que todo pasa por ti (rojo) contra la semana con NIOVA (verde).
// `hitos` devuelve los segundos clave (los usan Remotion y los sonidos); `zooms` son los acercamientos suaves del cuadro con tu cara.
import { pal } from './tiempos-cara.js'

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const h = {
    s: fr.map((f) => f.ini),
    si: pal(fr, 0, /^si$/i), sem: pal(fr, 0, /semana/i), neg: pal(fr, 0, /negocio/i), sig: pal(fr, 0, /funcionando/i), ll: pal(fr, 0, /llaman/i), dos: pal(fr, 0, /^dos$/i), hor: pal(fr, 0, /horas/i),
    mal: pal(fr, 1, /malo/i), tod: pal(fr, 1, /^todo$/i), ti: pal(fr, 1, /^ti/i),
    cot: pal(fr, 2, /cotizaciones/i), cob: pal(fr, 2, /cobros/i), res: pal(fr, 2, /responde/i), cli: pal(fr, 2, /cliente/i),
    nc: pal(fr, 3, /contestas/i), nad: pal(fr, 3, /nadie/i),
    ent: pal(fr, 4, /entonces/i), tie: pal(fr, 4, /tienes/i), ere: pal(fr, 4, /eres/i), neg2: pal(fr, 4, /negocio/i, 1),
    aho: pal(fr, 5, /ahora/i), otr: pal(fr, 5, /otra/i), cnu: pal(fr, 5, /nuevo/i), esc: pal(fr, 5, /escribe/i), onc: pal(fr, 5, /^11$|once/i), noc: pal(fr, 5, /noche/i),
    rsp: pal(fr, 6, /responden/i), age: pal(fr, 6, /agendan/i), cit: pal(fr, 6, /cita/i),
    ven: pal(fr, 7, /venci/i), fac: pal(fr, 7, /factura/i), cbr: pal(fr, 7, /cobro/i), sol: pal(fr, 7, /solo/i),
    enf: pal(fr, 8, /enfr/i), seg: pal(fr, 8, /seguimiento/i),
    lun: pal(fr, 9, /lunes/i), abr: pal(fr, 9, /abres/i), pan: pal(fr, 9, /pantalla/i), mir: pal(fr, 9, /miras/i), pre: pal(fr, 9, /preguntarle/i), nad2: pal(fr, 9, /nadie/i),
    del: pal(fr, 10, /delegar/i), ver: pal(fr, 10, /verdad/i), arm: pal(fr, 10, /armamos/i), nio: pal(fr, 10, /niova/i),
    neg3: pal(fr, 11, /negocio/i), ser: pal(fr, 11, /servicios/i), aut: pal(fr, 11, /automatiz/i),
    com: pal(fr, 12, /comenta/i), ctl: pal(fr, 12, /control/i), min: pal(fr, 12, /minutos/i), gra: pal(fr, 12, /gratis/i), dia: pal(fr, 12, /diagn/i),
    fin: total,
  }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// Acercamientos del cuadro con tu cara (suaves y cortos; el recorte máximo es muy pequeño para no perder nitidez)
export const zooms = (h) => [
  [0, 1.0], [h.dos - 0.25, 1.1], [h.hor + 0.5, 1.0],
  [h.ti - 0.55, 1.08], [h.ti + 0.6, 1.0],
  [h.nad - 0.1, 1.1], [h.nad + 0.9, 1.0],
  [h.ere - 0.15, 1.12], [h.neg2 + 0.6, 1.0],
  [h.ahora ?? h.aho, 1.0], [h.onc - 0.1, 1.08], [h.rsp - 0.2, 1.0],
  [h.cbr - 0.15, 1.08], [h.sol + 0.4, 1.0],
  [h.lun - 0.1, 1.1], [h.nad2 - 0.1, 1.04], [h.nad2 + 0.9, 1.0],
  [h.nio - 0.3, 1.1], [h.nio + 0.8, 1.0],
  [h.ctl - 0.1, 1.1], [h.min - 0.1, 1.0], [h.gra - 0.1, 1.1], [h.dia + 0.8, 1.0],
]

export function sonidosDependencia(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h
  // gancho
  p(0, 'swipe', 0.3); p(0.08, 'hit', 0.22); p(h.si + 0.05, 'pop', 0.28); p(h.sem, 'pop', 0.3); p(h.sem + 0.05, 'shimmer', 0.18)
  p(h.neg - 0.05, 'pop', 0.26); p(h.ll - 0.2, 'riser', 0.2); p(h.dos - 0.05, 'impact', 0.4); p(h.dos, 'drop', 0.2)
  for (let k = 0; k < 3; k++) p(h.dos + 0.1 + k * 0.28, 'tick', 0.22)
  // todo pasa por ti
  p(h.s[1] - 0.1, 'swipe', 0.26); p(h.tod, 'pop', 0.28); p(h.ti, 'impact', 0.3)
  p(h.cot - 0.05, 'pop', 0.26); p(h.cob - 0.05, 'pop', 0.26); p(h.res - 0.05, 'pop', 0.26)
  for (let k = 0; k < 6; k++) p(h.cot + 0.3 + k * 0.55, 'tick', 0.14)
  p(h.nc, 'reverse', 0.18); p(h.nad, 'impact', 0.4); p(h.nad + 0.05, 'drop', 0.24)
  p(h.tie, 'swipe', 0.2); p(h.ere - 0.05, 'riser', 0.22); p(h.neg2, 'impact', 0.46); p(h.neg2 + 0.04, 'drop', 0.26)
  // otra semana
  p(h.s[5] - 0.25, 'swipe', 0.32); p(h.s[5] - 0.1, 'hit', 0.2); p(h.s[5] + 0.1, 'shimmer', 0.24); p(h.otr, 'pop', 0.28)
  for (let k = 0; k < 7; k++) p(h.cnu + 0.05 + k * 0.1, 'tick', 0.14)
  p(h.onc, 'ding', 0.3); p(h.rsp, 'pop', 0.3); p(h.rsp + 0.04, 'ding', 0.24); p(h.age, 'pop', 0.28); p(h.cit, 'ding', 0.34); p(h.cit + 0.04, 'shimmer', 0.2)
  p(h.s[7] - 0.15, 'swipe', 0.22); p(h.fac, 'pop', 0.28); p(h.cbr - 0.05, 'pop', 0.3); p(h.cbr + 0.1, 'ding', 0.34); p(h.cbr + 0.14, 'shimmer', 0.26); p(h.sol, 'pop', 0.26)
  p(h.s[8] - 0.15, 'swipe', 0.22); p(h.enf, 'pop', 0.28); p(h.seg - 0.1, 'reverse', 0.16); p(h.seg + 0.05, 'ding', 0.32); p(h.seg + 0.1, 'shimmer', 0.22)
  // lunes
  p(h.s[9] - 0.2, 'swipe', 0.3); p(h.lun, 'impact', 0.3); p(h.pan, 'pop', 0.28); p(h.mir, 'tick', 0.2); p(h.pre, 'pop', 0.26); p(h.nad2, 'impact', 0.36); p(h.nad2 + 0.05, 'ding', 0.28)
  // NIOVA y cierre
  p(h.s[10] - 0.2, 'swipe', 0.3); p(h.del, 'pop', 0.28); p(h.arm, 'riser', 0.2); p(h.nio, 'impact', 0.44); p(h.nio + 0.05, 'shimmer', 0.3); p(h.nio + 0.08, 'ding', 0.3)
  p(h.ser, 'pop', 0.26); p(h.aut, 'pop', 0.26)
  for (let k = 0; k < 7; k++) p(h.com + 0.4 + k * 0.1, 'tick', 0.14)
  p(h.ctl + 0.55, 'click', 0.4); p(h.ctl + 0.6, 'ding', 0.32)
  p(h.min - 0.1, 'pop', 0.26); p(h.gra - 0.05, 'impact', 0.3); p(h.gra, 'shimmer', 0.28); p(h.dia, 'pop', 0.26)
  return s.sort((x, y) => x[0] - y[0])
}
