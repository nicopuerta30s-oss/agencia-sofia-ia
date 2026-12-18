// Diseño «libertad» (NIOVA · «no recuerdo la última vez que me desconecté»): el RUIDO ES EL MENSAJE.
// Mientras hablas del caos, las notificaciones llegan cada vez más rápido y suenan cada vez más seguido; en «imagínate esto» todo se corta
// de golpe (silencio, la cámara respira y los colores pasan de rojo a arena y verde). Imagen y sonido cuentan lo mismo: de la tormenta a la calma.
import { pal } from './tiempos-cara.js'

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const h = {
    s: fr.map((f) => f.ini),
    ult: pal(fr, 0, /[uú]ltima/i), vez: pal(fr, 0, /^vez$/i), des: pal(fr, 0, /desconect/i), neg: pal(fr, 0, /negocio/i),
    due: pal(fr, 1, /due[ñn]o/i), fra: pal(fr, 1, /frase/i), son: pal(fr, 1, /sonar/i),
    sup: pal(fr, 2, /supuesta/i), abr: pal(fr, 2, /abriste/i), lib: pal(fr, 2, /libertad/i),
    hoy: pal(fr, 3, /^hoy$/i), dia: pal(fr, 3, /d[ií]a/i), mis: pal(fr, 3, /mismo/i),
    res: pal(fr, 4, /respondiendo/i), pre: pal(fr, 4, /preguntas/i),
    pas: pal(fr, 5, /pasando/i), dat: pal(fr, 5, /datos/i), lad: pal(fr, 5, /lado/i), con: pal(fr, 5, /confirmando/i), aye: pal(fr, 5, /ayer/i),
    dom: pal(fr, 6, /domingo/i), cel: pal(fr, 6, /celular/i), man: pal(fr, 6, /mano/i),
    nol: pal(fr, 7, /^libre/i), pen: pal(fr, 7, /pendiente/i), cos: pal(fr, 7, /cosas/i),
    ima: pal(fr, 8, /imag[ií]nate/i), lev: pal(fr, 8, /levantas/i), caf: pal(fr, 8, /caf[eé]/i), pan: pal(fr, 8, /pantalla/i), ctl: pal(fr, 8, /controlado/i),
    rsp: pal(fr, 9, /respondieron/i), env: pal(fr, 9, /enviaron/i), act: pal(fr, 9, /actualiz/i), tod: pal(fr, 9, /^todo$/i, 1), emp: pal(fr, 9, /empresa/i),
    rev: pal(fr, 10, /revisar/i), bie: pal(fr, 10, /bien/i), hac: pal(fr, 10, /hacerlo/i),
    res2: pal(fr, 11, /resto/i), tuy: pal(fr, 11, /tuyo|suyo/i),
    age: pal(fr, 12, /agencia/i), ia: pal(fr, 12, /inteligencia/i),
    pro: pal(fr, 13, /procesos/i), aut: pal(fr, 13, /automatizados/i), sol: pal(fr, 13, /solos/i), tra: pal(fr, 13, /tranquilo/i), tie: pal(fr, 13, /tiempo/i), ver: pal(fr, 13, /verdad/i),
    ndu: pal(fr, 14, /due[ñn]os/i), nad: pal(fr, 14, /nada/i),
    com: pal(fr, 15, /comenta/i), cn: pal(fr, 15, /control/i), min: pal(fr, 15, /minutos/i), dg: pal(fr, 15, /diagn/i), gra: pal(fr, 15, /gratis/i),
    fin: total,
  }
  h.reset = h.s[8] // «imagínate esto»: aquí se corta el ruido
  h.inicio = h.sup // aquí empieza a llegar el caos
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// Notificaciones de la tormenta: cada vez más seguidas (de 1 cada 1,1 s a 1 cada 0,22 s). Texto = mensajes repetidos de clientes.
const MSGS = ['¿Cuánto cuesta?', '¿Ya me confirmaste?', '¿Tienen cita hoy?', '¿Para cuándo es?', 'Ya pagué, ¿llegó?', '¿Me envías el dato?', '¿Me puedes llamar?', 'Buenas, ¿sigue disponible?', '¿Ya está listo?', '¿Cuánto cuesta?']
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
export function burbujas(h) {
  const t0 = h.inicio + 0.2, t1 = h.reset - 0.15, out = []
  let t = t0, i = 0
  while (t < t1) {
    const p = (t - t0) / (t1 - t0) // 0 → 1
    out.push({ t, i, msg: MSGS[i % MSGS.length], zona: rnd(i, 3), r1: rnd(i, 4), r2: rnd(i, 5), tipo: rnd(i, 6) < 0.72 ? 'chat' : 'alerta', vida: 2.4 + rnd(i, 7) })
    t += 1.1 - 0.88 * Math.pow(p, 0.8)
    i++
  }
  return out
}

