// Diseño «sofia» (presentación de la herramienta de la agencia de Sofia, voz neuronal).
// Look: lila claro editorial con manchas de color en movimiento, tarjetas de vidrio con sombra suave,
// Bricolage Grotesque + Instrument Serif itálica para el acento, DM Mono para datos.
// Escenas: intro, radar, outliers, diseccion, guiones, edicion, nichos, aprende, cierre.
// Zona segura: gancho entre 150 y 400 px, escenario de 1080×1100 escalado 0.88 desde y=430 (termina ~1400), subtítulos en 1500.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-sofia.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const DISP = "'Bricolage Grotesque', 'Helvetica Neue', sans-serif"
const SERIF = "'Instrument Serif', Georgia, serif"
const MONO = "'DM Mono', Menlo, monospace"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { bg: '#efe9ff', ink: '#1a1033', sub: '#6a6288', vio: '#6b4dff', lil: '#c9b6ff', cor: '#ff5b4a', men: '#1fb57a', mant: '#ffd94d', blu: '#3d8bff', bla: '#ffffff' }
const SOMBRA = '0 40px 80px -30px rgba(70,40,150,.35), 0 8px 20px -8px rgba(70,40,150,.18)'
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const SY = 430, ESC_K = 0.88

const HOOKS = {
  intro: ['Tu agencia', 'en una herramienta'],
  radar: ['Investiga', 'donde está tu público'],
  outliers: ['Encuentra', 'lo que funcionó'],
  diseccion: ['Y te dice', 'por qué funcionó'],
  guiones: ['Ideas y guiones', 'en tu tono'],
  edicion: ['Edita', 'tus videos'],
  nichos: ['Experta en', 'tus nichos'],
  aprende: ['Aprende', 'contigo'],
  cierre: ['Tú, la estrategia.', 'Ella, el resto.'],
}

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Bricolage Grotesque', `url(${staticFile('Bricolage.ttf')})`, { weight: '200 800' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif-Italic.ttf')})`, { style: 'italic' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

/* ───────────── piezas ───────────── */
const T = ({ c = C.ink, size = 40, w = 700, f = DISP, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, letterSpacing: f === DISP ? -0.5 : 0, ...style }}>{children}</div>
const It = ({ c = C.vio, size = 60, children, style }) => <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: size, color: c, lineHeight: 1, ...style }}>{children}</span>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, children, style }) => <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: 'center', ...style }}>{children}</div>
const Vidrio = ({ children, style }) => <div style={{ background: 'rgba(255,255,255,.74)', border: '2px solid rgba(255,255,255,.95)', borderRadius: 40, boxShadow: SOMBRA, color: C.ink, ...style }}>{children}</div>
const Chip = ({ children, bg = C.ink, c = C.bla, size = 32, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: bg, color: c, fontFamily: DISP, fontWeight: 700, fontSize: size, padding: '12px 28px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 14px 30px -12px rgba(26,16,51,.4)', ...style }}>{children}</div>
// aparece con rebote suave y se eleva
const Sube = ({ t, t0, dy = 60, dx = 0, d = 0.55, children, style }) => {
  if (t < t0 - 0.02) return null
  const q = pr(t, t0, d, outB)
  return <div style={{ opacity: clamp(q * 2.5), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.9 + 0.1 * q})`, filter: `blur(${(1 - clamp(q * 1.6)) * 10}px)`, ...style }}>{children}</div>
}
const tipo = (txt, t, t0, cps = 34) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const Brillo = ({ t, t0, x, y, n = 10, r = 220 }) => {
  const d = clamp((t - t0) / 1.1)
  if (t < t0 || d >= 1) return null
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd(i, 2), rr = r * (0.4 + 0.6 * rnd(i, 3)) * out3(d)
    return <Abs key={i} x={x + Math.cos(a) * rr - 20} y={y + Math.sin(a) * rr - 20} o={1 - d} s={0.6 + (1 - d)} r={d * 180}><T size={40} c={[C.vio, C.cor, C.mant, C.men][i % 4]}>✦</T></Abs>
  })
}

