// Diseño «mezcla»: cada escena tiene su propio mundo (negro con resplandor, claro con degradado, pizarra de tiza, bauhaus de formas)
// y un personaje robot que acompaña. Mucho movimiento: rebotes, sellos que golpean, trazos que se dibujan, cámara que respira
// y transiciones distintas entre escenas. Se arma con datos: cada grupo del guion lleva su `escena` ({ tipo, ... }).
// Tipos: bienvenida, duda, chat, objetivo, contexto, ejemplos, preguntas, trabaja, cta.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { eventos, tSello, tToque } from '../tiempos-mezcla.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const C = { bg: '#050506', card: '#17181d', borde: '#2a2c33', tx: '#f2f3f5', gr: '#8b8f9a', rojo: '#e3213b', verde: '#2fd06b', oro: '#f5c542', vio: '#6d4aff', tinta: '#14151a', teal: '#5eead4' }
const D = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const Tx = ({ c = C.tx, size = 44, w = 700, children, style }) => <div style={{ fontFamily: D, fontWeight: w, fontSize: size, color: c, lineHeight: 1.12, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const tipea = (txt, t, t0, cps = 22) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))

/* ───────────── personaje ───────────── */
const Robo = ({ x, y, s = 1, t, mood = 'feliz', saluda = false, teclea = false, tilt = 0 }) => {
  const bob = Math.sin(t * 3) * 6
  const ojo = t % 3.2 > 3.08 ? 0.1 : 1
  const aL = teclea ? -22 + Math.sin(t * 24) * 9 : 8 + Math.sin(t * 2) * 3
  const aR = teclea ? 22 + Math.sin(t * 24 + 2) * 9 : saluda ? -(140 + Math.sin(t * 9) * 16) : -8 - Math.sin(t * 2) * 3
  const bulbo = 11 + Math.sin(t * 6) * 2.5
  const boca = mood === 'duda' ? 'M128 148 Q139 138 150 148 T172 148' : mood === 'trabaja' ? 'M136 148 H164' : 'M126 142 Q150 164 174 142'
  return (
    <svg width={300 * s} height={420 * s} viewBox="0 0 300 420" style={{ position: 'absolute', left: x - 150 * s, top: y - 420 * s, overflow: 'visible' }}>
      <ellipse cx="150" cy="412" rx="95" ry="12" fill="#000" opacity="0.35" />
      <g transform={`translate(0 ${bob})`}>
        <rect x="96" y="335" width="38" height="66" rx="14" fill="#4a30c0" /><rect x="166" y="335" width="38" height="66" rx="14" fill="#4a30c0" />
        <rect x="84" y="390" width="60" height="22" rx="11" fill="#2a1d80" /><rect x="156" y="390" width="60" height="22" rx="11" fill="#2a1d80" />
        <g transform={`rotate(${aL} 70 215)`}><rect x="55" y="205" width="30" height="112" rx="15" fill="#8a6bff" /><circle cx="70" cy="320" r="19" fill="#eceef5" /></g>
        <g transform={`rotate(${aR} 230 215)`}><rect x="215" y="205" width="30" height="112" rx="15" fill="#8a6bff" /><circle cx="230" cy="320" r="19" fill="#eceef5" /></g>
        <rect x="70" y="190" width="160" height="155" rx="44" fill={C.vio} />
        <rect x="104" y="232" width="92" height="56" rx="18" fill="#ffffff" opacity="0.14" />
        <circle cx="150" cy="260" r="9" fill={C.rojo} opacity={0.6 + 0.4 * Math.sin(t * 5)} />
        <g transform={`rotate(${tilt} 150 190)`}>
          <circle cx="44" cy="122" r="15" fill={C.vio} /><circle cx="256" cy="122" r="15" fill={C.vio} />
          <line x1="150" y1="46" x2="150" y2="14" stroke="#eceef5" strokeWidth="8" strokeLinecap="round" />
          <circle cx="150" cy="10" r={bulbo} fill={C.rojo} />
          <rect x="50" y="45" width="200" height="150" rx="52" fill="#eceef5" />
          <rect x="72" y="72" width="156" height="96" rx="34" fill="#14151a" />
          <ellipse cx="120" cy="112" rx="15" ry={19 * ojo} fill={C.teal} /><ellipse cx="180" cy="112" rx="15" ry={19 * ojo} fill={C.teal} />
          {mood === 'duda' && <path d="M100 88 L140 94 M200 88 L160 94" stroke={C.teal} strokeWidth="6" strokeLinecap="round" />}
          <path d={boca} stroke={C.teal} strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}

// mano cartoon (la del estilo «mano»): (px, py) = punta del dedo
const Mano = ({ px, py, sc = 1.4, pulsa = 0, o = 1 }) => (
  <div style={{ position: 'absolute', left: px - 95 * sc, top: py - 14 * sc + pulsa * 16, width: 200 * sc, height: 330 * sc, opacity: o, zIndex: 20, filter: 'drop-shadow(0 12px 0 rgba(0,0,0,.25))' }}>
    <svg width={200 * sc} height={330 * sc} viewBox="0 0 200 330" style={{ display: 'block', overflow: 'visible' }}>
      <g stroke="#1C1830" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <rect x="52" y="190" width="104" height="150" rx="14" fill={C.vio} />
        <path d="M50 150 C50 128 62 120 74 124 L74 38 a19 19 0 0 1 38 0 L112 112 C120 104 144 104 148 120 C156 112 176 116 176 134 L176 196 C176 236 150 262 108 262 C70 262 50 236 50 200 Z" fill="#F0B98F" />
        <path d="M112 118 L112 150 M148 124 L148 150" fill="none" stroke="#D99A6C" strokeWidth="5" />
        <path d="M52 150 C34 144 22 160 32 176 C40 190 52 196 60 196" fill="#F0B98F" />
      </g>
    </svg>
  </div>
)

const Confeti = ({ t, t0, x, y, n = 34 }) => {
  const q = t - t0
  if (q < 0 || q > 2) return null
  return Array.from({ length: n }, (_, i) => {
    const a = rnd(i) * Math.PI * 2, v = 380 + rnd(i, 2) * 520
    return <div key={i} style={{ position: 'absolute', left: x + Math.cos(a) * v * q, top: y + Math.sin(a) * v * q * 0.9 + 900 * q * q, width: 16, height: 26, background: [C.rojo, C.oro, C.teal, '#fff', C.vio][i % 5], transform: `rotate(${q * (300 + i * 40)}deg)`, opacity: 1 - q / 2, borderRadius: 3 }} />
  })
}

/* ───────────── fondos ───────────── */
const Fondo = ({ tipo, t }) => {
  if (tipo === 'claro') return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 42%, #ffffff 0%, #eceef2 55%, #c9ccd4 100%)' }} />
      <div style={{ position: 'absolute', left: 560 + Math.sin(t / 2) * 60, top: 80, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,33,59,.14), transparent 65%)' }} />
      <div style={{ position: 'absolute', left: -300 + Math.cos(t / 2) * 60, top: 1100, width: 800, height: 800, borderRadius: '50%', background: 'radial-gradient(circle, rgba(109,74,255,.12), transparent 65%)' }} />
    </>
  )
  if (tipo === 'pizarra') return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 45%, #4a4a4a 0%, #2a2a2b 60%, #161617 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.05) 2px, transparent 2.5px)', backgroundSize: '34px 34px', backgroundPosition: `${t * 6}px ${t * 4}px` }} />
    </>
  )
  if (tipo === 'bauhaus') return (
    <>
      <AbsoluteFill style={{ background: '#F3E9D2' }} />
      <div style={{ position: 'absolute', left: 700 + Math.sin(t) * 40, top: 60 + Math.cos(t * 0.8) * 30, width: 520, height: 520, borderRadius: '50%', background: '#2b50ff' }} />
      <div style={{ position: 'absolute', left: -120, top: 1020 + Math.sin(t * 0.9) * 30, width: 0, height: 0, borderLeft: '330px solid transparent', borderRight: '330px solid transparent', borderBottom: '560px solid #f5c542', transform: `rotate(${Math.sin(t / 2) * 6}deg)` }} />
      <div style={{ position: 'absolute', left: 700, top: 1180, width: 300, height: 300, background: C.rojo, transform: `rotate(${20 + t * 14}deg)` }} />
    </>
  )
  if (tipo === 'rojo') return (
    <>
      <AbsoluteFill style={{ background: 'linear-gradient(160deg, #e3213b 0%, #a3122a 55%, #3a0612 100%)' }} />
      <div style={{ position: 'absolute', left: -200 + Math.sin(t / 2) * 50, top: 1000, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,.18), transparent 65%)' }} />
    </>
  )
  return (
    <>
      <AbsoluteFill style={{ background: C.bg }} />
      <div style={{ position: 'absolute', left: -380, top: -300, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(150,20,40,.5), transparent 65%)', transform: `translate(${Math.sin(t / 3) * 30}px, ${Math.cos(t / 3) * 30}px)` }} />
      <div style={{ position: 'absolute', left: 500, top: 1050, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(80,40,200,.42), transparent 65%)', transform: `translate(${Math.cos(t / 3) * 30}px, ${Math.sin(t / 3) * 30}px)` }} />
      {Array.from({ length: 22 }, (_, i) => {
        const v = 28 + (i % 5) * 14, y = 1980 - ((t * v + i * 331) % 2100)
        return <div key={i} style={{ position: 'absolute', left: (i * 197) % 1080 + Math.sin(t + i) * 18, top: y, width: 4 + (i % 3) * 3, height: 4 + (i % 3) * 3, borderRadius: '50%', background: i % 4 === 0 ? C.rojo : '#fff', opacity: 0.12 + (i % 4) * 0.06 }} />
      })}
    </>
  )
}
const FONDOS = { bienvenida: 'negro', duda: 'negro', chat: 'claro', objetivo: 'claro', contexto: 'pizarra', ejemplos: 'bauhaus', preguntas: 'negro', trabaja: 'negro', cta: 'rojo' }

/* ───────────── escenas ───────────── */
const Slam = ({ txt, t, t0, size = 130, c = C.tx, caja, y, r = 0 }) => {
  const q = pr(t, t0, 0.35, outB)
  return (
    <Abs x={0} y={y} o={clamp(q * 3)} s={2.2 - 1.2 * q} r={r} style={{ width: 1080, textAlign: 'center' }}>
      <span style={{ display: 'inline-block', padding: caja ? '4px 34px' : 0, background: caja ?? 'transparent', borderRadius: 24, boxShadow: caja ? '0 14px 0 rgba(0,0,0,.35)' : 'none' }}><Tx size={size} c={c} style={{ display: 'inline-block', letterSpacing: -3 }}>{txt}</Tx></span>
    </Abs>
  )
}

const Bienvenida = ({ t }) => {
  const q = pr(t, 0.1, 0.9, outB)
  return (
    <>
      <Slam txt="COMPAÑERO" t={t} t0={0.15} y={330} size={128} />
      <Slam txt="NUEVO" t={t} t0={0.55} y={500} size={150} c="#fff" caja={C.rojo} r={-4} />
      <Robo x={540 + (1 - q) * 800} y={1300} s={1.55} t={t} saluda={t > 1.0} />
      <Abs x={430} y={840 + Math.sin(t * 4) * 10} o={pr(t, 1.0, 0.3)} s={pr(t, 1.0, 0.4, outB)} r={-8}><div style={{ background: C.oro, color: C.tinta, fontFamily: D, fontWeight: 700, fontSize: 46, padding: '8px 26px', borderRadius: 40 }}>¡Hola! 👋</div></Abs>
      <Confeti t={t} t0={1.05} x={540} y={820} />
    </>
  )
}

const Chip = ({ x, y, w = 800, icono, texto, ok, o, s }) => (
  <Abs x={x} y={y} o={o} s={s} style={{ width: w }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: C.card, border: `2px solid ${ok ? '#1f6b3b' : '#7a1626'}`, borderRadius: 34, padding: '26px 36px', boxShadow: `0 20px 50px rgba(0,0,0,.55), 0 0 40px ${ok ? 'rgba(47,208,107,.18)' : 'rgba(227,33,59,.2)'}` }}>
      <Emo size={64}>{icono}</Emo><Tx size={46} style={{ flex: 1 }}>{texto}</Tx>
      <div style={{ width: 70, height: 70, borderRadius: 35, background: ok ? C.verde : C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={44} c="#06110a">{ok ? '✓' : '✕'}</Tx></div>
    </div>
  </Abs>
)
const Duda = ({ t }) => {
  const a = pr(t, 0.2, 0.5, outB), b = pr(t, 0.9, 0.5, outB)
  const sac = Math.sin(clamp((t - 0.95) / 0.4) * Math.PI * 6) * (1 - clamp((t - 0.95) / 0.4)) * 14
  return (
    <>
      <Chip x={140 - (1 - a) * 900} y={330} icono="💪" texto="Sabe hacer de todo" ok o={clamp(a * 2)} s={1} />
      <Chip x={140 + (1 - b) * 900 + sac} y={520} icono="🏢" texto="Sabe de ti" ok={false} o={clamp(b * 2)} s={1} />
      <Robo x={540} y={1330} s={1.4} t={t} mood="duda" tilt={Math.sin(t * 2) * 7} />
      {[0, 1, 2].map((i) => { const an = t * 2 + i * 2.09; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(an) * 250 - 30, top: 820 + Math.sin(an) * 70, opacity: pr(t, 0.6 + i * 0.2, 0.3) }}><Tx size={96} c={i === 1 ? C.rojo : C.oro}>?</Tx></div> })}
    </>
  )
}

