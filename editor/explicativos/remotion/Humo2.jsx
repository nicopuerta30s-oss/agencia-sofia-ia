// Diseño «humo2» (NIOVA · «te vendieron humo», versión ágil). Tu cara alterna con planos de PANTALLA COMPLETA, cada idea en su propio mundo
// (multitud, reproductor→agencia, el 0, nodos, medidor→factura, errores, gráfica que se rompe, candado, sistema caído, demo con factura) y cada plano
// entra con una transición distinta (trama de puntos, látigo, iris, persianas, glitch, inundación, zoom). Sobre tu cara van textos cinéticos y el cierre.
import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-humo2.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, tipea, rnd, useFuentes } from './Tomas.jsx'

const FPS = 30
export const MONO = "'SF Mono', Menlo, 'Courier New', monospace"
export const H = { tin: '#070b1c', pan2: '#16224d', ind: '#5b5bf0', cia: '#22d3ee', roj: '#ff4757', amb: '#ffb02e', ver: '#2ee59d', bla: '#ffffff', gri: '#8c97bd', mor: '#2a1470' }
export const GRAD = `linear-gradient(135deg, ${H.ind}, ${H.cia})`
export const VCtx = React.createContext(false)
export const Pop = ({ t, t0, children, style, dur = 0.35 }) => { const q = pr(t, t0, dur, outB); return t < t0 - 0.02 ? null : <div style={{ opacity: clamp(q * 3), transform: `scale(${0.5 + 0.5 * q})`, ...style }}>{children}</div> }
export const Rejilla = ({ c = 'rgba(255,255,255,.06)', s = 60 }) => <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${c} 2px, transparent 2px), linear-gradient(90deg, ${c} 2px, transparent 2px)`, backgroundSize: `${s}px ${s}px` }} />

/* ───────── transiciones de entrada de cada plano ───────── */
export const Rev = ({ t, a, b, tipo = 'zoom', col = H.amb, children }) => {
  if (t < a - 0.02 || t > b + 0.2) return null
  const p = clamp((t - a) / 0.42), pe = io3(p), sal = clamp((t - (b - 0.15)) / 0.15)
  const st = { position: 'absolute', left: 0, right: 0, bottom: 0, top: 1, zIndex: 30, opacity: 1 - sal } // la fila de arriba (1 px) queda transparente: así Remotion guarda siempre el canal alfa del PNG
  const f = Math.floor(t * 30)
  if (tipo === 'whip') { st.transform = `translateX(${(1 - pe) * 1920}px)`; st.filter = `blur(${(1 - pe) * 26}px)` }
  else if (tipo === 'iris') st.clipPath = `circle(${pe * 1500}px at 960px 540px)`
  else if (tipo === 'halftone') { const r = pe * 40; st.WebkitMaskImage = `radial-gradient(circle at center, #000 ${r}px, transparent ${r + 1}px)`; st.WebkitMaskSize = '54px 54px' }
  else if (tipo === 'persiana') { const w = pe * 200; st.WebkitMaskImage = `repeating-linear-gradient(0deg, #000 0, #000 ${w}px, transparent ${w}px, transparent 200px)` }
  else if (tipo === 'glitch') { if (p < 1) { st.transform = `translateX(${(rnd(f) - 0.5) * 120 * (1 - pe)}px)`; st.clipPath = `inset(${rnd(f, 3) * 40 * (1 - pe)}% 0 ${rnd(f, 5) * 40 * (1 - pe)}% 0)`; st.filter = `hue-rotate(${(1 - pe) * 90}deg)` } }
  else if (tipo === 'flood') st.WebkitMaskImage = `linear-gradient(90deg, #000 ${pe * 118 - 8}%, transparent ${pe * 118}%)`
  else { st.transform = `scale(${2 - pe})`; st.opacity = clamp(p * 3) * (1 - sal) }
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, zIndex: 30, clipPath: 'inset(1px 0 0 0)' }}><div style={{ ...st, top: 0, zIndex: 0 }}>{children(t - a)}</div></div>
      {tipo === 'flood' && p < 1 && <div style={{ position: 'absolute', left: pe * 1920 - 60, top: 0, width: 90, height: 1080, background: col, zIndex: 31, boxShadow: `0 0 80px ${col}` }} />}
      {t - a < 0.07 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: 0.5, zIndex: 70 }} />}
    </>
  )
}
const Titulo = ({ t, a, children, y = 30, size = 120, c = '#fff', s2 }) => { const q = pr(t, a, 0.3, outB); return <Abs x={0} y={y} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1920, textAlign: 'center', zIndex: 5 }}><T size={size} c={c} style={{ WebkitTextStroke: s2 ? `${s2}px #000` : 'none', textShadow: '0 8px 30px rgba(0,0,0,.6)', paintOrder: 'stroke fill' }}>{children}</T></Abs> }

