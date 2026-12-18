// Diseño «combo» (Santa Mati · combo de Navidad): fondo crema con seda y polvo dorado; una caja de regalo negra y dorada que sale con
// «Santa Mati», se abre, recibe 2, 3 y 4 fragancias, se cierra con moño y etiquetas (mamá, hermana, amiga, pareja) y luego sigue la
// bio de Instagram, las favoritas, el pedido, el comentario con el número de fragancias y el cierre con el logo.
// Tipos: combo, elige, regalar, pedido, comenta, cierre.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-combo.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const DIDOT = "Didot, 'Bodoni 72', Georgia, serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { cre: '#f8eedd', cre2: '#eadbc2', neg: '#14100c', oro: '#c9973a', oro2: '#8a6420', oro3: '#f0d078', rojo: '#a3182c', ver: '#2f8f5a' }
const FOIL = `linear-gradient(100deg, ${C.oro2}, ${C.oro3} 35%, ${C.oro} 55%, ${C.oro2} 80%, ${C.oro3})`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 8) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const FOTOS = ['combo/b1.jpg', 'combo/royal.jpg', 'combo/b2.jpg', 'combo/b4.jpg']

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = C.neg, size = 40, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, ...style }}>{children}</div>
const Foil = ({ size = 100, children, style, sweep = 0 }) => <div style={{ fontFamily: DIDOT, fontWeight: 700, fontSize: size, lineHeight: 1.05, background: FOIL, backgroundSize: '240% 100%', backgroundPosition: `${sweep * 100}% 0`, WebkitBackgroundClip: 'text', color: 'transparent', letterSpacing: 3, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Pill = ({ children, bg = C.neg, c = C.oro3, size = 36, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '8px 30px', borderRadius: 50, whiteSpace: 'nowrap', border: `4px solid ${C.oro}`, ...style }}>{children}</div>
const Foto = ({ src, w, h, r = 18, style }) => <div style={{ width: w, height: h, borderRadius: r, background: `url(${staticFile(src)}) center/cover`, border: `4px solid ${C.oro}`, boxShadow: '0 14px 30px rgba(60,40,10,.4)', ...style }} />
const Sello = ({ t, t0, x, y, r = -8, size = 80, c = C.oro2, children }) => {
  const q = pr(t, t0, 0.3, outB)
  if (t < t0) return null
  return <Abs x={x} y={y} o={clamp(q * 3)} s={2.6 - 1.6 * q} r={r}><span style={{ display: 'inline-block', border: `9px solid ${c}`, borderRadius: 16, padding: '2px 28px', background: 'rgba(248,238,221,.96)' }}><T size={size} c={c} style={{ letterSpacing: 4 }}>{children}</T></span></Abs>
}

/* ───────────── fondo ───────────── */
const Fondo = ({ t }) => (
  <AbsoluteFill style={{ background: `linear-gradient(170deg, #fdf6ea, ${C.cre} 40%, ${C.cre2})` }}>
    {Array.from({ length: 4 }, (_, i) => <div key={i} style={{ position: 'absolute', left: -300 + i * 330 + Math.sin(t * 0.25 + i) * 70, top: -200 + Math.cos(t * 0.2 + i) * 60, width: 520, height: 2400, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)', transform: `rotate(${14 + i * 3}deg)`, filter: 'blur(14px)' }} />)}
    {Array.from({ length: 46 }, (_, i) => {
      const v = 30 + rnd(i, 2) * 70, y = ((rnd(i, 1) * 2200 + t * v) % 2200) - 140, x = rnd(i, 3) * 1080 + Math.sin(t * (0.5 + rnd(i, 4)) + i) * 30, s = 5 + rnd(i, 5) * 11
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: i % 3 ? C.oro3 : '#fff', opacity: 0.35 + rnd(i, 6) * 0.5, boxShadow: i % 3 ? `0 0 ${s * 2}px ${C.oro}` : 'none' }} />
    })}
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(120,84,30,.28))' }} />
  </AbsoluteFill>
)

/* ───────────── la caja (global: se abre, se llena, se cierra y se va) ───────────── */
const CX = 150, CW = 780, CY = 1000
const Caja = ({ t, E }) => {
  const [a, b, c, d] = E, ha = a.h, hb = b.h, hc = c.h
  const ent = pr(t, ha.san - 0.1, 0.6, outB), sal = pr(t, d.s0 + 0.1, 0.5, io3)
  if (t < ha.san - 0.12 || t > d.s0 + 0.7) return null
  const abre = io3(clamp((t - (b.s0 + 0.05)) / 0.45)) * (1 - io3(clamp((t - (hc.reg - 0.1)) / 0.45)))
  const lleno = [hb.dos, hb.dos + 0.28, hb.tres, hb.cua].map((t0) => pr(t, t0, 0.45, outB))
  const cerrada = io3(clamp((t - (hc.reg - 0.1)) / 0.45))
  const bow = pr(t, hc.reg + 0.15, 0.5, outB), brinco = t > hc.reg + 0.15 && t < hc.reg + 0.8 ? Math.sin((t - hc.reg) * 22) * 4 * (1 - (t - hc.reg - 0.15) / 0.65) : 0
  const sac = t > ha.san + 0.1 && t < ha.san + 0.5 ? Math.sin(t * 80) * 8 * (1 - (t - ha.san - 0.1) / 0.4) : 0
  const slot = (i) => ({ x: 40 + i * 180, w: 160 })
  return (
    <div style={{ position: 'absolute', left: CX + sac, top: CY + sal * 700 + (1 - ent) * 500, width: CW, height: 520, opacity: clamp(ent * 3) * (1 - sal), transform: `scale(${0.8 + 0.2 * ent})`, transformOrigin: '50% 100%', zIndex: 15 }}>
      {/* fondo interior */}
      <div style={{ position: 'absolute', left: 0, top: 120, width: CW, height: 360, borderRadius: 30, background: `linear-gradient(180deg, #0b0806, #2a1d12)`, border: `6px solid ${C.oro}` }} />
      <div style={{ position: 'absolute', left: 24, top: 150, width: CW - 48, height: 300, borderRadius: 20, background: 'repeating-linear-gradient(45deg, #efe0c4 0 22px, #e6d3b0 22px 44px)', opacity: abre > 0.2 ? 1 : 0 }} />
      {/* fotos que caen dentro de la caja */}
      {FOTOS.map((src, i) => {
        const q = lleno[i], s = slot(i)
        return t >= [hb.dos, hb.dos + 0.28, hb.tres, hb.cua][i] ? <div key={i} style={{ position: 'absolute', left: s.x - 4 + 12, top: 20 - (1 - q) * 520 + (cerrada > 0.1 ? 120 * cerrada : 0), opacity: clamp(q * 4) * (1 - cerrada * 0.9), transform: `rotate(${(1 - q) * (i % 2 ? 12 : -12)}deg)` }}><Foto src={src} w={s.w - 24} h={290} /></div> : null
      })}
      {/* frente de la caja */}
      <div style={{ position: 'absolute', left: 0, top: 270, width: CW, height: 250, borderRadius: '10px 10px 34px 34px', background: 'linear-gradient(180deg, #1c1510, #0a0705)', border: `6px solid ${C.oro}`, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: CW / 2 - 6, top: 0, width: 12, height: 250, background: C.rojo }} />
        <div style={{ position: 'absolute', left: CW / 2 - 150, top: 70, width: 300, textAlign: 'center' }}>
          <div style={{ width: 130, height: 130, margin: '0 auto', borderRadius: '50%', border: `4px dotted ${C.oro3}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.neg }}><Foil size={96}>S</Foil></div>
        </div>
      </div>
      {/* tapa */}
      <div style={{ position: 'absolute', left: -20, top: 40 - abre * 260 + (1 - cerrada) * 0, width: CW + 40, height: 100, borderRadius: 16, background: 'linear-gradient(180deg, #241a12, #0d0907)', border: `6px solid ${C.oro}`, transform: `rotate(${-abre * 14}deg)`, opacity: 1 - abre, transformOrigin: '0 100%' }}>
        <div style={{ position: 'absolute', left: (CW + 40) / 2 - 6, top: 0, width: 12, height: 100, background: C.rojo }} />
      </div>
      {/* moño */}
      {t >= hc.reg + 0.15 && <Abs x={CW / 2 - 130} y={-20 + brinco} o={clamp(bow * 3)} s={0.3 + 0.7 * bow} style={{ width: 260 }}>
        <svg width="260" height="190" viewBox="0 0 260 190"><path d="M130 100 C60 10 10 20 20 90 C30 150 100 130 130 100 Z" fill={C.rojo} stroke="#6e0f1d" strokeWidth="5" /><path d="M130 100 C200 10 250 20 240 90 C230 150 160 130 130 100 Z" fill={C.rojo} stroke="#6e0f1d" strokeWidth="5" /><path d="M130 100 L90 185 L120 170 L130 190 Z" fill="#8a1223" /><path d="M130 100 L170 185 L140 170 L130 190 Z" fill="#8a1223" /><circle cx="130" cy="100" r="26" fill={C.oro} stroke={C.oro2} strokeWidth="4" /></svg>
      </Abs>}
    </div>
  )
}

/* ───────────── escenas ───────────── */
const Combo = ({ t, h }) => {
  const logo = pr(t, 0.1, 0.6, outB), l1 = pr(t, h.arm - 0.05, 0.5, outB), l2 = pr(t, h.nav - 0.05, 0.5, outB), cinta = pr(t, h.bla - 0.1, 0.6, outB)
  return (
    <>
      <Abs x={390} y={100} o={clamp(logo * 3)} s={0.6 + 0.4 * logo}><img src={staticFile('combo/logo.png')} style={{ width: 300 }} /></Abs>
      <Abs x={0} y={540} o={clamp(l1 * 3)} s={0.7 + 0.3 * l1} style={{ width: 1080, textAlign: 'center' }}><Foil size={96} sweep={clamp((t - 0.2) / 2)} style={{ whiteSpace: 'nowrap' }}>ARMA TU COMBO</Foil></Abs>
      <Abs x={0} y={660} o={clamp(l2 * 3)} s={0.7 + 0.3 * l2} style={{ width: 1080, textAlign: 'center' }}><Foil size={104} sweep={clamp((t - 1) / 2)} style={{ whiteSpace: 'nowrap' }}>DE NAVIDAD <Emo size={96}>🎄</Emo></Foil></Abs>
      <div style={{ position: 'absolute', left: -200 + (1 - cinta) * -1200, top: 860, width: 1500, height: 100, background: C.neg, transform: 'rotate(-6deg)', border: `4px solid ${C.oro}`, overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div style={{ whiteSpace: 'nowrap', transform: `translateX(${-(t * 260) % 560}px)` }}><T size={54} c={C.oro3} style={{ letterSpacing: 6, display: 'inline-block' }}>{'BLACK FRIDAY  ✦  BLACK FRIDAY  ✦  BLACK FRIDAY  ✦  BLACK FRIDAY  ✦  BLACK FRIDAY  ✦  BLACK FRIDAY'}</T></div>
      </div>
    </>
  )
}

const Elige = ({ t, h }) => {
  const num = t >= h.cua ? 4 : t >= h.tres ? 3 : t >= h.dos ? 2 : 0
  const q = pr(t, h.dos - 0.2, 0.4, outB), exc = pr(t, h.exc, 0.5, outB)
  return (
    <>
      <Abs x={0} y={150} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}>
        <T size={44} c={C.oro2} style={{ letterSpacing: 8 }}>ELIGE</T>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 24, marginTop: 6 }}>
          <Foil size={250} style={{ transform: `scale(${num ? 1 + 0.12 * clamp(1 - (t - (num === 4 ? h.cua : num === 3 ? h.tres : h.dos)) * 3) : 1})` }}>{num || '—'}</Foil>
          <T size={70} c={C.neg}>fragancias</T>
        </div>
      </Abs>
      {t >= h.ins && <Abs x={0} y={720} o={clamp((t - h.ins) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.ins) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Pill size={50} bg={C.neg}>✦ INSPIRADAS ✦</Pill></Abs>}
      {t >= h.exc - 0.1 && <div style={{ position: 'absolute', left: 520, top: 1010 - (1 - exc) * 300, opacity: clamp(exc * 4), transformOrigin: '215px -90px', transform: `rotate(${Math.sin((t - h.exc) * 3.2) * 7 * Math.exp(-(t - h.exc) * 0.2) + (1 - exc) * 12}deg)`, zIndex: 25 }}>
        <div style={{ position: 'absolute', left: 212, top: -90, width: 6, height: 110, background: C.oro, borderRadius: 3 }} />
        <div style={{ width: 430, background: FOIL, borderRadius: 24, border: `6px solid ${C.oro2}`, padding: '36px 18px 18px', textAlign: 'center', boxShadow: '0 18px 36px rgba(60,40,10,.5)', clipPath: 'polygon(12% 0, 88% 0, 100% 10%, 100% 100%, 0 100%, 0 10%)' }}>
          <T size={30} c={C.neg} style={{ letterSpacing: 3 }}>EXCELENTE</T><T size={54} c={C.neg} style={{ letterSpacing: 2 }}>% DESCUENTO</T>
        </div>
      </div>}
    </>
  )
}

const DEST = [['MAMÁ', '👩', 'mam'], ['HERMANA', '👭', 'her'], ['AMIGA', '💛', 'ami'], ['PAREJA', '❤️', 'par']]
const Regalar = ({ t, h }) => {
  const sin = pr(t, h.sin, 0.4, outB), por = pr(t, h.for, 0.4, outB)
  return (
    <>
      <Abs x={0} y={130} o={clamp(pr(t, h.reg - 0.4, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={44} c={C.oro2} style={{ letterSpacing: 8 }}>PERFECTO PARA REGALAR</T></Abs>
      {DEST.map(([n, e, k], i) => {
        const t0 = h[k], q = pr(t, t0, 0.55, outB), x = 60 + i * 245, ang = Math.sin((t - t0) * 3.2 + i) * 7 * (0.5 + 0.5 * Math.exp(-(t - t0) * 0.25)) + (1 - q) * 14
        return t >= t0 ? (
          <div key={n} style={{ position: 'absolute', left: x, top: 230 - (1 - q) * 360, width: 225, height: 320, opacity: clamp(q * 4), transformOrigin: '112px -100px', transform: `rotate(${ang}deg)`, zIndex: 25 }}>
            <div style={{ position: 'absolute', left: 109, top: -100, width: 6, height: 120, background: C.oro, borderRadius: 3 }} />
            <div style={{ width: '100%', height: '100%', background: '#fffaf0', border: `6px solid ${C.oro}`, borderRadius: 22, clipPath: 'polygon(14% 0, 86% 0, 100% 9%, 100% 100%, 0 100%, 0 9%)', textAlign: 'center', paddingTop: 54, boxShadow: '0 18px 36px rgba(60,40,10,.45)' }}>
              <Emo size={96}>{e}</Emo><T size={36} c={C.neg} style={{ marginTop: 14, letterSpacing: 2 }}>{n}</T>
            </div>
            <div style={{ position: 'absolute', left: 97, top: 18, width: 26, height: 26, borderRadius: '50%', background: C.oro2 }} />
          </div>
        ) : null
      })}
      {t >= h.sin - 0.05 && <>
        <Abs x={110} y={640} o={clamp(sin * 3)} s={0.6 + 0.4 * sin}><div style={{ position: 'relative', display: 'inline-block' }}><T size={190} c={C.oro2} style={{ letterSpacing: 10 }}>$ $ $ $</T><div style={{ position: 'absolute', left: -10, top: 80, width: 860 * clamp((t - h.sin - 0.1) / 0.3), height: 14, background: C.rojo, transform: 'rotate(-4deg)', borderRadius: 7 }} /></div></Abs>
        <Abs x={0} y={880} o={clamp(por * 3)} s={0.6 + 0.4 * por} style={{ width: 1080, textAlign: 'center' }}><Pill size={44} bg={C.ver} c="#fff" style={{ border: `4px solid ${C.cre}` }}>✓ SIN GASTAR UNA FORTUNA</Pill></Abs>
      </>}
    </>
  )
}

const Pedido = ({ t, h }) => {
  const qIG = pr(t, 16.3, 0.5, outB), bag = pr(t, h.ped, 0.5, outB)
  const dedo = clamp((t - (h.lin - 0.5)) / 0.15) * (1 - clamp((t - h.lin - 0.55) / 0.25)), e = out3(clamp((t - (h.lin - 0.5)) / 0.5))
  const onda = clamp((t - h.lin) / 0.6)
  return (
    <>
      <Abs x={70} y={120} o={clamp(qIG * 3)} s={0.85 + 0.15 * qIG}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '28px 34px', boxShadow: '0 24px 54px rgba(60,40,10,.4)', color: '#111', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <div style={{ width: 130, height: 130, borderRadius: '50%', background: 'linear-gradient(135deg, #f58529, #dd2a7b, #8134af)', padding: 6 }}><div style={{ width: '100%', height: '100%', borderRadius: '50%', background: C.cre, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}><img src={staticFile('combo/logo.png')} style={{ width: 110 }} /></div></div>
            <div><T size={42} c="#111">Santa Mati · El Perfume</T><T size={28} c="#555" w={500} style={{ marginTop: 6 }}>Fragancias inspiradas</T></div>
          </div>
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px', borderRadius: 20, background: t >= h.lin - 0.3 ? '#e7f0ff' : '#f2f2f2', border: t >= h.lin - 0.3 ? '3px solid #1877f2' : '3px solid transparent' }}>
            <Emo size={40}>🔗</Emo><T size={36} c="#0a58d6">link en la bio</T>
          </div>
          {t > h.lin && t < h.lin + 0.6 && <div style={{ position: 'absolute', left: 230 - 30 - 150 * out3(onda), top: 300 - 30 - 150 * out3(onda), width: 60 + 300 * out3(onda), height: 60 + 300 * out3(onda), borderRadius: '50%', border: `7px solid ${C.oro}`, opacity: 1 - onda }} />}
          {dedo > 0.01 && <div style={{ position: 'absolute', left: 200 + 80 * (1 - e), top: 270 + 150 * (1 - e), opacity: dedo, filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.5))' }}><Emo size={120}>👆</Emo></div>}
        </div>
      </Abs>
      <Abs x={0} y={580} o={clamp(pr(t, h.esc - 0.3, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={44} c={C.oro2} style={{ letterSpacing: 6 }}>TUS FAVORITAS</T></Abs>
      {FOTOS.map((src, i) => {
        const t0 = h.esc + i * 0.12, q = pr(t, t0 - 0.1, 0.45, outB), fav = t >= h.fav + i * 0.2
        return t >= t0 - 0.1 ? (
          <Abs key={i} x={50 + i * 245} y={670} o={clamp(q * 3)} s={0.5 + 0.5 * q}>
            <div style={{ position: 'relative' }}>
              <Foto src={src} w={225} h={390} style={{ border: `${fav ? 8 : 4}px solid ${fav ? C.rojo : C.oro}` }} />
              <div style={{ position: 'absolute', right: -12, top: -14, width: 70, height: 70, borderRadius: '50%', background: '#fff', border: `4px solid ${C.oro}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${fav && t < h.fav + i * 0.2 + 0.4 ? 1.3 : 1})` }}><Emo size={40}>{fav ? '❤️' : '🤍'}</Emo></div>
            </div>
          </Abs>
        ) : null
      })}
      {t >= h.ped && <Abs x={0} y={1130} o={clamp(bag * 3)} s={0.4 + 0.6 * bag} style={{ width: 1080, textAlign: 'center' }}><Pill size={50} bg={C.neg}><Emo size={54} style={{ transform: `rotate(${Math.sin(t * 8) * 8}deg)` }}>🛍️</Emo> TU PEDIDO</Pill></Abs>}
      <Sello t={t} t0={h.hoy} x={640} y={1190} r={-9} size={74} c={C.rojo}>HOY</Sello>
    </>
  )
}

const Comenta = ({ t, h }) => {
  const q = pr(t, h.com - 0.2, 0.5, outB), env = t >= h.fra + 0.3, txt = tipea('4', t, h.cuan + 0.2, 6)
  return (
    <>
      <Abs x={0} y={150} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}><T size={44} c={C.oro2} style={{ letterSpacing: 6 }}>¿CUÁNTAS FRAGANCIAS</T><T size={44} c={C.oro2} style={{ letterSpacing: 6 }}>TE VAS A LLEVAR?</T></Abs>
      <div style={{ position: 'absolute', left: 0, top: 330, width: 1080, display: 'flex', justifyContent: 'center', gap: 36 }}>
        {[2, 3, 4].map((n, i) => {
          const a = pr(t, h.com + 0.15 + i * 0.2, 0.45, outB), sel = env && n === 4
          return <div key={n} style={{ width: 240, height: 300, borderRadius: 36, background: sel ? C.neg : '#fffaf0', border: `6px solid ${C.oro}`, textAlign: 'center', paddingTop: 36, opacity: clamp(a * 3), transform: `scale(${(0.6 + 0.4 * a) * (sel ? 1.08 : 1)})`, boxShadow: sel ? `0 0 50px ${C.oro}` : '0 16px 34px rgba(60,40,10,.35)' }}>
            <Foil size={170}>{n}</Foil><T size={34} c={sel ? C.oro3 : C.neg} style={{ marginTop: 4 }}>{'🧴'.repeat(Math.min(n, 4))}</T>
          </div>
        })}
      </div>
      <Abs x={70} y={700} o={clamp(pr(t, h.cuan - 0.2, 0.4, outB) * 3)} s={0.9 + 0.1 * pr(t, h.cuan - 0.2, 0.4, outB)}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '28px 36px', boxShadow: '0 24px 54px rgba(60,40,10,.4)' }}>
          <T size={30} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '14px 28px', border: `3px solid ${C.oro}` }}>
            <T size={60} c="#111" style={{ flex: 1 }}>{env ? '4' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.oro }}>|</span>}</T>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: env ? C.ver : C.neg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={44} c="#fff">{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      {env && Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.fra - 0.35 - i * 0.07) / 1.1); return d > 0 && d < 1 ? <Abs key={i} x={740 + Math.sin(d * 8 + i) * 60 + i * 20} y={900 - 340 * out3(d)} o={1 - d} s={0.8 + 0.5 * rnd(i, 3)}><Emo size={80}>❤️</Emo></Abs> : null })}
    </>
  )
}

const Cierre = ({ t, h }) => {
  const logo = pr(t, h.san - 0.1, 0.7, outB), l1 = pr(t, h.fra - 0.1, 0.5, outB), l2 = pr(t, h.pre - 0.1, 0.5, outB)
  return (
    <>
      <Abs x={290} y={110} o={clamp(logo * 3)} s={0.5 + 0.5 * logo}>
        <div style={{ position: 'relative', width: 500, height: 630 }}>
          {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2 + t * 0.6; return <div key={i} style={{ position: 'absolute', left: 250 + Math.cos(a) * 250 - 7, top: 300 + Math.sin(a) * 300 - 7, width: 14, height: 14, borderRadius: '50%', background: C.oro, opacity: 0.35 + 0.65 * Math.abs(Math.sin(a * 2 + t * 3)) }} /> })}
          <img src={staticFile('combo/logo.png')} style={{ position: 'absolute', left: 50, top: 70, width: 400 }} />
        </div>
      </Abs>
      <Abs x={0} y={800} o={clamp(l1 * 3)} s={0.8 + 0.2 * l1} style={{ width: 1080, textAlign: 'center' }}><Foil size={54} sweep={clamp((t - h.fra) / 2)} style={{ whiteSpace: 'nowrap' }}>LA FRAGANCIA QUE QUIERES</Foil></Abs>
      <Abs x={0} y={920} o={clamp(l2 * 3)} s={0.8 + 0.2 * l2} style={{ width: 1080, textAlign: 'center' }}><Foil size={54} sweep={clamp((t - h.pre) / 2)} style={{ whiteSpace: 'nowrap' }}>AL PRECIO QUE SÍ PUEDES</Foil></Abs>
      {t >= h.pue && Array.from({ length: 26 }, (_, i) => { const d = clamp((t - h.pue) / 1.3), a = rnd(i, 7) * Math.PI * 2, r = 120 + rnd(i, 8) * 520; return d < 1 ? <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * r * out3(d), top: 900 + Math.sin(a) * r * out3(d) * 0.8 + 150 * d * d, width: 18, height: 26, borderRadius: 4, background: [C.oro, C.oro3, C.rojo, '#fff'][i % 4], opacity: 1 - d, transform: `rotate(${d * 600 + i * 30}deg)` }} /> : null })}
    </>
  )
}

const ESC = { combo: Combo, elige: Elige, regalar: Regalar, pedido: Pedido, comenta: Comenta, cierre: Cierre }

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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1680, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c={C.cre} style={{ whiteSpace: 'nowrap', background: C.neg, padding: '8px 24px', borderRadius: 30, border: `3px solid ${C.oro}`, boxShadow: '0 10px 26px rgba(60,40,10,.45)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? FOIL : 'transparent', color: p.k ? C.neg : C.cre, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const ComboV = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: C.cre }}>
      <Fondo t={t} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 54, display: 'flex', gap: 8, zIndex: 50 }}>
        {E.map((x, i) => <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: 'rgba(20,16,12,.18)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: FOIL }} /></div>)}
      </div>
      <Caja t={t} E={E} />
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.4) return null
        const sal = pr(t, x.s1 - 0.05, 0.35, io3)
        return <div key={i} style={{ position: 'absolute', inset: 0, opacity: 1 - sal, transform: `translateY(${sal * 160}px)`, zIndex: 20 }}><Sc t={t} h={x.h} /></div>
      })}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
