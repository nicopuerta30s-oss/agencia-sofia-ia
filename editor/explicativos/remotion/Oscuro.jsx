// Diseño «oscuro»: fondo negro con resplandor rojo y violeta, tarjetas de interfaz oscuras, íconos en emoji y subtítulos con la palabra
// clave resaltada en una caja roja. Se arma con datos: cada grupo del guion lleva su `escena` ({ tipo, ... }), sin tocar código.
// Tipos: entrada, titulo, lista, grid, curva, check, pasos, siluetas, emojis, cifra.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const C = { bg: '#050506', card: '#17181d', borde: '#2a2c33', tx: '#f2f3f5', gr: '#8b8f9a', rojo: '#e3213b', verde: '#2fd06b', oro: '#f5c542', vio: '#7c4dff' }
const D = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const Tx = ({ c = C.tx, size = 44, w = 700, children, style }) => <div style={{ fontFamily: D, fontWeight: w, fontSize: size, color: c, lineHeight: 1.15, ...style }}>{children}</div>
const Tarj = ({ children, style }) => <div style={{ background: C.card, border: `2px solid ${C.borde}`, borderRadius: 34, boxShadow: '0 24px 60px rgba(0,0,0,.55)', ...style }}>{children}</div>
const Emo = ({ children, size = 64 }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1 }}>{children}</span>
const Resalta = ({ txt, r, size, base = C.tx }) => {
  if (!r || !txt.includes(r)) return <>{txt}</>
  const [a, b] = txt.split(r)
  return <>{a}<span style={{ color: C.rojo }}>{r}</span>{b}</>
}

// progreso de aparición del elemento i de n dentro de la escena (t local, dur de la escena)
const aparece = (t, i, n, dur) => pr(t, 0.3 + i * Math.min(0.8, Math.max(0.25, (dur - 1) / Math.max(1, n))), 0.45, outB)

/* ───────────── escenas ───────────── */
const Titulo = ({ e, t }) => {
  const q = pr(t, 0.1, 0.5, outB)
  const pulso = 1 + 0.06 * Math.sin(t * 5)
  return (
    <div style={{ position: 'absolute', left: 70, right: 70, top: 520, textAlign: 'center', opacity: clamp(q * 2), transform: `scale(${0.85 + 0.15 * q})` }}>
      {e.icono && <div style={{ marginBottom: 30, transform: `scale(${pulso}) rotate(${Math.sin(t * 3) * 6}deg)` }}><Emo size={190}>{e.icono}</Emo></div>}
      <Tx size={100} style={{ letterSpacing: -2, textShadow: '0 0 50px rgba(227,33,59,.45)' }}><Resalta txt={e.texto} r={e.resalta} /></Tx>
    </div>
  )
}

const Lista = ({ e, t, dur }) => (
  <div style={{ position: 'absolute', left: 70, right: 70, top: 380 }}>
    {e.titulo && <Tx size={40} c={C.gr} style={{ marginBottom: 26, textAlign: 'center' }}>{e.titulo}</Tx>}
    {e.filas.map((f, i) => {
      const q = aparece(t, i, e.filas.length, dur)
      return (
        <Tarj key={i} style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '30px 38px', marginBottom: 22, opacity: clamp(q * 2), transform: `translateX(${(1 - q) * 120}px)` }}>
          <div style={{ transform: `scale(${1 + 0.12 * Math.sin(t * 4 + i)})` }}><Emo size={74}>{f.icono}</Emo></div>
          <Tx size={50} style={{ flex: 1 }}>{f.texto}</Tx>
          {f.valor && <Tx size={54} c={f.color === 'rojo' ? C.rojo : f.color === 'verde' ? C.verde : C.oro}>{f.valor}</Tx>}
        </Tarj>
      )
    })}
  </div>
)