const Chat = ({ t, dur }) => {
  const u = pr(t, 0.05, 0.4, outB), ts = tSello(dur)
  const lineas = [0.82, 0.95, 0.7, 0.9, 0.6]
  const sello = pr(t, ts, 0.28, outB)
  return (
    <>
      <Abs x={0} y={0} o={clamp(u * 2)} style={{ width: 1080 }}>
        <div style={{ position: 'absolute', right: 70, top: 360 + (1 - u) * 50, background: C.vio, borderRadius: '46px 46px 10px 46px', padding: '30px 52px', boxShadow: '0 16px 40px rgba(109,74,255,.35)' }}>
          <Tx size={58} c="#fff">{tipea('Hazme un reporte', t, 0.25, 20)}<span style={{ opacity: Math.floor(t * 3) % 2 }}>|</span></Tx>
        </div>
      </Abs>
      <Abs x={70} y={640} o={pr(t, 1.0, 0.3)} s={pr(t, 1.0, 0.4, outB)}><div style={{ width: 120, height: 120, borderRadius: 60, background: '#eceef5', border: `5px solid ${C.vio}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={70}>🤖</Emo></div></Abs>
      <Abs x={220} y={620} o={pr(t, 1.05, 0.3)} s={0.85 + 0.15 * pr(t, 1.05, 0.4, outB)} origen="left top">
        <div style={{ width: 760, background: '#fff', borderRadius: 36, padding: '38px 40px', boxShadow: '0 24px 60px rgba(20,21,26,.22)' }}>
          <Tx size={40} c="#9aa0ad" style={{ marginBottom: 22 }}>Reporte</Tx>
          {lineas.map((w, i) => <div key={i} style={{ height: 26, borderRadius: 13, background: '#dfe2e8', width: `${w * clamp((t - 1.3 - i * ((dur - 2.2) / 5)) / 0.4) * 100}%`, marginBottom: 22 }} />)}
          <div style={{ height: 130, borderRadius: 18, background: '#eceef2', marginTop: 8 }} />
        </div>
      </Abs>
      <Abs x={110} y={820} o={clamp(sello * 3)} s={3 - 2 * sello} r={-12 - (1 - sello) * 10}>
        <div style={{ border: `12px solid ${C.rojo}`, color: C.rojo, fontFamily: D, fontWeight: 700, fontSize: 130, padding: '0 36px', borderRadius: 24, background: 'rgba(255,255,255,.55)', letterSpacing: 2 }}>GENÉRICO</div>
      </Abs>
    </>
  )
}

const Objetivo = ({ t }) => {
  const anillos = [[320, C.rojo], [240, '#fff'], [160, C.rojo], [80, '#fff']]
  const v = pr(t, 0.8, 0.35, io3)
  const sx = 940 + (540 - 940) * v, sy = 1500 + (900 - 1500) * v
  const rip = clamp((t - 1.15) / 0.7)
  return (
    <>
      <Slam txt="OBJETIVO" t={t} t0={0.05} y={290} size={150} c={C.tinta} />
      <Abs x={0} y={470} o={pr(t, 0.4, 0.4)} style={{ width: 1080, textAlign: 'center' }}><Tx size={46} c="#6b7080" w={500}>qué quieres lograr</Tx></Abs>
      <div style={{ position: 'absolute', left: 540, top: 900, transform: `rotate(${t * 6}deg)` }}>
        {anillos.map(([r, col], i) => { const q = pr(t, 0.15 + i * 0.1, 0.45, outB); return <div key={i} style={{ position: 'absolute', left: -r * q, top: -r * q, width: r * 2 * q, height: r * 2 * q, borderRadius: '50%', background: col, border: `8px solid ${C.tinta}`, boxSizing: 'border-box' }} /> })}
      </div>
      {t > 0.8 && (
        <div style={{ position: 'absolute', left: sx - 320, top: sy - 6, width: 320, height: 12, background: C.tinta, borderRadius: 6, transformOrigin: '100% 50%', transform: `rotate(${Math.atan2(900 - 1500, 540 - 940) * 180 / Math.PI}deg)` }}>
          <div style={{ position: 'absolute', right: -30, top: -14, width: 0, height: 0, borderTop: '20px solid transparent', borderBottom: '20px solid transparent', borderLeft: `38px solid ${C.tinta}` }} />
          <div style={{ position: 'absolute', left: -10, top: -14, width: 40, height: 40, background: C.rojo, clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
        </div>
      )}
      {rip > 0 && rip < 1 && <div style={{ position: 'absolute', left: 540 - 400 * rip, top: 900 - 400 * rip, width: 800 * rip, height: 800 * rip, borderRadius: '50%', border: `10px solid ${C.rojo}`, opacity: 1 - rip }} />}
      <Abs x={440} y={1260} o={pr(t, 1.3, 0.3)} s={pr(t, 1.3, 0.4, outB)}><div style={{ background: C.verde, color: '#04210e', fontFamily: D, fontWeight: 700, fontSize: 56, padding: '8px 40px', borderRadius: 40 }}>¡Directo!</div></Abs>
    </>
  )
}

const Tiza = ({ d, p, w = 8 }) => <path d={d} pathLength="1" fill="none" stroke="#f1efe6" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - clamp(p)} opacity="0.95" />
const Contexto = ({ t, dur }) => {
  const paso = (dur - 0.8) / 3
  const items = [
    { txt: 'quién eres', ico: (p) => (<><Tiza d="M70 20 a26 26 0 1 0 0.1 0" p={p * 2} /><Tiza d="M22 120 C22 82 46 70 70 70 C94 70 118 82 118 120 Z" p={p * 2 - 1} /></>) },
    { txt: 'para quién es', ico: (p) => (<><Tiza d="M44 18 a18 18 0 1 0 0.1 0" p={p * 2} /><Tiza d="M14 112 C14 80 28 70 44 70 C60 70 74 80 74 112 Z" p={p * 2} /><Tiza d="M100 30 a18 18 0 1 0 0.1 0" p={p * 2 - 0.4} /><Tiza d="M70 118 C70 86 84 76 100 76 C116 76 130 86 130 118 Z" p={p * 2 - 0.4} /></>) },
    { txt: 'qué ya tienes', ico: (p) => (<><Tiza d="M14 34 H58 L74 54 H126 V122 H14 Z" p={p * 1.4} /><Tiza d="M14 64 H126" p={p * 1.4 - 0.4} /></>) },
  ]
  return (
    <>
      <Slam txt="CONTEXTO" t={t} t0={0.05} y={280} size={140} c="#f1efe6" />
      <svg width="760" height="30" style={{ position: 'absolute', left: 160, top: 470 }}><Tiza d="M0 15 Q190 0 380 15 T760 15" p={(t - 0.3) / 0.6} w={9} /></svg>
      {items.map((it, i) => {
        const t0 = 0.5 + i * paso, p = clamp((t - t0) / 0.7)
        return (
          <div key={i} style={{ position: 'absolute', left: 150, top: 620 + i * 250 }}>
            <svg width="160" height="150" viewBox="0 0 140 140" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>{it.ico(p)}</svg>
            <Abs x={210} y={34} o={clamp((t - t0 - 0.35) / 0.3)} style={{ whiteSpace: 'nowrap', transform: `translateX(${(1 - clamp((t - t0 - 0.35) / 0.4)) * 40}px)` }}><Tx size={72} c="#f1efe6">{it.txt}</Tx></Abs>
          </div>
        )
      })}
    </>
  )
}

const Ejemplos = ({ t }) => {
  const cols = [C.rojo, '#2b50ff', C.oro]
  const q = pr(t, 0.3, 0.7, outB)
  return (
    <>
      <Slam txt="EJEMPLOS" t={t} t0={0.05} y={270} size={150} c={C.tinta} />
      {cols.map((c, i) => {
        const ang = (i - 1) * 15 * q, dx = (i - 1) * 190 * q
        return (
          <Abs key={i} x={540 - 230 + dx} y={640 + Math.abs(i - 1) * 40 * q + Math.sin(t * 2 + i) * 6} r={ang} o={pr(t, 0.2 + i * 0.1, 0.3)} s={0.7 + 0.3 * pr(t, 0.2 + i * 0.1, 0.5, outB)} origen="50% 100%">
            <div style={{ width: 460, height: 620, background: '#fff', border: `8px solid ${C.tinta}`, borderRadius: 30, boxShadow: `14px 14px 0 ${C.tinta}`, overflow: 'hidden' }}>
              <div style={{ height: 130, background: c, borderBottom: `8px solid ${C.tinta}` }} />
              {[0.9, 0.7, 0.85, 0.6].map((w, k) => <div key={k} style={{ height: 24, borderRadius: 12, background: '#dcd6c4', width: `${w * 80}%`, margin: '30px 0 0 40px' }} />)}
              <div style={{ width: 90, height: 90, borderRadius: 45, background: C.verde, border: `6px solid ${C.tinta}`, margin: '34px 0 0 340px', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pr(t, 1.1 + i * 0.15, 0.35, outB)})` }}><Tx size={54} c={C.tinta}>✓</Tx></div>
            </div>
          </Abs>
        )
      })}
    </>
  )
}

