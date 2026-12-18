// Diseño «historia» (perfumerías · Navidad): sketch con personajes 3D (three.js) en una sala navideña. Director automático (planos, cámara que empuja,
// reacciones), tarjetas que aparecen en palabras clave (fotos, recuerdo, tope, regalo que se abre) y cierre con la marca. Una configuración por marca (HIST).
import React from 'react'
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion'
import { planos, eventos } from '../tiempos-historia.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, useFuentes, rnd } from './Tomas.jsx'
import { Lienzo3D, Pers3D } from './Pers3D.jsx'

const FPS = 30
const lerp = (a, b, k) => a + (b - a) * k

/* ───────── elenco ───────── */
const CAST = {
  mateo: { nombre: 'MATEO', col: '#ffb02e', piel: '#d9a47a', pelo: '#1e1410', estilo: 'corto', ropa: '#b3202c', franja: '#ffffff', acento: '#1e5b3a', ojos: '#3a2314' },
  camila: { nombre: 'CAMILA', col: '#ff8fb0', piel: '#f0c19a', pelo: '#5a3320', estilo: 'largo', ropa: '#1f6b45', franja: '#ffffff', acento: '#c0283c', gorro: true, aretes: true, ojos: '#3d2a1c' },
  mama: { nombre: 'MAMÁ LUZ', col: '#f3c64a', piel: '#e0ad86', pelo: '#9a9ca2', estilo: 'rizado', ropa: '#7b2d4a', collar: true, aretes: true, ojos: '#3a2314' },
  valentina: { nombre: 'VALENTINA', col: '#ff8fb0', piel: '#f0c19a', pelo: '#2b1a14', estilo: 'mono', ropa: '#2e7d5b', franja: '#ffffff', acento: '#b3202c', aretes: true, ojos: '#3a2314' },
  andres: { nombre: 'ANDRÉS', col: '#7fd0ff', piel: '#c78c61', pelo: '#17120f', estilo: 'corto', barba: true, ropa: '#2c4a8c', franja: '#ffffff', acento: '#7fd0ff', ojos: '#2a1a10' },
  rosa: { nombre: 'DOÑA ROSA', col: '#f3c64a', piel: '#e6b690', pelo: '#d9dbe0', estilo: 'rizado', gafas: '#b8862d', chal: '#8e3b5a', ropa: '#6d3a56', aretes: true, ojos: '#3a2314' },
  jairo: { nombre: 'DON JAIRO', col: '#ffb02e', piel: '#d49b73', pelo: '#6b6f75', estilo: 'calvo', bigote: true, gorro: true, ropa: '#244d3a', corbata: '#c0283c', ojos: '#3a2314' },
}

/* ───────── configuración por marca y por escena ───────── */
const HIST = {
  emp: {
    marca: { logo: 'regalos/logo.png', lw: 250, lh: 68, c1: '#d4202c', c2: '#e0b25a', osc: '#150d0d', crema: '#f6ead8' },
    gancho: ['SE LE OLVIDÓ…', 'EL REGALO DE MAMÁ'],
    escenas: [
      { noche: false, pared: ['#f3dfc4', '#dcb88a'], fg: 'sofa', cast: ['mateo', 'camila'] },
      { noche: true, pared: ['#3d2432', '#22121f'], fg: 'sofa', cast: ['mama', 'mateo'] },
    ],
    fotos: [['regalos3/yara.jpg', 'YARA'], ['regalos3/khamrah.jpg', 'KHAMRAH'], ['regalos3/asad.jpg', 'ASAD']],
    precio: null,
    regalo: { foto: 'regalos3/yara.jpg', caja: '#d4202c', cinta: '#e0b25a' },
    titulo: ['EL MEJOR REGALO', 'DE NAVIDAD'], titulo2: 'SIEMPRE ES UN PERFUME',
    cta: { boton: 'COMENTA «REGALO»', sub: 'Te ayudamos a escoger el tuyo' },
  },
  mati: {
    marca: { logo: 'combo/logo.png', lw: 130, lh: 165, c1: '#c9973f', c2: '#8a5a2b', osc: '#17110c', crema: '#f6ecd9' },
    gancho: ['¿QUÉ REGALAS', 'CON $50.000?'],
    escenas: [
      { noche: false, pared: ['#dbeadf', '#a9c7b5'], fg: 'mesa', cast: ['valentina', 'andres', 'rosa'] },
      { noche: true, pared: ['#294d3f', '#16301f'], fg: 'mesa', cast: ['valentina', 'jairo', 'rosa', 'andres'] },
    ],
    fotos: [['combo/b1.jpg', ''], ['combo/b2.jpg', ''], ['combo/b4.jpg', '']],
    precio: 'DESDE $49.900',
    tope: { titulo: 'AMIGO SECRETO', monto: '$50.000' },
    regalo: { foto: 'combo/b2.jpg', caja: '#17110c', cinta: '#c9973f' },
    titulo: ['EL MEJOR REGALO', 'DE NAVIDAD'], titulo2: 'SIEMPRE ES UN PERFUME',
    cta: { boton: 'COMENTA «REGALO»', sub: 'Fragancias inspiradas · te ayudamos a escoger' },
  },
}

