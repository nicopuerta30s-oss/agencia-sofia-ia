// Diseño «alerta» (anuncio de Facebook 2, solo voz): un error en nómina/seguridad social sale caro. Negro con rojo y amarillo de alerta, cursor interactivo.
// Escenas: error, tipos, tarde, cuesta, revisa, marca, form, chat, cta.
// Zona segura: gancho abajo de los 110 px, escenario escalado 0.82 (termina ~1530) y subtítulos a 1590 para no chocar con la interfaz de Facebook.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-alerta.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { bg: '#17191f', ink: '#000000', azu: '#2f6bff', cel: '#7db4ff', ama: '#ffd400', ver: '#25d366', nar: '#ff7a1a', roj: '#ff3030', bla: '#ffffff', gri: '#5b6577', sua: '#f1f3f7', cla: '#ff3030' }
const BORDE = `5px solid ${C.ink}`
const SOMBRA = `10px 10px 0 #ff3030`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const HOOKS = {
  error: [['UN ERROR PEQUEÑO', C.ama, C.ink], ['PUEDE SALIR CARO 💸', C.roj, C.bla]],
  tipos: [['MULTAS, INTERESES', C.bla, C.ink], ['Y REPROCESOS 🚨', C.roj, C.bla]],
  tarde: [['Y LO PEOR:', C.bla, C.ink], ['SE ENTERAN TARDE ⏰', C.roj, C.bla]],
  cuesta: [['POR NO SABER', C.bla, C.ink], ['CUESTA DEMASIADO 💸', C.ama, C.ink]],
  revisa: [['QUE UN ESPECIALISTA', C.bla, C.ink], ['LO REVISE CADA MES ✅', C.ver, C.ink]],
  marca: [['REVISAMOS', C.bla, C.ink], ['A TIEMPO ✅', C.ver, C.ink]],
  form: [['LLENE EL', C.bla, C.ink], ['FORMULARIO 📝', C.ama, C.ink]],
  chat: [['SIGA HABLANDO', C.bla, C.ink], ['POR WHATSAPP 💬', C.ver, C.ink]],
  cta: [['TOQUE EL BOTÓN', C.bla, C.ink], ['HABLEMOS HOY 💚', C.ama, C.ink]],
}
const SY = 400 // arriba del escenario (escala 0.82)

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


/* ───────────── escenas (coordenadas locales 1080×1380) ───────────── */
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
        <svg width="62" height="78" viewBox="0 0 62 78" style={{ filter: 'drop-shadow(4px 5px 0 rgba(17,17,17,.9))' }}><path d="M4 4 L4 62 L19 48 L30 74 L41 69 L30 44 L52 44 Z" fill={C.ama} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" /></svg>
        <div style={{ position: 'absolute', left: 44, top: 56 }}><Pill size={22} bg={C.ama} c={C.ink} style={{ padding: '2px 14px', boxShadow: `3px 3px 0 ${C.ink}`, borderWidth: 3 }}>Revisor</Pill></div>
      </div>
    </div>
  )
}

const FILAS = [['Empleado 1', '$1.200.000'], ['Empleado 2', '$1.800.000'], ['Empleado 3', '$2.400.000'], ['Empleado 4', '$1.500.000']]
const Error_ = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB), mal = t >= h.err, sh = mal && t < h.err + 0.4 ? Math.sin(t * 80) * 8 * (1 - (t - h.err) / 0.4) : 0
  const pts = [[s0 + 0.3, 880, 120], [h.err - 0.35, 820, 480, true]]
  return (
    <>
      <Abs x={60} y={30} o={clamp(q * 3)} s={0.9 + 0.1 * q} style={{ transform: `translateX(${sh}px)` }}>
        <Card style={{ width: 960, height: 760, overflow: 'hidden' }}>
          <div style={{ background: C.ver, borderBottom: BORDE, padding: '20px 34px', display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={60}>📊</Emo><T size={50}>NÓMINA · EMPLEADOS</T></div>
          {FILAS.map(([n, v], i) => {
            const bad = i === 2 && mal
            return (
              <div key={i} style={{ height: 150, borderBottom: `3px solid ${C.ink}`, padding: '0 34px', display: 'flex', alignItems: 'center', gap: 20, background: bad ? '#ffd9d9' : '#fff' }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: '#dbe5f1', border: BORDE }} /><T size={42} w={500}>{n}</T>
                <div style={{ marginLeft: 'auto', padding: '4px 20px', border: `4px solid ${bad ? C.roj : C.ink}`, borderRadius: 10, background: '#fff' }}><T size={50} c={bad ? C.roj : C.ink}>{bad ? '$24.000.000' : v}</T></div>
              </div>
            )
          })}
        </Card>
      </Abs>
      {mal && <Abs x={600} y={440} o={clamp((t - h.err) / 0.15)} s={0.5 + 0.5 * outB(clamp((t - h.err) / 0.4))} r={8}><Emo size={150}>⚠️</Emo></Abs>}
      <Sello t={t} t0={h.car} x={150} y={880} r={-6} bg={C.roj} c="#fff" size={110}>MUY CARO 💸</Sello>
      <Cursor t={t} pts={pts} />
    </>
  )
}

