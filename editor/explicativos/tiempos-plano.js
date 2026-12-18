// Eventos del diseño «plano»: [segundo dentro de la escena, sonido, volumen]. Los comparten Remotion (temblor de cámara) y Node (sonidos).
import { inicios } from './tiempos-pro.js'

export const WP = 0.25 // el escáner baja de arriba a abajo revelando la escena nueva en WP*2 segundos, centrado en el cambio

export function eventos(tipo, dur) {
  const e = []
  const p = (t, s, v) => e.push([t, s, v])
  if (tipo === 'portada') { p(0.2, 'pop', 0.3); p(1.4, 'impact', 0.38); p(2.8, 'riser', 0.2); for (let k = 0; k < 6; k++) p(3.0 + k * 0.27, 'tick', 0.14); p(4.55, 'ding', 0.3) }
  if (tipo === 'arnes') { p(0.9, 'swipe', 0.26); p(1.4, 'impact', 0.4); for (let k = 0; k < 6; k++) { p(2.0 + k * 0.25, 'pop', 0.2) } p(3.35, 'ding', 0.3) }
  if (tipo === 'comando') { for (let k = 0; k < 12; k++) p(0.3 + k * 0.18, 'tick', 0.12); p(2.45, 'ding', 0.3); p(2.9, 'pop', 0.28); p(3.35, 'click', 0.3) }
  if (tipo === 'caza') { p(0.3, 'swipe', 0.26); [1.6, 2.1, 2.6].forEach((t) => p(t, 'pop', 0.3)); p(3.0, 'pop', 0.3); p(4.4, 'impact', 0.3); p(4.8, 'impact', 0.3); p(5.3, 'impact', 0.4); p(5.35, 'drop', 0.22) }
  if (tipo === 'veredicto') { p(0.2, 'pop', 0.2); p(0.4, 'pop', 0.2); p(0.6, 'pop', 0.2); p(1.0, 'impact', 0.46); p(2.0, 'impact', 0.42); p(2.7, 'pop', 0.3) }
  if (tipo === 'pasadas') { p(0.9, 'pop', 0.3); p(2.2, 'pop', 0.3); p(3.3, 'pop', 0.3); p(4.7, 'pop', 0.3); p(2.1, 'riser', 0.18); p(5.0, 'impact', 0.4); p(5.05, 'ding', 0.3) }
  if (tipo === 'cta') { p(0.2, 'pop', 0.3); p(0.55, 'impact', 0.38); p(1.6, 'riser', 0.2); p(1.95, 'click', 0.4); p(2.0, 'ding', 0.34); p(2.05, 'shimmer', 0.24) }
  return e
}

export function sonidosPlano(fr, grupos) {
  const s = []
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.4
  gs.forEach((g, i) => {
    const dur = (gs[i + 1] ?? total) - g
    if (i > 0) { s.push([Math.max(0, g - WP - 0.04), 'swipe', 0.3]); s.push([g, 'hit', 0.2]) }
    eventos(grupos[i].escena?.tipo, dur).forEach(([t, k, v]) => s.push([Math.max(0, g + t), k, v]))
  })
  return s.sort((a, b) => a[0] - b[0])
}
