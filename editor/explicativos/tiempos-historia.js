// Diseño «historia» (sketch navideño 3D para perfumerías): director automático. Planos a partir de las líneas (escena, quien, emo, ev),
// eventos (tarjetas/objetos que aparecen en una palabra) y sonidos de corte. Sin datos de marca: eso vive en Historia.jsx.

export function planos(L, total) {
  const fin = total ?? L.at(-1).fin + 2.4
  const out = []
  const oyente = (i) => {
    const q = L[i].quien
    for (let k = i + 1; k < L.length && L[k].escena === L[i].escena; k++) if (L[k].quien !== q && L[k].quien !== 'voz') return L[k].quien
    for (let k = i - 1; k >= 0 && L[k].escena === L[i].escena; k--) if (L[k].quien !== q && L[k].quien !== 'voz') return L[k].quien
    return null
  }
  L.forEach((l, i) => {
    const a = i === 0 ? 0 : l.ini
    const b = i < L.length - 1 ? L[i + 1].ini : fin
    const d = b - a
    const nueva = i === 0 || l.escena !== L[i - 1].escena
    const S = (spec, x, y) => { if (y - x > 0.04) out.push({ escena: l.escena, i, ...spec, a: x, b: y }) }
    if (l.quien === 'voz') { S({ tipo: 'cierre', q: null, card: i === L.length - 1 ? 'cta' : 'titulo', nueva }, a, b); return }
    if (nueva) { const w = Math.min(1.3, d * 0.55); S({ tipo: 'wide', q: l.quien, nueva: true }, a, a + w); S({ tipo: 'close', q: l.quien, v: i }, a + w, b); return }
    if (l.plano === 'wide') { S({ tipo: 'wide', q: l.quien }, a, b); return }
    const o = oyente(i)
    if (d > 3.3 && o) {
      const m1 = a + d * 0.45, m2 = Math.min(m1 + 1.0, b - 0.8)
      S({ tipo: 'close', q: l.quien, v: i }, a, m1); S({ tipo: 'close', q: o, escucha: true, v: i + 1 }, m1, m2); S({ tipo: 'close', q: l.quien, v: i + 2 }, m2, b); return
    }
    if (d > 2.3 && i % 2) { const m = a + d * 0.55; S({ tipo: 'close', q: l.quien, v: i }, a, m); S({ tipo: 'wide', q: l.quien, zoom: true }, m, b); return }
    S({ tipo: 'close', q: l.quien, v: i, fuerte: ['asombro', 'molesto'].includes(l.emo?.[l.quien]) }, a, b)
  })
  return out
}

// ev: ["tipo", "tipo:regex", "tipo:regex:segundos"] — arranca en la palabra que cumple la regex y dura hasta el final de la línea (o los segundos dados)
export function eventos(L) {
  const ev = []
  L.forEach((l, i) => (l.ev ?? []).forEach((e) => {
    const [tipo, re, dur] = e.split(':')
    const w = re ? l.palabras.find((p) => new RegExp(re, 'i').test(p.w)) : null
    const t0 = (w ?? l.palabras[0]).t0
    ev.push({ tipo, t0, t1: dur ? t0 + parseFloat(dur) : l.fin + 0.3, i, q: l.quien, escena: l.escena })
  }))
  return ev
}

export function sonidosDialogo(L) {
  const s = []
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  const P = planos(L), E = eventos(L)
  P.forEach((pl, i) => {
    if (i === 0) return
    if (pl.nueva && P[i - 1].escena !== pl.escena) { p(pl.a - 0.1, 'swipe', 0.3); p(pl.a + 0.05, 'shimmer', 0.26) }
    else { p(pl.a - 0.04, 'swipe', 0.16); p(pl.a, pl.fuerte ? 'impact' : 'hit', pl.fuerte ? 0.3 : 0.14) }
  })
  p(0.02, 'swipe', 0.26)
  L.forEach((l) => {
    const e = l.emo?.[l.quien]
    if (e === 'asombro') p(l.ini + 0.02, 'pop', 0.26)
    if (e === 'molesto') p(l.ini + 0.02, 'tick', 0.12)
  })
  E.forEach((e) => {
    if (e.tipo === 'fotos') { p(e.t0 - 0.05, 'pop', 0.3); p(e.t0 + 0.1, 'shimmer', 0.26); p(e.t0 + 0.35, 'pop', 0.18); p(e.t0 + 0.55, 'pop', 0.18) }
    if (e.tipo === 'recuerdo') { p(e.t0 - 0.05, 'reverse', 0.16); p(e.t0 + 0.2, 'shimmer', 0.3) }
    if (e.tipo === 'tope') { p(e.t0, 'impact', 0.38); p(e.t0 + 0.05, 'drop', 0.14) }
    if (e.tipo === 'regalo') { p(e.t0, 'click', 0.34); p(e.t0 + 0.25, 'pop', 0.3); p(e.t0 + 0.55, 'ding', 0.3); p(e.t0 + 0.6, 'shimmer', 0.32) }
  })
  P.filter((pl) => pl.tipo === 'cierre').forEach((pl) => {
    if (pl.card === 'titulo') { p(pl.a, 'impact', 0.32); p(pl.a + 0.1, 'shimmer', 0.3) }
    else { p(pl.a, 'swipe', 0.26); p(pl.a + 0.25, 'pop', 0.26); p(pl.a + 1.1, 'click', 0.34); p(pl.a + 1.15, 'ding', 0.3) }
  })
  return s.sort((a, b) => a[0] - b[0])
}
