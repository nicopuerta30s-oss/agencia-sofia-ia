// Diseño «pauta5» (NIOVA · «el costo del desorden», 9:16 = 1080×1920). Mundo de PAPEL: tu cara va en un marco tipo foto con cinta (el resto de la pantalla es papel que se pinta encima
// de tu video: un hueco redondeado deja ver la grabación), el RECIBO se imprime línea a línea al ritmo de tus cifras (20 · $80.000 · $1.600.000 · ×12 · $19.200.000),
// billetes que se van volando, ráfaga de notas adhesivas «DESORDEN», tres fallas con ✗, barras $19,2 M vs «una fracción», boleto GRATUITA + botón.
// Tipografía: Anybody (variable, ancha) + Courier Prime (recibo). Color: papel crema, tinta, rojo riso. Zona segura: y≈270–1250; subtítulo en tinta sobre el papel.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta5.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, tipea, rnd } from './Tomas.jsx'

const P = { papel: '#efe6d2', papel2: '#e4d9bf', tinta: '#1c1a17', roj: '#e5412d', azu: '#2347d8', ama: '#ffcb3d', ver: '#1fa463', blan: '#fffdf6', gris: '#8a8473' }
const A = "'Anybody', 'Arial Black', sans-serif"
const C = "'Courier Prime', 'Courier New', monospace"
const MK = "'Marker Felt', 'Bradley Hand', cursive"
const EMO = "'Apple Color Emoji', sans-serif"
const WIN = { x: 0, y: 160, w: 1080, h: 608 }
const fmt = (n, d = false) => (d ? '$' : '') + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta5'))
  React.useEffect(() => {
    const caras = [new FontFace('Anybody', `url(${staticFile('Anybody.ttf')})`, { weight: '100 900', stretch: '50% 150%' }), new FontFace('Courier Prime', `url(${staticFile('CourierPrime-Bold.ttf')})`, { weight: '700' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = A, size = 40, c = P.tinta, w = 800, st = 100, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontStretch: `${st}%`, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>

/* ───── papel con hueco (tu cara) ───── */
const Marco = ({ t, W, S }) => {
  const qN = pr(t, 0.2, 0.4, outB)
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 790, width: 1080, height: 1130, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 41px, rgba(28,26,23,.07) 41px 43px)`, zIndex: 1 }} />
      <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 0, boxShadow: `0 0 0 2400px ${P.papel}`, zIndex: 2 }} />
      <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 0, border: `8px solid ${P.tinta}`, boxShadow: `0 14px 0 ${P.tinta}`, zIndex: 3, boxSizing: 'border-box' }} />
      {[[-14, 138, -34], [964, 138, 34]].map(([x, y, r], i) => <div key={i} style={{ position: 'absolute', left: x, top: y, width: 130, height: 44, background: 'rgba(255,203,61,.88)', border: '2px dashed rgba(28,26,23,.25)', transform: `rotate(${r}deg)`, zIndex: 4, boxShadow: '0 4px 0 rgba(0,0,0,.12)' }} />)}
      <Abs x={36} y={722} o={clamp(qN * 3)} s={0.7 + 0.3 * qN} r={-3} origen="0 0" style={{ zIndex: 5 }}><div style={{ background: P.tinta, padding: '4px 22px 6px', borderRadius: 8 }}><Tx f={A} size={32} c={P.papel} w={800} st={115} style={{ letterSpacing: 1 }}>NICOLÁS · NIOVA.IA</Tx></div></Abs>
    </>
  )
}

/* ───── recibo que se imprime ───── */
const Recibo = ({ t, W, S, fin }) => {
  const rows = [
    { t: S[0] + 0.5, h: 48, k: 'head' },
    { t: W[1].cit - 0.1, h: 48, l: 'CITAS CAÍDAS / MES', v: 20, cs: W[1].vei - 0.1, cd: 0.35 },
    { t: W[2].cob - 0.1, h: 48, l: 'COBRO POR CITA', v: 80000, d: true, cs: W[2].och - 0.1, cd: 0.45 },
    { t: W[3].son - 0.1, h: 28, k: 'line' },
    { t: W[3].mil - 0.1, h: 48, l: 'PÉRDIDA / MES', v: 1600000, d: true, cs: W[3].mil - 0.05, cd: 0.7 },
    { t: W[4].doc - 0.1, h: 48, l: '× 12 MESES', k: 'plain' },
    { t: W[4].die - 0.15, h: 74, l: 'TOTAL / AÑO', v: 19200000, d: true, cs: W[4].die - 0.1, cd: Math.max(0.8, W[4].ano - W[4].die + 0.35), big: true },
  ]
  let y = 14; const pos = rows.map((r) => { const o = y; y += r.h; return o })
  const vis = rows.filter((r) => t >= r.t - 0.02)
  if (!vis.length || t > fin) return null
  const ult = vis.length - 1, alto = pos[ult] + rows[ult].h + 16
  const sello = pr(t, W[4].ano + 0.12, 0.3, outB), caos = t > W[4].ano ? Math.exp(-(t - W[4].ano) * 8) : 0
  return (
    <div style={{ position: 'absolute', left: 110, top: 900, width: 860, zIndex: 10, transform: `translateX(${Math.sin(t * 90) * 8 * caos}px)` }}>
      <div style={{ height: 18, background: P.tinta, borderRadius: 9, boxShadow: '0 6px 0 rgba(0,0,0,.25)' }} />
      <div style={{ position: 'relative', width: 860, height: 440, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 20, top: 0, width: 820, height: alto, background: P.blan, boxShadow: '0 8px 0 rgba(0,0,0,.12)' }}>
          {rows.map((r, i) => {
            if (t < r.t - 0.02) return null
            const q = pr(t, r.t, 0.2, out3), val = r.v != null ? r.v * io3(clamp((t - r.cs) / r.cd)) : 0
            return (
              <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: pos[i], height: r.h, padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: r.k === 'head' ? 'center' : 'space-between', transform: `translateY(${-(1 - q) * 44}px)`, opacity: clamp(q * 4) }}>
                {r.k === 'head' && <Tx f={C} size={33} c={P.tinta} w={700} style={{ letterSpacing: 3 }}>★ RECIBO DEL DESORDEN ★</Tx>}
                {r.k === 'line' && <div style={{ width: '100%', borderTop: `4px dashed ${P.tinta}` }} />}
                {r.k === 'plain' && <Tx f={C} size={40} c={P.azu} w={700}>{r.l}</Tx>}
                {r.l && !r.k && <><Tx f={C} size={r.big ? 46 : 37} c={r.big ? P.roj : P.tinta} w={700}>{r.l}</Tx><Tx f={C} size={r.big ? 62 : 40} c={r.big ? P.roj : P.tinta} w={700}>{fmt(val, r.d)}</Tx></>}
              </div>
            )
          })}
        </div>
      </div>
      <svg width="820" height="16" viewBox="0 0 820 16" style={{ position: 'absolute', left: 20, top: 18 + alto - 2, display: 'block' }}><polygon points={`0,0 820,0 ${Array.from({ length: 42 }, (_, i) => `${820 - i * 20},${i % 2 ? 0 : 14}`).join(' ')}`} fill={P.blan} /></svg>
      {sello > 0 && <Abs x={130} y={170} o={clamp(sello * 4)} s={2.6 - 1.6 * sello} r={-9 * sello} origen="50% 50%" style={{ zIndex: 12 }}><div style={{ border: `10px solid ${P.roj}`, borderRadius: 16, padding: '0 30px', background: 'rgba(255,253,246,.9)' }}><Tx f={A} size={104} c={P.roj} w={900} st={120} style={{ letterSpacing: 4 }}>PERDIDO</Tx></div></Abs>}
    </div>
  )
}
// los billetes se van volando del recibo
const Billetes = ({ t, W, fin }) => {
  if (t < W[5].rob - 0.2 || t > fin) return null
  const lab = pr(t, W[5].rob - 0.05, 0.3, outB)
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => { const t0 = W[5].rob - 0.15 + i * 0.07, p = clamp((t - t0) / 1.25); if (p <= 0) return null; return <div key={i} style={{ position: 'absolute', left: 480 + (i - 4) * 36 + p * (i % 2 ? 420 : -420), top: 1160 - p * 760 + p * p * 160, opacity: 1 - p * p, transform: `rotate(${p * (i % 2 ? 380 : -380)}deg) scale(${1 + 0.3 * p})`, zIndex: 20 }}><Emo size={96}>💸</Emo></div> })}
      <Abs x={170} y={1190} o={clamp(lab * 4)} s={0.6 + 0.4 * lab} r={-4} origen="0 0" style={{ zIndex: 21 }}><div style={{ background: P.ama, border: `5px solid ${P.tinta}`, borderRadius: 10, padding: '2px 22px 6px', boxShadow: `7px 8px 0 ${P.tinta}` }}><Tx f={A} size={44} c={P.tinta} w={900} st={115}>NADIE TE LOS ROBA</Tx></div></Abs>
    </>
  )
}

/* ───── ráfaga de notas adhesivas ───── */
const NOTAS = ['¿cita de las 3?', 'no cuadra', '¿llamar a Juan?', '???', 'se me olvidó', '¿quién iba?', 'agenda llena', 'cancelada', '¿y el cobro?', 'sin respuesta', 'duplicada', 'ayer era hoy', '!!', '¿?']
const Desorden = ({ t, W, a }) => {
  const caos = t > W[5].des ? Math.exp(-(t - W[5].des) * 7) : 0
  const sello = pr(t, W[5].des - 0.05, 0.3, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: P.papel2 }}>
      {NOTAS.map((n, i) => {
        const t0 = a + 0.05 + i * 0.07, q = pr(t, t0, 0.22, outB); if (q <= 0) return null
        const x = 20 + rnd(i, 1) * 700, y = 290 + rnd(i, 2) * 1050, r = (rnd(i, 3) - 0.5) * 50, col = ['#ffe66d', '#ff9ecb', '#8fd3ff', '#b6f58a'][i % 4], sz = 250 + rnd(i, 4) * 70
        return <div key={i} style={{ position: 'absolute', left: x + Math.sin(t * 70 + i) * 7 * caos, top: y, width: sz, height: sz, background: col, boxShadow: '8px 10px 0 rgba(0,0,0,.25)', padding: 22, transform: `rotate(${r}deg) scale(${2.2 - 1.2 * q})`, opacity: clamp(q * 4) }}><Tx f={MK} size={40} c={P.tinta} w={400} style={{ lineHeight: 1.1 }}>{n}</Tx></div>
      })}
      {sello > 0 && <Abs x={70} y={760} o={clamp(sello * 4)} s={2.6 - 1.6 * sello} r={-8 * sello} origen="50% 50%" style={{ zIndex: 30 }}><div style={{ background: P.blan, border: `14px solid ${P.roj}`, borderRadius: 18, padding: '4px 36px', boxShadow: `14px 16px 0 ${P.tinta}` }}><Tx f={A} size={170} c={P.roj} w={900} st={125}>DESORDEN</Tx></div></Abs>}
    </div>
  )
}

/* ───── tres fallas con ✗ ───── */
const FALLAS = [['🔕', 'RECORDATORIOS', 'no se envían', 'rec'], ['📅', 'AGENDAS', 'no cuadran', 'age'], ['👻', 'SEGUIMIENTO', 'nadie lo hace', 'seg']]
const Fallas = ({ t, W, a }) => (
  <>
    {FALLAS.map(([e, tit, sub, k], i) => {
      const t0 = W[6][k] - 0.1, q = pr(t, t0, 0.35, outB), x = pr(t, t0 + 0.22, 0.28, outB), st = pr(t, t0 + 0.3, 0.25, io3)
      if (q <= 0) return null
      return (
        <div key={i} style={{ position: 'absolute', left: 90, top: 930 + i * 134, width: 900, height: 114, background: P.blan, border: `5px solid ${P.tinta}`, borderRadius: 22, boxShadow: `9px 10px 0 ${P.tinta}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 700}px) rotate(${(1 - q) * 6}deg)`, zIndex: 12 }}>
          <Emo size={66}>{e}</Emo>
          <div style={{ position: 'relative', flex: 1 }}><Tx f={A} size={50} c={P.tinta} w={900} st={115} style={{ whiteSpace: 'nowrap' }}>{tit}</Tx><Tx f={C} size={30} c={P.roj} w={700}>{sub}</Tx><div style={{ position: 'absolute', left: -6, top: 26, height: 9, width: `${st * 100}%`, background: P.roj, borderRadius: 4 }} /></div>
          <div style={{ width: 66, height: 66, borderRadius: '50%', background: P.roj, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${x}) rotate(${(1 - x) * -90}deg)`, border: `4px solid ${P.tinta}` }}><Tx f={A} size={46} c="#fff" w={900}>✗</Tx></div>
        </div>
      )
    })}
  </>
)