/* ───────── geometría de cámara ───────── */
const TAN = Math.tan(Math.PI / 12)
const ppuZ = (Z) => 1920 / (2 * Z * TAN)
const GEO = (n) => (n <= 2 ? { Z: 11.5, s: 1, sp: 1.9 } : n === 3 ? { Z: 12.8, s: 0.9, sp: 1.3 } : { Z: 15.5, s: 0.7, sp: 1.2 })
const montaje = (cast) => {
  const n = cast.length, G = GEO(n), ppu = ppuZ(G.Z)
  const yc = 100 / ppu - 0.34 * G.s
  const px = {}
  cast.forEach((q, i) => { px[q] = (i - (n - 1) / 2) * G.sp })
  const fgTop = n <= 2 ? 1370 : Math.min(1370, Math.round(860 + 1.76 * G.s * ppu - 14))
  return { ...G, n, ppu, yc, px, fgTop }
}

/* ───────── fondo: sala navideña ───────── */
const Arbol = ({ t, noche }) => {
  const lights = Array.from({ length: 22 }, (_, i) => {
    const y = 90 + (i / 21) * 400, w = 20 + (y - 40) * 0.32
    return { x: 180 + Math.sin(i * 2.4) * w, y, c: ['#ff4d5e', '#ffd34d', '#4dc3ff', '#7dff9a', '#ff9bd4'][i % 5], ph: i * 1.3 }
  })
  return (
    <svg width="360" height="640" viewBox="0 0 360 640" style={{ overflow: 'visible' }}>
      <rect x="158" y="560" width="44" height="60" fill="#6b3f1d" />
      {[['180,60 96,250 264,250', '#1f7a45'], ['180,140 64,380 296,380', '#1a6b3c'], ['180,250 30,570 330,570', '#145b32']].map(([p, c], i) => <polygon key={i} points={p} fill={c} stroke="#2f9a5c" strokeWidth="3" strokeLinejoin="round" />)}
      <polygon points="180,10 192,44 228,44 199,64 210,98 180,78 150,98 161,64 132,44 168,44" fill="#ffd34d" style={{ filter: 'drop-shadow(0 0 14px #ffd34d)' }} />
      {[[130, 200, '#d4202c'], [220, 190, '#e0b25a'], [100, 330, '#4aa3ff'], [190, 310, '#d4202c'], [262, 340, '#fff'], [70, 480, '#e0b25a'], [150, 450, '#fff'], [236, 470, '#d4202c'], [295, 520, '#4aa3ff'], [120, 540, '#d4202c']].map(([x, y, c], i) => (
        <g key={i}><circle cx={x} cy={y} r="12" fill={c} /><circle cx={x - 4} cy={y - 4} r="3.5" fill="#fff" opacity=".8" /></g>
      ))}
      {lights.map((l, i) => { const o = 0.35 + 0.65 * Math.pow(Math.sin(t * 3 + l.ph), 2) * (noche ? 1 : 0.8); return <g key={i} opacity={o}><circle cx={l.x} cy={l.y} r="14" fill={l.c} opacity=".35" /><circle cx={l.x} cy={l.y} r="5" fill={l.c} /></g> })}
    </svg>
  )
}

const Regalitos = () => (
  <>
    {[[-10, 30, 90, 70, '#d4202c', '#ffd34d'], [86, 20, 70, 90, '#2a6df4', '#fff'], [150, 44, 100, 56, '#1f8a4c', '#ffd34d']].map(([x, y, w, h, c, r], i) => (
      <div key={i} style={{ position: 'absolute', left: x, bottom: y - 40, width: w, height: h, background: c, borderRadius: 6, boxShadow: '0 8px 16px rgba(0,0,0,.3)' }}>
        <div style={{ position: 'absolute', left: w / 2 - 7, top: 0, bottom: 0, width: 14, background: r }} /><div style={{ position: 'absolute', top: h / 2 - 7, left: 0, right: 0, height: 14, background: r }} />
      </div>
    ))}
  </>
)

