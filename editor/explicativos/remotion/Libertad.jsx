// Diseño «libertad» (NIOVA · «no recuerdo la última vez que me desconecté»): el ruido es el mensaje.
// Hasta «imagínate esto» llegan notificaciones cada vez más seguidas (cada una suena), la cámara se acerca despacio y todo es rojo y tinta;
// en el corte se hace silencio, la cámara respira y el diseño pasa a arena, verde y letra serif. Capas gráficas para pegar sobre TU video original.
import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { hitos, burbujas } from '../tiempos-libertad.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, tipea, rnd, useFuentes } from './Tomas.jsx'

const FPS = 30
const DIDOT = "Didot, 'Bodoni 72', Georgia, serif"
const K = { tin: '#0c0e14', tin2: '#1b1f2e', roj: '#ff3b30', ver: '#30d158', ama: '#ffd60a', bla: '#ffffff', gri: '#8e93a8',
  are: '#f4ead8', dur: '#ffb997', sal: '#7fb685', teal: '#0f4c5c', cre: '#fffaf0', sol: '#ffd166', wa: '#25d366' }
const PX = 1150, PW = 730, PY = 50, PH = 960
const KV = 0.82
const VCtx = React.createContext(false)
const sombra = '0 26px 60px rgba(12,14,20,.5)'

const Panel = ({ t, t0, t1, bg = K.tin, borde = K.roj, children, y = PY, h = PH, w = PW }) => {
  const v = React.useContext(VCtx)
  if (t < t0 - 0.05 || t > t1 + 0.5) return null
  const ent = pr(t, t0, 0.45, outB), sal = pr(t, t1, 0.3, io3)
  const cuerpo = <div style={{ width: w, height: h, borderRadius: 40, background: bg, border: `6px solid ${borde}`, boxShadow: sombra, overflow: 'hidden', position: 'relative', transform: v ? `scale(${KV})` : 'none', transformOrigin: '0 0' }}>{children}</div>
  if (v) return <div style={{ position: 'absolute', left: (1080 - w * KV) / 2 + (1 - ent) * 900 + sal * 260, top: y === PY ? 135 : y + 20, width: w * KV, height: h * KV, opacity: clamp(ent * 3) * (1 - sal), transform: `rotate(${(1 - ent) * 4 + sal * 5}deg)`, zIndex: 20 }}>{cuerpo}</div>
  return <div style={{ position: 'absolute', left: PX + (1 - ent) * 900 + sal * 260, top: y, width: w, height: h, opacity: clamp(ent * 3) * (1 - sal), transform: `rotate(${(1 - ent) * 4 + sal * 5}deg)`, zIndex: 20 }}>{cuerpo}</div>
}
const Pop = ({ t, t0, children, style, dur = 0.4 }) => { const q = pr(t, t0, dur, outB); return t < t0 - 0.02 ? null : <div style={{ opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})`, ...style }}>{children}</div> }

/* ───────────── tormenta: notificaciones que llegan cada vez más rápido ───────────── */
const Tormenta = ({ t, h, lista }) => {
  const v = React.useContext(VCtx)
  const fin = pr(t, h.reset - 0.22, 0.2, io3)
  if (t < h.inicio || fin >= 1) return null
  const visibles = lista.filter((b) => t >= b.t && t < b.t + b.vida)
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 10, transform: `scale(${1 - fin})`, transformOrigin: v ? '540px 600px' : '860px 540px', opacity: 1 - fin }}>
      {visibles.map((b) => {
        const age = t - b.t, q = pr(t, b.t, 0.3, outB), out = 1 - pr(t, b.t + b.vida - 0.4, 0.4)
        let x, y
        if (v) { x = 30 + b.r1 * 640; y = 130 + b.r2 * 640 } else if (b.zona < 0.5) { x = 20 + b.r1 * 300; y = 80 + b.r2 * 760 } else { x = 1130 + b.r1 * 420; y = 80 + b.r2 * 800 }
        y -= age * 26
        return (
          <div key={b.i} style={{ position: 'absolute', left: x + Math.sin(age * 2 + b.i) * 8, top: y, opacity: clamp(q * 3) * out, transform: `scale(${0.6 + 0.4 * q}) rotate(${(b.r1 - 0.5) * 8}deg)`, transformOrigin: '0 100%' }}>
            {b.tipo === 'chat'
              ? <div style={{ maxWidth: 380, background: K.bla, borderRadius: 26, padding: '12px 22px', boxShadow: '0 10px 24px rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', gap: 12 }}><div style={{ width: 14, height: 14, borderRadius: '50%', background: K.wa }} /><T size={30} c="#111" w={500}>{b.msg}</T></div>
              : <div style={{ background: K.roj, borderRadius: 24, padding: '8px 22px', boxShadow: '0 10px 24px rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', gap: 10 }}><Emo size={30}>🔔</Emo><T size={28}>{1 + (b.i % 9)} nuevos</T></div>}
          </div>
        )
      })}
    </div>
  )
}
const Campana = ({ t, h, lista }) => {
  if (t < h.inicio || t > h.reset) return null
  const n = Math.min(99, lista.filter((b) => b.t <= t).length * 2)
  const vib = Math.sin(t * 40) * 4 * clamp((t - h.inicio) / 10)
  return <Abs x={40} y={36} o={clamp(pr(t, h.inicio, 0.3) * 3)} r={vib} style={{ zIndex: 30 }}><div style={{ position: 'relative' }}><Emo size={70}>🔔</Emo><div style={{ position: 'absolute', right: -26, top: -12, minWidth: 54, height: 54, borderRadius: 27, background: K.roj, border: `4px solid ${K.bla}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8px' }}><T size={30}>{n >= 99 ? '99+' : n}</T></div></div></Abs>
}

