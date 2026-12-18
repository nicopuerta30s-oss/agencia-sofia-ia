// Diseño «ahorro»: mundo de plano técnico (azul noche con cuadrícula), verde lima y naranja, personaje pixel-art «Pixi», medidor de uso que
// se vacía y se llena, números gigantes que golpean, transiciones de píxeles. Cada hábito es una escena con su propia mecánica.
// Tipos: chats, proyectos, esfuerzo, junto, modelo, cta. Se arma con datos: cada grupo del guion lleva su `escena` ({ tipo }).
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { CHAT_N, chatGap, eventos, tPulso } from '../tiempos-ahorro.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const C = { bg: '#0a1020', card: '#121a30', borde: '#25314f', tx: '#f4f6fb', gr: '#8a95b3', lima: '#c6ff3d', nar: '#ff7a3d', rojo: '#ff3b57', azul: '#59a8ff', oro: '#ffd23d' }
const D = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const Tx = ({ c = C.tx, size = 44, w = 700, children, style }) => <div style={{ fontFamily: D, fontWeight: w, fontSize: size, color: c, lineHeight: 1.12, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Card = ({ children, style }) => <div style={{ background: C.card, border: `2px solid ${C.borde}`, borderRadius: 28, boxShadow: '0 20px 50px rgba(0,0,0,.45)', ...style }}>{children}</div>

/* ───────────── personaje pixel-art ───────────── */
const SPRITE = [
  '......dd......', '......dd......', '..oooooooooo..', '.oooooooooooo.', 'oooooooooooooo', 'ooowwoooowwooo', 'ooowkoooowkooo',
  'oooooooooooooo', 'ooppooooooppoo', 'oooooooooooooo', '.oooooooooooo.', '..oooooooooo..', '..oo......oo..', '.ddd......ddd.',
]
const COL = { o: '#ff8a4c', d: '#d9561f', w: '#ffffff', k: '#1a1a24', p: '#ff6f91' }
const Pixi = ({ x, y, s = 1, t, mood = 'normal', brinca = 0 }) => {
  const px = 20 * s, bob = mood === 'cansado' ? Math.sin(t * 2) * 3 : -Math.abs(Math.sin(t * 5)) * 6 * (mood === 'feliz' ? 1 : 0) - brinca
  const rects = []
  SPRITE.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') rects.push(<rect key={`${i}-${j}`} x={i} y={j} width="1.02" height="1.02" fill={COL[ch]} />) }))
  const boca = mood === 'feliz' ? [[5, 9], [6, 10], [7, 10], [8, 9]] : mood === 'cansado' ? [[5, 10], [6, 9], [7, 9], [8, 10]] : [[6, 9], [7, 9]]
  const gota = mood === 'cansado' ? (t * 1.4) % 1 : 0
  return (
    <svg width={14 * px} height={14 * px} viewBox="0 0 14 14" shapeRendering="crispEdges" style={{ position: 'absolute', left: x - 7 * px, top: y - 14 * px + bob, overflow: 'visible' }}>
      {rects}
      {mood === 'cansado' && <><rect x="0" y="5" width="14" height="1" fill={COL.o} /><rect x="3" y="6" width="2" height="0.5" fill="#1a1a24" /><rect x="9" y="6" width="2" height="0.5" fill="#1a1a24" /></>}
      {mood === 'feliz' && <><rect x="3" y="5" width="2" height="2" fill={COL.o} /><rect x="9" y="5" width="2" height="2" fill={COL.o} /><path d="M3 6.5 L4 5.5 L5 6.5 M9 6.5 L10 5.5 L11 6.5" stroke="#1a1a24" strokeWidth="0.5" fill="none" /></>}
      {boca.map(([i, j], k) => <rect key={k} x={i} y={j - 0.05} width="1" height="1" fill="#1a1a24" />)}
      {mood === 'cansado' && <rect x="12.5" y={3 + gota * 6} width="1" height="1.5" fill={C.azul} opacity={1 - gota * 0.6} />}
    </svg>
  )
}

const Mano = ({ px, py, sc = 1.3, pulsa = 0, o = 1 }) => (
  <div style={{ position: 'absolute', left: px - 95 * sc, top: py - 14 * sc + pulsa * 16, width: 200 * sc, height: 330 * sc, opacity: o, zIndex: 20, filter: 'drop-shadow(0 12px 0 rgba(0,0,0,.3))' }}>
    <svg width={200 * sc} height={330 * sc} viewBox="0 0 200 330" style={{ display: 'block', overflow: 'visible' }}>
      <g stroke="#1C1830" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <rect x="52" y="190" width="104" height="150" rx="14" fill={C.nar} />
        <path d="M50 150 C50 128 62 120 74 124 L74 38 a19 19 0 0 1 38 0 L112 112 C120 104 144 104 148 120 C156 112 176 116 176 134 L176 196 C176 236 150 262 108 262 C70 262 50 236 50 200 Z" fill="#F0B98F" />
        <path d="M112 118 L112 150 M148 124 L148 150" fill="none" stroke="#D99A6C" strokeWidth="5" />
        <path d="M52 150 C34 144 22 160 32 176 C40 190 52 196 60 196" fill="#F0B98F" />
      </g>
    </svg>
  </div>
)

const Pix = ({ t, t0, x, y, n = 30, col = [C.lima, C.oro, C.nar, '#fff'] }) => {
  const q = t - t0
  if (q < 0 || q > 1.8) return null
  return Array.from({ length: n }, (_, i) => {
    const a = rnd(i) * Math.PI * 2, v = 300 + rnd(i, 2) * 520
    return <div key={i} style={{ position: 'absolute', left: x + Math.cos(a) * v * q, top: y + Math.sin(a) * v * q * 0.8 + 800 * q * q, width: 18, height: 18, background: col[i % col.length], opacity: 1 - q / 1.8 }} />
  })
}

/* ───────────── piezas ───────────── */
const Num = ({ n, t, t0 = 0.1, titulo, c = C.lima, y = 300 }) => {
  const q = pr(t, t0, 0.4, outB), ping = clamp((t - t0 - 0.1) / 0.6)
  const typed = titulo.slice(0, Math.max(0, Math.floor((t - t0 - 0.25) * 26)))
  return (
    <>
      <Abs x={90} y={y} o={clamp(q * 3)} s={2.6 - 1.6 * q} r={(1 - q) * -12}>
        <div style={{ width: 170, height: 170, borderRadius: 34, background: c, boxShadow: `0 10px 0 rgba(0,0,0,.35), inset 0 -10px 0 rgba(0,0,0,.14)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={128} c={C.bg}>{n}</Tx></div>
      </Abs>
      {ping > 0 && ping < 1 && <div style={{ position: 'absolute', left: 90 - 80 * ping, top: y - 80 * ping, width: 170 + 160 * ping, height: 170 + 160 * ping, borderRadius: 34 + 60 * ping, border: `6px solid ${c}`, opacity: 1 - ping }} />}
      <div style={{ position: 'absolute', left: 300, top: y + 28, width: 700 }}><Tx size={72} style={{ letterSpacing: -2 }}>{typed}<span style={{ opacity: Math.floor(t * 4) % 2 && typed.length < titulo.length ? 1 : 0, color: c }}>|</span></Tx></div>
    </>
  )
}

const Medidor = ({ x, y, nivel, h = 560, w = 100, etiqueta = 'USO' }) => {
  const col = nivel > 0.55 ? C.lima : nivel > 0.28 ? C.oro : C.rojo
  const alarma = nivel < 0.28 ? 0.5 + 0.5 * Math.sin(nivel * 400) : 0
  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      <Tx size={30} c={C.gr} style={{ textAlign: 'center', width: w, marginBottom: 12, letterSpacing: 4 }}>{etiqueta}</Tx>
      <div style={{ width: w, height: h, border: `6px solid ${col}`, borderRadius: 22, padding: 8, boxSizing: 'border-box', position: 'relative', boxShadow: `0 0 ${30 + alarma * 30}px ${col}55`, background: '#0d1426' }}>
        <div style={{ position: 'absolute', left: 8, right: 8, bottom: 8, height: `${clamp(nivel) * (h - 28)}px`, background: col, borderRadius: 10 }} />
        <div style={{ position: 'absolute', left: w / 2 - 20, top: -22, width: 40, height: 14, background: col, borderRadius: 6 }} />
      </div>
      <Tx size={40} c={col} style={{ textAlign: 'center', width: w, marginTop: 10 }}>{Math.round(clamp(nivel) * 100)}%</Tx>
    </div>
  )
}

const Burbuja = ({ x, y, w, h = 64, lado = 'u', tint = 0, o = 1, s = 1, lineas = [0.8, 0.55] }) => (
  <Abs x={x} y={y} o={o} s={s} origen={lado === 'u' ? 'left center' : 'right center'} style={{ width: w, height: h }}>
    <div style={{ width: '100%', height: '100%', borderRadius: h / 2.2, background: lado === 'u' ? `rgba(198,255,61,${0.16 + tint * 0.5})` : `rgba(89,168,255,${0.16 + tint * 0.5})`, border: `3px solid ${tint > 0.2 ? C.lima : lado === 'u' ? '#5b7a2a' : '#2f5d99'}`, padding: '0 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8, boxSizing: 'border-box' }}>
      {lineas.map((l, i) => <div key={i} style={{ height: 10, borderRadius: 5, background: tint > 0.2 ? '#fff' : '#9aa7c9', opacity: 0.7, width: `${l * 100}%` }} />)}
    </div>
  </Abs>
)

/* ───────────── escenas ───────────── */
const Chats = ({ t, dur, anc }) => {
  const [a0, a1, a2] = anc
  const g = chatGap(anc), top = 470, bh = 64, sep = 10
  const tb = (i) => a1 + 0.3 + i * g
  const visibles = Array.from({ length: CHAT_N }, (_, i) => i).filter((i) => t >= tb(i) - 0.01)
  const scan = 0.5
  let gasto = 0
  for (let i = 0; i < CHAT_N; i++) gasto += (i + 1) * 0.0165 * clamp((t - tb(i)) / scan)
  const tp = tPulso(anc), pulsado = t >= tp
  const refill = pr(t, tp, 0.8, out3)
  const nivel = pulsado ? 0.23 + (1 - 0.23) * refill : clamp(1 - gasto)
  const lect = Math.round(visibles.reduce((s, i) => s + (i + 1) * clamp((t - tb(i)) / scan), 0))
  const ring = pulsado ? 1 : pr(t, a2 + 0.1, 1.3, io3)
  const salida = pr(t, a2, 0.4, io3)
  const press = pr(t, tp - 0.05, 0.12) * (1 - pr(t, tp + 0.1, 0.2))
  const mano = pr(t, tp - 0.9, 0.8, out3)
  return (
    <>
      <Num n={1} t={t} t0={a0 + 0.05} titulo="CHATS CORTOS" y={290} />
      {t > a1 - 0.2 && (
        <div style={{ opacity: 1 - salida, transform: `translateX(${-salida * 200}px)` }}>
          {visibles.map((i) => {
            const q = pr(t, tb(i), 0.3, outB), u = clamp((t - tb(i)) / scan)
            const y = top + i * (bh + sep), lado = i % 2 ? 'a' : 'u'
            const pasa = u * (i + 1) - 0.0 // altura barrida
            return <Burbuja key={i} x={lado === 'u' ? 90 : 190} y={y + 190} w={560} h={bh} lado={lado} o={clamp(q * 2)} s={0.6 + 0.4 * q} tint={i === visibles.at(-1) ? 0 : clamp(1 - Math.abs(u * (visibles.length) - (i + 0.5)) * 1.2)} lineas={i % 3 === 0 ? [0.85, 0.6] : [0.7]} />
          })}
          {visibles.length > 0 && (() => {
            const i = visibles.at(-1), u = clamp((t - tb(i)) / scan)
            return u < 1 ? <div style={{ position: 'absolute', left: 70, width: 620, top: top + 190 + u * (i + 1) * (bh + sep), height: 6, background: C.lima, boxShadow: `0 0 24px ${C.lima}`, borderRadius: 3 }} /> : null
          })()}
          <Abs x={90} y={top + 190 - 74} o={pr(t, a1 + 0.2, 0.3)}><Tx size={34} c={C.gr}>relee todo →</Tx><Tx size={34} c={C.lima} style={{ position: 'absolute', left: 280, top: 0, whiteSpace: 'nowrap' }}>{lect} lecturas</Tx></Abs>
        </div>
      )}
      <Medidor x={830} y={440} nivel={nivel} h={580} />
      {t > a2 - 0.1 && !pulsado && (
        <Abs x={90} y={560} o={clamp(salida * 2)} s={0.8 + 0.2 * salida} style={{ width: 640, textAlign: 'center' }}>
          <svg width="420" height="420" viewBox="0 0 420 420" style={{ display: 'block', margin: '0 auto' }}>
            <circle cx="210" cy="210" r="180" fill="none" stroke="#25314f" strokeWidth="26" />
            <circle cx="210" cy="210" r="180" fill="none" stroke={C.lima} strokeWidth="26" strokeLinecap="round" strokeDasharray={`${ring * 1131} 1131`} transform="rotate(-90 210 210)" />
            <text x="210" y="245" textAnchor="middle" fontFamily={D} fontWeight="700" fontSize="150" fill="#fff">{Math.round(ring * 20)}</text>
          </svg>
          <Tx size={40} c={C.gr}>mensajes</Tx>
        </Abs>
      )}
      {t > a2 + 0.9 && (
        <Abs x={110} y={1020} o={pr(t, a2 + 0.9, 0.3)} s={(0.8 + 0.2 * pr(t, a2 + 0.9, 0.4, outB)) * (1 - 0.08 * press)}>
          <div style={{ width: 600, height: 120, borderRadius: 60, background: pulsado ? C.lima : C.nar, boxShadow: `0 ${10 - 6 * press}px 0 rgba(0,0,0,.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Tx size={52} c={C.bg}>＋ NUEVO CHAT</Tx></div>
        </Abs>
      )}
      <Mano px={420 + (1 - mano) * 400} py={1080 + (1 - mano) * 600} pulsa={press} o={clamp(mano * 3) * (pulsado ? 1 - pr(t, tp + 0.5, 0.3) : 1)} />
      <Pix t={t} t0={tp + 0.05} x={410} y={1060} />
      <Pixi x={150} y={1480} s={0.95} t={t} mood={pulsado ? 'feliz' : nivel < 0.6 ? 'cansado' : 'normal'} />
    </>
  )
}

const Proyectos = ({ t, anc }) => {
  const b1 = anc[1]
  const abre = pr(t, b1 + 0.1, 0.5, outB)
  const cartas = [['📋', 'INSTRUCCIONES', C.lima], ['🧩', 'CONTEXTO', C.azul], ['🧠', 'MEMORIA', C.nar]]
  const tr = pr(t, b1 + 2.6, 0.5, io3), tacha = pr(t, b1 + 3.3, 0.5, io3)
  return (
    <>
      <Num n={2} t={t} t0={anc[0] + 0.05} titulo="PROYECTOS" y={290} />
      <Abs x={220} y={560 + (1 - abre) * 40} o={clamp(abre * 2)} s={0.7 + 0.3 * abre} style={{ width: 640, height: 330 }}>
        <svg width="640" height="330" viewBox="0 0 64 33" shapeRendering="crispEdges" style={{ overflow: 'visible' }}>
          <path d="M2 4 H22 L26 8 H62 V32 H2 Z" fill="#c4953f" />
        </svg>
      </Abs>
      {cartas.map(([ico, nom, col], i) => {
        const q = pr(t, b1 + 0.3 + i * 0.6, 0.55, outB), por = clamp((t - b1 - 0.3 - i * 0.6) / 0.55)
        const dx = (i - 1) * 330
        const alto = tr > 0 ? 0 : 1
        return (
          <Abs key={i} x={270 + dx + 130 * 0} y={640 - q * 170 + (tr > 0 ? tr * 230 : 0)} o={clamp(por * 3)} s={(0.7 + 0.3 * q) * (1 - 0.3 * tr)} r={(i - 1) * 6 * q} style={{ width: 300, height: 220, left: 140 + i * 280 - 0 }}>
            <div style={{ width: 300, height: 220, background: '#fff', borderRadius: 18, borderTop: `34px solid ${col}`, boxShadow: '0 14px 0 rgba(0,0,0,.3)', padding: '14px 18px', boxSizing: 'border-box' }}>
              <Emo size={50}>{ico}</Emo><Tx size={26} c={C.bg} style={{ marginTop: 6 }}>{nom}</Tx>
              <div style={{ height: 9, background: '#dde3f2', borderRadius: 5, marginTop: 10, width: '80%' }} /><div style={{ height: 9, background: '#dde3f2', borderRadius: 5, marginTop: 8, width: '55%' }} />
            </div>
          </Abs>
        )
      })}
      <Abs x={220} y={780} o={clamp(abre * 2)} style={{ width: 640, height: 330 }}>
        <svg width="640" height="260" viewBox="0 0 64 26" shapeRendering="crispEdges" style={{ overflow: 'visible' }}><path d="M2 2 H62 V26 H2 Z" fill="#f2c36b" /><path d="M2 2 H62 V5 H2 Z" fill="#ffe6a3" /></svg>
      </Abs>
      {['Chat 1', 'Chat 2', 'Chat 3'].map((n, i) => {
        const q = pr(t, b1 + 2.5 + i * 0.22, 0.4, outB)
        return (
          <Abs key={i} x={70 + i * 330} y={1180} o={clamp(q * 2)} s={0.6 + 0.4 * q} style={{ width: 300 }}>
            <Card style={{ padding: '16px 20px', borderColor: C.lima }}>
              <Tx size={28} c={C.gr} style={{ marginBottom: 8 }}>{n}</Tx>
              <div style={{ display: 'flex', gap: 8 }}>{[C.lima, C.azul, C.nar].map((c, k) => <div key={k} style={{ flex: 1, height: 14, borderRadius: 7, background: c, opacity: pr(t, b1 + 2.7 + i * 0.22 + k * 0.12, 0.2) }} />)}</div>
            </Card>
          </Abs>
        )
      })}
      <Abs x={0} y={1380} o={clamp(tr * 2)} style={{ width: 1080, textAlign: 'center' }}>
        <div style={{ display: 'inline-block', position: 'relative' }}><Tx size={64} c={C.gr}>repetir lo mismo</Tx><div style={{ position: 'absolute', left: 0, top: '52%', height: 10, width: `${tacha * 100}%`, background: C.rojo, borderRadius: 5 }} /></div>
      </Abs>
    </>
  )
}

const Esfuerzo = ({ t, anc }) => {
  const c1 = anc[1]
  const filas = [['Bajo', 0.2], ['Medio', 0.38], ['Alto', 0.58], ['Extra', 0.78], ['Máx', 1]]
  const medio = pr(t, 1.2, 0.4, outB), max = pr(t, c1 + 0.5, 0.35, outB)
  const sac = Math.sin(clamp((t - c1 - 0.5) / 0.5) * Math.PI * 7) * (1 - clamp((t - c1 - 0.5) / 0.5)) * 10
  return (
    <>
      <Num n={3} t={t} t0={anc[0] + 0.05} titulo="ESFUERZO" y={290} c={C.oro} />
      {filas.map(([nom, v], i) => {
        const q = pr(t, 0.7 + i * 0.12, 0.4, outB), esM = nom === 'Medio', esX = nom === 'Máx'
        const on = esM ? medio : esX ? max : 0
        const colBar = esM ? C.lima : esX ? C.rojo : '#3b4a72'
        return (
          <Abs key={i} x={90 + (esX ? sac : 0)} y={560 + i * 128} o={clamp(q * 2)} s={0.8 + 0.2 * q} origen="left center" style={{ width: 900 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, height: 104, borderRadius: 26, padding: '0 26px', background: on ? (esM ? 'rgba(198,255,61,.14)' : 'rgba(255,59,87,.16)') : C.card, border: `3px solid ${on ? colBar : C.borde}`, boxShadow: on ? `0 0 40px ${colBar}55` : 'none' }}>
              <Tx size={46} style={{ width: 150 }} c={on ? '#fff' : C.gr}>{nom}</Tx>
              <div style={{ flex: 1, height: 28, background: '#0d1426', borderRadius: 14, overflow: 'hidden' }}><div style={{ width: `${v * 100 * clamp((t - 1.0 - i * 0.12) / 0.6)}%`, height: '100%', background: colBar, borderRadius: 14 }} /></div>
              <div style={{ width: 200, textAlign: 'right' }}>
                {esM && <div style={{ display: 'inline-block', background: C.lima, color: C.bg, fontFamily: D, fontWeight: 700, fontSize: 28, padding: '4px 16px', borderRadius: 20, transform: `scale(${medio})` }}>Recomendado</div>}
                {esX && <Tx size={56} c={C.rojo} style={{ transform: `scale(${0.5 + 0.5 * max})`, transformOrigin: 'right center' }}>4×</Tx>}
              </div>
            </div>
          </Abs>
        )
      })}
      <Abs x={0} y={1250} o={clamp(max * 2)} s={0.8 + 0.2 * max} style={{ width: 1080, textAlign: 'center' }}><Tx size={52} c={C.rojo}>4× más de uso 🔥</Tx></Abs>
      <Pixi x={130} y={1480} s={0.8} t={t} mood={t > c1 + 0.5 ? 'cansado' : 'normal'} />
    </>
  )
}

const Junto = ({ t, anc }) => {
  const d1 = anc[1]
  const preg = ['¿Para quién?', '¿Qué tono?', '¿Qué formato?']
  const fusion = pr(t, d1 + 1.3, 0.5, io3)
  const ok = pr(t, d1 + 1.7, 0.4, outB)
  return (
    <>
      <Num n={4} t={t} t0={anc[0] + 0.05} titulo="TODO JUNTO" y={290} c={C.azul} />
      <Card style={{ position: 'absolute', left: 60, top: 520, width: 460, height: 700, opacity: pr(t, 0.5, 0.4), borderColor: C.lima }}>
        <Tx size={34} c={C.lima} style={{ textAlign: 'center', marginTop: 24, letterSpacing: 3 }}>JUNTO</Tx>
        {preg.map((p, i) => {
          const q = pr(t, d1 + 0.3 + i * 0.4, 0.4, outB)
          const dx = (1 - fusion) * 0, y = 120 + i * 90 * (1 - fusion) + 130 * fusion * 0
          return <Abs key={i} x={30 + (i % 2 ? 20 : -0) * (1 - fusion)} y={130 + i * (96 - 40 * fusion)} o={clamp(q * 2) * (1 - 0.0)} s={0.6 + 0.4 * q} origen="left center" style={{ width: 400 }}><div style={{ background: 'rgba(198,255,61,.2)', border: `3px solid ${C.lima}`, borderRadius: 30, padding: '16px 26px' }}><Tx size={34}>{p}</Tx></div></Abs>
        })}
        <Abs x={30} y={500} o={ok} s={0.7 + 0.3 * ok} style={{ width: 400, textAlign: 'center' }}><div style={{ display: 'inline-block', background: C.lima, color: C.bg, fontFamily: D, fontWeight: 700, fontSize: 52, padding: '8px 40px', borderRadius: 40 }}>1 lectura</div></Abs>
        <Abs x={30} y={590} o={ok} style={{ width: 400, textAlign: 'center' }}><Tx size={64} c={C.lima}>✓</Tx></Abs>
      </Card>
      <Card style={{ position: 'absolute', left: 560, top: 520, width: 460, height: 700, opacity: pr(t, 0.5, 0.4), borderColor: '#7a2a3a' }}>
        <Tx size={34} c={C.rojo} style={{ textAlign: 'center', marginTop: 24, letterSpacing: 3 }}>SEPARADOS</Tx>
        {preg.map((p, i) => {
          const q = pr(t, d1 + 2.6 + i * 0.6, 0.4, outB)
          return (
            <div key={i}>
              <Abs x={30} y={120 + i * 170} o={clamp(q * 2)} s={0.6 + 0.4 * q} origen="left center" style={{ width: 300 }}><div style={{ background: 'rgba(255,59,87,.14)', border: `3px solid ${C.rojo}`, borderRadius: 30, padding: '16px 26px' }}><Tx size={32}>{p}</Tx></div></Abs>
              <Abs x={330} y={128 + i * 170} o={clamp(q * 2) * pr(t, d1 + 2.9 + i * 0.6, 0.2)} s={0.5 + 0.5 * pr(t, d1 + 2.9 + i * 0.6, 0.3, outB)} style={{ width: 110 }}><div style={{ background: C.rojo, borderRadius: 16, padding: '8px 0', textAlign: 'center' }}><Tx size={32}>{`+${i + 1}`}</Tx></div></Abs>
            </div>
          )
        })}
        <Abs x={30} y={620} o={pr(t, d1 + 4.1, 0.3)} s={0.7 + 0.3 * pr(t, d1 + 4.1, 0.4, outB)} style={{ width: 400, textAlign: 'center' }}><div style={{ display: 'inline-block', background: C.rojo, color: '#fff', fontFamily: D, fontWeight: 700, fontSize: 52, padding: '8px 36px', borderRadius: 40 }}>6 lecturas</div></Abs>
      </Card>
    </>
  )
}

const Modelo = ({ t, anc }) => {
  const m1 = anc[1]
  const mods = [{ n: 'OPUS', e: '🧠', d: 'lo difícil', v: 0.92, c: C.nar, t0: m1 + 0.3, tarea: 'Estrategia' }, { n: 'SONNET', e: '⚡', d: 'el día a día', v: 0.55, c: C.azul, t0: m1 + 2.1, tarea: 'Resumen' }, { n: 'HAIKU', e: '🪶', d: 'lo simple', v: 0.26, c: C.lima, t0: m1 + 2.6, tarea: 'Respuesta rápida' }]
  return (
    <>
      <Num n={5} t={t} t0={anc[0] + 0.05} titulo="EL MODELO" y={290} c={C.nar} />
      {mods.map((m, i) => {
        const q = pr(t, m.t0 - 0.2, 0.5, outB), lleno = pr(t, m.t0 + 0.2, 0.8, out3)
        const tq = pr(t, m1 + 3.2 + i * 0.3, 0.4, outB)
        return (
          <div key={i}>
            <Abs x={50 + i * 330} y={520 + (1 - q) * 120} o={clamp(q * 2)} s={0.7 + 0.3 * q} style={{ width: 300 }}>
              <Card style={{ height: 560, padding: '24px 22px', borderColor: m.c, textAlign: 'center' }}>
                <Emo size={84}>{m.e}</Emo><Tx size={44} style={{ marginTop: 10 }}>{m.n}</Tx><Tx size={30} c={m.c} w={500}>{m.d}</Tx>
                <div style={{ height: 250, width: 90, margin: '22px auto 0', background: '#0d1426', borderRadius: 16, position: 'relative', overflow: 'hidden', border: `3px solid ${C.borde}` }}>
                  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${m.v * lleno * 100}%`, background: m.c }} />
                </div>
                <Tx size={26} c={C.gr} style={{ marginTop: 10 }}>uso</Tx>
              </Card>
            </Abs>
            <Abs x={50 + i * 330} y={1130 + (1 - tq) * 50} o={clamp(tq * 2)} s={0.7 + 0.3 * tq} style={{ width: 300 }}><div style={{ background: m.c, color: C.bg, fontFamily: D, fontWeight: 700, fontSize: 34, padding: '12px 10px', borderRadius: 30, textAlign: 'center', whiteSpace: 'nowrap' }}>→ {m.tarea}</div></Abs>
          </div>
        )
      })}
    </>
  )
}

const Cta = ({ t, dur }) => {
  const tt = Math.max(1.4, dur * 0.5), tap = pr(t, tt, 0.15) * (1 - pr(t, tt + 0.15, 0.2)), hecho = t > tt
  const mano = pr(t, tt - 0.9, 0.8, out3)
  const q = pr(t, 0.3, 0.5, outB)
  const f = clamp((t - tt) / 1.6)
  return (
    <>
      <Abs x={0} y={270} o={pr(t, 0, 0.3)} style={{ width: 1080, textAlign: 'center' }}><Tx size={44} c={C.gr} w={500}>La guía de los 5 hábitos</Tx></Abs>
      <Abs x={0} y={360} o={clamp(pr(t, 0.1, 0.35, outB) * 3)} s={2 - pr(t, 0.1, 0.35, outB)} style={{ width: 1080, textAlign: 'center' }}><Tx size={120} style={{ letterSpacing: -3 }}>Comenta</Tx></Abs>
      <Abs x={0} y={540} o={clamp(q * 3)} s={(2 - q) * (1 + 0.04 * Math.sin(t * 6))} r={Math.sin(t * 3) * 1.5} style={{ width: 1080, textAlign: 'center' }}>
        <span style={{ display: 'inline-block', background: C.lima, borderRadius: 34, padding: '0 46px', boxShadow: '0 18px 0 rgba(0,0,0,.35)' }}><Tx size={170} c={C.bg} style={{ letterSpacing: -4 }}>AHORRAR</Tx></span>
      </Abs>
      <Abs x={90} y={1000} o={pr(t, 0.7, 0.4)} s={0.9 + 0.1 * pr(t, 0.7, 0.4, outB)} origen="left top" style={{ width: 900 }}>
        <div style={{ background: '#fff', borderRadius: 70, padding: '26px 30px 26px 50px', display: 'flex', alignItems: 'center', boxShadow: '0 24px 60px rgba(0,0,0,.4)' }}>
          <Tx size={50} c={hecho ? C.bg : '#9aa0ad'} w={500} style={{ flex: 1 }}>{hecho ? 'AHORRAR' : 'Escribe un comentario…'.slice(0, Math.floor(Math.max(0, t - 0.8) * 30))}</Tx>
          <div style={{ width: 96, height: 96, borderRadius: 48, background: C.nar, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.14 * tap})` }}><Tx size={54} c="#fff">↑</Tx></div>
        </div>
      </Abs>
      <Mano px={850 + (1 - mano) * 300} py={1050 + (1 - mano) * 600} pulsa={tap} o={clamp(mano * 3)} />
      <Pix t={t} t0={tt + 0.05} x={850} y={1040} n={26} />
      {hecho && Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 160 + rnd(i) * 760, top: 1250 - f * (260 + rnd(i, 3) * 260), opacity: 1 - f }}><Emo size={50 + rnd(i, 2) * 30}>{i % 2 ? '🪙' : '⚡'}</Emo></div>)}
      <Medidor x={900} y={1180} nivel={1} h={240} w={80} etiqueta="" />
      <Pixi x={300} y={1520} s={1.0} t={t} mood="feliz" />
    </>
  )
}

const ESC = { chats: Chats, proyectos: Proyectos, esfuerzo: Esfuerzo, junto: Junto, modelo: Modelo, cta: Cta }
const HABITO = { chats: 0, proyectos: 1, esfuerzo: 2, junto: 3, modelo: 4, cta: 5 }

/* ───────────── fondo, HUD, transiciones, subtítulos ───────────── */
const Fondo = ({ t }) => (
  <>
    <AbsoluteFill style={{ background: C.bg }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(89,168,255,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(89,168,255,.07) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `${(t * 14) % 90}px ${(t * 10) % 90}px` }} />
    <div style={{ position: 'absolute', left: -300, top: 1100, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(198,255,61,.16), transparent 65%)', transform: `translateX(${Math.sin(t / 2) * 40}px)` }} />
    <div style={{ position: 'absolute', left: 600, top: -250, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,122,61,.16), transparent 65%)', transform: `translateY(${Math.cos(t / 2) * 40}px)` }} />
  </>
)

const Hud = ({ tipo, t, marca }) => {
  const h = HABITO[tipo]
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, zIndex: 40 }}>
      <Tx size={26} c={C.gr} style={{ textAlign: 'center', letterSpacing: 8, marginBottom: 22 }}>{marca}</Tx>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const hecho = i < h || h === 5, actual = i === h
          return <div key={i} style={{ width: actual ? 120 : 70, height: 18, borderRadius: 9, background: hecho || actual ? C.lima : '#27324f', boxShadow: actual ? `0 0 ${14 + 8 * Math.sin(t * 6)}px ${C.lima}` : 'none' }} />
        })}
      </div>
    </div>
  )
}

