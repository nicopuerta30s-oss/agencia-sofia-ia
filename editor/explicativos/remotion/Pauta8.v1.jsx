// Diseño «pauta8» (NIOVA · «¿te puedes ir de vacaciones una semana y que tu negocio siga funcionando igual?», 9:16 = 1080×1920). SALA DE EMBARQUE AL ATARDECER.
// Tu cara en la VENTANILLA de un avión (marco crema redondeado) bajo un trazo de vuelo; abajo, cielo de atardecer con sol retro y un PANEL DE SALIDAS de letras que giran (split-flap):
// DESTINO / TIEMPO / NEGOCIO / INFORMACIÓN cambian de estado en tus palabras (verde = bien, rojo = mal). El subtítulo también es un panel: cada frase gira letra por letra.
// Cierre: PASE DE ABORDAR de la llamada GRATUITA. Tipografías: Bebas Neue (panel) + Outfit. Datos: ilustrativos.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos, estados } from '../tiempos-pauta8.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const BG = '#14102e'
const C = { y: '#ffd45a', r: '#ff5252', g: '#4ade80', bla: '#fff', gri: '#9aa0b5', cre: '#efece4', pap: '#f7f1e3', tin: '#1b1530' }
const BB = "'Bebas Neue', 'Impact', sans-serif"
const OU = "'Outfit', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const WIN = { x: 40, y: 184, w: 1000, h: 560 }
const SET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789'

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta8'))
  React.useEffect(() => {
    const caras = [new FontFace('Bebas Neue', `url(${staticFile('BebasNeue.ttf')})`), new FontFace('Outfit', `url(${staticFile('Outfit.ttf')})`, { weight: '100 900' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = OU, size = 40, c = '#fff', w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>

// una aleta del panel: gira por letras al azar y se asienta en la final
const Aleta = ({ t, t0, prev, ch, w, h, size, col, bgc = 'linear-gradient(180deg, #232634 0%, #232634 49%, #0d0e14 51%, #171923 100%)', i = 0, dur = 0.3, stag = 0.02 }) => {
  const a = t0 + i * stag, b = a + dur
  let c = ch, rot = 0
  if (t < a) c = prev
  else if (t < b && prev !== ch) { c = SET[Math.floor(rnd(Math.floor(t * 24) * 7 + i, 3) * SET.length)]; rot = -86 * (1 - (((t - a) * (dur > 0.2 ? 9 : 16)) % 1)) }
  return (
    <div style={{ width: w, height: h, borderRadius: 9, background: bgc, boxShadow: 'inset 0 -3px 6px rgba(0,0,0,.5), 0 3px 8px rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `perspective(340px) rotateX(${rot}deg)`, position: 'relative' }}>
      <div style={{ fontFamily: BB, fontSize: size, color: col, lineHeight: 1, paddingTop: size * 0.04, textShadow: `0 0 10px ${col}55` }}>{c === ' ' ? '' : c}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: 'rgba(0,0,0,.65)' }} />
    </div>
  )
}

/* ───── fondo: ventanilla + atardecer + trazo de vuelo ───── */
const Fondo = ({ t, fin }) => {
  const sol = 1 + 0.015 * Math.sin(t * 1.2)
  const p = clamp(t / fin), px = 60 + p * 960, py = 150 - Math.sin(p * Math.PI) * 78
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 780, width: 1080, height: 1140, overflow: 'hidden', zIndex: 2, background: 'linear-gradient(180deg, #14102e 0%, #2a1458 20%, #7a2a7e 46%, #ff5f6d 74%, #ffb36b 100%)' }}>
        <div style={{ position: 'absolute', left: 540 - 330, top: 760, width: 660, height: 660, borderRadius: '50%', background: 'linear-gradient(180deg, #ffe58a, #ff6b6b)', transform: `scale(${sol})`, WebkitMaskImage: 'linear-gradient(#000,#000), repeating-linear-gradient(180deg,#000 0 20px,transparent 20px 34px)', WebkitMaskSize: '100% 46%, 100% 54%', WebkitMaskPosition: '0 0, 0 100%', WebkitMaskRepeat: 'no-repeat', opacity: 0.95, boxShadow: '0 0 120px #ff9a6b' }} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: ((i * 520 + t * 22) % 1500) - 260, top: 180 + i * 190, width: 420, height: 70, borderRadius: 40, background: 'rgba(255,255,255,.16)', filter: 'blur(14px)' }} />)}
        {Array.from({ length: 26 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i, 1) * 1080, top: rnd(i, 2) * 300, width: 4, height: 4, borderRadius: '50%', background: '#fff', opacity: 0.35 + 0.4 * Math.abs(Math.sin(t * 2 + i)) }} />)}
      </div>
      <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 120, boxShadow: `0 0 0 2400px ${BG}`, zIndex: 1 }} />
      <div style={{ position: 'absolute', left: WIN.x - 14, top: WIN.y - 14, width: WIN.w + 28, height: WIN.h + 28, borderRadius: 134, border: `22px solid ${C.cre}`, boxShadow: `inset 0 0 0 7px #cbc6b8, 0 14px 40px rgba(0,0,0,.55)`, boxSizing: 'border-box', zIndex: 3 }} />
      <svg width="1080" height="190" style={{ position: 'absolute', left: 0, top: 0, zIndex: 3 }}><path d="M 60 150 Q 540 -6 1020 150" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round" /></svg>
      <Emo size={46} style={{ position: 'absolute', left: px - 23, top: py - 40, transform: `rotate(${(p - 0.5) * 54 + 40}deg)`, zIndex: 4 }}>✈️</Emo>
      <Tx f={BB} size={34} c="#fff" w={400} style={{ position: 'absolute', left: 64, top: 112, letterSpacing: 5, opacity: 0.8, zIndex: 4 }}>NIOVA.IA · VUELO LIBRE</Tx>
    </>
  )
}

