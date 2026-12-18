// Diseño «dialogo2» (NIOVA · sketch animado, montaje ágil): lista de planos (general, primer plano, detalle de pantalla) que cambian cada 1–3 s, y sonidos en cada corte.
const wt = (L, i, re) => (L[i].palabras.find((p) => re.test(p.w)) ?? L[i].palabras[0]).t0

export function planos(L, total) {
  const fin = total ?? L.at(-1).fin + 1.6
  // cada elemento: [segundo en que TERMINA el plano, descripción del plano]; empieza donde terminó el anterior
  const segs = [
    [L[0].ini + 1.0, { tipo: 'wide', q: 'carlos', gancho: true }],
    [L[0].fin + 0.05, { tipo: 'close', q: 'carlos' }],
    [L[1].fin + 0.1, { tipo: 'close', q: 'laura' }],
    [L[2].fin - 1.15, { tipo: 'insert', cual: 'excel', q: 'laura' }],
    [L[3].ini, { tipo: 'close', q: 'laura' }],
    [L[3].fin + 0.08, { tipo: 'close', q: 'carlos', fuerte: true }],
    [L[4].ini + 1.3, { tipo: 'wide', q: 'nico', entra: true }],
    [L[4].ini + (L[4].fin - L[4].ini) * 0.55, { tipo: 'wide', q: 'nico', zoom: true }],
    [L[4].fin + 0.05, { tipo: 'close', q: 'carlos', escucha: true }],
    [L[5].fin + 0.1, { tipo: 'insert', cual: 'plat', q: 'nico' }],
    [L[6].fin + 0.1, { tipo: 'close', q: 'laura' }],
    [L[7].fin - 0.95, { tipo: 'insert', cual: 'inf', q: 'nico' }],
    [L[8].ini, { tipo: 'close', q: 'laura' }],
    [L[8].fin + 0.2, { tipo: 'close', q: 'carlos' }],
    [wt(L, 9, /comenta/i) - 0.15, { tipo: 'close', q: 'nico' }],
    [fin, { tipo: 'wide', q: 'nico', cta: true }],
  ]
  let a = 0
  return segs.map(([b, spec]) => { const r = { ...spec, a, b }; a = b; return r })
}

export function hitos(L) {
  const P = planos(L)
  const ent = P.find((p) => p.entra)
  return {
    cinco: wt(L, 2, /cinco/i), uno: wt(L, 5, /^uno/i), minuto: wt(L, 6, /minuto/i),
    entra0: L[4].ini + 0.05, entra1: L[4].ini + 0.7,
    ctaIn: wt(L, 9, /comenta/i) - 0.15, fin: L.at(-1).fin,
    plat: P.find((p) => p.cual === 'plat').a, exc: P.find((p) => p.cual === 'excel').a, inf: P.find((p) => p.cual === 'inf').a, ent: ent?.a,
  }
}

export function sonidosDialogo(L) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const P = planos(L), h = hitos(L)
  P.forEach((pl, i) => { if (i > 0) { p(pl.a - 0.04, 'swipe', 0.22); p(pl.a, pl.fuerte ? 'impact' : 'hit', pl.fuerte ? 0.4 : 0.2) } })
  p(0.02, 'swipe', 0.3); p(0.1, 'hit', 0.24)
  // enfado / nervios
  p(L[0].ini + 1.0, 'riser', 0.2); p(L[1].ini + 0.1, 'tick', 0.18); p(L[1].ini + 0.3, 'tick', 0.18)
  // excel caótico
  for (let k = 0; k < 7; k++) p(h.exc + 0.1 + k * 0.2, 'tick', 0.13)
  p(h.cinco, 'impact', 0.36); p(h.cinco + 0.05, 'drop', 0.2)
  p(L[3].ini, 'hit', 0.34)
  // entrada de Nico
  p(h.entra0, 'swipe', 0.3); p(h.entra0 + 0.45, 'impact', 0.4); p(h.entra0 + 0.5, 'pop', 0.3); p(L[4].ini + 0.8, 'shimmer', 0.22)
  // plataforma
  for (let k = 0; k < 5; k++) p(h.plat + 0.15 + k * 0.22, 'tick', 0.12)
  p(h.plat + 1.5, 'click', 0.34); p(h.plat + 1.55, 'ding', 0.3)
  p(h.uno - 0.35, 'riser', 0.22); p(h.uno + 0.05, 'impact', 0.44); p(h.uno + 0.08, 'shimmer', 0.3)
  p(L[6].ini + 0.05, 'pop', 0.3)
  // informe
  ;[0.2, 0.45, 0.7, 0.95, 1.2].forEach((d) => p(h.inf + d, 'tick', 0.14)); p(h.inf + 1.7, 'ding', 0.3); p(h.inf + 1.9, 'shimmer', 0.26)
  p(L[8].ini, 'impact', 0.36); p(L[8].ini + 0.05, 'shimmer', 0.3)
  // cierre
  p(h.ctaIn, 'swipe', 0.26); p(h.ctaIn + 0.3, 'pop', 0.26)
  const cm = wt(L, 9, /comenta/i)
  for (let k = 0; k < 7; k++) p(cm + 0.1 + k * 0.09, 'tick', 0.14)
  p(cm + 0.9, 'click', 0.4); p(cm + 0.95, 'ding', 0.34); p(L[9].fin - 0.3, 'shimmer', 0.3)
  return s.sort((a, b) => a[0] - b[0])
}
