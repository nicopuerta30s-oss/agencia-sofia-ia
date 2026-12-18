// Diseño «linkedin2» (parte 2, solo voz): explica cómo funciona la herramienta con pantallas animadas y un cursor de Claude que trabaja sobre ellas.
// Mismo estilo claro-industrial de «linkedin»: gris con rejilla, negro, azul LinkedIn, naranja, amarillo. Gancho gigante arriba en cada escena.
// Tipos: claude, seguro, cv, perfil, empleo, posts, sirve, cta.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-linkedin2.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { bg: '#e3e6eb', ink: '#111111', azu: '#0a66c2', cel: '#4da3ff', ama: '#ffc400', ver: '#16a34a', nar: '#ff6a00', roj: '#ff3b4e', cla: '#d97757', bla: '#ffffff', gri: '#5b6577', sua: '#f1f5fb' }
const BORDE = `5px solid ${C.ink}`
const SOMBRA = `10px 10px 0 ${C.ink}`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const HOOKS = {
  claude: [['LA HERRAMIENTA', C.ink, C.bla], ['ES CLAUDE ✦', C.cla, C.bla]],
  seguro: [['SIN DARLE', C.ink, C.bla], ['TU CONTRASEÑA 🔒', C.roj, C.bla]],
  cv: [['PRIMERO LEE', C.ama, C.ink], ['TU HOJA DE VIDA 📄', C.ink, C.bla]],
  perfil: [['LUEGO ARREGLA', C.ink, C.bla], ['TU PERFIL ✍️', C.azu, C.bla]],
  empleo: [['BUSCA TRABAJO', C.ver, C.ink], ['Y SE POSTULA 🎯', C.ink, C.bla]],
  posts: [['TE DEJA LOS POSTS', C.ama, C.ink], ['PROGRAMADOS 📅', C.ink, C.bla]],
  sirve: [['¿PARA QUIÉN ES?', C.nar, C.ink], ['PARA TI 👇', C.ink, C.bla]],
  cta: [['COMENTA', C.ink, C.bla], ['«LINKEDIN» 💬', C.ver, C.ink]],
}
const SY = 310 // arriba del escenario

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ c = C.ink, size = 40, w = 700, children, style }) => <div style={{ fontFamily: SANS, fontWeight: w, fontSize: size, color: c, lineHeight: 1.1, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Card = ({ children, style }) => <div style={{ background: C.bla, border: BORDE, borderRadius: 12, boxShadow: SOMBRA, color: C.ink, ...style }}>{children}</div>
const Pill = ({ children, bg = C.ama, c = C.ink, size = 34, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '6px 26px', borderRadius: 8, border: BORDE, boxShadow: `5px 5px 0 ${C.ink}`, whiteSpace: 'nowrap', ...style }}>{children}</div>
const Pop = ({ t, t0, dx = 0, dy = 40, children, style }) => {
  const q = pr(t, t0, 0.4, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ opacity: clamp(q * 3), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.85 + 0.15 * q})`, ...style }}>{children}</div>
}
const LI = ({ size = 120, style }) => <div style={{ width: size, height: size, borderRadius: 10, background: C.azu, border: BORDE, boxShadow: `6px 6px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}><T c="#fff" size={size * 0.62} style={{ letterSpacing: -2, paddingBottom: size * 0.04 }}>in</T></div>
const Check = ({ ok, size = 56 }) => <div style={{ width: size, height: size, borderRadius: '50%', background: ok ? C.ver : '#e6e9ef', border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T size={size * 0.6} c={C.ink}>{ok ? '✓' : ''}</T></div>
const Barra = ({ w, h = 18, c = '#cfd6e2', k = 1, style }) => <div style={{ width: w * k, height: h, borderRadius: 9, background: c, ...style }} />
const tipo = (txt, t, t0, cps = 40) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const Confeti = ({ t, t0, n = 34, x = 540, y = 600 }) => {
  const d = clamp((t - t0) / 1.3)
  if (t < t0 || d >= 1) return null
  return Array.from({ length: n }, (_, i) => {
    const a = rnd(i, 3) * Math.PI * 2, r = 120 + rnd(i, 4) * 460
    return <Abs key={i} x={x + Math.cos(a) * r * out3(d)} y={y + Math.sin(a) * r * out3(d) * 0.7 + 240 * d * d} o={1 - d} r={d * 540}><div style={{ width: 24, height: 38, borderRadius: 6, border: `3px solid ${C.ink}`, background: [C.cel, C.ver, C.nar, C.ama, C.bla][i % 5] }} /></Abs>
  })
}
const Sello = ({ t, t0, x, y, r = -6, bg = C.ver, c = C.ink, size = 96, children }) => {
  if (t < t0 - 0.05) return null
  const q = clamp((t - t0 + 0.05) / 0.3)
  return <Abs x={x} y={y} o={clamp(q * 4)} s={2.6 - 1.6 * outB(q)} r={r}><span style={{ display: 'inline-block', border: `10px solid ${C.ink}`, background: bg, borderRadius: 18, padding: '4px 40px', boxShadow: SOMBRA }}><T size={size} c={c} style={{ letterSpacing: 4, whiteSpace: 'nowrap' }}>{children}</T></span></Abs>
}

/* ───────────── cursor de Claude ───────────── */
// pts: [[t, x, y, clic?]] — se interpola con suavizado y marca los clics con ondas
const Cursor = ({ t, pts, o = 1 }) => {
  if (!pts.length || t < pts[0][0] - 0.2) return null
  let i = pts.findIndex((p) => p[0] > t)
  if (i < 0) i = pts.length
  const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i)]
  const k = a === b ? 1 : io3(clamp((t - a[0]) / (b[0] - a[0])))
  const x = a[1] + (b[1] - a[1]) * k, y = a[2] + (b[2] - a[2]) * k
  const entra = pr(t, pts[0][0] - 0.2, 0.3, outB)
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, zIndex: 40, opacity: o * clamp(entra * 3), pointerEvents: 'none' }}>
      {pts.filter((p) => p[3] && t >= p[0] && t < p[0] + 0.5).map((p, j) => { const d = (t - p[0]) / 0.5; return <div key={j} style={{ position: 'absolute', left: p[1] - 40 * d - 8, top: p[2] - 40 * d - 8, width: 16 + 80 * d, height: 16 + 80 * d, borderRadius: '50%', border: `6px solid ${C.nar}`, opacity: 1 - d }} /> })}
      <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${entra})` }}>
        <svg width="62" height="78" viewBox="0 0 62 78" style={{ filter: 'drop-shadow(4px 5px 0 rgba(17,17,17,.9))' }}><path d="M4 4 L4 62 L19 48 L30 74 L41 69 L30 44 L52 44 Z" fill={C.cla} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" /></svg>
        <div style={{ position: 'absolute', left: 44, top: 56 }}><Pill size={22} bg={C.cla} c="#fff" style={{ padding: '2px 14px', boxShadow: `3px 3px 0 ${C.ink}`, borderWidth: 3 }}>Claude</Pill></div>
      </div>
    </div>
  )
}

/* ───────────── ventana de navegador ───────────── */
const Ventana = ({ x, y, w, h, tab = 'LinkedIn', url = 'linkedin.com/in/nicolaspuerta', glow = 0, o = 1, s = 1, children }) => (
  <Abs x={x} y={y} o={o} s={s} origen="center top" style={{ width: w, height: h }}>
    <div style={{ width: w, height: h, background: '#fff', border: BORDE, borderRadius: 14, boxShadow: glow > 0 ? `0 0 0 ${8 * glow}px ${C.nar}, ${SOMBRA}` : SOMBRA, overflow: 'hidden', color: C.ink, position: 'relative' }}>
      <div style={{ background: '#d5dae3', borderBottom: BORDE, height: 64, padding: '12px 16px 0', display: 'flex', alignItems: 'flex-end', gap: 14 }}>
        <div style={{ display: 'flex', gap: 8, alignSelf: 'center', marginBottom: 10 }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: '50%', background: c }} />)}</div>
        <div style={{ background: '#fff', borderRadius: '12px 12px 0 0', border: `3px solid ${C.ink}`, borderBottom: 'none', padding: '6px 22px', display: 'flex', alignItems: 'center', gap: 10 }}><div style={{ width: 22, height: 22, borderRadius: 5, background: C.azu }} /><T size={24} w={500}>{tab}</T></div>
      </div>
      <div style={{ height: 60, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 16, background: '#f3f5f9' }}>
        <T size={30} c={C.gri}>‹ › ⟳</T><div style={{ flex: 1, background: '#fff', border: `3px solid ${C.ink}`, borderRadius: 30, padding: '2px 22px' }}><T size={26} w={500} c={C.gri}>🔒 {url}</T></div>
      </div>
      <div style={{ position: 'relative', height: h - 124 }}>{children}</div>
    </div>
  </Abs>
)

/* ───────────── escenas (coordenadas locales 1080×1380) ───────────── */
const Claude = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.1, 0.55, outB), q2 = pr(t, s0 + 0.5, 0.5, outB), hit = pr(t, h.cla - 0.1, 0.4, outB), g = clamp((t - h.chr + 0.15) / 0.4)
  const pts = [[h.chr - 0.2, 760, 1130], [h.chr + 0.5, 360, 585, true], [h.tra + 0.5, 560, 690], [h.tra + 1.1, 700, 760, true], [h.har + 0.5, 520, 900]]
  return (
    <>
      <Abs x={330} y={30} o={clamp(q * 3)} s={0.4 + 0.6 * q} r={(1 - q) * -20}>
        <div style={{ position: 'relative', width: 420, height: 420, background: C.cla, border: `8px solid ${C.ink}`, borderRadius: 60, boxShadow: `14px 14px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <T size={340} c="#fff" style={{ lineHeight: 1, transform: `rotate(${(t - s0) * 18}deg) scale(${1 + 0.04 * Math.sin(t * 5)})`, marginTop: 20 }}>✦</T>
          {t >= h.cla - 0.1 && [0, 0.4].map((d, i) => { const e = clamp((((t - h.cla) * 1.4 + d) % 1.1) / 1.1); return <div key={i} style={{ position: 'absolute', inset: -e * 70, borderRadius: 60 + e * 40, border: `6px solid ${C.cla}`, opacity: (1 - e) * 0.7 }} /> })}
        </div>
      </Abs>
      <Abs x={0} y={480} o={clamp(hit * 3)} s={0.7 + 0.3 * hit} style={{ width: 1080, textAlign: 'center' }}><T size={110} style={{ letterSpacing: -2 }}>Claude</T></Abs>
      {/* cable de datos */}
      {t >= s0 + 0.9 && <div style={{ position: 'absolute', left: 536, top: 610, width: 10, height: 130, background: C.ink, opacity: clamp((t - s0 - 0.9) / 0.2) }}>{Array.from({ length: 4 }, (_, i) => <div key={i} style={{ position: 'absolute', left: -9, top: ((t * 1.3 + i / 4) % 1) * 130 - 14, width: 28, height: 28, borderRadius: '50%', background: C.nar, border: `4px solid ${C.ink}` }} />)}</div>}
      <Ventana x={70} y={750} w={940} h={560} tab="LinkedIn · Chrome" glow={g * (0.5 + 0.5 * Math.sin(t * 8))} o={clamp(q2 * 3)} s={0.9 + 0.1 * q2}>
        <div style={{ padding: 30 }}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><div style={{ width: 120, height: 120, borderRadius: '50%', background: '#dbe5f1', border: BORDE }} /><div><Barra w={360} h={26} c="#b6c3d6" /><Barra w={260} h={18} style={{ marginTop: 14 }} /></div></div>
          <Barra w={820} h={16} style={{ marginTop: 40 }} /><Barra w={700} h={16} style={{ marginTop: 16 }} /><Barra w={760} h={16} style={{ marginTop: 16 }} />
          <div style={{ display: 'flex', gap: 16, marginTop: 36 }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 110, borderRadius: 10, border: `3px solid ${C.ink}`, background: C.sua }} />)}</div>
        </div>
      </Ventana>
      {t >= h.chr - 0.1 && <Abs x={250} y={1330} o={clamp((t - h.chr + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.chr + 0.1) / 0.4))} r={-3}><Pill size={42} bg={C.ama}>🖱️ USA TU NAVEGADOR</Pill></Abs>}
      <Cursor t={t} pts={pts} />
    </>
  )
}

