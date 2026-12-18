// Diseño «pauta9» (NIOVA · «por qué la posventa es lo más importante», 9:16 = 1080×1920, solo voz + animación). MUNDO CLARO TIPO KEYNOTE: fondo hielo, cobalto + coral + menta, Bricolage + Instrument Serif.
// Cada frase se explica con un diagrama animado (embudo que se desvanece, costo del cliente nuevo, ciclo del cliente que vuelve, línea de tiempo, reloj sin tiempo, sistema automático) y cierra con la invitación a la llamada.
// Datos y nombres de los ejemplos: ilustrativos.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta9.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const C = { bg: '#eef1f7', ink: '#0b1020', bl: '#2447ff', blS: '#dfe6ff', co: '#ff5a44', coS: '#ffe3de', mi: '#12b76a', miS: '#d9f6e7', am: '#ffb020', amS: '#fff0cf', gr: '#8a93a8', gS: '#dde2ee', w: '#ffffff' }
const BR = "'Bricolage Grotesque', 'Helvetica Neue', sans-serif"
const SE = "'Instrument Serif', Georgia, serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta9'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Bricolage Grotesque', `url(${staticFile('Bricolage.ttf')})`, { weight: '200 800' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif-Italic.ttf')})`, { style: 'italic' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = BR, size = 40, c = C.ink, w = 800, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.14) => clamp((t - t0) / d)
// elemento que aparece con rebote
const Pop = ({ t, t0, x, y, w, h, rot = 0, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${0.6 + 0.4 * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)
const Tarj = ({ bg = C.w, bd = C.gS, r = 34, style, children }) => <div style={{ background: bg, border: `3px solid ${bd}`, borderRadius: r, boxShadow: '0 18px 40px rgba(20,30,80,.12)', ...style }}>{children}</div>
const Av = ({ x, y, s = 80, e = '🙂', fant = 0, bg = C.w, bd = C.bl }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: fant ? 'transparent' : bg, border: `${fant ? 4 : 5}px ${fant ? 'dashed' : 'solid'} ${fant ? C.gr : bd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fant ? 0.5 : 1, boxSizing: 'border-box' }}>
    <Emo size={s * 0.58} style={{ opacity: fant ? 0.18 : 1 }}>{e}</Emo>
  </div>
)

/* ───── fondo ───── */
const Fondo = ({ t }) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: C.bg }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${C.gS} 3px, transparent 3.5px)`, backgroundSize: '54px 54px', opacity: 0.9, transform: `translateY(${(t * 14) % 54}px)` }} />
    <div style={{ position: 'absolute', left: -240 + Math.sin(t * 0.5) * 70, top: 340, width: 760, height: 760, borderRadius: '50%', background: 'radial-gradient(circle, rgba(36,71,255,.2), transparent 68%)' }} />
    <div style={{ position: 'absolute', left: 600 + Math.cos(t * 0.4) * 70, top: 880, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,90,68,.15), transparent 68%)' }} />
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 168, display: 'flex', justifyContent: 'center', zIndex: 20 }}>
      <div style={{ background: C.ink, borderRadius: 40, padding: '12px 30px', display: 'flex', gap: 16, alignItems: 'center' }}>
        <Tx f={MO} size={26} c="#fff" w={500}>NIOVA.IA</Tx>
        <div style={{ width: 8, height: 8, borderRadius: 4, background: C.mi }} />
        <Tx f={MO} size={26} c="#9bb0ff" w={500}>POSVENTA</Tx>
      </div>
    </div>
  </>
)

