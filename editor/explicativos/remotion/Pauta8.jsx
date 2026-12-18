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
const Panel = ({ t, S, filas, a, b, alto = 490, compacto = false }) => {
  const q = pr(t, a, 0.5, outB), sal = pr(t, b, 0.4, io3)
  if (t < a - 0.05 || t > b + 0.5) return null
  const pad = (s) => (s + ' '.repeat(14)).slice(0, 14)
  return (
    <div style={{ position: 'absolute', left: 38, top: compacto ? 872 : 880, width: 1004, height: alto, borderRadius: 26, background: 'linear-gradient(180deg, #0c0d14, #14151d)', border: '4px solid #2c2f3d', boxShadow: '0 26px 60px rgba(0,0,0,.6)', transform: `translateY(${(1 - q) * 500 + sal * 520}px)`, opacity: clamp(q * 3) * (1 - sal), zIndex: 20, padding: compacto ? '12px 18px' : '16px 18px' }}>
      {!compacto && <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 34 }}><Tx f={BB} size={30} c={C.gri} w={400} style={{ letterSpacing: 6 }}>SALIDAS · DEPARTURES</Tx><div style={{ width: 14, height: 14, borderRadius: '50%', background: C.g, boxShadow: `0 0 12px ${C.g}`, opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 4)) }} /></div>}
      {filas.map((r, ri) => {
        let idx = -1; r.st.forEach((e, i) => { if (t >= e.t) idx = i })
        const cur = idx >= 0 ? r.st[idx] : { t: -1, v: '', c: 'y' }, prev = idx > 0 ? r.st[idx - 1] : { v: '', c: 'y' }
        const col = C[cur.c], flash = cur.c === 'r' && t - cur.t < 0.7 ? Math.abs(Math.sin((t - cur.t) * 14)) : 0
        return (
          <div key={ri} style={{ display: 'flex', alignItems: 'center', gap: 12, height: 110, marginTop: compacto ? 0 : ri ? 4 : 10, borderRadius: 14, background: flash ? `rgba(255,82,82,${0.1 + 0.2 * flash})` : 'transparent' }}>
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


/* ───── escenas informativas (debajo del estado del negocio) ───── */
const Info = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.45) return null
  const q = pr(t, a, 0.45, outB), sal = pr(t, b, 0.35, io3)
  return <div style={{ position: 'absolute', left: 0, top: 1034, width: 1080, height: 400, zIndex: 18, opacity: clamp(q * 3) * (1 - sal), transform: `translateY(${(1 - q) * 70 + sal * 40}px)` }}>{children(t - a)}</div>
}
const Pill = ({ children, c = C.y, bg = 'rgba(255,255,255,.1)', size = 30, style }) => <div style={{ display: 'inline-block', background: bg, border: `3px solid ${c}`, borderRadius: 40, padding: '2px 18px 4px', ...style }}><Tx f={BB} size={size} c={c} w={400} style={{ letterSpacing: 2, whiteSpace: 'nowrap' }}>{children}</Tx></div>

// 0 · una semana de vacaciones y el negocio sigue igual: calendario con la operación en verde cada día
const DIAS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM']
const G0 = ({ t, W, a }) => {
  const q0 = pr(t, W.vac - 0.1, 0.4, outB), cuenta = DIAS.filter((_, i) => t > W.fun - 0.1 + i * 0.13 + 0.4).length
  const rib = pr(t, W.ig - 0.05, 0.4, outB)
  return (
    <>
      <div style={{ position: 'absolute', left: 30, top: 0, opacity: clamp(q0 * 3), transform: `scale(${0.7 + 0.3 * q0})`, transformOrigin: '0 50%' }}><Pill c={C.y} size={34}>🏖️ 7 DÍAS DE VACACIONES</Pill></div>
      <div style={{ position: 'absolute', right: 30, top: 0, opacity: pr(t, W.fun - 0.2, 0.3) }}><Pill c={C.g} size={34}>NEGOCIO ACTIVO · {cuenta}/7</Pill></div>
      {DIAS.map((d, i) => {
        const q = pr(t, W.vac + i * 0.08, 0.4, outB)
        const rows = [['💰', 'ventas'], ['📅', 'citas'], ['💬', 'chats']]
        return (
          <div key={i} style={{ position: 'absolute', left: 22 + i * 144, top: 62, width: 134, height: 280, borderRadius: 22, background: 'linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.06))', border: '3px solid rgba(255,255,255,.35)', opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 120}px) scale(${0.8 + 0.2 * q})` }}>
            <Tx f={BB} size={40} c="#fff" w={400} style={{ textAlign: 'center', letterSpacing: 3, marginTop: 8 }}>{d}</Tx>
            <div style={{ textAlign: 'center', margin: '4px 0 6px' }}><Emo size={46} style={{ transform: `rotate(${Math.sin(t * 2 + i) * 8}deg)` }}>{i % 2 ? '🌴' : '☀️'}</Emo></div>
            {rows.map(([e, n], r) => { const t1 = W.fun - 0.1 + i * 0.13 + r * 0.14, on = t > t1, qq = pr(t, t1, 0.3, outB); return <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '0 10px 8px', height: 50, borderRadius: 12, background: on ? 'rgba(74,222,128,.22)' : 'rgba(0,0,0,.25)', border: `2px solid ${on ? C.g : 'rgba(255,255,255,.15)'}` }}><Emo size={32} style={{ marginLeft: 10, filter: on ? 'none' : 'grayscale(1)', opacity: on ? 1 : 0.5 }}>{e}</Emo><div style={{ marginLeft: 'auto', marginRight: 8, width: 30, height: 30, borderRadius: '50%', background: on ? C.g : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on ? qq : 1})` }}><Tx f={BB} size={24} c={C.tin} w={400}>{on ? '✓' : ''}</Tx></div></div> })}
          </div>
        )
      })}
      {rib > 0 && <div style={{ position: 'absolute', left: 30, top: 350, width: 1020, height: 44, borderRadius: 22, background: `linear-gradient(90deg, ${C.g}, #22c55e)`, opacity: clamp(rib * 3), transform: `scaleX(${rib})`, transformOrigin: '0 50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${C.g}88` }}><Tx f={BB} size={34} c={C.tin} w={400} style={{ letterSpacing: 4 }}>TU NEGOCIO SIGUE IGUAL · SIN TI</Tx></div>}
    </>
  )
}

// 1 · todo vive en tu cabeza, en un Excel y en un cuaderno
const DATOS = ['CLIENTES', 'PRECIOS', 'DEUDAS', 'CITAS', 'CLAVES', 'PROVEEDORES']
const G1 = ({ t, W, a }) => {
  const qB = pr(t, W.cab - 0.2, 0.5, outB), qE = pr(t, W.exc - 0.1, 0.45, outB), qC = pr(t, W.cua - 0.1, 0.45, outB)
  const cx = 190, cy = 200
  const pre = pr(t, W.res - 0.15, 0.45, outB), preSal = pr(t, W.cab - 0.5, 0.3, io3), noQ = pr(t, W.no - 0.1, 0.35, outB)
  return (
    <>
      {pre > 0 && preSal < 1 && <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 400, opacity: clamp(pre * 3) * (1 - preSal), transform: `translateY(${preSal * -50}px)` }}>
        <div style={{ position: 'absolute', left: 50, top: 70, width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,82,82,.5), rgba(255,82,82,.1))', border: `8px solid ${C.r}`, boxShadow: `0 0 60px ${C.r}99`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * noQ + 0.04 * Math.sin(t * 8)})` }}><Tx f={BB} size={170} c={C.r} w={400} style={{ letterSpacing: 4 }}>NO</Tx></div>
        <div style={{ position: 'absolute', left: 340, top: 80, width: 700 }}>
          <Tx f={OU} size={36} c="#fff" w={700} style={{ opacity: pr(t, W.res, 0.3) }}>si la respuesta es no…</Tx>
          <div style={{ marginTop: 16, background: C.r, border: '5px solid #fff', borderRadius: 18, padding: '4px 26px 8px', display: 'inline-block', boxShadow: `0 0 40px ${C.r}88`, opacity: clamp(noQ * 3), transform: `scale(${1.4 - 0.4 * noQ})`, transformOrigin: '0 50%' }}><Tx f={BB} size={78} c="#fff" w={400} style={{ letterSpacing: 3, whiteSpace: 'nowrap' }}>NO ES UN NEGOCIO</Tx></div>
          <Tx f={OU} size={34} c={C.y} w={700} style={{ marginTop: 22, opacity: pr(t, W.no + 0.6, 0.4) }}>depende de ti, no del sistema 👤</Tx>
        </div>
      </div>}
      <svg width="1080" height="400" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d={`M 330 170 C 420 120, 480 100, 560 96`} fill="none" stroke={C.y} strokeWidth="5" strokeDasharray="12 10" strokeLinecap="round" opacity={qE} strokeDashoffset={-t * 60} />
        <path d={`M 320 240 C 420 290, 480 300, 560 300`} fill="none" stroke={C.y} strokeWidth="5" strokeDasharray="12 10" strokeLinecap="round" opacity={qC} strokeDashoffset={-t * 60} />
      </svg>
      <div style={{ position: 'absolute', left: cx - 100, top: cy - 100, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,212,90,.45), rgba(255,212,90,.08) 70%)', border: `4px solid ${C.y}`, boxShadow: `0 0 50px ${C.y}88`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(qB * 3), transform: `scale(${0.5 + 0.5 * qB})` }}><Emo size={120}>🧠</Emo></div>
      {DATOS.map((d, i) => { const q = pr(t, W.cab + i * 0.12, 0.35, outB), ang = t * 0.7 + (i * Math.PI * 2) / 6, r = 150; return <div key={i} style={{ position: 'absolute', left: cx + Math.cos(ang) * r - 62 + 20, top: cy + Math.sin(ang) * r * 0.82 - 18, opacity: clamp(q * 3), transform: `scale(${q})`, zIndex: i % 2 ? 2 : 1 }}><Pill size={24} c={C.y} bg="rgba(20,16,46,.85)">{d}</Pill></div> })}
      <div style={{ position: 'absolute', left: cx - 120, top: 340, width: 240, textAlign: 'center', opacity: clamp(qB * 3) }}><Tx f={BB} size={36} c={C.y} w={400} style={{ letterSpacing: 4 }}>TODO VIVE EN TU CABEZA</Tx></div>
      <div style={{ position: 'absolute', left: 560, top: 4, width: 460, height: 204, borderRadius: 16, background: '#fff', boxShadow: '0 14px 30px rgba(0,0,0,.5)', overflow: 'hidden', opacity: clamp(qE * 3), transform: `translateX(${(1 - qE) * 300}px) rotate(${(1 - qE) * 6}deg)` }}>
        <div style={{ background: '#1d6f42', height: 36, display: 'flex', alignItems: 'center', padding: '0 14px' }}><Tx f={OU} size={21} c="#fff" w={700}>clientes_FINAL_v7 (copia).xlsx</Tx></div>
        {[['Cliente', 'Deuda', 'Obs.'], ['Pedro', '150.000', '¿?'], ['Luz', '#N/A', '???'], ['Carlos', '#¡REF!', '--']].map((r, i) => <div key={i} style={{ display: 'flex', height: 41, borderBottom: '2px solid #d6dbe0', background: i ? '#fff' : '#e7eef3' }}>{r.map((c, j) => <div key={j} style={{ flex: 1, borderRight: '2px solid #d6dbe0', padding: '6px 10px' }}><Tx f={OU} size={22} c={/#|\?|--/.test(c) ? '#c0392b' : '#222'} w={700}>{c}</Tx></div>)}</div>)}
      </div>
      <div style={{ position: 'absolute', left: 560, top: 216, width: 460, height: 180, borderRadius: 14, background: '#f6efd9', boxShadow: '0 14px 30px rgba(0,0,0,.5)', backgroundImage: 'repeating-linear-gradient(transparent 0 33px, #b8c7e6 33px 35px)', opacity: clamp(qC * 3), transform: `translateX(${(1 - qC) * 300}px) rotate(${(1 - qC) * -6}deg)`, padding: '10px 22px' }}>
        <div style={{ position: 'absolute', left: 52, top: 0, bottom: 0, borderLeft: '3px solid #e58a8a' }} />
        {['Pedro debe 150.000', 'Doña Luz ¿?', 'llamar a Carlos!!'].map((l, i) => <div key={i} style={{ fontFamily: "'Marker Felt','Bradley Hand',cursive", fontSize: 28, color: i === 2 ? '#c0392b' : '#27325c', marginLeft: 50, height: 44, whiteSpace: 'nowrap' }}>{l}</div>)}
      </div>
    </>
  )
}

// 2 · si faltas tú, la operación se frena: la cadena se apaga nodo por nodo
const NODOS = [['💰', 'VENTAS'], ['🧾', 'COBROS'], ['📅', 'CITAS'], ['👥', 'CLIENTES'], ['📊', 'REPORTES']]
const G2 = ({ t, W, a }) => {
  const parar = (i) => t > W.fre - 0.05 + i * 0.2
  const qT = pr(t, W.fal - 0.15, 0.4, outB), aus = t > W.fal + 0.5, qP = pr(t, W.fre + 0.5, 0.35, outB), qS = pr(t, W.sol - 0.1, 0.4, outB)
  const xs = NODOS.map((_, i) => 100 + i * 220)
  return (
    <>
      <div style={{ position: 'absolute', left: 30, top: 0, opacity: clamp(qT * 3), transform: `scale(${0.7 + 0.3 * qT})`, transformOrigin: '0 50%' }}><Pill c={aus ? C.r : C.g} size={34} bg="rgba(20,16,46,.8)">👤 TÚ · {aus ? 'AUSENTE' : 'EN LÍNEA'}</Pill></div>
      <svg width="1080" height="400" style={{ position: 'absolute', left: 0, top: 0 }}>
        {xs.slice(0, -1).map((x, i) => { const run = !parar(i + 1) ; return <g key={i}><line x1={x + 62} y1={170} x2={xs[i + 1] - 62} y2={170} stroke={run ? C.g : '#555a6e'} strokeWidth="6" strokeDasharray={run ? '0' : '10 10'} />{run && [0, 1, 2].map((k) => { const p = ((t * 0.9 + k / 3 + i * 0.2) % 1); return <circle key={k} cx={x + 62 + p * (xs[i + 1] - x - 124)} cy={170} r="9" fill={C.y} /> })}</g> })}
      </svg>
      {NODOS.map(([e, n], i) => { const q = pr(t, 0.1 + i * 0.1, 0.4, outB), off = parar(i), shake = off && t < W.fre + 0.3 + i * 0.2 ? Math.sin(t * 90) * 5 : 0; return (
        <div key={i} style={{ position: 'absolute', left: xs[i] - 62 + shake, top: 108, width: 124, height: 124, borderRadius: '50%', background: off ? '#2a2c3a' : 'radial-gradient(circle, rgba(74,222,128,.4), rgba(74,222,128,.1))', border: `5px solid ${off ? C.r : C.g}`, boxShadow: off ? 'none' : `0 0 30px ${C.g}88`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})`, filter: off ? 'grayscale(1)' : 'none' }}>
          <Emo size={56}>{e}</Emo>
          {off && <div style={{ position: 'absolute', right: -8, top: -8, width: 40, height: 40, borderRadius: '50%', background: C.r, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={BB} size={30} c="#fff" w={400}>✕</Tx></div>}
        </div> ) })}
      {NODOS.map(([e, n], i) => <Tx key={i} f={BB} size={30} c={parar(i) ? C.gri : '#fff'} w={400} style={{ position: 'absolute', left: xs[i] - 70, top: 244, width: 140, textAlign: 'center', letterSpacing: 3, opacity: pr(t, 0.2 + i * 0.1, 0.3) }}>{n}</Tx>)}
      {qP > 0 && <div style={{ position: 'absolute', left: 90, top: 296, width: 900, height: 80, borderRadius: 18, background: C.r, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, opacity: clamp(qP * 3), transform: `scale(${1.5 - 0.5 * qP})`, boxShadow: `0 0 40px ${C.r}99`, border: '5px solid #fff' }}><Tx f={BB} size={64} c="#fff" w={400}>⏸</Tx><Tx f={BB} size={60} c="#fff" w={400} style={{ letterSpacing: 5 }}>OPERACIÓN DETENIDA</Tx></div>}
      {qS > 0 && qP <= 0 && <div style={{ position: 'absolute', left: 90, top: 300, width: 900, textAlign: 'center', opacity: clamp(qS * 3) }}><Tx f={OU} size={32} c="#ffd45a" w={700}>la información solo la tienes tú 🧠</Tx></div>}
    </>
  )
}

// 3 · sacar la información de tu cabeza y construir un sistema autónomo, disponible en cualquier momento y lugar
const Sistema = ({ t, W, a }) => {
  const qB = pr(t, W.sac - 0.3, 0.45, outB), qS = pr(t, W.sis - 0.15, 0.5, outB), qA = pr(t, W.aut - 0.1, 0.4, outB), qM = pr(t, W.mom - 0.1, 0.45, outB), qL = pr(t, W.lug - 0.25, 0.45, outB)
  const llegan = DATOS.filter((_, i) => t > W.sac + 0.3 + i * 0.2 + 0.7).length
  const verde = qA > 0.5
  return (
    <>
      <div style={{ position: 'absolute', left: 30, top: 100, width: 190, height: 190, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,212,90,.4), rgba(255,212,90,.06) 70%)', border: `4px solid ${C.y}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(qB * 3), transform: `scale(${0.6 + 0.4 * qB})` }}><Emo size={104}>🧠</Emo></div>
      {DATOS.map((d, i) => { const t0 = W.sac - 0.05 + i * 0.2, p = clamp((t - t0) / 0.8); if (p <= 0 || p >= 1) return null; return <div key={i} style={{ position: 'absolute', left: 150 + p * 300, top: 130 + (i - 2.5) * 22 + Math.sin(p * Math.PI) * -40, opacity: Math.min(1, p * 5) * (1 - Math.max(0, p - 0.8) * 5), transform: `scale(${1 - p * 0.3})`, zIndex: 5 }}><Pill size={24} c={C.y} bg="rgba(20,16,46,.9)">{d}</Pill></div> })}
      <div style={{ position: 'absolute', left: 400, top: 40, width: 300, height: 320, borderRadius: 26, background: 'linear-gradient(180deg, #123a2d, #0b1f19)', border: `5px solid ${verde ? C.g : '#4a5068'}`, boxShadow: verde ? `0 0 50px ${C.g}88` : 'none', opacity: clamp(qS * 3), transform: `scale(${0.7 + 0.3 * qS})`, padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Emo size={34} style={{ transform: `rotate(${t * 120}deg)` }}>⚙️</Emo><Tx f={BB} size={44} c="#fff" w={400} style={{ letterSpacing: 3 }}>SISTEMA</Tx></div>
        {qA > 0 && <Tx f={BB} size={58} c={C.g} w={400} style={{ letterSpacing: 4, opacity: clamp(qA * 3), transform: `translateX(${(1 - qA) * -40}px)` }}>AUTÓNOMO</Tx>}
        {DATOS.slice(0, 5).map((d, i) => { const on = i < llegan; return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 38 }}><div style={{ width: 26, height: 26, borderRadius: 7, background: on ? C.g : 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={BB} size={20} c={C.tin} w={400}>{on ? '✓' : ''}</Tx></div><Tx f={OU} size={24} c={on ? '#fff' : C.gri} w={700}>{d.toLowerCase()}</Tx></div> })}
      </div>
      <svg width="1080" height="400" style={{ position: 'absolute', left: 0, top: 0 }}>{[70, 190, 310].map((y, i) => <path key={i} d={`M 690 195 C 740 195, 750 ${y}, 790 ${y}`} fill="none" stroke={C.g} strokeWidth="5" strokeDasharray="10 9" strokeDashoffset={-t * 50} opacity={qL} strokeLinecap="round" />)}</svg>
      {[['📱', 'PLAYA', 70], ['💻', 'CASA', 190], ['📟', 'OFICINA', 310]].map(([e, n, y], i) => { const q = pr(t, W.lug - 0.2 + i * 0.16, 0.4, outB); return <div key={i} style={{ position: 'absolute', left: 790, top: y - 42, width: 250, height: 84, borderRadius: 20, background: 'rgba(255,255,255,.12)', border: `3px solid ${C.g}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 120}px)` }}><Emo size={40}>{e}</Emo><div><Tx f={OU} size={18} c={C.gri} w={700}>📍 desde</Tx><Tx f={BB} size={40} c="#fff" w={400} style={{ letterSpacing: 2 }}>{n}</Tx></div></div> })}
      {qM > 0 && <div style={{ position: 'absolute', left: 340, top: 362, opacity: clamp(qM * 3), transform: `scale(${0.6 + 0.4 * qM})`, transformOrigin: '0 50%' }}><Pill c={C.g} size={40} bg="rgba(20,16,46,.85)">🕐 24 / 7 · CUALQUIER MOMENTO</Pill></div>}
    </>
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
          <Panel t={t} S={S} filas={filas.slice(2, 3)} a={0.2} b={S[4] - 0.1} alto={134} compacto />
          <Info t={t} a={S[0] + 0.15} b={S[1] - 0.05}>{() => <G0 t={t} W={W[0]} a={S[0] + 0.15} />}</Info>
          <Info t={t} a={S[1] - 0.05} b={S[2] - 0.05}>{() => <G1 t={t} W={W[1]} a={S[1] - 0.05} />}</Info>
          <Info t={t} a={S[2] - 0.05} b={S[3] - 0.05}>{() => <G2 t={t} W={W[2]} a={S[2] - 0.05} />}</Info>
          <Info t={t} a={S[3] - 0.05} b={S[4] - 0.1}>{() => <Sistema t={t} W={W[3]} a={S[3] - 0.05} />}</Info>
          <Pase t={t} W={W} S={S} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
