// Diseño «pauta18» (NIOVA · Clínicas 3 «La silla vacía» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos sobre TU video: la pared blanca se vuelve un MONITOR DE SIGNOS VITALES (fósforo verde sobre negro, bisel de equipo médico) con una silla dental dibujada en líneas.
// Retención: el latido corre normal, se hace LÍNEA PLANA en «no llegó» y así sigue mientras cuentas lo que cuesta la silla vacía; el pulso solo vuelve cuando el sistema ofrece el espacio a otro paciente.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta18.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const C = { neg: '#020b06', fos: '#3dff8b', fos2: '#1c8a4d', roj: '#ff3b3b', amb: '#ffb020', cia: '#4de1ff', bla: '#eafff2', gri: '#5f8a70' }
const OR = "'Orbitron', 'Arial Black', sans-serif"
const SM = "'Space Mono', 'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta18'))
  React.useEffect(() => {
    const caras = [new FontFace('Orbitron', `url(${staticFile('Orbitron.ttf')})`, { weight: '400 900' }), new FontFace('Space Mono', `url(${staticFile('SpaceMono.ttf')})`)]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = OR, size = 40, c = C.fos, w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, textShadow: `0 0 12px ${c}99`, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.35) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.08) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.4, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)

/* ───── latido ───── */
const g = (x, m, s, a) => a * Math.exp(-((x - m) ** 2) / (2 * s * s))
const latido = (u) => g(u, 0.16, 0.025, 0.12) + g(u, 0.3, 0.008, -0.12) + g(u, 0.33, 0.01, 1.0) + g(u, 0.36, 0.01, -0.25) + g(u, 0.55, 0.04, 0.22)
const vivo = (tt, W) => tt < W[0].lle - 0.02 || tt >= W[5].age
const Ecg = ({ t, W }) => {
  const N = 250, ancho = 1000, vel = 240, pts = []
  for (let i = 0; i < N; i++) {
    const x = (i / (N - 1)) * ancho, tt = t - (ancho - x) / vel
    const per = tt >= W[5].age ? 0.62 : 0.85
    const v = vivo(tt, W) && tt > 0 ? latido((((tt - (tt >= W[5].age ? W[5].age : 0)) % per) + per) % per / per) : (tt > 0 ? Math.sin(tt * 60) * 0.012 : 0)
    pts.push(`${x.toFixed(1)},${(70 - v * 52).toFixed(1)}`)
  }
  const plano = !vivo(t, W)
  const col = plano ? C.roj : C.fos
  return (
    <svg width="1000" height="130" viewBox="0 0 1000 130" style={{ position: 'absolute', left: 0, top: 376 }}>
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 100} y1="0" x2={i * 100} y2="130" stroke="#0b3a20" strokeWidth="1" />)}
      {Array.from({ length: 4 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40 + 10} x2="1000" y2={i * 40 + 10} stroke="#0b3a20" strokeWidth="1" />)}
      <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth="5" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 8px ${col})` }} />
      <circle cx="998" cy={Number(pts.at(-1).split(',')[1])} r="7" fill={col} />
    </svg>
  )
}

/* ───── silla dental en líneas ───── */
const Silla = ({ t, x = 0, y = 0, s = 1, c = C.fos, luz = true }) => (
  <svg width="360" height="330" viewBox="0 0 360 330" style={{ position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '0 0', filter: `drop-shadow(0 0 7px ${c})` }}>
    <g fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M70 200 L130 70 Q140 50 165 60 L190 78 Q205 90 195 110 L160 200 Z" />
      <path d="M130 70 Q118 40 142 30 L172 38 Q186 46 178 62" />
      <path d="M70 200 L250 200 Q275 202 275 224 L275 236 L70 236 Z" />
      <path d="M250 214 L330 250 L330 276 L262 244" />
      <path d="M170 236 L170 300 M120 300 L230 300 M140 300 Q170 280 200 300" />
      <path d="M60 140 L60 104 Q60 84 82 84 L112 84" strokeDasharray="4 8" />
      {luz && <path d="M258 60 Q300 20 320 52 M290 36 L270 8 M300 40 L340 20" />}
    </g>
    {luz && <path d="M300 60 L340 150 L260 150 Z" fill="rgba(61,255,139,.10)" stroke="none" />}
  </svg>
)

/* ───── marco del monitor ───── */
const PX = 40, PY = 262, PW = 1000, PH = 506
const Monitor = ({ t, W, children }) => {
  const plano = !vivo(t, W)
  const c = plano ? C.roj : C.fos
  const m = Math.floor(t * 1.2)
  const reloj = t < 1.3 ? (t < 0.65 ? '9:58' : '9:59') : '10:00'
  return (
    <div style={{ position: 'absolute', left: PX - 14, top: PY - 14, width: PW + 28, height: PH + 28, borderRadius: 34, background: 'linear-gradient(#2b2f2d, #121513)', boxShadow: '0 18px 40px rgba(0,0,0,.45), inset 0 0 0 3px #3a3f3c', zIndex: 4 }}>
      <div style={{ position: 'absolute', left: 14, top: 14, width: PW, height: PH, borderRadius: 22, overflow: 'hidden', background: `radial-gradient(ellipse at 50% 40%, #06180e, ${C.neg} 75%)`, boxShadow: `inset 0 0 60px ${c}33` }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,0,0,.28) 50%, transparent 50%)', backgroundSize: '100% 4px', zIndex: 20 }} />
        <div style={{ position: 'absolute', left: 22, top: 12, display: 'flex', alignItems: 'center', gap: 10 }}><div style={{ width: 14, height: 14, borderRadius: 7, background: c, opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 4)), boxShadow: `0 0 10px ${c}` }} /><Tx f={SM} size={20} c={C.gri} w={400} style={{ textShadow: 'none' }}>AGENDA · CLÍNICA DENTAL</Tx></div>
        <Tx size={38} c={c} style={{ position: 'absolute', right: 24, top: 6 }}>{reloj} <span style={{ fontSize: 20 }}>a. m.</span></Tx>
        {children}
        <Ecg t={t} W={W} />
        <Tx f={SM} size={20} c={c} w={400} style={{ position: 'absolute', left: 22, top: 380, textShadow: 'none', opacity: plano ? 0.5 + 0.5 * Math.abs(Math.sin(t * 8)) : 0.8 }}>{plano ? 'SIN PULSO · SILLA VACÍA' : 'PULSO ESTABLE'}</Tx>
      </div>
    </div>
  )
}
const Fase = ({ t, a, b, children }) => {
  if (t < a - 0.02 || t > b + 0.02) return null
  const i = clamp((t - a) / 0.18), o = clamp((b - t) / 0.16), gl = Math.max(1 - i, 1 - o)
  return <div style={{ position: 'absolute', left: 0, top: 0, width: 1000, height: 376, opacity: Math.min(i, o) > 0.3 ? 1 : 0.4, transform: `translateX(${Math.sin(t * 130) * 20 * gl}px)` }}>{children}</div>
}