/* ───────── C1: todo el mundo vende automatizaciones ───────── */
const C1 = ({ lt }) => {
  const N = 70, cols = 14, ord = React.useMemo(() => Array.from({ length: N }, (_, i) => i).sort((x, y) => rnd(x, 9) - rnd(y, 9)), [])
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 40%, #12296a, ${H.tin} 75%)` }}>
      <Rejilla />
      {ord.map((idx, k) => { const i = idx, q = pr(lt, 0.35 + k * 0.042, 0.28, outB); const x = 30 + (i % cols) * 133, y = 262 + Math.floor(i / cols) * 128
        return lt >= 0.33 + k * 0.042 ? <Abs key={i} x={x} y={y} o={clamp(q * 3)} s={0.3 + 0.7 * q} r={(rnd(i) - 0.5) * 16}><Emo size={104}>{['🧑‍💻', '👩‍💻', '👨‍💻'][i % 3]}</Emo></Abs> : null })}
      <Titulo t={lt} a={0.05} y={24} size={92}>TODO EL MUNDO VENDE <span style={{ color: H.cia }}>AUTOMATIZACIONES</span></Titulo>
    </div>
  )
}

/* ───────── C2: curso de YouTube → «agencia» ───────── */
const C2 = ({ lt, h, a }) => {
  const tAge = h.age - a, play = clamp((lt - 0.25) / (tAge - 0.3)), ag = pr(lt, tAge, 0.55, outB), enc = io3(clamp((lt - tAge + 0.05) / 0.4))
  const seg = Math.floor(play * 3600), hh = Math.floor(seg / 3600), mm = String(Math.floor((seg % 3600) / 60)).padStart(2, '0'), ss = String(seg % 60).padStart(2, '0')
  const sway = Math.sin((lt - tAge) * 3.4) * 5 * Math.exp(-(lt - tAge) * 0.35)
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 30%, #261233, #05030a 80%)' }}>
      <Abs x={370 - enc * 330} y={120 - enc * 60} s={1 - 0.42 * enc} origen="0 0" o={clamp(lt * 6)}>
        <div style={{ width: 1180, height: 664, borderRadius: 30, background: 'linear-gradient(135deg, #2a0f45, #5a1f6e)', border: '6px solid rgba(255,255,255,.25)', position: 'relative', overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.6)' }}>
          <T size={92} style={{ position: 'absolute', left: 60, top: 54, width: 820, lineHeight: 1.05 }}>CÓMO MONTAR TU AGENCIA DE IA EN 1 HORA</T>
          <div style={{ position: 'absolute', right: 90, bottom: 120, width: 220, height: 156, borderRadius: 40, background: '#ff0033', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.08 * Math.sin(lt * 7)})` }}><div style={{ width: 0, height: 0, borderLeft: '66px solid #fff', borderTop: '40px solid transparent', borderBottom: '40px solid transparent', marginLeft: 16 }} /></div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: 'rgba(255,255,255,.2)' }}><div style={{ width: `${play * 100}%`, height: '100%', background: '#ff0033' }} /></div>
          <T f={MONO} size={64} style={{ position: 'absolute', left: 50, bottom: 56, background: 'rgba(0,0,0,.7)', borderRadius: 14, padding: '2px 22px' }}>{hh}:{mm}:{ss}</T>
        </div>
      </Abs>
      {ag > 0.01 && <Abs x={460} y={50 - (1 - ag) * 520} o={clamp(ag * 3)} r={sway} origen="50% 0">
        <div style={{ position: 'relative', width: 1000, height: 480 }}>
          <div style={{ position: 'absolute', left: 150, top: 0, width: 10, height: 140, background: H.gri }} /><div style={{ position: 'absolute', right: 150, top: 0, width: 10, height: 140, background: H.gri }} />
          <div style={{ position: 'absolute', left: 0, top: 130, width: 1000, height: 300, borderRadius: 30, background: GRAD, border: '10px solid #fff', boxShadow: '0 30px 70px rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30 }}><Emo size={120}>🏢</Emo><T size={104} style={{ whiteSpace: 'nowrap' }}>AGENCIA DE IA</T></div>
        </div>
      </Abs>}
      {ag > 0.2 && <Abs x={600} y={740} o={clamp((ag - 0.2) * 3)} s={0.8 + 0.2 * ag}><div style={{ background: H.amb, borderRadius: 30, padding: '6px 44px', border: '6px solid #fff' }}><T f={MONO} size={64} c={H.tin}>= 1 HORA DE VIDEO</T></div></Abs>}
    </div>
  )
}

/* ───────── C3: el 0 ───────── */
const C3 = ({ lt, h, a }) => {
  const asent = h.pri - a + 0.5, num = lt < asent ? Math.floor(rnd(Math.floor(lt * 30)) * 10) : 0
  const x = pr(lt, h.emp - a - 0.05, 0.3, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 50%, #5a0a14, #0a0306 75%)' }}>
      <Rejilla c="rgba(255,71,87,.07)" />
      <Abs x={60} y={20}><T size={820} c={H.roj} style={{ lineHeight: 0.95, WebkitTextStroke: '14px #fff', paintOrder: 'stroke fill', textShadow: '0 20px 0 #3a0008' }}>{num}</T></Abs>
      <Pop t={lt} t0={0.1} style={{ position: 'absolute', left: 760, top: 170 }}><T size={118} style={{ lineHeight: 1 }}>PROBLEMAS<br />REALES<br /><span style={{ color: H.amb }}>RESUELTOS</span></T></Pop>
      <Pop t={lt} t0={0.5} style={{ position: 'absolute', left: 770, top: 560 }}><div style={{ background: H.roj, borderRadius: 24, padding: '4px 36px', border: '6px solid #fff' }}><T f={MONO} size={58}>EMPRESAS REALES</T></div></Pop>
      {x > 0.01 && <Abs x={720} y={730} o={clamp(x * 3)} s={2.4 - 1.4 * x} r={-7}><div style={{ border: '14px solid #fff', borderRadius: 24, padding: '0 40px', background: H.roj }}><T size={130}>NINGUNO</T></div></Abs>}
    </div>
  )
}

/* ───────── C4: Claude + n8n ───────── */
const Nodo = ({ x, y, nombre, col, q }) => <Abs x={x} y={y} o={clamp(q * 3)} s={0.6 + 0.4 * q}><div style={{ width: 560, height: 250, borderRadius: 40, background: H.tin, border: `10px solid ${col}`, boxShadow: `0 0 70px ${col}77`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30 }}><div style={{ width: 44, height: 44, borderRadius: '50%', background: col }} /><T f={MONO} size={120}>{nombre}</T></div></Abs>
const C4 = ({ lt, h, a }) => {
  const tc = h.cla - a, tn = h.n8n - a, qa = pr(lt, tc - 0.15, 0.45, outB), qb = pr(lt, tn - 0.15, 0.45, outB), uni = clamp((lt - tn - 0.1) / 0.35), res = pr(lt, h.emp2 - a, 0.4, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 45%, ${H.mor}, #05030f 80%)` }}>
      <Rejilla c="rgba(120,100,255,.1)" />
      {Array.from({ length: 26 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1920, top: ((rnd(i, 2) * 1080 - lt * (40 + rnd(i, 3) * 60)) % 1080 + 1080) % 1080, width: 8, height: 8, borderRadius: '50%', background: H.cia, opacity: 0.5 }} />)}
      <Titulo t={lt} a={0.05} y={50} size={150}><span style={{ color: H.amb }}>CLAUDE</span> + <span style={{ color: H.ver }}>N8N</span></Titulo>
      <Nodo x={-60 + (1 - qa) * -500 + 240} y={400} nombre="Claude" col={H.amb} q={qa} />
      <Nodo x={1120 + (1 - qb) * 500} y={400} nombre="n8n" col={H.ver} q={qb} />
      <svg style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}>
        <line x1="800" y1="525" x2={800 + 320 * uni} y2="525" stroke={H.cia} strokeWidth="22" strokeLinecap="round" />
        {uni >= 1 && [0, 1, 2, 3].map((i) => { const d = (lt * 1.5 + i / 4) % 1; return <circle key={i} cx={800 + 320 * d} cy="525" r="16" fill="#fff" /> })}
      </svg>
      {uni >= 1 && lt - tn < 0.9 && <Abs x={960} y={525} o={1 - (lt - tn - 0.45) * 2}><Emo size={200} style={{ transform: 'translate(-50%,-50%)' }}>💥</Emo></Abs>}
      {res > 0.01 && <Abs x={0} y={760} o={clamp(res * 3)} s={0.7 + 0.3 * res} style={{ width: 1920, textAlign: 'center' }}><div style={{ display: 'inline-block', background: H.pan2, border: `8px solid ${H.cia}`, borderRadius: 40, padding: '10px 60px' }}><T f={MONO} size={80} c={H.cia}>⚙ automatización_nueva ✓</T></div></Abs>}
    </div>
  )
}