const Wipe = ({ t, gs }) => {
  const k = gs.findIndex((g, i) => i > 0 && Math.abs(t - g) < 0.32)
  if (k < 0) return null
  const u = (t - (gs[k] - 0.32)) / 0.64, m = Math.min(u * 2, (1 - u) * 2)
  if (k % 2 === 0) {
    const cols = 8, rows = 14, w = 1080 / cols, hh = 1920 / rows
    return Array.from({ length: cols * rows }, (_, n) => {
      const i = n % cols, j = Math.floor(n / cols), d = (Math.abs(i - 3.5) / 4 + Math.abs(j - 6.5) / 7) / 2
      const s = clamp(m * 2.4 - d * 1.2 - rnd(n) * 0.3)
      return <div key={n} style={{ position: 'absolute', left: i * w - 1, top: j * hh - 1, width: w + 2, height: hh + 2, background: [C.lima, C.bg, C.nar][n % 3], transform: `scale(${s})`, zIndex: 50 }} />
    })
  }
  return Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 0, top: i * 320, width: 1080, height: 321, background: i % 2 ? C.nar : C.lima, transform: `scaleX(${clamp(m * 1.8 - i * 0.1)})`, transformOrigin: i % 2 ? '100% 50%' : '0% 50%', zIndex: 50 }} />)
}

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
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.18, outB)
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1620, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 20}px) scale(${0.94 + 0.06 * q})` }}>
      <Tx size={64} style={{ whiteSpace: 'nowrap', textShadow: '0 4px 18px rgba(0,0,0,.9), 0 0 3px #000' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: p.k ? '0 14px' : 0, borderRadius: 12, background: p.k ? C.lima : 'transparent', color: p.k ? C.bg : undefined, textShadow: p.k ? 'none' : undefined, opacity: t >= p.t0 - 0.03 ? 1 : 0.3 }}>{p.w}</span>)}
      </Tx>
    </div>
  )
}

/* ───────────── composición ───────────── */
export const Ahorro = ({ frases, grupos, marca }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.2
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  const e = grupos[gi].escena ?? { tipo: 'chats' }
  const Sc = ESC[e.tipo] ?? Chats
  const t0 = gs[gi], dur = (gs[gi + 1] ?? total) - t0, tl = t - t0
  const anc = grupos[gi].ids.map((id) => frases[id].ini - t0)
  let sac = 0
  eventos(e.tipo, dur, anc).forEach(([te, k]) => { if (k === 'impact' && tl >= te && tl < te + 0.4) sac = Math.max(sac, 1 - (tl - te) / 0.4) })
  const dx = Math.sin(tl * 90) * 14 * sac, dy = Math.cos(tl * 77) * 10 * sac
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <Fondo t={t} />
      <Hud tipo={e.tipo} t={t} marca={marca} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '50% 50%', transform: `translate(${dx}px, ${dy + 90}px) scale(${1 + 0.03 * clamp(tl / dur)})` }}><Sc e={e} t={tl} dur={dur} anc={anc} /></div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: `${clamp(t / total) * 100}%`, height: 8, background: C.lima, zIndex: 70 }} />
      <Wipe t={t} gs={gs} />
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
