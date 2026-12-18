// Diseño «hawas» (Velvet House · guía de la línea Hawas de Rasasi): negro, vino y oro de la marca, con las fotos reales del catálogo en tarjetas.
// Cada idea cambia de ambiente (agua, hielo, calor, día/noche); las fotos entran como cartas, flotan con brillo, se abanican y se señalan.
// Edición dinámica: cámara que avanza, cortinas de transición, chispas y temblor en los golpes, palabra gigante de fondo.
// Tipos: pregunta, linea, clasica, ice, dulce, dianoche, piel, comenta.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-hawas.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const DIDOT = "Didot, 'Bodoni 72', Georgia, serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { noche: '#07050a', mar: '#4a0b22', teal: '#2ec4b6', hielo: '#bfe9ff', oro: '#f6c667', oroO: '#b98230', crema: '#fff3e4', ambar: '#f2a03d', rojo: '#e5484d', tinta: '#1a0a12', cor: '#ff3d5a' }
const TCtx = React.createContext(0)
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 8) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const FOTO = { clasica: 'hawas/clasica.jpg', ice: 'hawas/ice.jpg', fire: 'hawas/fire.jpg', malibu: 'hawas/malibu.jpg', tropical: 'hawas/tropical.jpg', thunder: 'hawas/thunder.jpg', lava: 'hawas/lava.jpg', elixir: 'hawas/elixir.jpg' }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = C.crema, size = 40, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Pill = ({ children, bg = C.oro, c = C.tinta, size = 40, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '8px 30px', borderRadius: 50, whiteSpace: 'nowrap', boxShadow: '0 12px 28px rgba(0,0,0,.45)', ...style }}>{children}</div>

// Foto real del frasco en tarjeta (la foto es 3:4 con fondo blanco)
const Carta = ({ k, w = 300, glow = C.oro, borde = 0, style, children }) => {
  const t = React.useContext(TCtx), sd = k.length * 1.7
  const barrido = ((t * 0.45 + sd * 0.13) % 1.8) - 0.4
  return (
    <div style={{ transform: `translateY(${Math.sin(t * 1.9 + sd) * 9}px) rotate(${Math.sin(t * 1.3 + sd) * 0.8}deg)` }}>
      <div style={{ position: 'relative', width: w, height: w * 1.28, borderRadius: w * 0.09, overflow: 'hidden', background: '#fff', border: borde ? `${borde}px solid ${glow}` : 'none', boxShadow: `0 22px 48px rgba(0,0,0,.55), 0 0 ${borde ? 46 : 14}px ${borde ? glow : glow + '55'}`, ...style }}>
        <div style={{ position: 'absolute', inset: 0, background: `url(${staticFile(FOTO[k])}) center / cover no-repeat` }} />
        <div style={{ position: 'absolute', top: -w * 0.3, bottom: -w * 0.3, left: `${barrido * 100}%`, width: '22%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)', mixBlendMode: 'soft-light' }} />
        {children}
      </div>
    </div>
  )
}

// Chispas que salen de un punto en cada golpe de la voz
const Chispas = ({ t, t0, x, y, color = C.oro, n = 12, r = 190 }) => {
  const d = clamp((t - t0) / 0.7)
  if (d <= 0 || d >= 1) return null
  return <>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + rnd(i, 7), rr = r * out3(d) * (0.6 + rnd(i, 8) * 0.6); return <div key={i} style={{ position: 'absolute', left: x + Math.cos(a) * rr, top: y + Math.sin(a) * rr, width: 14 * (1 - d) + 4, height: 14 * (1 - d) + 4, borderRadius: i % 3 ? '50%' : 2, background: color, opacity: 1 - d, transform: `rotate(${a * 60}deg)` }} /> })}<div style={{ position: 'absolute', left: x - 150 * d, top: y - 150 * d, width: 300 * d, height: 300 * d, borderRadius: '50%', border: `6px solid ${color}`, opacity: (1 - d) * 0.8 }} /></>
}