/* ───── escenas (zona 1000×376) ───── */
const F0 = ({ t, W }) => {
  const llego = t >= W[0].lle
  return (
    <>
      <Silla t={t} x={20} y={50} s={0.95} />
      <Tx f={SM} size={30} c={C.gri} w={400} style={{ position: 'absolute', left: 400, top: 76, textShadow: 'none' }}>PACIENTE · 10:00</Tx>
      <Tx size={llego ? 92 : 80} c={llego ? C.roj : C.amb} style={{ position: 'absolute', left: 400, top: 130, opacity: llego ? (Math.floor(t * 6) % 2 ? 1 : 0.55) : 0.8 + 0.2 * Math.sin(t * 8), transform: llego ? `scale(${1 + 0.1 * Math.exp(-(t - W[0].lle) * 8)})` : 'none', transformOrigin: 'left' }}>{llego ? '✗ NO LLEGÓ' : 'ESPERANDO'}</Tx>
      <Tx f={SM} size={26} c={C.gri} w={400} style={{ position: 'absolute', left: 400, top: 262, textShadow: 'none' }}>{llego ? 'sin aviso · cita perdida' : 'ya debería estar aquí…'}</Tx>
    </>
  )
}
const F1 = ({ t, W, a }) => (
  <>
    <Silla t={t} x={20} y={40} s={1} c={t >= W[1].cos ? C.roj : C.fos} />
    {t >= W[1].cos && Array.from({ length: 9 }, (_, i) => { const d = ((t - W[1].cos) * 0.9 + i / 9) % 1; return <Emo key={i} size={44} style={{ position: 'absolute', left: 90 + rnd(i) * 230, top: 120 + d * 240, opacity: 1 - d }}>💰</Emo> })}
    <Pop t={t} t0={W[1].sil - 0.05} x={410} y={70} w={560} h={80}><Tx size={64} c={C.fos}>SILLA VACÍA</Tx></Pop>
    <Pop t={t} t0={W[1].pla - 0.1} x={410} y={160} w={560} h={80} rot={-1}><Tx size={52} c={C.roj}>= PLATA PERDIDA 💸</Tx></Pop>
    <Pop t={t} t0={W[1].avi - 0.1} x={410} y={262} w={560} h={70}><div style={{ border: `3px solid ${C.amb}`, borderRadius: 16, padding: '8px 16px', display: 'inline-block' }}><Tx size={36} c={C.amb}>📵 SIN AVISO</Tx></div></Pop>
  </>
)
const F2 = ({ t, W, a }) => {
  const eq = ['🧑‍⚕️', '👩‍⚕️', '🧑‍💼']
  return (
    <>
      <Pop t={t} t0={a + 0.05} x={26} y={56} w={450} h={270}>
        <div style={{ height: 270, border: `4px solid ${C.fos2}`, borderRadius: 20, background: 'repeating-linear-gradient(45deg, #04170c, #04170c 14px, #072a15 14px, #072a15 28px)', padding: 20, boxSizing: 'border-box', position: 'relative' }}>
          <Tx f={SM} size={26} c={C.gri} w={400} style={{ textShadow: 'none' }}>10:00 – 11:00</Tx>
          <Tx size={76} c={C.fos2} style={{ marginTop: 28 }}>VACÍO</Tx>
          {t >= W[2].ven && <Pop t={t} t0={W[2].ven} x={20} y={150} w={420} h={80} rot={-4} from={1.5}><div style={{ border: `6px solid ${C.roj}`, borderRadius: 14, textAlign: 'center', background: 'rgba(255,59,59,.12)' }}><Tx size={34} c={C.roj}>NO SE PUEDE VENDER</Tx></div></Pop>}
        </div>
      </Pop>
      <div style={{ position: 'absolute', left: 520, top: 70, display: 'flex', gap: 24 }}>
        {eq.map((e, i) => <Pop key={i} t={t} t0={W[2].equ + i * 0.1} x={0} y={0} w={140} h={150} style={{ position: 'relative' }}><div style={{ textAlign: 'center' }}><Emo size={96}>{e}</Emo>{t >= W[2].cob + i * 0.12 && <Tx f={SM} size={26} c={C.amb} style={{ textShadow: 'none', marginTop: 6 }}>COBRA ✓</Tx>}</div></Pop>)}
      </div>
      {t >= W[2].cob && Array.from({ length: 8 }, (_, i) => { const d = ((t - W[2].cob) * 1.1 + i / 8) % 1; return <Emo key={i} size={40} style={{ position: 'absolute', left: 500 + (i % 3) * 160 + rnd(i) * 40, top: 250 - d * 130, opacity: 1 - d }}>💰</Emo> })}
      <Pop t={t} t0={W[2].equ} x={520} y={262} w={460} h={60}><Tx size={36} c={C.amb}>💰 IGUAL COBRAN</Tx></Pop>
    </>
  )
}
const F3 = ({ t, W, a }) => {
  const rojas = [2, 3, 6, 9, 11, 12, 15, 17, 19, 22, 24, 26, 27, 29]
  const n = Math.min(rojas.length, Math.max(0, Math.floor((t - W[3].mul - 0.1) / 0.16) + 1))
  return (
    <>
      <div style={{ position: 'absolute', left: 30, top: 54, width: 520, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
        {Array.from({ length: 35 }, (_, i) => {
          const r = rojas.indexOf(i), roja = r >= 0 && r < n
          return <div key={i} style={{ height: 50, borderRadius: 10, border: `2px solid ${roja ? C.roj : '#0f4a28'}`, background: roja ? 'rgba(255,59,59,.22)' : '#04170c', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: roja ? `scale(${1 + 0.15 * Math.exp(-(t - (W[3].mul + 0.1 + r * 0.16)) * 9)})` : 'none' }}>{roja ? <Tx size={30} c={C.roj}>✗</Tx> : <Tx f={SM} size={16} c="#17623a" w={400} style={{ textShadow: 'none' }}>{(i % 31) + 1}</Tx>}</div>
        })}
      </div>
      <Pop t={t} t0={W[3].mul - 0.1} x={580} y={60} w={400} h={90}><Tx size={72} c={C.amb}>× TODAS</Tx></Pop>
      <Pop t={t} t0={W[3].cit} x={580} y={160} w={410} h={50}><Tx size={30} c={C.fos}>LAS CITAS DEL MES</Tx></Pop>
      <Pop t={t} t0={W[3].pie - 0.05} x={580} y={238} w={400} h={70} rot={-3}><div style={{ border: `4px solid ${C.roj}`, borderRadius: 14, textAlign: 'center' }}><Tx size={38} c={C.roj}>SE PIERDEN</Tx></div></Pop>
    </>
  )
}
const F4 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={W[4].age - 0.05} x={26} y={60} w={420} h={80}><div style={{ background: C.cia, borderRadius: 16, padding: '8px 18px', boxShadow: `0 0 24px ${C.cia}` }}><Tx size={32} c={C.neg} style={{ textShadow: 'none' }}>🤖 AGENCIA DE IA</Tx></div></Pop>
    <Pop t={t} t0={W[4].ins} x={26} y={160} w={420} h={110}><Tx size={46} c={C.cia}>SISTEMA ON ⚡</Tx><Tx f={SM} size={24} c={C.gri} w={400} style={{ marginTop: 8, textShadow: 'none' }}>confirmaciones automáticas</Tx></Pop>
    <Pop t={t} t0={W[4].con - 0.1} x={480} y={48} w={500} h={300}>
      <div style={{ height: 300, background: '#0b1c14', border: `4px solid ${C.fos2}`, borderRadius: 24, padding: 18, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Emo size={34}>💬</Emo><Tx f={SM} size={22} c={C.fos} w={400} style={{ textShadow: 'none' }}>WhatsApp · Clínica</Tx></div>
        <div style={{ marginTop: 14, background: '#123a25', borderRadius: '18px 18px 18px 4px', padding: '12px 16px' }}><Tx size={26} c={C.bla} w={500} style={{ textShadow: 'none', lineHeight: 1.2, fontFamily: SM }}>Hola Laura 👋 ¿confirmas tu cita de mañana, 10:00 a. m.?</Tx></div>
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <div style={{ flex: 1, background: C.fos, borderRadius: 14, textAlign: 'center', padding: '10px 0', transform: `scale(${t >= W[4].aut ? 1 + 0.08 * Math.exp(-(t - W[4].aut) * 8) : 1})` }}><Tx size={26} c={C.neg} style={{ textShadow: 'none' }}>✓ SÍ, CONFIRMO</Tx></div>
          <div style={{ flex: 1, background: '#3a1a1a', border: `2px solid ${C.roj}`, borderRadius: 14, textAlign: 'center', padding: '10px 0' }}><Tx size={26} c={C.roj} style={{ textShadow: 'none' }}>CANCELAR</Tx></div>
        </div>
        {t >= W[4].aut && <Tx f={SM} size={24} c={C.amb} w={400} style={{ marginTop: 18, textShadow: 'none' }}>⚡ enviado automáticamente</Tx>}
      </div>
    </Pop>
  </>
)
const F5 = ({ t, W, a }) => {
  const cancelo = t >= W[5].can, libre = t >= W[5].esp, ok = t >= W[5].age
  const lista = ['María', 'Juan', 'Sofía']
  return (
    <>
      <div style={{ position: 'absolute', left: 26, top: 56, width: 440, height: 130, borderRadius: 18, border: `4px solid ${ok ? C.fos : libre ? C.amb : cancelo ? C.roj : C.fos2}`, background: ok ? 'rgba(61,255,139,.14)' : '#04170c', padding: '12px 18px', boxSizing: 'border-box', boxShadow: ok ? `0 0 28px ${C.fos}` : 'none' }}>
        <Tx f={SM} size={22} c={C.gri} w={400} style={{ textShadow: 'none' }}>10:00 a. m.</Tx>
        <Tx size={ok ? 44 : 40} c={ok ? C.fos : libre ? C.amb : cancelo ? C.roj : C.fos} style={{ marginTop: 6 }}>{ok ? 'SOFÍA ✓ AGENDADA' : libre ? 'ESPACIO LIBRE' : cancelo ? 'LAURA CANCELA' : 'LAURA · CONFIRMADA'}</Tx>
      </div>
      <Tx f={SM} size={22} c={C.gri} w={400} style={{ position: 'absolute', left: 26, top: 206, textShadow: 'none' }}>LISTA DE ESPERA</Tx>
      {lista.map((n, i) => {
        const t0 = W[5].ofr + i * 0.15, resp = i === 2 && t >= W[5].otr + 0.2
        return (
          <Pop key={n} t={t} t0={t0} x={26 + i * 148} y={238} w={140} h={110} from={0.6}>
            <div style={{ height: 110, border: `3px solid ${resp ? C.fos : C.fos2}`, borderRadius: 16, background: resp ? 'rgba(61,255,139,.18)' : '#04170c', textAlign: 'center', paddingTop: 10, boxSizing: 'border-box' }}>
              <Emo size={38}>{resp ? '✅' : '🔔'}</Emo><Tx size={24} c={C.bla} style={{ textShadow: 'none', marginTop: 4 }}>{n}</Tx>{resp && <Tx f={SM} size={16} c={C.fos} w={400} style={{ textShadow: 'none' }}>¡lo tomo!</Tx>}
            </div>
          </Pop>
        )
      })}
      <Pop t={t} t0={W[5].inm - 0.1} x={500} y={64} w={480} h={120}><Tx size={46} c={C.cia}>OFRECIDO AL INSTANTE ⚡</Tx></Pop>
      {ok && <Pop t={t} t0={W[5].age} x={500} y={200} w={480} h={140} rot={-2} from={0.3}><div style={{ border: `6px solid ${C.fos}`, borderRadius: 20, textAlign: 'center', padding: '16px 0', boxShadow: `0 0 36px ${C.fos}`, background: 'rgba(61,255,139,.1)' }}><Tx size={60} c={C.fos}>♥ PULSO ✓</Tx></div></Pop>}
    </>
  )
}
const F6 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.05} x={26} y={60} w={460} h={90}><div style={{ position: 'relative', display: 'inline-block' }}><Tx size={52} c={C.gri}>PERDER PLATA</Tx><div style={{ position: 'absolute', left: -6, top: 24, height: 7, width: `${clamp((t - W[6].gan + 0.2) / 0.2) * 106}%`, background: C.roj }} /></div></Pop>
    <Pop t={t} t0={W[6].gan - 0.1} x={26} y={150} w={620} h={110}><Tx size={62} c={C.fos}>GANANDO 💰</Tx></Pop>
    <Pop t={t} t0={W[6].cli - 0.1} x={560} y={60} w={420} h={210} rot={3} from={0.3}><div style={{ border: `6px solid ${C.fos}`, borderRadius: 24, textAlign: 'center', padding: '12px 0', boxShadow: `0 0 30px ${C.fos}` }}><Tx size={100} c={C.fos}>+1</Tx><Tx size={34} c={C.bla} style={{ textShadow: 'none' }}>CLIENTE 🦷</Tx></div></Pop>
    <Pop t={t} t0={W[6].aut - 0.1} x={26} y={280} w={560} h={60}><div style={{ background: C.amb, borderRadius: 30, display: 'inline-block', padding: '6px 28px' }}><Tx size={32} c={C.neg} style={{ textShadow: 'none' }}>⚡ EN AUTOMÁTICO</Tx></div></Pop>
    {t >= W[6].gan && Array.from({ length: 10 }, (_, i) => { const d = ((t - W[6].gan) * 0.9 + i / 10) % 1; return <Emo key={i} size={38} style={{ position: 'absolute', left: 60 + rnd(i) * 880, top: 330 - d * 300, opacity: 1 - d }}>💰</Emo> })}
  </>
)
const F7 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={W[7].bot - 0.1} x={40} y={70} w={920} h={140}><div style={{ height: 140, background: C.fos, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${C.fos}`, transform: `scale(${1 + 0.04 * Math.sin(t * 8)})` }}><Tx size={54} c={C.neg} style={{ textShadow: 'none' }}>▶ AGENDAR CITA GRATUITA</Tx></div></Pop>
    <Pop t={t} t0={W[7].cit} x={40} y={236} w={440} h={80} rot={-2}><div style={{ border: `4px solid ${C.cia}`, borderRadius: 40, textAlign: 'center', padding: '12px 0' }}><Tx size={34} c={C.cia}>TOCA EL BOTÓN</Tx></div></Pop>
    <Pop t={t} t0={W[7].gra - 0.05} x={520} y={226} w={440} h={100} rot={2} from={0.3}><div style={{ background: C.amb, borderRadius: 24, textAlign: 'center', padding: '12px 0', transform: `scale(${1 + 0.1 * Math.exp(-(t - W[7].gra) * 7)})` }}><Tx size={56} c={C.neg} style={{ textShadow: 'none' }}>GRATIS</Tx></div></Pop>
  </>
)
const Flecha = ({ t, a }) => (t < a ? null : <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500 + Math.abs(Math.sin(t * 6)) * 26, textAlign: 'center', opacity: pr(t, a, 0.3), zIndex: 30 }}><Emo size={120}>👇</Emo></div>)

/* ───── subtítulos ───── */
const Subs = ({ t, fr, W }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 16 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.12))
  const limpio = (w) => w.replace(/[¿¡«»]/g, '').replace(/[,.?!:»]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(78, Math.floor((1000 - z.p.length * 50) / (chars * 0.7)))
  const col = vivo(t, W) ? C.fos : C.roj
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: OR, fontWeight: 800, fontSize: fs, lineHeight: 1, color: act ? C.neg : '#fff', background: act ? col : 'transparent', borderRadius: 12, padding: '8px 16px 10px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.8)', boxShadow: act ? `0 0 18px ${col}` : 'none', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta18 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => (i === 0 ? 0 : S[i] - 0.04)
  const fin = (i) => (i < 7 ? S[i + 1] - 0.04 : En[7] + 0.5)
  const choques = [W[0].lle, W[1].cos, W[2].ven, W[3].pie, W[4].age, W[5].age, W[6].gan, W[7].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const entra = pp(t, 0, 0.35)
  const Es = [F0, F1, F2, F3, F4, F5, F6, F7]
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <div style={{ opacity: clamp(entra * 3), transform: `scale(${0.92 + 0.08 * entra})`, transformOrigin: '50% 40%' }}>
            <Monitor t={t} W={W}>
              {Es.map((F, i) => <Fase key={i} t={t} a={ini(i)} b={fin(i)}><F t={t} W={W} a={ini(i)} /></Fase>)}
            </Monitor>
          </div>
          <Flecha t={t} a={W[7].bot - 0.1} />
          <Subs t={t} fr={frases} W={W} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