const Preguntas = ({ t, dur }) => {
  const qs = ['¿Para quién es?', '¿Qué formato quieres?', '¿Qué tono usamos?']
  const paso = (dur - 0.8) / 3
  return (
    <>
      <Robo x={250} y={1300} s={1.0} t={t} />
      {qs.map((txt, i) => {
        const t0 = 0.2 + i * paso, ty = pr(t, t0, 0.2), ok = t > t0 + 0.45, q = pr(t, t0 + 0.45, 0.4, outB)
        return (
          <div key={i}>
            {!ok && ty > 0 && <Abs x={330} y={330 + i * 250} o={ty}><div style={{ background: C.card, borderRadius: 40, padding: '26px 44px', border: `2px solid ${C.borde}`, display: 'flex', gap: 12 }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 22, height: 22, borderRadius: 11, background: C.gr, transform: `translateY(${Math.sin(t * 10 + k) * 8}px)` }} />)}</div></Abs>}
            {ok && <Abs x={330} y={330 + i * 250} o={clamp(q * 2)} s={0.6 + 0.4 * q} origen="left center"><div style={{ background: C.vio, borderRadius: '40px 40px 40px 10px', padding: '28px 48px', boxShadow: '0 16px 40px rgba(109,74,255,.4)', whiteSpace: 'nowrap' }}><Tx size={48} c="#fff">{txt}</Tx></div></Abs>}
          </div>
        )
      })}
    </>
  )
}