/* ───────────── 1 · gancho ───────────── */
const Gancho = ({ t, h }) => {
  const t1 = h.s[2] - 0.1
  const glitch = clamp((t - h.des) / 0.5), gj = Math.sin(t * 70) * 6 * (1 - glitch * 0.6)
  const lineas = [['ÚLTIMA VEZ', h.ult - 0.1], ['QUE ME', h.vez + 0.1], ['DESCONECTÉ:', h.des - 0.15]]
  return (
    <Panel t={t} t0={-0.4} t1={t1}>
      <Abs x={44} y={38}><div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><div style={{ width: 24, height: 24, borderRadius: '50%', background: K.ver, boxShadow: `0 0 ${14 + 10 * Math.sin(t * 6)}px ${K.ver}`, opacity: 0.7 + 0.3 * Math.sin(t * 6) }} /><T size={34} c={K.ver} style={{ letterSpacing: 3 }}>EN LÍNEA · 24/7</T></div></Abs>
      {lineas.map(([w, t0], i) => <Abs key={w} x={44} y={110 + i * 112} o={clamp(pr(t, t0, 0.3, outB) * 3)} style={{ transform: `translateX(${(1 - pr(t, t0, 0.3, outB)) * -80}px)` }}><T size={i === 2 ? 98 : 104} c={i === 2 ? K.roj : K.bla}>{w}</T></Abs>)}
      {t >= h.des && <Abs x={150} y={420}>
        <T size={340} c="#00e5ff" style={{ position: 'absolute', left: gj, top: 0, opacity: 0.6 }}>¿?</T>
        <T size={340} c={K.roj} style={{ position: 'relative', left: -gj, transform: `scale(${1 + 0.15 * Math.exp(-(t - h.des) * 6)})` }}>¿?</T>
      </Abs>}
      <Pop t={t} t0={h.due} style={{ position: 'absolute', left: 44, top: 800 }}><div style={{ background: K.ama, borderRadius: 30, padding: '8px 28px', display: 'inline-flex', alignItems: 'center', gap: 12 }}><Emo size={40}>👤</Emo><T size={40} c={K.tin}>DUEÑO DE NEGOCIO</T></div></Pop>
      <Pop t={t} t0={h.son - 0.1} style={{ position: 'absolute', left: 44, top: 880 }}><T size={44} c={K.bla}>¿te suena?</T></Pop>
    </Panel>
  )
}