const Grid = ({ e, t, dur }) => {
  const cols = e.columnas ?? 4
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 330 }}>
      {e.titulo && <Tx size={96} style={{ textAlign: 'center', marginBottom: 50, letterSpacing: -2 }}><Resalta txt={e.titulo} r={e.resalta} /></Tx>}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 22 }}>
        {e.items.map((it, i) => {
          const q = aparece(t, i, e.items.length, dur)
          return (
            <Tarj key={i} style={{ padding: '26px 8px 22px', textAlign: 'center', opacity: clamp(q * 2), transform: `scale(${0.7 + 0.3 * q})`, borderRadius: 28 }}>
              <div style={{ width: 120, height: 120, borderRadius: 60, margin: '0 auto 14px', background: it.color ?? C.vio, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{it.emoji ? <Emo size={64}>{it.emoji}</Emo> : <Tx size={60}>{it.letra}</Tx>}</div>
              <Tx size={27} w={500}>{it.nombre}</Tx>
              {it.badge && <div style={{ display: 'inline-block', marginTop: 10, background: C.rojo, borderRadius: 10, padding: '4px 16px' }}><Tx size={22}>{it.badge}</Tx></div>}
            </Tarj>
          )
        })}
      </div>
    </div>
  )
}

const Curva = ({ e, t, dur }) => {
  const a = pr(t, 0.4, Math.max(1, dur * 0.7), io3)
  const pts = (f) => Array.from({ length: 41 }, (_, i) => { const x = i / 40; return `${60 + x * 780},${420 - f(x) * 360}` })
  const n = Math.floor(a * 40)
  const linea = (f, col) => <polyline points={pts(f).slice(0, n + 1).join(' ')} fill="none" stroke={col} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  return (
    <Tarj style={{ position: 'absolute', left: 70, right: 70, top: 420, height: 700, padding: 30 }}>
      <svg width="900" height="500" viewBox="0 0 900 500" style={{ position: 'absolute', left: 30, top: 40 }}>
        <line x1="60" y1="420" x2="860" y2="420" stroke={C.borde} strokeWidth="4" />
        {linea(() => 0.04, C.gr)}
        {linea((x) => Math.pow(x, 2.6), C.verde)}
      </svg>
      <div style={{ position: 'absolute', left: 40, bottom: 28, display: 'flex', gap: 40 }}><Tx size={32} c={C.gr}>— {e.a ?? 'Siempre igual'}</Tx><Tx size={32} c={C.verde}>↗ {e.b ?? 'Avanzan'}</Tx></div>
    </Tarj>
  )
}