/* ───────── C5: ¿funciona? → $ FACTURAR ───────── */
const C5 = ({ lt, h, a }) => {
  const tf = h.fac - a, ph2 = lt >= tf - 0.1, aguja = io3(clamp((lt - 0.3) / 1.6)) * 0.55, sl = pr(lt, tf + 0.02, 0.35, outB)
  const R = 330, cx = 960, cy = 700, ang = Math.PI * (1 - aguja)
  return (
    <div style={{ position: 'absolute', inset: 0, background: ph2 ? 'radial-gradient(circle at 50% 45%, #0f5a36, #02140b 80%)' : 'radial-gradient(circle at 50% 45%, #3a2a08, #0d0904 80%)' }}>
      <Rejilla c="rgba(255,255,255,.05)" />
      {!ph2 && <>
        <Titulo t={lt} a={0.05} y={60} size={150}>¿FUNCIONA?</Titulo>
        <svg style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}>
          <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="70" strokeLinecap="round" />
          <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx - R * 0.5} ${cy - R * 0.866}`} fill="none" stroke={H.roj} strokeWidth="70" strokeLinecap="round" />
          <path d={`M ${cx - R * 0.5} ${cy - R * 0.866} A ${R} ${R} 0 0 1 ${cx + R * 0.5} ${cy - R * 0.866}`} fill="none" stroke={H.amb} strokeWidth="70" />
          <path d={`M ${cx + R * 0.5} ${cy - R * 0.866} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={H.ver} strokeWidth="70" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * (R - 30)} y2={cy - Math.sin(ang) * (R - 30)} stroke="#fff" strokeWidth="22" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="42" fill="#fff" />
        </svg>
        <Pop t={lt} t0={1.4} style={{ position: 'absolute', left: 0, top: 790, width: 1920, textAlign: 'center' }}><T size={130} c={H.amb}>más o menos… 🤷</T></Pop>
      </>}
      {ph2 && <>
        {sl > 0.01 && <Abs x={0} y={330} o={clamp(sl * 3)} s={(2.4 - 1.4 * sl)} r={-5 * sl} style={{ width: 1920, textAlign: 'center' }}><div style={{ display: 'inline-block', border: '20px solid #fff', borderRadius: 50, padding: '0 70px', background: H.ver, boxShadow: '0 40px 90px rgba(0,0,0,.5)' }}><T size={240} c={H.tin} style={{ whiteSpace: 'nowrap' }}>$ FACTURAR</T></div></Abs>}
        {Array.from({ length: 34 }, (_, i) => { const d = clamp((lt - tf - i * 0.04) / 1.3); return d > 0 && d < 1 ? <Abs key={i} x={rnd(i) * 1800} y={-120 + d * 1300} r={d * 400 * (rnd(i, 2) - 0.5)} o={1}><Emo size={110}>{i % 3 ? '🪙' : '💵'}</Emo></Abs> : null })}
      </>}
    </div>
  )
}