const Seguro = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.1, 0.5, outB), ab = pr(t, h.abi - 0.1, 0.4, outB), cr = clamp((t - h.con) / 0.4)
  const pts = [[s0 + 0.3, 900, 120], [h.lin + 0.4, 640, 330, true], [h.con - 0.3, 600, 980], [h.con + 0.1, 880, 1090, true]]
  return (
    <>
      <Ventana x={70} y={30} w={940} h={760} tab="LinkedIn" o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <div style={{ padding: 30 }}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><div style={{ width: 130, height: 130, borderRadius: '50%', background: '#dbe5f1', border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={80}>🧑‍💻</Emo></div><div><T size={46}>Nicolás Puerta</T><T size={28} c={C.gri} w={500} style={{ marginTop: 8 }}>Fundador de niova.ia</T></div></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 36 }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 120, borderRadius: 10, border: `3px solid ${C.ink}`, background: C.sua }} />)}</div>
          <Barra w={820} h={16} style={{ marginTop: 34 }} /><Barra w={640} h={16} style={{ marginTop: 16 }} />
        </div>
        {t >= h.abi - 0.1 && <Abs x={560} y={20} o={clamp(ab * 3)} s={0.6 + 0.4 * ab} r={3}><Pill size={32} bg={C.ver}>● SESIÓN ABIERTA</Pill></Abs>}
      </Ventana>
      <Pop t={t} t0={h.lin + 0.2} dy={80} style={{ position: 'absolute', left: 90, top: 860 }}>
        <Card style={{ width: 900, height: 250, padding: '24px 34px' }}>
          <T size={30} c={C.gri} w={500} style={{ letterSpacing: 3 }}>CONTRASEÑA</T>
          <div style={{ marginTop: 14, height: 100, borderRadius: 10, border: `4px solid ${cr > 0 ? C.roj : C.ink}`, background: C.sua, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 24 }}>
            <T size={60} c={C.gri} style={{ letterSpacing: 10, opacity: 1 - cr }}>••••••••</T>
            <Emo size={64} style={{ marginLeft: 'auto', transform: `scale(${1 + 0.15 * Math.sin(t * 9) * (1 - cr)})` }}>🔒</Emo>
          </div>
        </Card>
      </Pop>
      {t >= h.con - 0.05 && <div style={{ position: 'absolute', left: 90, top: 940, width: 900, height: 14, background: C.roj, border: `3px solid ${C.ink}`, transform: `scaleX(${out3(cr)})`, transformOrigin: 'left', zIndex: 5 }} />}
      <Sello t={t} t0={h.con + 0.1} x={80} y={1170} bg="#fff" c={C.roj} size={84}>🚫 NUNCA LA VE</Sello>
      <Abs x={110} y={1330} o={clamp(pr(t, h.abi + 0.6, 0.4, outB) * 3)} s={0.8 + 0.2 * pr(t, h.abi + 0.6, 0.4, outB)}><Pill size={34} bg={C.ama}>👀 TÚ LO VES TODO EN PANTALLA</Pill></Abs>
      <Cursor t={t} pts={pts} />
    </>
  )
}

