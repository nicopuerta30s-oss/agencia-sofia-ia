// Eventos del diseño «hoja»: [segundo dentro de la escena, sonido, volumen]. Los comparten Remotion (temblor de cámara) y Node (sonidos).
import { inicios } from './tiempos-pro.js'

export const CAM = 0.35 // la cámara viaja entre escenas en CAM*2 segundos, centrada en el cambio

export function eventos(tipo, dur) {
  const e = []
  const p = (t, s, v) => e.push([t, s, v])
  if (tipo === 'cuentas') { for (let k = 0; k < 12; k++) p(0.3 + k * 0.11, 'pop', 0.16); p(1.8, 'pop', 0.3); p(2.8, 'pop', 0.3); for (let k = 0; k < 6; k++) p(3.2 + k * 0.2, 'tick', 0.16) }
  if (tipo === 'leer') { for (let k = 0; k < 8; k++) p(0.6 + k * 0.45, 'tick', 0.2); p(0.4, 'pop', 0.3); p(4.6, 'ding', 0.32) }
  if (tipo === 'rendimiento') { p(0.5, 'pop', 0.3); p(1.2, 'tick', 0.2); p(2.6, 'swipe', 0.4); p(3.3, 'impact', 0.4); p(3.35, 'ding', 0.36) }
  if (tipo === 'patrones') { for (let k = 0; k < 9; k++) p(0.5 + k * 0.4, 'pop', 0.24); p(4.2, 'ding', 0.34) }
  if (tipo === 'dato') { p(0.4, 'pop', 0.3); p(1.1, 'pop', 0.3); p(2.0, 'riser', 0.28); p(3.7, 'impact', 0.6); p(3.75, 'shimmer', 0.26) }
  if (tipo === 'reglas') { [0.5, 1.2, 1.9].forEach((t) => { p(t, 'tick', 0.22); p(t + 0.15, 'pop', 0.3) }); p(2.8, 'swipe', 0.3); p(3.4, 'ding', 0.32) }
  if (tipo === 'cta') { p(0.3, 'pop', 0.34); for (let k = 0; k < 14; k++) p(0.5 + k * 0.07, 'tick', 0.14); p(1.9, 'click', 0.5); p(1.98, 'ding', 0.4); p(2.0, 'shimmer', 0.26) }
  return e
}

export function sonidosHoja(fr, grupos) {
  const s = []
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.4
  gs.forEach((g, i) => {
    const dur = (gs[i + 1] ?? total) - g
    if (i > 0) { s.push([Math.max(0, g - CAM - 0.05), 'swipe', 0.36]); s.push([g, 'hit', 0.22]) }
    eventos(grupos[i].escena?.tipo, dur).forEach(([t, k, v]) => s.push([Math.max(0, g + t), k, v]))
  })
  return s.sort((a, b) => a[0] - b[0])
}