/* ───────────── 2 · libertad enjaulada ───────────── */
const Jaula = ({ t, h }) => {
  const t0 = h.s[2] - 0.1, t1 = h.s[4] - 0.1
  const jaula = pr(t, h.hoy - 0.1, 0.5, outB)
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={46} o={clamp(pr(t, h.sup, 0.3) * 3)}><T size={38} c={K.gri} w={500} style={{ fontStyle: 'italic' }}>supuestamente…</T></Abs>
      <Abs x={44} y={110} o={clamp(pr(t, h.abr, 0.3) * 3)}><T size={38} c={K.bla}>ABRISTE TU NEGOCIO PARA TENER</T></Abs>
      <Abs x={0} y={190} o={clamp(pr(t, h.lib - 0.2, 0.5, outB) * 3)} s={0.6 + 0.4 * pr(t, h.lib - 0.2, 0.5, outB)} style={{ width: PW - 12, textAlign: 'center' }}>
        <div style={{ transform: `translateY(${Math.sin(t * 3) * 10 - (1 - jaula) * 0}px)` }}><Emo size={250}>🕊️</Emo></div>
        <T size={118} c={K.ama} style={{ marginTop: 6, textShadow: `0 0 40px ${K.ama}88` }}>LIBERTAD</T>
      </Abs>
      {jaula > 0.01 && <div style={{ position: 'absolute', left: 90, top: 190 + (1 - jaula) * -520, width: 550, height: 520, pointerEvents: 'none' }}>
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: 'absolute', left: i * 66, top: 0, width: 14, height: 520, background: `linear-gradient(90deg, #555, #cfd2dc, #555)`, borderRadius: 7 }} />)}
        <div style={{ position: 'absolute', left: -10, top: 0, width: 570, height: 18, background: '#777', borderRadius: 9 }} /><div style={{ position: 'absolute', left: -10, top: 502, width: 570, height: 18, background: '#777', borderRadius: 9 }} />
      </div>}
      {jaula > 0.5 && <Abs x={300} y={590} o={clamp((jaula - 0.5) * 4)} s={0.5 + 0.5 * jaula}><Emo size={120}>🔒</Emo></Abs>}
      <Pop t={t} t0={h.hoy} style={{ position: 'absolute', left: 44, top: 760 }}><T size={50} c={K.roj}>HOY: PASAS EL DÍA</T></Pop>
      <Pop t={t} t0={h.mis - 0.15} style={{ position: 'absolute', left: 44, top: 830 }}><T size={60} c={K.bla}>EN LO MISMO 🔁</T></Pop>
    </Panel>
  )
}

