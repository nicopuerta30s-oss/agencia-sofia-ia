// Diseño «pauta10» (ENSAYO · estilo REVISTA + CELULAR de las referencias 4 y 5; video «100% control», 9:16 = 1080×1920).
// Papel crema con semitonos rojos, tu cara dentro de un CELULAR (ventana abierta en la capa de gráficos), titulares serif con una palabra roja, etiquetas pegadas con sombra dura, barra de pasos 01/05 y tarjeta de llamada.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta10.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs } from './Tomas.jsx'

const P = { pap: '#efe9dc', tin: '#14110f', rojo: '#e4252a', rojS: '#f6d3cf', gri: '#8d867b', bla: '#fff', ver: '#1f9d63', ama: '#ffd34d' }
const SE = "'Instrument Serif', Georgia, serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const WIN = { x: 300, y: 470, w: 480, h: 768 }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta10'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif-Italic.ttf')})`, { style: 'italic' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif.ttf')})`, { style: 'normal' }),
      new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = IT, size = 40, c = P.tin, w = 700, st, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontStyle: st ? 'italic' : 'normal', fontSize: size, color: c, lineHeight: 1.02, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.14) => clamp((t - t0) / d)
// etiqueta pegada (sombra dura)
const Eti = ({ t, t0, x, y, rot = 0, bg = P.bla, c = P.tin, size = 34, children, w, z = 8 }) => (t < t0 ? null : (
  <div style={{ position: 'absolute', left: x, top: y, opacity: op(t, t0), transform: `scale(${0.6 + 0.4 * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'left center', zIndex: z }}>
    <div style={{ background: bg, border: `4px solid ${P.tin}`, borderRadius: 12, padding: '6px 18px 8px', boxShadow: `7px 8px 0 ${P.tin}`, width: w, boxSizing: 'border-box' }}><Tx size={Math.round(size * 1.25)} c={c} w={800}>{children}</Tx></div>
  </div>
))

/* ───── papel con ventana de celular y decoración ───── */
const Papel = ({ t }) => (
  <>
    <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 46, boxShadow: `0 0 0 2400px ${P.pap}`, zIndex: 2 }} />
    {/* semitonos */}
    <div style={{ position: 'absolute', left: -80, top: -80, width: 560, height: 560, backgroundImage: `radial-gradient(${P.rojo} 5px, transparent 5.5px)`, backgroundSize: '26px 26px', WebkitMaskImage: 'radial-gradient(circle at 0 0, #000 0%, transparent 70%)', maskImage: 'radial-gradient(circle at 0 0, #000 0%, transparent 70%)', opacity: 0.45, zIndex: 3 }} />
    <div style={{ position: 'absolute', left: 560, top: 1380, width: 620, height: 620, backgroundImage: `radial-gradient(${P.tin} 4px, transparent 4.5px)`, backgroundSize: '24px 24px', WebkitMaskImage: 'radial-gradient(circle at 100% 100%, #000 0%, transparent 72%)', maskImage: 'radial-gradient(circle at 100% 100%, #000 0%, transparent 72%)', opacity: 0.35, zIndex: 3 }} />
    {/* marco del celular */}
    <div style={{ position: 'absolute', left: WIN.x - 12, top: WIN.y - 12, width: WIN.w + 24, height: WIN.h + 24, borderRadius: 58, border: `12px solid ${P.tin}`, boxSizing: 'border-box', boxShadow: `14px 16px 0 rgba(20,17,15,.28)`, zIndex: 4 }} />
    <div style={{ position: 'absolute', left: WIN.x + WIN.w / 2 - 55, top: WIN.y + 14, width: 110, height: 28, borderRadius: 14, background: P.tin, zIndex: 5 }} />
    {/* estrella decorativa */}
    <svg width="130" height="130" viewBox="-50 -50 100 100" style={{ position: 'absolute', left: 900, top: 250, zIndex: 3, transform: `rotate(${t * 12}deg)` }}>
      {[...Array(8)].map((_, i) => <line key={i} x1="0" y1="-14" x2="0" y2="-44" stroke={P.rojo} strokeWidth="11" strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
    </svg>
  </>
)

/* ───── titular ───── */
const Titular = ({ t, a, b, peq, grande, c = P.rojo, size = 118 }) => {
  if (t < a || t > b + 0.1) return null
  const i = pr(t, a, 0.4), o = 1 - pr(t, b - 0.2, 0.2)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 262, textAlign: 'center', opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 40}px)`, zIndex: 9 }}>
      <Tx size={44} w={500} c={P.tin}>{peq}</Tx>
      <Tx f={SE} st size={size} c={c} w={400} style={{ marginTop: 2 }}>{grande}</Tx>
    </div>
  )
}