/* ───── subtítulos grandes, palabra activa en cobalto ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 15 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], t0 = z.p[0].t0 - 0.04
  const limpio = (w) => w.replace(/[¿¡]/g, '').replace(/[,.?!…]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(92, Math.floor((1000 - z.p.length * 52) / (chars * 0.64)))
  const e = out3(clamp((t - t0) / 0.14))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1196, display: 'flex', justifyContent: 'center', zIndex: 90, opacity: e, transform: `translateY(${(1 - e) * 22}px)` }}>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'nowrap', alignItems: 'center' }}>
        {z.p.map((p, i) => {
          const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
          const txt = limpio(p.w)
          return (
            <div key={i} style={{ fontFamily: BR, fontWeight: 800, fontSize: fs, lineHeight: 1, color: act ? '#fff' : on ? C.ink : 'rgba(11,16,32,.22)', background: act ? C.bl : 'transparent', borderRadius: 22, padding: '8px 18px', transform: `scale(${act ? 1.05 : 1})`, boxShadow: act ? '0 14px 30px rgba(36,71,255,.35)' : 'none' }}>{txt}</div>
          )
        })}
      </div>
    </div>
  )
}

const Esc = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.4), o = 1 - pr(t, b - 0.22, 0.22)
  return <div style={{ position: 'absolute', left: 0, top: 250, width: 1080, height: 920, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 70 - (1 - o) * 40}px)`, zIndex: 10 }}>{children}</div>
}

/* ───── 0 · gastan todo en clientes nuevos… y cuando pagan, desaparecen ───── */
const S0 = ({ t, W }) => {
  const ads = [['📣', 'ANUNCIOS', W.anu, 40], ['🏷️', 'PROMOCIONES', W.pro, 380], ['✂️', 'DESCUENTOS', W.des, 720]]
  const N = 14, paso = (W.pag - W.esf - 1.4) / (N - 1)
  const ts = (i) => W.esf + 0.3 + i * paso
  let cuenta = 0
  const caen = []
  for (let i = 0; i < N; i++) {
    const p = clamp((t - ts(i)) / 1.25)
    if (p >= 1) cuenta++
    if (p > 0 && p < 1) caen.push({ i, p })
  }
  const pagado = t >= W.pag
  const ghost = (j) => clamp((t - (W.dsp + j * 0.13)) / 0.35)
  return (
    <>
      {ads.map(([e, n, t0, x], k) => (
        <Pop key={n} t={t} t0={0.15 + k * 0.15} x={x} y={10} w={320} h={150}>
          <Tarj bg={t >= t0 - 0.05 ? C.blS : C.w} bd={t >= t0 - 0.05 ? C.bl : C.gS} style={{ width: 320, height: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `scale(${1 + (t >= t0 - 0.05 ? 0.08 * Math.exp(-(t - t0) * 8) : 0)})` }}>
            <Emo size={58}>{e}</Emo><Tx size={32} w={800}>{n}</Tx>
          </Tarj>
        </Pop>
      ))}
      <svg width="1080" height="920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs><linearGradient id="emb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d5ff" /><stop offset="1" stopColor="#7d96ff" /></linearGradient></defs>
        <polygon points="80,210 1000,210 650,500 430,500" fill="url(#emb)" opacity={op(t, 0.4, 0.4) * 0.9} />
        <rect x="430" y="500" width="220" height="40" fill="#7d96ff" opacity={op(t, 0.4, 0.4) * 0.9} />
      </svg>
      <Tx f={MO} size={28} c={C.bl} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 176, textAlign: 'center', opacity: op(t, 0.6, 0.3) }}>TODO EL ESFUERZO → CLIENTES NUEVOS</Tx>
      {caen.map(({ i, p }) => (
        <div key={i} style={{ position: 'absolute', left: lerp(110 + rnd(i, 3) * 800, 540, out3(p)) - 30, top: lerp(160, 520, p * p) - 30, width: 60, height: 60, borderRadius: 30, background: '#fff', border: `4px solid ${C.bl}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.2 * p})` }}><Emo size={34}>🙂</Emo></div>
      ))}
      <Pop t={t} t0={0.7} x={140} y={560} w={800} h={150}>
        <Tarj bg={pagado ? C.miS : C.w} bd={pagado ? C.mi : C.gS} style={{ width: 800, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px', boxSizing: 'border-box' }}>
          <div><Tx f={MO} size={26} c={C.gr} w={500}>CLIENTES NUEVOS</Tx><Tx size={84} c={C.bl}>+{cuenta}</Tx></div>
          {pagado ? <div style={{ transform: `scale(${pp(t, W.pag)})` }}><Tx size={64} c={C.mi}>PAGÓ ✓</Tx></div> : <Emo size={72}>💰</Emo>}
        </Tarj>
      </Pop>
      {pagado && [...Array(10)].map((_, i) => { const q = clamp((t - W.pag) / 0.9); return <Emo key={i} size={38} style={{ position: 'absolute', left: 540 + Math.cos(i * 0.628) * 330 * out3(q), top: 635 + Math.sin(i * 0.628) * 120 * out3(q) - 60 * q, opacity: 1 - q }}>🪙</Emo> })}
      {pagado && [...Array(7)].map((_, j) => <Av key={j} x={86 + j * 130} y={760} s={88} fant={ghost(j) > 0.5 ? 1 : 0} />)}
      {pagado && t < W.dsp && <Tx size={34} c={C.mi} w={800} style={{ position: 'absolute', left: 0, width: 1080, top: 868, textAlign: 'center' }}>CLIENTES FELICES… POR AHORA</Tx>}
      {t >= W.dsp && <Tx f={SE} size={86} c={C.co} w={400} style={{ position: 'absolute', left: 0, width: 1080, top: 858, textAlign: 'center', fontStyle: 'italic', opacity: op(t, W.dsp + 0.2, 0.3), transform: `scale(${0.9 + 0.1 * pp(t, W.dsp + 0.2)})` }}>y desaparecen.</Tx>}
    </>
  )
}

