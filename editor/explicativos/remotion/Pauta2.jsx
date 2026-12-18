// Diseño «pauta2» (NIOVA · «jamás vas a poder tener controlado tu negocio al 100%», 4:5 = 1080×1350 para pauta de Facebook).
// Arriba tu cara (recorte nativo); abajo el escenario de cada idea: medidor que nunca llega al 100% → contador que rebobina a 1995 (a pantalla completa, sepia)
// → presentación con sectores → migración 0→100% → llamada GRATUITA con botón. Tipografía: Unbounded (ancha) + Space Grotesk + Space Mono.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, Img, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta2.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, tipea, rnd } from './Tomas.jsx'

const Q = { bg: '#060912', pan: '#0e1424', pan2: '#162036', azu: '#3d7bff', cia: '#27e0ff', nar: '#ff8a1f', roj: '#ff3b4e', ver: '#2ee59d', bla: '#fff', gri: '#8a93ad', sep: '#d9c4a0', sepD: '#6e5230', pap: '#efe4cc' }
const U = "'Unbounded', 'Arial Black', sans-serif"
const G = "'Space Grotesk', 'Helvetica Neue', sans-serif"
const M = "'Space Mono', 'Menlo', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const PY = 760 // dónde empieza el escenario (debajo de tu cara)

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta2'))
  React.useEffect(() => {
    const caras = [new FontFace('Unbounded', `url(${staticFile('Unbounded.ttf')})`, { weight: '200 900' }), new FontFace('Space Grotesk', `url(${staticFile('SpaceGrotesk.ttf')})`, { weight: '300 700' }), new FontFace('Space Mono', `url(${staticFile('SpaceMono.ttf')})`, { weight: '700' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = G, size = 40, c = Q.bla, w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>

// escenario de abajo: aparece subiendo desde el borde y se va hacia abajo
const Escena = ({ t, a, b, children }) => {
  if (t < a - 0.02 || t > b + 0.3) return null
  const q = pr(t, a, 0.45, outB), sal = pr(t, b - 0.05, 0.25, io3)
  return <div style={{ position: 'absolute', left: 0, top: PY, width: 1080, height: 590, background: `linear-gradient(180deg, ${Q.pan2}, ${Q.bg})`, borderTop: `6px solid ${Q.cia}`, transform: `translateY(${(1 - q) * 600 + sal * 600}px)`, zIndex: 30, overflow: 'hidden' }}>{children(t - a)}</div>
}
// pantalla completa (círculo que se abre); la fila de arriba (1 px) queda transparente para conservar el alfa del PNG
const Full = ({ t, a, b, bg, children }) => {
  if (t < a - 0.02 || t > b + 0.3) return null
  const p = io3(clamp((t - a) / 0.38)), sal = clamp((t - (b - 0.1)) / 0.2)
  return <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 1, background: bg, zIndex: 50, clipPath: `circle(${p * 135}% at 50% 56%)`, opacity: 1 - sal, overflow: 'hidden' }}>{children(t - a)}</div>
}

/* ───── 0 · medidor de control: sube y nunca llega al 100% ───── */
const Medidor = ({ t, W, a }) => {
  const lt = t - a, rise = pr(t, W.ctl - 0.15, W.cien - W.ctl + 0.55, io3)
  const post = clamp((t - (W.cien + 0.3)) / 0.5)
  const v = (0.92 * rise) * (1 - post * 0.3) + (t > W.cien + 0.3 ? Math.sin(t * 7) * 0.012 * post : 0)
  const R = 240, L = Math.PI * R, cx = 540, cy = 430
  const col = v > 0.8 ? Q.nar : Q.cia
  const ang = Math.PI * (1 - v)
  const nx = cx + Math.cos(ang) * (R - 30), ny = cy - Math.sin(ang) * (R - 30)
  const cien = pr(t, W.cien - 0.05, 0.3, outB)
  return (
    <>
      <Tx f={M} size={26} c={Q.gri} style={{ position: 'absolute', left: 0, width: 1080, top: 24, textAlign: 'center', letterSpacing: 6, opacity: pr(lt, 0.1, 0.3) }}>CONTROL DE TU NEGOCIO</Tx>
      <svg width="1080" height="590" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="38" strokeLinecap="round" />
        <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={col} strokeWidth="38" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - v)} style={{ filter: `drop-shadow(0 0 18px ${col})` }} />
        {Array.from({ length: 11 }, (_, i) => { const A = Math.PI * (1 - i / 10), r1 = R + 34, r2 = R + 52; return <line key={i} x1={cx + Math.cos(A) * r1} y1={cy - Math.sin(A) * r1} x2={cx + Math.cos(A) * r2} y2={cy - Math.sin(A) * r2} stroke={i === 10 ? Q.roj : 'rgba(255,255,255,.35)'} strokeWidth={i === 10 ? 7 : 4} /> })}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth="9" strokeLinecap="round" /><circle cx={cx} cy={cy} r="20" fill="#fff" />
      </svg>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 290, textAlign: 'center' }}><Tx f={U} size={116} c="#fff" w={800}>{Math.round(v * 100)}%</Tx></div>
      <div style={{ position: 'absolute', left: cx + R - 70, top: cy + 28, opacity: clamp(cien * 3), transform: `scale(${0.5 + 0.5 * cien})` }}><Tx f={U} size={46} c={Q.roj} w={800} style={{ position: 'relative' }}>100%<div style={{ position: 'absolute', left: -8, right: -8, top: '48%', height: 8, background: Q.roj, borderRadius: 4, transform: 'rotate(-8deg)' }} /></Tx></div>
      {t >= W.cien && (() => { const q = pr(t, W.cien + 0.1, 0.3, outB); return <Abs x={150} y={430} o={clamp(q * 4)} s={2.2 - 1.2 * q} r={-7 * q} origen="50% 50%"><div style={{ border: `9px solid ${Q.roj}`, borderRadius: 18, background: 'rgba(6,9,18,.92)', padding: '8px 34px' }}><Tx f={U} size={54} c={Q.roj} w={900} style={{ whiteSpace: 'nowrap', letterSpacing: 2 }}>NUNCA AL 100%</Tx></div></Abs> })()}
    </>
  )
}

