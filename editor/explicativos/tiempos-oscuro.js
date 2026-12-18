// Sonidos del diseño «oscuro»: [segundo, tipo, volumen]. Cambio de escena con swipe y los elementos de cada escena con pop.
import { inicios } from './tiempos-pro.js'

export function sonidosOscuro(fr, grupos) {
  const s = []
  const p = (t, tipo, v) => s.push([Math.max(0, t), tipo, v])
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.6
  gs.forEach((t, i) => {
    const e = grupos[i].escena ?? {}
    const dur = (gs[i + 1] ?? total) - t
    if (i > 0) { p(t - 0.1, 'swipe', 0.2); p(t, 'hit', 0.2) } else p(0.1, 'pop', 0.3)
    const n = (e.filas ?? e.items ?? e.tabs ?? []).length
    for (let k = 0; k < n; k++) p(t + 0.3 + k * Math.min(0.8, Math.max(0.25, (dur - 1) / Math.max(1, n))), 'pop', 0.26)
    if (e.tipo === 'check') p(t + 0.7, 'ding', 0.34)
    if (e.tipo === 'cifra') p(t + 0.2, 'riser', 0.22)
  })
  return s.sort((a, b) => a[0] - b[0])
}