const Check = ({ e, t }) => {
  const q = pr(t, 0.15, 0.55, outB), ok = pr(t, 0.7, 0.4, outB)
  return (
    <Tarj style={{ position: 'absolute', left: 70, right: 70, top: 520, padding: '60px 50px', display: 'flex', alignItems: 'center', gap: 36, opacity: clamp(q * 2), transform: `scale(${0.85 + 0.15 * q})` }}>
      <Emo size={130}>{e.icono ?? '🎥'}</Emo>
      <Tx size={78} style={{ flex: 1 }}>{e.texto}<br /><span style={{ color: C.rojo }}>{e.resalta}</span></Tx>
      <div style={{ position: 'absolute', right: -24, top: -24, width: 100, height: 100, borderRadius: 50, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})` }}><Tx size={60} c="#06260f">✓</Tx></div>
    </Tarj>
  )
}

const Pasos = ({ e, t, dur }) => {
  const q = pr(t, 0.1, 0.5, outB)
  const activo = Math.min(e.tabs.length - 1, Math.floor(Math.max(0, t - 0.5) / Math.max(0.5, (dur - 0.7) / e.tabs.length)))
  return (
    <Tarj style={{ position: 'absolute', left: 60, right: 60, top: 360, padding: '34px 30px', opacity: clamp(q * 2), transform: `translateY(${(1 - q) * 40}px)`, background: 'rgba(30,60,40,.5)', borderColor: '#25503a' }}>
      <Tx size={46} style={{ marginBottom: 24 }}>{e.titulo}</Tx>
      <div style={{ display: 'flex', gap: 18 }}>
        {e.tabs.map((x, i) => (
          <div key={i} style={{ flex: 1, borderRadius: 22, padding: '24px 6px', textAlign: 'center', background: i === activo ? '#1c9a4c' : '#202228', border: `2px solid ${i === activo ? '#34d27a' : C.borde}`, transform: `scale(${i === activo ? 1.08 : 1})`, boxShadow: i === activo ? '0 0 40px rgba(52,210,122,.45)' : 'none', transition: 'none' }}>
            <Emo size={56}>{x.icono}</Emo><Tx size={30} style={{ marginTop: 10 }}>{x.texto}</Tx>
          </div>
        ))}
      </div>
    </Tarj>
  )
}

const Siluetas = ({ e, t, dur }) => {
  const filas = 6, cols = 10, tot = filas * cols
  const marcadas = Math.floor(pr(t, 0.6, Math.max(1, dur * 0.7), io3) * (e.resalta ?? 3))
  return (
    <div style={{ position: 'absolute', left: 90, right: 90, top: 520, display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 14 }}>
      {Array.from({ length: tot }, (_, i) => {
        const q = pr(t, 0.05 + (i % cols) * 0.01 + Math.floor(i / cols) * 0.04, 0.4)
        const on = i < marcadas
        const col = on ? C.oro : '#2a2c33'
        return (
          <svg key={i} viewBox="0 0 40 52" style={{ width: '100%', opacity: q * (on ? 1 : 0.7), transform: on ? 'scale(1.12)' : 'none' }}>
            <circle cx="20" cy="14" r="10" fill={col} /><path d="M3 50 C3 32 11 27 20 27 C29 27 37 32 37 50 Z" fill={col} />
          </svg>
        )
      })}
    </div>
  )
}

const Emojis = ({ e, t, dur }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 50 }}>
    {e.items.map((x, i) => { const q = aparece(t, i, e.items.length, dur); return <div key={i} style={{ opacity: clamp(q * 2), transform: `scale(${0.4 + 0.6 * q}) rotate(${(1 - q) * -20}deg)` }}><Emo size={150}>{x}</Emo></div> })}
  </div>
)

const Cifra = ({ e, t, dur }) => {
  const num = parseFloat(String(e.valor).replace(/[^\d.]/g, '')) || 0
  const q = pr(t, 0.2, Math.min(1.4, dur * 0.6), out3)
  const pref = String(e.valor).match(/^[^\d]*/)[0], suf = String(e.valor).match(/[^\d.]*$/)[0]
  const txt = (num * q).toLocaleString('es-CO', { maximumFractionDigits: 0 })
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center' }}>
      <Tx size={190} c={e.color === 'rojo' ? C.rojo : e.color === 'oro' ? C.oro : C.verde} style={{ letterSpacing: -4 }}>{pref}{txt}{suf}</Tx>
      {e.etiqueta && <Tx size={50} c={C.gr} style={{ marginTop: 14 }}>{e.etiqueta}</Tx>}
    </div>
  )
}

const Entrada = ({ e, t, dur }) => {
  const q = pr(t, 0.1, 0.5, outB)
  const txt = e.texto.slice(0, Math.floor(clamp((t - 0.6) / Math.max(0.8, dur * 0.55)) * e.texto.length))
  const env = pr(t, Math.max(1.2, dur * 0.7), 0.3, outB)
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 560, opacity: clamp(q * 2), transform: `translateY(${(1 - q) * 40}px)` }}>
      <Tx size={78} style={{ textAlign: 'center', marginBottom: 40 }}>{e.pregunta}</Tx>
      <Tarj style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '26px 28px 26px 42px', borderRadius: 60 }}>
        <Tx size={44} w={500} c={txt ? C.tx : C.gr} style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>{txt || 'Escribe lo que quieras'}<span style={{ opacity: Math.floor(t * 3) % 2, color: C.rojo }}>|</span></Tx>
        <div style={{ width: 100, height: 100, borderRadius: 50, background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.12 * Math.sin(env * Math.PI)})` }}><Tx size={56}>↑</Tx></div>
      </Tarj>
    </div>
  )
}

