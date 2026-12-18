// Diseño «pauta19» (NIOVA · Clínicas 2 «Lo voy a pensar» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos sobre TU video: la pared blanca se vuelve una VENTANA DE APP con un tablero KANBAN de presupuestos (índigo/violeta, tarjetas de pacientes).
// Retención: «lo voy a pensar…» en grande desde el segundo 0; la tarjeta avanza y se atasca en «Lo voy a pensar» con telarañas mientras nadie llama; al activarse el interruptor de seguimiento
// las tarjetas pasan solas a «Cerrado ✓» y el tablero revela los números.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta19.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const C = { ind: '#4f46e5', vio: '#8b5cf6', ros: '#ff5c8a', ver: '#16a34a', amb: '#f59e0b', tin: '#1e1b4b', gri: '#7b7aa6', fon: '#f4f4ff', bla: '#fff', roj: '#ef4444' }
const MA = "'Manrope', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta19'))
  React.useEffect(() => {
    const caras = [new FontFace('Manrope', `url(${staticFile('Manrope.ttf')})`, { weight: '200 800' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ size = 30, c = C.tin, w = 800, style, children }) => <div style={{ fontFamily: MA, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.4) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.1) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.5, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)

/* ───── ventana ───── */
const PX = 40, PY = 262, PW = 1000, PH = 506
const COLX = [18, 264, 510, 756]
const COLS = [['VALORACIÓN', C.ind], ['PRESUPUESTO', C.vio], ['LO VOY A PENSAR…', C.amb], ['CERRADO ✓', C.ver]]
const slotY = (i) => 106 + i * 94

const Ventana = ({ t, W, children }) => {
  const on = t >= W[4].ins
  return (
    <div style={{ position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 26, overflow: 'hidden', background: C.fon, boxShadow: `0 22px 48px rgba(30,27,75,.5), 0 0 0 6px ${C.tin}`, zIndex: 4 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 48, background: '#fff', borderBottom: '2px solid #e4e4f7', display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px' }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        <Tx size={20} c={C.gri} w={700} style={{ marginLeft: 12 }}>Presupuestos · Clínica Dental</Tx>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Tx size={18} c={on ? C.ver : C.gri} w={700}>Seguimiento automático</Tx>
          <div style={{ width: 52, height: 28, borderRadius: 14, background: on ? C.ver : '#cfcfe8', position: 'relative' }}><div style={{ position: 'absolute', top: 3, left: on ? 27 : 3, width: 22, height: 22, borderRadius: 11, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,.25)' }} /></div>
        </div>
      </div>
      {COLS.map(([n, c], i) => (
        <div key={n}>
          <div style={{ position: 'absolute', left: COLX[i], top: 56, width: 226, height: 426, borderRadius: 18, background: `${c}12` }} />
          <div style={{ position: 'absolute', left: COLX[i] + 10, top: 64, background: c, borderRadius: 12, padding: '5px 12px' }}><Tx size={20} c="#fff" w={800}>{n}</Tx></div>
        </div>
      ))}
      {children}
    </div>
  )
}

/* ───── tarjetas ───── */
const PAC = {
  A: ['María', 'Ortodoncia', C.ind], B: ['Jorge', 'Implante', C.ros], C: ['Camila', 'Carillas', C.vio], D: ['Andrés', 'Limpieza', C.amb], E: ['Laura', 'Blanqueamiento', C.ver], F: ['Pedro', 'Brackets', C.ind],
}
const mover = (t, tramos) => {
  let col = tramos[0][1], slot = tramos[0][2], x0 = COLX[col], y0 = slotY(slot)
  for (let i = 1; i < tramos.length; i++) {
    const [t0, c, s, d = 0.5] = tramos[i]
    if (t >= t0) { const k = io3(clamp((t - t0) / d)); x0 = lerp(COLX[tramos[i - 1][1]], COLX[c], k); y0 = lerp(slotY(tramos[i - 1][2]), slotY(s), k); col = c; slot = s }
  }
  return { x: x0, y: y0, col, slot }
}
const Tarjeta = ({ t, id, t0, tramos, extra, dim }) => {
  if (t < t0) return null
  const [nom, tr, col] = PAC[id], p = mover(t, tramos), q = pp(t, t0, 0.4)
  return (
    <div style={{ position: 'absolute', left: p.x + 9, top: p.y + 3, width: 208, height: 84, borderRadius: 16, background: '#fff', boxShadow: '0 6px 14px rgba(30,27,75,.16)', opacity: clamp(q * 3) * (dim ? 0.45 : 1), transform: `scale(${0.7 + 0.3 * q}) rotate(${(1 - q) * 6}deg)`, borderLeft: `6px solid ${col}`, boxSizing: 'border-box', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, zIndex: 3 }}>
      <div style={{ width: 42, height: 42, borderRadius: 21, background: col, color: '#fff', textAlign: 'center', lineHeight: '44px', fontFamily: MA, fontWeight: 800, fontSize: 22, flex: 'none' }}>{nom[0]}</div>
      <div style={{ minWidth: 0 }}><Tx size={23}>{nom}</Tx><Tx size={17} c={C.gri} w={600}>{tr}</Tx></div>
      {extra}
    </div>
  )
}

/* ───── capa principal ───── */
const Tablero = ({ t, W, S }) => {
  const cer = W[4].cer
  const mv = W[4].tab + 0.1
  const tA = [[0, 0, 0], [W[0].pre - 0.05, 1, 0, 0.45], [W[0].pen - 0.15, 2, 0, 0.55], [mv, 3, 0, 0.6]]
  const tB = [[0, 1, 0], [W[2].fue, 2, 1, 0.55], [mv + 0.5, 3, 1, 0.6]]
  const tC = [[0, 1, 0], [W[2].con, 2, 2, 0.55], [mv + 1.0, 3, 2, 0.6]]
  const tD = [[0, 1, 0], [W[2].pre, 2, 3, 0.55]]
  const f1 = t >= S[1] && t < S[2]
  const dia = Math.min(15, 1 + Math.floor(clamp((t - W[1].lla) / 1.6) * 14))
  const atasc = (id, t0) => t >= t0 && t < W[4].tab + 0.1
  const wa = (t0) => (t >= t0 ? <Emo size={26} style={{ position: 'absolute', right: 8, top: 6, transform: `scale(${pp(t, t0, 0.35)})` }}>💬</Emo> : null)
  return (
    <>
      <Tarjeta t={t} id="E" t0={0.5} tramos={[[0, 1, 1]]} />
      <Tarjeta t={t} id="F" t0={0.8} tramos={[[0, 0, 1]]} />
      <Tarjeta t={t} id="A" t0={0.2} tramos={tA} extra={<>
        {t >= W[0].pen + 0.4 && t < W[4].tab + 0.1 && <Emo size={24} style={{ position: 'absolute', right: 8, top: 4 }}>{t >= W[1].nad - 0.6 ? '🕸️' : '💭'}</Emo>}
        {f1 && <div style={{ position: 'absolute', right: 6, bottom: 6, background: C.roj, borderRadius: 10, padding: '1px 8px' }}><Tx size={14} c="#fff">DÍA {dia}</Tx></div>}
        {wa(W[4].seg)}
      </>} />
      <Tarjeta t={t} id="B" t0={W[2].fue - 0.4} tramos={tB} extra={<>{atasc('B', W[2].fue + 0.4) && <Emo size={22} style={{ position: 'absolute', right: 8, top: 4 }}>💤</Emo>}{wa(W[4].seg + 0.2)}</>} />
      <Tarjeta t={t} id="C" t0={W[2].con - 0.4} tramos={tC} extra={<>{atasc('C', W[2].con + 0.4) && <Emo size={22} style={{ position: 'absolute', right: 8, top: 4 }}>💤</Emo>}{wa(W[4].seg + 0.4)}</>} />
      <Tarjeta t={t} id="D" t0={W[2].pre - 0.4} tramos={tD} extra={<>{t >= W[2].pre + 0.4 && <Emo size={22} style={{ position: 'absolute', right: 8, top: 4 }}>💤</Emo>}{wa(W[4].seg + 0.6)}</>} />
    </>
  )
}
const Overlays = ({ t, W, S }) => {
  const f = (i) => t >= S[i] - 0.02 && t < (S[i + 1] ?? 1e9) - 0.02
  const items = []
  // hook: «lo voy a pensar…» en grande
  if (t < W[0].dic + 0.4) {
    const q = pp(t, 0.05, 0.4), sal = pr(t, W[0].dic, 0.35)
    items.push(<div key="hook" style={{ position: 'absolute', left: 120, top: 150 - sal * 40, width: 760, opacity: clamp(q * 3) * (1 - sal), transform: `scale(${0.7 + 0.3 * q}) rotate(${-2 + (1 - q) * 4}deg)`, zIndex: 12 }}>
      <div style={{ background: '#fff', border: `6px solid ${C.ind}`, borderRadius: 40, padding: '20px 30px', boxShadow: '0 20px 40px rgba(30,27,75,.35)', position: 'relative' }}>
        <Tx size={72} c={C.tin} style={{ textAlign: 'center' }}>«Lo voy a <span style={{ color: C.amb }}>pensar…</span>»</Tx>
        <Emo size={64} style={{ position: 'absolute', right: -14, bottom: -40 }}>😶</Emo>
      </div>
    </div>)
  }
  if (t >= W[0].dic + 0.2 && t < S[1]) items.push(<Pop key="b2" t={t} t0={W[0].dic + 0.2} x={500} y={170} w={440} h={80} from={0.4}><div style={{ background: '#fff', border: `4px solid ${C.amb}`, borderRadius: 30, padding: '10px 22px', boxShadow: '0 12px 24px rgba(0,0,0,.2)' }}><Tx size={32} c={C.tin}>«lo voy a pensar»</Tx></div></Pop>)
  // F1: nadie llama
  if (f(1)) {
    items.push(<div key="dim" style={{ position: 'absolute', left: 0, top: 48, width: 510, height: 458, background: 'rgba(244,244,255,.72)', zIndex: 8 }} />, <div key="dim2" style={{ position: 'absolute', left: 736, top: 48, width: 264, height: 458, background: 'rgba(244,244,255,.72)', zIndex: 8 }} />)
    items.push(<Pop key="ph" t={t} t0={W[1].lla - 0.1} x={70} y={150} w={400} h={230} from={0.5}><div style={{ background: '#fff', borderRadius: 30, border: `5px solid ${C.ind}`, textAlign: 'center', padding: '16px 0', boxShadow: '0 16px 34px rgba(30,27,75,.3)' }}><Emo size={80} style={{ transform: `rotate(${Math.sin(t * 25) * 10}deg)` }}>☎️</Emo><Tx size={34} style={{ marginTop: 8 }}>0 llamadas</Tx><Tx size={22} c={C.gri} w={600}>nadie le volvió a escribir</Tx></div></Pop>)
    items.push(<Pop key="nad" t={t} t0={W[1].nad - 0.05} x={150} y={390} w={380} h={90} rot={-6} from={1.6}><div style={{ border: `8px solid ${C.roj}`, borderRadius: 18, background: 'rgba(239,68,68,.12)', textAlign: 'center' }}><Tx size={64} c={C.roj}>NADIE</Tx></div></Pop>)
  }
  // F2: la plata más fácil
  if (f(2)) {
    items.push(<Pop key="rib" t={t} t0={W[2].pla - 0.1} x={150} y={60} w={700} h={70} rot={-1} from={0.6} style={{ zIndex: 10 }}><div style={{ background: `linear-gradient(90deg, ${C.amb}, #fbbf24)`, borderRadius: 14, textAlign: 'center', padding: '8px 0', boxShadow: '0 12px 26px rgba(245,158,11,.5)' }}><Tx size={36} c={C.tin}>💰 LA PLATA MÁS FÁCIL</Tx></div></Pop>)
    ;[[W[2].fue, 'YA SE FUERON'], [W[2].con, 'YA TE CONOCEN'], [W[2].pre, 'YA SABEN TU PRECIO']].forEach(([t0, tx], i) => items.push(<Pop key={tx} t={t} t0={t0 - 0.05} x={26} y={150 + i * 86} w={430} h={64} rot={i % 2 ? 1 : -1} style={{ zIndex: 10 }}><div style={{ background: '#fff', border: `4px solid ${C.vio}`, borderRadius: 18, padding: '10px 18px', boxShadow: '0 8px 18px rgba(0,0,0,.18)' }}><Tx size={30} c={C.vio}>✓ {tx}</Tx></div></Pop>))
  }
  // F3: solo faltó seguimiento
  if (f(3)) items.push(<Pop key="seg" t={t} t0={W[3].fal - 0.1} x={60} y={200} w={880} h={130} rot={-1.5} style={{ zIndex: 10 }}><div style={{ background: C.ind, borderRadius: 28, textAlign: 'center', padding: '24px 0', boxShadow: '0 20px 40px rgba(79,70,229,.5)', transform: `scale(${1 + 0.05 * Math.sin(t * 8)})` }}><Tx size={52} c="#fff">🔔 SOLO FALTÓ SEGUIMIENTO</Tx></div></Pop>)
  // F4: reloj en el momento justo + tablero de números abajo
  if (f(4)) {
    items.push(<Pop key="jus" t={t} t0={W[4].jus - 0.05} x={520} y={60} w={330} h={60} rot={2} style={{ zIndex: 10 }}><div style={{ background: C.ver, borderRadius: 16, textAlign: 'center', padding: '8px 0' }}><Tx size={28} c="#fff">⏱ EN EL MOMENTO JUSTO</Tx></div></Pop>)
    if (t >= W[4].tab) {
      const q = pp(t, W[4].tab, 0.5)
      items.push(<div key="kpi" style={{ position: 'absolute', left: 18, top: 440 + (1 - q) * 80, width: 964, height: 54, background: '#fff', borderRadius: 18, boxShadow: '0 8px 20px rgba(0,0,0,.2)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 22px', zIndex: 10 }}>
        <Tx size={20} c={C.gri}>TABLERO</Tx>
        {[['ENVIADOS', C.ind, 0.9], ['SEGUIDOS', C.vio, 0.75], ['CERRADOS', C.ver, clamp((t - W[4].tab - 0.5) / 1.6) * 0.6 + 0.1]].map(([n, c, v]) => <div key={n} style={{ flex: 1 }}><Tx size={14} c={c}>{n}</Tx><div style={{ height: 12, background: '#ececfb', borderRadius: 6, marginTop: 3, overflow: 'hidden' }}><div style={{ width: `${v * 100 * q}%`, height: '100%', background: c }} /></div></div>)}
      </div>)
    }
  }
  // F5: control vs números
  if (f(5)) {
    const rev = t >= W[5].num
    items.push(<div key="dim5" style={{ position: 'absolute', inset: 0, top: 48, background: 'rgba(244,244,255,.82)', zIndex: 9 }} />)
    items.push(<Pop key="ctl" t={t} t0={W[5].cur - 0.05} x={110} y={86} w={780} h={110} style={{ zIndex: 11 }}><div style={{ textAlign: 'center' }}><Tx size={64}>{rev ? '' : '“Tengo '}<span style={{ color: C.ind }}>{rev ? '' : 'control”'}</span></Tx></div></Pop>)
    if (t >= W[5].ver - 0.1) items.push(<Pop key="lens" t={t} t0={W[5].ver - 0.1} x={420} y={150} w={160} h={160} style={{ zIndex: 12 }}><Emo size={120} style={{ transform: `translateX(${Math.sin(t * 6) * 14}px)` }}>🔍</Emo></Pop>)
    items.push(<div key="kp" style={{ position: 'absolute', left: 60, top: 230, display: 'flex', gap: 22, zIndex: 11 }}>{[['PRESUPUESTOS', C.ind], ['SEGUIDOS', C.vio], ['CERRADOS', C.ver]].map(([n, c], i) => {
      const v = rev ? [0.9, 0.7, 0.5][i] * out3(clamp((t - W[5].num - i * 0.15) / 0.7)) : 0
      return <div key={n} style={{ width: 280, height: 220, borderRadius: 24, background: '#fff', border: `4px solid ${c}`, boxShadow: '0 14px 30px rgba(0,0,0,.2)', padding: 18, boxSizing: 'border-box' }}><Tx size={22} c={c}>{n}</Tx><div style={{ height: 120, display: 'flex', alignItems: 'flex-end', marginTop: 12 }}>{rev ? <div style={{ width: '100%', height: `${v * 100}%`, background: c, borderRadius: 12 }} /> : <Tx size={100} c="#cfcfe8" style={{ margin: '0 auto' }}>?</Tx>}</div></div>
    })}</div>)
    if (rev) items.push(<Pop key="num" t={t} t0={W[5].num - 0.05} x={290} y={440} w={420} h={52} rot={-2} from={1.4} style={{ zIndex: 12 }}><div style={{ background: C.ver, borderRadius: 14, textAlign: 'center', padding: '4px 0' }}><Tx size={34} c="#fff">TUS NÚMEROS REALES</Tx></div></Pop>)
  }
  // F6: CTA
  if (f(6)) {
    items.push(<div key="dim6" style={{ position: 'absolute', inset: 0, top: 48, background: 'rgba(244,244,255,.9)', zIndex: 9 }} />)
    items.push(<Pop key="btn" t={t} t0={W[6].bot - 0.1} x={80} y={110} w={840} h={150} style={{ zIndex: 11 }}><div style={{ height: 150, background: `linear-gradient(90deg, ${C.ind}, ${C.vio})`, borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 22px 44px rgba(79,70,229,.55)', transform: `scale(${1 + 0.035 * Math.sin(t * 7)})` }}><Tx size={52} c="#fff">📞 AGENDAR LLAMADA GRATIS</Tx></div></Pop>)
    items.push(<Pop key="c1" t={t} t0={W[6].lla - 0.1} x={80} y={300} w={400} h={80} rot={-1.5} style={{ zIndex: 11 }}><div style={{ background: '#fff', border: `4px solid ${C.ind}`, borderRadius: 40, textAlign: 'center', padding: '14px 0' }}><Tx size={30} c={C.ind}>TOCA EL BOTÓN ↓</Tx></div></Pop>)
    items.push(<Pop key="c2" t={t} t0={W[6].cas - 0.15} x={520} y={300} w={400} h={80} rot={1.5} style={{ zIndex: 11 }}><div style={{ background: '#fff', border: `4px solid ${C.vio}`, borderRadius: 40, textAlign: 'center', padding: '14px 0' }}><Tx size={30} c={C.vio}>ANALIZAMOS TU CASO</Tx></div></Pop>)
    items.push(<Pop key="g" t={t} t0={W[6].gra - 0.05} x={650} y={110} w={300} h={110} rot={8} from={0.3} style={{ zIndex: 13 }}><div style={{ background: C.ver, border: '5px solid #fff', borderRadius: 28, textAlign: 'center', padding: '14px 0', boxShadow: '0 14px 30px rgba(0,0,0,.35)', transform: `scale(${1 + 0.1 * Math.exp(-(t - W[6].gra) * 7)})` }}><Tx size={64} c="#fff">GRATIS</Tx></div></Pop>)
  }
  return <>{items}</>
}
const Flecha = ({ t, a }) => (t < a ? null : <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500 + Math.abs(Math.sin(t * 6)) * 26, textAlign: 'center', opacity: pr(t, a, 0.3), zIndex: 30 }}><Emo size={120}>👇</Emo></div>)

/* ───── subtítulos ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 16 || (/[,:.?!»]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.12))
  const limpio = (w) => w.replace(/[¿¡«»]/g, '').replace(/[,.?!:»]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(80, Math.floor((1000 - z.p.length * 50) / (chars * 0.64)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: MA, fontWeight: 800, fontSize: fs, lineHeight: 1, color: '#fff', background: act ? C.ind : 'transparent', borderRadius: 16, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.75)', boxShadow: act ? '0 8px 18px rgba(79,70,229,.55)' : 'none', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta19 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const choques = [W[0].pen, W[1].nad, W[2].pre, W[3].seg, W[4].cer, W[5].num, W[6].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const entra = pp(t, 0, 0.35)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <div style={{ opacity: clamp(entra * 3), transform: `translateY(${(1 - entra) * -40}px)` }}>
            <Ventana t={t} W={W}>
              <Tablero t={t} W={W} S={S} />
              <Overlays t={t} W={W} S={S} />
            </Ventana>
          </div>
          <Flecha t={t} a={W[6].bot - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