const Sala = ({ t, E }) => {
  const [c1, c2] = E.pared, noche = E.noche
  const gir = Array.from({ length: 16 }, (_, i) => ({ x: 20 + i * 68, y: 34 + Math.sin(i * Math.PI / 2) * 0 + (i % 2 ? 26 : 8), c: ['#ff4d5e', '#ffd34d', '#4dc3ff', '#7dff9a', '#ff9bd4'][i % 5], ph: i * 0.9 }))
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(${c1}, ${c2})` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1010, bottom: 0, background: 'rgba(0,0,0,.12)', borderTop: '10px solid rgba(255,255,255,.18)' }} />
      {/* ventana */}
      <div style={{ position: 'absolute', left: 36, top: 250, width: 270, height: 400, borderRadius: 18, overflow: 'hidden', border: '12px solid #f7efe3', boxShadow: '0 14px 30px rgba(0,0,0,.3)', background: noche ? 'linear-gradient(#0b1436, #1d2f63)' : 'linear-gradient(#ffb36b, #ff7f5c 60%, #6a4a8c)' }}>
        {noche && Array.from({ length: 16 }, (_, i) => <div key={i} style={{ position: 'absolute', left: ((rnd(i) * 270 + Math.sin(t + i) * 10) + 270) % 270, top: ((t * (30 + rnd(i, 2) * 40) + rnd(i, 3) * 400) % 400), width: 6, height: 6, borderRadius: '50%', background: '#fff', opacity: 0.85 }} />)}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 90, background: noche ? '#e9eefc' : '#6a4a8c', opacity: noche ? 0.9 : 0.5, borderRadius: '60% 60% 0 0' }} />
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 10, background: '#f7efe3' }} /><div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 10, background: '#f7efe3' }} />
      </div>
      {/* corona */}
      <div style={{ position: 'absolute', left: 430, top: 250, width: 190, height: 190 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '30px solid #1f7a45', boxShadow: '0 8px 18px rgba(0,0,0,.3), inset 0 0 0 4px #2f9a5c' }} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{ position: 'absolute', left: 95 + Math.cos(i * 0.9) * 78 - 8, top: 95 + Math.sin(i * 0.9) * 78 - 8, width: 16, height: 16, borderRadius: '50%', background: '#d4202c' }} />)}
        <Emo size={80} style={{ position: 'absolute', left: 55, top: 138 }}>🎀</Emo>
      </div>
      {/* árbol */}
      <div style={{ position: 'absolute', left: 700, top: 360, width: 360, height: 640, transform: 'scale(1.02)', transformOrigin: '50% 100%' }}>
        <Arbol t={t} noche={noche} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}><Regalitos /></div>
      </div>
      {/* guirnalda de luces */}
      <svg width="1080" height="110" viewBox="0 0 1080 110" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d="M0 30 Q135 78 270 36 T540 36 T810 36 T1080 30" fill="none" stroke="#12331f" strokeWidth="5" />
        {gir.map((g, i) => { const o = 0.5 + 0.5 * Math.pow(Math.sin(t * 2.6 + g.ph), 2); return <g key={i} opacity={noche ? 0.55 + o * 0.45 : 0.5 + o * 0.4}><circle cx={g.x} cy={g.y + 10} r="16" fill={g.c} opacity=".28" /><circle cx={g.x} cy={g.y + 10} r="8" fill={g.c} /></g> })}
      </svg>
      {noche && <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 55%, rgba(255,190,110,.32), transparent 55%), radial-gradient(circle at 18% 62%, rgba(255,150,90,.22), transparent 50%)' }} />}
    </div>
  )
}

const Primer = ({ E, top, B }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top, bottom: 0, zIndex: 40 }}>
    {E.fg === 'sofa' ? (
      <>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(#8a2335, #5e1624)', boxShadow: '0 -16px 34px rgba(0,0,0,.35)', borderRadius: '60px 60px 0 0' }} />
        <div style={{ position: 'absolute', left: -20, top: -30, width: 270, height: 150, borderRadius: 44, background: 'linear-gradient(#e0b25a, #b98a35)', transform: 'rotate(-6deg)', boxShadow: '0 10px 24px rgba(0,0,0,.3)' }} />
        <div style={{ position: 'absolute', right: -20, top: -26, width: 250, height: 150, borderRadius: 44, background: 'linear-gradient(#2f7a52, #1f5a3b)', transform: 'rotate(7deg)', boxShadow: '0 10px 24px rgba(0,0,0,.3)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 10, background: 'rgba(255,255,255,.18)', borderRadius: 6 }} />
      </>
    ) : (
      <>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(#b3202c, #7e1620)', boxShadow: '0 -16px 34px rgba(0,0,0,.35)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 16, background: 'repeating-linear-gradient(90deg, #f6ecd9 0 30px, transparent 30px 50px)', opacity: 0.9 }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 10, background: 'rgba(255,255,255,.35)' }} />
        <Emo size={100} style={{ position: 'absolute', left: 470, top: 20 }}>🕯️</Emo>
        <Emo size={80} style={{ position: 'absolute', left: 120, top: 30 }}>🍪</Emo>
        <Emo size={80} style={{ position: 'absolute', left: 820, top: 28 }}>🍮</Emo>
        <Emo size={70} style={{ position: 'absolute', left: 300, top: 52 }}>🍊</Emo>
        <Emo size={70} style={{ position: 'absolute', left: 690, top: 48 }}>🎁</Emo>
      </>
    )}
  </div>
)

const Nieve = ({ t }) => (
  <>{Array.from({ length: 36 }, (_, i) => {
    const y = ((t * (70 + rnd(i, 2) * 110) + rnd(i, 3) * 2000) % 2040) - 60, x = rnd(i) * 1080 + Math.sin(t * 0.9 + i) * 34
    return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 5 + rnd(i, 4) * 8, height: 5 + rnd(i, 4) * 8, borderRadius: '50%', background: '#fff', opacity: 0.55 + rnd(i, 5) * 0.35, filter: 'blur(1px)' }} />
  })}</>
)

/* ───────── emociones alrededor de la cabeza ───────── */
const Aura = ({ emo, t, cx, cy, s }) => {
  const el = []
  if (emo === 'molesto') {
    for (let i = 0; i < 4; i++) { const d = (t * 1.5 + i * 0.25) % 1; ;[-1, 1].forEach((lado) => el.push(<div key={`${i}${lado}`} style={{ position: 'absolute', left: cx + lado * 120 * s - 20 * s * (0.5 + d), top: cy - 30 * s - d * 170 * s, width: 40 * s * (0.5 + d), height: 40 * s * (0.5 + d), borderRadius: '50%', background: '#fff', opacity: (1 - d) * 0.7, filter: 'blur(2px)' }} />)) }
    el.push(<Abs key="v" x={cx + 80 * s} y={cy - 170 * s} s={s * (0.9 + 0.25 * Math.abs(Math.sin(t * 9)))} r={Math.sin(t * 7) * 6}><Emo size={80}>💢</Emo></Abs>)
  } else if (emo === 'asombro') {
    el.push(<Abs key="a" x={cx + 70 * s} y={cy - 200 * s} s={s * (0.8 + 0.3 * Math.abs(Math.sin(t * 12)))}><Emo size={90}>❗</Emo></Abs>)
  } else if (emo === 'feliz' || emo === 'esperanza' || emo === 'ternura') {
    for (let i = 0; i < 5; i++) { const d = (t * 0.8 + i / 5) % 1; el.push(<Abs key={i} x={cx + (rnd(i) - 0.5) * 320 * s} y={cy - 60 * s - d * 250 * s} o={1 - d} s={s * (0.5 + rnd(i, 3) * 0.5)} r={Math.sin(d * 6 + i) * 20}><Emo size={60}>{['💖', '✨', '⭐', '❤️', '✨'][i]}</Emo></Abs>) }
  } else if (emo === 'triste') {
    el.push(<Abs key="n" x={cx - 70 * s} y={cy - 230 * s} s={s * 0.9}><Emo size={100}>🌧️</Emo></Abs>)
  } else if (emo === 'nervioso') {
    for (let i = 0; i < 3; i++) { const d = (t * 1.6 + i / 3) % 1; el.push(<Abs key={i} x={cx + (i - 1) * 130 * s} y={cy - 150 * s + d * 90 * s} o={1 - d} s={s * 0.8}><Emo size={50}>💧</Emo></Abs>) }
  }
  return <>{el}</>
}

const Confeti = ({ t, t0, cols }) => {
  const d0 = t - t0
  if (d0 < 0 || d0 > 2.6) return null
  return <>{Array.from({ length: 30 }, (_, i) => {
    const d = d0 - rnd(i) * 0.3, x = 540 + (rnd(i, 2) - 0.5) * 1040, y = -60 + d * (700 + rnd(i, 3) * 500)
    return d > 0 ? <Abs key={i} x={x + Math.sin(d * 5 + i) * 40} y={y} r={d * 300 * (rnd(i, 4) - 0.5)}><div style={{ width: 20, height: 34, background: cols[i % cols.length], borderRadius: 4 }} /></Abs> : null
  })}</>
}

/* ───────── tarjetas ───────── */
const Foto = ({ src, ...st }) => <Img src={staticFile(src)} style={{ objectFit: 'cover', ...st }} />

const TarjetaFotos = ({ lt, B, H }) => {
  const q0 = pr(lt, 0, 0.4, outB)
  return (
    <Abs x={60} y={150 - (1 - q0) * 60} o={clamp(q0 * 4)} s={0.78 + 0.22 * q0} r={(1 - q0) * -5}>
      <div style={{ width: 960, height: 600, borderRadius: 38, overflow: 'hidden', background: B.crema, border: `8px solid ${B.c2}`, boxShadow: '0 30px 70px rgba(0,0,0,.5)', position: 'relative' }}>
        <div style={{ height: 124, background: B.osc, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: B.crema, borderRadius: 26, padding: '8px 26px', display: 'flex', alignItems: 'center' }}><Img src={staticFile(B.logo)} style={{ width: B.lw * 0.66, height: B.lh * 0.66, objectFit: 'contain' }} /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 26, marginTop: 28 }}>
          {H.fotos.map(([f, nom], i) => {
            const q = pr(lt, 0.15 + i * 0.16, 0.4, outB)
            return (
              <div key={i} style={{ width: 270, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 80}px) rotate(${(i - 1) * 3 * q}deg) scale(${0.8 + 0.2 * q})` }}>
                <div style={{ width: 270, height: 350, borderRadius: 22, overflow: 'hidden', border: `5px solid ${B.c2}`, background: '#fff', boxShadow: '0 14px 26px rgba(0,0,0,.28)' }}><Foto src={f} width={270} height={350} /></div>
                {nom && <T size={32} c={B.osc} style={{ textAlign: 'center', marginTop: 10, letterSpacing: 2 }}>{nom}</T>}
              </div>
            )
          })}
        </div>
        {H.precio && (() => { const q = pr(lt, 0.7, 0.4, outB); return <Abs x={640} y={430} o={clamp(q * 3)} s={0.5 + 0.5 * q} r={-8 + (1 - q) * 20}><div style={{ background: B.osc, border: `6px solid ${B.c1}`, borderRadius: 30, padding: '6px 34px', boxShadow: '0 16px 30px rgba(0,0,0,.45)' }}><T size={54} c={B.c1}>{H.precio}</T></div></Abs> })()}
      </div>
    </Abs>
  )
}

