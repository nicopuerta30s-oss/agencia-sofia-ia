// Diseño «pauta4» (NIOVA · «te escriben más de 20 personas al día al WhatsApp», 9:16 = 1080×1920).
// Tu cara en bloque (como pauta3) pero con otro mundo visual: el WhatsApp mismo. Titulares en Big Shoulders (condensada) + Manrope; subtítulo dentro de una burbuja de chat.
// Cortes a pantalla completa: bandeja con 20 sin responder → conversación («ya te cuento»… 3 días después) → tablero CRM con seguimiento automático.
// Transición: cortina verde de WhatsApp que sube. Zona segura: contenido entre y≈270 y y≈1250.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta4.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, tipea, rnd } from './Tomas.jsx'

const W_ = { ink: '#04110d', wa: '#0b141a', pan: '#111b21', pan2: '#1f2c34', ver: '#25d366', ver2: '#128c7e', bur: '#005c4b', azu: '#53bdeb', roj: '#ff4d4d', bla: '#ffffff', gri: '#8696a0', am: '#ffd166' }
const H = "'Big Shoulders Display', 'Impact', sans-serif"
const M = "'Manrope', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const SUBY = 1262

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta4'))
  React.useEffect(() => {
    const caras = [new FontFace('Big Shoulders Display', `url(${staticFile('BigShoulders.ttf')})`, { weight: '100 900' }), new FontFace('Manrope', `url(${staticFile('Manrope.ttf')})`, { weight: '200 800' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = M, size = 40, c = W_.bla, w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const glow = (c, k = 1) => `0 0 ${22 * k}px ${c}, 0 0 ${64 * k}px ${c}88`

const Scrim = () => (
  <>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 660, background: 'linear-gradient(180deg, rgba(4,17,13,.97) 0, rgba(4,17,13,.92) 300px, rgba(4,17,13,.5) 520px, rgba(4,17,13,0) 660px)', zIndex: 5 }} />
    <div style={{ position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: 'radial-gradient(ellipse at 50% 100%, rgba(37,211,102,.22), rgba(37,211,102,.05) 45%, transparent 72%)', zIndex: 6 }} />
    <div style={{ position: 'absolute', left: 0, top: 960, width: 1080, height: 960, background: 'linear-gradient(180deg, rgba(4,17,13,0) 0, rgba(4,17,13,.5) 150px, rgba(4,17,13,.9) 300px, rgba(4,17,13,1) 460px)', zIndex: 5 }} />
    <Tx f={M} size={24} c="#fff" w={700} style={{ position: 'absolute', left: 0, width: 1080, top: 1700, textAlign: 'center', letterSpacing: 9, opacity: 0.3, zIndex: 6 }}>NIOVA.IA · CHATS QUE SE ATIENDEN SOLOS</Tx>
  </>
)
// cortina verde que sube: tapa la pantalla a mitad de recorrido (momento del cambio de escena)
const Cortina = ({ t, a }) => {
  const p = clamp((t - (a - 0.2)) / 0.4)
  if (p <= 0 || p >= 1) return null
  const y = 1920 - p * 3840
  return <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden', zIndex: 70 }}><div style={{ position: 'absolute', left: -40, top: y, width: 1160, height: 1930, background: `linear-gradient(180deg, ${W_.ver} 0, ${W_.ver2} 100%)`, borderTop: `14px solid #fff`, borderRadius: '60px 60px 0 0' }} /></div>
}
const Corte = ({ t, a, b, bg, children }) => {
  if (t < a - 0.02 || t > b + 0.3) return null
  const sal = clamp((t - (b - 0.05)) / 0.12)
  return <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 1, background: bg, zIndex: 50, opacity: clamp((t - a) * 14) * (1 - sal), overflow: 'hidden' }}>{children(t - a)}</div>
}

/* ───── 0 · «+20» ───── */
const Veinte = ({ t, W, a }) => {
  const q0 = pr(t, W.esc - 0.1, 0.4, outB), n = Math.round(20 * pr(t, W.vei - 0.15, 0.55, io3)), qW = pr(t, W.wa - 0.05, 0.4, outB)
  return (
    <>
      <Abs x={0} y={266} o={clamp(q0 * 3)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={M} size={32} c="#fff" w={700} style={{ letterSpacing: 7, opacity: 0.9 }}>TE ESCRIBEN MÁS DE</Tx></Abs>
      <Abs x={0} y={290} o={clamp(q0 * 3)} s={0.6 + 0.4 * q0} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={H} size={225} c={W_.ver} w={900} style={{ textShadow: glow(W_.ver, 1), lineHeight: 0.92 }}>+{n}</Tx></Abs>
      <Abs x={720} y={310} o={clamp(qW * 3)} s={0.4 + 0.6 * qW} r={8 * (1 - qW)} origen="0 0" style={{ zIndex: 21 }}>
        <div style={{ position: 'relative', background: W_.ver, borderRadius: '34px 34px 34px 8px', padding: '16px 26px', boxShadow: '0 10px 0 rgba(0,0,0,.5)' }}><Tx f={M} size={34} c={W_.ink} w={800}>personas</Tx><Tx f={M} size={34} c={W_.ink} w={800}>al día 💬</Tx>
          <div style={{ position: 'absolute', right: -16, top: -18, background: W_.roj, color: '#fff', borderRadius: 30, minWidth: 54, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: M, fontWeight: 800, fontSize: 30, transform: `scale(${1 + 0.18 * Math.sin(t * 12)})` }}>{Math.min(20, n)}</div></div>
      </Abs>
    </>
  )
}

/* ───── 1 · bandeja de WhatsApp: todo sin responder ───── */
const CHATS = [['👩', 'María · cotización', '¿Tienes disponibilidad?', '9:41', 3], ['👨', 'Don Pedro', 'Hola, ¿sí me responden?', '9:38', 5], ['👩‍🦰', 'Laura 🛍️', 'Quedo atenta 🙏', '9:12', 2], ['🧔', 'Cliente nuevo', 'Buenas, ¿cuál es el precio?', '8:55', 7], ['👱‍♀️', 'Andrés', '???', '8:30', 1], ['👴', '+57 312 555 0198', 'Hola?', '8:02', 4]]
const Bandeja = ({ t, W, a }) => {
  const lt = t - a, res = pr(t, W.res - 0.05, 0.3, outB), cuenta = Math.min(20, Math.floor(lt * 9))
  const caos = t > W.res ? Math.exp(-(t - W.res) * 7) : 0
  return (
    <div style={{ position: 'absolute', inset: 0, background: W_.wa }}>
      <div style={{ position: 'absolute', left: 0, top: 262, width: 1080, height: 92, background: W_.pan, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px' }}>
        <Tx f={M} size={46} c={W_.ver} w={800}>WhatsApp</Tx>
        <div style={{ background: res > 0.5 ? W_.roj : W_.ver, borderRadius: 40, padding: '4px 26px' }}><Tx f={M} size={34} c={res > 0.5 ? '#fff' : W_.ink} w={800}>{cuenta} sin leer</Tx></div>
      </div>
      {CHATS.map(([av, nom, msg, hora, nb], i) => {
        const q = pr(t, a + 0.1 + i * 0.2, 0.35, outB)
        return (
          <div key={i} style={{ position: 'absolute', left: 0, top: 372 + i * 134, width: 1080, height: 128, display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px', background: res > 0.5 && i % 2 === 0 ? 'rgba(255,77,77,.12)' : 'transparent', borderBottom: '2px solid rgba(255,255,255,.06)', opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 500 + Math.sin(t * 90 + i) * 9 * caos}px)` }}>
            <div style={{ width: 84, height: 84, borderRadius: '50%', background: W_.pan2, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Emo size={50}>{av}</Emo></div>
            <div style={{ flex: 1, minWidth: 0 }}><Tx f={M} size={34} c="#fff" w={700} style={{ whiteSpace: 'nowrap' }}>{nom}</Tx><Tx f={M} size={28} c={W_.gri} w={500} style={{ whiteSpace: 'nowrap', marginTop: 6 }}>{msg}</Tx></div>
            <div style={{ textAlign: 'right' }}><Tx f={M} size={24} c={W_.ver} w={600}>{hora}</Tx><div style={{ marginTop: 8, marginLeft: 'auto', width: 'fit-content', minWidth: 42, height: 42, borderRadius: 21, background: W_.ver, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 10px', transform: `scale(${q})` }}><Tx f={M} size={26} c={W_.ink} w={800}>{nb}</Tx></div></div>
          </div>
        )
      })}
      {res > 0 && <Abs x={90} y={760} o={clamp(res * 4)} s={2.4 - 1.4 * res} r={-8 * res} origen="50% 50%" style={{ zIndex: 30 }}><div style={{ background: W_.roj, border: '10px solid #fff', borderRadius: 22, padding: '4px 40px 0', boxShadow: '12px 14px 0 rgba(0,0,0,.55)' }}><Tx f={H} size={150} c="#fff" w={900} style={{ letterSpacing: 2, whiteSpace: 'nowrap' }}>SIN RESPUESTA</Tx></div></Abs>}
    </div>
  )
}

/* ───── 2 · conversación: «ya te cuento»… y nunca volviste ───── */
const Burb = ({ t, a, lado, children, ticks = false, azul = false, y }) => {
  if (t < a) return null
  const q = pr(t, a, 0.32, outB)
  const out = lado === 'out'
  return <div style={{ position: 'absolute', top: y, [out ? 'right' : 'left']: 50, maxWidth: 760, background: out ? W_.bur : W_.pan2, borderRadius: out ? '30px 30px 8px 30px' : '30px 30px 30px 8px', padding: '16px 28px 14px', opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})`, transformOrigin: out ? '100% 100%' : '0 100%', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>
    <Tx f={M} size={42} c="#fff" w={600} style={{ lineHeight: 1.15 }}>{children}</Tx>
    {ticks && <Tx f={M} size={24} c={azul ? W_.azu : W_.gri} w={800} style={{ textAlign: 'right', marginTop: 4 }}>✓✓</Tx>}
  </div>
}
const Conversacion = ({ t, W, a }) => {
  const lt = t - a
  const dias = pr(t, W.vol - 0.55, 0.4, outB), vis = pr(t, W.esc + 0.25, 0.4, outB), caos = t > W.esc + 0.3 ? Math.exp(-(t - W.esc - 0.3) * 6) : 0
  return (
    <div style={{ position: 'absolute', inset: 0, background: W_.wa, backgroundImage: 'radial-gradient(rgba(255,255,255,.045) 2px, transparent 2px)', backgroundSize: '46px 46px' }}>
      <div style={{ position: 'absolute', left: 0, top: 262, width: 1080, height: 98, background: W_.pan, display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px' }}>
        <div style={{ width: 66, height: 66, borderRadius: '50%', background: W_.pan2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={40}>🧔</Emo></div>
        <div><Tx f={M} size={34} c="#fff" w={700}>Cliente nuevo</Tx><Tx f={M} size={24} c={W_.ver} w={600}>{t < W.vol ? 'en línea' : 'últ. vez hace 3 días'}</Tx></div>
      </div>
      <Burb t={t} a={a + 0.3} lado="in" y={392}>Hola, ¿cuánto cuesta el servicio?</Burb>
      <Burb t={t} a={W.ya - 0.05} lado="out" y={540} ticks azul={t > W.con + 0.3}>Ya te cuento 👍</Burb>
      {dias > 0 && <div style={{ position: 'absolute', left: 0, top: 696, width: 1080, textAlign: 'center', opacity: clamp(dias * 3), transform: `scale(${0.7 + 0.3 * dias})` }}><div style={{ display: 'inline-block', background: W_.am, borderRadius: 16, padding: '8px 32px' }}><Tx f={H} size={50} c={W_.ink} w={900} style={{ letterSpacing: 3 }}>⏳ 3 DÍAS DESPUÉS</Tx></div></div>}
      <Burb t={t} a={W.vol} lado="in" y={800}>¿Hola? 👀</Burb>
      <Burb t={t} a={W.esc - 0.15} lado="in" y={920}>¿Sí me van a responder?</Burb>
      {vis > 0 && <div style={{ position: 'absolute', left: 0, top: 1052, width: 1080, textAlign: 'center', opacity: clamp(vis * 3), transform: `translateX(${Math.sin(t * 80) * 8 * caos}px) scale(${0.7 + 0.3 * vis})` }}><div style={{ display: 'inline-block', background: 'rgba(255,77,77,.18)', border: `4px solid ${W_.roj}`, borderRadius: 40, padding: '6px 34px' }}><Tx f={M} size={32} c={W_.roj} w={800}>Nunca volviste a escribir</Tx></div></div>}
    </div>
  )
}

/* ───── 3 · venta perdida → competencia ───── */
const Perdida = ({ t, W, a }) => {
  const qV = pr(t, W.ven - 0.08, 0.35, outB), qC = pr(t, W.com - 0.1, 0.45, outB), qN = pr(t, W.ni - 0.08, 0.35, outB)
  const flecha = pr(t, W.com - 0.1, 0.5, io3)
  return (
    <>
      <Abs x={0} y={270} o={clamp(qV * 3)} s={2.2 - 1.2 * qV} r={-3 * qV} origen="50% 50%" style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={H} size={124} c={W_.roj} w={900} style={{ textShadow: glow(W_.roj, 0.8), letterSpacing: 1 }}>VENTA PERDIDA</Tx></Abs>
      {qC > 0 && <div style={{ position: 'absolute', left: 0, top: 396, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, opacity: clamp(qC * 3), zIndex: 20 }}>
        <div style={{ background: W_.pan2, border: `3px solid ${W_.ver}`, borderRadius: 40, padding: '4px 22px' }}><Tx f={M} size={30} c="#fff" w={700}>💬 tu cliente</Tx></div>
        <div style={{ width: 150 * flecha, height: 8, background: `repeating-linear-gradient(90deg, ${W_.roj} 0 14px, transparent 14px 24px)`, position: 'relative' }}>{flecha > 0.9 && <div style={{ position: 'absolute', right: -14, top: -12, width: 0, height: 0, borderLeft: `26px solid ${W_.roj}`, borderTop: '16px solid transparent', borderBottom: '16px solid transparent' }} />}</div>
        <div style={{ background: W_.roj, borderRadius: 40, padding: '4px 22px', transform: `scale(${0.6 + 0.4 * qC})` }}><Tx f={M} size={30} c="#fff" w={800}>🏪 competencia</Tx></div>
      </div>}
      {qN > 0 && <Abs x={640} y={448} o={clamp(qN * 3)} s={0.5 + 0.5 * qN} r={6 * qN} origen="0 0" style={{ zIndex: 22 }}><div style={{ background: W_.am, borderRadius: '24px 24px 24px 6px', padding: '8px 22px', boxShadow: '6px 8px 0 rgba(0,0,0,.5)' }}><Tx f={M} size={30} c={W_.ink} w={800}>¡y ni te enteraste! 🙈</Tx></div></Abs>}
    </>
  )
}

/* ───── 4 · no es contratar ───── */
const NoContratar = ({ t, W, a }) => {
  const qN = pr(t, a + 0.05, 0.35, outB), qC = pr(t, W.con - 0.1, 0.4, outB), strike = pr(t, W.con + 0.35, 0.25, io3), qA = pr(t, W.alg - 0.05, 0.35, outB)
  return (
    <>
      <Abs x={0} y={268} o={clamp(qN * 3)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={M} size={34} c="#fff" w={700} style={{ letterSpacing: 7, opacity: 0.9 }}>LA SOLUCIÓN NO ES</Tx></Abs>
      <Abs x={0} y={298} o={clamp(qC * 3)} s={0.6 + 0.4 * qC} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}>
        <div style={{ display: 'inline-block', position: 'relative' }}><Tx f={H} size={158} c="#fff" w={900} style={{ lineHeight: 0.95 }}>CONTRATAR</Tx><div style={{ position: 'absolute', left: -16, right: -16, top: '52%', height: 16, background: W_.roj, borderRadius: 8, transform: `scaleX(${strike}) rotate(-3deg)`, transformOrigin: '0 50%', boxShadow: `0 0 26px ${W_.roj}` }} /></div>
      </Abs>
      {qA > 0 && <Abs x={0} y={452} o={clamp(qA * 3)} s={0.6 + 0.4 * qA} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={M} size={36} c={W_.ver} w={800}>🧑‍💼 a alguien más</Tx></Abs>}
    </>
  )
}

/* ───── 5 · tablero CRM: conversaciones registradas con seguimiento automático ───── */
const COLS = ['NUEVO', 'SEGUIMIENTO', 'CERRADO']
const TARJ = [['👩', 'María'], ['👨', 'Don Pedro'], ['🧔', 'Cliente nuevo'], ['👱‍♀️', 'Andrés']]
const Tablero = ({ t, W, a }) => {
  const lt = t - a
  const cierre = (i) => i < 2 && t > W.aut + 0.15 + i * 0.25
  const mueve = (i) => t > W.seg + i * 0.14
  const ventas = TARJ.filter((_, i) => cierre(i)).length
  const qMsg = pr(t, W.seg + 0.55, 0.4, outB)
  return (
    <div style={{ position: 'absolute', inset: 0, background: W_.wa }}>
      <div style={{ position: 'absolute', left: 0, top: 262, width: 1080, height: 92, background: W_.pan, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px' }}>
        <Tx f={M} size={36} c="#fff" w={800}>📋 Tus conversaciones</Tx>
        <div style={{ background: ventas ? W_.ver : W_.pan2, borderRadius: 40, padding: '4px 24px', transform: `scale(${ventas ? 1 + 0.15 * Math.exp(-(t - W.aut - 0.2) * 6) : 1})` }}><Tx f={M} size={32} c={ventas ? W_.ink : W_.gri} w={800}>{ventas ? `+${ventas} ventas` : '0 ventas'}</Tx></div>
      </div>
      {COLS.map((c, j) => (
        <div key={c} style={{ position: 'absolute', left: 30 + j * 344, top: 380, width: 330, height: 640, borderRadius: 26, background: 'rgba(255,255,255,.05)', border: `3px solid ${j === 2 && ventas ? W_.ver : 'rgba(255,255,255,.1)'}` }}>
          <Tx f={H} size={44} c={j === 2 ? W_.ver : j === 1 ? W_.am : '#fff'} w={800} style={{ padding: '14px 22px', letterSpacing: 3 }}>{c}</Tx>
        </div>
      ))}
      {TARJ.map(([av, nom], i) => {
        const q = pr(t, W.conv + i * 0.12, 0.4, outB), col = cierre(i) ? 2 : mueve(i) ? 1 : 0
        const x = 46 + col * 344, y = 460 + (col === 0 ? i * 140 : col === 1 ? (i % 2) * 140 + (i > 1 ? 0 : 0) : i * 140)
        const mv = pr(t, col === 2 ? W.aut + 0.15 + i * 0.25 : W.seg + i * 0.14, 0.45, io3)
        const xFrom = (col === 2 ? 1 : 0) * 344 + 46, xx = col === 0 ? x : xFrom + (x - xFrom) * mv
        const reg = t > W.reg + i * 0.1
        return <div key={i} style={{ position: 'absolute', left: xx, top: y, width: 298, height: 120, borderRadius: 22, background: cierre(i) ? 'rgba(37,211,102,.22)' : W_.pan2, border: `3px solid ${cierre(i) ? W_.ver : 'rgba(255,255,255,.14)'}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})`, zIndex: 10 }}>
          <Emo size={46}>{av}</Emo><div style={{ flex: 1 }}><Tx f={M} size={28} c="#fff" w={700} style={{ whiteSpace: 'nowrap' }}>{nom}</Tx><Tx f={M} size={20} c={cierre(i) ? W_.ver : col === 1 ? W_.am : reg ? W_.ver : W_.gri} w={700} style={{ marginTop: 5 }}>{cierre(i) ? '$ venta cerrada' : col === 1 ? '⏰ seguimiento auto' : reg ? '✓ registrada' : 'nuevo mensaje'}</Tx></div>
        </div>
      })}
      {qMsg > 0 && <div style={{ position: 'absolute', left: 40, top: 1050, width: 720, opacity: clamp(qMsg * 3), transform: `translateY(${(1 - qMsg) * 40}px)` }}><div style={{ background: W_.bur, borderRadius: '30px 30px 30px 8px', padding: '14px 26px' }}><Tx f={M} size={30} c="#fff" w={600}>Hola María, ¿te cuento? 🙂</Tx><Tx f={M} size={22} c={W_.azu} w={800} style={{ textAlign: 'right' }}>✓✓ enviado automático</Tx></div></div>}
    </div>
  )
}

/* ───── 6 · llamada de diagnóstico gratuita ───── */
const Llamada = ({ t, W, a }) => {
  const qL = pr(t, W.lla - 0.1, 0.4, outB), qD = pr(t, W.dia - 0.08, 0.45, outB), g = pr(t, W.gra - 0.05, 0.3, outB), qB = pr(t, W.cli - 0.35, 0.45, outB)
  const tap = clamp((t - W.cli) / 0.3), bote = Math.abs(Math.sin((t - W.aba) * 6)) * 12
  const parts = t >= W.gra ? Array.from({ length: 26 }, (_, i) => { const p = clamp((t - W.gra) / 1.3), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 400) * out3(p); return { x: 540 + Math.cos(ang) * d, y: 480 + Math.sin(ang) * d * 0.7 + p * p * 140, o: 1 - p, c: [W_.ver, '#fff', W_.am, W_.azu][i % 4], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      <Abs x={0} y={266} o={clamp(qL * 3)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={M} size={34} c="#fff" w={700} style={{ letterSpacing: 7, opacity: 0.9 }}>LLAMADA DE</Tx></Abs>
      <Abs x={0} y={312} o={clamp(qD * 3)} s={0.6 + 0.4 * qD} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={H} size={122} c={W_.ver} w={900} style={{ textShadow: glow(W_.ver, 0.7), lineHeight: 0.95 }}>DIAGNÓSTICO</Tx></Abs>
      {g > 0 && <Abs x={0} y={410} o={clamp(g * 4)} s={2.4 - 1.4 * g} r={-5 * g} style={{ width: 1080, textAlign: 'center', zIndex: 25 }}><div style={{ display: 'inline-block', background: '#fff', borderRadius: 18, padding: '2px 44px 6px', boxShadow: `10px 12px 0 ${W_.ver2}, ${glow(W_.ver, 0.5)}` }}><Tx f={H} size={72} c={W_.ink} w={900} style={{ letterSpacing: 3 }}>GRATUITA</Tx></div></Abs>}
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)`, zIndex: 26 }} />)}
      {qB > 0 && <Abs x={0} y={1384 + bote * 0.3} o={clamp(qB * 3)} s={0.6 + 0.4 * qB} style={{ width: 1080, textAlign: 'center', zIndex: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: W_.ver, borderRadius: 60, padding: '8px 44px', boxShadow: `0 8px 0 ${W_.ver2}, ${glow(W_.ver, 0.5)}`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx f={M} size={40} c={W_.ink} w={800}>Agendar llamada</Tx><Tx f={M} size={40} c={W_.ink} w={800} style={{ transform: `translateY(${bote}px)` }}>↓</Tx></div>
        <Emo size={76} style={{ position: 'absolute', left: 700, top: 34 - 14 * Math.sin(tap * Math.PI) + (1 - qB) * 80 }}>👆</Emo>
      </Abs>}
    </>
  )
}

/* ───── subtítulo dentro de una burbuja de chat ───── */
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
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.16, outB)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: SUBY, display: 'flex', justifyContent: 'center', zIndex: 90, transform: `translateY(${(1 - q) * 24}px) scale(${0.9 + 0.1 * q})`, opacity: clamp(q * 3) }}>
      <div style={{ position: 'relative', background: W_.bur, border: '3px solid rgba(255,255,255,.14)', borderRadius: '34px 34px 34px 8px', padding: '10px 30px 14px', boxShadow: '0 10px 0 rgba(0,0,0,.45)' }}>
        <div style={{ fontFamily: M, fontWeight: 800, fontSize: 64, lineHeight: 1.12, whiteSpace: 'nowrap', letterSpacing: -0.5 }}>
          {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03); return <span key={i} style={{ display: 'inline-block', margin: '0 6px', padding: '0 12px', borderRadius: 14, background: act ? W_.ver : 'transparent', color: act ? W_.ink : '#fff', opacity: on ? 1 : 0.42, transform: `scale(${act ? 1.05 : 1})` }}>{p.w}</span> })}
        </div>
        <div style={{ position: 'absolute', right: 20, bottom: 4, fontFamily: M, fontWeight: 800, fontSize: 18, color: W_.azu }}>✓✓</div>
      </div>
    </div>
  )
}