const Trabaja = ({ t, dur }) => {
  const tk = dur * 0.6, sello = pr(t, tk, 0.3, outB)
  const barras = [0.5, 0.8, 0.62, 0.95]
  const pts = Array.from({ length: 21 }, (_, i) => `${i * 30},${150 - Math.pow(i / 20, 1.8) * 130}`)
  const n = Math.floor(clamp((t - 0.5) / Math.max(1, dur * 0.5)) * 20)
  return (
    <>
      <Abs x={110} y={300} o={pr(t, 0.1, 0.4)} s={0.85 + 0.15 * pr(t, 0.1, 0.5, outB)}>
        <div style={{ width: 860, background: C.card, border: `2px solid ${C.borde}`, borderRadius: 40, padding: '36px 44px', boxShadow: '0 24px 70px rgba(0,0,0,.6), 0 0 60px rgba(47,208,107,.12)' }}>
          <Tx size={44} c={C.gr} style={{ marginBottom: 26 }}>Trabajo en progreso…</Tx>
          <div style={{ display: 'flex', gap: 26, alignItems: 'flex-end', height: 250 }}>
            {barras.map((h, i) => <div key={i} style={{ flex: 1, height: `${h * clamp((t - 0.4 - i * 0.15) / 0.6) * 100}%`, background: i === 3 ? C.verde : '#3a3d48', borderRadius: 14 }} />)}
          </div>
          <svg width="800" height="160" viewBox="0 0 600 160" style={{ marginTop: 22 }}><polyline points={pts.slice(0, n + 1).join(' ')} fill="none" stroke={C.verde} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </Abs>
      <Robo x={540} y={1400} s={1.1} t={t} mood="trabaja" teclea />
      <div style={{ position: 'absolute', left: 390, top: 1200, width: 300, height: 26, background: '#2a2c33', borderRadius: 8, border: '3px solid #444754' }} />
      <Abs x={560} y={700} o={clamp(sello * 3)} s={2.4 - 1.4 * sello} r={-10}><div style={{ width: 190, height: 190, borderRadius: 95, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 80px rgba(47,208,107,.6)' }}><Tx size={130} c="#04210e">✓</Tx></div></Abs>
      <Abs x={740} y={1180} o={pr(t, tk + 0.2, 0.3)} s={pr(t, tk + 0.2, 0.4, outB)} r={-8} style={{ whiteSpace: 'nowrap' }}><Tx size={72} c={C.verde}>¡Hecho!</Tx></Abs>
    </>
  )
}

const Cta = ({ t, dur }) => {
  const tt = tToque(dur), tap = pr(t, tt, 0.15) * (1 - pr(t, tt + 0.15, 0.2))
  const hecho = t > tt
  const mano = pr(t, tt - 0.9, 0.8, out3)
  const f = clamp((t - tt) / 1.6)
  return (
    <>
      <Abs x={0} y={250} o={pr(t, 0, 0.3)} style={{ width: 1080, textAlign: 'center' }}><Tx size={46} c="#ffd9de" w={500}>Guía para usar bien la IA</Tx></Abs>
      <Slam txt="Comenta" t={t} t0={0.1} y={360} size={120} />
      <Abs x={0} y={560} o={clamp(pr(t, 0.4, 0.4, outB) * 3)} s={(2 - pr(t, 0.4, 0.5, outB)) * (1 + 0.04 * Math.sin(t * 6))} style={{ width: 1080, textAlign: 'center' }}>
        <span style={{ display: 'inline-block', background: '#fff', borderRadius: 36, padding: '0 60px', boxShadow: '0 18px 0 rgba(0,0,0,.28)' }}><Tx size={220} c={C.rojo} style={{ letterSpacing: -4 }}>GUÍA</Tx></span>
      </Abs>
      <Abs x={90} y={1020} o={pr(t, 0.7, 0.4)} s={0.9 + 0.1 * pr(t, 0.7, 0.4, outB)} origen="left top" style={{ width: 900 }}>
        <div style={{ background: '#fff', borderRadius: 70, padding: '26px 30px 26px 50px', display: 'flex', alignItems: 'center', boxShadow: '0 24px 60px rgba(0,0,0,.35)' }}>
          <Tx size={50} c={hecho ? C.tinta : '#9aa0ad'} w={500} style={{ flex: 1 }}>{hecho ? 'GUÍA' : tipea('Escribe un comentario…', t, 0.8, 30)}</Tx>
          <div style={{ width: 96, height: 96, borderRadius: 48, background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.14 * tap})` }}><Tx size={54} c="#fff">↑</Tx></div>
        </div>
      </Abs>
      <Mano px={850 + (1 - mano) * 300} py={1068 + (1 - mano) * 600} pulsa={tap} o={clamp(mano * 3)} />
      {hecho && Array.from({ length: 10 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 200 + rnd(i) * 700, top: 1150 - f * (300 + rnd(i, 3) * 300), opacity: 1 - f, fontSize: 60 + rnd(i, 2) * 40 }}><Emo size={60 + rnd(i, 2) * 40}>{i % 3 === 0 ? '💬' : '❤️'}</Emo></div>)}
    </>
  )
}

const ESC = { bienvenida: Bienvenida, duda: Duda, chat: Chat, objetivo: Objetivo, contexto: Contexto, ejemplos: Ejemplos, preguntas: Preguntas, trabaja: Trabaja, cta: Cta }

/* ───────────── transiciones y subtítulos ───────────── */
const Wipe = ({ t, gs }) => {
  const k = gs.findIndex((g, i) => i > 0 && Math.abs(t - g) < 0.32)
  if (k < 0) return null
  const u = (t - (gs[k] - 0.32)) / 0.64, m = Math.min(u * 2, (1 - u) * 2)
  const tipo = k % 3
  if (tipo === 0) {
    const left = -2400 + u * 3480
    return (<><div style={{ position: 'absolute', left: left - 160, top: -300, width: 2400, height: 2520, background: '#fff', transform: 'skewX(-20deg)', zIndex: 50 }} /><div style={{ position: 'absolute', left, top: -300, width: 2400, height: 2520, background: C.rojo, transform: 'skewX(-20deg)', zIndex: 51 }} /></>)
  }
  if (tipo === 1) {
    return Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: 'absolute', left: i * 180, top: 0, width: 181, height: 1920, background: i % 2 ? '#0b0b0e' : C.rojo, transform: `scaleY(${clamp(m * 1.8 - i * 0.1)})`, transformOrigin: i % 2 ? '50% 0%' : '50% 100%', zIndex: 50 }} />)
  }
  const d = 2900 * m
  return <div style={{ position: 'absolute', left: 540 - d / 2, top: 960 - d / 2, width: d, height: d, borderRadius: '50%', background: C.rojo, zIndex: 50, boxShadow: '0 0 0 40px #fff' }} />
}

const Subs = ({ t, fr, claro }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
      if (cur.length >= 4 || largo >= 24 || (/[,:.?!]$/.test(p.w) && cur.length >= 3) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => {
    const sig = trozos[i + 1]
    return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.28)
  })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.18, outB)
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1560, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 20}px) scale(${0.94 + 0.06 * q})` }}>
      <Tx size={64} c={claro ? C.tinta : C.tx} style={{ whiteSpace: 'nowrap', textShadow: claro ? '0 0 10px #fff, 0 0 4px #fff, 0 2px 14px rgba(255,255,255,.9)' : '0 0 8px #000, 0 4px 18px rgba(0,0,0,.85), 0 0 2px #000' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: p.k ? '0 14px' : 0, borderRadius: 12, background: p.k ? C.rojo : 'transparent', color: p.k ? '#fff' : undefined, opacity: t >= p.t0 - 0.03 ? 1 : 0.3 }}>{p.w}</span>)}
      </Tx>
    </div>
  )
}

