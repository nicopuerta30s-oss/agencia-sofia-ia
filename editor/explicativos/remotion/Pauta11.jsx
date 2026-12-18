// Diseño «pauta11» (ENSAYO · estilo ANTES/DESPUÉS de la referencia 2; video «costo del desorden», 9:16 = 1080×1920).
// Fondo azul líquido; arriba un PANEL grande oscuro con brillo neón donde se explica la cuenta (20 citas × $80.000 × 12 meses); abajo tu cara pequeña en una ventana (hueco en la capa de gráficos).
// Los números son los de tu guion («digamos que veinte», «ochenta mil»); el resto de los datos son ilustrativos.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta11.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const C = { az: '#2a62ff', azS: '#8fb4ff', pan: '#070b2a', cy: '#5ee7ff', ro: '#ff4d6d', ve: '#3dffa8', am: '#ffd34d', bla: '#fff', gri: '#8ea0d8' }
const UN = "'Unbounded', 'Helvetica Neue', sans-serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const PAN = { x: 60, y: 262, w: 960, h: 730 }
const WIN = { x: 220, y: 1118, w: 640, h: 404 }
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta11'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Unbounded', `url(${staticFile('Unbounded.ttf')})`, { weight: '200 900' }),
      new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = IT, size = 40, c = '#fff', w = 800, glow, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, textShadow: glow ? `0 0 ${size * 0.25}px ${glow}, 0 0 ${size * 0.6}px ${glow}` : 'none', ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.14) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${0.6 + 0.4 * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)
const peso = (n) => '$' + Math.round(n).toLocaleString('es-CO').replace(/,/g, '.')