/* ───────────── escenas (coordenadas locales 1080×1100) ───────────── */
const MODULOS = [['🔍', 'Investiga', C.blu], ['🧠', 'Analiza', C.vio], ['✍️', 'Guioniza', C.cor], ['🎬', 'Edita', C.men]]
const Intro = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.1, 0.7, outB)
  return (
    <>
      <Abs x={90} y={40} o={clamp(q * 2)} s={0.92 + 0.08 * q}>
        <Vidrio style={{ width: 900, height: 900, padding: 50, boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', gap: 14, marginBottom: 40 }}>{[C.cor, C.mant, C.men].map((c, i) => <div key={i} style={{ width: 26, height: 26, borderRadius: 13, background: c }} />)}<T size={28} w={500} c={C.sub} f={MONO} style={{ marginLeft: 20 }}>agencia-sofia — claude</T></div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 46 }}>
            <T size={40} f={MONO} c={C.vio} w={500}>›</T>
            <T size={40} f={MONO} w={500}>{tipo('Hola Sofi, ¿qué hacemos hoy?', t, h.sof, 30)}<span style={{ opacity: Math.floor(t * 2.2) % 2 }}>▍</span></T>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
            {MODULOS.map(([em, tx, c], i) => (
              <Sube key={i} t={t} t0={h.age + i * 0.16} dy={80}>
                <div style={{ height: 270, borderRadius: 32, background: '#fff', border: `3px solid ${c}22`, boxShadow: `0 24px 40px -24px ${c}`, padding: 34, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ width: 96, height: 96, borderRadius: 28, background: `${c}1f`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={56}>{em}</Emo></div>
                  <T size={50}>{tx}</T>
                </div>
              </Sube>
            ))}
          </div>
        </Vidrio>
      </Abs>
      <Brillo t={t} t0={h.her} x={540} y={520} n={14} r={480} />
    </>
  )
}

const REDES = [['𝕏', 'X', '#111', '#fff', 'x', -90], ['◎', 'Instagram', 'linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)', '#fff', 'ig', -20], ['♪', 'TikTok', '#111', '#25f4ee', 'tt', 50], ['▶', 'YouTube', '#ff0033', '#fff', 'don', 125], ['◉', 'Reddit', '#ff4500', '#fff', 'don', 190], ['✈', 'Telegram', '#2aabee', '#fff', 'pub', 250], ['P', 'Pinterest', '#e60023', '#fff', 'pub', 310]]
const Radar = ({ t, s0, h }) => {
  const cx = 540, cy = 560, R = 430, q = pr(t, s0, 0.6, outB)
  const busca = t < h.com - 0.1 ? tipo('nicho: dermatología', t, h.nic - 0.2, 40) : tipo('@competidor', t, h.com - 0.1, 30)
  return (
    <>
      <div style={{ position: 'absolute', left: cx - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: '50%', opacity: clamp(q * 2), transform: `scale(${0.85 + 0.15 * q})`, background: 'radial-gradient(circle, rgba(255,255,255,.85) 0%, rgba(255,255,255,.4) 70%)', boxShadow: SOMBRA, overflow: 'hidden' }}>
        {[0.33, 0.66, 1].map((k, i) => <div key={i} style={{ position: 'absolute', left: R - R * k + 4, top: R - R * k + 4, width: R * 2 * k - 8, height: R * 2 * k - 8, borderRadius: '50%', border: `2px dashed ${C.lil}` }} />)}
        {t >= h.inv - 0.3 && <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `conic-gradient(from ${(t - h.inv) * 200}deg, rgba(107,77,255,.0) 0deg, rgba(107,77,255,.0) 300deg, rgba(107,77,255,.35) 360deg)`, opacity: clamp((t - h.inv + 0.3) / 0.4) }} />}
        {t >= h.inv && Array.from({ length: 18 }, (_, i) => { const a = rnd(i, 5) * Math.PI * 2, r = R * (0.2 + 0.75 * rnd(i, 6)), t0 = h.inv + rnd(i, 7) * 2.2, d = clamp((t - t0) / 0.4); return t >= t0 ? <div key={i} style={{ position: 'absolute', left: R + Math.cos(a) * r - 9, top: R + Math.sin(a) * r - 9, width: 18, height: 18, borderRadius: 9, background: [C.cor, C.vio, C.men][i % 3], transform: `scale(${outB(d)})`, boxShadow: `0 0 0 ${10 * (1 - d)}px ${C.vio}33` }} /> : null })}
      </div>
      <Abs x={cx - 230} y={cy - 46} o={clamp(q * 2)} style={{ width: 460 }}>
        <div style={{ height: 92, borderRadius: 46, background: C.ink, display: 'flex', alignItems: 'center', gap: 16, padding: '0 30px', boxShadow: '0 20px 40px -14px rgba(26,16,51,.6)' }}><Emo size={38}>🔍</Emo><T size={34} f={MONO} w={500} c="#fff" style={{ whiteSpace: 'nowrap' }}>{busca}<span style={{ opacity: Math.floor(t * 2.2) % 2 }}>▍</span></T></div>
      </Abs>
      {REDES.map(([g, n, bg, c, k, ang], i) => {
        const extra = k === 'don' ? (i - 3) * 0.22 : k === 'pub' ? (i - 5) * 0.2 : 0, t0 = h[k] + extra
        if (t < t0 - 0.02) return null
        const d = pr(t, t0, 0.5, outB), a = (ang * Math.PI) / 180, rr = R + 10, x = cx + Math.cos(a) * rr * 0.98, y = cy + Math.sin(a) * rr * 0.98
        return (
          <Abs key={i} x={x - 80} y={y - 80 + Math.sin(t * 2 + i) * 8} o={clamp(d * 2)} s={0.4 + 0.6 * d}>
            <div style={{ width: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 128, height: 128, borderRadius: 36, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 34px -14px rgba(26,16,51,.55)', border: '4px solid #fff' }}><T size={g === 'P' ? 72 : 66} c={c} w={800} style={{ textShadow: n === 'TikTok' ? '3px 3px 0 #fe2c55' : 'none' }}>{g}</T></div>
              <Chip size={24} bg="#fff" c={C.ink} style={{ padding: '6px 16px' }}>{n}</Chip>
            </div>
          </Abs>
        )
      })}
    </>
  )
}

const BARRAS = [180, 140, 210, 160, 120, 190, 150, 170, 130, 200, 165]
const OUT = 7
const Outliers = ({ t, s0, h }) => {
  const q = pr(t, s0, 0.6, outB), base = 860, alto = (i) => {
    const g = pr(t, h.enc + i * 0.07, 0.5, outB)
    if (i !== OUT) return BARRAS[i] * g
    return BARRAS[i] * g + 520 * pr(t, h.die - 0.05, 0.7, outB)
  }
  const med = 165, vio = t >= h.die - 0.05
  return (
    <>
      <Abs x={60} y={30} o={clamp(q * 2)} s={0.94 + 0.06 * q}>
        <Vidrio style={{ width: 960, height: 980, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 50, top: 44, display: 'flex', alignItems: 'center', gap: 16 }}><T size={36}>Vistas por video</T><T size={26} f={MONO} c={C.sub} w={500}>· últimos 30 días</T></div>
          {BARRAS.map((_, i) => {
            const hh = alto(i), es = i === OUT && vio
            return <div key={i} style={{ position: 'absolute', left: 70 + i * 78, top: base - hh, width: 56, height: hh, borderRadius: 18, background: es ? `linear-gradient(180deg, ${C.cor}, #ff9a6b)` : `linear-gradient(180deg, ${C.lil}, #e4dbff)`, boxShadow: es ? `0 20px 40px -10px ${C.cor}` : 'none' }} />
          })}
          {t >= h.pro - 0.1 && <div style={{ position: 'absolute', left: 50, right: 50, top: base - med, borderTop: `4px dashed ${C.ink}`, opacity: 0.55 * clamp((t - h.pro + 0.1) / 0.3), clipPath: `inset(0 ${100 - 100 * pr(t, h.pro - 0.1, 0.6)}% 0 0)` }}><T size={26} f={MONO} w={500} style={{ position: 'absolute', right: 0, top: -42 }}>promedio</T></div>}
          {vio && <Abs x={70 + OUT * 78 - 100} y={base - alto(OUT) - 150} s={pr(t, h.die + 0.1, 0.5, outB)}><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 256 }}><Emo size={64}>👑</Emo><T size={110} c={C.cor} w={800} style={{ letterSpacing: -4 }}>10×</T></div></Abs>}
          <div style={{ position: 'absolute', left: 0, right: 0, top: base + 20, height: 2, background: '#d9d0f5' }} />
          {t >= h.fun - 0.05 && <Abs x={110} y={base + 40} s={pr(t, h.fun - 0.05, 0.45, outB)} r={-3}><Chip size={34} bg={C.men}>✓ Este sí funcionó · lo estudiamos</Chip></Abs>}
        </Vidrio>
      </Abs>
    </>
  )
}

const PARTES = [['gan', 'Gancho', '0–3 s · pregunta incómoda', C.cor, 140], ['est', 'Estructura', 'problema → giro → solución', C.blu, 360], ['emo', 'Emoción', 'curiosidad + alivio', C.men, 580], ['lla', 'Llamada a la acción', '"Comenta GUÍA"', C.vio, 800]]
const Diseccion = ({ t, s0, h }) => {
  const q = pr(t, s0, 0.6, outB), px = 60, pw = 400, ph = 820, py = 110
  const avance = clamp((t - s0) / (h.lla + 1 - s0))
  return (
    <>
      <Abs x={px} y={py} o={clamp(q * 2)} s={0.9 + 0.1 * q} r={-3 * (1 - q)}>
        <div style={{ width: pw, height: ph, borderRadius: 64, background: C.ink, padding: 16, boxSizing: 'border-box', boxShadow: SOMBRA }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 50, overflow: 'hidden', position: 'relative', background: 'linear-gradient(160deg, #ffb59e 0%, #c9b6ff 55%, #8f7bff 100%)' }}>
            <div style={{ position: 'absolute', left: 90, top: 250, width: 190, height: 190, borderRadius: '50%', background: 'rgba(255,255,255,.55)' }} />
            <div style={{ position: 'absolute', left: 50, top: 450, width: 270, height: 320, borderRadius: '130px 130px 0 0', background: 'rgba(255,255,255,.45)' }} />
            <div style={{ position: 'absolute', left: 30, right: 30, top: 70, textAlign: 'center' }}><T size={34} c="#fff" style={{ textShadow: '0 3px 12px rgba(0,0,0,.3)' }}>¿Sabías que tu crema…?</T></div>
            <div style={{ position: 'absolute', left: 24, right: 24, bottom: 30, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.35)' }}><div style={{ width: `${avance * 100}%`, height: '100%', borderRadius: 4, background: '#fff' }} /></div>
            <div style={{ position: 'absolute', right: 20, bottom: 70, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center' }}>{['♥', '💬', '↗'].map((e, i) => <T key={i} size={40} c="#fff">{e}</T>)}</div>
          </div>
        </div>
      </Abs>
      {t >= h.por - 0.1 && <Abs x={px + pw / 2 - 60} y={py + 300} s={pr(t, h.por - 0.1, 0.5, outB) * (1 + 0.04 * Math.sin(t * 6))} o={1 - pr(t, h.gan + 0.2, 0.3)}><div style={{ width: 120, height: 120, borderRadius: 60, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SOMBRA }}><It size={96} c={C.vio}>?</It></div></Abs>}
      {PARTES.map(([k, n, d, c, y], i) => {
        const t0 = h[k]
        if (t < t0 - 0.05) return null
        const a = pr(t, t0 - 0.05, 0.5, outB), linea = pr(t, t0 - 0.05, 0.4)
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: px + pw - 40, top: y + 62, width: 140 * linea, height: 4, background: c, borderRadius: 2 }} />
            <div style={{ position: 'absolute', left: px + pw - 52, top: y + 52, width: 24, height: 24, borderRadius: 12, background: c, boxShadow: `0 0 0 8px ${c}33` }} />
            <Abs x={px + pw + 100} y={y} o={clamp(a * 2)} style={{ transform: `translateX(${(1 - a) * 80}px)` }}>
              <Vidrio style={{ width: 470, padding: '22px 30px', borderRadius: 30, borderLeft: `10px solid ${c}` }}>
                <T size={40}>{n}</T>
                <T size={26} w={500} c={C.sub} f={MONO} style={{ marginTop: 8 }}>{d}</T>
              </Vidrio>
            </Abs>
          </React.Fragment>
        )
      })}
    </>
  )
}