export const zooms = (h) => [
  [0, 1.0, 0.2], [h.des - 0.15, 1.07, 0.2], [h.des + 0.9, 1.0, 0.35],
  [h.inicio, 1.0, 0.3], [h.reset - 0.4, 1.085, 14], // la cámara se acerca despacio mientras crece el caos
  [h.reset, 1.0, 0.9], // y respira al cortar el ruido
  [h.rev - 0.2, 1.06, 0.25], [h.rev + 0.8, 1.0, 0.35],
  [h.tuy - 0.3, 1.07, 0.3], [h.tuy + 0.8, 1.0, 0.4],
  [h.cn - 0.1, 1.08, 0.22], [h.min - 0.1, 1.0, 0.3], [h.gra - 0.1, 1.07, 0.22], [h.gra + 1.0, 1.0, 0.35],
].sort((a, b) => a[0] - b[0])

export function sonidosLibertad(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h
  // gancho
  p(0, 'swipe', 0.3); p(0.1, 'hit', 0.2); p(h.ult, 'pop', 0.26); p(h.des, 'impact', 0.36); p(h.des + 0.05, 'drop', 0.18)
  p(h.due, 'pop', 0.26); p(h.due + 0.05, 'ding', 0.22)
  // libertad
  p(h.s[2] - 0.1, 'swipe', 0.22); p(h.lib, 'shimmer', 0.22); p(h.lib + 0.05, 'ding', 0.26); p(h.hoy, 'impact', 0.3)
  // la tormenta: ping de cada notificación, cada vez más fuerte y más seguido
  const b = burbujas(h)
  b.forEach((x, k) => {
    const pr = k / Math.max(1, b.length - 1)
    p(x.t, k % 3 === 0 ? 'ding' : k % 3 === 1 ? 'pop' : 'tick', 0.1 + 0.2 * pr)
    if (x.tipo === 'alerta') p(x.t + 0.02, 'click', 0.1 + 0.1 * pr)
  })
  p(h.res, 'pop', 0.26); p(h.pas, 'swipe', 0.24); p(h.con, 'tick', 0.22); p(h.dom, 'impact', 0.32); p(h.nol, 'impact', 0.4); p(h.nol + 0.05, 'drop', 0.24)
  p(h.reset - 1.0, 'riser', 0.28)
  // corte: silencio y calma (ningún otro sonido entre reset-0.12 y reset+0.4)
  p(h.reset - 0.1, 'reverse', 0.2); p(h.reset + 0.02, 'drop', 0.34)
  p(h.reset + 0.55, 'shimmer', 0.3); p(h.reset + 0.6, 'ding', 0.26)
  p(h.lev, 'pop', 0.2); p(h.caf, 'pop', 0.2); p(h.pan, 'swipe', 0.2)
  p(h.rsp, 'ding', 0.28); p(h.env, 'ding', 0.28); p(h.act, 'ding', 0.28); p(h.tod, 'shimmer', 0.26)
  p(h.rev - 0.05, 'click', 0.4); p(h.rev, 'ding', 0.3); p(h.hac, 'pop', 0.24)
  p(h.tuy - 0.05, 'shimmer', 0.3); p(h.tuy, 'impact', 0.3)
  p(h.age, 'impact', 0.34); p(h.age + 0.05, 'shimmer', 0.26); p(h.pro, 'tick', 0.18); p(h.aut, 'pop', 0.26); p(h.sol, 'swipe', 0.24); p(h.tra, 'ding', 0.26); p(h.tie, 'shimmer', 0.26)
  // llamada a la acción
  p(h.s[14] - 0.1, 'swipe', 0.24); p(h.ndu, 'pop', 0.24)
  for (let k = 0; k < 7; k++) p(h.com + 0.4 + k * 0.1, 'tick', 0.14)
  p(h.cn + 0.55, 'click', 0.4); p(h.cn + 0.6, 'ding', 0.32)
  p(h.min - 0.1, 'pop', 0.26); p(h.dg, 'pop', 0.26); p(h.gra, 'impact', 0.3); p(h.gra + 0.04, 'shimmer', 0.28)
  // el silencio del corte: se quitan sonidos que caigan justo en la ventana
  return s.filter(([t, k]) => !(t > h.reset - 0.08 && t < h.reset + 0.3 && k !== 'drop')).sort((x, y) => x[0] - y[0])
}