/* ───── 1 · un cliente nuevo cuesta mucho conseguirlo ───── */
const S1 = ({ t, W, a }) => {
  const barras = [['ANUNCIOS', 0.92, 0], ['DESCUENTOS', 0.7, 0.22], ['TU TIEMPO', 0.85, 0.44]]
  const dur = Math.max(0.9, W.muc - W.nue)
  const bil = Math.floor(clamp((t - W.nue) / (W.muc - W.nue + 0.2)) * 6)
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={190} y={10} w={700} h={250}>
        <Tarj style={{ width: 700, height: 250, display: 'flex', alignItems: 'center', gap: 36, padding: '0 40px', boxSizing: 'border-box' }}>
          <div style={{ position: 'relative' }}><Av x={0} y={0} s={150} e="🧑‍💼" bd={C.am} bg={C.amS} /><div style={{ width: 150, height: 150 }} /></div>
          <div><Tx f={MO} size={26} c={C.gr} w={500}>NUEVO</Tx><Tx size={66}>CLIENTE</Tx><Tx size={66} c={C.bl}>NUEVO</Tx></div>
          <Tx f={SE} size={150} c={C.co} w={400} style={{ fontStyle: 'italic', marginLeft: 'auto', opacity: 1 - clamp((t - W.muc) / 0.3) }}>?</Tx>
        </Tarj>
      </Pop>
      {barras.map(([n, v, d], i) => {
        const p = pr(t, W.nue + 0.15 + d, dur * 0.8, io3)
        return (
          <Abs key={n} x={70} y={310 + i * 105} o={op(t, W.nue + 0.1 + d)}>
            <Tx f={MO} size={30} c={C.ink} w={500} style={{ position: 'absolute', left: 0, top: 18, width: 260 }}>{n}</Tx>
            <div style={{ position: 'absolute', left: 270, top: 0, width: 660, height: 70, borderRadius: 35, background: C.gS }}>
              <div style={{ width: 660 * v * p, height: 70, borderRadius: 35, background: `linear-gradient(90deg, ${C.am}, ${C.co})` }} />
            </div>
          </Abs>
        )
      })}
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 640, textAlign: 'center', opacity: op(t, W.nue + 0.2, 0.3) }}>
        <Tx f={MO} size={28} c={C.gr} w={500}>COSTO DE CONSEGUIRLO</Tx>
        <div style={{ marginTop: 8, height: 96 }}>{[...Array(6)].map((_, i) => i < bil && <Emo key={i} size={78} style={{ margin: '0 6px', transform: `scale(${pp(t, W.nue + 0.2 + i * (W.muc - W.nue + 0.2) / 6, 0.3)})` }}>💸</Emo>)}</div>
      </div>
      {t >= W.muc - 0.05 && (
        <Abs x={150} y={770} o={op(t, W.muc - 0.05, 0.1)} s={0.7 + 0.3 * pp(t, W.muc - 0.05, 0.35)} r={-4} style={{ zIndex: 5 }}>
          <div style={{ border: `8px solid ${C.co}`, borderRadius: 24, padding: '8px 36px', background: C.coS }}><Tx size={92} c={C.co}>CUESTA MUCHO</Tx></div>
        </Abs>
      )}
    </>
  )
}