/* ───── 1 · «manera antigua»: el año rebobina a 1995 y se apilan las herramientas viejas (pantalla completa, sepia) ───── */
const OLD = [['📓', 'cuaderno'], ['☎️', 'teléfono'], ['📠', 'fax'], ['🗂️', 'carpetas'], ['🧮', 'calculadora']]
const Antigua = ({ t, W, a }) => {
  const lt = t - a
  const y = Math.round(2026 - 31 * io3(clamp((t - (W.man - 0.1)) / (W.ant - W.man + 0.7))))
  const flick = 0.04 * Math.sin(t * 60) + 0.02 * rnd(Math.floor(t * 24))
  const stamp = pr(t, W.ant + 0.05, 0.3, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, #3a2a16, #14100a)`, filter: `sepia(.45) brightness(${1 + flick})` }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 2px, transparent 2px 6px)' }} />
      <Tx f={M} size={30} c={Q.sep} style={{ position: 'absolute', left: 0, width: 1080, top: 78, textAlign: 'center', letterSpacing: 7, opacity: pr(lt, 0.1, 0.3) }}>TU FORMA DE MANEJAR EL NEGOCIO</Tx>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 150, textAlign: 'center', transform: `scale(${1 + 0.05 * Math.sin(t * 40) * (y < 2026 ? 1 : 0)})` }}><Tx f={U} size={250} c={y <= 2000 ? Q.sep : '#fff'} w={900} style={{ letterSpacing: -6, textShadow: `0 0 50px ${Q.nar}66` }}>{y}</Tx></div>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 800, display: 'flex', justifyContent: 'center', gap: 16, padding: '0 12px' }}>
        {OLD.map(([e, n], i) => { const q = pr(t, W.pas + i * 0.24 - 0.1, 0.45, outB); return <div key={i} style={{ width: 188, height: 250, background: Q.pap, border: `5px solid ${Q.sepD}`, borderRadius: 14, boxShadow: '10px 12px 0 rgba(0,0,0,.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `translateY(${(1 - q) * -760}px) rotate(${(i - 2) * 4 + (1 - q) * 20}deg)`, opacity: clamp(q * 4) }}><Emo size={96}>{e}</Emo><Tx f={M} size={26} c={Q.sepD}>{n}</Tx></div> })}
      </div>
      {stamp > 0 && <Abs x={110} y={440} o={clamp(stamp * 4)} s={2.5 - 1.5 * stamp} r={-8 * stamp} origen="50% 50%"><div style={{ border: `12px solid ${Q.roj}`, borderRadius: 20, background: 'rgba(20,16,10,.9)', padding: '8px 40px' }}><Tx f={U} size={96} c={Q.roj} w={900} style={{ letterSpacing: 2 }}>ANTIGUO</Tx></div></Abs>}
    </div>
  )
}

/* ───── 2 · presentación + sectores (cintas que corren en sentidos opuestos) ───── */
const SEC = [['🩺', 'Clínicas'], ['🏫', 'Colegios'], ['🔧', 'Ferreterías'], ['⚖️', 'Abogados'], ['💇', 'Salones'], ['🏋️', 'Gimnasios'], ['🍽️', 'Restaurantes'], ['🦷', 'Odontólogos']]
const Presenta = ({ t, W, a }) => {
  const lt = t - a
  const qN = pr(t, W.nom - 0.1, 0.4, outB), qC = pr(t, W.con - 0.05, 0.35, outB), qA = pr(t, W.aut - 0.1, 0.4, outB), qS = pr(t, W.con - 0.1, 0.5, outB)
  return (
    <>
      <Abs x={36} y={34} o={clamp(qN * 3)} s={0.6 + 0.4 * qN} origen="0 0"><div style={{ display: 'flex', alignItems: 'center', gap: 16, background: Q.azu, borderRadius: 22, padding: '12px 30px', boxShadow: `0 0 36px ${Q.azu}88` }}><Tx f={U} size={50} c="#fff" w={800}>NICOLÁS</Tx><Tx f={M} size={26} c="#cfe0ff">· NIOVA.IA</Tx></div></Abs>
      <Abs x={36} y={130} o={clamp(qC * 3)} s={0.7 + 0.3 * qC} origen="0 0"><Tx f={G} size={42} c="#fff" w={700}>Construyo</Tx></Abs>
      <Abs x={36} y={182} o={clamp(qA * 3)} s={0.6 + 0.4 * qA} origen="0 0"><div style={{ display: 'flex', alignItems: 'center', gap: 14, background: Q.cia, borderRadius: 18, padding: '8px 28px' }}><Emo size={44} style={{ transform: `rotate(${t * 140}deg)` }}>⚙️</Emo><Tx f={U} size={40} c={Q.bg} w={800}>SOLUCIONES AUTOMATIZADAS</Tx></div></Abs>
      <div style={{ position: 'absolute', left: 0, top: 290, width: 1080, opacity: clamp(qS * 3) }}>
        <Tx f={M} size={26} c={Q.gri} style={{ letterSpacing: 5, marginLeft: 36, marginBottom: 14 }}>PARA CUALQUIER EMPRESA DE SERVICIOS</Tx>
        {[0, 1, 2].map((r) => <div key={r} style={{ display: 'flex', gap: 18, marginBottom: 16, transform: `translateX(${(r % 2 ? 1 : -1) * ((t - a) * 90) + (r % 2 ? -300 : -100)}px)`, width: 3200 }}>
          {Array.from({ length: 16 }, (_, i) => { const [e, n] = SEC[(i + r * 3) % SEC.length]; return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, background: r === 1 ? Q.azu : Q.pan2, border: `4px solid ${r === 1 ? '#fff' : Q.azu}`, borderRadius: 40, padding: '8px 30px', flexShrink: 0 }}><Emo size={44}>{e}</Emo><Tx f={G} size={38} c="#fff" w={700} style={{ whiteSpace: 'nowrap' }}>{n}</Tx></div> })}
        </div>)}
      </div>
    </>
  )
}

/* ───── 3 · migración 0→100%: lo viejo se tacha y cada módulo nuevo se enciende ───── */
const MODS = [['📅', 'AGENDA', '📓'], ['💰', 'COBROS', '🧮'], ['💬', 'MENSAJES', '☎️'], ['📊', 'REPORTES', '🗂️']]
const Migra = ({ t, W, a }) => {
  const lt = t - a
  const p = pr(t, W.mig - 0.05, W.aut - W.mig + 0.5, io3), full = t >= W.aut + 0.45
  const burst = full ? clamp((t - (W.aut + 0.45)) / 1.1) : 0
  const parts = full ? Array.from({ length: 26 }, (_, i) => { const ang = rnd(i, 3) * Math.PI * 2, d = (60 + rnd(i, 5) * 360) * out3(burst); return { x: 540 + Math.cos(ang) * d, y: 470 + Math.sin(ang) * d * 0.7 + burst * burst * 90, o: 1 - burst, c: [Q.cia, Q.ver, Q.nar, '#fff'][i % 4], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      <Tx f={M} size={26} c={Q.gri} style={{ position: 'absolute', left: 0, width: 1080, top: 22, textAlign: 'center', letterSpacing: 6 }}>{full ? 'SISTEMA AUTOMATIZADO' : 'MIGRANDO…'}</Tx>
      <div style={{ position: 'absolute', left: 30, top: 70, width: 1020, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {MODS.map(([e, n, old], i) => {
          const on = t >= W.mig + 0.1 + i * 0.28, q = pr(t, W.mig + 0.1 + i * 0.28, 0.4, outB)
          return <div key={i} style={{ height: 150, borderRadius: 26, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', background: on ? `linear-gradient(135deg, ${Q.azu}, #1a3fa8)` : Q.pan2, border: `5px solid ${on ? Q.cia : 'rgba(255,255,255,.18)'}`, boxShadow: on ? `0 0 34px ${Q.azu}99` : 'none', transform: `scale(${on ? 1 + 0.12 * Math.exp(-(t - (W.mig + 0.1 + i * 0.28)) * 9) : 1})` }}>
            <Emo size={74} style={{ filter: on ? 'none' : 'sepia(1) grayscale(.4)', opacity: on ? 1 : 0.6 }}>{on ? e : old}</Emo>
            <Tx f={U} size={on ? 38 : 34} c={on ? '#fff' : Q.gri} w={800} style={{ textDecoration: on ? 'none' : 'line-through' }}>{on ? n : 'a mano'}</Tx>
            {on && <div style={{ marginLeft: 'auto', width: 52, height: 52, borderRadius: '50%', background: Q.ver, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q})` }}><Tx f={U} size={30} c={Q.bg} w={900}>✓</Tx></div>}
          </div>
        })}
      </div>
      <div style={{ position: 'absolute', left: 30, top: 450, width: 1020 }}>
        <div style={{ height: 60, borderRadius: 30, background: 'rgba(255,255,255,.1)', border: '4px solid rgba(255,255,255,.25)', overflow: 'hidden', position: 'relative' }}>
          <div style={{ width: `${p * 100}%`, height: '100%', background: full ? Q.ver : `linear-gradient(90deg, ${Q.azu}, ${Q.cia})`, boxShadow: `0 0 26px ${full ? Q.ver : Q.cia}` }} />
        </div>
        <div style={{ position: 'absolute', right: 20, top: 8 }}><Tx f={U} size={34} c={full ? Q.bg : '#fff'} w={900} style={{ textShadow: full ? 'none' : '0 3px 0 #000' }}>{Math.round(p * 100)}%</Tx></div>
      </div>
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)` }} />)}
    </>
  )
}

/* ───── 4 · llamada de diagnóstico GRATUITA + botón ───── */
const Llamada = ({ t, W, a }) => {
  const lt = t - a
  const qL = pr(t, W.lla - 0.1, 0.4, outB), qD = pr(t, W.dia - 0.05, 0.4, outB), g = pr(t, W.gra - 0.05, 0.3, outB), qB = pr(t, W.cli - 0.3, 0.4, outB)
  const tap = clamp((t - W.cli) / 0.3), bote = Math.abs(Math.sin((t - W.aba) * 6)) * 14
  const parts = t >= W.gra ? Array.from({ length: 24 }, (_, i) => { const p = clamp((t - W.gra) / 1.3), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 380) * out3(p); return { x: 540 + Math.cos(ang) * d, y: 190 + Math.sin(ang) * d * 0.6 + p * p * 120, o: 1 - p, c: [Q.cia, Q.nar, Q.ver, '#fff'][i % 4], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      <Abs x={0} y={26} o={clamp(qL * 3)} s={0.7 + 0.3 * qL} style={{ width: 1080, textAlign: 'center' }}><Tx f={U} size={50} c="#fff" w={800} style={{ letterSpacing: 1 }}>LLAMADA DE</Tx></Abs>
      <Abs x={0} y={96} o={clamp(qD * 3)} s={0.7 + 0.3 * qD} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', background: Q.azu, borderRadius: 20, padding: '6px 40px' }}><Tx f={U} size={78} c="#fff" w={900}>DIAGNÓSTICO</Tx></div></Abs>
      {g > 0 && <Abs x={0} y={206} o={clamp(g * 4)} s={2.6 - 1.6 * g} r={-5 * g} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', background: Q.ver, borderRadius: 20, border: `8px solid ${Q.bg}`, padding: '4px 46px', boxShadow: `0 0 50px ${Q.ver}99` }}><Tx f={U} size={84} c={Q.bg} w={900}>GRATUITA</Tx></div></Abs>}
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)` }} />)}
      {qB > 0 && <Abs x={0} y={340 + bote * 0.4} o={clamp(qB * 3)} s={0.6 + 0.4 * qB} style={{ width: 1080, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 18, background: Q.nar, borderRadius: 60, padding: '16px 56px', boxShadow: `0 10px 0 #a24a00, 0 0 40px ${Q.nar}88`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx f={U} size={50} c={Q.bg} w={900}>AGENDAR AHORA</Tx><Tx f={U} size={64} c={Q.bg} w={900} style={{ transform: `translateY(${bote}px)` }}>↓</Tx></div>
        <Emo size={92} style={{ position: 'absolute', left: 650, top: 70 - 16 * Math.sin(tap * Math.PI) + (1 - qB) * 80 }}>👆</Emo>
      </Abs>}
      {t >= W.aba - 0.05 && <Abs x={0} y={500} o={pr(t, W.aba - 0.05, 0.3)} s={1} style={{ width: 1080, textAlign: 'center' }}><Tx f={M} size={34} c={Q.cia} w={700} style={{ letterSpacing: 6 }}>▼ ACÁ ABAJO ▼</Tx></Abs>}
    </>
  )
}

/* ───── subtítulos: Unbounded, palabra activa sobre pastilla azul ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0)
      if (cur.length >= 3 || largo >= 17 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 640, display: 'flex', justifyContent: 'center', zIndex: 80, transform: `translateY(${(1 - q) * 14}px) scale(${0.94 + 0.06 * q})`, opacity: clamp(q * 3) }}>
      <div style={{ fontFamily: U, fontWeight: 800, fontSize: 56, lineHeight: 1.1, whiteSpace: 'nowrap', textTransform: 'uppercase', WebkitTextStroke: '9px #060912', paintOrder: 'stroke fill', textShadow: '0 6px 0 #060912' }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03); return <span key={i} style={{ display: 'inline-block', margin: '0 8px', padding: '0 12px', borderRadius: 12, background: act ? Q.azu : 'transparent', color: '#fff', opacity: on ? 1 : 0.4 }}>{p.w}</span> })}
      </div>
    </div>
  )
}

export const Pauta2 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const choques = [W[0].jam, W[0].cien + 0.05, W[1].ant, W[2].aut, W[3].aut + 0.45, W[4].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  const a1 = S[1] - 0.05, a2 = S[2] - 0.05
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 6 * sh}px, ${Math.cos(t * 77) * 6 * sh}px)` }}>
        <Escena t={t} a={0.05} b={a1}>{() => <Medidor t={t} W={W[0]} a={0.05} />}</Escena>
        <Full t={t} a={a1} b={a2} bg={Q.bg}>{() => <Antigua t={t} W={W[1]} a={a1} />}</Full>
        <Escena t={t} a={a2} b={S[3] - 0.05}>{() => <Presenta t={t} W={W[2]} a={a2} />}</Escena>
        <Escena t={t} a={S[3] - 0.05} b={S[4] - 0.05}>{() => <Migra t={t} W={W[3]} a={S[3] - 0.05} />}</Escena>
        <Escena t={t} a={S[4] - 0.05} b={1e9}>{() => <Llamada t={t} W={W[4]} a={S[4] - 0.05} />}</Escena>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 10, background: 'rgba(6,9,18,.4)', zIndex: 90 }}><div style={{ width: `${clamp(t / h.fin) * 100}%`, height: '100%', background: Q.cia }} /></div>
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