/* ───────── C6: errores / no crece / vulnerable ───────── */
const ERR = ['Error 500', 'Timeout', 'undefined is not…', 'Webhook failed', 'Sin reintento', 'Unhandled exception', 'null', 'Crash']
const C6a = ({ lt }) => (
  <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, #4a0610, #0a0204 80%)' }}>
    <Rejilla c="rgba(255,71,87,.08)" />
    {ERR.map((e, i) => { const q = pr(lt, 0.1 + i * 0.15, 0.25, outB); return lt >= 0.08 + i * 0.15 ? <Abs key={i} x={80 + (i % 3) * 600 + (rnd(i) - 0.5) * 100} y={70 + Math.floor(i / 3) * 300 + (rnd(i, 2) - 0.5) * 80} o={clamp(q * 3)} s={0.6 + 0.4 * q} r={(rnd(i, 3) - 0.5) * 10}>
      <div style={{ width: 600, height: 230, borderRadius: 20, background: '#f2f2f2', border: '6px solid #fff', boxShadow: '0 24px 50px rgba(0,0,0,.6)', overflow: 'hidden' }}><div style={{ height: 56, background: H.roj, display: 'flex', alignItems: 'center', padding: '0 20px' }}><T f={MONO} size={34}>⛔ {e}</T></div><T size={44} c="#222" style={{ padding: '22px 26px' }}>Algo salió mal.</T></div></Abs> : null })}
    <Abs x={0} y={410} style={{ width: 1920, textAlign: 'center' }} o={clamp(lt * 6)}><div style={{ display: 'inline-block', background: H.tin, border: `10px solid ${H.roj}`, borderRadius: 30, padding: '8px 70px', boxShadow: '0 30px 80px rgba(0,0,0,.7)', transform: `rotate(${Math.sin(lt * 40) * 0.6}deg)` }}><T size={116} style={{ whiteSpace: 'nowrap' }}>SIN <span style={{ color: H.roj }}>MANEJO DE ERRORES</span></T></div></Abs>
  </div>
)
const C6b = ({ lt, d }) => {
  const g = clamp(lt / (d - 0.5)), crash = clamp((lt - (d - 0.55)) / 0.3)
  const pts = Array.from({ length: 30 }, (_, i) => { const x = i / 29; const y = x < 0.45 ? x / 0.45 : 1 - 0.02 * Math.sin(x * 20); return [180 + x * 1500, 880 - y * 560] })
  const vis = Math.max(2, Math.floor(30 * g))
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, #0c2a6a, #040b1c 80%)' }}>
      <Rejilla c="rgba(120,160,255,.08)" />
      <Titulo t={lt} a={0.05} y={30} size={112}>NO CRECE <span style={{ color: H.amb }}>CON TU NEGOCIO</span></Titulo>
      <svg style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}>
        <line x1="180" y1="880" x2="1700" y2="880" stroke="rgba(255,255,255,.4)" strokeWidth="6" /><line x1="180" y1="880" x2="180" y2="260" stroke="rgba(255,255,255,.4)" strokeWidth="6" />
        <polyline points={pts.slice(0, vis).map((p) => p.join(',')).join(' ')} fill="none" stroke={crash > 0 ? H.roj : H.cia} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        {crash > 0 && <polyline points={`${pts[29][0]},${pts[29][1]} ${pts[29][0] + 40},${pts[29][1] + 280 * crash}`} fill="none" stroke={H.roj} strokeWidth="22" strokeLinecap="round" />}
      </svg>
      <Pop t={lt} t0={0.5} style={{ position: 'absolute', left: 200, top: 300 }}><div style={{ background: H.amb, borderRadius: 26, padding: '4px 34px', border: '6px solid #fff' }}><T size={80} c={H.tin}>10× CLIENTES</T></div></Pop>
      {crash > 0 && <Abs x={1000} y={560} o={clamp(crash * 3)} s={2 - crash}><T size={150} c={H.roj} style={{ WebkitTextStroke: '8px #fff', paintOrder: 'stroke fill' }}>SE ROMPE 💥</T></Abs>}
    </div>
  )
}
const C6c = ({ lt }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#020805' }}>
    {Array.from({ length: 22 }, (_, c) => <T key={c} f={MONO} size={42} c={H.ver} style={{ position: 'absolute', left: 20 + c * 88, top: ((lt * (260 + rnd(c) * 300) + rnd(c, 2) * 1080) % 1400) - 300, writingMode: 'vertical-rl', opacity: 0.3 + rnd(c, 4) * 0.4, letterSpacing: 6 }}>{Array.from({ length: 14 }, (_, k) => (rnd(c * 9 + k, Math.floor(lt * 8)) > 0.5 ? '1' : '0')).join('')}</T>)}
    <Titulo t={lt} a={0.05} y={30} size={104}>VULNERABILIDADES <span style={{ color: H.roj }}>EXPUESTAS</span></Titulo>
    <Abs x={0} y={190} style={{ width: 1920, textAlign: 'center' }} o={clamp(lt * 5)}><div style={{ display: 'inline-block', transform: `rotate(${lt > 0.45 ? Math.sin(lt * 50) * 3 * Math.exp(-(lt - 0.45) * 3) : 0}deg) scale(${1 + 0.05 * Math.sin(lt * 6)})` }}><Emo size={520}>{lt > 0.45 ? '🔓' : '🔒'}</Emo></div></Abs>
    {lt > 0.7 && <Abs x={0} y={720} o={clamp((lt - 0.7) * 6)} s={2.2 - 1.2 * pr(lt, 0.7, 0.3, outB)} r={-5} style={{ width: 1920, textAlign: 'center' }}><div style={{ display: 'inline-block', border: `16px solid ${H.roj}`, borderRadius: 30, padding: '0 70px', background: 'rgba(2,8,5,.9)' }}><T size={170} c={H.roj}>EXPUESTO</T></div></Abs>}
  </div>
)

