// Diseño «dialogo» (NIOVA · sketch animado con personajes): segundos clave de cada tarjeta y sonidos. `L` = líneas con ini/fin en segundos.
export function hitos(L) {
  const fin = L.at(-1).fin
  return {
    excelIn: L[2].ini - 0.9, excelOut: L[3].fin + 0.35,
    entra0: L[4].ini - 1.8, entra1: L[4].ini - 0.2,
    platIn: L[5].ini - 0.3, platOut: L[6].fin + 0.45, uno: L[5].fin - 0.9,
    repIn: L[7].ini - 0.3, repOut: L[8].fin + 0.2,
    ctaIn: L[9].ini - 0.3, fin,
  }
}

export function sonidosDialogo(L) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const h = hitos(L)
  p(0.05, 'swipe', 0.3); p(0.12, 'hit', 0.22)
  p(L[1].ini - 0.05, 'tick', 0.2)
  p(h.excelIn, 'swipe', 0.26); p(h.excelIn + 0.25, 'pop', 0.28)
  for (let k = 0; k < 6; k++) p(h.excelIn + 0.7 + k * 0.32, 'tick', 0.12)
  p(L[2].ini + 3.6, 'impact', 0.3); p(L[3].ini - 0.05, 'hit', 0.28)
  p(h.excelOut - 0.1, 'swipe', 0.2)
  p(h.entra0, 'swipe', 0.26); for (let k = 0; k < 5; k++) p(h.entra0 + 0.15 + k * 0.28, 'tick', 0.14)
  p(h.entra1, 'pop', 0.3); p(L[4].ini, 'shimmer', 0.22)
  p(h.platIn, 'swipe', 0.28); p(h.platIn + 0.3, 'pop', 0.26)
  for (let k = 0; k < 5; k++) p(h.platIn + 0.7 + k * 0.3, 'tick', 0.12)
  p(h.platIn + 2.3, 'click', 0.34); p(h.platIn + 2.35, 'ding', 0.3)
  p(h.uno - 0.3, 'riser', 0.2); p(h.uno + 0.15, 'impact', 0.36); p(h.uno + 0.2, 'shimmer', 0.26)
  p(L[6].ini + 1.9, 'drop', 0.2)
  p(h.platOut - 0.1, 'swipe', 0.22)
  p(h.repIn, 'swipe', 0.28); p(h.repIn + 0.3, 'pop', 0.26)
  ;[0.7, 0.95, 1.2, 1.45, 1.7].forEach((d) => p(h.repIn + d, 'tick', 0.14))
  p(h.repIn + 2.2, 'ding', 0.3); p(h.repIn + 2.4, 'shimmer', 0.26)
  p(L[8].ini - 0.05, 'impact', 0.3)
  p(h.ctaIn, 'swipe', 0.28); p(h.ctaIn + 0.3, 'pop', 0.26)
  for (let k = 0; k < 7; k++) p(L[9].fin - 2.4 + k * 0.1, 'tick', 0.14)
  p(L[9].fin - 1.5, 'click', 0.4); p(L[9].fin - 1.45, 'ding', 0.32); p(L[9].fin - 0.6, 'shimmer', 0.3)
  return s.sort((a, b) => a[0] - b[0])
}