export const Pauta4 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const c1 = S[1] - 0.05, c2 = S[2] - 0.05, c3 = S[3] - 0.05, c5 = S[5] - 0.05, c6 = S[6] - 0.05
  const choques = [W[0].vei + 0.55, W[1].res, W[2].esc + 0.35, W[3].ven, W[4].con + 0.35, W[5].aut + 0.3, W[6].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 7 * sh}px, ${Math.cos(t * 77) * 7 * sh}px)` }}>
        <Scrim />
        {t < c1 + 0.2 && <Veinte t={t} W={W[0]} a={0} />}
        <Corte t={t} a={c1} b={c2} bg={W_.wa}>{() => <Bandeja t={t} W={W[1]} a={c1} />}</Corte>
        <Corte t={t} a={c2} b={c3} bg={W_.wa}>{() => <Conversacion t={t} W={W[2]} a={c2} />}</Corte>
        {t >= c3 && t < S[4] + 0.2 && <Perdida t={t} W={W[3]} a={c3} />}
        {t >= S[4] - 0.05 && t < c5 + 0.2 && <NoContratar t={t} W={W[4]} a={S[4] - 0.05} />}
        <Corte t={t} a={c5} b={c6} bg={W_.wa}>{() => <Tablero t={t} W={W[5]} a={c5} />}</Corte>
        {t >= c6 && <Llamada t={t} W={W[6]} a={c6} />}
        <Cortina t={t} a={c1} /><Cortina t={t} a={c2} /><Cortina t={t} a={c3} /><Cortina t={t} a={c5} /><Cortina t={t} a={c6} />
      </div>
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