const TarjetaRecuerdo = ({ lt, cx }) => {
  const q = pr(lt, 0, 0.45, outB)
  return (
    <>
      <Abs x={150} y={170 - (1 - q) * 50} o={clamp(q * 3)} s={0.7 + 0.3 * q}>
        <div style={{ width: 780, height: 480, borderRadius: 120, background: 'radial-gradient(circle at 50% 40%, #fff6e0, #f4d9a8)', border: '8px solid #fff', boxShadow: '0 26px 60px rgba(0,0,0,.45), inset 0 0 60px rgba(214,150,70,.35)', position: 'relative' }}>
          <Emo size={250} style={{ position: 'absolute', left: 110, top: 70, transform: `translateY(${Math.sin(lt * 3) * 8}px)` }}>👵🏻</Emo>
          <Emo size={170} style={{ position: 'absolute', left: 450, top: 40, transform: `rotate(${Math.sin(lt * 2) * 5}deg)` }}>🎄</Emo>
          <Emo size={120} style={{ position: 'absolute', left: 520, top: 250, transform: `translateY(${Math.sin(lt * 4) * 6}px)` }}>🧴</Emo>
          {[0, 1, 2].map((i) => { const d = (lt * 0.7 + i / 3) % 1; return <Emo key={i} size={48} style={{ position: 'absolute', left: 330 + i * 40, top: 330 - d * 200, opacity: 1 - d }}>✨</Emo> })}
          <T size={40} c="#8a5a2b" w={500} style={{ position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontStyle: 'italic' }}>La Navidad con la abuela</T>
        </div>
      </Abs>
      {[[cx - 20, 690, 46], [cx + 6, 748, 30], [cx + 20, 790, 18]].map(([x, y, r], i) => <Abs key={i} x={x - r / 2} y={y - (1 - q) * 20} o={clamp(q * 3)}><div style={{ width: r, height: r, borderRadius: '50%', background: '#fff', border: '4px solid #f4d9a8', boxShadow: '0 8px 16px rgba(0,0,0,.3)' }} /></Abs>)}
    </>
  )
}