/* ───────────── composición ───────────── */
export const Mezcla = ({ frases, grupos, marca }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.2
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  const e = grupos[gi].escena ?? { tipo: 'bienvenida' }
  const Sc = ESC[e.tipo] ?? Bienvenida
  const t0 = gs[gi], dur = (gs[gi + 1] ?? total) - t0, tl = t - t0
  // temblor de cámara en cada golpe
  let sac = 0
  eventos(e.tipo, dur).forEach(([te, k]) => { if (k === 'impact' && tl >= te && tl < te + 0.4) sac = Math.max(sac, 1 - (tl - te) / 0.4) })
  const dx = Math.sin(tl * 90) * 16 * sac, dy = Math.cos(tl * 77) * 12 * sac
  const claro = ['claro', 'bauhaus'].includes(FONDOS[e.tipo])
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <Fondo tipo={FONDOS[e.tipo]} t={t} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 50%', transform: `translate(${dx}px, ${dy}px) scale(${1 + 0.035 * clamp(tl / dur)})` }}><Sc e={e} t={tl} dur={dur} /></div>
      {marca && <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', zIndex: 30 }}><Tx size={30} c={claro ? '#6b7080' : C.gr} style={{ letterSpacing: 8 }}>{marca}</Tx></div>}
      <div style={{ position: 'absolute', left: 0, top: 0, width: `${clamp(t / total) * 100}%`, height: 8, background: C.rojo, zIndex: 70 }} />
      <Wipe t={t} gs={gs} />
      <Subs t={t} fr={frases} claro={claro} />
    </AbsoluteFill>
  )
}
