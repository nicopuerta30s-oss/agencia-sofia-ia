import { inicios } from './tiempos-pro.js'

// Eventos del diseño «mezcla»: [segundo dentro de la escena, sonido, volumen]. Los comparten Remotion (para el temblor de cámara) y Node (para los sonidos).
export const tSello = (dur) => Math.min(dur - 0.5, Math.max(2.2, dur * 0.6))
export const tToque = (dur) => Math.max(1.0, dur * 0.55)

export function eventos(tipo, dur) {
  const e = []
  const p = (t, s, v) => e.push([t, s, v])
  const paso = (n, a = 0.2, b = 0.5) => Array.from({ length: n }, (_, i) => a + (i * Math.max(0.3, dur - a - b)) / n)
  if (tipo === 'bienvenida') { p(0.25, 'swipe', 0.3); p(0.95, 'pop', 0.34); p(1.05, 'shimmer', 0.2); p(0.2, 'impact', 0.3) }
  if (tipo === 'duda') { p(0.2, 'pop', 0.3); p(0.9, 'impact', 0.36); p(0.95, 'drop', 0.2) }
  if (tipo === 'chat') {
    for (let k = 0; k < 6; k++) p(0.25 + k * 0.1, 'tick', 0.16)
    paso(5, 1.3, dur - 2.2).forEach((t) => p(t, 'tick', 0.18))
    p(tSello(dur), 'impact', 0.5)
  }
  if (tipo === 'objetivo') { [0.15, 0.25, 0.35, 0.45].forEach((t) => p(t, 'pop', 0.26)); p(0.8, 'swipe', 0.35); p(1.15, 'impact', 0.45); p(1.2, 'ding', 0.3) }
  if (tipo === 'contexto') { paso(3, 0.4, 0.4).forEach((t) => { p(t, 'pop', 0.28); p(t + 0.1, 'tick', 0.2) }) }
  if (tipo === 'ejemplos') { p(0.3, 'swipe', 0.3); [0.5, 0.7, 0.9].forEach((t) => p(t, 'pop', 0.3)); p(1.4, 'ding', 0.34) }
  if (tipo === 'preguntas') { paso(3, 0.2, 0.6).forEach((t) => { p(t, 'tick', 0.18); p(t + 0.45, 'pop', 0.3) }) }
  if (tipo === 'trabaja') { for (let k = 0; k < 8; k++) p(0.2 + k * 0.12, 'tick', 0.14); p(dur * 0.6, 'ding', 0.34); p(dur * 0.6 + 0.05, 'impact', 0.3) }
  if (tipo === 'cta') { p(0.2, 'pop', 0.34); p(0.45, 'pop', 0.34); p(tToque(dur), 'click', 0.5); p(tToque(dur) + 0.08, 'ding', 0.36); p(0.15, 'impact', 0.3) }
  return e
}

export function sonidosMezcla(fr, grupos) {
  const s = []
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.2
  gs.forEach((g, i) => {
    const dur = (gs[i + 1] ?? total) - g
    if (i > 0) { s.push([Math.max(0, g - 0.3), 'swipe', 0.32]); s.push([g, 'hit', 0.28]) }
    eventos(grupos[i].escena?.tipo, dur).forEach(([t, k, v]) => s.push([Math.max(0, g + t), k, v]))
  })
  return s.sort((a, b) => a[0] - b[0])
}