/* ───────── C7: se cae y nadie se entera ───────── */
const SERV = ['Pedidos', 'Facturación', 'WhatsApp', 'Inventario']
const C7 = ({ lt, h, a }) => {
  const tc = h.cae - a, caido = lt >= tc, sir = caido ? 0.5 + 0.5 * Math.sin(lt * 9) : 0, ph = pr(lt, h.cli - a - 0.15, 0.5, outB), nad = pr(lt, h.nad - a - 0.1, 0.35, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#07070f' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 50%, transparent 30%, rgba(255,40,60,${0.55 * sir}))` }} />
      <Rejilla c="rgba(255,255,255,.04)" />
      <Titulo t={lt} a={0.05} y={30} size={100}>SI ALGO SE CAE… <span style={{ color: H.roj }}>NADIE SE ENTERA</span></Titulo>
      {SERV.map((s, i) => { const rojo = caido && i === 0, q = pr(lt, 0.1 + i * 0.12, 0.3, outB); return <Abs key={s} x={80} y={220 + i * 160} o={clamp(q * 3)} s={0.85 + 0.15 * q}><div style={{ width: 800, height: 130, borderRadius: 26, background: '#101530', border: `6px solid ${rojo ? H.roj : H.ver}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 36px', boxShadow: rojo ? `0 0 ${30 + 50 * sir}px ${H.roj}` : 'none' }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: rojo ? H.roj : H.ver, opacity: rojo ? 0.55 + 0.45 * sir : 1 }} /><T size={64} style={{ flex: 1 }}>{s}</T><T f={MONO} size={52} c={rojo ? H.roj : H.ver}>{rojo ? 'CAÍDA' : 'OK'}</T></div></Abs> })}
      {nad > 0.01 && <Abs x={80} y={862} o={clamp(nad * 3)}><T f={MONO} size={50} c={H.amb}>ALERTAS ENVIADAS: <span style={{ color: H.roj }}>0</span> · QUIÉN SE ENTERÓ: 👀 NADIE</T></Abs>}
      {ph > 0.01 && <Abs x={1130 + (1 - ph) * 700} y={170 + Math.sin(lt * 60) * (lt - (h.cli - a) < 0.5 ? 6 : 0)} o={clamp(ph * 3)} r={4 - 4 * ph}>
        <div style={{ width: 640, height: 800, borderRadius: 70, background: '#111', border: '14px solid #2a2a35', boxShadow: '0 40px 90px rgba(0,0,0,.7)', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 34, top: 110, right: 34, background: '#fff', borderRadius: 40, padding: '24px 30px' }}><T f={MONO} size={34} c="#777" w={500}>CLIENTE 😡 · ahora</T><T size={70} c="#111" style={{ marginTop: 10 }}>¿Por qué no funciona?</T></div>
          <div style={{ position: 'absolute', left: 34, top: 420, right: 34, background: '#25d366', borderRadius: 40, padding: '24px 30px', opacity: 0.5 }}><T size={54} c="#073">…</T></div>
        </div></Abs>}
    </div>
  )
}

/* ───────── C8: la demo con factura ───────── */
const C8 = ({ lt, h, a }) => {
  const td = h.dem - a, dem = pr(lt, td - 0.05, 0.35, outB), fac = pr(lt, h.fct - a - 0.05, 0.45, outB), clo = pr(lt, h.clo - a - 0.1, 0.35, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: dem > 0.2 ? 'radial-gradient(circle at 40% 50%, #4a1a00, #0a0400 80%)' : '#06060c' }}>
      <Rejilla c="rgba(255,176,46,.06)" />
      <Abs x={60} y={190} o={clamp(lt * 5)} style={{ width: 1000 }}><T size={150} style={{ textDecoration: dem > 0.3 ? 'line-through' : 'none', textDecorationColor: H.roj, textDecorationThickness: 14, lineHeight: 1.05 }}>AUTOMA-<br />TIZACIÓN</T></Abs>
      {dem > 0.01 && <Abs x={60} y={560} o={clamp(dem * 3)} s={2.8 - 1.8 * dem} r={-10}><div style={{ border: `22px solid ${H.roj}`, borderRadius: 40, padding: '0 60px', background: 'rgba(6,6,12,.88)' }}><T size={270} c={H.roj}>DEMO</T></div></Abs>}
      {fac > 0.01 && <Abs x={1050 + (1 - fac) * 900} y={110} o={clamp(fac * 3)} r={3 * (1 - fac) + 2}>
        <div style={{ width: 760, height: 860, borderRadius: 26, background: '#fff', padding: '44px 50px', boxShadow: '0 40px 90px rgba(0,0,0,.7)' }}>
          <T size={96} c="#111">FACTURA</T><div style={{ height: 10, background: '#111', margin: '10px 0 40px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><T size={52} c="#111" w={500} style={{ whiteSpace: 'nowrap', textDecoration: 'line-through', textDecorationColor: H.roj, textDecorationThickness: 6 }}>Automatización</T><T size={52} c="#111" w={500} style={{ whiteSpace: 'nowrap' }}>$ ■■■</T></div>
          <div style={{ height: 4, background: '#ddd', margin: '34px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', background: clo > 0.3 ? '#ffe3e6' : 'transparent', borderRadius: 14, padding: '6px 14px', margin: '0 -14px', transform: `scale(${1 + 0.05 * Math.sin(clo * Math.PI)})` }}><T size={52} c={clo > 0.3 ? H.roj : '#111'} w={clo > 0.3 ? 700 : 500} style={{ whiteSpace: 'nowrap' }}>Cloud (el mes)</T><T size={52} c={clo > 0.3 ? H.roj : '#111'} w={clo > 0.3 ? 700 : 500} style={{ whiteSpace: 'nowrap' }}>$ ■■■</T></div>
          <div style={{ height: 4, background: '#ddd', margin: '34px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><T size={70} c="#111">TOTAL</T><T size={76} c="#111">$ ■■■■</T></div>
        </div></Abs>}
    </div>
  )
}

/* ───────── textos cinéticos sobre tu cara ───────── */
export const Cinetico = ({ t, a, b, children, x = 70, y = 150, rot = -3, c = H.amb, fg = H.tin, size = 100 }) => {
  if (t < a - 0.03 || t > b) return null
  const q = pr(t, a, 0.3, outB), sal = pr(t, b - 0.25, 0.22, io3)
  return <Abs x={x} y={y - sal * 60} o={clamp(q * 3) * (1 - sal)} s={(1.7 - 0.7 * q)} r={rot * q} origen="0 50%" style={{ zIndex: 40 }}><div style={{ background: c, borderRadius: 26, padding: '6px 40px', border: '7px solid #fff', boxShadow: '0 20px 44px rgba(7,11,28,.55)' }}><T size={size} c={fg}>{children}</T></div></Abs>
}
const Gancho = ({ t, h, s1 }) => {
  const sal = pr(t, s1 - 0.05, 0.3, io3)
  if (sal >= 1) return null
  const a = pr(t, -0.2, 0.3, outB), m = pr(t, 0.05, 0.3, outB), x = pr(t, h.exp - 0.1, 0.4, outB)
  const sh = Math.exp(-Math.max(0, t - 0.1) * 9) * Math.sin(t * 95) * 12 + Math.exp(-Math.max(0, t - h.med) * 9) * Math.sin(t * 95) * 9
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, opacity: 1 - sal, transform: `translateY(${-sal * 180}px)` }}>
      <Abs x={0} y={34} o={clamp(a * 4)} s={0.7 + 0.3 * a} style={{ width: 1920, textAlign: 'center' }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: H.tin, border: `4px solid ${H.cia}`, borderRadius: 40, padding: '8px 40px' }}><Emo size={44}>🤖</Emo><T f={MONO} size={42} c={H.cia} w={700} style={{ letterSpacing: 3 }}>AUTOMATIZACIONES CON IA</T></div></Abs>
      {m > 0.01 && <Abs x={0} y={100} o={clamp(m * 4)} s={(2.6 - 1.6 * m) * (1 + 0.03 * Math.sin(t * 6))} r={-2 * m} style={{ width: 1920, textAlign: 'center', transform: `translateX(${sh}px)` }}><T size={188} c={H.roj} style={{ WebkitTextStroke: '10px #fff', paintOrder: 'stroke fill', textShadow: `0 14px 0 ${H.tin}`, letterSpacing: 6 }}>MEDIOCRES</T></Abs>}
      {x > 0.01 && <Abs x={1180} y={300} o={clamp(x * 3)} s={0.6 + 0.4 * x} r={4}><div style={{ background: H.amb, borderRadius: 30, padding: '4px 30px', border: '5px solid #fff' }}><T f={MONO} size={38} c={H.tin}>↓ TE EXPLICO POR QUÉ</T></div></Abs>}
    </div>
  )
}

/* ───────── cierre ───────── */
const Cta = ({ t, h }) => {
  const v = React.useContext(VCtx)
  const a = h.c.cta
  if (t < a - 0.05) return null
  const q = pr(t, a, 0.45, outB), qc = pr(t, h.com - 0.1, 0.45, outB), env = t >= h.reu + 0.9, txt = tipea('REUNIÓN', t, h.reu - 0.25, 8)
  const ase = pr(t, h.ase - 0.1, 0.45, outB), gra = pr(t, h.gra - 0.1, 0.4, outB), min = pr(t, h.min - 0.1, 0.4, outB), neg = pr(t, h.neg - 0.2, 0.5, outB)
  return (
    <div style={{ position: 'absolute', left: v ? 520 : 1010, top: v ? 90 : 40, width: 880, height: 860, opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 700}px) scale(${v ? 1.12 : 1})`, transformOrigin: 'center', zIndex: 20 }}>
      <div style={{ width: 880, height: 860, borderRadius: 40, background: `linear-gradient(160deg, ${H.pan2}, #0b1230)`, border: `6px solid ${H.cia}`, boxShadow: `0 30px 70px rgba(7,11,28,.6), 0 0 50px ${H.cia}44`, position: 'relative', overflow: 'hidden' }}>
        <Pop t={t} t0={h.pag} style={{ position: 'absolute', left: 40, top: 36 }}><div style={{ background: H.amb, borderRadius: 30, padding: '6px 34px' }}><T f={MONO} size={44} c={H.tin}>💸 ANTES DE PAGAR</T></div></Pop>
        <Abs x={40} y={140} o={clamp(qc * 3)} s={0.85 + 0.15 * qc}><div style={{ width: 800, background: '#fff', borderRadius: 40, padding: '24px 32px' }}><T size={28} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 18, background: '#f2f2f2', borderRadius: 60, padding: '10px 26px', border: `4px solid ${H.ind}` }}><T size={74} c="#111" style={{ flex: 1 }}>{env ? 'REUNIÓN' : txt}{!env && <span style={{ color: H.ind, opacity: Math.floor(t * 3) % 2 ? 0 : 1 }}>|</span>}</T>
            <div style={{ width: 84, height: 84, borderRadius: '50%', background: env ? H.ver : H.ind, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.reu + 1.2 ? 1.2 : 1})` }}><T size={48}>{env ? '✓' : '➤'}</T></div></div></div></Abs>
        <Abs x={40} y={370} o={clamp(ase * 3)} s={0.8 + 0.2 * ase} origen="left center"><div style={{ background: GRAD, borderRadius: 40, padding: '14px 46px', display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={70}>📞</Emo><T size={74}>ASESORÍA</T></div></Abs>
        {gra > 0.01 && <Abs x={40} y={520} o={clamp(gra * 3)} s={0.6 + 0.4 * gra} r={-3} origen="left center"><div style={{ background: H.amb, border: '8px solid #fff', borderRadius: 40, padding: '4px 40px' }}><T size={100} c={H.tin}>GRATIS</T></div></Abs>}
        {min > 0.01 && <Abs x={560} y={530} o={clamp(min * 3)} s={0.6 + 0.4 * min} r={3}><div style={{ background: H.tin, border: `7px solid ${H.cia}`, borderRadius: 36, padding: '8px 26px' }}><T f={MONO} size={58} c={H.cia} style={{ whiteSpace: 'nowrap' }}>20 MIN</T></div></Abs>}
        {neg > 0.01 && <Abs x={0} y={700} style={{ width: 880 }} o={clamp(neg * 3)} s={0.85 + 0.15 * neg}><div style={{ textAlign: 'center' }}><div style={{ display: 'inline-block', background: GRAD, borderRadius: 36, padding: '8px 54px' }}><T size={100}>NIOVA.IA</T></div></div></Abs>}
      </div>
    </div>
  )
}

/* ───────── subtítulos ───────── */
export const Subs = ({ t, fr, v = false, top = 1590 }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
      if (cur.length >= (v ? 4 : 5) || largo >= (v ? 20 : 30) || (/[,:.?!]$/.test(p.w) && cur.length >= 3) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB)
  return (
    <div style={{ position: 'absolute', left: v ? 20 : 30, width: v ? 1040 : 1860, top: v ? top : 940, display: 'flex', justifyContent: 'center', zIndex: 80, transform: `translateY(${(1 - q) * 12}px)`, opacity: clamp(q * 3) }}>
      <T size={v ? 52 : 68} style={{ whiteSpace: 'nowrap', background: 'rgba(7,11,28,.92)', border: `3px solid ${H.cia}66`, borderRadius: 22, padding: '6px 30px', boxShadow: '0 10px 26px rgba(0,0,0,.5)' }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03; return <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: '0 10px', borderRadius: 10, background: p.k ? H.amb : 'transparent', color: p.k ? H.tin : '#fff', opacity: on ? 1 : 0.42 }}>{p.w}</span> })}
      </T>
    </div>
  )
}

export const Humo2 = ({ frases, grupos, capas = false, vertical = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos), h = E[0].h, c = h.c
  const choques = [h.med, h.age, h.fac, h.err, h.cre, h.vul, h.dem, h.gra, h.clo, h.pri, h.cae]
  const sh = choques.reduce((a, k) => (t >= k ? a + Math.exp(-(t - k) * 9) : a), 0)
  const ESC = (
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 8 * sh}px, ${Math.cos(t * 77) * 8 * sh}px)` }}>
        <Gancho t={t} h={h} s1={E[0].s1} />
        <Cinetico t={t} a={E[0].s1 + 0.05} b={c.c1[0] + 0.1} x={90} y={190}>EL PROBLEMA ↓</Cinetico>
        <Rev t={t} a={c.c1[0]} b={c.c1[1]} tipo="halftone">{(lt) => <C1 lt={lt} />}</Rev>
        <Rev t={t} a={c.c2[0]} b={c.c2[1]} tipo="whip">{(lt) => <C2 lt={lt} h={h} a={c.c2[0]} />}</Rev>
        <Cinetico t={t} a={c.c2[1] + 0.05} b={c.c3[0] + 0.1} x={80} y={200} size={120}>NI SIQUIERA…</Cinetico>
        <Rev t={t} a={c.c3[0]} b={c.c3[1]} tipo="glitch">{(lt) => <C3 lt={lt} h={h} a={c.c3[0]} />}</Rev>
        <Cinetico t={t} a={c.c3[1] + 0.05} b={c.c4[0] + 0.1} x={80} y={200} c={H.cia} size={100}>LO QUE HACEN AHORITA ↓</Cinetico>
        <Rev t={t} a={c.c4[0]} b={c.c4[1]} tipo="flood" col={H.cia}>{(lt) => <C4 lt={lt} h={h} a={c.c4[0]} />}</Rev>
        <Cinetico t={t} a={c.c4[1] + 0.05} b={c.c5[0] + 0.1} x={80} y={200} c={H.ver} size={92}>⚙ empiezan a automatizar</Cinetico>
        <Rev t={t} a={c.c5[0]} b={c.c5[1]} tipo="iris">{(lt) => <C5 lt={lt} h={h} a={c.c5[0]} />}</Rev>
        <Rev t={t} a={c.c6a[0]} b={c.c6a[1]} tipo="persiana">{(lt) => <C6a lt={lt} />}</Rev>
        <Rev t={t} a={c.c6b[0]} b={c.c6b[1]} tipo="whip">{(lt) => <C6b lt={lt} d={c.c6b[1] - c.c6b[0]} />}</Rev>
        <Rev t={t} a={c.c6c[0]} b={c.c6c[1]} tipo="glitch">{(lt) => <C6c lt={lt} />}</Rev>
        <Rev t={t} a={c.c7[0]} b={c.c7[1]} tipo="halftone">{(lt) => <C7 lt={lt} h={h} a={c.c7[0]} />}</Rev>
        <Cinetico t={t} a={c.c7[1] + 0.05} b={c.c8[0] + 0.1} x={80} y={200} c={H.roj} fg="#fff" size={120}>¿UNA AUTOMATIZACIÓN?</Cinetico>
        <Rev t={t} a={c.c8[0]} b={c.c8[1]} tipo="zoom">{(lt) => <C8 lt={lt} h={h} a={c.c8[0]} />}</Rev>
        <Cta t={t} h={h} />
      </div>
  )
  return (
    <VCtx.Provider value={vertical}>
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      {vertical
        ? <div style={{ position: 'absolute', left: 0, top: 150, width: 1920, height: 1080, transform: 'scale(0.5625)', transformOrigin: '0 0', overflow: 'hidden', borderRadius: 56 }}>{ESC}</div>
        : ESC}
      <Subs t={t} fr={frases} v={vertical} />
    </AbsoluteFill>
    </VCtx.Provider>
  )
}