const TAGS = [['💼', 'Trabajos'], ['🗓️', 'Fechas'], ['🎓', 'Estudios'], ['🌎', 'Idiomas'], ['🚀', 'Proyectos']]
const Cv = ({ t, s0, h }) => {
  const q = pr(t, h.hoj - 0.2, 0.5, outB), scan = clamp((t - h.lee) / 1.6), prog = clamp((t - h.lee) / 2.2)
  return (
    <>
      <Abs x={50} y={30} o={clamp(q * 3)} s={0.8 + 0.2 * q} r={(1 - q) * -8}>
        <div style={{ position: 'relative', width: 500, height: 740, background: '#fff', border: BORDE, borderRadius: 10, boxShadow: SOMBRA, padding: '34px 36px', overflow: 'hidden' }}>
          <T size={44}>Hoja de vida</T><Barra w={240} h={14} style={{ marginTop: 10 }} c={C.cel} />
          {Array.from({ length: 13 }, (_, i) => <Barra key={i} w={i % 4 === 3 ? 200 : 420 - (i % 3) * 50} h={14} style={{ marginTop: i % 4 === 0 ? 30 : 14 }} c={t > h.lee + scan * 0.1 + i * 0.1 ? '#ffe08a' : '#cfd6e2'} />)}
          {t >= h.lee && scan < 1 && <div style={{ position: 'absolute', left: 0, top: 80 + scan * 640, width: 500, height: 10, background: C.nar, boxShadow: `0 0 24px 8px rgba(255,106,0,.55)` }} />}
        </div>
      </Abs>
      {TAGS.map(([em, n], i) => {
        const ts = h.lee + 0.6 + i * 0.35, a = pr(t, ts, 0.4, outB)
        return t >= ts ? <Abs key={i} x={590} y={50 + i * 150} o={clamp(a * 3)} s={0.7 + 0.3 * a} style={{ transform: `translateX(${(1 - a) * 220}px)` }}><div style={{ width: 440, height: 120, background: '#fff', border: BORDE, borderRadius: 10, boxShadow: `6px 6px 0 ${C.ink}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px' }}><Emo size={56}>{em}</Emo><T size={42} style={{ flex: 1 }}>{n}</T><Check ok size={52} /></div></Abs> : null
      })}
      <Pop t={t} t0={h.lee - 0.1} style={{ position: 'absolute', left: 50, top: 820 }}>
        <Card style={{ width: 980, height: 160, padding: '22px 34px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><div style={{ width: 56, height: 56, borderRadius: 10, background: C.cla, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={40} c="#fff">✦</T></div><T size={38}>{prog < 1 ? 'Claude está leyendo…' : 'Lectura completa ✓'}</T><T size={38} c={C.azu} style={{ marginLeft: 'auto' }}>{Math.round(prog * 100)}%</T></div>
          <div style={{ marginTop: 16, height: 26, borderRadius: 13, background: '#e6e9ef', border: `4px solid ${C.ink}`, overflow: 'hidden' }}><div style={{ width: `${prog * 100}%`, height: '100%', background: prog < 1 ? C.azu : C.ver }} /></div>
        </Card>
      </Pop>
      <Sello t={t} t0={h.inv} x={140} y={1080} bg={C.ama} size={100} r={-5}>0 INVENTOS ✓</Sello>
      <Pop t={t} t0={h.inv + 0.6} style={{ position: 'absolute', left: 190, top: 1250 }}><Pill size={36} bg="#fff">📌 TODO SALE DE TU HOJA</Pill></Pop>
    </>
  )
}

const SKILLS = ['Inteligencia artificial', 'Automatización', 'Meta Ads', 'Publicidad', 'Marketing digital', 'Contenido']
const Perfil = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB)
  const t1 = h.arr - 0.1, t2 = h.des - 0.35, t3 = h.exp - 0.45, t4 = h.apt - 1.15
  const act = (a, b) => t >= a && t < b
  const out = (a, b) => `4px solid ${act(a, b) ? C.nar : C.ink}`
  const nSk = Math.min(92, Math.floor(clamp((t - t4) / 1.2) * 92))
  const TIT = 'Fundador de niova.ia | Automatizo empresas con IA'
  const pts = [[s0 + 0.4, 800, 50], [t1 + 0.2, 560, 372], [t2 + 0.1, 400, 590], [t3 + 0.1, 380, 905], [t4 + 0.1, 520, 1190], [h.apt + 0.4, 800, 1240]]
  return (
    <>
      <Abs x={40} y={10} o={clamp(q * 3)} s={0.92 + 0.08 * q} origen="center top">
        <Card style={{ width: 1000, height: 1340, padding: 0, overflow: 'hidden' }}>
          <div style={{ height: 190, background: 'linear-gradient(120deg, #0a66c2, #4da3ff 60%, #9fd0ff)', borderBottom: BORDE }} />
          <div style={{ padding: '0 40px', position: 'relative' }}>
            <div style={{ marginTop: -80, width: 160, height: 160, borderRadius: '50%', background: '#dbe5f1', border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={96}>🧑‍💻</Emo></div>
            <T size={50} style={{ marginTop: 10 }}>Nicolás Puerta</T>
            {/* titular */}
            <div style={{ marginTop: 12, minHeight: 92, borderRadius: 10, border: out(t1, t1 + 1.0), background: t >= t1 ? '#fff' : C.sua, padding: '10px 20px' }}>
              {t < t1 ? <T size={30} c="#9aa6b8" w={500}>Escribe tu titular…</T> : <T size={32} w={500}>{tipo(TIT, t, t1, 52)}{act(t1, t1 + 1.0) && '▌'}</T>}
            </div>
            {t >= h.tit - 0.05 && <Abs x={640} y={150} o={clamp((t - h.tit) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - h.tit) / 0.3))}><Pill size={26} bg={C.ver} style={{ padding: '2px 18px', borderWidth: 4 }}>✓ TITULAR</Pill></Abs>}
            {/* acerca de */}
            <div style={{ marginTop: 22, borderRadius: 10, border: out(t2, t2 + 1.0), padding: '16px 24px', background: t >= t2 ? '#fff' : C.sua }}>
              <T size={30} c={C.azu}>Acerca de</T>
              {[620, 700, 560, 460].map((w, i) => <Barra key={i} w={w + 160} h={16} k={clamp((t - t2 - 0.1 - i * 0.18) / 0.4)} style={{ marginTop: 14 }} c={t >= t2 ? C.cel : '#cfd6e2'} />)}
              {t >= h.des - 0.05 && <Abs x={640} y={-22} o={clamp((t - h.des) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - h.des) / 0.3))}><Pill size={26} bg={C.ver} style={{ padding: '2px 18px', borderWidth: 4 }}>✓ DESCRIPCIÓN</Pill></Abs>}
            </div>
            {/* experiencia */}
            <div style={{ marginTop: 22, borderRadius: 10, border: out(t3, t3 + 1.3), padding: '16px 24px', background: t >= t3 ? '#fff' : C.sua, position: 'relative' }}>
              <T size={30} c={C.azu}>Experiencia</T>
              {[['Fundador · niova.ia', 0], ['', 1], ['', 2]].map(([n, i]) => { const k = clamp((t - t3 - 0.1 - i * 0.3) / 0.35); return <div key={i} style={{ display: 'flex', gap: 18, marginTop: 14, alignItems: 'center', opacity: t >= t3 ? k : 1 }}><div style={{ width: 60, height: 60, borderRadius: 10, background: [C.ink, C.nar, C.cel][i], border: `3px solid ${C.ink}`, flexShrink: 0 }} /><div style={{ flex: 1 }}>{n ? <T size={30}>{n}</T> : <Barra w={300} h={20} c="#b6c3d6" />}<Barra w={560 - i * 80} h={14} style={{ marginTop: 10 }} c={t >= t3 ? '#9fd0ff' : '#cfd6e2'} /></div></div> })}
              {t >= h.exp - 0.05 && <Abs x={640} y={-22} o={clamp((t - h.exp) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - h.exp) / 0.3))}><Pill size={26} bg={C.ver} style={{ padding: '2px 18px', borderWidth: 4 }}>✓ EXPERIENCIA</Pill></Abs>}
            </div>
            {/* aptitudes */}
            <div style={{ marginTop: 22, borderRadius: 10, border: out(t4, h.apt + 0.8), padding: '16px 24px', background: t >= t4 ? '#fff' : C.sua, position: 'relative' }}>
              <T size={30} c={C.azu}>Aptitudes</T>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
                {SKILLS.map((n, i) => { const k = pr(t, t4 + 0.2 + i * 0.16, 0.3, outB); return t >= t4 + 0.2 + i * 0.16 ? <div key={n} style={{ opacity: clamp(k * 3), transform: `scale(${0.6 + 0.4 * k})` }}><Pill size={26} bg={[C.ama, C.cel, C.ver, C.nar, C.ama, C.cel][i]} style={{ padding: '2px 18px', borderWidth: 4, boxShadow: `3px 3px 0 ${C.ink}` }}>{n}</Pill></div> : null })}
                {t >= t4 + 1.2 && <Pill size={26} bg="#fff" style={{ padding: '2px 18px', borderWidth: 4, boxShadow: `3px 3px 0 ${C.ink}` }}>+ {Math.max(0, nSk - 6)} más</Pill>}
              </div>
            </div>
          </div>
        </Card>
      </Abs>
      {t >= t4 && <Abs x={720} y={880} o={clamp((t - t4) / 0.25)} s={0.8 + 0.2 * outB(clamp((t - t4) / 0.4)) + (t > h.apt && t < h.apt + 0.3 ? 0.12 : 0)} r={4} style={{ zIndex: 20 }}>
        <div style={{ background: C.ink, color: C.ama, border: `6px solid ${C.ink}`, borderRadius: 14, padding: '2px 30px', boxShadow: `8px 8px 0 ${C.cel}` }}><T size={104} c={C.ama} style={{ textAlign: 'center' }}>{nSk >= 92 ? '90+' : nSk}</T><T size={30} c="#fff" w={500} style={{ textAlign: 'center', marginTop: -6, paddingBottom: 8 }}>aptitudes</T></div>
      </Abs>}
      <Cursor t={t} pts={pts} />
    </>
  )
}

const OFERTAS = [['AI', 'Especialista en IA', 'Remoto', 1], ['MK', 'Marketing digital', 'Remoto', 1], ['10', 'Gerente · 10 años de experiencia', 'Pide mucha experiencia', 0], ['C1', 'Analista · inglés C1', 'Inglés avanzado', 0], ['MB', 'Media buyer', 'Remoto', 1]]
const Empleo = ({ t, s0, h }) => {
  const f1 = t < h.pos - 0.1, f2 = t >= h.pos - 0.1 && t < h.sab - 0.2, f3 = t >= h.sab - 0.2
  const BUSQ = 'Remoto · IA · Marketing'
  const sal = (a) => pr(t, a, 0.3, io3)
  const CARTA = "Dear Hiring Team, I'm excited to apply for this role. My experience in AI and digital marketing"
  const pts = f1 ? [[s0 + 0.3, 850, 90], [h.tra + 0.2, 420, 110, true], [h.van, 800, 520], [h.van + 0.5, 800, 880, true]] : f2 ? [[h.pos, 700, 300], [h.pos + 0.5, 500, 420, true], [h.car, 520, 640, true], [h.ing + 0.5, 800, 760]] : [[h.sab, 780, 960], [h.pre, 840, 1090, true]]
  return (
    <>
      {f1 && <div style={{ opacity: 1 - sal(h.pos - 0.35) }}>
        <Pop t={t} t0={s0 + 0.1} style={{ position: 'absolute', left: 40, top: 20 }}>
          <Card style={{ width: 1000, height: 150, padding: '0 34px', display: 'flex', alignItems: 'center', gap: 20 }}>
            <Emo size={60}>🔎</Emo><T size={44} w={700}>{tipo(BUSQ, t, s0 + 0.35, 24)}{t < s0 + 1.3 && '▌'}</T>
          </Card>
        </Pop>
        {OFERTAS.map(([lg, n, tg, ok], i) => {
          const ts = h.tra + 0.1 + i * 0.28, a = pr(t, ts, 0.4, outB), ju = t >= h.van + 0.1 + i * 0.12
          return t >= ts ? (
            <Abs key={i} x={40} y={200 + i * 225} o={clamp(a * 3)} style={{ transform: `translateX(${(1 - a) * 300}px)`, width: 1000 }}>
              <div style={{ height: 200, background: ju ? (ok ? '#bbf7d0' : '#e6e9ef') : '#fff', border: BORDE, borderRadius: 12, boxShadow: `7px 7px 0 ${C.ink}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', opacity: ju && !ok ? 0.65 : 1 }}>
                <div style={{ width: 100, height: 100, borderRadius: 10, background: [C.azu, C.nar, C.ink, C.gri, C.ver][i], border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={40} c="#fff">{lg}</T></div>
                <div style={{ flex: 1 }}><T size={40} style={{ textDecoration: ju && !ok ? 'line-through' : 'none' }}>{n}</T><T size={30} c={ok ? C.azu : C.roj} w={500} style={{ marginTop: 8 }}>{tg}</T></div>
                {ju && <div style={{ transform: `scale(${0.4 + 0.6 * outB(clamp((t - h.van - 0.1 - i * 0.12) / 0.3))})` }}>{ok ? <Check ok size={84} /> : <div style={{ width: 84, height: 84, borderRadius: '50%', background: C.roj, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={52} c="#fff">✕</T></div>}</div>}
              </div>
            </Abs>
          ) : null
        })}
        {t >= h.van && <Abs x={620} y={1210} o={clamp((t - h.van) / 0.25)} s={0.6 + 0.4 * outB(clamp((t - h.van) / 0.4))} r={-3}><Pill size={44} bg={C.ver}>3 VAN CONTIGO ✓</Pill></Abs>}
      </div>}
      {f2 && <div style={{ opacity: pr(t, h.pos - 0.1, 0.3, io3) }}>
        <Ventana x={50} y={20} w={980} h={1100} tab="Solicitud sencilla" url="linkedin.com/jobs/apply" s={0.95 + 0.05 * pr(t, h.pos - 0.1, 0.4, outB)}>
          <div style={{ padding: '26px 34px' }}>
            <T size={40}>Solicitud sencilla</T>
            {[['Nombre', 'Nicolás Puerta'], ['Correo', 'tu@correo.com'], ['Teléfono', '+57 300 000 0000']].map(([n, v], i) => { const ts = h.pos + 0.2 + i * 0.35; return <div key={n} style={{ marginTop: 18 }}><T size={24} c={C.azu}>{n}</T><div style={{ marginTop: 4, height: 70, borderRadius: 10, border: `3px solid ${C.ink}`, background: C.sua, padding: '0 20px', display: 'flex', alignItems: 'center' }}><T size={32} w={500}>{tipo(v, t, ts, 40)}</T>{t >= ts + 0.5 && <T size={36} c={C.ver} style={{ marginLeft: 'auto' }}>✓</T>}</div></div> })}
            <T size={24} c={C.azu} style={{ marginTop: 20 }}>Carta de presentación</T>
            <div style={{ marginTop: 4, height: 330, borderRadius: 10, border: `4px solid ${t >= h.car - 0.2 && t < h.ing + 1 ? C.nar : C.ink}`, background: '#fff', padding: '16px 22px' }}><T size={32} w={500} style={{ lineHeight: 1.3 }}>{tipo(CARTA, t, h.car - 0.1, 42)}{t < h.ing + 0.8 && '▌'}</T></div>
            <Sello t={t} t0={h.ing} x={500} y={900} bg={C.ama} size={56} r={-6}>🇺🇸 EN INGLÉS</Sello>
          </div>
        </Ventana>
        <Abs x={60} y={1160} o={clamp(pr(t, h.pos + 1.1, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(t, h.pos + 1.1, 0.4, outB)}><Pill size={40} bg={C.ink} c="#fff">📨 UNA CARTA POR EMPRESA</Pill></Abs>
      </div>}
      {f3 && <div style={{ opacity: pr(t, h.sab - 0.2, 0.3, io3) }}>
        <Ventana x={50} y={20} w={980} h={700} tab="Solicitud sencilla" url="linkedin.com/jobs/apply">
          <div style={{ padding: '26px 34px' }}>
            <T size={40}>Preguntas adicionales</T>
            <T size={26} c={C.azu} style={{ marginTop: 22 }}>Fecha de grado del colegio</T>
            <div style={{ marginTop: 6, height: 80, borderRadius: 10, border: `5px solid ${C.roj}`, background: '#fff0f1', padding: '0 20px', display: 'flex', alignItems: 'center' }}><T size={34} c={C.roj}>? ? / ? ? / ? ? ? ?</T></div>
            <T size={26} c={C.azu} style={{ marginTop: 22 }}>Video de presentación</T>
            <div style={{ marginTop: 6, height: 80, borderRadius: 10, border: `5px solid ${C.roj}`, background: '#fff0f1', padding: '0 20px', display: 'flex', alignItems: 'center' }}><T size={34} c={C.roj}>🎥 Falta un video</T></div>
          </div>
        </Ventana>
        <Abs x={60} y={780} o={clamp(pr(t, h.sab, 0.4, outB) * 3)} s={0.6 + 0.4 * pr(t, h.sab, 0.4, outB)}>
          <div style={{ width: 960, background: '#fff', border: BORDE, borderRadius: 12, boxShadow: SOMBRA, padding: '24px 30px', display: 'flex', gap: 24, alignItems: 'center' }}>
            <div style={{ width: 100, height: 100, borderRadius: 10, background: C.cla, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T size={70} c="#fff">✦</T></div>
            <div><T size={40}>✋ Me detengo. Esto no está en tu hoja de vida.</T><T size={34} c={C.azu} style={{ marginTop: 10 }}>{t >= h.pre ? '¿Cuál es tu fecha de grado?' : '…'}</T></div>
          </div>
        </Abs>
        <Sello t={t} t0={h.pre + 0.15} x={150} y={1050} bg={C.ver} size={72} r={-4}>NO INVENTA, PREGUNTA</Sello>
      </div>}
      <Cursor t={t} pts={pts} />
    </>
  )
}

const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']
const Posts = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.1, 0.5, outB), cae = [1, 3, 4].map((d, i) => ({ d, ts: h.pos + 0.1 + i * 0.5 }))
  return (
    <>
      <Abs x={50} y={20} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <Card style={{ width: 980, height: 560, padding: '28px 34px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><div style={{ width: 90, height: 90, borderRadius: '50%', background: '#dbe5f1', border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={56}>🧑‍💻</Emo></div><div><T size={40}>Nicolás Puerta</T><T size={26} c={C.gri} w={500}>Nuevo post · borrador</T></div><LI size={70} style={{ marginLeft: 'auto' }} /></div>
          {[820, 780, 700].map((w, i) => <Barra key={i} w={w} h={20} k={clamp((t - s0 - 0.3 - i * 0.25) / 0.5)} style={{ marginTop: 22 }} c="#b6c3d6" />)}
          <div style={{ marginTop: 26, height: 190, borderRadius: 10, border: `4px solid ${C.ink}`, background: 'linear-gradient(120deg, #0a66c2, #4da3ff)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={64} c="#fff">Mi historia ✍️</T></div>
        </Card>
      </Abs>
      <div style={{ position: 'absolute', left: 50, top: 640, width: 980 }}>
        <Pop t={t} t0={h.pos - 0.1}>
          <Card style={{ width: 980, height: 560, padding: '22px 22px' }}>
            <T size={30} c={C.gri} w={500} style={{ letterSpacing: 3 }}>SEMANA PROGRAMADA</T>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, marginTop: 14 }}>
              {DIAS.map((d, i) => { const c = cae.find((x) => x.d === i); const k = c ? pr(t, c.ts, 0.4, outB) : 0; const ok = c && t >= h.pro + 0.15 * cae.indexOf(c) + 0.2; return (
                <div key={d} style={{ height: 380, borderRadius: 10, border: `3px solid ${C.ink}`, background: c && k > 0 ? '#e8f2ff' : C.sua, position: 'relative', overflow: 'hidden' }}>
                  <T size={32} style={{ textAlign: 'center', marginTop: 10 }}>{d}</T>
                  {c && t >= c.ts && <Abs x={6} y={70 + (1 - k) * -260} o={clamp(k * 3)} style={{ width: 118 }}><div style={{ background: ok ? C.ver : C.ama, border: `3px solid ${C.ink}`, borderRadius: 8, padding: '8px 6px', textAlign: 'center' }}><Emo size={40}>{ok ? '✅' : '⏰'}</Emo><T size={22}>9:00</T><T size={20} w={500}>{ok ? 'Listo' : 'Post'}</T></div></Abs>}
                </div>
              ) })}
            </div>
          </Card>
        </Pop>
      </div>
      {t >= h.pro && <Abs x={160} y={1250} o={clamp((t - h.pro) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.pro) / 0.4))} r={-3}><Pill size={48} bg={C.ink} c={C.ama}>📅 TODA LA SEMANA LISTA</Pill></Abs>}
    </>
  )
}

const SIRVE = [['💼', 'Buscas trabajo', C.ama, 'tra'], ['🎯', 'Quieres que te encuentren clientes', C.cel, 'cli'], ['😴', 'Nunca te dio tiempo de arreglar tu perfil', C.nar, 'per']]
const Sirve = ({ t, s0, h }) => (
  <>
    {SIRVE.map(([em, n, bg, k], i) => {
      const ts = h[k] - 0.5, a = pr(t, ts, 0.5, outB)
      return t >= ts ? (
        <Abs key={i} x={50} y={40 + i * 400} o={clamp(a * 3)} style={{ width: 980, transform: `translateX(${(1 - a) * (i % 2 ? 400 : -400)}px) rotate(${(i % 2 ? 1 : -1) * 1.2}deg)` }}>
          <div style={{ height: 350, background: bg, border: `7px solid ${C.ink}`, borderRadius: 16, boxShadow: `12px 12px 0 ${C.ink}`, display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px' }}>
            <Emo size={170} style={{ transform: `scale(${1 + 0.07 * Math.sin(t * 5 + i)})` }}>{em}</Emo>
            <T size={74} c={C.ink} style={{ lineHeight: 1.12 }}>{n}</T>
          </div>
        </Abs>
      ) : null
    })}
    {t >= h.per + 0.4 && <Abs x={700} y={1260} o={clamp((t - h.per - 0.4) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.per - 0.4) / 0.4))}><Emo size={110} style={{ transform: `translateY(${Math.sin(t * 8) * 10}px)` }}>🙋‍♂️</Emo></Abs>}
  </>
)

const Cta = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.1, 0.5, outB), env = t >= h.exp - 0.3, escr = tipo('LinkedIn', t, h.lin - 0.05, 12)
  const pts = [[s0 + 0.4, 880, 120], [h.lin + 0.2, 380, 320], [h.exp - 0.35, 905, 330, true]]
  return (
    <>
      <Abs x={40} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 1000, height: 560, padding: '30px 36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}><div style={{ width: 100, height: 100, borderRadius: '50%', background: '#dbe5f1', border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={60}>🧑‍💻</Emo></div><div><T size={40}>Tú</T><T size={26} c={C.gri} w={500}>Comentario público</T></div><Emo size={70} style={{ marginLeft: 'auto' }}>💬</Emo></div>
          <div style={{ marginTop: 28, height: 130, borderRadius: 10, border: `4px solid ${C.nar}`, background: '#fff', padding: '0 26px', display: 'flex', alignItems: 'center' }}><T size={64}>{escr}{!env && '▌'}</T></div>
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}><div style={{ transform: `scale(${env && t < h.exp - 0.15 ? 0.9 : 1})` }}><Pill size={44} bg={env ? C.ver : C.azu} c={env ? C.ink : '#fff'}>{env ? '✓ Enviado' : 'Comentar'}</Pill></div></div>
          {env && Array.from({ length: 8 }, (_, i) => { const d = clamp((t - h.exp + 0.3) / 1.4); return <Abs key={i} x={620 + (rnd(i, 1) - 0.5) * 360} y={430 - d * 360} o={1 - d} s={0.8 + rnd(i, 2) * 0.8}><Emo size={60}>{['❤️', '🔥', '👏'][i % 3]}</Emo></Abs> })}
        </Card>
      </Abs>
      <Pop t={t} t0={h.exp - 0.5} dy={80} style={{ position: 'absolute', left: 40, top: 650, width: 1000 }}>
        <div style={{ background: C.ink, border: `7px solid ${C.ink}`, borderRadius: 16, boxShadow: `12px 12px 0 ${C.nar}`, padding: '24px 40px', textAlign: 'center' }}>
          <T size={64} c="#fff" w={500}>y te explico</T><T size={84} c={C.ama}>cómo configurarlo 👇</T>
        </div>
      </Pop>
      <Abs x={0} y={1060} o={clamp(pr(t, h.exp, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={64} style={{ letterSpacing: 4 }}>@NICOPUERTA_30</T></Abs>
      <Abs x={440} y={1180} o={clamp(pr(t, h.exp + 0.2, 0.4, outB) * 3)}><LI size={200} style={{ transform: `rotate(${Math.sin(t * 4) * 5}deg) scale(${1 + 0.05 * Math.sin(t * 6)})` }} /></Abs>
      <Confeti t={t} t0={h.exp - 0.3} />
      <Cursor t={t} pts={pts} />
    </>
  )
}

const ESC = { claude: Claude, seguro: Seguro, cv: Cv, perfil: Perfil, empleo: Empleo, posts: Posts, sirve: Sirve, cta: Cta }

/* ───────────── gancho gigante ───────────── */
const Gancho = ({ t, tipo: tp, s0 }) => {
  const L = HOOKS[tp]
  return (
    <div style={{ position: 'absolute', left: 0, top: 50, width: 1080, zIndex: 55 }}>
      {L.map(([txt, bg, col], i) => {
        const ts = s0 + 0.05 + i * 0.18, q = pr(t, ts, 0.45, outB)
        if (t < ts) return null
        return <div key={i} style={{ display: 'flex', justifyContent: 'center', marginBottom: 10, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -120}px) rotate(${(i ? 1.4 : -1.6) + (1 - q) * (i ? 6 : -6)}deg) scale(${0.8 + 0.2 * q})` }}>
          <span style={{ display: 'inline-block', background: bg, color: col, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 ${C.ink}`, borderRadius: 12, padding: '4px 32px', fontFamily: SANS, fontWeight: 700, fontSize: 72, lineHeight: 1.15, whiteSpace: 'nowrap' }}>{txt}</span>
        </div>
      })}
    </div>
  )
}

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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1730, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c="#fff" style={{ whiteSpace: 'nowrap', background: C.ink, padding: '8px 22px', borderRadius: 12, boxShadow: `6px 6px 0 ${C.azu}` }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 8, background: p.k ? C.ama : 'transparent', color: p.k ? C.ink : '#fff', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const FLOT = ['⚡', '⚙️', '💥', '📈', '🔩', '🔥']

export const Linkedin2 = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const gi = E.reduce((a, e, i) => (t >= e.s0 - 0.001 ? i : a), 0)
  const cambio = E.findIndex((x, i) => i > 0 && t >= x.s0 && t < x.s0 + 0.14)
  const flash = cambio >= 0 ? 1 - (t - E[cambio].s0) / 0.14 : 0
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(17,17,17,.09) 2px, transparent 2px), linear-gradient(90deg, rgba(17,17,17,.09) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `0 ${(t * 14) % 60}px` }} />
      <div style={{ position: 'absolute', left: -140, top: 1300 + Math.sin(t * 0.8) * 20, width: 340, height: 340, background: C.cel, border: BORDE, transform: `rotate(${-t * 12}deg)` }} />
      <div style={{ position: 'absolute', right: -110, top: 1480 + Math.cos(t * 0.7) * 20, width: 280, height: 280, background: C.nar, border: BORDE, transform: `rotate(${t * 20}deg)` }} />
      {FLOT.map((em, i) => <Abs key={i} x={rnd(i, 7) * 980} y={300 + ((rnd(i, 8) * 1400 - t * (60 + rnd(i, 9) * 50)) % 1400 + 1400) % 1400} o={0.45} s={0.7 + rnd(i, 10) * 0.5} r={t * 30 + i * 40} style={{ zIndex: 1 }}><Emo size={60}>{em}</Emo></Abs>)}
      {/* barra de progreso */}
      <div style={{ position: 'absolute', left: 40, right: 40, top: 22, display: 'flex', gap: 8, zIndex: 50 }}>
        {E.map((x, i) => <div key={i} style={{ flex: 1, height: 12, borderRadius: 6, background: '#fff', border: `3px solid ${C.ink}`, overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: C.azu }} /></div>)}
      </div>
      {/* ganchos */}
      {E.map((x, i) => {
        const sal = i === E.length - 1 ? 0 : pr(t, x.s1 - 0.2, 0.2, io3)
        return t >= x.s0 && t < x.s1 + 0.05 + (i === E.length - 1 ? 9 : 0) ? <div key={i} style={{ opacity: 1 - sal, transform: `translateY(${sal * -140}px)` }}><Gancho t={t} tipo={x.tipo} s0={x.s0} /></div> : null
      })}
      {/* escenas */}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || (t > x.s1 + 0.35 && i < E.length - 1)) return null
        const sal = i === E.length - 1 ? 0 : pr(t, x.s1 - 0.05, 0.3, io3), emp = 1 + 0.025 * clamp((t - x.s0) / (x.s1 - x.s0))
        return <div key={i} style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 1380, opacity: 1 - sal, transform: `translateY(${sal * 120}px) scale(${emp})`, transformOrigin: 'center top', zIndex: 20 }}><Sc t={t} s0={x.s0} h={x.h} /></div>
      })}
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.5, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
      <div style={{ position: 'absolute', right: 36, bottom: 22, zIndex: 40 }}><T size={24} c={C.ink} w={500} style={{ letterSpacing: 3 }}>@NICOPUERTA_30</T></div>
    </AbsoluteFill>
  )
}