const TIPOS = [['🔢', 'Número mal digitado', 'dig'], ['👤', 'Empleado sin afiliar', 'afi'], ['📄', 'Planilla mal pagada', 'mal']]
const SALE = [['🚨', 'MULTAS', C.roj, '#fff', 'mul'], ['📈', 'INTERESES', C.ama, C.ink, 'int'], ['🔁', 'REPROCESOS', C.bla, C.ink, 'rep']]
const Tipos = ({ t, s0, h }) => (
  <>
    {TIPOS.map(([em, tx, k], i) => {
      const ts = h[k] - 0.2, a = pr(t, ts, 0.4, outB)
      if (t < ts) return null
      return (
        <Abs key={i} x={70} y={10 + i * 205} o={clamp(a * 3)} style={{ width: 940, transform: `translateX(${(1 - a) * (i % 2 ? 500 : -500)}px) rotate(${i % 2 ? 1 : -1}deg)` }}>
          <Card style={{ height: 175, padding: '0 34px', display: 'flex', alignItems: 'center', gap: 26 }}>
            <Emo size={90}>{em}</Emo><T size={56}>{tx}</T>
            <div style={{ marginLeft: 'auto', width: 74, height: 74, borderRadius: '50%', background: C.roj, border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={50} c="#fff">✕</T></div>
          </Card>
        </Abs>
      )
    })}
    {t >= h.mul - 0.4 && <Abs x={0} y={640} o={clamp((t - h.mul + 0.4) / 0.2)} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 5)) * 18}px)` }}><Emo size={110}>⬇️</Emo></Abs>}
    {SALE.map(([em, tx, bg, c, k], i) => {
      const ts = h[k] - 0.15, a = pr(t, ts, 0.4, outB)
      if (t < ts) return null
      return <Abs key={i} x={90} y={780 + i * 195} o={clamp(a * 3)} s={0.7 + 0.3 * a} r={i % 2 ? 2 : -2} style={{ width: 900 }}><div style={{ background: bg, border: `7px solid ${C.ink}`, borderRadius: 16, boxShadow: '10px 10px 0 #ff3030', padding: '14px 30px', display: 'flex', alignItems: 'center', gap: 24 }}><Emo size={90}>{em}</Emo><T size={84} c={c}>{tx}</T></div></Abs>
    })}
  </>
)

const Tarde = ({ t, s0, h }) => {
  const a = pr(t, h.cob - 0.2, 0.45, outB), sh = t >= h.cob && t < h.cob + 0.35 ? Math.sin(t * 90) * 10 * (1 - (t - h.cob) / 0.35) : 0
  return (
    <>
      <Abs x={0} y={10} o={clamp(pr(t, h.pee, 0.3, outB) * 3)} s={0.4 + 0.6 * outB(clamp((t - h.pee) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Emo size={230}>😬</Emo></Abs>
      <Sello t={t} t0={h.tar} x={260} y={330} r={-7} bg={C.roj} c="#fff" size={150}>TARDE</Sello>
      {t >= h.tar - 0.1 && <Abs x={800} y={310} o={clamp((t - h.tar + 0.1) / 0.2)}><Emo size={190} style={{ transform: `rotate(${Math.sin(t * 14) * 14}deg)` }}>⏰</Emo></Abs>}
      {t >= h.cob - 0.2 && (
        <Abs x={70} y={640} o={clamp(a * 3)} style={{ width: 940, transform: `translateY(${(1 - a) * -300}px) translateX(${sh}px) rotate(${-2 + (1 - a) * 8}deg)` }}>
          <Card style={{ padding: '30px 38px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}><Emo size={90}>📩</Emo><div><T size={50}>Notificación de cobro</T><T size={30} c={C.gri} w={500} style={{ marginTop: 6 }}>Pago pendiente + intereses</T></div></div>
            <div style={{ marginTop: 26, height: 100, borderRadius: 12, background: '#ffd9d9', border: `4px solid ${C.roj}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={74} c={C.roj}>$ ■■■■■■■</T></div>
          </Card>
        </Abs>
      )}
    </>
  )
}