/* ───────────── ambiente de cada escena ───────────── */
const Brillo = ({ c1 = C.mar, c2 = C.noche, glow = C.teal, t, ang = 0, palabra = 'HAWAS' }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${c1}, ${c2} 70%)` }}>
    <div style={{ position: 'absolute', left: -300 + ((t * 40 + ang * 90) % 400) * -1 + 200, top: 1000, whiteSpace: 'nowrap', fontFamily: DIDOT, fontSize: 520, color: 'transparent', WebkitTextStroke: `3px ${glow}`, opacity: 0.09, letterSpacing: 10 }}>{palabra} {palabra}</div>
    <div style={{ position: 'absolute', left: 540, top: 700, width: 2400, height: 2400, marginLeft: -1200, marginTop: -1200, background: `repeating-conic-gradient(from ${t * 6}deg, ${glow}14 0deg 6deg, transparent 6deg 20deg)`, WebkitMaskImage: 'radial-gradient(circle, #000 5%, transparent 55%)', maskImage: 'radial-gradient(circle, #000 5%, transparent 55%)' }} />
    <div style={{ position: 'absolute', left: -200, top: 300, width: 1500, height: 1500, borderRadius: '50%', background: `radial-gradient(circle, ${glow}30, transparent 60%)`, transform: `translate(${Math.sin(t * 0.4 + ang) * 40}px, ${Math.cos(t * 0.3 + ang) * 40}px)` }} />
    {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1080, top: ((rnd(i, 2) * 1920 - t * (14 + rnd(i, 3) * 26)) % 1920 + 1920) % 1920, width: 5 + rnd(i, 4) * 8, height: 5 + rnd(i, 4) * 8, borderRadius: '50%', background: glow, opacity: 0.12 + rnd(i, 5) * 0.2 }} />)}
  </AbsoluteFill>
)

// Estela de aroma que sube de (x, y)
const Estela = ({ t, t0, x, y, color, amp = 30, alto = 360, i = 0, grosor = 7 }) => {
  const q = clamp((t - t0) / 0.6)
  if (q <= 0) return null
  const pts = Array.from({ length: 26 }, (_, k) => `${x + Math.sin(k * 0.5 - t * 4 + i) * amp * (0.3 + k / 26)},${y - (k / 25) * alto * out3(q)}`).join(' ')
  return <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible', opacity: 0.9 * q }}><polyline points={pts} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" /></svg>
}

/* ───────────── escenas ───────────── */
const Pregunta = ({ t, h }) => {
  const ks = ['clasica', 'ice', 'fire'], cols = [C.hielo, '#5b8cff', C.rojo]
  const tit = pr(t, h.cual - 0.1, 0.5, outB), sel = clamp((t - h.con) / 1.2)
  const rec = (t - h.con) * 3.4, foco = t < h.con ? -1 : sel < 0.85 ? Math.floor(rec) % 3 : 1
  const iguales = pr(t, h.tod, 0.4, outB), hue = pr(t, h.hue - 0.1, 0.5, outB), noI = pr(t, h.igu - 0.05, 0.4, outB)
  return (
    <>
      <Brillo t={t} glow={C.oro} />
      <Abs x={60} y={380} o={clamp(tit * 3)} s={0.8 + 0.2 * tit} style={{ width: 960, textAlign: 'center' }}>
        <T f={DIDOT} size={118} c={C.crema} style={{ letterSpacing: 2 }}>¿Cuál <span style={{ color: C.oro }}>Hawas</span></T>
        <T f={DIDOT} size={118} c={C.crema}>va contigo?</T>
      </Abs>
      <Chispas t={t} t0={h.has} x={540} y={470} />
      <Abs x={400} y={645} o={clamp(pr(t, h.ras, 0.4, outB) * 3)} s={0.6 + 0.4 * pr(t, h.ras, 0.4, outB)}><Pill size={38}>RASASI</Pill></Abs>
      {ks.map((k, i) => {
        const q = pr(t, 0.3 + i * 0.2, 0.55, outB), on = foco === i
        return <Abs key={k} x={70 + i * 320} y={760 + (1 - q) * 500} o={clamp(q * 3)} s={on ? 1.06 : 0.96} r={(i - 1) * 2}><Carta k={k} w={300} glow={cols[i]} borde={on || (sel >= 0.85 && i === 1) ? 8 : 0} /></Abs>
      })}
      {sel >= 0.85 && <Abs x={430} y={730} s={0.4 + 0.6 * outB(clamp((t - h.con - 1.0) / 0.3))}><div style={{ width: 80, height: 80, borderRadius: '50%', background: C.teal, border: `5px solid ${C.crema}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={48}>✓</T></div></Abs>}
      {ks.map((k, i) => <Abs key={'n' + i} x={70 + i * 320} y={1185} o={clamp(iguales * 3 - i * 0.2)} s={0.7 + 0.3 * iguales} style={{ width: 300, textAlign: 'center' }}><Pill size={32} bg={C.crema}>HAWAS</Pill></Abs>)}
      {ks.map((k, i) => <Estela key={'e' + i} t={t} t0={h.hue + i * 0.15} x={220 + i * 320} y={750} color={cols[i]} amp={34} alto={300} i={i * 2} />)}
      <Abs x={0} y={1290} o={clamp(noI * 3)} s={0.5 + 0.5 * noI} style={{ width: 1080, textAlign: 'center' }}><Pill size={48} bg={C.rojo} c={C.crema}>≠ NO HUELEN IGUAL</Pill></Abs>
    </>
  )
}