/* ───── barras: lo que pierdes vs una fracción ───── */
const Barras = ({ t, W, a }) => {
  const lt = t - a, base = 1330, hR = 860 * io3(clamp((lt - 0.1) / 0.95)), num = 19200000 * io3(clamp((lt - 0.1) / 0.95))
  const qG = pr(t, W[7].fra - 0.1, 0.5, outB), hG = 80 * qG, qT = pr(t, W[7].fra + 0.15, 0.4, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: P.papel, backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 41px, rgba(28,26,23,.07) 41px 43px)' }}>
      <Tx f={C} size={30} c={P.gris} w={700} style={{ position: 'absolute', left: 0, width: 1080, top: 268, textAlign: 'center', letterSpacing: 6, opacity: pr(lt, 0.05, 0.3) }}>AL AÑO · EN PESOS</Tx>
      <div style={{ position: 'absolute', left: 80, top: base, width: 920, height: 8, background: P.tinta }} />
      <div style={{ position: 'absolute', left: 150, top: base - hR, width: 330, height: hR, background: P.roj, backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.18) 0 14px, transparent 14px 28px)', border: `6px solid ${P.tinta}`, boxShadow: `12px 0 0 ${P.tinta}`, boxSizing: 'border-box' }} />
      <Abs x={110} y={base - hR - 92} o={pr(lt, 0.15, 0.2)} s={1} style={{ width: 420, textAlign: 'center' }}><Tx f={A} size={58} c={P.roj} w={900} st={120} style={{ whiteSpace: 'nowrap' }}>{fmt(num, true)}</Tx></Abs>
      <Tx f={C} size={30} c={P.tinta} w={700} style={{ position: 'absolute', left: 110, width: 410, top: base + 24, textAlign: 'center' }}>LO QUE PIERDES</Tx>
      <div style={{ position: 'absolute', left: 610, top: base - hG, width: 300, height: hG, background: P.ver, border: `6px solid ${P.tinta}`, boxShadow: `12px 0 0 ${P.tinta}`, boxSizing: 'border-box' }} />
      <Tx f={C} size={30} c={P.tinta} w={700} style={{ position: 'absolute', left: 570, width: 380, top: base + 24, textAlign: 'center' }}>TU SISTEMA</Tx>
      {qT > 0 && <Abs x={540} y={base - 430} o={clamp(qT * 3)} s={0.6 + 0.4 * qT} r={-4} origen="0 0"><div style={{ background: P.ama, border: `5px solid ${P.tinta}`, borderRadius: 14, padding: '4px 24px 8px', boxShadow: `8px 9px 0 ${P.tinta}` }}><Tx f={A} size={56} c={P.tinta} w={900} st={115}>una fracción</Tx><Tx f={A} size={56} c={P.tinta} w={900} st={115}>de eso</Tx></div></Abs>}
      {qT > 0 && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}><path d={`M 800 ${base - 230} C 780 ${base - 210}, 760 ${base - 140}, 760 ${base - hG - 14}`} fill="none" stroke={P.tinta} strokeWidth="6" strokeLinecap="round" strokeDasharray="400" strokeDashoffset={400 * (1 - qT)} /></svg>}
    </div>
  )
}