/* ───────────── 3 · la misma pregunta ───────────── */
const Misma = ({ t, h }) => {
  const t0 = h.s[4] - 0.1, t1 = h.pas - 0.1
  const n = Math.min(23, Math.max(1, Math.floor((t - h.res) * 9) + 1))
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={44} o={clamp(pr(t, h.res - 0.2, 0.3) * 3)}><T size={50} c={K.bla}>LA MISMA PREGUNTA</T></Abs>
      <Abs x={420} y={120} o={clamp(pr(t, h.res, 0.3) * 3)} s={1 + 0.1 * Math.exp(-((t - h.res) * 9 % 1) * 5)}><T size={140} c={K.roj} style={{ lineHeight: 1 }}>×{n}</T></Abs>
      {[0, 1, 2, 3, 4, 5].map((i) => { const t3 = h.res + 0.1 + i * 0.22; return <Pop key={i} t={t} t0={t3} style={{ position: 'absolute', left: 44 + (i % 2) * 40, top: 180 + i * 125 }}><div style={{ background: K.bla, borderRadius: 30, padding: '14px 30px', display: 'inline-flex', alignItems: 'center', gap: 14, boxShadow: '0 8px 20px rgba(0,0,0,.4)' }}><div style={{ width: 16, height: 16, borderRadius: '50%', background: K.wa }} /><T size={38} c="#111" w={500}>¿Cuánto cuesta?</T></div></Pop> })}
      <Pop t={t} t0={h.pre} style={{ position: 'absolute', left: 44, top: 880 }}><T size={44} c={K.ama}>…y la respondes otra vez</T></Pop>
    </Panel>
  )
}
/* ───────────── 4 · datos de un lado a otro ───────────── */
const Datos = ({ t, h }) => {
  const t0 = h.pas - 0.1, t1 = h.con - 0.1
  const vai = (Math.sin((t - h.pas) * 4) + 1) / 2, cop = Math.floor((t - h.pas) * 2) + 1
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={44} o={clamp(pr(t, h.pas, 0.3) * 3)}><T size={50} c={K.bla}>DATOS DE UN LADO A OTRO</T></Abs>
      {[['📊', 'EXCEL', 50], ['🗂️', 'SISTEMA', 470]].map(([e, n, x], i) => <Pop key={n} t={t} t0={h.pas + i * 0.15} style={{ position: 'absolute', left: x, top: 300 }}><div style={{ width: 210, height: 230, borderRadius: 30, background: K.tin2, border: `4px solid ${K.gri}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}><Emo size={90}>{e}</Emo><T size={34}>{n}</T></div></Pop>)}
      <Abs x={290} y={400}><div style={{ width: 170, height: 8, background: K.gri, borderRadius: 4 }} /></Abs>
      <Abs x={265 + vai * 170} y={340} o={clamp(pr(t, h.dat, 0.2) * 3)}><Emo size={70}>📄</Emo></Abs>
      <Abs x={0} y={620} o={clamp(pr(t, h.dat, 0.3) * 3)} style={{ width: PW - 12, textAlign: 'center' }}><T size={44} c={K.ama}>COPIAR · PEGAR ×{cop}</T></Abs>
    </Panel>
  )
}
/* ───────────── 5 · confirmando lo que ya hiciste ayer ───────────── */
const Ayer = ({ t, h }) => {
  const t0 = h.con - 0.1, t1 = h.dom - 0.1
  const dias = [['AYER', h.con + 0.1], ['HOY', h.aye - 0.4], ['MAÑANA', h.aye + 0.3]]
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={44} o={clamp(pr(t, h.con, 0.3) * 3)}><T size={50} c={K.bla}>CONFIRMAR ✓ OTRA VEZ</T></Abs>
      {dias.map(([d, t3], i) => <Pop key={d} t={t} t0={t3} style={{ position: 'absolute', left: 44, top: 170 + i * 230 }}><div style={{ width: 640, height: 190, borderRadius: 30, background: K.tin2, border: `4px solid ${i === 0 ? K.ver : K.roj}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 34px' }}><T size={50} c={K.bla} style={{ width: 210 }}>{d}</T><T size={40} c={K.gri} w={500} style={{ flex: 1 }}>confirmar pedido</T><div style={{ width: 78, height: 78, borderRadius: '50%', background: K.ver, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={52}>✓</T></div></div></Pop>)}
      <Pop t={t} t0={h.aye} style={{ position: 'absolute', left: 44, top: 880 }}><T size={44} c={K.ama}>lo que ya habías hecho 🔁</T></Pop>
    </Panel>
  )
}
/* ───────────── 6 · hasta el domingo ───────────── */
const Domingo = ({ t, h }) => {
  const t0 = h.dom - 0.1, t1 = h.s[7] - 0.1
  const d = pr(t, h.dom, 0.4, outB), cel = pr(t, h.cel - 0.1, 0.4, outB)
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={44} o={clamp(pr(t, h.dom - 0.2, 0.3) * 3)}><T size={50} c={K.bla}>HASTA EL DOMINGO</T></Abs>
      <div style={{ position: 'absolute', left: 30, top: 150, display: 'flex', gap: 10 }}>
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x, i) => <div key={i} style={{ width: 84, height: 140, borderRadius: 24, background: i === 6 ? K.ama : K.tin2, border: `4px solid ${i === 6 ? K.bla : K.gri}`, transform: `scale(${i === 6 ? 1 + 0.15 * d : 1})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, position: 'relative' }}><T size={42} c={i === 6 ? K.tin : K.bla}>{x}</T><div style={{ width: 22, height: 22, borderRadius: '50%', background: K.roj }} /></div>)}
      </div>
      {cel > 0.01 && <Abs x={0} y={420} o={clamp(cel * 3)} s={0.5 + 0.5 * cel} style={{ width: PW - 12, textAlign: 'center' }}>
        <div style={{ position: 'relative', display: 'inline-block', transform: `rotate(${Math.sin(t * 30) * 5}deg)` }}><Emo size={260}>📱</Emo><div style={{ position: 'absolute', right: -40, top: 0, minWidth: 110, height: 110, borderRadius: 55, background: K.roj, border: `6px solid ${K.bla}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 14px' }}><T size={56}>99+</T></div></div>
        <T size={56} c={K.bla} style={{ marginTop: 20 }}>EN LA MANO</T>
      </Abs>}
    </Panel>
  )
}
/* ───────────── 7 · negocio libre… con candado ───────────── */
const Candado = ({ t, h }) => {
  const t0 = h.s[7] - 0.1, t1 = h.reset - 0.12
  const lock = pr(t, h.nol - 0.05, 0.35, outB)
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={0} y={90} o={clamp(pr(t, h.s[7] + 0.2, 0.3) * 3)} style={{ width: PW - 12, textAlign: 'center' }}><T size={46} c={K.gri} w={500}>NO TIENES UN</T></Abs>
      <Abs x={0} y={170} style={{ width: PW - 12, textAlign: 'center' }}><div style={{ display: 'inline-block', position: 'relative' }}><T size={120} c={K.bla}>NEGOCIO</T><T size={150} c={K.bla}>LIBRE</T><div style={{ position: 'absolute', left: -10, right: -10, top: '66%', height: 16, background: K.roj, borderRadius: 8, transform: `scaleX(${lock})`, transformOrigin: 'left' }} /></div></Abs>
      {lock > 0.01 && <Abs x={230} y={520} o={clamp(lock * 3)} s={2.2 - 1.2 * lock} r={-6}><Emo size={240}>🔒</Emo></Abs>}
      <Pop t={t} t0={h.pen - 0.1} style={{ position: 'absolute', left: 44, top: 800 }}><T size={44} c={K.ama}>pendiente de las mismas cosas</T></Pop>
    </Panel>
  )
}

/* ───────────── calma: amanecer, pantalla, interruptor, día ───────────── */
const calma = { bg: K.are, borde: K.sal }
const Amanecer = ({ t, h }) => {
  const t0 = h.reset + 0.2, t1 = h.pan - 0.15
  const sol = pr(t, h.reset + 0.3, 1.6, out3)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={`linear-gradient(180deg, ${K.sol}, ${K.dur} 55%, ${K.are})`} borde={K.sal}>
      <Abs x={190} y={640 - 420 * sol}><div style={{ width: 350, height: 350, borderRadius: '50%', background: K.sol, boxShadow: `0 0 90px ${K.sol}` }} /></Abs>
      <Abs x={0} y={70} o={clamp(pr(t, h.reset + 0.4, 0.5) * 3)} style={{ width: PW - 12, textAlign: 'center' }}><T f={DIDOT} size={110} c={K.teal} w={400}>7:00 a. m.</T></Abs>
      <Pop t={t} t0={h.lev} style={{ position: 'absolute', left: 50, top: 640 }}><T f={DIDOT} size={64} c={K.teal} w={400}>te levantas…</T></Pop>
      <Pop t={t} t0={h.caf - 0.1} style={{ position: 'absolute', left: 50, top: 730 }}><div style={{ position: 'relative', display: 'inline-block' }}><Emo size={130}>☕</Emo>{[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 36 + i * 28, top: -40 - ((t * 40 + i * 30) % 60), width: 12, height: 40, borderRadius: 6, background: 'rgba(255,255,255,.7)', opacity: 1 - ((t * 40 + i * 30) % 60) / 60 }} />)}</div></Pop>
    </Panel>
  )
}
const Pantalla = ({ t, h }) => {
  const t0 = h.pan - 0.15, t1 = h.rev - 0.45
  const filas = [[h.rsp, '💬', 'Clientes respondidos'], [h.env, '📤', 'Datos enviados'], [h.act, '🔄', 'Todo actualizado']]
  const ok = pr(t, h.tod - 0.05, 0.5, outB)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={K.cre} borde={K.sal}>
      <Abs x={44} y={40} o={clamp(pr(t, h.pan, 0.4) * 3)}><T f={DIDOT} size={64} c={K.teal} w={400}>tu pantalla</T></Abs>
      <Pop t={t} t0={h.ctl - 0.1} style={{ position: 'absolute', left: 44, top: 130 }}><div style={{ background: K.sal, borderRadius: 30, padding: '6px 28px' }}><T size={40} c={K.cre}>✓ TODO CONTROLADO</T></div></Pop>
      {filas.map(([t3, e, n], i) => <Pop key={n} t={t} t0={t3 - 0.1} style={{ position: 'absolute', left: 36, top: 260 + i * 190 }}><div style={{ width: 650, height: 150, borderRadius: 30, background: K.bla, border: `4px solid ${K.sal}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', boxShadow: '0 10px 24px rgba(15,76,92,.15)' }}><Emo size={60}>{e}</Emo><T size={40} c={K.teal} style={{ flex: 1 }}>{n}</T><div style={{ width: 68, height: 68, borderRadius: '50%', background: K.sal, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={44}>✓</T></div></div></Pop>)}
      {ok > 0.01 && <Abs x={0} y={830} o={clamp(ok * 3)} s={0.6 + 0.4 * ok} style={{ width: PW - 12, textAlign: 'center' }}><T f={DIDOT} size={72} c={K.teal} w={400}>todo en orden ✨</T></Abs>}
    </Panel>
  )
}
const Revisar = ({ t, h }) => {
  const t0 = h.rev - 0.45, t1 = h.s[11] - 0.1
  const sw = pr(t, h.rev - 0.1, 0.45, outB)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={K.cre} borde={K.sal}>
      <Abs x={0} y={70} o={clamp(pr(t, h.s[10], 0.3) * 3)} style={{ width: PW - 12, textAlign: 'center' }}><T f={DIDOT} size={60} c={K.teal} w={400}>tu trabajo como dueño</T></Abs>
      <Abs x={90} y={250}>
        <div style={{ position: 'relative', width: 540, height: 240, borderRadius: 120, background: sw > 0.5 ? K.sal : '#c9c5b8', boxShadow: 'inset 0 6px 20px rgba(0,0,0,.2)' }}>
          <div style={{ position: 'absolute', top: 20, left: 20 + sw * 300, width: 200, height: 200, borderRadius: '50%', background: K.bla, boxShadow: '0 10px 24px rgba(0,0,0,.3)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, padding: '0 40px' }}><T size={52} c={sw > 0.5 ? '#b0ab9c' : K.teal}>HACER</T><T size={52} c={sw > 0.5 ? K.teal : '#b0ab9c'}>REVISAR</T></div>
      </Abs>
      <Pop t={t} t0={h.bie - 0.2} style={{ position: 'absolute', left: 44, top: 640 }}><T f={DIDOT} size={60} c={K.teal} w={400}>que todo esté bien</T></Pop>
      <Abs x={44} y={740} o={clamp(pr(t, h.hac - 0.05, 0.3) * 3)}><div style={{ position: 'relative', display: 'inline-block' }}><T f={DIDOT} size={70} c="#8a8570" w={400}>no hacerlo todo</T><div style={{ position: 'absolute', left: 0, right: 0, top: '56%', height: 8, background: K.roj, borderRadius: 4, transform: `scaleX(${pr(t, h.hac + 0.25, 0.35)})`, transformOrigin: 'left' }} /></div></Abs>
    </Panel>
  )
}
const Dia = ({ t, h }) => {
  const t0 = h.s[11] - 0.1, t1 = h.s[12] - 0.1
  const g = pr(t, h.res2 - 0.2, 1.0, out3), tu = pr(t, h.tuy - 0.1, 0.45, outB)
  const R = 230, C2 = 2 * Math.PI * R
  return (
    <Panel t={t} t0={t0} t1={t1} bg={K.cre} borde={K.sal}>
      <Abs x={0} y={60} style={{ width: PW - 12, textAlign: 'center' }}><T f={DIDOT} size={64} c={K.teal} w={400}>tu día</T></Abs>
      <Abs x={115} y={190} o={clamp(g * 3)}><svg width="500" height="500" viewBox="0 0 500 500"><g transform="rotate(-90 250 250)"><circle cx="250" cy="250" r={R} fill="none" stroke="#e5dfcf" strokeWidth="64" /><circle cx="250" cy="250" r={R} fill="none" stroke={K.sol} strokeWidth="64" strokeDasharray={`${C2 * 0.9 * g} ${C2}`} /><circle cx="250" cy="250" r={R} fill="none" stroke={K.teal} strokeWidth="64" strokeDasharray={`${C2 * 0.07 * g} ${C2}`} strokeDashoffset={-C2 * 0.9} /></g></svg></Abs>
      <Abs x={115} y={190} style={{ width: 500, height: 500, display: 'flex', alignItems: 'center', justifyContent: 'center' }} o={clamp(tu * 3)} s={0.5 + 0.5 * tu}><T f={DIDOT} size={130} c={K.teal} w={400}>tuyo</T></Abs>
      <Pop t={t} t0={h.res2} style={{ position: 'absolute', left: 44, top: 740 }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}><div style={{ width: 26, height: 26, borderRadius: '50%', background: K.teal }} /><T size={40} c={K.teal}>revisar, un rato</T></div></Pop>
      <Pop t={t} t0={h.tuy - 0.1} style={{ position: 'absolute', left: 44, top: 810 }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}><div style={{ width: 26, height: 26, borderRadius: '50%', background: K.sol }} /><T size={40} c={K.teal}>el resto del día</T></div></Pop>
    </Panel>
  )
}
const Agencia = ({ t, h }) => {
  const t0 = h.s[12] - 0.1, t1 = h.s[14] - 0.1
  const lg = pr(t, h.age - 0.1, 0.5, outB), tra = pr(t, h.tra - 0.1, 0.4, outB), tv = pr(t, h.tie - 0.1, 0.4, outB)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={K.teal} borde={K.sol}>
      <Abs x={0} y={50} o={clamp(lg * 3)} s={0.6 + 0.4 * lg} style={{ width: PW - 12, textAlign: 'center' }}><T size={128} c={K.bla} style={{ letterSpacing: 4 }}>NIOVA<span style={{ color: K.sol }}>.IA</span></T><T size={28} c={K.sol} w={500} style={{ letterSpacing: 2, whiteSpace: 'nowrap' }}>AGENCIA DE INTELIGENCIA ARTIFICIAL</T></Abs>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 330, height: 150, overflow: 'hidden', opacity: clamp(pr(t, h.pro - 0.2, 0.4) * 3) }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 14, height: 14, background: 'rgba(255,255,255,.3)' }} />
        {Array.from({ length: 6 }, (_, i) => { const x = ((i * 190 + (t - h.pro) * (t > h.sol - 0.3 ? 260 : 120)) % 1140) - 190; return <div key={i} style={{ position: 'absolute', left: x, top: 10, width: 150, height: 110, borderRadius: 22, background: K.cre, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}><Emo size={46}>{['📝', '🗂️', '📊'][i % 3]}</Emo><T size={36} c={K.sal}>✓</T></div> })}
      </div>
      <Pop t={t} t0={h.aut - 0.1} style={{ position: 'absolute', left: 44, top: 520 }}><T size={42} c={K.bla} style={{ whiteSpace: 'nowrap' }}>PROCESOS AUTOMATIZADOS</T></Pop>
      <Pop t={t} t0={h.sol - 0.1} style={{ position: 'absolute', left: 44, top: 595 }}><T size={44} c={K.sol} w={500}>que corren solos</T></Pop>
      {tra > 0.01 && <Abs x={44} y={700} o={clamp(tra * 3)} s={0.7 + 0.3 * tra}><div style={{ background: K.cre, borderRadius: 34, padding: '8px 34px', display: 'inline-flex', alignItems: 'center', gap: 14 }}><Emo size={56}>🧘</Emo><T f={DIDOT} size={54} c={K.teal} w={400}>tranquilo</T></div></Abs>}
      {tv > 0.01 && <Abs x={44} y={810} o={clamp(tv * 3)} s={0.7 + 0.3 * tv}><div style={{ background: K.sol, borderRadius: 34, padding: '8px 34px', display: 'inline-flex', alignItems: 'center', gap: 14 }}><Emo size={56}>⏳</Emo><T f={DIDOT} size={50} c={K.teal} w={400}>tiempo de verdad</T></div></Abs>}
    </Panel>
  )
}
const Cta = ({ t, h }) => {
  const t0 = h.s[14] - 0.1
  const env = t >= h.cn + 0.55, txt = tipea('control', t, h.com + 0.4, 10)
  const mi = pr(t, h.min - 0.1, 0.4, outB), gr = pr(t, h.gra - 0.05, 0.4, outB), di = pr(t, h.dg - 0.1, 0.4, outB)
  return (
    <Panel t={t} t0={t0} t1={9999} bg={K.teal} borde={K.sol} y={120} h={800}>
      <Pop t={t} t0={h.ndu - 0.1} style={{ position: 'absolute', left: 44, top: 36 }}><T f={DIDOT} size={52} c={K.sol} w={400}>¿no tienes tiempo para nada más?</T></Pop>
      <Abs x={36} y={150} o={clamp(pr(t, h.com - 0.15, 0.4, outB) * 3)} style={{ width: 650 }}>
        <div style={{ background: K.bla, borderRadius: 36, padding: '22px 30px' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 16, background: '#f2f2f2', borderRadius: 50, padding: '8px 22px', border: `3px solid ${K.sal}` }}>
            <T size={54} c="#111" style={{ flex: 1 }}>{env ? 'control' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: K.sal }}>|</span>}</T>
            <div style={{ width: 66, height: 66, borderRadius: '50%', background: env ? K.ver : K.sal, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.cn + 0.9 ? 1.2 : 1})` }}><T size={38}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={40} y={420} o={clamp(mi * 3)} s={0.8 + 0.2 * mi} origen="left center"><div style={{ background: K.sol, borderRadius: 32, padding: '10px 34px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={54}>📞</Emo><T size={50} c={K.teal}>CITA · 30 MIN</T></div></Abs>
      {gr > 0.01 && <Abs x={40} y={560} o={clamp(gr * 3)} s={0.6 + 0.4 * gr} r={-3} origen="left center"><div style={{ background: K.sal, border: `6px solid ${K.bla}`, borderRadius: 32, padding: '6px 40px' }}><T size={84} c={K.teal}>GRATIS</T></div></Abs>}
      {di > 0.01 && <Abs x={40} y={690} o={clamp(di * 3)} s={0.7 + 0.3 * di} origen="left center"><div style={{ background: K.cre, borderRadius: 32, padding: '10px 36px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={50}>🩺</Emo><T size={50} c={K.teal}>DIAGNÓSTICO</T></div></Abs>}
    </Panel>
  )
}

/* ───────────── subtítulos: cambian de carácter con el corte (sans de tensión → serif de calma) ───────────── */
const Subs = ({ t, fr, h }) => {
  const v = React.useContext(VCtx)
  const calmo = t >= h.reset
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
      if (cur.length >= 5 || largo >= 30 || (/[,:.?!]$/.test(p.w) && cur.length >= 3) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB)
  const col = calmo ? K.teal : K.tin
  return (
    <div style={{ position: 'absolute', left: v ? 20 : 30, width: v ? 1040 : 1090, top: v ? 1565 : 930, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 12}px)`, opacity: clamp(q * 3) }}>
      {calmo
        ? <T f={DIDOT} size={v ? 66 : 70} w={400} style={{ whiteSpace: 'nowrap', background: 'rgba(255,250,240,.92)', borderRadius: 34, padding: '4px 30px', boxShadow: '0 10px 26px rgba(15,76,92,.25)' }}>{z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, color: p.k ? '#2f8f5b' : K.teal, fontStyle: p.k ? 'italic' : 'normal', opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}</T>
        : <T size={v ? 60 : 64} style={{ whiteSpace: 'nowrap', textTransform: 'uppercase', background: 'rgba(12,14,20,.92)', borderRadius: 14, padding: '6px 26px', boxShadow: '0 10px 26px rgba(0,0,0,.4)' }}>{z.p.map((p, i) => { const on = t >= p.t0 - 0.03; return <span key={i} style={{ display: 'inline-block', marginRight: 16, color: p.k ? K.roj : K.bla, opacity: on ? 1 : 0.4, transform: `translateX(${on && t < p.t0 + 0.1 ? Math.sin(t * 90) * 3 : 0}px)` }}>{p.w}</span> })}</T>}
    </div>
  )
}

export const Libertad = ({ frases, grupos, capas = false, vertical = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos), h = E[0].h
  const lista = React.useMemo(() => burbujas(h), [h.inicio, h.reset])
  const choques = [h.des, h.nol, h.tuy, h.gra, h.age]
  const sh = choques.reduce((a, c) => (t >= c ? a + Math.exp(-(t - c) * 9) : a), 0)
  return (
    <VCtx.Provider value={vertical}>
      <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 8 * sh}px, ${Math.cos(t * 77) * 8 * sh}px)` }}>
          <Tormenta t={t} h={h} lista={lista} />
          <Campana t={t} h={h} lista={lista} />
          <Gancho t={t} h={h} />
          <Jaula t={t} h={h} />
          <Misma t={t} h={h} />
          <Datos t={t} h={h} />
          <Ayer t={t} h={h} />
          <Domingo t={t} h={h} />
          <Candado t={t} h={h} />
          <Amanecer t={t} h={h} />
          <Pantalla t={t} h={h} />
          <Revisar t={t} h={h} />
          <Dia t={t} h={h} />
          <Agencia t={t} h={h} />
          <Cta t={t} h={h} />
        </div>
        <Subs t={t} fr={frases} h={h} />
      </AbsoluteFill>
    </VCtx.Provider>
  )
}