const Linea = ({ t, h }) => {
  const barras = [['OTRA', 0.42, '#5b6b7a'], ['OTRA', 0.55, '#5b6b7a'], ['HAWAS', 1, C.oro], ['OTRA', 0.37, '#5b6b7a']]
  const grafico = 1 - pr(t, h.ver - 0.2, 0.35, io3)
  const abre = ['clasica', 'ice', 'fire', 'malibu', 'tropical', 'thunder']
  return (
    <>
      <Brillo t={t} glow={C.oro} ang={2} />
      <Abs x={60} y={380} o={clamp(pr(t, 0.05, 0.4) * 3) * grafico} style={{ width: 960, textAlign: 'center' }}><Pill size={38} bg={C.crema}>LA LÍNEA MÁS PEDIDA DE RASASI</Pill></Abs>
      {grafico > 0.01 && barras.map(([n, v, c], i) => {
        const g = pr(t, (i === 2 ? h.ped - 0.3 : 0.4 + i * 0.12), 0.8, outB)
        return <div key={i} style={{ position: 'absolute', left: 100 + i * 220, top: 1280 - 700 * v * g, width: 170, height: 700 * v * g, borderRadius: '24px 24px 8px 8px', background: i === 2 ? `linear-gradient(${C.oro}, ${C.oroO})` : `linear-gradient(${c}, #2a3846)`, opacity: grafico, boxShadow: i === 2 ? `0 0 50px ${C.oro}aa` : 'none' }}>
          <T size={30} c={i === 2 ? C.tinta : '#9fb0bf'} style={{ textAlign: 'center', marginTop: 20 }}>{n}</T>
        </div>
      })}
      <Chispas t={t} t0={h.ped + 0.15} x={500} y={560} />
      {t > h.ped && grafico > 0.01 && <Abs x={420} y={500 - 40 * Math.sin((t - h.ped) * 4)} o={grafico} s={0.4 + 0.6 * pr(t, h.ped + 0.1, 0.4, outB)}><Emo size={150}>👑</Emo></Abs>}
      {abre.map((k, i) => {
        const t0 = h.ver + i * 0.13, q = pr(t, t0, 0.6, outB), ang = (i - 2.5) * 13
        return t >= t0 - 0.05 ? <Abs key={k} x={390} y={760 + Math.abs(i - 2.5) * 26} o={clamp(q * 3)} s={0.55 + 0.45 * q} r={ang * q} origen="50% 140%"><Carta k={k} w={300} /></Abs> : null
      })}
      <Abs x={0} y={1255} o={clamp(pr(t, h.ver + 0.9, 0.4, outB) * 3)} s={0.6 + 0.4 * pr(t, h.ver + 0.9, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><Pill size={48} bg={C.oro}>+ VARIAS VERSIONES</Pill></Abs>
    </>
  )
}

const Clasica = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), sol = pr(t, h.cal - 0.1, 0.5, outB)
  return (
    <>
      <Brillo t={t} c1="#0d4a5c" glow={C.teal} ang={1} />
      {[0, 1, 2, 3].map((i) => { const d = ((t * 0.5 + i * 0.25) % 1); return <div key={i} style={{ position: 'absolute', left: 540 - 300 - d * 340, top: 900 - 340 - d * 340, width: 600 + d * 680, height: 680 + d * 680, borderRadius: '50%', border: `5px solid ${C.teal}`, opacity: (1 - d) * 0.5 }} /> })}
      <Abs x={260} y={430 + (1 - q) * 500} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={(1 - q) * -8}><Carta k="clasica" w={560} glow={C.teal} borde={8} /></Abs>
      <Abs x={50} y={480} o={clamp(pr(t, h.cla, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.cla, 0.4, outB)} r={-6}><Pill size={42}>CLÁSICA</Pill></Abs>
      <Abs x={640} y={600} o={clamp(pr(t, h.fre, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.fre, 0.4, outB)} r={5}><Pill size={42} bg={C.teal} c={C.noche}><Emo size={44}>🍃</Emo> FRESCA</Pill></Abs>
      <Abs x={50} y={1010} o={clamp(pr(t, h.acu, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.acu, 0.4, outB)} r={-4}><Pill size={42} bg={C.hielo} c={C.noche}><Emo size={44}>💧</Emo> ACUÁTICA</Pill></Abs>
      {sol > 0.01 && <>
        <Abs x={700} y={1060 + (1 - sol) * 200} o={clamp(sol * 3)} s={0.5 + 0.5 * sol}>
          <div style={{ transform: `rotate(${t * 20}deg)` }}><Emo size={230}>☀️</Emo></div>
        </Abs>
        <Abs x={590} y={1285} o={clamp(sol * 3)} s={0.7 + 0.3 * sol} style={{ width: 420, textAlign: 'center' }}><Pill size={44} bg={C.ambar}>🌡️ CALOR</Pill></Abs>
      </>}
    </>
  )
}

const Ice = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), ice = pr(t, h.ice - 0.05, 0.5, outB), fri = pr(t, h.fri - 0.1, 0.6, outB)
  return (
    <>
      <Brillo t={t} c1="#0f3550" c2="#04101a" glow={C.hielo} ang={3} />
      {Array.from({ length: 16 }, (_, i) => <Abs key={i} x={rnd(i) * 1000 + Math.sin(t * 1.5 + i) * 30} y={((rnd(i, 2) * 1900 + t * (90 + rnd(i, 3) * 120)) % 2000) - 80} o={0.55} s={0.5 + rnd(i, 4) * 0.8} r={t * 40 * (rnd(i, 5) - 0.5)}><Emo size={70}>❄️</Emo></Abs>)}
      <Chispas t={t} t0={h.ice} x={540} y={470} color={C.hielo} n={16} r={260} />
      <Abs x={60} y={380} o={clamp(ice * 3)} s={0.7 + 0.3 * ice} style={{ width: 960, textAlign: 'center' }}><T f={DIDOT} size={170} c={C.hielo} style={{ letterSpacing: 18, textShadow: `0 0 50px ${C.hielo}` }}>ICE</T></Abs>
      <Abs x={190} y={620 + (1 - q) * 500} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={(1 - q) * 6}><Carta k="ice" w={470} glow={C.hielo} borde={8} /></Abs>
      <Abs x={700} y={640} o={clamp(fri * 3)} s={0.8 + 0.2 * fri}>
        <div style={{ width: 120, height: 600, borderRadius: 60, background: 'rgba(255,255,255,.14)', border: `4px solid ${C.hielo}`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 560 - 420 * fri, background: `linear-gradient(${C.ambar}, ${C.hielo})`, opacity: 0.95 }} />
        </div>
        <T size={34} c={C.hielo} style={{ textAlign: 'center', marginTop: 14, width: 120 }}>🥶</T>
      </Abs>
      <Abs x={620} y={1290} o={clamp(fri * 3)} s={0.6 + 0.4 * fri} style={{ width: 400, textAlign: 'center' }}><Pill size={42} bg={C.hielo} style={{ marginLeft: -10 }}>MÁS FRÍA</Pill></Abs>
    </>
  )
}

const Dulce = ({ t, h }) => {
  const ks = [['elixir', C.oro], ['lava', C.ambar], ['fire', C.rojo]]
  const dul = pr(t, h.dul - 0.1, 0.4, outB), int = pr(t, h.int - 0.1, 0.5, outB)
  return (
    <>
      <Brillo t={t} c1="#3a1d0a" c2="#120804" glow={C.ambar} ang={4} />
      <Abs x={0} y={380} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={40} bg={C.crema}>SUBEN EL TONO ↗</Pill></Abs>
      {ks.map(([k, col], i) => {
        const t0 = 0.2 + i * 0.35, q = pr(t, t0, 0.6, outB), esc = pr(t, h.ton + i * 0.12, 0.7, outB)
        return <Abs key={k} x={70 + i * 320} y={900 - i * 150 + (1 - q) * 500 - esc * 40 * i} o={clamp(q * 3)} s={0.9 + 0.1 * q} r={(i - 1) * 3}><Carta k={k} w={300} glow={col} borde={i === 2 && int > 0.5 ? 8 : 0} /></Abs>
      })}
      <Chispas t={t} t0={h.int} x={800} y={1260} color={C.cor} n={16} r={230} />
      <Abs x={50} y={1240} o={clamp(dul * 3)} s={0.5 + 0.5 * dul} r={-3}><Pill size={44} bg={C.ambar}><Emo size={46}>🍯</Emo> MÁS DULCES</Pill></Abs>
      <Abs x={540} y={1240} o={clamp(int * 3)} s={0.5 + 0.5 * int} r={3}><Pill size={44} bg={C.rojo} c={C.crema}><Emo size={46}>🔥</Emo> MÁS INTENSAS</Pill></Abs>
      {int > 0.1 && Array.from({ length: 5 }, (_, i) => <Abs key={i} x={740 + i * 44 + Math.sin(t * 6 + i) * 8} y={1180 - ((t - h.int) * 160 + i * 50) % 260} o={0.8 * (1 - ((((t - h.int) * 160 + i * 50) % 260) / 260))}><Emo size={50}>🔥</Emo></Abs>)}
    </>
  )
}

const DiaNoche = ({ t, h }) => {
  const nc = pr(t, h.noc - 0.35, 0.7, io3), ds = clamp(pr(t, 0.1, 0.5, outB))
  const dia = ['tropical', 'ice', 'malibu'], noche = [['elixir', C.oro], ['lava', C.ambar], ['fire', C.rojo]]
  return (
    <>
      <AbsoluteFill style={{ background: 'linear-gradient(#2e9ad0, #8fd3f0 70%, #d9f2fb)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(#050b1f, #14123a 70%, #2a1740)', opacity: nc }}>
        {Array.from({ length: 40 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1080, top: rnd(i, 2) * 1300, width: 5, height: 5, borderRadius: '50%', background: '#fff', opacity: (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))) }} />)}
      </AbsoluteFill>
      <Abs x={780 + nc * 200} y={400 - nc * 40 - 40 * Math.sin(nc * 3)} o={1 - nc} s={1}><div style={{ transform: `rotate(${t * 15}deg)` }}><Emo size={190}>☀️</Emo></div></Abs>
      <Abs x={780 - (1 - nc) * 200} y={400 + (1 - nc) * 160} o={nc}><Emo size={190}>🌙</Emo></Abs>
      <Abs x={60} y={380} style={{ width: 700 }} o={clamp(ds * 3) * (1 - nc)}><T f={DIDOT} size={150} c="#fff" style={{ textShadow: '0 6px 24px rgba(0,0,0,.35)' }}>DÍA</T></Abs>
      <Chispas t={t} t0={h.noc} x={850} y={470} n={18} r={300} />
      <Abs x={60} y={380} style={{ width: 700 }} o={nc}><T f={DIDOT} size={150} c={C.oro} style={{ textShadow: `0 0 40px ${C.oro}88` }}>NOCHE</T></Abs>
      {dia.map((k, i) => { const t0 = 0.3 + i * 0.3, q = pr(t, t0, 0.55, outB); return t >= t0 - 0.05 ? <Abs key={k} x={70 + i * 320} y={640 + (1 - q) * 500} o={clamp(q * 3) * (1 - nc)} s={0.7 + 0.3 * q} r={(i - 1) * 3}><Carta k={k} w={300} glow={C.teal} /></Abs> : null })}
      {noche.map(([k, col], i) => { const t0 = h.noc + 0.0 + i * 0.2, q = pr(t, t0, 0.55, outB); return t >= t0 - 0.05 ? <Abs key={k} x={70 + i * 320} y={640 + (1 - q) * 500} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={(i - 1) * -3}><Carta k={k} w={300} glow={col} borde={4} /></Abs> : null })}
      <Abs x={0} y={1130} o={clamp(pr(t, h.fres, 0.4, outB) * 3) * (1 - nc)} s={0.6 + 0.4 * pr(t, h.fres, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><Pill size={50} bg={C.teal} c={C.noche}>🍃 LAS FRESCAS</Pill></Abs>
      <Abs x={0} y={1130} o={clamp(pr(t, h.dul, 0.4, outB) * 3)} s={0.6 + 0.4 * pr(t, h.dul, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><Pill size={50} bg={C.ambar}>🍯 LAS DULCES</Pill></Abs>
    </>
  )
}

const Piel = ({ t, h }) => {
  const ks = ['clasica', 'ice', 'fire', 'malibu', 'tropical', 'elixir']
  const nm = pr(t, h.nin, 0.4, outB), mej = pr(t, h.mej - 0.1, 0.4, outB), fade = pr(t, h.pie - 0.25, 0.5, io3)
  const corona = Math.floor((t - h.nin) * 3.2) % 6
  const pie = pr(t, h.pie - 0.1, 0.5, outB), cli = pr(t, h.cli - 0.1, 0.5, outB), resp = pr(t, h.cli + 0.7, 0.5, outB)
  return (
    <>
      <Brillo t={t} glow={C.oro} ang={5} />
      <Abs x={0} y={365} o={clamp(nm * 3) * (1 - fade)} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={92} c={C.crema}>Ninguna es <span style={{ color: C.oro }}>LA mejor</span></T></Abs>
      {ks.map((k, i) => {
        const x = 90 + (i % 3) * 320, y = 560 + Math.floor(i / 3) * 440, q = pr(t, 0.1 + i * 0.1, 0.5, outB), on = t >= h.nin && t < h.mej - 0.1 && corona === i
        return <Abs key={k} x={x} y={y + (1 - q) * 300} o={clamp(q * 3) * (1 - fade * 0.85)} s={(on ? 1.07 : 0.9) * (0.8 + 0.2 * q)}><Carta k={k} w={280} borde={on ? 6 : 0} />
          {on && <Abs x={100} y={-70}><Emo size={90}>👑</Emo></Abs>}</Abs>
      })}
      {mej > 0.01 && fade < 0.9 && <Abs x={400} y={820} o={clamp(mej * 3) * (1 - fade)} s={0.4 + 0.6 * mej}><div style={{ width: 280, height: 280, borderRadius: '50%', background: 'rgba(6,21,32,.92)', border: `18px solid ${C.rojo}`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={130}>👑</Emo><div style={{ position: 'absolute', left: 116, top: -18, width: 18, height: 280, background: C.rojo, transform: 'rotate(45deg)' }} /></div></Abs>}
      <Chispas t={t} t0={h.mej} x={540} y={960} color={C.cor} n={14} r={280} />
      <Abs x={90} y={520} o={clamp(pie * 3)} s={0.7 + 0.3 * pie} r={-3}><div style={{ background: C.crema, borderRadius: 40, padding: '30px 50px', boxShadow: '0 20px 40px rgba(0,0,0,.5)', width: 900 }}><T size={64} c={C.tinta}><Emo size={80}>🖐️</Emo> Tu <span style={{ color: C.oroO }}>PIEL</span></T></div></Abs>
      {Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.pie - i * 0.06) / 0.7); return d > 0 && d < 1 ? <Abs key={i} x={800 + d * 120 + i * 14} y={540 - d * 90 + Math.sin(i) * 20} o={1 - d} s={0.6}><div style={{ width: 20, height: 20, borderRadius: '50%', background: C.oro }} /></Abs> : null })}
      <Abs x={90} y={820} o={clamp(cli * 3)} s={0.7 + 0.3 * cli} r={2}><div style={{ background: C.hielo, borderRadius: 40, padding: '30px 50px', boxShadow: '0 20px 40px rgba(0,0,0,.5)', width: 900 }}><T size={64} c={C.tinta}><Emo size={80}>🌡️</Emo> Tu <span style={{ color: '#1c6f98' }}>CLIMA</span></T></div></Abs>
      <Abs x={90} y={1120} o={clamp(resp * 3)} s={0.6 + 0.4 * resp}><div style={{ background: C.oro, borderRadius: 40, padding: '26px 50px', boxShadow: `0 0 60px ${C.oro}88`, width: 900, textAlign: 'center' }}><T size={62} c={C.tinta}>= TU HAWAS ✓</T></div></Abs>
    </>
  )
}

