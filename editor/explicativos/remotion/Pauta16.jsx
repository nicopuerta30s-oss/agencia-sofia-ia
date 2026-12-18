// Diseño «pauta16» (NIOVA · Solar 3 «¿Cuánto vendió cada asesor?» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos sobre TU video: la pared blanca se vuelve un TABLERO BLANCO escrito con marcador (texto que se escribe, trazos que se dibujan, borrador que limpia entre ideas).
// Retención: la pregunta se escribe desde el segundo 0 con tres asesores con «?», cada idea se dibuja a la vez que la dices (tú vs ellos → flujo del sistema → celular con tablero → checklist)
// y el borrador barre el tablero en cada cambio; el cierre dibuja la palomita de cada paso y encierra «gratuita» en rojo.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta16.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const C = { neg: '#16181d', azu: '#1d4fd8', roj: '#e5252d', ver: '#0f9d58', tab: '#fbfaf5', mar: '#c9ced6', gri: '#8a90a0', bla: '#fff' }
const BR = "'Bricolage Grotesque', 'Arial Black', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta16'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Bricolage Grotesque', `url(${staticFile('Bricolage.ttf')})`, { weight: '200 800' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.35) => outB(clamp((t - t0) / d))

/* ───── texto que se escribe con marcador ───── */
const Esc = ({ t, t0, dur = 0.6, x, y, w, size = 60, c = C.neg, rot = 0, children, w8 = 800, pen = true }) => {
  if (t < t0) return null
  const p = clamp((t - t0) / dur)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, transform: `rotate(${rot}deg)`, transformOrigin: '0 50%' }}>
      <div style={{ clipPath: `inset(-10px ${(1 - p) * 100}% -10px 0)`, fontFamily: BR, fontWeight: w8, fontSize: size, color: c, lineHeight: 1.02, whiteSpace: 'nowrap' }}>{children}</div>
      {pen && p < 1 && <div style={{ position: 'absolute', left: p * w - 6, top: size * 0.45, width: 14, height: 14, borderRadius: 7, background: c, opacity: 0.9 }} />}
    </div>
  )
}
/* ───── trazo dibujado ───── */
const Tz = ({ t, t0, dur = 0.4, d, c = C.neg, sw = 7, fill = 'none' }) => {
  if (t < t0) return null
  const p = clamp((t - t0) / dur)
  return <path d={d} pathLength="1" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - p} />
}
const Pop = ({ t, t0, x, y, rot = 0, from = 0.3, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, opacity: clamp((t - t0) / 0.08), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)

/* ───── muñeco de palitos ───── */
const Fig = ({ t, t0, x, y, c = C.neg, corre = false }) => {
  const b = corre ? Math.sin(t * 14) * 14 : 0
  const ds = [
    [`M${x + 26} ${y} A26 26 0 1 1 ${x - 26} ${y} A26 26 0 1 1 ${x + 26} ${y}`, 0.0, 0.25],
    [`M${x} ${y + 26} L${x} ${y + 110}`, 0.22, 0.2],
    [`M${x - 42} ${y + 78 + b} L${x} ${y + 52} L${x + 42} ${y + 78 - b}`, 0.38, 0.2],
    [`M${x - 34} ${y + 175 - b} L${x} ${y + 110} L${x + 34} ${y + 175 + b}`, 0.52, 0.22],
  ]
  return <>{ds.map(([d, a, du], i) => <Tz key={i} t={t} t0={t0 + a} dur={du} d={d} c={c} sw={7} />)}</>
}

/* ───── tablero ───── */
const BX = 40, BY = 268, BW = 1000, BH = 500
const Tablero = ({ children }) => (
  <div style={{ position: 'absolute', left: BX - 14, top: BY - 14, width: BW + 28, height: BH + 28, borderRadius: 30, background: C.mar, boxShadow: '0 18px 40px rgba(0,0,0,.28), inset 0 0 0 3px #aab1bd', zIndex: 2 }}>
    <div style={{ position: 'absolute', left: 14, top: 14, width: BW, height: BH, borderRadius: 18, background: C.tab, overflow: 'hidden', backgroundImage: 'linear-gradient(rgba(30,40,70,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(30,40,70,.05) 2px, transparent 2px)', backgroundSize: '50px 50px' }}>{children}</div>
  </div>
)
// una fase: aparece en [a,b); al final el borrador la barre de izquierda a derecha
const Fase = ({ t, a, b, children }) => {
  if (t < a || t > b + 0.02) return null
  const out = clamp((t - (b - 0.4)) / 0.4)
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${out * 100}%)` }}>{children}</div>
      {out > 0 && out < 1 && <div style={{ position: 'absolute', left: out * BW - 40, top: 0, width: 70, height: BH, background: 'linear-gradient(90deg, rgba(180,186,200,.0), rgba(180,186,200,.7))', borderRight: '16px solid #6b7280', borderRadius: 8, zIndex: 5 }} />}
    </>
  )
}

/* ───── fase 0: pregunta, asesores, ventas, cotizaciones abiertas ───── */
const F0 = ({ t, W }) => {
  const xs = [200, 500, 800]
  return (
    <>
      <Esc t={t} t0={0.1} dur={0.7} x={34} y={14} w={700} size={86} c={C.neg}>¿CUÁNTO VENDIÓ</Esc>
      <Esc t={t} t0={0.7} dur={0.7} x={34} y={100} w={700} size={86} c={C.azu}>CADA ASESOR?</Esc>
      <svg width={BW} height={BH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Tz t={t} t0={1.3} dur={0.5} d="M34 200 Q300 222 640 196" c={C.roj} sw={8} />
        {xs.map((x, i) => <Fig key={i} t={t} t0={1.0 + i * 0.3} x={x} y={290} />)}
        {t >= W[2].uno - 0.55 && xs.map((x, i) => <Tz key={`c${i}`} t={t} t0={W[2].uno - 0.55 + i * 0.25} dur={0.3} d={`M${x - 90} 380 C${x - 90} 250 ${x + 90} 250 ${x + 90} 380 C${x + 90} 500 ${x - 90} 500 ${x - 90} 380`} c={C.roj} sw={6} />)}
      </svg>
      {xs.map((x, i) => <Esc key={i} t={t} t0={1.45 + i * 0.3} dur={0.3} x={x - 18} y={206} w={50} size={80} c={C.roj} pen={false}>?</Esc>)}
      {xs.map((x, i) => <Pop key={`m${i}`} t={t} t0={W[1].ven + i * 0.12} x={x + 44} y={312}><Emo size={64}>💰</Emo></Pop>)}
      <Esc t={t} t0={W[1].mes} dur={0.5} x={720} y={120} w={260} size={44} c={C.ver} rot={-4}>ESTE MES</Esc>
      <svg width={BW} height={BH} style={{ position: 'absolute', left: 0, top: 0 }}><Tz t={t} t0={W[1].mes + 0.45} dur={0.25} d="M722 176 Q820 190 960 170" c={C.ver} sw={6} /></svg>
      {xs.map((x, i) => <Pop key={`f${i}`} t={t} t0={W[2].cot + i * 0.12} x={x - 112} y={312}><Emo size={64}>📂</Emo></Pop>)}
      {xs.map((x, i) => <Esc key={`l${i}`} t={t} t0={W[2].abi + i * 0.1} dur={0.5} x={x - 130} y={458} w={270} size={32} c={C.azu}>COTIZ. ABIERTAS</Esc>)}
    </>
  )
}
/* ───── fase 1: tú vs ellos, quién tiene el control ───── */
const F1 = ({ t, W, a }) => (
  <>
    <Esc t={t} t0={a + 0.15} dur={0.8} x={40} y={14} w={820} size={52} c={C.gri}>¿QUIÉN TIENE EL CONTROL?</Esc>
    <svg width={BW} height={BH} style={{ position: 'absolute', left: 0, top: 0 }}>
      <Tz t={t} t0={a + 0.4} dur={0.5} d="M500 90 L500 480" c={C.mar} sw={5} />
      <Fig t={t} t0={a + 0.6} x={230} y={200} c={C.azu} />
      <Fig t={t} t0={a + 0.9} x={770} y={200} />
      {/* burbuja de pregunta de tú hacia ellos */}
      <Tz t={t} t0={W[3].pre} dur={0.5} d="M300 110 Q300 90 330 90 L560 90 Q590 90 590 120 L590 150 Q590 180 560 180 L360 180 L320 205 L330 180 Q300 180 300 150 Z" c={C.azu} sw={6} />
      <Tz t={t} t0={W[3].con + 0.1} dur={0.5} d="M70 400 C70 330 440 330 440 400 C440 470 70 470 70 400" c={C.roj} sw={7} />
      <Tz t={t} t0={W[3].tu} dur={0.35} d="M150 190 L310 400 M310 190 L150 400" c={C.roj} sw={10} />
      <Tz t={t} t0={W[3].ell} dur={0.5} d="M650 110 C650 60 890 60 890 140 C890 440 650 440 650 140" c={C.ver} sw={8} />
      <Tz t={t} t0={W[3].ell + 0.35} dur={0.4} d="M450 400 Q600 470 690 420 M690 420 L662 418 M690 420 L676 444" c={C.ver} sw={7} />
    </svg>
    <Esc t={t} t0={W[3].pre + 0.1} dur={0.6} x={312} y={100} w={280} size={32} c={C.azu} w8={700}>¿cuánto vendiste?</Esc>
    <Esc t={t} t0={W[3].con} dur={0.5} x={86} y={372} w={350} size={64} c={C.roj}>CONTROL</Esc>
    <Esc t={t} t0={a + 0.6} dur={0.3} x={180} y={392} w={120} size={40} c={C.azu} w8={700}>TÚ</Esc>
    <Esc t={t} t0={W[3].ell - 0.1} dur={0.4} x={700} y={392} w={240} size={40} c={C.neg} w8={700}>ELLOS</Esc>
  </>
)
/* ───── fase 2: flujo del sistema ───── */
const F2 = ({ t, W, a }) => {
  const cajas = [[W[4].cli, 'CLIENTE', '🧑', 30], [W[4].vis, 'VISITA', '📍', 270], [W[4].cot, 'COTIZACIÓN', '📄', 510]]
  return (
    <>
      <Esc t={t} t0={W[4].age} dur={0.8} x={40} y={14} w={560} size={44} c={C.gri}>MI AGENCIA DE IA →</Esc>
      <Esc t={t} t0={W[4].sis} dur={0.5} x={600} y={8} w={380} size={56} c={C.azu}>🤖 SISTEMA</Esc>
      <svg width={BW} height={BH} style={{ position: 'absolute', left: 0, top: 0 }}>
        {cajas.map(([t0], i) => <Tz key={i} t={t} t0={t0} dur={0.4} d={`M${30 + i * 240} 170 L${230 + i * 240} 170 L${230 + i * 240} 340 L${30 + i * 240} 340 Z`} c={C.neg} sw={7} />)}
        {cajas.slice(0, 2).map(([t0], i) => <Tz key={`a${i}`} t={t} t0={cajas[i + 1][0] - 0.25} dur={0.25} d={`M${236 + i * 240} 255 L${266 + i * 240} 255 M${258 + i * 240} 240 L${268 + i * 240} 255 L${258 + i * 240} 270`} c={C.azu} sw={6} />)}
        <Tz t={t} t0={W[4].cot + 0.5} dur={0.25} d="M746 255 L776 255 M768 240 L778 255 L768 270" c={C.azu} sw={6} />
        <Tz t={t} t0={W[4].reg} dur={0.45} d="M760 170 L980 170 L980 340 L760 340 Z" c={C.ver} sw={9} />
        <Tz t={t} t0={W[4].reg + 0.3} dur={0.4} d="M800 260 L850 305 L945 200" c={C.ver} sw={14} />
      </svg>
      {cajas.map(([t0, nom, ic, x]) => (
        <React.Fragment key={nom}><Pop t={t} t0={t0 + 0.1} x={x + 70} y={190}><Emo size={70}>{ic}</Emo></Pop><Esc t={t} t0={t0 + 0.2} dur={0.4} x={x + 14} y={285} w={190} size={nom.length > 7 ? 32 : 40} c={C.neg} w8={700}>{nom}</Esc></React.Fragment>
      ))}
      <Esc t={t} t0={W[4].reg} dur={0.5} x={768} y={350} w={220} size={32} c={C.ver} w8={800}>REGISTRADO</Esc>
    </>
  )
}
/* ───── fase 3: celular con tablero, sin Excel, sin perseguir ───── */
const F3 = ({ t, W, a }) => {
  const filas = [['#1d4fd8', 0.82], ['#0f9d58', 0.58], ['#e5252d', 0.36], ['#f59e0b', 0.7]]
  return (
    <>
      <svg width={BW} height={BH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <Tz t={t} t0={W[5].tab} dur={0.5} d="M390 40 Q390 20 410 20 L590 20 Q610 20 610 40 L610 470 Q610 490 590 490 L410 490 Q390 490 390 470 Z" c={C.neg} sw={9} />
        <Tz t={t} t0={W[5].tab + 0.3} dur={0.2} d="M470 38 L530 38" c={C.neg} sw={6} />
        {/* tachar perseguir y Excel */}
        <Tz t={t} t0={W[5].nad} dur={0.3} d="M690 110 L950 420 M950 110 L690 420" c={C.roj} sw={12} />
        <Tz t={t} t0={W[5].exc} dur={0.3} d="M50 110 L310 420 M310 110 L50 420" c={C.roj} sw={12} />
      </svg>
      {t >= W[5].tab + 0.35 && <div style={{ position: 'absolute', left: 412, top: 66, width: 176, height: 396 }}>
        <div style={{ fontFamily: MO, fontSize: 18, color: C.gri, opacity: clamp((t - W[5].tab - 0.4) / 0.2) }}>TABLERO</div>
        {filas.map(([col, v], i) => <div key={i} style={{ marginTop: 14 }}><div style={{ width: `${v * 100 * pp(t, W[5].tab + 0.5 + i * 0.18, 0.5)}%`, height: 26, background: col, borderRadius: 8 }} /></div>)}
        <svg width="176" height="150" viewBox="0 0 176 150" style={{ marginTop: 22 }}><Tz t={t} t0={W[5].tab + 1.3} dur={0.6} d="M6 130 L50 90 L90 105 L130 50 L170 20" c={C.ver} sw={7} /></svg>
      </div>}
      <Pop t={t} t0={W[5].cel} x={600} y={14}><Emo size={60}>📱</Emo></Pop>
      <Pop t={t} t0={W[5].per - 0.1} x={730} y={130}><Emo size={120} style={{ transform: `translateX(${Math.sin(t * 12) * 10}px)` }}>🏃</Emo></Pop>
      <Esc t={t} t0={W[5].per} dur={0.5} x={690} y={330} w={280} size={40} c={C.neg} w8={700}>PERSEGUIR</Esc>
      <Pop t={t} t0={W[5].exc - 0.7} x={110} y={130}><Emo size={120}>📊</Emo></Pop>
      <Esc t={t} t0={W[5].exc - 0.7} dur={0.5} x={90} y={330} w={220} size={40} c={C.neg} w8={700}>EXCEL</Esc>
    </>
  )
}
/* ───── fase 4: checklist y CTA ───── */
const F4 = ({ t, W, a }) => {
  const items = [[W[6].bot, 'TOCA EL BOTÓN', 30, C.neg], [W[6].tre, 'RESPONDE 3 PREGUNTAS', 150, C.azu], [W[6].lla, 'LLAMADA GRATUITA', 270, C.neg]]
  return (
    <>
      {items.map(([t0, tx, y, c], i) => (
        <React.Fragment key={tx}>
          <Esc t={t} t0={t0 - 0.1} dur={0.7} x={110} y={y} w={860} size={62} c={c}>{tx}</Esc>
          <svg width={BW} height={BH} style={{ position: 'absolute', left: 0, top: 0 }}>
            <Tz t={t} t0={t0 + 0.65} dur={0.35} d={`M26 ${y + 40} L56 ${y + 74} L98 ${y + 12}`} c={C.ver} sw={13} />
            {i === 2 && <Tz t={t} t0={W[6].gra} dur={0.5} d={`M160 ${y + 50} C160 ${y - 20} 880 ${y - 20} 880 ${y + 50} C880 ${y + 125} 160 ${y + 125} 160 ${y + 50}`} c={C.roj} sw={8} />}
          </svg>
        </React.Fragment>
      ))}
      <Esc t={t} t0={W[6].rev - 0.5} dur={1.0} x={40} y={410} w={900} size={46} c={C.azu} w8={700}>conmigo, para revisar tu caso 👇</Esc>
    </>
  )
}
const Flecha = ({ t, a }) => {
  if (t < a) return null
  return <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500 + Math.abs(Math.sin(t * 6)) * 26, textAlign: 'center', opacity: pr(t, a, 0.3), zIndex: 30 }}><Emo size={120}>👇</Emo></div>
}

/* ───── subtítulos ───── */
const OCULTAS = /^(nos|sigo)$/i
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    const ps = f.palabras.filter((p) => !(fi === 6 && (OCULTAS.test(p.w) || (/^que$/i.test(p.w) && p.t0 > 28.7 && p.t0 < 29.2))))
    ps.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 16 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === ps.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.12))
  const limpio = (w) => w.replace(/[¿¡]/g, '').replace(/[,.?!:]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(82, Math.floor((1000 - z.p.length * 50) / (chars * 0.62)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: BR, fontWeight: 800, fontSize: fs, lineHeight: 1, color: '#fff', background: act ? C.azu : 'transparent', borderRadius: 14, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.75)', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta16 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const f = [[0, S[3] - 0.05], [S[3] - 0.05, S[4] - 0.05], [S[4] - 0.05, S[5] - 0.05], [S[5] - 0.05, S[6] - 0.05], [S[6] - 0.05, En[6] + 0.5]]
  const choques = [W[3].con, W[3].tu, W[4].reg, W[5].nad, W[5].exc, W[6].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const entra = pp(t, 0.0, 0.4)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <div style={{ opacity: clamp(entra * 3), transform: `translateY(${(1 - entra) * -50}px) rotate(${(1 - entra) * -2}deg)` }}>
            <Tablero>
              <Fase t={t} a={f[0][0]} b={f[0][1]}><F0 t={t} W={W} /></Fase>
              <Fase t={t} a={f[1][0]} b={f[1][1]}><F1 t={t} W={W} a={f[1][0]} /></Fase>
              <Fase t={t} a={f[2][0]} b={f[2][1]}><F2 t={t} W={W} a={f[2][0]} /></Fase>
              <Fase t={t} a={f[3][0]} b={f[3][1]}><F3 t={t} W={W} a={f[3][0]} /></Fase>
              <Fase t={t} a={f[4][0]} b={f[4][1]}><F4 t={t} W={W} a={f[4][0]} /></Fase>
            </Tablero>
          </div>
          <Flecha t={t} a={W[6].bot - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