/* ───── panel de salidas ───── */
const Panel = ({ t, S, filas, a, b }) => {
  const q = pr(t, a, 0.5, outB), sal = pr(t, b, 0.4, io3)
  if (t < a - 0.05 || t > b + 0.5) return null
  const pad = (s) => (s + ' '.repeat(14)).slice(0, 14)
  return (
    <div style={{ position: 'absolute', left: 38, top: 880, width: 1004, height: 490, borderRadius: 26, background: 'linear-gradient(180deg, #0c0d14, #14151d)', border: '4px solid #2c2f3d', boxShadow: '0 26px 60px rgba(0,0,0,.6)', transform: `translateY(${(1 - q) * 500 + sal * 520}px)`, opacity: clamp(q * 3) * (1 - sal), zIndex: 20, padding: '16px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 34 }}><Tx f={BB} size={30} c={C.gri} w={400} style={{ letterSpacing: 6 }}>SALIDAS · DEPARTURES</Tx><div style={{ width: 14, height: 14, borderRadius: '50%', background: C.g, boxShadow: `0 0 12px ${C.g}`, opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 4)) }} /></div>
      {filas.map((r, ri) => {
        let idx = -1; r.st.forEach((e, i) => { if (t >= e.t) idx = i })
        const cur = idx >= 0 ? r.st[idx] : { t: -1, v: '', c: 'y' }, prev = idx > 0 ? r.st[idx - 1] : { v: '', c: 'y' }
        const col = C[cur.c], flash = cur.c === 'r' && t - cur.t < 0.7 ? Math.abs(Math.sin((t - cur.t) * 14)) : 0
        return (
          <div key={ri} style={{ display: 'flex', alignItems: 'center', gap: 12, height: 110, marginTop: ri ? 4 : 10, borderRadius: 14, background: flash ? `rgba(255,82,82,${0.1 + 0.2 * flash})` : 'transparent' }}>
            <Tx f={BB} size={30} c={C.gri} w={400} style={{ width: 190, letterSpacing: 3, paddingLeft: 8 }}>{r.l}</Tx>
            <div style={{ display: 'flex', gap: 4 }}>{Array.from({ length: 14 }, (_, i) => <Aleta key={i} t={t} t0={cur.t} prev={pad(prev.v)[i]} ch={pad(cur.v)[i]} w={52} h={94} size={74} col={col} i={i} />)}</div>
          </div>
        )
      })}
    </div>
  )
}

/* ───── subtítulo: panel de letras que giran ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 17 || (/[,:.?!¿]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], t0 = z.p[0].t0 - 0.04, up = (s) => s.toUpperCase().replace(/[¿¡«»"]/g, '')
  const cells = []
  z.p.forEach((p, wi) => { if (wi) cells.push({ ch: ' ', wi }); up(p.w).split('').forEach((ch) => cells.push({ ch, wi })) })
  const n = cells.length, cw = Math.min(42, Math.floor(980 / n) - 3)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 782, display: 'flex', justifyContent: 'center', zIndex: 90 }}>
      <div style={{ display: 'flex', gap: 3 }}>
        {cells.map((c, i) => {
          const p = z.p[c.wi], on = t >= p.t0 - 0.03, act = on && (!z.p[c.wi + 1] || t < z.p[c.wi + 1].t0 - 0.03)
          if (c.ch === ' ') return <div key={i} style={{ width: cw * 0.55 }} />
          return <Aleta key={i} t={t} t0={t0} prev={' '} ch={c.ch} w={cw} h={66} size={58} i={i} dur={0.12} stag={0.008} col={act ? C.tin : '#fff'} bgc={act ? `linear-gradient(180deg, ${C.y} 0%, ${C.y} 49%, #d9aa2a 51%, #f2c84a 100%)` : undefined} />
        })}
      </div>
    </div>
  )
}

/* ───── pase de abordar ───── */
const Pase = ({ t, W, S }) => {
  const a = S[4] - 0.05
  if (t < a) return null
  const q = pr(t, a + 0.1, 0.6, outB), qL = pr(t, W[4].lla - 0.1, 0.4, outB), g = pr(t, W[4].gra - 0.05, 0.3, outB), qB = pr(t, W[4].cli - 0.3, 0.45, outB)
  const tap = clamp((t - W[4].cli) / 0.3), bote = Math.abs(Math.sin((t - W[4].aba) * 6)) * 12
  const parts = t >= W[4].gra ? Array.from({ length: 28 }, (_, i) => { const p = clamp((t - W[4].gra) / 1.3), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 420) * out3(p); return { x: 540 + Math.cos(ang) * d, y: 1080 + Math.sin(ang) * d * 0.6 + p * p * 140, o: 1 - p, c: [C.y, C.g, '#fff', '#ff8aa0'][i % 4], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      <div style={{ position: 'absolute', left: 50, top: 900, width: 980, height: 340, borderRadius: 30, background: C.pap, boxShadow: '0 26px 60px rgba(0,0,0,.55)', transform: `translateX(${(1 - q) * -1200}px) rotate(${(1 - q) * -8}deg)`, opacity: clamp(q * 3), zIndex: 20, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 700, height: 70, background: `linear-gradient(90deg, #ff5f6d, #ffb36b)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px' }}><Tx f={BB} size={46} c="#fff" w={400} style={{ letterSpacing: 6 }}>PASE DE ABORDAR</Tx><Tx f={BB} size={34} c="#fff" w={400}>✈ NIOVA AIR</Tx></div>
        <div style={{ position: 'absolute', left: 34, top: 88 }}>
          <Tx f={OU} size={20} c="#7a7490" w={700} style={{ letterSpacing: 4 }}>PASAJERO · DUEÑO DE NEGOCIO</Tx>
          {qL > 0 && <Tx f={BB} size={74} c={C.tin} w={400} style={{ letterSpacing: 2, lineHeight: 1, marginTop: 6, whiteSpace: 'nowrap', opacity: clamp(qL * 3), transform: `translateY(${(1 - qL) * 20}px)` }}>LLAMADA DE DIAGNÓSTICO</Tx>}
          <div style={{ display: 'flex', gap: 40, marginTop: 14 }}>{[['PUERTA', 'CLICK ↓'], ['DURACIÓN', '30 MIN'], ['ASIENTO', '1A']].map(([k, v], i) => <div key={i}><Tx f={OU} size={16} c="#7a7490" w={700} style={{ letterSpacing: 3 }}>{k}</Tx><Tx f={BB} size={46} c={C.tin} w={400}>{v}</Tx></div>)}</div>
        </div>
        <div style={{ position: 'absolute', left: 700, top: 0, bottom: 0, borderLeft: '5px dashed #bdb5a0' }} />
        <div style={{ position: 'absolute', left: 676, top: -24, width: 48, height: 48, borderRadius: '50%', background: BG }} /><div style={{ position: 'absolute', left: 676, bottom: -24, width: 48, height: 48, borderRadius: '50%', background: BG }} />
        <div style={{ position: 'absolute', left: 740, top: 90, width: 210, height: 150, background: 'repeating-linear-gradient(90deg, #1b1530 0 4px, transparent 4px 9px, #1b1530 9px 11px, transparent 11px 18px)' }} />
        <Tx f={OU} size={18} c="#7a7490" w={700} style={{ position: 'absolute', left: 740, top: 252, letterSpacing: 3 }}>NV · 0001 · 24/7</Tx>
      </div>
      {g > 0 && <Abs x={640} y={1150} o={clamp(g * 4)} s={2.6 - 1.6 * g} r={-10 * g} origen="50% 50%" style={{ zIndex: 30 }}><div style={{ background: C.g, border: `8px solid ${C.tin}`, borderRadius: 18, padding: '0 30px', boxShadow: `0 0 50px ${C.g}88` }}><Tx f={BB} size={76} c={C.tin} w={400} style={{ letterSpacing: 4 }}>GRATUITA</Tx></div></Abs>}
      {parts.map((q2, i) => <div key={i} style={{ position: 'absolute', left: q2.x, top: q2.y, width: 16, height: 26, background: q2.c, opacity: q2.o, transform: `rotate(${q2.r + t * 300}deg)`, zIndex: 26 }} />)}
      {qB > 0 && <Abs x={0} y={1300 + bote * 0.3} o={clamp(qB * 3)} s={0.6 + 0.4 * qB} style={{ width: 1080, textAlign: 'center', zIndex: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: C.y, borderRadius: 60, padding: '6px 54px 10px', boxShadow: `0 8px 0 #a68500, 0 0 40px ${C.y}88`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx f={BB} size={58} c={C.tin} w={400} style={{ letterSpacing: 3 }}>Agendar llamada</Tx><Tx f={BB} size={58} c={C.tin} w={400} style={{ transform: `translateY(${bote}px)` }}>↓</Tx></div>
        <Emo size={80} style={{ position: 'absolute', left: 730, top: 36 - 14 * Math.sin(tap * Math.PI) + (1 - qB) * 80 }}>👆</Emo>
      </Abs>}
    </>
  )
}

export const Pauta8 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const filas = estados(h)
  const choques = [W[0].fun, W[1].no, W[2].fal, W[2].fre, W[3].aut, W[4].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 5 * sh}px, ${Math.cos(t * 77) * 5 * sh}px)` }}>
          <Fondo t={t} fin={h.fin} />
          <Panel t={t} S={S} filas={filas} a={0.2} b={S[4] - 0.1} />
          <Pase t={t} W={W} S={S} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
