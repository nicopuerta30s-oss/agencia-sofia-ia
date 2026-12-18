// Diseño «suave» (anuncio de Facebook 2, versión clara): mismo guion que «alerta», estilo app moderna: cada escena con su fondo claro de color,
// tarjetas blancas con sombra suave y esquinas muy redondas, marcador a mano, post-its, celular, odómetro. Cambio de escena con apertura circular.
// Misma zona segura que «fundadores»: gancho desde 120, escenario escalado 0.82 desde 400, subtítulos a 1590.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-alerta.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { ink: '#0f172a', azu: '#2563eb', roj: '#ef4444', ama: '#fbbf24', ver: '#22c55e', bla: '#ffffff', gri: '#64748b', sua: '#f1f5f9' }
const SOMBRA = '0 36px 70px rgba(15,23,42,.20), 0 6px 14px rgba(15,23,42,.10)'
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const FONDOS = { error: '#dbeafe', tipos: '#fde68a', tarde: '#fecaca', cuesta: '#fed7aa', revisa: '#bbf7d0', marca: '#bfdbfe', form: '#e0e7ff', chat: '#a7f3d0', cta: '#fde047' }
const HOOKS = {
  error: ['UN ERROR PEQUEÑO', 'PUEDE SALIR CARO 💸', C.ama],
  tipos: ['MULTAS, INTERESES', 'Y REPROCESOS 🚨', '#fca5a5'],
  tarde: ['Y LO PEOR:', 'SE ENTERAN TARDE ⏰', '#fde047'],
  cuesta: ['POR NO SABER', 'CUESTA DEMASIADO 💸', '#fca5a5'],
  revisa: ['QUE UN ESPECIALISTA', 'LO REVISE CADA MES ✅', '#86efac'],
  marca: ['REVISAMOS', 'A TIEMPO ✅', '#fde047'],
  form: ['LLENE EL', 'FORMULARIO 📝', '#fde047'],
  chat: ['SIGA HABLANDO', 'POR WHATSAPP 💬', '#86efac'],
  cta: ['TOQUE EL BOTÓN', 'HABLEMOS HOY 💚', '#86efac'],
}
const SY = 490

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
const Soft = ({ children, style }) => <div style={{ background: C.bla, borderRadius: 44, boxShadow: SOMBRA, color: C.ink, ...style }}>{children}</div>
const Chip = ({ children, bg = C.ink, c = '#fff', size = 40, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '10px 32px', borderRadius: 999, boxShadow: '0 14px 30px rgba(15,23,42,.22)', whiteSpace: 'nowrap', ...style }}>{children}</div>
const Pop = ({ t, t0, dx = 0, dy = 40, children, style }) => {
  const q = pr(t, t0, 0.45, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ opacity: clamp(q * 3), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.85 + 0.15 * q})`, ...style }}>{children}</div>
}
const Barra = ({ w, h = 20, c = '#dbe3ee', style }) => <div style={{ width: w, height: h, borderRadius: h / 2, background: c, ...style }} />
const Check = ({ ok, size = 70 }) => <div style={{ width: size, height: size, borderRadius: '50%', background: ok ? C.ver : '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T size={size * 0.6} c="#fff">{ok ? '✓' : ''}</T></div>
const tipo = (txt, t, t0, cps = 40) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const Confeti = ({ t, t0, n = 34, x = 540, y = 600 }) => {
  const d = clamp((t - t0) / 1.3)
  if (t < t0 || d >= 1) return null
  return Array.from({ length: n }, (_, i) => {
    const a = rnd(i, 3) * Math.PI * 2, r = 120 + rnd(i, 4) * 460
    return <Abs key={i} x={x + Math.cos(a) * r * out3(d)} y={y + Math.sin(a) * r * out3(d) * 0.7 + 240 * d * d} o={1 - d} r={d * 540}><div style={{ width: 22, height: 36, borderRadius: 8, background: [C.azu, C.ver, C.ama, C.roj, '#a855f7'][i % 5] }} /></Abs>
  })
}
// círculo hecho a mano con marcador (se dibuja de 0 a 1)
const Circulo = ({ k, x, y, w, h, c = C.roj }) => (
  <svg width={w} height={h} viewBox="0 0 300 140" style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }}>
    <path d="M30 90 C 10 30, 250 0, 285 60 C 310 120, 60 140, 20 80 C 5 55, 70 28, 150 26" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp(k)} />
  </svg>
)
const Sello = ({ t, t0, x, y, r = -6, c = C.roj, size = 96, children }) => {
  if (t < t0 - 0.05) return null
  const q = clamp((t - t0 + 0.05) / 0.3)
  return <Abs x={x} y={y} o={clamp(q * 4)} s={2.6 - 1.6 * outB(q)} r={r}><span style={{ display: 'inline-block', border: `10px solid ${c}`, background: 'rgba(255,255,255,.9)', borderRadius: 26, padding: '2px 40px', boxShadow: SOMBRA }}><T size={size} c={c} style={{ letterSpacing: 4, whiteSpace: 'nowrap' }}>{children}</T></span></Abs>
}
// cursor con etiqueta (pts: [[t, x, y, clic?]])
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
      {pts.filter((p) => p[3] && t >= p[0] && t < p[0] + 0.5).map((p, j) => { const d = (t - p[0]) / 0.5; return <div key={j} style={{ position: 'absolute', left: p[1] - 40 * d - 8, top: p[2] - 40 * d - 8, width: 16 + 80 * d, height: 16 + 80 * d, borderRadius: '50%', border: `6px solid ${C.azu}`, opacity: 1 - d }} /> })}
      <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${entra})` }}>
        <svg width="62" height="78" viewBox="0 0 62 78" style={{ filter: 'drop-shadow(4px 8px 8px rgba(15,23,42,.35))' }}><path d="M4 4 L4 62 L19 48 L30 74 L41 69 L30 44 L52 44 Z" fill={C.ink} stroke="#fff" strokeWidth="4" strokeLinejoin="round" /></svg>
        <div style={{ position: 'absolute', left: 44, top: 56 }}><Chip size={22} bg={C.azu} style={{ padding: '2px 16px' }}>Revisor</Chip></div>
      </div>
    </div>
  )
}