const Comenta = ({ t, h }) => {
  const q = pr(t, h.com - 0.25, 0.5, outB), env = t >= h.has + 0.3, txt = tipea('hawas', t, h.com + 0.1, 9)
  const rec = pr(t, h.esc - 0.2, 0.5, outB), tuy = pr(t, h.tuy - 0.1, 0.4, outB)
  const ks = [['clasica', C.hielo], ['ice', '#5b8cff'], ['fire', C.rojo]]
  return (
    <>
      <Brillo t={t} glow={C.oro} ang={6} />
      <Abs x={70} y={370} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '28px 34px', boxShadow: '0 24px 54px rgba(0,0,0,.5)' }}>
          <T size={28} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '12px 26px', border: `3px solid ${C.oro}` }}>
            <T size={58} c="#111" style={{ flex: 1 }}>{env ? 'hawas' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.oroO }}>|</span>}</T>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: env ? C.teal : C.oro, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.has + 0.6 ? 1.2 : 1})` }}><T size={42} c={C.tinta}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={70} y={620} o={clamp(rec * 3)} s={0.9 + 0.1 * rec}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: C.crema, borderRadius: 36, padding: '14px 28px', width: 940, boxShadow: '0 16px 36px rgba(0,0,0,.45)' }}>
          <img src={staticFile('hawas/logo-vh.png')} style={{ width: 72, height: 72, borderRadius: '50%' }} />
          <div><T size={26} c="#777" w={500}>Mensaje de Velvet House</T><T size={38} c={C.tinta}>Te ayudamos a escoger 👇</T></div>
        </div>
      </Abs>
      {ks.map(([k, col], i) => { const t0 = h.esc + 0.2 + i * 0.25, qq = pr(t, t0, 0.5, outB); return t >= t0 ? <Abs key={k} x={70 + i * 320} y={810 + (1 - qq) * 300} o={clamp(qq * 3)} s={0.6 + 0.4 * qq} r={(i - 1) * 3}><Carta k={k} w={300} glow={col} borde={tuy > 0.5 && i === 1 ? 8 : 0} /></Abs> : null })}
      <Chispas t={t} t0={h.tuy} x={540} y={1260} n={20} r={340} />
      <Abs x={0} y={1230} o={clamp(tuy * 3)} s={0.6 + 0.4 * tuy} style={{ width: 1080, textAlign: 'center' }}><Pill size={52} bg={C.oro}>LA TUYA ✨</Pill></Abs>
      <Abs x={0} y={1345} o={clamp(pr(t, h.tuy + 0.3, 0.4, outB) * 3)} s={0.8 + 0.2 * pr(t, h.tuy + 0.3, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={46} c={C.oro} style={{ letterSpacing: 3 }}>velvethouse.com.co</T></Abs>
    </>
  )
}

const ESC = { pregunta: Pregunta, linea: Linea, clasica: Clasica, ice: Ice, dulce: Dulce, dianoche: DiaNoche, piel: Piel, comenta: Comenta }

/* ───────────── subtítulos ───────────── */
const Subs = ({ t, fr }) => {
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
    return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25)
  })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.18, outB)
  return (
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1468, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c={C.crema} style={{ whiteSpace: 'nowrap', background: 'rgba(6,21,32,.88)', border: `3px solid ${C.oro}`, padding: '8px 24px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.45)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? C.oro : 'transparent', color: p.k ? C.tinta : C.crema, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const SACUDE = ['igu', 'ped', 'ice', 'int', 'noc', 'mej', 'tuy', 'cal', 'has', 'no', 'dos', 'dure', 'nue', 'hue', 'des', 'ole', 'pag']

export const Marco = ({ frases, grupos, ESC, hitos, claro = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <TCtx.Provider value={t}>
      <AbsoluteFill style={{ overflow: 'hidden', background: claro ? '#fde3ea' : C.noche }}>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 54, display: 'flex', gap: 8, zIndex: 50 }}>
          {E.map((x, i) => <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: claro ? 'rgba(74,11,34,.18)' : 'rgba(255,243,228,.3)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: claro ? C.mar : C.oro }} /></div>)}
        </div>
        <div style={{ position: 'absolute', left: 60, top: 76, zIndex: 50, display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={staticFile('hawas/logo-vh.png')} style={{ width: 84, height: 84, borderRadius: '50%', boxShadow: `0 0 24px ${C.oro}66` }} />
          <T size={28} c={claro ? C.mar : C.crema} w={500} style={{ letterSpacing: 3, opacity: 0.85 }}>@VELVET_HOUSE__</T>
        </div>
        {E.map((x, i) => {
          const Sc = ESC[x.tipo]
          if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.45) return null
          const lt = t - x.s0, dur = x.s1 - x.s0
          const ent = pr(t, x.s0, 0.35, out3), sal = pr(t, x.s1 - 0.05, 0.3, io3)
          const sh = SACUDE.reduce((a, k) => (x.h[k] != null && t >= x.h[k] ? a + Math.exp(-(t - x.h[k]) * 9) : a), 0)
          const zoom = 1 + 0.07 * clamp(lt / dur) + (1 - ent) * 0.12 + sal * 0.1
          return <div key={i} style={{ position: 'absolute', inset: 0, opacity: 1 - sal, transform: `translate(${Math.sin(t * 90) * 9 * sh}px, ${Math.cos(t * 77) * 9 * sh}px) scale(${zoom}) rotate(${(1 - ent) * -1.5}deg)`, transformOrigin: '50% 45%', zIndex: 20 }}><Sc t={lt} h={Object.fromEntries(Object.entries(x.h).map(([k, v]) => [k, v - x.s0]))} /></div>
        })}
        {E.map((x, i) => {
          if (i === 0) return null
          const p = clamp((t - (x.s0 - 0.28)) / 0.55)
          if (p <= 0 || p >= 1) return null
          const e = io3(p)
          return <div key={'c' + i} style={{ position: 'absolute', top: -100, bottom: -100, left: -400 + e * 1900, width: 520, transform: 'skewX(-14deg)', zIndex: 45, background: `linear-gradient(90deg, ${C.oro}, ${C.cor} 14%, ${C.mar} 20%, ${C.noche})`, boxShadow: `0 0 80px ${C.oro}99` }} />
        })}
        <Subs t={t} fr={frases} />
      </AbsoluteFill>
    </TCtx.Provider>
  )
}

export const Hawas = (props) => <Marco {...props} ESC={ESC} hitos={hitos} />
export { TCtx, T, Emo, Abs, Pill, Brillo, Chispas, Carta, C, DIDOT, EMOJI, SANS, rnd, tipea, FOTO }