/* ───── 2 · el que ya compró: confía, vuelve rápido, compra más y recomienda gratis ───── */
const S2 = ({ t, W, a }) => {
  const cx = 540, cy = 430, R = 290
  const nodos = [
    { ang: -90, e: '🤝', n: 'CONFÍA', t0: W.con, c: C.bl },
    { ang: 0, e: '⚡', n: 'VUELVE RÁPIDO', t0: W.rap, c: C.am },
    { ang: 90, e: '🛒', n: 'COMPRA MÁS', t0: W.cmp, c: C.mi },
    { ang: 180, e: '📣', n: 'RECOMIENDA', t0: W.rec, c: C.co },
  ]
  const prog = clamp((t - W.con) / (W.rec + 0.5 - W.con))
  const giro = (t - a) * 24
  return (
    <>
      <svg width="1080" height="920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gS} strokeWidth="14" strokeDasharray="4 22" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.bl} strokeWidth="14" strokeLinecap="round" pathLength="100" strokeDasharray={`${prog * 100} 100`} transform={`rotate(-90 ${cx} ${cy})`} />
        {prog > 0 && prog < 1 && <circle cx={cx + R * Math.cos((prog * 360 - 90) * Math.PI / 180)} cy={cy + R * Math.sin((prog * 360 - 90) * Math.PI / 180)} r="20" fill={C.bl} />}
        {t > W.rec + 0.5 && <g transform={`rotate(${giro} ${cx} ${cy})`}><polygon points={`${cx},${cy - R - 26} ${cx + 22},${cy - R} ${cx - 22},${cy - R}`} fill={C.bl} /></g>}
      </svg>
      <Pop t={t} t0={a + 0.1} x={cx - 130} y={cy - 130} w={260} h={260}>
        <div style={{ width: 260, height: 260, borderRadius: 130, background: C.w, border: `6px solid ${C.bl}`, boxShadow: '0 18px 40px rgba(36,71,255,.22)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Emo size={96}>😊</Emo><Tx size={30}>YA COMPRÓ</Tx><Tx f={MO} size={24} c={C.mi} w={500}>✓ TU CLIENTE</Tx>
        </div>
      </Pop>
      {nodos.map((n) => {
        const x = cx + R * Math.cos(n.ang * Math.PI / 180), y = cy + R * Math.sin(n.ang * Math.PI / 180)
        const on = t >= n.t0 - 0.05
        return (
          <Pop key={n.n} t={t} t0={a + 0.25} x={x - 160} y={y - 62} w={320} h={124}>
            <div style={{ width: 320, height: 124, borderRadius: 32, background: on ? n.c : C.w, border: `4px solid ${on ? n.c : C.gS}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: on ? `0 16px 34px ${n.c}55` : '0 10px 24px rgba(20,30,80,.1)', transform: `scale(${on ? 1 + 0.12 * Math.exp(-(t - n.t0) * 7) : 1})` }}>
              <Emo size={52}>{n.e}</Emo><Tx size={n.n.length > 11 ? 30 : 36} c={on ? '#fff' : C.gr}>{n.n}</Tx>
            </div>
          </Pop>
        )
      })}
      {t >= W.gra - 0.05 && (
        <>
          {[0, 1, 2].map((k) => { const q = pr(t, W.gra + k * 0.14, 0.5); return <Av key={k} x={lerp(110, 40 + k * 82, q)} y={lerp(430, 320 + k * 74, q) - (k === 1 ? 0 : 0)} s={72} e={['🙂', '😀', '😊'][k]} bd={C.co} /> })}
          <Pop t={t} t0={W.gra} x={90} y={810} w={900} h={100}>
            <div style={{ width: 900, height: 100, borderRadius: 50, background: C.miS, border: `4px solid ${C.mi}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
              <Tx size={46} c={C.mi}>+3 CLIENTES</Tx><Tx f={SE} size={60} c={C.ink} w={400} style={{ fontStyle: 'italic' }}>gratis, sin anuncios</Tx>
            </div>
          </Pop>
        </>
      )}
    </>
  )
}

/* ───── 3 · la venta no termina cuando cobras, ahí apenas empieza ───── */
const S3 = ({ t, W, a }) => {
  const y0 = 330, x0 = 70, xc = 400, x1 = 1010
  const l1 = pr(t, a + 0.15, Math.max(0.6, W.cob - a - 0.1), io3)
  const l2 = pr(t, W.ape, Math.max(0.8, W.emp - W.ape + 0.9), io3)
  const hitos = [['💬', 'SEGUIMIENTO', 590, 0.15], ['🔁', 'RECOMPRA', 770, 0.45], ['⭐', 'RECOMIENDA', 940, 0.75]]
  const ch = pr(t, W.emp, 1.1, io3)
  return (
    <>
      <svg width="1080" height="920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <line x1={x0} y1={y0} x2={lerp(x0, xc, l1)} y2={y0} stroke={C.ink} strokeWidth="14" strokeLinecap="round" />
        {l2 > 0 && <line x1={xc} y1={y0} x2={lerp(xc, x1, l2)} y2={y0} stroke={C.bl} strokeWidth="18" strokeLinecap="round" />}
        {t > W.emp && <>
          <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.mi} stopOpacity=".5" /><stop offset="1" stopColor={C.mi} stopOpacity="0" /></linearGradient></defs>
          <polygon points={`${xc},860 ${xc},${860 - 20 * ch} ${lerp(xc, 1010, ch)},${860 - 20 - 330 * Math.pow(ch, 1.4)} ${lerp(xc, 1010, ch)},860`} fill="url(#ar)" />
          <polyline points={[...Array(21)].map((_, i) => { const q = i / 20 * ch; return `${xc + (1010 - xc) * q},${860 - 20 - 330 * Math.pow(q, 1.4)}` }).join(' ')} fill="none" stroke={C.mi} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </>}
      </svg>
      <Pop t={t} t0={a + 0.1} x={x0 - 50} y={y0 - 110} w={100} h={100}><div style={{ textAlign: 'center' }}><Emo size={64}>🛒</Emo><Tx f={MO} size={22} c={C.gr} w={500}>VENTA</Tx></div></Pop>
      <Pop t={t} t0={W.cob} x={xc - 100} y={y0 - 126} w={200} h={110}>
        <div style={{ textAlign: 'center' }}><Emo size={64}>💳</Emo><Tx size={34} style={{ marginTop: 4 }}>COBRAS</Tx></div>
      </Pop>
      {t >= W.cob + 0.15 && (
        <Abs x={xc - 105} y={y0 + 32} o={op(t, W.cob + 0.15)} s={pp(t, W.cob + 0.15)}>
          <div style={{ position: 'relative', padding: '4px 22px', background: C.ink, borderRadius: 14 }}>
            <Tx size={48} c="#fff">🏁 FIN</Tx>
            {t >= W.ape - 0.05 && <div style={{ position: 'absolute', left: -10, top: 28, width: 230 * pr(t, W.ape - 0.05, 0.22), height: 10, background: C.co, borderRadius: 5, transform: 'rotate(-8deg)', transformOrigin: 'left' }} />}
          </div>
        </Abs>
      )}
      {t >= W.ape - 0.05 && <Pop t={t} t0={W.ape + 0.1} x={xc - 190} y={y0 + 112} w={380} h={60}><Tx f={MO} size={26} c={C.co} w={500} style={{ textAlign: 'center' }}>TODOS PARAN AQUÍ ✕</Tx></Pop>}
      {hitos.map(([e, n, x, d]) => (
        <Pop key={n} t={t} t0={W.ape + d} x={x - 90} y={y0 - 130} w={180} h={120}><div style={{ textAlign: 'center' }}><Emo size={58}>{e}</Emo><Tx size={26} c={C.bl} style={{ marginTop: 6 }}>{n}</Tx></div></Pop>
      ))}
      {t >= W.ape && <Tx f={MO} size={26} c={C.mi} w={500} style={{ position: 'absolute', left: 430, top: 505, opacity: op(t, W.emp, 0.3) }}>$ RECOMPRAS + REFERIDOS</Tx>}
      <Pop t={t} t0={a + 0.4} x={60} y={30} w={960} h={130}>
        <Tx f={SE} size={104} w={400} c={C.ink} style={{ fontStyle: 'italic', textAlign: 'center', opacity: 1 - clamp((t - W.emp + 0.5) / 0.2) }}>la venta no termina…</Tx>
      </Pop>
      <Pop t={t} t0={W.emp - 0.25} x={40} y={20} w={1000} h={150}>
        <Tx f={SE} size={118} w={400} c={C.bl} style={{ fontStyle: 'italic', textAlign: 'center' }}>¡ahí apenas empieza!</Tx>
      </Pop>
    </>
  )
}

/* ───── 4 · ¿por qué no hacen posventa? porque no tienen tiempo ───── */
const S4 = ({ t, W, a }) => {
  const cx = 540, cy = 400, R = 210
  const mal = t >= W.tie
  const chips = [['💬', 'Responder chats', 5], ['🧾', 'Cotizar', 3], ['💳', 'Cobrar', 2], ['📅', 'Agendar', 4], ['📦', 'Inventario', 6], ['📞', 'Llamadas', 3]]
  const t0c = W.pos + 0.35
  return (
    <>
      <Pop t={t} t0={a + 0.05} x={40} y={0} w={1000} h={120}><Tx f={SE} size={104} c={C.ink} w={400} style={{ fontStyle: 'italic', textAlign: 'center' }}>¿Y la posventa?</Tx></Pop>
      <Pop t={t} t0={a + 0.2} x={cx - R} y={cy - R} w={R * 2} h={R * 2}>
        <svg width={R * 2} height={R * 2} viewBox="-210 -210 420 420">
          <circle r="200" fill="#fff" stroke={mal ? C.co : C.ink} strokeWidth="14" />
          {[...Array(12)].map((_, i) => <line key={i} x1="0" y1="-176" x2="0" y2={i % 3 ? -160 : -150} stroke={C.ink} strokeWidth={i % 3 ? 6 : 10} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}
          <line x1="0" y1="0" x2="0" y2="-96" stroke={C.ink} strokeWidth="14" strokeLinecap="round" transform={`rotate(${(t - a) * 40})`} />
          <line x1="0" y1="0" x2="0" y2="-140" stroke={mal ? C.co : C.bl} strokeWidth="9" strokeLinecap="round" transform={`rotate(${(t - a) * 480})`} />
          <circle r="14" fill={mal ? C.co : C.bl} />
        </svg>
      </Pop>
      {chips.map(([e, n, bd], i) => {
        const izq = i % 2 === 0, fila = Math.floor(i / 2)
        const t0 = t0c + i * 0.3
        return (
          <Pop key={n} t={t} t0={t0} x={izq ? 14 : 786} y={190 + fila * 150} w={280} h={96}>
            <div style={{ width: 280, height: 96, borderRadius: 26, background: '#fff', border: `4px solid ${C.gS}`, boxShadow: '0 12px 28px rgba(20,30,80,.12)', display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', boxSizing: 'border-box', position: 'relative' }}>
              <Emo size={40}>{e}</Emo><Tx size={28}>{n}</Tx>
              <div style={{ position: 'absolute', right: -14, top: -16, width: 44, height: 44, borderRadius: 22, background: C.co, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={26} c="#fff">{bd}</Tx></div>
            </div>
          </Pop>
        )
      })}
      <Pop t={t} t0={W.tie - 0.05} x={80} y={690} w={920} h={140} rot={-4}>
        <div style={{ width: 920, height: 140, borderRadius: 30, border: `9px solid ${C.co}`, background: C.coS, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
          <Emo size={72}>⏳</Emo><Tx size={74} c={C.co}>NO HAY TIEMPO</Tx>
        </div>
      </Pop>
    </>
  )
}

/* ───── 5 · acordarse, escribirle a cada uno, preguntar… todo en la cabeza → automatizado ───── */
const S5 = ({ t, W, a, E }) => {
  const filas = [
    { e: '🧠', n: 'ACORDARSE', t0: W.aco, v: () => ['Ana', 'Luis', 'Marta', 'Pedro'].map((q, i) => <Pop key={q} t={t} t0={W.aco + 0.15 + i * 0.16} x={640 + (i % 2) * 150} y={34 + Math.floor(i / 2) * 70} w={140} h={62} rot={[-5, 4, 3, -4][i]}><div style={{ width: 140, height: 62, background: '#ffe27a', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 12px rgba(0,0,0,.15)' }}><Tx f={MO} size={26} w={500}>{q}</Tx></div></Pop>) },
    { e: '💬', n: 'ESCRIBIRLE A CADA UNO', t0: W.esc, v: () => <><Pop t={t} t0={W.esc + 0.1} x={620} y={30} w={260} h={56}><div style={{ width: 260, height: 56, borderRadius: 28, background: C.blS, display: 'flex', alignItems: 'center', paddingLeft: 24 }}><Tx f={MO} size={24} c={C.bl} w={500}>Hola, ¿cómo…</Tx></div></Pop><Pop t={t} t0={W.esc + 0.3} x={650} y={96} w={290} h={56}><div style={{ width: 290, height: 56, borderRadius: 28, background: C.blS, display: 'flex', alignItems: 'center', paddingLeft: 24 }}><Tx f={MO} size={24} c={C.bl} w={500}>Hola, ¿cómo…</Tx></div></Pop><Pop t={t} t0={W.esc + 0.4} x={910} y={46} w={110} h={90}><Tx size={64} c={C.co}>×50</Tx></Pop></> },
    { e: '⭐', n: 'PREGUNTAR CÓMO LE FUE', t0: W.pre, v: () => [0, 1, 2, 3, 4].map((i) => <Pop key={i} t={t} t0={W.pre + 0.1 + i * 0.11} x={620 + i * 80} y={56} w={72} h={72}><Emo size={58}>{i < 3 ? '⭐' : '❔'}</Emo></Pop>) },
  ]
  const cab = t >= W.cab, brain = pr(t, W.cab + 0.1, 0.5)
  const ef = 1 - pr(t, W.cab, 0.45)
  const T0 = W.pro - 0.1
  const modo = t >= T0 // sistema automático
  const sal = pr(t, T0, 0.35)
  const enviados = Math.round(248 * pr(t, T0 + 0.3, 3.2, out3))
  return (
    <>
      {!cab && filas.map((f, i) => (
        <Pop key={f.n} t={t} t0={f.t0 - 0.1} x={30} y={i * 210} w={1020} h={186}>
          <Tarj style={{ width: 1020, height: 186, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', boxSizing: 'border-box', position: 'relative' }}>
            <div style={{ width: 120, height: 120, borderRadius: 30, background: [C.blS, C.miS, C.amS][i], display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Emo size={70}>{f.e}</Emo></div>
            <Tx size={f.n.length > 14 ? 38 : 50} style={{ width: 400 }}>{f.n}</Tx>
            <div style={{ position: 'absolute', left: 0, top: 0 }}>{f.v()}</div>
          </Tarj>
        </Pop>
      ))}
      {cab && !modo && (
        <>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 650, opacity: ef, transform: `scale(${0.25 + 0.75 * ef}) translateY(${(1 - ef) * 120}px)`, transformOrigin: '540px 330px' }}>
            {filas.map((f, i) => <Tarj key={i} style={{ position: 'absolute', left: 30, top: i * 210, width: 1020, height: 186 }} />)}
          </div>
          <Abs x={380} y={80} o={brain} s={0.7 + 0.3 * pp(t, W.cab + 0.1, 0.5)} style={{ width: 320, height: 320 }}>
            <div style={{ width: 320, height: 320, borderRadius: 160, background: C.coS, border: `8px solid ${C.co}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${30 + 20 * Math.sin(t * 9)}px rgba(255,90,68,.5)` }}><Emo size={190}>🧠</Emo></div>
          </Abs>
          <Pop t={t} t0={W.cab + 0.35} x={140} y={450} w={800} h={110}><Tx size={64} c={C.co} style={{ textAlign: 'center' }}>TODO VIVE AQUÍ</Tx></Pop>
          {['OLVIDOS', 'SATURADO', 'SOLO TÚ'].map((q, i) => <Pop key={q} t={t} t0={W.cab + 0.5 + i * 0.15} x={90 + i * 320} y={580} w={290} h={70} rot={[-4, 3, -3][i]}><div style={{ width: 290, height: 70, borderRadius: 18, background: C.co, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={MO} size={30} c="#fff" w={500}>{q}</Tx></div></Pop>)}
        </>
      )}
      {modo && (
        <Abs x={60} y={0} o={sal} s={0.88 + 0.12 * sal} style={{ width: 960, height: 830 }}>
          <Tarj bd={C.mi} style={{ width: 960, height: 830, padding: 34, boxSizing: 'border-box', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Emo size={54}>🤖</Emo><Tx size={40}>SEGUIMIENTO AUTOMÁTICO</Tx></div>
              <div style={{ width: 120, height: 62, borderRadius: 31, background: C.mi, position: 'relative' }}><div style={{ position: 'absolute', right: 6, top: 6, width: 50, height: 50, borderRadius: 25, background: '#fff' }} /></div>
            </div>
            <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[['¡Hola Laura! ¿Cómo te fue con tu compra? 👋', 0], ['¡Excelente, me encantó! 😍', 1], ['¡Gracias! ¿Nos recomiendas con un amigo? 🎁', 0], ['⭐⭐⭐⭐⭐ ¡Claro que sí!', 1]].map(([m, rcv], i) => {
                const t0 = T0 + 0.3 + i * 0.55
                if (t < t0) return <div key={i} style={{ height: 82 }} />
                return (
                  <div key={i} style={{ display: 'flex', justifyContent: rcv ? 'flex-start' : 'flex-end', opacity: op(t, t0), transform: `translateY(${(1 - pp(t, t0, 0.3)) * 24}px)` }}>
                    <div style={{ maxWidth: 700, padding: '20px 28px', borderRadius: 30, background: rcv ? C.gS : C.bl, color: rcv ? C.ink : '#fff', fontFamily: BR, fontWeight: 600, fontSize: 34, lineHeight: 1.15 }}>{m}{!rcv && <span style={{ marginLeft: 12, color: '#9ff0c4' }}>✓✓</span>}</div>
                  </div>
                )
              })}
            </div>
            <div style={{ position: 'absolute', left: 34, right: 34, bottom: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: C.miS, borderRadius: 26, padding: '20px 30px' }}>
              <div><Tx f={MO} size={24} c={C.gr} w={500}>SEGUIMIENTOS ENVIADOS</Tx><Tx size={86} c={C.mi}>{enviados}</Tx></div>
              <Tx f={SE} size={54} c={C.ink} w={400} style={{ fontStyle: 'italic', width: 380, textAlign: 'right' }}>sin que estés encima</Tx>
            </div>
          </Tarj>
        </Abs>
      )}
    </>
  )
}

/* ───── cierre: invitación a la llamada ───── */
const Cierre = ({ t, a }) => {
  const q = pr(t, a, 0.5)
  const tap = clamp((t - (a + 1.2)) / 0.5)
  return (
    <>
      <Abs x={40} y={30} o={q} s={0.8 + 0.2 * q} style={{ width: 1000 }}>
        <Tx f={SE} size={110} c={C.ink} w={400} style={{ fontStyle: 'italic', textAlign: 'center' }}>que el seguimiento</Tx>
        <Tx f={SE} size={110} c={C.bl} w={400} style={{ fontStyle: 'italic', textAlign: 'center' }}>se haga solo</Tx>
      </Abs>
      <Pop t={t} t0={a + 0.5} x={90} y={330} w={900} h={250}>
        <Tarj bg={C.ink} bd={C.ink} style={{ width: 900, height: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <Tx f={MO} size={28} c="#9bb0ff" w={500}>LLAMADA DE DIAGNÓSTICO</Tx>
          <Tx size={110} c="#fff">100% GRATIS</Tx>
        </Tarj>
      </Pop>
      <Pop t={t} t0={a + 0.9} x={190} y={650} w={700} h={130}>
        <div style={{ width: 700, height: 130, borderRadius: 65, background: C.bl, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${24 + 18 * Math.sin(t * 8)}px rgba(36,71,255,.55)`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx size={52} c="#fff">AGENDAR AHORA ↓</Tx></div>
      </Pop>
      <Abs x={640} y={720 - 20 * Math.sin(tap * Math.PI) + (1 - pp(t, a + 1.0)) * 60} o={op(t, a + 1.0)}><Emo size={96}>👆</Emo></Abs>
      <Tx f={MO} size={30} c={C.gr} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 840, textAlign: 'center', opacity: op(t, a + 1.5, 0.3) }}>@nicopuerta_30</Tx>
    </>
  )
}

export const Pauta9 = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = S.map((s) => s - 0.06)
  const fin = (i) => (i < 5 ? S[i + 1] - 0.06 : En[5] + 0.6)
  const choques = [W[0].pag, W[0].dsp, W[1].muc, W[2].gra, W[3].ape, W[4].tie, W[5].cab, W[5].aut]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
        <Fondo t={t} />
        <Esc t={t} a={ini[0]} b={fin(0)}><S0 t={t} W={W[0]} /></Esc>
        <Esc t={t} a={ini[1]} b={fin(1)}><S1 t={t} W={W[1]} a={ini[1]} /></Esc>
        <Esc t={t} a={ini[2]} b={fin(2)}><S2 t={t} W={W[2]} a={ini[2]} /></Esc>
        <Esc t={t} a={ini[3]} b={fin(3)}><S3 t={t} W={W[3]} a={ini[3]} /></Esc>
        <Esc t={t} a={ini[4]} b={fin(4)}><S4 t={t} W={W[4]} a={ini[4]} /></Esc>
        <Esc t={t} a={ini[5]} b={fin(5)}><S5 t={t} W={W[5]} a={ini[5]} E={En[5]} /></Esc>
        <Subs t={t} fr={frases} />
      </div>
    </AbsoluteFill>
  )
}