/* ───── boleto de la llamada gratuita + botón ───── */
const Llamada = ({ t, W, S, a }) => {
  const qL = pr(t, W[8].lla - 0.1, 0.45, outB), g = pr(t, W[8].gra - 0.05, 0.3, outB), qB = pr(t, S[9] - 0.05, 0.45, outB)
  const tap = clamp((t - W[9].cli) / 0.3), bote = Math.abs(Math.sin((t - W[9].aba) * 6)) * 12
  const parts = t >= W[8].gra ? Array.from({ length: 26 }, (_, i) => { const p = clamp((t - W[8].gra) / 1.3), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 400) * out3(p); return { x: 780 + Math.cos(ang) * d * 0.9, y: 1040 + Math.sin(ang) * d * 0.6 + p * p * 140, o: 1 - p, c: [P.roj, P.ama, P.azu, P.ver][i % 4], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      {qL > 0 && <div style={{ position: 'absolute', left: 90, top: 930, width: 900, height: 236, background: P.blan, border: `5px solid ${P.tinta}`, borderRadius: 24, boxShadow: `10px 11px 0 ${P.tinta}`, opacity: clamp(qL * 3), transform: `translateY(${(1 - qL) * 300}px) rotate(${(1 - qL) * -5}deg)`, zIndex: 12 }}>
        <div style={{ position: 'absolute', left: 560, top: 0, bottom: 0, borderLeft: `5px dashed ${P.tinta}` }} />
        <div style={{ position: 'absolute', left: 536, top: -22, width: 44, height: 44, borderRadius: '50%', background: P.papel, border: `5px solid ${P.tinta}` }} /><div style={{ position: 'absolute', left: 536, bottom: -22, width: 44, height: 44, borderRadius: '50%', background: P.papel, border: `5px solid ${P.tinta}` }} />
        <div style={{ padding: '18px 30px' }}><Tx f={C} size={26} c={P.gris} w={700} style={{ letterSpacing: 4 }}>NIOVA.IA · SISTEMA REAL</Tx><Tx f={A} size={72} c={P.tinta} w={900} st={118} style={{ marginTop: 6 }}>LLAMADA DE</Tx><Tx f={A} size={72} c={P.azu} w={900} st={118}>DIAGNÓSTICO</Tx></div>
        <div style={{ position: 'absolute', right: 22, top: 22, width: 280, textAlign: 'center' }}><Tx f={C} size={24} c={P.gris} w={700}>ADMITE UNO</Tx><Tx f={A} size={70} c={P.tinta} w={900} st={120}>Nº 001</Tx></div>
      </div>}
      {g > 0 && <Abs x={640} y={1040} o={clamp(g * 4)} s={2.6 - 1.6 * g} r={-10 * g} origen="50% 50%" style={{ zIndex: 20 }}><div style={{ background: P.ver, border: `9px solid ${P.tinta}`, borderRadius: 16, padding: '0 28px', boxShadow: `9px 10px 0 ${P.tinta}` }}><Tx f={A} size={64} c="#fff" w={900} st={120} style={{ letterSpacing: 2 }}>GRATIS</Tx></div></Abs>}
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)`, zIndex: 26 }} />)}
      {qB > 0 && <Abs x={0} y={1230 + bote * 0.3} o={clamp(qB * 3)} s={0.6 + 0.4 * qB} style={{ width: 1080, textAlign: 'center', zIndex: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: P.tinta, borderRadius: 60, padding: '8px 48px', boxShadow: `0 8px 0 ${P.roj}`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx f={A} size={44} c={P.papel} w={900} st={115}>Agendar llamada</Tx><Tx f={A} size={44} c={P.ama} w={900} style={{ transform: `translateY(${bote}px)` }}>↓</Tx></div>
        <Emo size={78} style={{ position: 'absolute', left: 740, top: 34 - 14 * Math.sin(tap * Math.PI) + (1 - qB) * 80 }}>👆</Emo>
      </Abs>}
    </>
  )
}

/* ───── subtítulos: tinta sobre el papel, palabra activa con marcador ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0)
      if (cur.length >= 3 || largo >= 19 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 800, display: 'flex', justifyContent: 'center', zIndex: 90, transform: `translateY(${(1 - q) * 16}px)`, opacity: clamp(q * 3) }}>
      <div style={{ fontFamily: A, fontWeight: 800, fontStretch: '112%', fontSize: 60, lineHeight: 1.1, whiteSpace: 'nowrap', color: P.tinta, letterSpacing: -0.5 }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03); return <span key={i} style={{ display: 'inline-block', margin: '0 7px', padding: '0 10px', background: act ? P.ama : 'transparent', transform: `rotate(${act ? -1.5 : 0}deg) scale(${act ? 1.05 : 1})`, opacity: on ? 1 : 0.35, borderRadius: 6 }}>{p.w}</span> })}
      </div>
    </div>
  )
}

/* ───── transición: banda de tinta rasgada que baja ───── */
const Rasgado = ({ t, a }) => {
  const p = clamp((t - (a - 0.18)) / 0.36)
  if (p <= 0 || p >= 1) return null
  const y = -2000 + p * 4000
  const zig = Array.from({ length: 28 }, (_, i) => `${(27 - i) * 4}% ${i % 2 ? 'calc(100% - 34px)' : '100%'}`).join(', ')
  return <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: 1960, background: P.tinta, clipPath: `polygon(0 0, 100% 0, 100% 100%, ${zig}, 0 100%)`, zIndex: 70, borderBottom: `0` }}><div style={{ position: 'absolute', left: 0, right: 0, bottom: 28, height: 14, background: P.roj, opacity: 0.9 }} /></div>
}
const Corte = ({ t, a, b, children }) => {
  if (t < a - 0.02 || t > b + 0.3) return null
  return <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 50, opacity: clamp((t - a + 0.02) * 20) * (1 - clamp((t - (b - 0.04)) / 0.1)), overflow: 'hidden' }}>{children(t - a)}</div>
}

export const Pauta5 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const cA = W[5].pur - 0.1, cB = S[6] - 0.05, cC = S[7] - 0.05, cD = S[8] - 0.05
  const choques = [W[4].ano, W[5].des, W[6].rec, W[6].age, W[6].seg, W[7].fra, W[8].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 6 * sh}px, ${Math.cos(t * 77) * 6 * sh}px)` }}>
          <Marco t={t} W={W} S={S} />
          <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: 'scale(1.18)', transformOrigin: '540px 880px', zIndex: 10 }}>
            <Recibo t={t} W={W} S={S} fin={cA + 0.2} />
            <Billetes t={t} W={W} fin={cA + 0.2} />
            {t >= cB - 0.05 && t < cC + 0.2 && <Fallas t={t} W={W} a={cB} />}
            {t >= cD - 0.05 && <Llamada t={t} W={W} S={S} a={cD} />}
          </div>
          <Corte t={t} a={cA} b={cB}>{() => <Desorden t={t} W={W} a={cA} />}</Corte>
          <Corte t={t} a={cC} b={cD}>{() => <Barras t={t} W={W} a={cC} />}</Corte>
          <Rasgado t={t} a={cA} /><Rasgado t={t} a={cB} /><Rasgado t={t} a={cC} /><Rasgado t={t} a={cD} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
