// Diseño «pauta13» (NIOVA · «RETO $1M» · VERSIÓN B: REVISTA + PANEL · 9:16 = 1080×1920). Mismo video y mismos tiempos que pauta12, otro mundo:
// papel crema con semitonos rojos; arriba un PANEL grande con borde y sombra dura donde caen los números, el clip de la campaña y de la landing; abajo tu cara en una ventana (hueco en la capa); titulares serif.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender, OffthreadVideo, Sequence, Img } from 'remotion'
import { hitos } from '../tiempos-pauta12.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const P = { pap: '#efe9dc', tin: '#14110f', rojo: '#e4252a', rojS: '#f6d3cf', gri: '#8d867b', bla: '#fff', ver: '#1f9d63', ama: '#ffd34d' }
const SE = "'Instrument Serif', Georgia, serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const PAN = { x: 60, y: 262, w: 960, h: 700 }
const WIN = { x: 160, y: 1092, w: 760, h: 480 }
const lerp = (a, b, p) => a + (b - a) * p
const peso = (n) => '$' + Math.round(n).toLocaleString('es-CO').replace(/,/g, '.')

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta13'))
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
const Tx = ({ f = IT, size = 40, c = P.tin, w = 800, st, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontStyle: st ? 'italic' : 'normal', fontSize: size, color: c, lineHeight: 1.02, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.12) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${0.55 + 0.45 * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)
const Eti = ({ bg = '#fff', c = P.tin, size = 40, children, style }) => <div style={{ background: bg, color: c, border: `4px solid ${P.tin}`, borderRadius: 12, padding: '6px 20px 9px', boxShadow: `7px 8px 0 ${P.tin}`, fontFamily: IT, fontWeight: 800, fontSize: size, lineHeight: 1.05, ...style }}>{children}</div>

/* ───── papel + ventana de la cara ───── */
const Papel = ({ t }) => (
  <>
    <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 34, boxShadow: `0 0 0 2400px ${P.pap}`, zIndex: 2 }} />
    <div style={{ position: 'absolute', left: -80, top: -80, width: 560, height: 560, backgroundImage: `radial-gradient(${P.rojo} 5px, transparent 5.5px)`, backgroundSize: '26px 26px', WebkitMaskImage: 'radial-gradient(circle at 0 0, #000 0%, transparent 70%)', maskImage: 'radial-gradient(circle at 0 0, #000 0%, transparent 70%)', opacity: 0.45, zIndex: 3 }} />
    <div style={{ position: 'absolute', left: 540, top: 1400, width: 640, height: 640, backgroundImage: `radial-gradient(${P.tin} 4px, transparent 4.5px)`, backgroundSize: '24px 24px', WebkitMaskImage: 'radial-gradient(circle at 100% 100%, #000 0%, transparent 72%)', maskImage: 'radial-gradient(circle at 100% 100%, #000 0%, transparent 72%)', opacity: 0.32, zIndex: 3 }} />
    <div style={{ position: 'absolute', left: WIN.x - 10, top: WIN.y - 10, width: WIN.w + 20, height: WIN.h + 20, borderRadius: 44, border: `10px solid ${P.tin}`, boxSizing: 'border-box', boxShadow: '12px 14px 0 rgba(20,17,15,.28)', zIndex: 4 }} />
    <div style={{ position: 'absolute', left: 0, width: 1080, top: WIN.y + WIN.h + 30, textAlign: 'center', zIndex: 5 }}><Tx f={MO} size={26} c={P.tin} w={500} style={{ letterSpacing: 3 }}>NICOLÁS · NIOVA.IA</Tx></div>
    <svg width="110" height="110" viewBox="-50 -50 100 100" style={{ position: 'absolute', left: 930, top: 150, zIndex: 3, transform: `rotate(${t * 12}deg)` }}>{[...Array(8)].map((_, i) => <line key={i} x1="0" y1="-14" x2="0" y2="-44" stroke={P.rojo} strokeWidth="11" strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</svg>
  </>
)
const Panel = ({ children }) => (
  <div style={{ position: 'absolute', left: PAN.x, top: PAN.y, width: PAN.w, height: PAN.h, borderRadius: 30, background: '#fff', border: `6px solid ${P.tin}`, boxShadow: `14px 16px 0 ${P.tin}`, overflow: 'hidden', zIndex: 6, boxSizing: 'border-box' }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: 56, background: P.tin, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', zIndex: 3 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><div style={{ width: 14, height: 14, borderRadius: 7, background: P.rojo }} /><Tx f={MO} size={24} c="#fff" w={500}>RETO $1M</Tx></div>
      <Tx f={MO} size={24} c={P.ama} w={500}>DÍA 1</Tx>
    </div>
    {children}
  </div>
)
const Esc = ({ t, a, b, children, centra = true }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.3), o = 1 - pr(t, b - 0.18, 0.18)
  return <div style={{ position: 'absolute', inset: 0, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 40 + (centra ? 64 : 0)}px) scale(${centra ? 1.0 : 1})`, transformOrigin: '50% 0' }}>{children}</div>
}

/* ───── escenas del panel (coordenadas locales 960×700; zona útil y 70–690) ───── */
const S0 = ({ t, W }) => {
  const v1 = Math.round(1000000 * out3(clamp((t - 0.1) / 0.9)))
  const v2 = Math.round(10000000 * out3(clamp((t - (W.die - 0.15)) / 1.0)))
  return (
    <>
      <Tx f={MO} size={26} c={P.gri} w={500} style={{ position: 'absolute', left: 0, width: 948, top: 92, textAlign: 'center' }}>MI PAUTA</Tx>
      <Tx f={SE} st size={150} c={P.tin} w={400} style={{ position: 'absolute', left: 0, width: 948, top: 120, textAlign: 'center' }}>{peso(v1)}</Tx>
      <Pop t={t} t0={W.die - 0.8} x={340} y={290} w={270} h={80} rot={-4}><Eti bg={P.rojo} c="#fff" size={44} style={{ textAlign: 'center' }}>× 10 ↓</Eti></Pop>
      {t >= W.die - 0.15 && <Tx f={SE} st size={176} c={P.rojo} w={400} style={{ position: 'absolute', left: 0, width: 948, top: 400, textAlign: 'center', transform: `scale(${0.85 + 0.15 * pp(t, W.die - 0.15, 0.5)})` }}>{peso(v2)}</Tx>}
    </>
  )
}
const S1 = ({ t, W, a }) => {
  const f = pr(t, a + 0.2, Math.max(0.8, W.niv - a - 0.1), io3), ok = t >= W.niv
  return (
    <>
      <Tx f={MO} size={28} c={P.tin} w={500} style={{ position: 'absolute', left: 40, top: 110 }}>TU AGENCIA DE IA</Tx>
      <div style={{ position: 'absolute', left: 40, top: 160, width: 868, height: 60, borderRadius: 30, background: '#e4dccb', border: `5px solid ${P.tin}`, overflow: 'hidden', boxSizing: 'border-box' }}><div style={{ width: `${(ok ? 1 : f) * 100}%`, height: '100%', background: ok ? P.ver : P.rojo }} /></div>
      <Tx f={SE} st size={86} c={P.tin} w={400} style={{ position: 'absolute', left: 40, top: 250 }}>nivel 1</Tx>
      <Tx f={SE} st size={ok ? 116 : 86} c={ok ? P.ver : P.gri} w={400} style={{ position: 'absolute', right: 40, top: ok ? 230 : 250 }}>nivel 2 ⚡</Tx>
      <Pop t={t} t0={W.pau - 0.05} x={150} y={440} w={650} h={110} rot={-3}><Eti bg={P.rojo} c="#fff" size={52} style={{ textAlign: 'center' }}>📣 PAUTA PUBLICITARIA</Eti></Pop>
    </>
  )
}
const S2 = ({ t, W, a }) => {
  const fila = (t0, txt, y, c) => (
    <Pop t={t} t0={t0 - 0.1} x={40} y={y} w={868} h={130}>
      <div style={{ width: 868, height: 130, borderRadius: 22, background: '#fff', border: `5px solid ${P.tin}`, boxShadow: `8px 9px 0 ${P.tin}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxSizing: 'border-box' }}>
        <div style={{ width: 72, height: 72, borderRadius: 36, background: c, border: `4px solid ${P.tin}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={46} c="#fff">✓</Tx></div>
        <Tx f={SE} st size={txt.length > 22 ? 52 : 62} w={400}>{txt}</Tx>
      </div>
    </Pop>
  )
  return (
    <>
      {fila(W.aut, 'automatizaciones listas', 110, P.ver)}
      {fila(W.nic, 'nicho: negocios de servicios', 270, P.rojo)}
      <div style={{ position: 'absolute', left: 0, width: 948, top: 440, display: 'flex', justifyContent: 'center', gap: 26 }}>{['🏫', '🔧', '🩺', '🛒', '✂️'].map((e, i) => <Pop key={i} t={t} t0={W.ser - 0.1 + i * 0.08} x={0} y={0} w={90} h={80} style={{ position: 'relative' }}><Emo size={68}>{e}</Emo></Pop>)}</div>
    </>
  )
}
const S3 = ({ t, W, a }) => {
  const v = Math.round(2000000 * out3(clamp((t - (W.dos - 0.1)) / 0.8)))
  return (
    <>
      <Tx f={MO} size={28} c={P.tin} w={500} style={{ position: 'absolute', left: 0, width: 948, top: 100, textAlign: 'center' }}>SOLUCIÓN PERSONALIZADA</Tx>
      <Tx f={SE} st size={170} c={P.tin} w={400} style={{ position: 'absolute', left: 0, width: 948, top: 150, textAlign: 'center', opacity: op(t, W.dos - 0.2), transform: `scale(${0.85 + 0.15 * pp(t, W.dos - 0.2, 0.5)})` }}>{peso(v)}</Tx>
      <Pop t={t} t0={W.men - 0.1} x={130} y={400} w={690} h={100} rot={-2}><Eti bg={P.ama} size={52} style={{ textAlign: 'center' }}><span style={{ display: 'inline-block', transform: `rotate(${(t - W.men) * 260}deg)` }}>↻</span> + MENSUALIDAD</Eti></Pop>
    </>
  )
}
const Campana = ({ t, W, a }) => {
  const nombres = ['3 preguntas', '3 casos', 'costo del desorden', 'whatsapp', 'método antiguo']
  return (
    <>
      <div style={{ position: 'absolute', left: 44, top: 72, width: 860, height: 484, borderRadius: 18, overflow: 'hidden', border: `5px solid ${P.tin}`, boxSizing: 'border-box', background: '#000' }}>
        <Sequence from={Math.round(a * 30)} durationInFrames={108}><OffthreadVideo src={staticFile('reto/campa.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Sequence>
        <Sequence from={Math.round((a + 3.6) * 30)} durationInFrames={130}><OffthreadVideo src={staticFile('reto/campb.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Sequence>
      </div>
      <div style={{ position: 'absolute', left: 38, top: 572, display: 'flex', gap: 14 }}>
        {nombres.map((n, i) => { const t0 = W.cin + 0.15 + i * 0.4; return t >= t0 ? (
          <div key={n} style={{ width: 160, opacity: op(t, t0), transform: `scale(${0.6 + 0.4 * pp(t, t0)}) rotate(${[-3, 2, -2, 3, -1][i]}deg)` }}>
            <div style={{ width: 160, height: 100, borderRadius: 10, overflow: 'hidden', border: `4px solid ${P.tin}`, boxShadow: `5px 6px 0 ${P.tin}` }}><Img src={staticFile(`reto/a${i + 1}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%' }} /></div>
            <Tx f={MO} size={17} c={P.tin} w={500} style={{ textAlign: 'center', marginTop: 4 }}>0{i + 1} {n}</Tx>
          </div>) : <div key={n} style={{ width: 160 }} /> })}
      </div>
    </>
  )
}
const Landing = ({ t, W, a, dur }) => {
  const rate = clamp(12.5 / Math.max(2, dur), 1, 4)
  const pasos = [['1', 'da clic', W.pag], ['2', 'responde 5 preguntas', W.pre], ['3', 'agenda 30 min', W.lla]]
  return (
    <>
      <div style={{ position: 'absolute', left: 44, top: 72, width: 860, height: 484, borderRadius: 18, overflow: 'hidden', border: `5px solid ${P.tin}`, boxSizing: 'border-box', background: '#000' }}>
        <Sequence from={Math.round(a * 30)} durationInFrames={Math.round(dur * 30) + 6}><OffthreadVideo src={staticFile('reto/landing.mp4')} muted playbackRate={rate} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Sequence>
      </div>
      <div style={{ position: 'absolute', left: 44, top: 574, display: 'flex', gap: 14 }}>
        {pasos.map(([n, tx, t0], i) => t >= t0 - 0.2 ? (
          <div key={n} style={{ width: 276, height: 100, borderRadius: 16, background: i === 2 && t >= W.lla ? P.rojo : '#fff', border: `5px solid ${P.tin}`, boxShadow: `6px 7px 0 ${P.tin}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box', opacity: op(t, t0 - 0.2), transform: `scale(${0.7 + 0.3 * pp(t, t0 - 0.2, 0.4)})` }}>
            <Tx f={SE} st size={64} c={i === 2 && t >= W.lla ? '#fff' : P.rojo} w={400}>{n}</Tx><Tx size={26} c={i === 2 && t >= W.lla ? '#fff' : P.tin} w={800}>{tx}</Tx>
          </div>) : <div key={n} style={{ width: 276 }} />)}
      </div>
    </>
  )
}
const S6 = ({ t, W, a }) => {
  const n = Math.min(5, Math.max(0, Math.floor((t - (W.cer + 0.05)) / 0.22) + 1))
  return (
    <>
      <Tx f={MO} size={26} c={P.gri} w={500} style={{ position: 'absolute', left: 0, width: 948, top: 96, textAlign: 'center' }}>LA META</Tx>
      <div style={{ position: 'absolute', left: 40, top: 150, width: 868, display: 'flex', gap: 14 }}>
        {[0, 1, 2, 3, 4].map((i) => { const on = i < n; return (
          <div key={i} style={{ flex: 1, height: 240, borderRadius: 18, background: on ? P.ver : 'transparent', border: `5px ${on ? 'solid' : 'dashed'} ${P.tin}`, boxShadow: on ? `6px 7px 0 ${P.tin}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `scale(${on ? 1 + 0.14 * Math.exp(-(t - W.cer - 0.05 - i * 0.22) * 9) : 1})` }}>
            <Emo size={62} style={{ opacity: on ? 1 : 0.25 }}>👤</Emo><Tx f={SE} st size={50} c={on ? '#fff' : P.gri} w={400}>{on ? '$2M' : '?'}</Tx>
          </div>) })}
      </div>
      <Pop t={t} t0={W.cli - 0.1} x={100} y={440} w={750} h={150}><Tx f={SE} st size={118} c={P.rojo} w={400} style={{ textAlign: 'center' }}>5 clientes</Tx></Pop>
    </>
  )
}
const S7 = ({ t, W, a }) => {
  const v = Math.round(10000000 * out3(clamp((t - (W.die - 0.15)) / 0.9)))
  return (
    <>
      <Tx f={MO} size={28} c={P.tin} w={500} style={{ position: 'absolute', left: 0, width: 948, top: 100, textAlign: 'center', opacity: op(t, W.fac - 0.1) }}>FACTURACIÓN</Tx>
      <Tx f={SE} st size={180} c={P.rojo} w={400} style={{ position: 'absolute', left: 0, width: 948, top: 160, textAlign: 'center', opacity: op(t, W.die - 0.2), transform: `scale(${0.85 + 0.15 * pp(t, W.die - 0.2, 0.5)})` }}>{peso(v)}</Tx>
      <Pop t={t} t0={W.men - 0.1} x={70} y={420} w={810} h={90} rot={-2}><Eti bg={P.ama} size={42} style={{ textAlign: 'center' }}>SIN CONTAR MENSUALIDADES ↻</Eti></Pop>
    </>
  )
}
const S8 = ({ t, W, a }) => {
  const v = Math.round(9000000 * out3(clamp((t - (W.nue - 0.1)) / 0.9)))
  return (
    <>
      <Pop t={t} t0={W.des - 0.05} x={130} y={100} w={690} h={90} rot={-2}><Eti bg={P.rojo} c="#fff" size={44} style={{ textAlign: 'center' }}>− $1.000.000 DE PAUTA</Eti></Pop>
      <Tx f={SE} st size={190} c={P.ver} w={400} style={{ position: 'absolute', left: 0, width: 948, top: 215, textAlign: 'center', opacity: op(t, W.nue - 0.2), transform: `scale(${0.85 + 0.15 * pp(t, W.nue - 0.2, 0.5)})` }}>{peso(v)}</Tx>
      <Pop t={t} t0={W.rei - 0.1} x={70} y={460} w={810} h={90} rot={1.5}><Eti bg={P.tin} c="#fff" size={42} style={{ textAlign: 'center' }}><span style={{ display: 'inline-block', transform: `rotate(${(t - W.rei) * 220}deg)` }}>🔁</span> PARA REINVERTIR EN ADS</Eti></Pop>
    </>
  )
}
const S9 = ({ t, W, a }) => (
  <>
    <div style={{ position: 'absolute', left: 40, top: 96, width: 868, display: 'flex', gap: 16 }}>
      {[['CLIENTES', '0 / 5', W.cli], ['LLAMADAS', '0', W.lla], ['FACTURADO', '$0', W.cli]].map(([n, v, t0]) => (
        <div key={n} style={{ flex: 1, borderRadius: 18, background: '#f4efe6', border: `4px solid ${t >= t0 - 0.05 ? P.rojo : P.tin}`, padding: '16px 10px', textAlign: 'center', transform: `scale(${t >= t0 - 0.05 ? 1 + 0.08 * Math.exp(-(t - t0) * 8) : 1})` }}>
          <Tx f={MO} size={22} c={P.gri} w={500}>{n}</Tx><Tx f={SE} st size={86} c={P.tin} w={400}>{v}</Tx>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 40, top: 300, width: 868, height: 24, borderRadius: 12, background: '#e4dccb', border: `4px solid ${P.tin}`, boxSizing: 'border-box' }}><div style={{ width: '4%', height: '100%', background: P.rojo }} /></div>
    <Pop t={t} t0={W.lla + 0.5} x={90} y={400} w={770} h={110} rot={-2}><Eti bg={P.rojo} c="#fff" size={44} style={{ textAlign: 'center' }}>SIGUE EL RETO → @nicopuerta_30</Eti></Pop>
  </>
)

/* ───── subtítulo editorial ───── */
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
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.12))
  const chars = z.p.reduce((n, p) => n + p.w.length + 1, 0)
  const fs = Math.min(62, Math.floor(940 / (chars * 0.5)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1000, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 16}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        const w = p.w.replace(/[¿¡]/g, '').replace(/[,.?!:]+$/, '')
        return act
          ? <span key={i} style={{ fontFamily: SE, fontStyle: 'italic', fontSize: fs * 1.45, color: P.rojo, lineHeight: 1 }}>{w}</span>
          : <span key={i} style={{ fontFamily: IT, fontWeight: 800, fontSize: fs, color: on ? P.tin : 'rgba(20,17,15,.25)', lineHeight: 1 }}>{w}</span>
      })}
    </div>
  )
}