/* ───────────── escenas (coordenadas locales 1080×1380) ───────────── */
const Error_ = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.55, outB), mal = t >= h.err, k = clamp((t - h.err - 0.1) / 0.5)
  const sw = Math.sin((t - h.car) * 6) * 16 * Math.exp(-(t - h.car) * 0.7)
  const pts = [[s0 + 0.3, 880, 100], [h.err - 0.3, 760, 330, true]]
  return (
    <>
      <Abs x={110} y={40} o={clamp(q * 3)} s={0.9 + 0.1 * q} r={-3 + (1 - q) * -6}>
        <Soft style={{ width: 860, height: 880, padding: '44px 50px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Emo size={76}>🧾</Emo><div><T size={46}>Desprendible de nómina</T><T size={28} c={C.gri} w={500}>Empleado 3 · Mes actual</T></div></div>
          <div style={{ height: 4, background: '#e2e8f0', margin: '34px 0 10px' }} />
          {[['Salario base', '$1.800.000', true], ['Auxilio de transporte', '$162.000'], ['Salud y pensión', '−$144.000'], ['Seguridad social', '✔ al día']].map(([n, v, malo], i) => (
            <div key={i} style={{ height: 150, display: 'flex', alignItems: 'center', borderBottom: i < 3 ? '3px dashed #e2e8f0' : 'none' }}>
              <T size={40} w={500} c={C.gri}>{n}</T>
              <div style={{ marginLeft: 'auto', position: 'relative' }}>
                <T size={56} c={malo && mal ? C.roj : C.ink} style={{ transform: malo && mal && t < h.err + 0.3 ? `translateX(${Math.sin(t * 90) * 8}px)` : 'none' }}>{malo && mal ? '$18.000.000' : v}</T>
                {malo && mal && <Circulo k={k} x={-40} y={-40} w={440} h={150} />}
              </div>
            </div>
          ))}
        </Soft>
      </Abs>
      {mal && <Abs x={150} y={-10} o={clamp((t - h.err - 0.35) / 0.15)} s={0.4 + 0.6 * outB(clamp((t - h.err - 0.35) / 0.4))} r={-10}><Chip bg={C.roj} size={60}>¡Ups! ⚠️</Chip></Abs>}
      {t >= h.car - 0.15 && (
        <Abs x={640} y={880} o={clamp((t - h.car + 0.15) / 0.2)} origen="center top" style={{ transform: `rotate(${sw}deg) scale(${0.7 + 0.3 * outB(clamp((t - h.car + 0.15) / 0.4))})` }}>
          <div style={{ width: 8, height: 70, background: C.ink, margin: '0 auto' }} />
          <div style={{ background: C.roj, borderRadius: 30, padding: '24px 40px', boxShadow: SOMBRA, textAlign: 'center' }}><T size={70} c="#fff">MUY CARO</T><Emo size={80}>💸</Emo></div>
        </Abs>
      )}
      <Cursor t={t} pts={pts} />
    </>
  )
}

const NOTAS = [['🔢', 'Número mal digitado', 'dig', '#ffffff', -2], ['👤', 'Empleado sin afiliar', 'afi', '#fecaca', 1.5], ['📄', 'Planilla mal pagada', 'mal', '#bfdbfe', -1.2]]
const SALE = [['MULTAS', C.roj, 'mul'], ['INTERESES', C.azu, 'int'], ['REPROCESOS', C.ink, 'rep']]
const Tipos = ({ t, s0, h }) => (
  <>
    {NOTAS.map(([em, tx, k, bg, rot], i) => {
      const ts = h[k] - 0.2, a = pr(t, ts, 0.45, outB)
      if (t < ts) return null
      return (
        <Abs key={i} x={60 + (i % 2) * 40} y={10 + i * 215} o={clamp(a * 3)} style={{ width: 920, transform: `translateY(${(1 - a) * -200}px) rotate(${rot + (1 - a) * 8}deg) scale(${1.15 - 0.15 * a})` }}>
          <div style={{ background: bg, borderRadius: 24, boxShadow: SOMBRA, padding: '0 36px', height: 185, display: 'flex', alignItems: 'center', gap: 26 }}>
            <Emo size={90}>{em}</Emo><T size={58}>{tx}</T>
            <div style={{ marginLeft: 'auto', width: 80, height: 80, borderRadius: '50%', background: C.roj, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={52} c="#fff">✕</T></div>
          </div>
          <Emo size={70} style={{ position: 'absolute', left: 430, top: -34 }}>📌</Emo>
        </Abs>
      )
    })}
    {t >= h.mul - 0.4 && <Abs x={0} y={660} o={clamp((t - h.mul + 0.4) / 0.2)} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 5)) * 18}px)` }}><Emo size={100}>⬇️</Emo></Abs>}
    {SALE.map(([tx, c, k], i) => {
      const ts = h[k] - 0.15, a = pr(t, ts, 0.45, outB)
      if (t < ts) return null
      return <Abs key={i} x={0} y={770 + i * 190} o={clamp(a * 3)} style={{ width: 1080, textAlign: 'center', transform: `translateX(${(1 - a) * (i % 2 ? 600 : -600)}px)` }}><T size={150} c={c} style={{ letterSpacing: -3 }}>{tx}</T></Abs>
    })}
  </>
)

const Tarde = ({ t, s0, h }) => {
  const a = pr(t, h.cob - 0.2, 0.5, outB), vib = t >= h.cob && t < h.cob + 0.5 ? Math.sin(t * 80) * 10 * (1 - (t - h.cob) / 0.5) : 0
  return (
    <>
      <Abs x={20} y={330} o={clamp(pr(t, h.pee, 0.3, outB) * 3)} s={0.3 + 0.7 * outB(clamp((t - h.pee) / 0.45))} r={-12}><Emo size={220}>😬</Emo></Abs>
      <Abs x={270} y={20} style={{ width: 540, transform: `translateX(${vib}px)` }}>
        <div style={{ height: 1260, borderRadius: 96, background: C.ink, padding: 18, boxShadow: SOMBRA }}>
          <div style={{ height: '100%', borderRadius: 80, background: 'linear-gradient(170deg,#6366f1,#0ea5e9 55%,#22d3ee)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 170, top: 22, width: 160, height: 44, borderRadius: 30, background: C.ink }} />
            <div style={{ marginTop: 120, textAlign: 'center' }}><T size={34} c="#fff" w={500}>Lunes</T><T size={170} c="#fff" style={{ letterSpacing: -4 }}>10:42</T></div>
            {t >= h.cob - 0.2 && (
              <div style={{ position: 'absolute', left: 24, right: 24, top: 480, opacity: clamp(a * 3), transform: `translateY(${(1 - a) * -260}px) scale(${0.95 + 0.05 * a})` }}>
                <div style={{ background: 'rgba(255,255,255,.96)', borderRadius: 36, padding: '26px 28px', boxShadow: '0 20px 40px rgba(0,0,0,.25)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={54}>📩</Emo><T size={32} w={500} c={C.gri}>COBRO · ahora</T></div>
                  <T size={44} style={{ marginTop: 14 }}>Notificación de cobro</T>
                  <T size={30} w={500} c={C.gri} style={{ marginTop: 8 }}>Pago pendiente + intereses</T>
                  <div style={{ marginTop: 18, height: 84, borderRadius: 20, background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={56} c={C.roj}>$ ■■■■■■■</T></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Abs>
      <Sello t={t} t0={h.tar} x={130} y={640} r={-10} size={140}>TARDE</Sello>
    </>
  )
}

const Cuesta = ({ t, s0, h }) => {
  const go = t >= h.cue
  return (
    <>
      <Abs x={0} y={0} o={clamp(pr(t, h.sab, 0.3, outB) * 3)} s={0.4 + 0.6 * outB(clamp((t - h.sab) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Emo size={200}>🤷</Emo></Abs>
      <Pop t={t} t0={h.err - 0.1} dy={60} style={{ position: 'absolute', left: 140, top: 290, width: 800 }}><Soft style={{ padding: '22px 20px', textAlign: 'center' }}><T size={100}>UN ERROR</T></Soft></Pop>
      {go && <Abs x={0} y={520} o={clamp((t - h.cue) / 0.2)} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 6)) * 14}px)` }}><Emo size={110}>⬇️</Emo></Abs>}
      {go && (
        <Abs x={60} y={660} o={clamp((t - h.cue) / 0.25)} s={0.85 + 0.15 * outB(clamp((t - h.cue) / 0.45))}>
          <Soft style={{ width: 960, height: 300, padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: C.ink }}>
            <T size={150} c={C.ama}>$</T>
            {Array.from({ length: 7 }, (_, i) => {
              const v = ((t - h.cue) * (14 + i * 3) + i * 3.7) % 10
              return (
                <div key={i} style={{ width: 96, height: 190, overflow: 'hidden', background: '#1e293b', borderRadius: 18, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateY(${-(v) * 190}px)` }}>
                    {Array.from({ length: 20 }, (_, d) => <div key={d} style={{ height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={130} c="#fff">{d % 10}</T></div>)}
                  </div>
                </div>
              )
            })}
          </Soft>
        </Abs>
      )}
      {Array.from({ length: 7 }, (_, i) => { const d = clamp((t - h.cue - i * 0.08) / 1.3); return go && d < 1 ? <Abs key={i} x={90 + i * 135} y={1150 - d * 300} o={1 - d * 0.6} r={d * 60 * (i % 2 ? 1 : -1)}><Emo size={100}>💸</Emo></Abs> : null })}
      <Sello t={t} t0={h.dem} x={170} y={1010} r={-6} size={100}>DEMASIADO</Sello>
    </>
  )
}

const LINEAS = ['Nómina', 'Afiliaciones', 'Aportes', 'Planilla', 'Pagos']
const Revisa = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.55, outB), k = clamp((t - h.rev) / 1.7), by = 120 + k * 640, flip = clamp((t - h.mes) / 0.4)
  return (
    <>
      <Abs x={90} y={30} o={clamp(q * 3)} s={0.92 + 0.08 * q}>
        <Soft style={{ width: 900, height: 860, padding: '40px 46px', overflow: 'hidden', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={66}>📋</Emo><T size={50}>Revisión mensual</T></div>
          {LINEAS.map((n, i) => {
            const ok = t >= h.rev + 0.25 + i * 0.3
            return (
              <div key={i} style={{ height: 120, marginTop: i ? 14 : 30, borderRadius: 24, background: ok ? '#dcfce7' : C.sua, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 20 }}>
                <T size={48}>{n}</T><div style={{ marginLeft: 'auto', transform: `scale(${ok ? 1 + 0.3 * (1 - clamp((t - h.rev - 0.25 - i * 0.3) / 0.2)) : 1})` }}><Check ok={ok} size={76} /></div>
              </div>
            )
          })}
          {t >= h.rev - 0.1 && t < h.rev + 2.2 && <div style={{ position: 'absolute', left: 0, right: 0, top: by, height: 110, background: 'linear-gradient(rgba(34,197,94,0), rgba(34,197,94,.5), rgba(34,197,94,0))' }} />}
        </Soft>
      </Abs>
      {t >= h.esp && <Abs x={540} y={-10} o={clamp((t - h.esp) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.esp) / 0.4))} r={3}><Chip bg={C.azu} size={44}>🧑‍💼 Especialista</Chip></Abs>}
      {t >= h.mes - 0.1 && (
        <Abs x={300} y={930} o={clamp((t - h.mes + 0.1) / 0.15)} s={0.6 + 0.4 * outB(clamp((t - h.mes + 0.1) / 0.45))} r={-4}>
          <Soft style={{ width: 480, height: 380, overflow: 'hidden', borderRadius: 36 }}>
            <div style={{ background: C.roj, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={52} c="#fff">📅 CADA</T></div>
            <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `perspective(600px) rotateX(${(1 - flip) * -80}deg)`, transformOrigin: 'top' }}><T size={150}>MES</T></div>
          </Soft>
        </Abs>
      )}
    </>
  )
}

const Marca = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.6, outB)
  return (
    <>
      <Abs x={340} y={0} o={clamp(q * 3)} s={0.4 + 0.6 * q} r={(1 - q) * -25}>
        <div style={{ width: 400, height: 400, background: 'linear-gradient(145deg,#fde047,#f59e0b)', borderRadius: 100, boxShadow: SOMBRA, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={290} c={C.ink} style={{ lineHeight: 1, marginTop: 6, transform: `scale(${1 + 0.03 * Math.sin(t * 5)})` }}>F</T></div>
      </Abs>
      <Abs x={0} y={450} o={clamp(pr(t, h.fun, 0.5, outB) * 3)} s={0.8 + 0.2 * outB(clamp((t - h.fun) / 0.5))} style={{ width: 1080, textAlign: 'center' }}><T size={116} style={{ letterSpacing: -3 }}>FUNDADORES</T></Abs>
      <Abs x={0} y={590} o={clamp(pr(t, h.fun + 0.3, 0.5, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip bg={C.ink} size={50}>SERVICIOS TEMPORALES</Chip></Abs>
      {[['✓ Nómina revisada', h.rev, 740], ['✓ Planilla revisada', h.pla, 870]].map(([tx, t0, y], i) => t >= t0 && (
        <Abs key={i} x={0} y={y} o={clamp((t - t0) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - t0) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Chip bg={C.ver} size={56}>{tx}</Chip></Abs>
      ))}
      {t >= h.due && (
        <>
          <Abs x={0} y={1010} o={clamp((t - h.due) / 0.25)} s={0.5 + 0.5 * outB(clamp((t - h.due) / 0.5))} style={{ width: 1080, textAlign: 'center' }}><Emo size={200}>😴</Emo></Abs>
          {[0, 1, 2].map((i) => <Abs key={i} x={660 + i * 70} y={1030 - ((t * 60 + i * 50) % 170)} o={0.8} s={0.7 + i * 0.25}><T size={70} c={C.azu}>Z</T></Abs>)}
        </>
      )}
      <Confeti t={t} t0={h.rev} x={540} y={400} n={26} />
    </>
  )
}

const Form = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.55, outB)
  const CAMPOS = [['NOMBRE', 'María Gómez', s0 + 0.5], ['EMPRESA', 'Mi Empresa S.A.S.', s0 + 1.3], ['WHATSAPP', '+57 300 000 0000', s0 + 2.1]]
  const env = t >= h.min + 0.1
  return (
    <>
      <Abs x={50} y={20} o={clamp(q * 3)} style={{ transform: `translateY(${(1 - q) * 300}px)` }}>
        <Soft style={{ width: 980, height: 1000, padding: '40px 44px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={70}>📝</Emo><T size={56}>Sus datos</T></div>
          {CAMPOS.map(([lb, v, t0], i) => {
            const act = t >= t0 && t < t0 + v.length / 22
            return (
              <div key={i} style={{ marginTop: 34 }}>
                <T size={28} c={C.gri} w={500} style={{ letterSpacing: 3 }}>{lb}</T>
                <div style={{ marginTop: 10, height: 104, borderRadius: 26, background: C.sua, boxShadow: act ? `0 0 0 5px ${C.azu}` : 'none', padding: '0 30px', display: 'flex', alignItems: 'center' }}><T size={52} w={500}>{tipo(v, t, t0, 22)}</T></div>
              </div>
            )
          })}
          <div style={{ marginTop: 46, display: 'flex', justifyContent: 'center' }}><div style={{ transform: `scale(${env && t < h.min + 0.3 ? 0.92 : 1})` }}><Chip size={58} bg={env ? C.ver : C.azu} style={{ padding: '16px 90px' }}>{env ? '✓ Enviado' : 'Enviar'}</Chip></div></div>
        </Soft>
      </Abs>
      {t >= h.min - 0.1 && <Abs x={600} y={1010} o={clamp((t - h.min + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.min + 0.1) / 0.4))} r={4}><Chip bg={C.ink} size={54}>⏱️ SOLO 1 MINUTO</Chip></Abs>}
      <Confeti t={t} t0={h.min + 0.1} x={540} y={900} n={26} />
    </>
  )
}

const Burbuja = ({ t, t0, yo, children, y }) => {
  const a = pr(t, t0, 0.4, outB)
  if (t < t0) return null
  return (
    <Abs x={yo ? 300 : 50} y={y} o={clamp(a * 3)} style={{ width: 730, transform: `translateY(${(1 - a) * 50}px) scale(${0.9 + 0.1 * a})`, transformOrigin: yo ? 'right bottom' : 'left bottom' }}>
      <div style={{ background: yo ? '#d9fdd3' : C.bla, borderRadius: 36, boxShadow: '0 14px 28px rgba(15,23,42,.14)', padding: '22px 34px' }}><T size={44} w={500} style={{ lineHeight: 1.2 }}>{children}</T></div>
    </Abs>
  )
}
const Chat = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.55, outB), puntos = t >= h.des && t < h.ell + 0.1
  return (
    <>
      <Abs x={40} y={20} o={clamp(q * 3)} style={{ transform: `translateY(${(1 - q) * 300}px)` }}>
        <Soft style={{ width: 1000, height: 1150, overflow: 'hidden', background: '#ece5dd' }}>
          <div style={{ background: '#0b7a4b', padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: C.ama, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={56}>F</T></div>
            <div><T size={44} c="#fff">Fundadores Temporales</T><T size={28} c="#b8f0d2" w={500}>● en línea</T></div>
          </div>
        </Soft>
      </Abs>
      <Burbuja t={t} t0={h.des - 0.1} yo y={230}>Hola, quiero información 👋</Burbuja>
      {puntos && <Abs x={60} y={470}><div style={{ background: C.bla, borderRadius: 36, padding: '18px 32px', display: 'flex', gap: 12, boxShadow: '0 14px 28px rgba(15,23,42,.14)' }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: C.gri, transform: `translateY(${Math.sin(t * 10 + i * 0.9) * 8}px)` }} />)}</div></Abs>}
      <Burbuja t={t} t0={h.ell - 0.1} y={460}>¡Hola! Le cuento cómo revisamos su nómina 😊</Burbuja>
      <Burbuja t={t} t0={h.exp + 0.1} y={730}>Le explicamos todo paso a paso</Burbuja>
      <Burbuja t={t} t0={h.dud - 0.1} yo y={930}>Y resolvemos todas sus dudas ✅</Burbuja>
      {t >= h.wha - 0.1 && <Abs x={820} y={1000} o={clamp((t - h.wha + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.wha + 0.1) / 0.4))} r={8}><div style={{ width: 170, height: 170, borderRadius: 48, background: C.ver, boxShadow: SOMBRA, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={110}>📞</Emo></div></Abs>}
    </>
  )
}

const Cta = ({ t, s0, h }) => {
  const q = pr(t, h.toq - 0.1, 0.5, outB), pulso = 1 + 0.04 * Math.sin(t * 7), click = t >= h.for - 0.1
  return (
    <>
      <Abs x={0} y={10} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}><T size={64} w={500}>Llene el formulario</T></Abs>
      <Abs x={0} y={100} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 5)) * 36}px)` }}><Emo size={190}>👇</Emo></Abs>
      <Abs x={90} y={380} o={clamp(q * 3)} s={(0.85 + 0.15 * q) * pulso} style={{ width: 900 }}>
        <div style={{ background: click ? C.ver : C.azu, borderRadius: 60, boxShadow: SOMBRA, padding: '44px 20px', textAlign: 'center' }}><T size={72} c="#fff">{click ? '✓ Listo' : 'Llenar formulario'}</T></div>
      </Abs>
      {t >= h.hab - 0.1 && (
        <Abs x={90} y={760} o={clamp((t - h.hab + 0.1) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - h.hab + 0.1) / 0.45))} style={{ width: 900 }}>
          <div style={{ background: C.ver, borderRadius: 60, boxShadow: SOMBRA, padding: '34px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
            <Emo size={120} style={{ transform: `rotate(${Math.sin(t * 9) * 8}deg)` }}>💬</Emo><T size={68} c="#fff">Hablemos por<br />WhatsApp</T>
          </div>
        </Abs>
      )}
      <Abs x={0} y={1130} o={clamp(pr(t, h.hab + 0.3, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={50} style={{ letterSpacing: 2 }}>FUNDADORES · SERVICIOS TEMPORALES</T></Abs>
      <Confeti t={t} t0={h.for} x={540} y={520} n={30} />
    </>
  )
}

const ESC = { error: Error_, tipos: Tipos, tarde: Tarde, cuesta: Cuesta, revisa: Revisa, marca: Marca, form: Form, chat: Chat, cta: Cta }

/* ───────────── gancho: texto oscuro con marcador de resaltar ───────────── */
const Gancho = ({ t, tipo: tp, s0 }) => {
  const [l1, l2, bar] = HOOKS[tp], q1 = pr(t, s0 + 0.05, 0.4, outB), q2 = pr(t, s0 + 0.2, 0.45, outB), k = io3(clamp((t - s0 - 0.35) / 0.4))
  const sz = Math.min(86, 980 / (l2.length * 0.64))
  return (
    <div style={{ position: 'absolute', left: 0, top: 290, width: 1080, zIndex: 55, textAlign: 'center' }}>
      {t >= s0 && <div style={{ opacity: clamp(q1 * 3), transform: `translateY(${(1 - q1) * -50}px)` }}><T size={60} style={{ letterSpacing: 1 }}>{l1}</T></div>}
      {t >= s0 + 0.15 && (
        <div style={{ position: 'relative', display: 'inline-block', marginTop: 8, opacity: clamp(q2 * 3), transform: `translateY(${(1 - q2) * -60}px) scale(${0.85 + 0.15 * q2})` }}>
          <div style={{ position: 'absolute', left: -18, right: -18, top: 8, bottom: 2, background: bar, borderRadius: 18, transform: `scaleX(${k}) skewX(-6deg)`, transformOrigin: 'left' }} />
          <T size={sz} style={{ position: 'relative', whiteSpace: 'nowrap', letterSpacing: -1 }}>{l2}</T>
        </div>
      )}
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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1468, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} style={{ whiteSpace: 'nowrap', background: '#fff', padding: '10px 26px', borderRadius: 999, boxShadow: '0 16px 34px rgba(15,23,42,.25)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 14, background: p.k ? C.ama : 'transparent', color: C.ink, opacity: t >= p.t0 - 0.03 ? 1 : 0.35 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Suave = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <AbsoluteFill style={{ background: '#fff', overflow: 'hidden' }}>
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        const ap = i === 0 ? 1 : out3(clamp((t - x.s0 + 0.05) / 0.55))
        if (!Sc || ap <= 0 || (t > x.s1 + 0.7 && i < E.length - 1)) return null
        const R = ap * 2300, emp = 0.68 * (1 + 0.025 * clamp((t - x.s0) / (x.s1 - x.s0)))
        return (
          <div key={i} style={{ position: 'absolute', inset: 0, background: FONDOS[x.tipo], zIndex: 10 + i, clipPath: i === 0 ? 'none' : `circle(${R}px at 540px 1000px)`, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: -200 + Math.sin(t * 0.6 + i) * 60, top: 1250, width: 700, height: 700, borderRadius: '50%', background: 'rgba(255,255,255,.45)' }} />
            <div style={{ position: 'absolute', right: -240 + Math.cos(t * 0.5 + i) * 60, top: 380 + Math.sin(t * 0.4) * 40, width: 560, height: 560, borderRadius: '50%', background: 'rgba(255,255,255,.35)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(15,23,42,.10) 3px, transparent 3px)', backgroundSize: '54px 54px', backgroundPosition: `${(t * 18) % 54}px ${(t * 10) % 54}px` }} />
            {t >= x.s0 - 0.02 && <Gancho t={t} tipo={x.tipo} s0={x.s0 + 0.1} />}
            <div style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 1380, transform: `scale(${emp})`, transformOrigin: 'center top', zIndex: 20 }}><Sc t={t} s0={x.s0} h={x.h} /></div>
          </div>
        )
      })}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
