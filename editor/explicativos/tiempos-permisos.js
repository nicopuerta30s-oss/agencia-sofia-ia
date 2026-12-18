// Diseño «permisos» (NIOVA · control de permisos): tu video horizontal a pantalla completa y a tamaño real (16:9), con paneles que entran por la derecha.
// Paleta «papel»: crema, tinta, naranja y verde. Cada idea que dices se dibuja: cronómetro, plano del sistema, tabla, informe con gráficas.
// `hitos` da los segundos clave; `zooms` los acercamientos (un salto en cada corte de edición y empujes suaves en las palabras fuertes).
import { pal } from './tiempos-cara.js'

export function hitos(fr, grupos) {
  const total = fr.at(-1).fin + 0.4
  const h = {
    s: fr.map((f) => f.ini),
    qui: pal(fr, 0, /qui[eé]n/i), per: pal(fr, 0, /permisos/i), emp: pal(fr, 0, /empresa/i), res: pal(fr, 0, /responderlo/i), diez: pal(fr, 0, /^10$|diez/i), seg: pal(fr, 0, /segundos/i),
    cer: pal(fr, 1, /cerrar/i), cli: pal(fr, 1, /cliente/i), pod: pal(fr, 1, /pod[ií]a/i),
    reg: pal(fr, 2, /registrar/i), una: pal(fr, 2, /^una$/i), cin: pal(fr, 2, /^5$|cinco/i), min: pal(fr, 2, /minutos/i), hac: pal(fr, 2, /hacerlo/i),
    aun: pal(fr, 3, /aun/i), rsp: pal(fr, 3, /respuestas/i), nin: pal(fr, 3, /ning[uú]n/i), lad: pal(fr, 3, /lado/i),
    qui2: pal(fr, 4, /qui[eé]n/i), aus: pal(fr, 4, /ausenta/i), mot: pal(fr, 4, /motivo/i), cuan: pal(fr, 4, /cu[aá]nto/i), tie: pal(fr, 4, /tiempo/i),
    vam: pal(fr, 5, /vamos/i), mon: pal(fr, 5, /montarles/i), sis: pal(fr, 5, /sistema/i), ing: pal(fr, 5, /ingresar/i), una2: pal(fr, 5, /^un$/i, 1), mnt: pal(fr, 5, /minuto$/i), no: pal(fr, 5, /^no$/i), cin2: pal(fr, 5, /^5$|cinco/i),
    que: pal(fr, 6, /queda/i), rgd: pal(fr, 6, /registrado/i), qe: pal(fr, 6, /^qu[eé],?$/i), qn: pal(fr, 6, /^qui[eé]n/i), tp: pal(fr, 6, /tiempo/i),
    due: pal(fr, 7, /due[ñn]o/i), abr: pal(fr, 7, /abre/i), inf: pal(fr, 7, /informe/i), gra: pal(fr, 7, /gr[aá]ficas/i), vis: pal(fr, 7, /vistazo/i), med: pal(fr, 7, /medida/i),
    men: pal(fr, 8, /menos/i), tie2: pal(fr, 8, /tiempo/i), rg3: pal(fr, 8, /registro/i), con: pal(fr, 8, /control/i), gen: pal(fr, 8, /gente/i),
    eso: pal(fr, 9, /^eso$/i), age: pal(fr, 9, /agencia/i), ia: pal(fr, 9, /inteligencia/i), aut: pal(fr, 9, /automatizar/i), pro: pal(fr, 9, /procesos/i), con2: pal(fr, 9, /control/i), ope: pal(fr, 9, /operaci[oó]n/i),
    com: pal(fr, 10, /comenta/i), ctl: pal(fr, 10, /control/i), mi: pal(fr, 10, /minutos/i), grt: pal(fr, 10, /gratis/i), dia: pal(fr, 10, /diagn/i),
    fin: total,
  }
  return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
}

// Tiempos de los cortes de edición en el video ya recortado (cada corte quita un trozo del original)
export const cortesNuevos = (cortes = []) => {
  let quitado = 0
  return cortes.map(([a, b]) => { const t = a - quitado; quitado += b - a; return t })
}