/* ───── fondo azul líquido con la ventana de la cara ───── */
const Fondo = ({ t }) => (
  <>
    <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 34, boxShadow: `0 0 0 2400px ${C.az}`, zIndex: 2 }} />
    {/* manchas líquidas (lejos de la ventana) */}
    <div style={{ position: 'absolute', left: -240 + Math.sin(t * 0.5) * 80, top: -160, width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(143,180,255,.85), transparent 66%)', zIndex: 3 }} />
    <div style={{ position: 'absolute', left: 540 + Math.cos(t * 0.45) * 90, top: 80, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(94,231,255,.55), transparent 66%)', zIndex: 3 }} />
    <div style={{ position: 'absolute', left: 80 + Math.sin(t * 0.4) * 100, top: 1520, width: 900, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,30,120,.7), transparent 66%)', zIndex: 3 }} />
    <div style={{ position: 'absolute', left: WIN.x - 8, top: WIN.y - 8, width: WIN.w + 16, height: WIN.h + 16, borderRadius: 42, border: '6px solid rgba(255,255,255,.9)', boxShadow: '0 0 40px rgba(255,255,255,.55), 0 18px 40px rgba(5,20,100,.45)', boxSizing: 'border-box', zIndex: 4 }} />
    <div style={{ position: 'absolute', left: 0, width: 1080, top: WIN.y + WIN.h + 28, textAlign: 'center', zIndex: 5 }}><Tx size={34} c="#fff" w={800} style={{ letterSpacing: 4, opacity: 0.9 }}>NICOLÁS · NIOVA.IA</Tx></div>
  </>
)

/* ───── panel ───── */
const Panel = ({ t, children, hot }) => (
  <div style={{ position: 'absolute', left: PAN.x, top: PAN.y, width: PAN.w, height: PAN.h, borderRadius: 46, background: 'linear-gradient(160deg, #0b1245 0%, #050820 100%)', border: `4px solid ${hot ? 'rgba(255,77,109,.8)' : 'rgba(94,231,255,.65)'}`, boxShadow: `0 0 ${50 + 15 * Math.sin(t * 3)}px ${hot ? 'rgba(255,77,109,.55)' : 'rgba(94,231,255,.5)'}, 0 24px 50px rgba(3,10,80,.55)`, overflow: 'hidden', zIndex: 6 }}>
    <div style={{ position: 'absolute', left: 30, top: 24, background: hot ? C.ro : C.cy, borderRadius: 24, padding: '8px 26px', zIndex: 3 }}><Tx f={UN} size={26} c="#050820" w={800}>LA CUENTA</Tx></div>
    {children}
  </div>
)
const Esc = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.35), o = 1 - pr(t, b - 0.2, 0.2)
  return <div style={{ position: 'absolute', inset: 0, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 50}px) scale(${0.97 + 0.03 * i})` }}>{children}</div>
}

/* ───── escenas del panel (coordenadas dentro del panel 960×730) ───── */
const S0 = ({ t, W, a }) => {
  const teclas = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−']
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={160} y={110} w={640} h={140}><div style={{ width: 640, height: 140, borderRadius: 28, background: '#0d1750', border: `3px solid ${C.cy}`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 34px', boxSizing: 'border-box' }}><Tx f={UN} size={78} c={C.cy} glow={C.cy}>{t < W.cue + 0.9 ? '0' : '…'}</Tx></div></Pop>
      {teclas.map((k, i) => { const on = t >= W.cue + 0.05 + i * 0.1 && t < W.cue + 0.05 + i * 0.1 + 0.2; return <Pop key={i} t={t} t0={a + 0.2 + i * 0.03} x={160 + (i % 4) * 166} y={290 + Math.floor(i / 4) * 130} w={146} h={112}><div style={{ width: 146, height: 112, borderRadius: 24, background: on ? C.cy : '#142066', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 30px ${C.cy}` : 'none' }}><Tx f={UN} size={44} c={on ? '#050820' : C.azS}>{k}</Tx></div></Pop> })}
    </>
  )
}
const S1 = ({ t, W, a }) => {
  const n = Math.round(clamp((t - W.cit) / Math.max(0.5, W.vei - W.cit + 0.2)) * 20)
  return (
    <>
      <Tx f={UN} size={30} c={C.gri} w={600} style={{ position: 'absolute', left: 0, width: 960, top: 100, textAlign: 'center' }}>CITAS QUE SE CAEN AL MES</Tx>
      <Tx f={UN} size={190} c={C.ro} glow={C.ro} style={{ position: 'absolute', left: 0, width: 960, top: 150, textAlign: 'center', transform: `scale(${1 + 0.06 * Math.exp(-(t - W.vei) * 8) * (t > W.vei ? 1 : 0)})` }}>{n}</Tx>
      <div style={{ position: 'absolute', left: 120, top: 400, width: 720, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 12 }}>
        {[...Array(20)].map((_, i) => <div key={i} style={{ height: 62, borderRadius: 12, background: i < n ? 'rgba(255,77,109,.9)' : '#142066', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${i === n - 1 ? 1.2 : 1})`, opacity: op(t, a + 0.1 + i * 0.01) }}><Tx size={32} c="#fff">{i < n ? '✕' : ''}</Tx></div>)}
      </div>
      <Emo size={80} style={{ position: 'absolute', left: 440, top: 560 }}>📅</Emo>
    </>
  )
}
const S2 = ({ t, W, a }) => {
  const v = Math.round(80000 * pr(t, W.och - 0.1, 0.7, out3))
  return (
    <>
      <Tx f={UN} size={30} c={C.gri} w={600} style={{ position: 'absolute', left: 0, width: 960, top: 110, textAlign: 'center' }}>LO QUE COBRAS POR CITA</Tx>
      <Pop t={t} t0={a + 0.15} x={330} y={190} w={300} h={140}><Tx size={120} style={{ textAlign: 'center' }}>🏷️</Tx></Pop>
      <Tx f={UN} size={118} c={C.cy} glow={C.cy} style={{ position: 'absolute', left: 0, width: 960, top: 360, textAlign: 'center', letterSpacing: -4 }}>{t >= W.och - 0.1 ? peso(v) : '$ ?'}</Tx>
      {t >= W.pes - 0.1 && <Pop t={t} t0={W.pes - 0.1} x={290} y={560} w={380} h={80}><div style={{ background: C.cy, borderRadius: 40, padding: '10px 30px', textAlign: 'center' }}><Tx f={UN} size={34} c="#050820">POR CITA</Tx></div></Pop>}
    </>
  )
}
const S3 = ({ t, W, a }) => {
  const total = Math.round(1600000 * pr(t, W.mil - 0.15, 0.9, out3))
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={60} y={130} w={840} h={110}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}><Tx f={UN} size={76} c={C.ro} glow={C.ro}>20</Tx><Tx f={UN} size={56} c={C.gri}>×</Tx><Tx f={UN} size={76} c={C.cy} glow={C.cy}>$80.000</Tx></div>
      </Pop>
      <Tx f={UN} size={70} c={C.gri} style={{ position: 'absolute', left: 0, width: 960, top: 270, textAlign: 'center', opacity: op(t, W.mil - 0.4, 0.2) }}>=</Tx>
      <Tx f={UN} size={104} c={C.am} glow={C.am} style={{ position: 'absolute', left: 0, width: 960, top: 360, textAlign: 'center', letterSpacing: -4, opacity: op(t, W.mil - 0.2, 0.2) }}>{peso(total)}</Tx>
      {t >= W.mes - 0.15 && <Pop t={t} t0={W.mes - 0.15} x={300} y={540} w={360} h={90}><div style={{ background: C.am, borderRadius: 45, padding: '12px 30px', textAlign: 'center' }}><Tx f={UN} size={38} c="#050820">AL MES</Tx></div></Pop>}
    </>
  )
}
const S4 = ({ t, W, a }) => {
  const total = Math.round(19200000 * pr(t, W.die - 0.15, 1.0, out3))
  const meses = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
  const n = Math.round(clamp((t - W.doc) / Math.max(0.5, W.die - W.doc - 0.2)) * 12)
  return (
    <>
      <Pop t={t} t0={W.doc - 0.1} x={330} y={100} w={300} h={110}><Tx f={UN} size={86} c={C.cy} glow={C.cy} style={{ textAlign: 'center' }}>× 12</Tx></Pop>
      <div style={{ position: 'absolute', left: 90, top: 240, width: 780, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 8 }}>
        {meses.map((m, i) => <div key={i} style={{ height: 64, borderRadius: 10, background: i < n ? C.ro : '#142066', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: op(t, a + 0.1) }}><Tx f={MO} size={26} c="#fff" w={500}>{m}</Tx></div>)}
      </div>
      <Tx f={UN} size={104} c={C.ro} glow={C.ro} style={{ position: 'absolute', left: 0, width: 960, top: 360, textAlign: 'center', letterSpacing: -5, opacity: op(t, W.die - 0.2, 0.2), transform: `scale(${1 + 0.05 * Math.exp(-(t - W.ano) * 7) * (t > W.ano ? 1 : 0)})` }}>{peso(total)}</Tx>
      {t >= W.ano - 0.1 && <Pop t={t} t0={W.ano - 0.1} x={300} y={540} w={360} h={90}><div style={{ background: C.ro, borderRadius: 45, padding: '12px 30px', textAlign: 'center' }}><Tx f={UN} size={38} c="#fff">AL AÑO</Tx></div></Pop>}
    </>
  )
}
const S5 = ({ t, W, a }) => (
  <>
    {[...Array(9)].map((_, i) => { const q = clamp((t - (a + 0.1 + i * 0.22)) / 1.6); return q > 0 && <Emo key={i} size={96} style={{ position: 'absolute', left: 130 + rnd(i, 3) * 640 + q * (i % 2 ? 160 : -160), top: 520 - q * 440, opacity: 1 - q * q, transform: `rotate(${q * (i % 2 ? 40 : -40)}deg)` }}>💸</Emo> })}
    <Tx f={UN} size={44} c="#fff" w={700} style={{ position: 'absolute', left: 40, width: 880, top: 120, textAlign: 'center', opacity: op(t, a + 0.2, 0.25) }}>SE PIERDEN <span style={{ color: C.cy }}>SIN QUE NADIE</span> TE LOS ROBE</Tx>
    {t >= W.des - 0.1 && <Pop t={t} t0={W.des - 0.1} x={110} y={470} w={740} h={150} rot={-5}><div style={{ width: 740, height: 150, borderRadius: 24, border: `8px solid ${C.ro}`, background: 'rgba(255,77,109,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${C.ro}` }}><Tx f={UN} size={64} c={C.ro} glow={C.ro}>PURO DESORDEN</Tx></div></Pop>}
  </>
)
const S6 = ({ t, W, a }) => {
  const it = [['🔔', 'RECORDATORIOS', 'no se envían', W.rec], ['📅', 'AGENDAS', 'no cuadran', W.age], ['👥', 'SEGUIMIENTO', 'no existe', W.seg]]
  return it.map(([e, n, m, t0], i) => (
    <Pop key={n} t={t} t0={Math.min(t0 - 0.1, a + 0.2 + i * 0.4)} x={50} y={110 + i * 200} w={860} h={170}>
      <div style={{ width: 860, height: 170, borderRadius: 30, background: '#0d1750', border: `3px solid ${t >= t0 ? C.ro : 'rgba(94,231,255,.35)'}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box', boxShadow: t >= t0 ? `0 0 30px rgba(255,77,109,.5)` : 'none' }}>
        <Emo size={72}>{e}</Emo>
        <div style={{ flex: 1 }}><Tx f={UN} size={n.length > 11 ? 36 : 44}>{n}</Tx><Tx size={32} c={t >= t0 ? C.ro : C.gri} w={600}>{m}</Tx></div>
        <Tx f={UN} size={64} c={C.ro} glow={C.ro} style={{ opacity: t >= t0 ? 1 : 0 }}>✕</Tx>
      </div>
    </Pop>
  ))
}
const S7 = ({ t, W, a }) => {
  const h1 = pr(t, a + 0.15, 0.9, io3), h2 = pr(t, W.fra - 0.1, 0.5, outB)
  return (
    <>
      <div style={{ position: 'absolute', left: 130, bottom: 110, width: 300, height: 480 * h1, borderRadius: '20px 20px 0 0', background: `linear-gradient(180deg, ${C.ro}, #a0233b)`, boxShadow: `0 0 40px rgba(255,77,109,.5)` }} />
      <Tx f={UN} size={30} c={C.ro} style={{ position: 'absolute', left: 90, width: 380, bottom: 600, textAlign: 'center', opacity: h1 }}>$19.200.000</Tx>
      <Tx f={UN} size={28} c={C.gri} w={600} style={{ position: 'absolute', left: 90, width: 380, bottom: 60, textAlign: 'center' }}>EL DESORDEN</Tx>
      <div style={{ position: 'absolute', left: 530, bottom: 110, width: 300, height: 60 * h2, borderRadius: '14px 14px 0 0', background: `linear-gradient(180deg, ${C.ve}, #12a56a)`, boxShadow: `0 0 40px rgba(61,255,168,.55)` }} />
      {t >= W.sis && <Tx f={UN} size={30} c={C.ve} style={{ position: 'absolute', left: 490, width: 380, bottom: 190, textAlign: 'center', opacity: op(t, W.sis, 0.2) }}>EL SISTEMA</Tx>}
      <Tx f={UN} size={28} c={C.gri} w={600} style={{ position: 'absolute', left: 490, width: 380, bottom: 60, textAlign: 'center', opacity: op(t, W.sis, 0.2) }}>UNA FRACCIÓN</Tx>
    </>
  )
}
const S8 = ({ t, W, W9, a }) => {
  const tap = clamp((t - (W9.cli - 0.1)) / 0.45)
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={110} y={110} w={740} h={250}><div style={{ width: 740, height: 250, borderRadius: 34, background: '#0d1750', border: `3px dashed ${C.cy}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Tx f={MO} size={28} c={C.cy} w={500}>★ LLAMADA DE DIAGNÓSTICO ★</Tx><Tx f={UN} size={86} c="#fff">AGÉNDALA</Tx></div></Pop>
      {t >= W.gra - 0.1 && <Pop t={t} t0={W.gra - 0.1} x={180} y={400} w={600} h={120} rot={-4}><div style={{ width: 600, height: 120, borderRadius: 24, background: C.ve, border: '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${C.ve}` }}><Tx f={UN} size={64} c="#05261a">GRATUITA</Tx></div></Pop>}
      {t >= W9.cli - 0.3 && <Pop t={t} t0={W9.cli - 0.3} x={180} y={560} w={600} h={110}><div style={{ width: 600, height: 110, borderRadius: 55, background: C.cy, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})`, boxShadow: `0 0 ${30 + 15 * Math.sin(t * 8)}px ${C.cy}` }}><Tx f={UN} size={42} c="#050820">AGENDAR ↓</Tx></div></Pop>}
      {t >= W9.cli - 0.3 && <Abs x={640} y={600 - 18 * Math.sin(tap * Math.PI)} o={op(t, W9.cli - 0.3)}><Emo size={90}>👆</Emo></Abs>}
    </>
  )
}

/* ───── subtítulo bajo el panel ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 17 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.14))
  const limpio = (w) => w.replace(/[¿¡]/g, '').replace(/[,.?!:]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(66, Math.floor((980 - z.p.length * 44) / (chars * 0.62)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1016, display: 'flex', justifyContent: 'center', gap: 12, opacity: e, transform: `translateY(${(1 - e) * 16}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: IT, fontWeight: 900, fontSize: fs, lineHeight: 1, color: act ? '#050820' : on ? '#fff' : 'rgba(255,255,255,.35)', background: act ? C.cy : 'transparent', borderRadius: 16, padding: '6px 14px', boxShadow: act ? `0 0 28px ${C.cy}` : 'none' }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta11 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => S[i] - 0.05
  const fin = (i) => (i < 8 ? S[i + 1] - 0.05 : En[9] + 0.6)
  const hot = (t >= W[4].die - 0.2 && t < S[7]) || (t >= S[5] - 0.05 && t < S[7] - 0.05)
  const choques = [W[1].vei, W[3].mil, W[4].die, W[5].des, W[8].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : C.az, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <Fondo t={t} />
          <Panel t={t} hot={hot}>
            <Esc t={t} a={ini(0)} b={fin(0)}><S0 t={t} W={W[0]} a={ini(0)} /></Esc>
            <Esc t={t} a={ini(1)} b={fin(1)}><S1 t={t} W={W[1]} a={ini(1)} /></Esc>
            <Esc t={t} a={ini(2)} b={fin(2)}><S2 t={t} W={W[2]} a={ini(2)} /></Esc>
            <Esc t={t} a={ini(3)} b={fin(3)}><S3 t={t} W={W[3]} a={ini(3)} /></Esc>
            <Esc t={t} a={ini(4)} b={fin(4)}><S4 t={t} W={W[4]} a={ini(4)} /></Esc>
            <Esc t={t} a={ini(5)} b={fin(5)}><S5 t={t} W={W[5]} a={ini(5)} /></Esc>
            <Esc t={t} a={ini(6)} b={fin(6)}><S6 t={t} W={W[6]} a={ini(6)} /></Esc>
            <Esc t={t} a={ini(7)} b={fin(7)}><S7 t={t} W={W[7]} a={ini(7)} /></Esc>
            <Esc t={t} a={ini(8)} b={fin(8)}><S8 t={t} W={W[8]} W9={W[9]} a={ini(8)} /></Esc>
          </Panel>
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