const IDEAS = [['Mito vs. realidad', C.mant, -8], ['El error más común', '#bff0da', 4], ['Antes / después', '#dcd0ff', -2]]
const LINEAS = [['GANCHO', '¿Sabías que el 80 % usa mal el protector?'], ['DESARROLLO', '3 errores que envejecen tu piel…'], ['CTA', 'Comenta RUTINA y te la envío']]
const Guiones = ({ t, s0, h }) => {
  const doc = pr(t, h.esc - 0.1, 0.6, outB)
  const ton = pr(t, h.ton - 0.05, 0.5, outB)
  return (
    <>
      {IDEAS.map(([n, bg, r], i) => {
        const t0 = h.ide - 0.15 + i * 0.18
        if (t < t0) return null
        const a = pr(t, t0, 0.5, outB), sale = doc
        return <Abs key={i} x={70 + i * 300} y={40 + (1 - a) * 200 - sale * 10} o={clamp(a * 2)} r={r * a} s={1 - 0.12 * sale}><div style={{ width: 320, height: 250, background: bg, borderRadius: 24, padding: 28, boxSizing: 'border-box', boxShadow: '0 24px 40px -20px rgba(26,16,51,.45)' }}><T size={24} f={MONO} w={500} c={C.sub}>IDEA {i + 1}</T><T size={40} style={{ marginTop: 14 }}>{n}</T></div></Abs>
      })}
      {t >= h.esc - 0.1 && (
        <Abs x={90} y={250 + (1 - doc) * 300} o={clamp(doc * 2)}>
          <Vidrio style={{ width: 900, height: 760, padding: 50, boxSizing: 'border-box', background: 'rgba(255,255,255,.92)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 34 }}><T size={44}>Guion · Reel 01</T><Chip size={26} bg={C.vio}>45 s</Chip></div>
            {LINEAS.map(([k, tx], i) => {
              const t0 = h.gui - 0.1 + i * 0.75
              return (
                <div key={i} style={{ marginBottom: 34, opacity: t >= t0 ? 1 : 0.25 }}>
                  <T size={24} f={MONO} w={500} c={[C.cor, C.blu, C.men][i]}>{k}</T>
                  <T size={38} w={500} style={{ marginTop: 8, minHeight: 42 }}>{t >= t0 ? tipo(tx, t, t0, 46) : ''}</T>
                </div>
              )
            })}
            {t >= h.ton - 0.05 && (
              <div style={{ marginTop: 10, opacity: clamp(ton * 2), display: 'flex', alignItems: 'center', gap: 20 }}>
                <T size={28} f={MONO} w={500} c={C.sub}>TONO</T>
                <div style={{ position: 'relative', width: 420, height: 16, borderRadius: 8, background: '#e6dfff' }}><div style={{ position: 'absolute', left: 0, top: 0, height: 16, width: 60 + 260 * ton, borderRadius: 8, background: C.vio }} /><div style={{ position: 'absolute', left: 40 + 260 * ton, top: -12, width: 40, height: 40, borderRadius: 20, background: '#fff', boxShadow: '0 6px 14px rgba(26,16,51,.3)' }} /></div>
                <It size={44}>cercano · experto</It>
              </div>
            )}
          </Vidrio>
        </Abs>
      )}
    </>
  )
}

const HERR = [['cor', '✂️', 'Cortes'], ['sub', '💬', 'Subtítulos'], ['zoo', '🔍', 'Zooms'], ['son', '🔊', 'Sonidos']]
const CLIPS = [[0, 150, '#ffc9b0'], [160, 120, '#c9b6ff'], [290, 190, '#b8f0da'], [490, 140, '#ffe9a6'], [640, 200, '#c8dcff']]
const Edicion = ({ t, s0, h }) => {
  const q = pr(t, s0, 0.6, outB), zoom = 1 + 0.18 * pr(t, h.zoo - 0.05, 0.45, outB) - 0.18 * pr(t, h.son + 0.3, 0.6, io3)
  const corte = pr(t, h.cor - 0.1, 0.6, io3)
  const estilo = t >= h.est - 0.05
  return (
    <>
      <Abs x={330} y={0} o={clamp(q * 2)} s={0.9 + 0.1 * q}>
        <div style={{ width: 420, height: 600, borderRadius: 44, background: C.ink, padding: 12, boxSizing: 'border-box', boxShadow: SOMBRA }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 34, overflow: 'hidden', position: 'relative', background: 'linear-gradient(170deg,#ffd7c4,#e9c7ff)' }}>
            <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 40%' }}>
              <div style={{ position: 'absolute', left: 120, top: 150, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,.7)' }} />
              <div style={{ position: 'absolute', left: 80, top: 330, width: 240, height: 300, borderRadius: '120px 120px 0 0', background: 'rgba(255,255,255,.55)' }} />
            </div>
            {t >= h.sub - 0.05 && <div style={{ position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', transform: `scale(${pr(t, h.sub - 0.05, 0.35, outB)})` }}><T size={40} c="#fff" w={800} style={{ background: C.ink, padding: '6px 18px', borderRadius: 12 }}>esto <span style={{ color: C.mant }}>cambia</span> todo</T></div>}
            {t >= h.gra - 0.1 && t < h.edi + 0.3 && <div style={{ position: 'absolute', left: 28, top: 28, display: 'flex', alignItems: 'center', gap: 10 }}><div style={{ width: 22, height: 22, borderRadius: 11, background: C.cor, opacity: Math.floor(t * 3) % 2 ? 1 : 0.3 }} /><T size={26} c="#fff" f={MONO} w={500}>REC</T></div>}
          </div>
        </div>
      </Abs>
      <Abs x={60} y={640} o={clamp(q * 2)}>
        <Vidrio style={{ width: 960, height: 250, padding: '30px 40px', boxSizing: 'border-box', position: 'relative' }}>
          <div style={{ position: 'relative', height: 90 }}>
            {CLIPS.map(([x, w, c], i) => <div key={i} style={{ position: 'absolute', left: x + corte * i * 8, top: 0, width: w - corte * 10, height: 90, borderRadius: 16, background: c, border: '3px solid #fff' }} />)}
            {t >= h.cor - 0.15 && t < h.cor + 0.8 && <div style={{ position: 'absolute', left: corte * 860 - 20, top: -40, height: 170, width: 4, background: C.cor }}><Emo size={50} style={{ position: 'absolute', left: -24, top: -44 }}>✂️</Emo></div>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 80, marginTop: 20 }}>
            {Array.from({ length: 70 }, (_, i) => { const on = t >= h.son - 0.05, v = 12 + 50 * Math.abs(Math.sin(i * 0.7 + t * (on ? 9 : 2))) * (on ? 1 : 0.4); return <div key={i} style={{ width: 8, height: v, borderRadius: 4, background: on && i % 9 === 0 ? C.cor : C.lil }} /> })}
          </div>
        </Vidrio>
      </Abs>
      <div style={{ position: 'absolute', left: 60, top: 930, width: 960, display: 'flex', justifyContent: 'space-between' }}>
        {HERR.map(([k, em, n], i) => {
          const on = t >= h[k] - 0.05, a = pr(t, h[k] - 0.05, 0.4, outB)
          return <div key={i} style={{ transform: `scale(${on ? 0.92 + 0.08 * a : 0.92}) translateY(${on ? -8 * a : 0}px)`, opacity: on ? 1 : 0.4 }}><Chip size={30} bg={on ? C.ink : '#fff'} c={on ? '#fff' : C.ink}><Emo size={30}>{em}</Emo>{n}</Chip></div>
        })}
      </div>
      {estilo && <Abs x={760} y={60} o={clamp(pr(t, h.est - 0.05, 0.4) * 2)} s={pr(t, h.est - 0.05, 0.5, outB)} r={4}><Vidrio style={{ padding: '22px 26px', borderRadius: 28 }}><T size={22} f={MONO} w={500} c={C.sub}>ESTILO</T>{['Dinámico', 'Minimal', 'Editorial'].map((n, i) => <T key={i} size={32} c={i === 0 ? C.vio : C.ink} style={{ marginTop: 8 }}>{i === 0 ? '● ' : '○ '}{n}</T>)}</Vidrio></Abs>}
    </>
  )
}

const Nichos = ({ t, s0, h }) => {
  const a = pr(t, h.cri - 0.15, 0.6, outB), b = pr(t, h.der - 0.15, 0.6, outB)
  const traz = pr(t, h.cri, 1.4, io3)
  const pts = [[0, 200], [80, 170], [150, 190], [230, 120], [300, 140], [380, 70], [460, 90], [540, 20]]
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')
  return (
    <>
      {t >= h.cri - 0.15 && (
        <Abs x={70} y={20 + (1 - a) * 120} o={clamp(a * 2)} r={-2 * a}>
          <Vidrio style={{ width: 940, height: 470, padding: 46, boxSizing: 'border-box', background: 'linear-gradient(140deg, rgba(255,255,255,.9), rgba(255,236,180,.7))', position: 'relative', overflow: 'hidden' }}>
            <T size={26} f={MONO} w={500} c={C.sub}>NICHO 01</T>
            <T size={70} style={{ marginTop: 12 }}>Cripto <It size={84}>& finanzas</It></T>
            <svg width="560" height="230" style={{ position: 'absolute', left: 50, bottom: 30 }}><path d={d} fill="none" stroke={C.men} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="900" strokeDashoffset={900 * (1 - traz)} /></svg>
            <Abs x={680} y={180 + Math.sin(t * 2.4) * 10} s={0.6 + 0.4 * a} r={-8}><div style={{ width: 190, height: 190, borderRadius: 95, background: 'linear-gradient(135deg,#ffd94d,#f7931a)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px -12px #f7931a' }}><div style={{ position: "relative" }}><T size={120} c="#fff" w={800}>B</T>{[[24, -14], [50, -14], [24, 112], [50, 112]].map(([x, y], j) => <div key={j} style={{ position: "absolute", left: x, top: y, width: 9, height: 30, background: "#fff", borderRadius: 4 }} />)}</div></div></Abs>
          </Vidrio>
        </Abs>
      )}
      {t >= h.der - 0.15 && (
        <Abs x={70} y={530 + (1 - b) * 120} o={clamp(b * 2)} r={2 * b}>
          <Vidrio style={{ width: 940, height: 470, padding: 46, boxSizing: 'border-box', background: 'linear-gradient(140deg, rgba(255,255,255,.9), rgba(255,210,220,.7))', position: 'relative', overflow: 'hidden' }}>
            <T size={26} f={MONO} w={500} c={C.sub}>NICHO 02</T>
            <T size={70} style={{ marginTop: 12 }}>Dermatología <br /><It size={84}>& estética</It></T>
            <div style={{ position: 'absolute', right: 60, top: 110, width: 260, height: 260, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 20px 40px -14px rgba(214,41,118,.5)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,#e9b9a0,#c98c74)' }} />
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: "50%", background: 'linear-gradient(135deg,#ffe2d4,#f6c3ad)', clipPath: `inset(0 ${100 - 100 * pr(t, h.est - 0.2, 0.8, io3)}% 0 0)` }} />
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 4, background: '#fff' }} />
            </div>
            <Brillo t={t} t0={h.est} x={750} y={240} n={10} r={180} />
          </Vidrio>
        </Abs>
      )}
    </>
  )
}

const NODOS = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + rnd(i, 1) * 0.3, r = 250 + rnd(i, 2) * 170; return [540 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.95] })
const Aprende = ({ t, s0, h }) => {
  const nivel = 0.35 + 0.25 * pr(t, h.cor, 0.6, outB) + 0.2 * pr(t, h.ref, 0.6, outB) + 0.2 * pr(t, h.mej, 0.6, outB)
  const vuela = (t0, x0, y0) => { const k = pr(t, t0, 0.9, io3); return { x: x0 + (540 - x0) * k, y: y0 + (520 - y0) * k, s: 1 - 0.7 * k, o: k > 0.95 ? 1 - (k - 0.95) * 20 : 1 } }
  const n1 = vuela(h.cor + 0.3, 80, 60), n2 = vuela(h.ref + 0.3, 700, 60)
  return (
    <>
      <svg width="1080" height="1100" style={{ position: 'absolute', left: 0, top: 0 }}>
        {NODOS.map(([x, y], i) => { const t0 = h.usa + i * 0.12, d = pr(t, t0, 0.6); return t >= t0 ? <line key={i} x1={540} y1={520} x2={540 + (x - 540) * d} y2={520 + (y - 520) * d} stroke={C.lil} strokeWidth="4" /> : null })}
      </svg>
      {NODOS.map(([x, y], i) => { const t0 = h.usa + i * 0.12 + 0.3; return t >= t0 ? <Abs key={i} x={x - 22} y={y - 22 + Math.sin(t * 2 + i) * 6} s={pr(t, t0, 0.4, outB)}><div style={{ width: 44, height: 44, borderRadius: 22, background: [C.vio, C.cor, C.men, C.mant, C.blu][i % 5], border: '5px solid #fff', boxShadow: '0 8px 18px -6px rgba(26,16,51,.4)' }} /></Abs> : null })}
      <Abs x={540 - 160} y={520 - 160} s={(0.9 + 0.1 * pr(t, s0, 0.6, outB)) * (1 + 0.06 * pr(t, h.mej, 0.3) * (1 - pr(t, h.mej + 0.3, 0.4)))}>
        <div style={{ width: 320, height: 320, borderRadius: 160, background: `radial-gradient(circle at 35% 30%, #8f7bff, ${C.vio})`, boxShadow: `0 0 0 ${18 + 10 * Math.sin(t * 3)}px ${C.vio}22, ${SOMBRA}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Emo size={90}>🧠</Emo>
          <T size={30} c="#fff" w={600} style={{ marginTop: 10 }}>conocimiento</T>
        </div>
      </Abs>
      {t >= h.cor - 0.1 && n1.o > 0 && <Abs x={n1.x - 170} y={n1.y - 60} s={n1.s * pr(t, h.cor - 0.1, 0.4, outB)} o={n1.o} r={-4}><div style={{ width: 340, background: C.mant, borderRadius: 20, padding: '20px 26px', boxShadow: '0 20px 34px -16px rgba(26,16,51,.5)' }}><T size={24} f={MONO} w={500} c={C.sub}>CORRECCIÓN</T><T size={34} style={{ marginTop: 6 }}>"Menos emojis"</T></div></Abs>}
      {t >= h.ref - 0.1 && n2.o > 0 && <Abs x={n2.x - 140} y={n2.y - 100} s={n2.s * pr(t, h.ref - 0.1, 0.4, outB)} o={n2.o} r={5}><div style={{ width: 280, height: 200, borderRadius: 24, background: 'linear-gradient(135deg,#ffb59e,#8f7bff)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 34px -16px rgba(26,16,51,.5)' }}><T size={70} c="#fff">▶</T><Chip size={22} bg="#fff" c={C.ink} style={{ position: 'absolute', bottom: -18, padding: '6px 14px' }}>referencia</Chip></div></Abs>}
      <Abs x={190} y={990}>
        <div style={{ width: 700, display: 'flex', alignItems: 'center', gap: 22 }}>
          <T size={30} f={MONO} w={500} c={C.sub}>NIVEL</T>
          <div style={{ flex: 1, height: 26, borderRadius: 13, background: '#fff', overflow: 'hidden', boxShadow: 'inset 0 2px 6px rgba(26,16,51,.15)' }}><div style={{ width: `${nivel * 100}%`, height: '100%', borderRadius: 13, background: `linear-gradient(90deg, ${C.vio}, ${C.cor})` }} /></div>
          <T size={34} c={C.vio}>{Math.round(nivel * 100)}%</T>
        </div>
      </Abs>
      <Brillo t={t} t0={h.mej} x={540} y={520} n={16} r={360} />
    </>
  )
}

const TAREAS = ['Investigación', 'Análisis', 'Guiones', 'Edición']
const Cierre = ({ t, s0, h }) => {
  const a = pr(t, h.tu - 0.15, 0.6, outB), b = pr(t, h.ell - 0.15, 0.6, outB), fin = pr(t, h.pes + 0.5, 0.8, outB)
  return (
    <>
      <div style={{ opacity: 1 - fin, transform: `translateY(${-80 * fin}px) scale(${1 - 0.1 * fin})` }}>
        {t >= h.tu - 0.15 && (
          <Abs x={60} y={40 + (1 - a) * 100} o={clamp(a * 2)} r={-2}>
            <div style={{ width: 460, height: 620, borderRadius: 40, background: C.ink, padding: 44, boxSizing: 'border-box', boxShadow: SOMBRA, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <T size={30} f={MONO} w={500} c={C.lil}>TÚ</T>
              <Emo size={150} style={{ alignSelf: 'center' }}>♟️</Emo>
              <It size={96} c="#fff">la estrategia</It>
            </div>
          </Abs>
        )}
        {t >= h.ell - 0.15 && (
          <Abs x={560} y={40 + (1 - b) * 100} o={clamp(b * 2)} r={2}>
            <Vidrio style={{ width: 460, height: 620, padding: 44, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <T size={30} f={MONO} w={500} c={C.sub}>ELLA</T>
              <div>{TAREAS.map((x, i) => { const t0 = h.ell + 0.1 + i * 0.16, ok = t >= t0; return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16, opacity: ok ? 1 : 0.3 }}><div style={{ width: 44, height: 44, borderRadius: 22, background: ok ? C.men : '#e6dfff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok ? pr(t, t0, 0.35, outB) : 1})` }}><T size={28} c="#fff">✓</T></div><T size={38}>{x}</T></div> })}</div>
              <It size={80} c={C.vio}>el trabajo pesado</It>
            </Vidrio>
          </Abs>
        )}
      </div>
      {t >= h.pes + 0.5 && (
        <Abs x={0} y={720} o={clamp(fin * 2)} s={0.85 + 0.15 * fin} style={{ width: 1080, textAlign: 'center' }}>
          <T size={30} f={MONO} w={500} c={C.sub}>HECHA PARA SOFIA</T>
          <T size={110} w={800} style={{ marginTop: 10, letterSpacing: -3 }}>Tu agencia</T>
          <It size={130} c={C.vio}>con IA ✦</It>
        </Abs>
      )}
      <Brillo t={t} t0={h.pes + 0.55} x={540} y={850} n={18} r={460} />
    </>
  )
}

