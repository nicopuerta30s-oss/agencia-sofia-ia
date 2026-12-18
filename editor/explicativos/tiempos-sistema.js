// Eventos del diseño «sistema»: [segundo dentro de la escena, sonido, volumen]. Los comparten Remotion (temblor de cámara) y Node (sonidos).
import { inicios } from './tiempos-pro.js'

export const NOTAS = 8
export const tNota = (i) => 0.45 + i * 0.4

export function eventos(tipo, dur) {
  const e = []
  const p = (t, s, v) => e.push([t, s, v])
  if (tipo === 'problema') {
    p(0.1, 'pop', 0.3)
    for (let i = 0; i < NOTAS; i++) { p(tNota(i), 'impact', 0.22 + i * 0.02); p(tNota(i) + 0.03, 'tick', 0.18) }
    p(Math.min(dur - 0.9, 4.0), 'impact', 0.55); p(Math.min(dur - 0.9, 4.0) + 0.03, 'drop', 0.3)
  }
  if (tipo === 'sistema') { [0.3, 0.7, 1.1, 1.5].forEach((t) => p(t, 'pop', 0.3)); p(2.7, 'riser', 0.28); p(3.1, 'impact', 0.5); p(3.15, 'shimmer', 0.24); p(4.4, 'tick', 0.2); p(4.8, 'tick', 0.2) }
  if (tipo === 'atraer') { p(0.2, 'impact', 0.4); p(1.5, 'swipe', 0.4); p(1.62, 'impact', 0.4); [1.9, 2.1, 2.3, 2.5].forEach((t) => p(t, 'pop', 0.3)); [3.0, 3.2, 3.4, 3.6].forEach((t) => p(t, 'tick', 0.22)); p(3.9, 'ding', 0.3) }
  if (tipo === 'capturar') { p(0.2, 'impact', 0.4); p(0.7, 'pop', 0.3); p(1.7, 'swipe', 0.3); p(2.2, 'pop', 0.3); p(3.3, 'click', 0.45); p(3.4, 'ding', 0.34); p(3.9, 'tick', 0.22) }
  if (tipo === 'convertir') { p(0.2, 'impact', 0.4); [0.7, 1.1, 1.5, 1.9].forEach((t) => { p(t, 'tick', 0.2); p(t + 0.2, 'pop', 0.26) }); p(2.7, 'impact', 0.42); p(2.75, 'ding', 0.34); for (let k = 0; k < 6; k++) p(3.5 + k * 0.28, 'tick', 0.18); p(5.4, 'ding', 0.34) }
  if (tipo === 'retener') { p(0.2, 'impact', 0.4); [0.6, 1.5, 2.4, 3.3].forEach((t) => p(t, 'pop', 0.3)); p(4.0, 'riser', 0.24); p(4.4, 'ding', 0.36) }
  if (tipo === 'cerebro') { p(0.2, 'impact', 0.4); [0.6, 1.1, 1.6].forEach((t) => p(t, 'pop', 0.3)); for (let k = 0; k < 10; k++) p(1.0 + k * 0.2, 'tick', 0.14); p(4.4, 'ding', 0.34) }
  if (tipo === 'cierre') { p(0.1, 'impact', 0.45); for (let k = 0; k < 14; k++) p(0.4 + k * 0.08, 'tick', 0.12); p(2.2, 'riser', 0.24); p(Math.max(2.8, dur - 1.8), 'click', 0.5); p(Math.max(2.8, dur - 1.8) + 0.08, 'ding', 0.38) }
  return e
}

export function sonidosSistema(fr, grupos) {
  const s = []
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.4
  gs.forEach((g, i) => {
    const dur = (gs[i + 1] ?? total) - g
    if (i > 0) s.push([Math.max(0, g - 0.42), 'swipe', 0.34])
    eventos(grupos[i].escena?.tipo, dur).forEach(([t, k, v]) => s.push([Math.max(0, g + t), k, v]))
  })
  return s.sort((a, b) => a[0] - b[0])
}