const TarjetaTope = ({ lt, B, H }) => {
  const q = pr(lt, 0, 0.4, outB), q2 = pr(lt, 0.35, 0.35, outB)
  return (
    <Abs x={90} y={170 - (1 - q) * 70} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={-3 + (1 - q) * 8}>
      <div style={{ width: 900, height: 520, background: '#fbf3e1', borderRadius: 18, border: '6px solid #fff', boxShadow: '0 30px 70px rgba(0,0,0,.5)', position: 'relative', padding: '40px 50px' }}>
        <div style={{ position: 'absolute', left: 360, top: -26, width: 180, height: 50, background: 'rgba(226,190,110,.85)', transform: 'rotate(-3deg)' }} />
        <T size={50} c={B.osc} style={{ letterSpacing: 4 }}>🎁 {H.tope.titulo}</T>
        <T size={44} c="#8a5a2b" w={500} style={{ marginTop: 26 }}>Regla de la familia:</T>
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 26 }}>
          <T size={76} c="#b3202c">TOPE</T>
          <div style={{ transform: `scale(${0.6 + 0.4 * q2}) rotate(${-4 + (1 - q2) * 10}deg)`, opacity: clamp(q2 * 3), border: '8px solid #b3202c', borderRadius: 26, padding: '2px 34px' }}><T size={150} c="#b3202c">{H.tope.monto}</T></div>
        </div>
      </div>
    </Abs>
  )
}

const Regalo = ({ lt, B, H, fgTop, dur, chico }) => {
  const R = H.regalo
  const alza = chico ? 150 : 330
  const caja = pr(lt, 0, 0.3, outB), lid = pr(lt, 0.45, 0.5, io3), up = pr(lt, 0.6, 0.7, outB), out = 1 - pr(lt, dur - 0.3, 0.3, io3)
  const base = fgTop + 30
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 45, opacity: out }}>
      <Abs x={540 - 125} y={base - 190 - (1 - caja) * 80} o={clamp(caja * 3)} s={0.4 + 0.6 * caja} origen="50% 100%">
        <div style={{ position: 'relative', width: 250, height: 190 }}>
          {/* luz que sale */}
          <div style={{ position: 'absolute', left: -150, right: -150, top: -330, height: 420, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,235,170,.9), transparent 65%)', opacity: up * (1 - pr(lt, dur - 0.5, 0.4)) }} />
          {/* frasco */}
          <div style={{ position: 'absolute', left: 25, top: 30 - up * alza, width: 200, height: 270, borderRadius: 26, overflow: 'hidden', border: `6px solid ${R.cinta}`, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,.4)', transform: `rotate(${Math.sin(lt * 2) * 3}deg)`, opacity: clamp(up * 4) }}><Foto src={R.foto} width={200} height={270} /></div>
          {/* caja */}
          <div style={{ position: 'absolute', left: 0, bottom: 0, width: 250, height: 150, borderRadius: 10, background: R.caja, boxShadow: '0 16px 30px rgba(0,0,0,.4)' }}>
            <div style={{ position: 'absolute', left: 105, top: 0, bottom: 0, width: 40, background: R.cinta }} />
          </div>
          {/* tapa */}
          <div style={{ position: 'absolute', left: -14, top: 8 - lid * 240, width: 278, height: 56, borderRadius: 10, background: R.caja, border: `3px solid ${R.cinta}`, transform: `rotate(${lid * 26}deg)`, opacity: 1 - lid * 0.5, boxShadow: '0 10px 20px rgba(0,0,0,.35)' }}>
            <div style={{ position: 'absolute', left: 119, top: 0, bottom: 0, width: 40, background: R.cinta }} />
            <div style={{ position: 'absolute', left: 80, top: -34, width: 56, height: 46, borderRadius: '50% 50% 50% 0', background: R.cinta, transform: 'rotate(-20deg)' }} />
            <div style={{ position: 'absolute', left: 142, top: -34, width: 56, height: 46, borderRadius: '50% 50% 0 50%', background: R.cinta, transform: 'rotate(20deg)' }} />
          </div>
        </div>
      </Abs>
      {/* aroma */}
      {up > 0.3 && [0, 1, 2].map((i) => { const d = (lt * 0.8 + i / 3) % 1; return <svg key={i} width="140" height="260" viewBox="0 0 140 260" style={{ position: 'absolute', left: 540 - 70 + (i - 1) * 60, top: base - 520 - d * 160, opacity: (1 - d) * up * 0.7 }}><path d={`M70 250 Q${20 + i * 20} 200 70 160 T70 70 T70 -10`} fill="none" stroke="#fff6c8" strokeWidth="8" strokeLinecap="round" /></svg> })}
      {up > 0.5 && Array.from({ length: 7 }, (_, i) => { const d = ((lt - 0.6) * 0.9 + i / 7) % 1; return <Emo key={i} size={44} style={{ position: 'absolute', left: 540 + (rnd(i) - 0.5) * 360, top: base - 460 - d * 220, opacity: (1 - d) * 0.95 }}>✨</Emo> })}
    </div>
  )
}