const Cuesta = ({ t, s0, h }) => {
  const n = Math.min(9, Math.max(0, Math.floor((t - h.cue) / 0.09) + 1))
  return (
    <>
      <Abs x={0} y={0} o={clamp(pr(t, h.sab, 0.3, outB) * 3)} s={0.4 + 0.6 * outB(clamp((t - h.sab) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Emo size={210}>🤷</Emo></Abs>
      <Pop t={t} t0={h.err - 0.1} dy={50} style={{ position: 'absolute', left: 90, top: 300, width: 900 }}><Card style={{ padding: '18px 20px', textAlign: 'center', background: C.ama }}><T size={100}>UN ERROR</T></Card></Pop>
      {t >= h.cue - 0.1 && <Abs x={0} y={500} o={clamp((t - h.cue + 0.1) / 0.2)} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 6)) * 14}px)` }}><Emo size={120}>⬇️</Emo></Abs>}
      <Abs x={0} y={650} style={{ width: 1080, textAlign: 'center', transform: `scale(${1 + 0.04 * Math.sin(t * 12)})` }}><T size={190} c={C.roj} style={{ letterSpacing: 4, textShadow: '8px 8px 0 #000', WebkitTextStroke: '4px #000' }}>{'$'.repeat(n)}</T></Abs>
      {Array.from({ length: 7 }, (_, i) => { const d = clamp((t - h.cue - i * 0.08) / 1.3); return t >= h.cue && d < 1 ? <Abs key={i} x={90 + i * 135} y={1000 - d * 260} o={1 - d * 0.6} r={d * 60 * (i % 2 ? 1 : -1)}><Emo size={100}>💸</Emo></Abs> : null })}
      <Sello t={t} t0={h.dem} x={160} y={980} r={-5} bg={C.roj} c="#fff" size={104}>DEMASIADO</Sello>
    </>
  )
}

const Revisa = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB), k = clamp((t - h.rev) / 1.6), lupaY = 150 + k * 560
  const pts = [[s0 + 0.3, 880, 100], [h.rev, 780, 150], [h.rev + 1.6, 780, 740, true]]
  return (
    <>
      <Abs x={60} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 960, height: 800, overflow: 'hidden' }}>
          <div style={{ background: C.azu, borderBottom: BORDE, padding: '20px 34px', display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={60}>📋</Emo><T size={50} c="#fff">REVISIÓN MENSUAL</T></div>
          {['Nómina', 'Afiliaciones', 'Aportes', 'Planilla', 'Pagos'].map((n, i) => {
            const ok = t >= h.rev + 0.15 + i * 0.32
            return (
              <div key={i} style={{ height: 136, borderBottom: i < 4 ? `3px solid ${C.ink}` : 'none', padding: '0 34px', display: 'flex', alignItems: 'center', gap: 22, background: ok ? '#e6f8ee' : '#fff' }}>
                <T size={50}>{n}</T><div style={{ marginLeft: 'auto', transform: `scale(${ok ? 1 + 0.25 * (1 - clamp((t - h.rev - 0.15 - i * 0.32) / 0.2)) : 1})` }}><Check ok={ok} size={78} /></div>
              </div>
            )
          })}
        </Card>
      </Abs>
      {t >= h.rev - 0.1 && t < h.rev + 2.4 && <Abs x={760} y={lupaY} o={1} r={Math.sin(t * 6) * 8}><Emo size={150}>🔍</Emo></Abs>}
      {t >= h.esp && <Abs x={80} y={870} o={clamp((t - h.esp) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.esp) / 0.4))} r={-2}><Pill size={50} bg={C.ama} style={{ padding: '8px 30px' }}>🧑‍💼 ESPECIALISTA</Pill></Abs>}
      <Sello t={t} t0={h.mes} x={280} y={1040} r={4} bg={C.ver} size={92}>CADA MES 📅</Sello>
      <Cursor t={t} pts={pts} />
    </>
  )
}

const Marca = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.6, outB)
  return (
    <>
      <Abs x={330} y={0} o={clamp(q * 3)} s={0.4 + 0.6 * q} r={(1 - q) * -25}>
        <div style={{ width: 420, height: 420, background: C.ama, border: `8px solid ${C.ink}`, borderRadius: 64, boxShadow: '14px 14px 0 #ff3030', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={310} c={C.ink} style={{ lineHeight: 1, marginTop: 8, transform: `scale(${1 + 0.03 * Math.sin(t * 5)})` }}>F</T></div>
      </Abs>
      <Abs x={0} y={470} o={clamp(pr(t, h.fun, 0.5, outB) * 3)} s={0.8 + 0.2 * outB(clamp((t - h.fun) / 0.5))} style={{ width: 1080, textAlign: 'center' }}><T size={112} c="#fff" style={{ letterSpacing: -2 }}>FUNDADORES</T></Abs>
      <Abs x={0} y={600} o={clamp(pr(t, h.fun + 0.3, 0.5, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={54} bg={C.bla} style={{ padding: '8px 34px' }}>SERVICIOS TEMPORALES</Pill></Abs>
      {t >= h.rev && <Abs x={0} y={740} o={clamp((t - h.rev) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.rev) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Pill size={58} bg={C.ver} style={{ padding: '8px 34px' }}>✓ Nómina revisada</Pill></Abs>}
      {t >= h.pla && <Abs x={0} y={860} o={clamp((t - h.pla) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.pla) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Pill size={58} bg={C.ver} style={{ padding: '8px 34px' }}>✓ Planilla revisada</Pill></Abs>}
      {t >= h.due && (
        <>
          <Abs x={0} y={990} o={clamp((t - h.due) / 0.25)} s={0.5 + 0.5 * outB(clamp((t - h.due) / 0.5))} style={{ width: 1080, textAlign: 'center' }}><Emo size={210}>😴</Emo></Abs>
          {[0, 1, 2].map((i) => <Abs key={i} x={640 + i * 70} y={1000 - ((t * 60 + i * 50) % 160)} o={0.8} s={0.7 + i * 0.25}><T size={70} c="#fff">Z</T></Abs>)}
        </>
      )}
      <Confeti t={t} t0={h.rev} x={540} y={400} n={26} />
    </>
  )
}

const Form = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB)
  const CAMPOS = [['NOMBRE', 'María Gómez', s0 + 0.5], ['EMPRESA', 'Mi Empresa S.A.S.', s0 + 1.3], ['WHATSAPP', '+57 300 000 0000', s0 + 2.1]]
  const env = t >= h.min + 0.1
  return (
    <>
      <Abs x={50} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 980, height: 1000, padding: '34px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={70}>📝</Emo><T size={54}>Sus datos</T></div>
          {CAMPOS.map(([lb, v, t0], i) => (
            <div key={i} style={{ marginTop: 34 }}>
              <T size={28} c={C.gri} w={500} style={{ letterSpacing: 3 }}>{lb}</T>
              <div style={{ marginTop: 10, height: 100, borderRadius: 10, border: `4px solid ${t >= t0 && t < t0 + v.length / 22 ? C.azu : C.ink}`, background: C.sua, padding: '0 26px', display: 'flex', alignItems: 'center' }}><T size={52} w={500}>{tipo(v, t, t0, 22)}</T></div>
            </div>
          ))}
          <div style={{ marginTop: 44, display: 'flex', justifyContent: 'center' }}><div style={{ transform: `scale(${env && t < h.min + 0.3 ? 0.92 : 1})` }}><Pill size={58} bg={env ? C.ver : C.azu} c={env ? C.ink : '#fff'} style={{ padding: '12px 70px' }}>{env ? '✓ Enviado' : 'Enviar'}</Pill></div></div>
        </Card>
      </Abs>
      {t >= h.min - 0.1 && <Abs x={640} y={1010} o={clamp((t - h.min + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.min + 0.1) / 0.4))} r={4}><Pill size={58} bg={C.ama} style={{ padding: '8px 30px' }}>⏱️ SOLO 1 MINUTO</Pill></Abs>}
      <Confeti t={t} t0={h.min + 0.1} x={540} y={900} n={26} />
    </>
  )
}

const Burbuja = ({ t, t0, yo, children, y }) => {
  const a = pr(t, t0, 0.35, outB)
  if (t < t0) return null
  return (
    <Abs x={yo ? 330 : 40} y={y} o={clamp(a * 3)} style={{ width: 700, transform: `translateY(${(1 - a) * 50}px) scale(${0.9 + 0.1 * a})`, transformOrigin: yo ? 'right bottom' : 'left bottom' }}>
      <div style={{ background: yo ? '#d9fdd3' : C.bla, border: BORDE, borderRadius: 24, boxShadow: '7px 7px 0 #ff3030', padding: '20px 30px' }}><T size={44} w={500} style={{ lineHeight: 1.2 }}>{children}</T></div>
    </Abs>
  )
}
const Chat = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB), puntos = t >= h.des && t < h.ell + 0.1
  return (
    <>
      <Abs x={40} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 1000, height: 1150, overflow: 'hidden', background: '#efe7dc' }}>
          <div style={{ background: '#0b7a4b', borderBottom: BORDE, padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: C.ama, border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={56}>F</T></div>
            <div><T size={44} c="#fff">Fundadores Temporales</T><T size={28} c="#b8f0d2" w={500}>● en línea</T></div>
            <Emo size={70} style={{ marginLeft: 'auto' }}>💬</Emo>
          </div>
        </Card>
      </Abs>
      <Burbuja t={t} t0={h.des - 0.1} yo y={230}>Hola, quiero información 👋</Burbuja>
      {puntos && <Abs x={60} y={460} o={1}><div style={{ background: C.bla, border: BORDE, borderRadius: 24, padding: '14px 30px', display: 'flex', gap: 12 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: C.gri, transform: `translateY(${Math.sin(t * 10 + i * 0.9) * 8}px)` }} />)}</div></Abs>}
      <Burbuja t={t} t0={h.ell - 0.1} y={460}>¡Hola! Le cuento cómo manejamos su nómina 😊</Burbuja>
      <Burbuja t={t} t0={h.exp + 0.1} y={720}>Le explicamos todo paso a paso</Burbuja>
      <Burbuja t={t} t0={h.dud - 0.1} yo y={920}>Y resolvemos todas sus dudas ✅</Burbuja>
      {t >= h.wha - 0.1 && <Abs x={820} y={1000} o={clamp((t - h.wha + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.wha + 0.1) / 0.4))} r={8}><div style={{ width: 170, height: 170, borderRadius: 40, background: C.ver, border: `7px solid ${C.ink}`, boxShadow: '8px 8px 0 #ff3030', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={110}>📞</Emo></div></Abs>}
    </>
  )
}

const Cta = ({ t, s0, h }) => {
  const q = pr(t, h.toq - 0.1, 0.5, outB), pulso = 1 + 0.05 * Math.sin(t * 7), click = t >= h.for - 0.1
  return (
    <>
      <Abs x={0} y={10} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}><T size={64} c="#fff" w={500}>Llene el formulario</T></Abs>
      <Abs x={0} y={100} o={1} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 5)) * 36}px)` }}><Emo size={190}>👇</Emo></Abs>
      <Abs x={90} y={380} o={clamp(q * 3)} s={(0.85 + 0.15 * q) * pulso} style={{ width: 900 }}>
        <div style={{ background: click ? C.ver : C.ama, border: `8px solid ${C.ink}`, borderRadius: 24, boxShadow: '14px 14px 0 #ff3030', padding: '40px 20px', textAlign: 'center' }}>
          <T size={74}>{click ? '✓ Listo' : 'LLENAR FORMULARIO'}</T>
        </div>
      </Abs>
      {t >= h.hab - 0.1 && (
        <Abs x={90} y={760} o={clamp((t - h.hab + 0.1) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - h.hab + 0.1) / 0.45))} style={{ width: 900 }}>
          <div style={{ background: C.ver, border: `8px solid ${C.ink}`, borderRadius: 24, boxShadow: '14px 14px 0 #ff3030', padding: '30px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
            <Emo size={120} style={{ transform: `rotate(${Math.sin(t * 9) * 8}deg)` }}>💬</Emo><T size={70}>Hablemos por<br />WhatsApp</T>
          </div>
        </Abs>
      )}
      <Abs x={0} y={1130} o={clamp(pr(t, h.hab + 0.3, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={52} c="#fff" style={{ letterSpacing: 2 }}>FUNDADORES · SERVICIOS TEMPORALES</T></Abs>
      <Confeti t={t} t0={h.for} x={540} y={520} n={30} />
    </>
  )
}

const ESC = { error: Error_, tipos: Tipos, tarde: Tarde, cuesta: Cuesta, revisa: Revisa, marca: Marca, form: Form, chat: Chat, cta: Cta }

/* ───────────── gancho gigante ───────────── */
const Gancho = ({ t, tipo: tp, s0 }) => {
  const L = HOOKS[tp]
  return (
    <div style={{ position: 'absolute', left: 0, top: 120, width: 1080, zIndex: 55 }}>
      {L.map(([txt, bg, col], i) => {
        const ts = s0 + 0.05 + i * 0.18, q = pr(t, ts, 0.45, outB)
        if (t < ts) return null
        return <div key={i} style={{ display: 'flex', justifyContent: 'center', marginBottom: 10, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -120}px) rotate(${(i ? 1.4 : -1.6) + (1 - q) * (i ? 6 : -6)}deg) scale(${0.8 + 0.2 * q})` }}>
          <span style={{ display: 'inline-block', background: bg, color: col, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 #ff3030`, borderRadius: 12, padding: '4px 32px', fontFamily: SANS, fontWeight: 700, fontSize: 70, lineHeight: 1.15, whiteSpace: 'nowrap' }}>{txt}</span>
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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1590, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c="#fff" style={{ whiteSpace: 'nowrap', background: C.ink, padding: '8px 22px', borderRadius: 12, boxShadow: `6px 6px 0 ${C.roj}` }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 8, background: p.k ? C.ama : 'transparent', color: p.k ? C.ink : '#fff', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const FLOT = ['⚠️', '🚨', '💸', '📄', '❗', '⏰']

export const Alerta = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const cambio = E.findIndex((x, i) => i > 0 && t >= x.s0 && t < x.s0 + 0.14)
  const flash = cambio >= 0 ? 1 - (t - E[cambio].s0) / 0.14 : 0
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `0 ${(t * 14) % 60}px` }} />
      <div style={{ position: 'absolute', left: -140, top: 1380 + Math.sin(t * 0.8) * 20, width: 340, height: 340, background: C.roj, border: BORDE, transform: `rotate(${-t * 12}deg)` }} />
      <div style={{ position: 'absolute', right: -110, top: 1500 + Math.cos(t * 0.7) * 20, width: 280, height: 280, background: C.ama, border: BORDE, transform: `rotate(${t * 20}deg)` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 56, zIndex: 80, backgroundImage: 'repeating-linear-gradient(-45deg, #ffd400 0 28px, #000 28px 56px)', backgroundPosition: `${t * 40}px 0` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, zIndex: 80, backgroundImage: 'repeating-linear-gradient(-45deg, #ffd400 0 28px, #000 28px 56px)', backgroundPosition: `${-t * 40}px 0` }} />
      {FLOT.map((em, i) => <Abs key={i} x={rnd(i, 7) * 980} y={400 + ((rnd(i, 8) * 1200 - t * (60 + rnd(i, 9) * 50)) % 1200 + 1200) % 1200} o={0.35} s={0.7 + rnd(i, 10) * 0.5} r={t * 30 + i * 40} style={{ zIndex: 1 }}><Emo size={60}>{em}</Emo></Abs>)}
      {E.map((x, i) => {
        const sal = i === E.length - 1 ? 0 : pr(t, x.s1 - 0.2, 0.2, io3)
        return t >= x.s0 && t < x.s1 + 0.05 + (i === E.length - 1 ? 9 : 0) ? <div key={i} style={{ opacity: 1 - sal, transform: `translateY(${sal * -140}px)` }}><Gancho t={t} tipo={x.tipo} s0={x.s0} /></div> : null
      })}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || (t > x.s1 + 0.35 && i < E.length - 1)) return null
        const sal = i === E.length - 1 ? 0 : pr(t, x.s1 - 0.05, 0.3, io3), emp = 0.82 * (1 + 0.025 * clamp((t - x.s0) / (x.s1 - x.s0)))
        return <div key={i} style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 1380, opacity: 1 - sal, transform: `translateY(${sal * 120}px) scale(${emp})`, transformOrigin: 'center top', zIndex: 20 }}><Sc t={t} s0={x.s0} h={x.h} /></div>
      })}
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.5, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
