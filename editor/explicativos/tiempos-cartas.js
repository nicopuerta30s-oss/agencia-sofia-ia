// Eventos del diseño «cartas»: [segundo dentro de la escena, sonido, volumen]. Los comparten Remotion (temblor de cámara) y Node (sonidos).
import { inicios } from './tiempos-pro.js'

export const WIPE = 0.3 // la carta que tapa la pantalla cruza en WIPE*2 segundos, centrada en el cambio de escena

export function eventos(tipo, dur) {
  const e = []
  const p = (t, s, v) => e.push([t, s, v])
  if (tipo === 'duo') { p(0.15, 'pop', 0.3); p(0.65, 'pop', 0.3); p(1.0, 'impact', 0.36); p(2.5, 'tick', 0.2); p(3.8, 'tick', 0.2); p(3.95, 'swipe', 0.28); p(4.9, 'pop', 0.3); p(5.0, 'shimmer', 0.22) }
  if (tipo === 'ejecuta') { p(0.35, 'impact', 0.38); p(1.3, 'pop', 0.3);[2.8, 3.6, 4.1].forEach((t) => { p(t, 'tick', 0.22); p(t + 0.12, 'pop', 0.26) }); p(4.7, 'riser', 0.22); p(5.55, 'impact', 0.36); p(5.6, 'ding', 0.34) }
  if (tipo === 'piensa') { p(0.3, 'impact', 0.34);[1.4, 2.0, 2.6].forEach((t) => p(t, 'pop', 0.2)); p(4.1, 'pop', 0.3); p(5.6, 'pop', 0.3); p(6.85, 'impact', 0.4); p(6.9, 'drop', 0.22) }
  if (tipo === 'error') { p(1.4, 'swipe', 0.26); p(1.9, 'pop', 0.3); p(3.2, 'drop', 0.26); for (let k = 0; k < 4; k++) p(3.25 + k * 0.25, 'tick', 0.16); p(4.4, 'pop', 0.3); p(4.55, 'ding', 0.28) }
  if (tipo === 'regla') { p(0.3, 'pop', 0.3);[0.9, 1.5, 2.1].forEach((t) => p(t, 'tick', 0.18)); p(3.0, 'swipe', 0.28); p(3.6, 'ding', 0.34); p(4.5, 'swipe', 0.28); p(5.05, 'ding', 0.34) }
  if (tipo === 'truco') { p(0.3, 'pop', 0.3); p(1.0, 'tick', 0.18); p(1.4, 'tick', 0.18); p(1.8, 'tick', 0.18); p(2.3, 'swipe', 0.28);[2.7, 3.0, 3.3].forEach((t) => { p(t, 'tick', 0.22); p(t + 0.05, 'pop', 0.24) }); p(3.35, 'ding', 0.3) }
  if (tipo === 'cta') { p(0.2, 'pop', 0.32); p(0.55, 'impact', 0.38); p(1.6, 'riser', 0.2); p(1.95, 'click', 0.4); p(2.0, 'ding', 0.34); p(2.05, 'shimmer', 0.24) }
  return e
}

export function sonidosCartas(fr, grupos) {
  const s = []
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.4
  gs.forEach((g, i) => {
    const dur = (gs[i + 1] ?? total) - g
    if (i > 0) { s.push([Math.max(0, g - WIPE - 0.04), 'swipe', 0.3]); s.push([g, 'hit', 0.2]) }
    eventos(grupos[i].escena?.tipo, dur).forEach(([t, k, v]) => s.push([Math.max(0, g + t), k, v]))
  })
  return s.sort((a, b) => a[0] - b[0])
}