const CierreTitulo = ({ lt, B, H }) => {
  const q = pr(lt, 0, 0.45, outB), q2 = pr(lt, 0.55, 0.4, outB)
  return (
    <Abs x={50} y={190 - (1 - q) * 80} o={clamp(q * 3)} s={0.75 + 0.25 * q}>
      <div style={{ width: 980, borderRadius: 44, background: B.osc, border: `7px solid ${B.c2}`, boxShadow: '0 30px 70px rgba(0,0,0,.55)', padding: '44px 30px 40px', textAlign: 'center', overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 0%, ${B.c1}55, transparent 60%)` }} />
        <Emo size={110} style={{ position: 'relative', transform: `rotate(${Math.sin(lt * 3) * 6}deg)` }}>🎁</Emo>
        {H.titulo.map((l, i) => <T key={i} size={i ? 112 : 84} c={i ? B.c2 : '#fff'} style={{ position: 'relative', marginTop: 6, letterSpacing: i ? 1 : 3 }}>{l}</T>)}
        <div style={{ position: 'relative', marginTop: 20, display: 'inline-block', transform: `scale(${0.6 + 0.4 * q2})`, opacity: clamp(q2 * 3) }}>
          <div style={{ background: `linear-gradient(135deg, ${B.c1}, ${B.c2})`, borderRadius: 30, padding: '10px 36px' }}><T size={64} c={B.osc}>{H.titulo2}</T></div>
        </div>
      </div>
    </Abs>
  )
}

const CierreCta = ({ lt, B, H }) => {
  const q = pr(lt, 0, 0.45, outB), q2 = pr(lt, 0.9, 0.4, outB), puls = 1 + 0.05 * Math.sin(lt * 7)
  return (
    <Abs x={50} y={180 - (1 - q) * 80} o={clamp(q * 3)} s={0.75 + 0.25 * q}>
      <div style={{ width: 980, borderRadius: 44, background: B.crema, border: `7px solid ${B.c2}`, boxShadow: '0 30px 70px rgba(0,0,0,.55)', padding: '38px 30px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#fff', borderRadius: 30, padding: '12px 40px', boxShadow: '0 10px 24px rgba(0,0,0,.2)' }}><Img src={staticFile(B.logo)} style={{ width: B.lw * 1.45, height: B.lh * 1.45, objectFit: 'contain' }} /></div>
        <div style={{ marginTop: 26, transform: `scale(${(0.6 + 0.4 * q2) * puls})`, opacity: clamp(q2 * 3) }}>
          <div style={{ display: 'inline-block', background: `linear-gradient(135deg, ${B.c1}, ${B.c2})`, borderRadius: 40, padding: '12px 44px', boxShadow: '0 14px 30px rgba(0,0,0,.35)' }}><T size={66} c={B.osc}>{H.cta.boton}</T></div>
        </div>
        <T size={36} c={B.osc} w={500} style={{ marginTop: 20 }}>{H.cta.sub}</T>
        {H.precio && <div style={{ position: 'absolute', right: -16, top: -34, transform: `rotate(${10 + Math.sin(lt * 3) * 3}deg)`, background: B.osc, border: `5px solid ${B.c1}`, borderRadius: 24, padding: '4px 26px' }}><T size={40} c={B.c1}>{H.precio}</T></div>}
      </div>
    </Abs>
  )
}

/* ───────── subtítulos ───────── */
const Subs = ({ t, L, B }) => {
  const i = L.reduce((a, l, j) => (t >= l.ini - 0.05 && t <= l.fin + 0.25 ? j : a), -1)
  if (i < 0) return null
  const l = L[i], trozos = []
  let cur = []
  l.palabras.forEach((p, j) => {
    cur.push(p)
    const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
    if (cur.length >= 4 || largo >= 22 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === l.palabras.length - 1) { trozos.push(cur); cur = [] }
  })
  const k = Math.max(0, trozos.findIndex((z, n) => t < (trozos[n + 1]?.[0].t0 ?? 1e9) - 0.03))
  const z = trozos[k], q = pr(t, z[0].t0 - 0.05, 0.16, outB)
  const c = CAST[l.quien]
  return (
    <div style={{ position: 'absolute', left: 24, right: 24, top: 1500, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 80, transform: `translateY(${(1 - q) * 16}px) scale(${0.95 + 0.05 * q})` }}>
      {c ? <div style={{ background: c.col, borderRadius: 20, padding: '2px 22px' }}><T size={28} c="#1a0f0a">{c.nombre}</T></div> : <div style={{ height: 38 }} />}
      <T size={60} style={{ whiteSpace: 'nowrap', background: 'rgba(16,9,8,.92)', padding: '8px 26px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.45)' }}>
        {z.map((p, n) => <span key={n} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? `linear-gradient(135deg, ${B.c1}, ${B.c2})` : 'transparent', color: p.k ? B.osc : '#fff', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

/* ───────── composición ───────── */
export const Historia = ({ lineas: L, hist = 'emp' }) => {
  useFuentes()
  const H = HIST[hist], B = H.marca
  const t = useCurrentFrame() / FPS
  const PL = React.useMemo(() => planos(L), [L]), EV = React.useMemo(() => eventos(L), [L])
  const pl = PL.find((p) => t >= p.a && t < p.b) ?? PL.at(-1)
  const lt = t - pl.a
  const esc = H.escenas[pl.escena] ?? H.escenas[0]
  const G = montaje(esc.cast)
  const act = L.reduce((a, l, i) => (t >= l.ini - 0.05 && t <= l.fin + 0.1 ? i : a), -1)
  const lAct = act >= 0 ? L[act] : null
  const emoDe = (q) => { let e = 'neutro'; for (const l of L) { if (l.ini <= t + 0.05 && l.emo?.[q]) e = l.emo[q] } return e }
  const estado = (q) => {
    let boca = 0, ges = 0, pul = 0
    L.forEach((l) => {
      if (l.quien !== q) return
      ges = Math.max(ges, pr(t, l.ini, 0.2) * (1 - pr(t, l.fin - 0.05, 0.25)))
      if (t >= l.ini && t <= l.fin) {
        boca = l.env[Math.min(l.env.length - 1, Math.floor((t - l.ini) * FPS))] ?? 0
        l.palabras.forEach((p) => { if (p.k && t >= p.t0) pul += 0.05 * Math.exp(-(t - p.t0) * 9) })
      }
    })
    return { boca, gesto: ges * 0.85, pulso: Math.min(0.07, pul) }
  }
  const foco = lAct && lAct.quien !== 'voz' ? lAct.quien : null
  const cierre = pl.tipo === 'cierre'
  // evento activo (tarjetas)
  const evA = EV.find((e) => t >= e.t0 - 0.1 && t <= e.t1 && e.escena === pl.escena)
  const tarjeta = evA && ['fotos', 'recuerdo', 'tope'].includes(evA.tipo) ? evA : null
  const regalo = evA && evA.tipo === 'regalo' ? evA : null
  const insert = !!tarjeta
  const uso = (cierre || regalo) ? 'wide' : insert ? 'insert' : pl.tipo
  // cámara
  const sq = (q) => G.px[q] ?? 0
  const sp = foco && G.px[foco] !== undefined ? foco : (pl.q && G.px[pl.q] !== undefined ? pl.q : esc.cast[0])
  const qCam = (cierre || uso === 'wide') ? null : (pl.escucha ? pl.q : (insert ? (foco ?? pl.q) : pl.q))
  const objetivo = qCam && G.px[qCam] !== undefined ? qCam : sp
  const punch = (pl.fuerte ? 0.07 : 0.035) * Math.exp(-lt * 9)
  let cam
  if (uso === 'wide') {
    const z = G.Z * (1 - 0.05 * Math.min(1, lt / 3) - punch)
    cam = { x: Math.sin(t * 0.5) * 0.08, y: 0, z, lx: 0, ly: 0 }
  } else {
    const Zc = (uso === 'insert' ? 8.5 : (pl.v ?? 0) % 2 ? 5.4 : 6.0) * G.s * (1 - 0.07 * Math.min(1, lt / 2.5) - punch)
    const ppu = ppuZ(Zc)
    const side = G.px[objetivo] <= 0 ? 1 : -1
    const pxc = uso === 'insert' ? 540 : 540 - side * 50 * ((pl.v ?? 0) % 3 ? 1 : -1)
    const py = uso === 'insert' ? 1090 : 800
    const wx = G.px[objetivo], wy = G.yc + 0.34 * G.s
    const lx = wx - (pxc - 540) / ppu, ly = wy - (960 - py) / ppu
    cam = { x: lx + Math.sin(t * 0.7) * 0.12 * G.s, y: ly, z: Zc, lx, ly }
  }
  // proyección de la cabeza (para auras)
  const ppuC = ppuZ(cam.z)
  const cabeza = (q) => ({ x: 540 + (G.px[q] - cam.lx) * ppuC, y: 960 - (G.yc + 0.34 * G.s - cam.ly) * ppuC })
  const fest = cierre && pl.card === 'cta'
  const brinco = (k) => (cierre ? Math.abs(Math.sin(t * 7 + k)) * -10 : 0)
  // quién mira a quién
  const listener = (q) => {
    if (!foco) return null
    if (q === foco) { const o = esc.cast.find((c) => c !== foco && lAct) ; return o }
    return foco
  }
  const mira = (q) => { const o = listener(q); return o ? Math.sign(G.px[o] - G.px[q]) : 0 }
  const zoomBg = uso === 'wide' ? 1 + 0.02 * lt : uso === 'insert' ? 1.18 : 1.55
  const blur = uso === 'wide' ? 0 : uso === 'insert' ? 3 : 8
  const ox = uso === 'close' ? (G.px[objetivo] <= 0 ? 300 : 780) : 540
  const hookIn = pr(t, 0.05, 0.4, outB), hookOut = pr(t, 2.7, 0.3, io3)
  const rot = L.find((l, i) => l.rotulo && (i > 0 || true))
  const rotActivo = L.filter((l) => l.rotulo).map((l) => ({ txt: l.rotulo, a: L.indexOf(l) === 0 ? 2.9 : l.ini + 0.05 })).find((r) => t >= r.a && t < r.a + 2.3)
  const fgTop = uso === 'wide' ? G.fgTop : 1370
  const mostrarFg = uso !== 'close'
  return (
    <AbsoluteFill style={{ background: B.osc, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoomBg})`, transformOrigin: `${ox}px 900px`, filter: blur ? `blur(${blur}px)` : 'none' }}><Sala t={t} E={esc} /></div>
      {uso === 'close' && <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, transparent 38%, rgba(10,5,5,.45))' }} />}
      <Lienzo3D cam={cam} luz={{ noche: esc.noche }}>
        {esc.cast.map((q) => {
          const E = estado(q), d = G.px[q]
          return <Pers3D key={q} look={CAST[q]} sd={q.length + 0.7} x={d} y={G.yc} s={G.s} rotY={-d * 0.22 + (q === foco ? mira(q) * 0.1 : 0)} t={t} boca={E.boca} gesto={E.gesto} emo={emoDe(q)} mira={mira(q)} pulso={E.pulso} extra={brinco(q.length)} />
        })}
      </Lienzo3D>
      {mostrarFg && <Primer E={esc} top={fgTop} B={B} />}
      {esc.cast.map((q) => { const e = emoDe(q); const h = cabeza(q); return (h.x > -100 && h.x < 1180) ? <Aura key={q} emo={e === 'neutro' ? '' : e} t={t} cx={h.x} cy={h.y} s={(0.55 * G.s * ppuC) / 100} /> : null })}
      {esc.noche && <Nieve t={t} />}
      {tarjeta?.tipo === 'fotos' && <TarjetaFotos lt={t - tarjeta.t0 + 0.1} B={B} H={H} />}
      {tarjeta?.tipo === 'recuerdo' && <TarjetaRecuerdo lt={t - tarjeta.t0 + 0.1} cx={cabeza(objetivo).x} />}
      {tarjeta?.tipo === 'tope' && <TarjetaTope lt={t - tarjeta.t0 + 0.1} B={B} H={H} />}
      {regalo && <Regalo lt={t - regalo.t0} B={B} H={H} fgTop={G.fgTop} dur={regalo.t1 - regalo.t0} chico={G.n >= 3} />}
      {cierre && pl.card === 'titulo' && <CierreTitulo lt={lt} B={B} H={H} />}
      {cierre && pl.card === 'cta' && <CierreCta lt={lt} B={B} H={H} />}
      {fest && <Confeti t={t} t0={pl.a + 0.1} cols={[B.c1, B.c2, '#fff', '#2f9a5c']} />}
      {lt < 0.07 && PL.indexOf(pl) > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: pl.nueva ? 0.6 : 0.3, zIndex: 90 }} />}
      {/* gancho */}
      <Abs x={0} y={110 - (1 - hookIn) * 90 - hookOut * 130} o={clamp(hookIn * 3) * (1 - hookOut)} style={{ width: 1080, textAlign: 'center', zIndex: 70 }}>
        <div style={{ display: 'inline-block', background: B.osc, border: `5px solid ${B.c2}`, borderRadius: 30, padding: '12px 40px', boxShadow: '0 18px 40px rgba(0,0,0,.5)', transform: `rotate(${-2 + (1 - hookIn) * 5}deg)` }}>
          <T size={50} c={B.c2} style={{ letterSpacing: 3 }}>{H.gancho[0]}</T>
          <T size={70} c="#fff">{H.gancho[1]}</T>
        </div>
      </Abs>
      {/* rótulo de lugar/hora */}
      {rotActivo && (() => { const q = pr(t, rotActivo.a, 0.3, outB), o = 1 - pr(t, rotActivo.a + 1.9, 0.3); return <Abs x={0} y={120 - (1 - q) * 40} o={q * o} style={{ width: 1080, textAlign: 'center', zIndex: 70 }}><div style={{ display: 'inline-block', background: 'rgba(16,9,8,.88)', border: `4px solid ${B.c2}`, borderRadius: 40, padding: '8px 36px' }}><T size={38} c="#fff" style={{ letterSpacing: 3 }}>{rotActivo.txt}</T></div></Abs> })()}
      {/* marca */}
      <div style={{ position: 'absolute', right: 30, top: 54, zIndex: 70, background: B.crema, borderRadius: 22, padding: '4px 16px', opacity: clamp((t - 3.0) / 0.4) * (cierre && pl.card === 'cta' ? 0 : 1), boxShadow: '0 8px 20px rgba(0,0,0,.35)' }}><Img src={staticFile(B.logo)} style={{ width: B.lw * 0.6, height: B.lh * 0.6, objectFit: 'contain', display: 'block' }} /></div>
      <Subs t={t} L={L} B={B} />
    </AbsoluteFill>
  )
}