const ESC = { entrada: Entrada, titulo: Titulo, lista: Lista, grid: Grid, curva: Curva, check: Check, pasos: Pasos, siluetas: Siluetas, emojis: Emojis, cifra: Cifra }

/* ───────────── fondo y subtítulos ───────────── */
const Fondo = ({ t }) => (
  <>
    <AbsoluteFill style={{ background: C.bg }} />
    <div style={{ position: 'absolute', left: -380, top: -300, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(150,20,40,.5), transparent 65%)', transform: `translate(${Math.sin(t / 3) * 30}px, ${Math.cos(t / 3) * 30}px)` }} />
    <div style={{ position: 'absolute', left: 500, top: 1050, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(80,40,200,.42), transparent 65%)', transform: `translate(${Math.cos(t / 3) * 30}px, ${Math.sin(t / 3) * 30}px)` }} />
    {Array.from({ length: 22 }, (_, i) => {
      const x = (i * 197) % 1080, v = 28 + (i % 5) * 14, y = 1980 - ((t * v + i * 331) % 2100)
      return <div key={i} style={{ position: 'absolute', left: x + Math.sin(t + i) * 18, top: y, width: 4 + (i % 3) * 3, height: 4 + (i % 3) * 3, borderRadius: '50%', background: i % 4 === 0 ? C.rojo : '#ffffff', opacity: 0.12 + (i % 4) * 0.06 }} />
    })}
  </>
)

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
    return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.28)
  })
  if (idx < 0) return null
  const z = trozos[idx]
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1480, display: 'flex', justifyContent: 'center', zIndex: 30 }}>
      <Tx size={62} style={{ whiteSpace: 'nowrap', textShadow: '0 4px 24px rgba(0,0,0,.8)' }}>
        {z.p.map((p, i) => (
          <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: p.k ? '0 14px' : 0, borderRadius: 12, background: p.k ? C.rojo : 'transparent', opacity: t >= p.t0 - 0.03 ? 1 : 0.28 }}>{p.w}</span>
        ))}
      </Tx>
    </div>
  )
}

/* ───────────── composición ───────────── */
export const Oscuro = ({ frases, grupos, marca }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.6
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  const g = grupos[gi]
  const e = g.escena ?? { tipo: 'titulo', texto: g.etiqueta ?? '' }
  const Sc = ESC[e.tipo] ?? Titulo
  const t0 = gs[gi], dur = (gs[gi + 1] ?? total) - t0
  const tl = t - t0
  const sal = gs[gi + 1] ? clamp((gs[gi + 1] - t) / 0.2) : 1, ent = clamp(tl / 0.12)
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <Fondo t={t} />
      <div style={{ position: 'absolute', inset: 0, opacity: Math.min(sal, ent), transformOrigin: '50% 760px', transform: `translateY(${300 + (1 - outB(clamp(tl / 0.5))) * 70}px) scale(${1 + 0.04 * clamp(tl / dur)})` }}><Sc e={e} t={tl} dur={dur} /></div>
      {e.arriba && <div style={{ position: 'absolute', left: 60, right: 60, top: 190, textAlign: 'center' }}><Tx size={46} c={C.gr}>{e.arriba}</Tx></div>}
      {marca && <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', zIndex: 30 }}><Tx size={30} c={C.gr} style={{ letterSpacing: 8 }}>{marca}</Tx></div>}
      <div style={{ position: 'absolute', left: 0, top: 0, width: `${clamp(t / total) * 100}%`, height: 8, background: C.rojo, zIndex: 40 }} />
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