export const Pauta13 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => S[i] - 0.05
  const fin = (i) => (i < 9 ? S[i + 1] - 0.05 : En[9] + 0.5)
  const choques = [W[0].die, W[1].niv, W[2].nic, W[3].dos, W[6].cli, W[7].die, W[8].nue]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : P.pap, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <Papel t={t} />
          <Panel>
            <Esc t={t} a={ini(0)} b={fin(0)}><S0 t={t} W={W[0]} /></Esc>
            <Esc t={t} a={ini(1)} b={fin(1)}><S1 t={t} W={W[1]} a={ini(1)} /></Esc>
            <Esc t={t} a={ini(2)} b={fin(2)}><S2 t={t} W={W[2]} a={ini(2)} /></Esc>
            <Esc t={t} a={ini(3)} b={fin(3)}><S3 t={t} W={W[3]} a={ini(3)} /></Esc>
            <Esc t={t} a={ini(4)} b={fin(4)} centra={false}><Campana t={t} W={W[4]} a={ini(4)} /></Esc>
            <Esc t={t} a={ini(5)} b={fin(5)} centra={false}><Landing t={t} W={W[5]} a={ini(5)} dur={fin(5) - ini(5)} /></Esc>
            <Esc t={t} a={ini(6)} b={fin(6)}><S6 t={t} W={W[6]} a={ini(6)} /></Esc>
            <Esc t={t} a={ini(7)} b={fin(7)}><S7 t={t} W={W[7]} a={ini(7)} /></Esc>
            <Esc t={t} a={ini(8)} b={fin(8)}><S8 t={t} W={W[8]} a={ini(8)} /></Esc>
            <Esc t={t} a={ini(9)} b={fin(9)}><S9 t={t} W={W[9]} a={ini(9)} /></Esc>
          </Panel>
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