const ESC = { intro: Intro, radar: Radar, outliers: Outliers, diseccion: Diseccion, guiones: Guiones, edicion: Edicion, nichos: Nichos, aprende: Aprende, cierre: Cierre }

/* ───────────── gancho ───────────── */
const Gancho = ({ t, tipo: tp, s0 }) => {
  const [l1, l2] = HOOKS[tp]
  const a = pr(t, s0 + 0.02, 0.55, outB), b = pr(t, s0 + 0.18, 0.6, outB)
  return (
    <div style={{ position: 'absolute', left: 0, top: 150, width: 1080, textAlign: 'center', zIndex: 55 }}>
      <div style={{ opacity: clamp(a * 2), transform: `translateY(${(1 - a) * 50}px)`, filter: `blur(${(1 - clamp(a * 1.5)) * 12}px)` }}><T size={92} w={800} style={{ letterSpacing: -3 }}>{l1}</T></div>
      <div style={{ opacity: clamp(b * 2), transform: `translateY(${(1 - b) * 50}px)`, filter: `blur(${(1 - clamp(b * 1.5)) * 12}px)`, marginTop: -4 }}><It size={104}>{l2}</It></div>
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
      if (cur.length >= 4 || largo >= 22 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => {
    const sig = trozos[i + 1]
    return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25)
  })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.22, outB)
  return (
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1500, display: 'flex', justifyContent: 'center', zIndex: 60, opacity: clamp(q * 2), transform: `translateY(${(1 - q) * 20}px)` }}>
      <div style={{ background: 'rgba(255,255,255,.85)', borderRadius: 26, padding: '12px 30px', boxShadow: '0 18px 40px -18px rgba(70,40,150,.45)', whiteSpace: 'nowrap' }}>
        {z.p.map((p, i) => {
          const dicha = t >= p.t0 - 0.03
          return p.k
            ? <span key={i} style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 66, color: dicha ? C.vio : '#b9b0d6', marginRight: 14 }}>{p.w}</span>
            : <span key={i} style={{ fontFamily: DISP, fontWeight: 700, fontSize: 54, color: dicha ? C.ink : '#b9b0d6', marginRight: 14 }}>{p.w}</span>
        })}
      </div>
    </div>
  )
}

