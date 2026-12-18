// Eventos del diseño «ahorro»: [segundo dentro de la escena, sonido, volumen]. `anc` = segundo (dentro de la escena) en que empieza cada frase del grupo.
// Los comparten Remotion (temblor de cámara) y Node (sonidos).
import { inicios } from './tiempos-pro.js'

export const CHAT_N = 9
export const chatGap = (anc) => (anc[2] - anc[1] - 0.8) / CHAT_N
export const tPulso = (anc) => anc[2] + 1.55

export function eventos(tipo, dur, anc = [0, 2, 4]) {
  const e = []
  const p = (t, s, v) => e.push([t, s, v])
  p(0.18, 'impact', 0.42)
  if (tipo === 'chats') {
    const g = chatGap(anc)
    for (let i = 0; i < CHAT_N; i++) { p(anc[1] + 0.3 + i * g, 'pop', 0.22); p(anc[1] + 0.4 + i * g, 'tick', 0.16) }
    p(anc[2] + 0.1, 'riser', 0.24); p(tPulso(anc), 'click', 0.5); p(tPulso(anc) + 0.08, 'ding', 0.36); p(tPulso(anc) + 0.1, 'shimmer', 0.2)
  }
  if (tipo === 'proyectos') { const b = anc[1] ?? 2; [0.3, 0.9, 1.5].forEach((t) => p(b + t, 'pop', 0.3)); [2.6, 2.8, 3.0].forEach((t) => p(b + t, 'tick', 0.22)); p(b + 3.4, 'impact', 0.36) }
  if (tipo === 'esfuerzo') { const c = anc[1] ?? 2; p(1.3, 'pop', 0.32); p(1.35, 'ding', 0.3); p(c + 0.6, 'impact', 0.5); p(c + 0.62, 'riser', 0.24) }
  if (tipo === 'junto') { const d = anc[1] ?? 2; [0.3, 0.7, 1.1].forEach((t) => p(d + t, 'pop', 0.26)); p(d + 1.6, 'click', 0.4); p(d + 1.7, 'ding', 0.34); [2.6, 3.2, 3.8].forEach((t) => p(d + t, 'tick', 0.22)); p(d + 4.1, 'impact', 0.4) }
  if (tipo === 'modelo') { const m = anc[1] ?? 2; [0.3, 2.1, 2.6].forEach((t) => p(m + t, 'pop', 0.32)); [3.2, 3.5, 3.8].forEach((t) => p(m + t, 'tick', 0.22)); p(m + 4.0, 'ding', 0.32) }
  if (tipo === 'cta') { p(0.5, 'pop', 0.34); p(0.8, 'pop', 0.34); p(Math.max(1.4, dur * 0.5), 'click', 0.5); p(Math.max(1.4, dur * 0.5) + 0.08, 'ding', 0.36) }
  return e
}

export function sonidosAhorro(fr, grupos) {
  const s = []
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 1.2
  gs.forEach((g, i) => {
    const dur = (gs[i + 1] ?? total) - g
    const anc = grupos[i].ids.map((id) => fr[id].ini - g)
    if (i > 0) { s.push([Math.max(0, g - 0.3), 'swipe', 0.32]); s.push([g, 'hit', 0.28]) }
    eventos(grupos[i].escena?.tipo, dur, anc).forEach(([t, k, v]) => s.push([Math.max(0, g + t), k, v]))
  })
  return s.sort((a, b) => a[0] - b[0])
}