export const zooms = (h, guion) => {
  const cuts = cortesNuevos(guion?.cortes)
  const pts = []
  // cada corte de edición cambia el plano de golpe (1.0 ↔ 1.09): así el salto de la grabación no se nota
  cuts.forEach((t, i) => pts.push([t, i % 2 === 0 ? 1.09 : 1.0, 0.04]))
  // empujes suaves sobre las palabras fuertes
  pts.push([0, 1.0, 0.2], [h.diez - 0.25, 1.1, 0.25], [h.seg + 0.5, 1.0, 0.3])
  pts.push([h.cin - 0.2, 1.1, 0.25], [h.hac + 0.3, 1.0, 0.3])
  pts.push([h.mon - 0.15, 1.08, 0.25], [h.sis + 0.7, 1.0, 0.3])
  pts.push([h.mnt - 0.1, 1.11, 0.22], [h.cin2 + 0.5, 1.0, 0.3])
  pts.push([h.inf - 0.2, 1.08, 0.25], [h.vis + 0.5, 1.0, 0.3])
  pts.push([h.con - 0.15, 1.1, 0.25], [h.gen + 0.3, 1.0, 0.3])
  pts.push([h.con2 - 0.15, 1.1, 0.25], [h.ope + 0.5, 1.0, 0.3])
  pts.push([h.ctl - 0.1, 1.1, 0.22], [h.mi - 0.1, 1.0, 0.3], [h.grt - 0.1, 1.1, 0.22], [h.dia + 0.8, 1.0, 0.3])
  pts.sort((a, b) => a[0] - b[0])
  // si dos puntos quedan a menos de 0.3 s, se queda el último (evita temblores)
  return pts.filter((p, i) => i === pts.length - 1 || pts[i + 1][0] - p[0] > 0.12)
}

export function sonidosPermisos(fr, grupos) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(fr, grupos)[0].h
  // gancho + cuenta atrás
  p(0, 'swipe', 0.3); p(0.1, 'hit', 0.2); p(h.qui, 'pop', 0.28); p(h.per, 'pop', 0.3); p(h.per + 0.05, 'shimmer', 0.16)
  p(h.diez - 0.2, 'riser', 0.2); for (let k = 0; k < 5; k++) p(h.diez + k * 0.12, 'tick', 0.2); p(h.seg + 0.15, 'impact', 0.34)
  // cliente y cronómetro
  p(h.s[1] - 0.1, 'swipe', 0.28); p(h.cer, 'pop', 0.3); p(h.cli, 'ding', 0.34); p(h.cli + 0.03, 'shimmer', 0.2)
  p(h.s[2] - 0.05, 'swipe', 0.22); for (let k = 0; k < 8; k++) p(h.reg + 0.2 + k * ((h.hac - h.reg - 0.2) / 8), 'tick', 0.15)
  p(h.cin, 'impact', 0.34); p(h.cin + 0.04, 'drop', 0.18)
  // sin respuesta
  p(h.s[3] - 0.15, 'swipe', 0.28); p(h.rsp, 'reverse', 0.16); p(h.lad, 'impact', 0.36); p(h.lad + 0.05, 'drop', 0.2)
  p(h.aus - 0.05, 'pop', 0.3); p(h.mot - 0.05, 'pop', 0.3); p(h.tie - 0.05, 'pop', 0.3)
  // el plan: se dibuja
  p(h.s[5] - 0.15, 'swipe', 0.3); p(h.vam, 'tick', 0.2); p(h.mon, 'pop', 0.3); p(h.sis, 'pop', 0.3); p(h.ing, 'pop', 0.28)
  p(h.mnt - 0.3, 'riser', 0.22); p(h.mnt, 'impact', 0.3); p(h.mnt + 0.1, 'ding', 0.34); p(h.mnt + 0.12, 'shimmer', 0.22)
  // registro
  p(h.s[6] - 0.15, 'swipe', 0.26); p(h.rgd, 'click', 0.34); p(h.qe, 'pop', 0.28); p(h.qn, 'pop', 0.28); p(h.tp, 'pop', 0.28); p(h.tp + 0.06, 'ding', 0.24)
  // informe
  p(h.s[7] - 0.2, 'swipe', 0.3); p(h.inf, 'pop', 0.3); for (let k = 0; k < 5; k++) p(h.gra + k * 0.1, 'tick', 0.16); p(h.gra + 0.3, 'shimmer', 0.2)
  p(h.vis, 'impact', 0.32); p(h.med - 0.05, 'pop', 0.3); p(h.med + 0.05, 'ding', 0.3)
  // valor
  p(h.s[8] - 0.15, 'swipe', 0.28); p(h.men, 'pop', 0.3); p(h.con - 0.2, 'riser', 0.2); p(h.con, 'impact', 0.36); p(h.con + 0.05, 'shimmer', 0.24)
  // agencia
  p(h.s[9] - 0.15, 'swipe', 0.28); p(h.age, 'impact', 0.34); p(h.age + 0.05, 'shimmer', 0.26); p(h.aut, 'pop', 0.28); p(h.pro, 'tick', 0.2); p(h.con2, 'impact', 0.3); p(h.con2 + 0.05, 'ding', 0.28)
  // llamada a la acción
  p(h.s[10] - 0.15, 'swipe', 0.28)
  for (let k = 0; k < 7; k++) p(h.com + 0.4 + k * 0.1, 'tick', 0.14)
  p(h.ctl + 0.55, 'click', 0.4); p(h.ctl + 0.6, 'ding', 0.32)
  p(h.mi - 0.1, 'pop', 0.26); p(h.grt - 0.05, 'impact', 0.3); p(h.grt, 'shimmer', 0.28); p(h.dia, 'pop', 0.26)
  return s.sort((x, y) => x[0] - y[0])
}