/* ───── escenas ───── */
const S0 = ({ t, W, a }) => {
  const anillo = pr(t, a + 0.2, 1.2, io3)
  const tacha = pr(t, W.cien + 0.25, 0.3)
  return (
    <>
      <Eti t={t} t0={W.jam - 0.1} x={28} y={560} rot={-8} bg={P.rojo} c="#fff" size={62}>JAMÁS</Eti>
      <Eti t={t} t0={W.con - 0.1} x={28} y={720} rot={3} size={34}>controlado</Eti>
      <svg width="250" height="250" viewBox="0 0 250 250" style={{ position: 'absolute', left: 810, top: 520, zIndex: 8, opacity: op(t, a + 0.15) }}>
        <circle cx="125" cy="125" r="98" fill="#fff" stroke={P.tin} strokeWidth="8" />
        <circle cx="125" cy="125" r="98" fill="none" stroke={P.rojo} strokeWidth="22" strokeLinecap="round" pathLength="100" strokeDasharray={`${anillo * 100} 100`} transform="rotate(-90 125 125)" />
        <text x="125" y="146" textAnchor="middle" fontFamily={IT} fontWeight="800" fontSize="62" fill={P.tin}>{Math.round(anillo * 100)}%</text>
        <line x1="40" y1="40" x2={40 + 170 * tacha} y2={40 + 170 * tacha} stroke={P.rojo} strokeWidth="14" strokeLinecap="round" />
      </svg>
      <Eti t={t} t0={W.cien + 0.35} x={780} y={800} rot={6} bg={P.ama} size={32}>ni de cerca</Eti>
    </>
  )
}
const S1 = ({ t, W, a }) => {
  const it = [['📓', 'cuaderno', 40, 560, -6], ['📊', 'Excel', 40, 760, 4], ['💬', 'WhatsApp', 800, 640, 5], ['🗂️', 'carpetas', 800, 860, -4]]
  return (
    <>
      {it.map(([e, n, x, y, r], i) => <Eti key={n} t={t} t0={W.man + i * 0.35} x={x} y={y} rot={r} size={30}><Emo size={30}>{e}</Emo> {n}</Eti>)}
      <Eti t={t} t0={W.ant - 0.1} x={150} y={1090} rot={-5} bg={P.rojo} c="#fff" size={50}>MÉTODO ANTIGUO</Eti>
    </>
  )
}
const S2 = ({ t, W, a }) => (
  <>
    <Eti t={t} t0={W.nom} x={24} y={540} rot={-4} bg={P.tin} c="#fff" size={40}>Nicolás</Eti>
    <Eti t={t} t0={W.sol} x={30} y={660} rot={3} size={30}>soluciones</Eti>
    <Eti t={t} t0={W.aut} x={36} y={760} rot={-3} bg={P.ama} size={30}>automatizadas</Eti>
    <Eti t={t} t0={W.ser} x={790} y={600} rot={5} size={32}>🏢 empresas</Eti>
    <Eti t={t} t0={W.ser + 0.3} x={800} y={720} rot={-3} bg={P.rojo} c="#fff" size={32}>de servicios</Eti>
  </>
)
const S3 = ({ t, W, a }) => {
  const x = pr(t, W.aut - 0.1, 0.5, outB)
  return (
    <>
      <Eti t={t} t0={W.mig - 0.5} x={24} y={560} rot={-5} bg={P.rojS} size={36}>✕ manual</Eti>
      {t >= W.mig - 0.1 && <Abs x={44} y={680} o={op(t, W.mig - 0.1)} s={1}><svg width="230" height="70" viewBox="0 0 230 70"><path d="M5 35 H190 M160 8 L200 35 L160 62" fill="none" stroke={P.rojo} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="260" strokeDashoffset={260 * (1 - pr(t, W.mig - 0.1, 0.5))} /></svg></Abs>}
      {t >= W.aut - 0.1 && <Eti t={t} t0={W.aut - 0.1} x={780} y={760} rot={4} bg={P.ver} c="#fff" size={34}>✓ automático</Eti>}
      <Eti t={t} t0={W.sis} x={790} y={580} rot={-4} size={32}>sistema</Eti>
    </>
  )
}
const S4 = ({ t, W, a }) => {
  const tap = clamp((t - (W.cli - 0.1)) / 0.45)
  return (
    <>
      <Eti t={t} t0={W.lla - 0.1} x={24} y={540} rot={-5} size={34}>📞 llamada de diagnóstico</Eti>
      {t >= W.gra - 0.05 && <Abs x={760} y={560} o={op(t, W.gra - 0.05, 0.1)} s={2 - pp(t, W.gra - 0.05, 0.4)} r={7} origen="0 0" style={{ zIndex: 12 }}><div style={{ background: P.ver, border: `6px solid ${P.tin}`, borderRadius: 14, padding: '2px 26px 6px', boxShadow: `9px 10px 0 ${P.tin}` }}><Tx size={52} c="#fff" w={900}>GRATUITA</Tx></div></Abs>}
      {t >= W.cli - 0.25 && (
        <Abs x={100} y={1395} o={op(t, W.cli - 0.25, 0.15)} s={0.8 + 0.2 * pp(t, W.cli - 0.25)} style={{ zIndex: 14 }}>
          <div style={{ width: 880, background: '#fff', border: `5px solid ${P.tin}`, borderRadius: 22, boxShadow: `10px 11px 0 ${P.tin}`, padding: '16px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `scale(${1 - 0.04 * Math.sin(tap * Math.PI)})` }}>
            <div><Tx f={MO} size={24} c={P.gri} w={500}>AGENDA TU</Tx><Tx size={44} w={900}>Llamada de diagnóstico</Tx></div>
            <div style={{ background: P.rojo, border: `4px solid ${P.tin}`, borderRadius: 14, padding: '10px 24px' }}><Tx size={38} c="#fff" w={900}>AGENDAR ↓</Tx></div>
          </div>
          <Emo size={84} style={{ position: 'absolute', right: 40, top: 40 - 16 * Math.sin(tap * Math.PI) }}>👆</Emo>
        </Abs>
      )}
    </>
  )
}

/* ───── barra de pasos + subtítulo editorial ───── */
const Pasos = ({ t, S, n }) => {
  const i = S.reduce((k, s, j) => (t >= s - 0.05 ? j : k), 0)
  if (i === n - 1 && t >= S[n - 1] + 0.1) return null
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1396, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 20 }}>
      <Tx f={MO} size={26} c={P.rojo} w={500}>{String(i + 1).padStart(2, '0')} <span style={{ color: P.gri }}>/ {String(n).padStart(2, '0')}</span></Tx>
      <div style={{ display: 'flex', gap: 10 }}>{[...Array(n)].map((_, j) => <div key={j} style={{ width: 120, height: 12, borderRadius: 6, background: j <= i ? P.rojo : '#d8d0bf', border: `2px solid ${P.tin}` }} />)}</div>
    </div>
  )
}
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 4 || largo >= 24 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.14))
  const chars = z.p.reduce((n, p) => n + p.w.length + 1, 0)
  const fs = Math.min(56, Math.floor(940 / (chars * 0.5)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1290, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        const w = p.w.replace(/[¿¡]/g, '').replace(/[,.?!:]+$/, '')
        return act
          ? <span key={i} style={{ fontFamily: SE, fontStyle: 'italic', fontSize: fs * 1.45, color: P.rojo, lineHeight: 1 }}>{w}</span>
          : <span key={i} style={{ fontFamily: IT, fontWeight: 700, fontSize: fs, color: on ? P.tin : 'rgba(20,17,15,.25)', lineHeight: 1 }}>{w}</span>
      })}
    </div>
  )
}

export const Pauta10 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = S.map((s) => s - 0.05), fin = (i) => (i < 4 ? S[i + 1] - 0.05 : En[4] + 1)
  const es = [S0, S1, S2, S3, S4]
  const tit = [['Jamás vas a poder tener controlado', 'tu negocio al 100%'], ['Manejas tu negocio', 'a la antigua'], ['Mi nombre es', 'Nicolás'], ['Llegó la hora de', 'migrar'], ['Agenda tu llamada', 'gratuita']]
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : P.pap, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920 }}>
          <Papel t={t} />
          {es.map((Sc, i) => {
            if (t < ini[i] - 0.05 || t > fin(i) + 0.05) return null
            const o = 1 - pr(t, fin(i) - 0.2, 0.2)
            return <div key={i} style={{ position: 'absolute', inset: 0, opacity: o, zIndex: 8 }}><Sc t={t} W={W[i]} a={ini[i]} /></div>
          })}
          {tit.map(([p, g], i) => <Titular key={i} t={t} a={ini[i]} b={fin(i)} peq={p} grande={g} size={i === 0 ? 100 : 130} />)}
          <Pasos t={t} S={S} n={5} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