/* ───────────── fondo ───────────── */
const Fondo = ({ t }) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${C.bg} 0%, #f7f2ff 55%, #fbeee9 100%)` }} />
    {[[C.lil, 180, 300, 700, 0.6], ['#ffc9b0', 900, 1300, 760, 0.45], ['#b8f0da', 100, 1600, 620, 0.4], ['#c8dcff', 950, 420, 560, 0.45]].map(([c, x, y, r, o], i) => (
      <div key={i} style={{ position: 'absolute', left: x - r / 2 + Math.sin(t * 0.35 + i * 2) * 70, top: y - r / 2 + Math.cos(t * 0.3 + i) * 70, width: r, height: r, borderRadius: '50%', background: c, opacity: o, filter: 'blur(110px)' }} />
    ))}
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(26,16,51,.10) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px', backgroundPosition: `0 ${(t * 10) % 44}px` }} />
  </>
)

export const Sofia = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <Fondo t={t} />
      {E.map((x, i) => {
        const ult = i === E.length - 1, sal = ult ? 0 : pr(t, x.s1 - 0.22, 0.25, io3)
        return t >= x.s0 && (ult || t < x.s1 + 0.05) ? <div key={i} style={{ opacity: 1 - sal, filter: `blur(${sal * 14}px)` }}><Gancho t={t} tipo={x.tipo} s0={x.s0} /></div> : null
      })}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo], ult = i === E.length - 1
        if (!Sc || t < x.s0 - 0.02 || (!ult && t > x.s1 + 0.3)) return null
        const sal = ult ? 0 : pr(t, x.s1 - 0.08, 0.32, io3), ent = pr(t, x.s0 - 0.02, 0.5, out3)
        const k = ESC_K * (1 + 0.02 * clamp((t - x.s0) / (x.s1 - x.s0))) * (1 - 0.06 * sal) * (0.96 + 0.04 * ent)
        return <div key={i} style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 1100, opacity: (1 - sal) * clamp(ent * 2), filter: sal > 0 ? `blur(${sal * 16}px)` : 'none', transform: `scale(${k})`, transformOrigin: 'center top', zIndex: 20 }}><Sc t={t} s0={x.s0} h={x.h} /></div>
      })}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
