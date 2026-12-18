// Diseño «dependencia» (NIOVA · «si yo falto, mi negocio se cae»): capas gráficas que se pegan sobre tu video original (ver componer-hdr.mjs).
// Idea: una SEMANA arriba que cuenta la historia en dos versiones. En la primera todo pasa por ti (los días se ponen rojos, el cable
// te une a cada tarea); en la segunda NIOVA responde, agenda, cobra y da seguimiento (los días se ponen verdes) y el lunes solo miras.
// Tipos: hook, pasa, nadie, noche, cita, cobro, frio, lunes, niova, cta. Todo se dibuja en el espacio de arriba, nunca sobre tu cara.
import React from 'react'
import { AbsoluteFill } from 'remotion'
import { useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-dependencia.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, C, GRAD, Subs, tipea, rnd, useFuentes } from './Tomas.jsx'

const FPS = 30
const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
const ROJO = C.roj, VERDE = C.ver
const tarjeta = { background: C.navy, border: `4px solid ${C.ind}`, borderRadius: 34, boxShadow: '0 22px 50px rgba(11,16,48,.5)' }

/* ───────────── la semana (persistente) ───────────── */
const Semana = ({ t, h }) => {
  const aparece = pr(t, 0.1, 0.4, outB)
  const nueva = t >= h.s[5] - 0.05
  const vuelo = clamp((t - h.sem) / 1.0)
  return (
    <Abs x={0} y={120} o={clamp(aparece * 3)} s={0.9 + 0.1 * aparece} style={{ width: 1080 }}>
      {DIAS.map((d, i) => {
        const x = 50 + i * 136
        let bg = C.navy, col = C.bla, marca = ''
        if (!nueva) {
          if (t >= h.sem + i * 0.12) { bg = '#3a4163'; marca = '' }
          const tr = h.cot + i * ((h.neg2 - h.cot) / 7)
          if (t >= tr) { bg = ROJO; marca = '!' }
        } else {
          const tg = h.cnu + i * 0.55
          if (t >= tg) { bg = VERDE; marca = '✓' }
        }
        const pop = nueva ? pr(t, h.cnu + i * 0.55, 0.3, outB) : pr(t, h.cot + i * ((h.neg2 - h.cot) / 7), 0.3, outB)
        const lunes = nueva && t >= h.lun && i === 0
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 0, width: 124, height: 92, borderRadius: 26, background: bg, border: `4px solid ${lunes ? C.amb : C.bla}`, boxShadow: lunes ? `0 0 40px ${C.amb}` : '0 12px 26px rgba(11,16,48,.4)', transform: `scale(${(1 + (marca ? 0.12 * (1 - pop) : 0)) * (lunes ? 1.12 : 1)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <T size={44} c={col}>{d}</T>{marca && <T size={40} c={C.bla}>{marca}</T>}
          </div>
        )
      })}
      {!nueva && vuelo > 0 && vuelo < 1 && <Abs x={50 + vuelo * 900} y={-70 + Math.sin(vuelo * Math.PI) * -20} r={-8}><Emo size={80}>✈️</Emo></Abs>}
    </Abs>
  )
}

/* ───────────── gancho textual ───────────── */
const Palabra = ({ t, t0, children, c = C.bla, size = 100, style }) => {
  const q = pr(t, t0, 0.35, outB)
  if (t < t0 - 0.02) return <span style={{ display: 'inline-block', opacity: 0 }}>{children}</span>
  return <span style={{ display: 'inline-block', color: c, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 50}px) scale(${0.8 + 0.2 * q})`, marginRight: size * 0.22, ...style }}>{children}</span>
}
const Hook = ({ t, h }) => {
  const sal = pr(t, h.s[1] - 0.12, 0.3, io3)
  if (sal >= 1) return null
  const dos = h.dos, ll = pr(t, h.ll - 0.1, 0.4, outB), tel = Math.sin(t * 40) * 6 * (t > dos ? 1 : 0.4)
  const n = Math.min(3, Math.max(0, Math.floor((t - dos) / 0.28) + 1)) * (t >= dos ? 1 : 0)
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 120}px)` }}>
      <Abs x={0} y={245} style={{ width: 1080, textAlign: 'center', lineHeight: 1 }}>
        <T f={SANS_} size={112} c={C.navy} style={{ letterSpacing: 1, textShadow: '0 4px 0 rgba(255,255,255,.9), 0 10px 30px rgba(255,255,255,.7)' }}>
          <Palabra t={t} t0={-0.4} size={112} c={C.navy}>SI</Palabra><Palabra t={t} t0={-0.3} size={112} c={C.navy}>TE</Palabra><Palabra t={t} t0={-0.2} size={112} c={C.navy}>VAS</Palabra>
        </T>
        <div style={{ display: 'inline-block', marginTop: 8, opacity: clamp(pr(t, h.sem - 0.32, 0.2) * 4), background: GRAD, borderRadius: 36, padding: '6px 40px 10px', border: `6px solid ${C.bla}`, boxShadow: '0 18px 40px rgba(11,16,48,.45)' }}><T size={108}>
          <Palabra t={t} t0={h.sem - 0.3} size={108}>UNA</Palabra><Palabra t={t} t0={h.sem - 0.05} size={108}>SEMANA…</Palabra>
        </T></div>
      </Abs>
      <Abs x={50} y={545} o={clamp(pr(t, h.neg - 0.2, 0.4, outB) * 3)} s={0.85 + 0.15 * pr(t, h.neg - 0.2, 0.4, outB)} style={{ width: 980, textAlign: 'center' }}>
        <div style={{ ...tarjeta, padding: '18px 24px' }}><T size={54}>¿TU NEGOCIO SIGUE <span style={{ color: VERDE }}>FUNCIONANDO</span>?</T></div>
      </Abs>
      <Abs x={50} y={700} o={clamp(ll * 3)} s={0.8 + 0.2 * ll} r={-2} style={{ width: 980, textAlign: 'center' }}>
        <div style={{ background: ROJO, borderRadius: 40, padding: '14px 24px', border: `5px solid ${C.bla}`, boxShadow: '0 18px 40px rgba(11,16,48,.5)' }}><T size={52}>¿O TE LLAMAN A LAS <span style={{ background: C.bla, color: ROJO, padding: '0 14px', borderRadius: 14 }}>2 HORAS</span>?</T></div>
      </Abs>
      {t >= dos - 0.05 && <Abs x={770} y={785} o={clamp(pr(t, dos, 0.3, outB) * 3)} s={0.6 + 0.4 * pr(t, dos, 0.3, outB)} r={tel}>
        <div style={{ position: 'relative' }}><Emo size={96}>📱</Emo><div style={{ position: 'absolute', right: -16, top: -10, minWidth: 56, height: 56, borderRadius: 28, background: ROJO, border: `4px solid ${C.bla}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={34}>{n}</T></div></div>
      </Abs>}
    </div>
  )
}
const SANS_ = "'Poppins', 'Helvetica Neue', sans-serif"

/* ───────────── todo pasa por ti (el cable) ───────────── */
const Pasa = ({ t, h }) => {
  const t0 = h.s[1] - 0.05, t1 = h.s[5] - 0.25
  if (t < t0 || t > t1 + 0.4) return null
  const sal = pr(t, t1, 0.3, io3), entra = pr(t, h.tod - 0.15, 0.45, outB)
  const congel = t >= h.nc
  const nodos = [['📄', 'COTIZACIONES', h.cot, 40, 240, 'l'], ['💳', 'COBROS', h.cob, 570, 240, 'r'], ['💬', 'CLIENTES', h.res, 300, 735, 'b']]
  const cx = 540, cy = 560
  const cuenta = Math.max(0, Math.min(30, Math.floor((Math.min(t, h.nad) - h.cot) * 3)))
  const final = t >= h.tie + 0.4
  const fin2 = pr(t, h.ere - 0.1, 0.45, outB)
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 100}px)` }}>
      {!final && nodos.map(([e, n, t3, nx, ny, lado], i) => {
        const q = pr(t, t3 - 0.1, 0.4, outB), ex = nx + 220, ey = ny + 45
        const dx = cx - ex, dy = cy - ey
        return t >= t3 - 0.15 ? (
          <React.Fragment key={n}>
            <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible' }}>
              <line x1={ex} y1={ey} x2={cx} y2={cy} stroke={congel ? ROJO : C.amb} strokeWidth="8" strokeDasharray="4 16" strokeLinecap="round" opacity={clamp(q * 2) * 0.9} />
              {!congel && [0, 1, 2].map((k) => { const pp = (t * 0.7 + k / 3 + i * 0.2) % 1; return <circle key={k} cx={ex + dx * pp} cy={ey + dy * pp} r="13" fill={C.amb} opacity={clamp(q * 3)} /> })}
              {congel && [0, 1, 2].map((k) => <circle key={k} cx={ex + dx * (0.35 + k * 0.17)} cy={ey + dy * (0.35 + k * 0.17)} r="13" fill={ROJO} opacity={0.9} />)}
            </svg>
            <Abs x={nx + (congel ? Math.sin(t * 60 + i) * 4 * Math.exp(-(t - h.nc) * 2) : 0)} y={ny} o={clamp(q * 3)} s={0.7 + 0.3 * q}>
              <div style={{ ...tarjeta, width: 440, height: 90, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', borderColor: congel ? ROJO : C.ind }}>
                <Emo size={52}>{e}</Emo><T size={36}>{n}</T>{congel && <div style={{ marginLeft: 'auto', width: 48, height: 48, borderRadius: '50%', background: ROJO, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={32}>!</T></div>}
              </div>
            </Abs>
          </React.Fragment>
        ) : null
      })}
      <Abs x={cx - 95} y={cy - 95 + (final ? 80 : 0)} o={clamp(entra * 3)} s={(0.6 + 0.4 * entra) * (final ? 1.25 : 1)}>
        <div style={{ position: 'relative', width: 190, height: 190, borderRadius: '50%', background: GRAD, border: `7px solid ${C.bla}`, boxShadow: `0 0 ${congel ? 60 : 30}px ${congel ? ROJO : C.cia}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Emo size={70}>{congel ? '😶' : '😮‍💨'}</Emo><T size={46}>TÚ</T>
          {cuenta > 0 && !final && <div style={{ position: 'absolute', right: -18, top: -14, minWidth: 66, height: 66, borderRadius: 33, background: ROJO, border: `5px solid ${C.bla}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 10px' }}><T size={36}>{cuenta}</T></div>}
        </div>
      </Abs>
      {t >= h.nad - 0.05 && !final && <Abs x={150} y={345} o={clamp(pr(t, h.nad, 0.3, outB) * 3)} s={2.2 - 1.2 * pr(t, h.nad, 0.3, outB)} r={-6}><div style={{ border: `12px solid ${ROJO}`, borderRadius: 26, padding: '2px 36px', background: 'rgba(11,16,48,.92)' }}><T size={70} c={ROJO}>NADIE CONTESTA</T></div></Abs>}
      {t >= h.tie && <Abs x={60} y={250} o={clamp(pr(t, h.tie, 0.4, outB) * 3)} s={0.85 + 0.15 * pr(t, h.tie, 0.4, outB)} style={{ width: 960, textAlign: 'center' }}>
        <div style={{ ...tarjeta, padding: '14px 20px', position: 'relative' }}><T size={52}>NO TIENES UN NEGOCIO</T><div style={{ position: 'absolute', left: 30, right: 30, top: '50%', height: 8, background: ROJO, borderRadius: 4, transform: `scaleX(${pr(t, h.tie + 0.5, 0.4)})`, transformOrigin: 'left' }} /></div>
      </Abs>}
      {fin2 > 0.01 && <Abs x={0} y={365} o={clamp(fin2 * 3)} s={0.6 + 0.4 * fin2} style={{ width: 1080, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 20, background: ROJO, border: `6px solid ${C.bla}`, borderRadius: 40, padding: '10px 40px', boxShadow: '0 20px 44px rgba(11,16,48,.5)' }}><T size={80}>TÚ</T><T size={80}>=</T><T size={80}>NEGOCIO</T></div>
      </Abs>}
      {final && <Abs x={cx - 8} y={cy + 215} o={clamp(fin2 * 3)}><div style={{ width: 16, height: 150, borderRadius: 8, background: `repeating-linear-gradient(${ROJO} 0 18px, #ffb3ba 18px 32px)`, transform: `translateY(${Math.sin(t * 8) * 4}px)` }} /><Emo size={64} style={{ position: 'relative', left: -24, top: -6 }}>🔌</Emo></Abs>}
    </div>
  )
}

/* ───────────── otra semana: el chat de las 11 de la noche, la cita, el cobro y el seguimiento ───────────── */
const Burbuja = ({ t, t0, texto, mio = false, cps = 24, w = 560 }) => {
  const q = pr(t, t0, 0.3, outB)
  if (t < t0) return null
  const txt = tipea(texto, t, t0 + 0.05, cps)
  return <div style={{ alignSelf: mio ? 'flex-end' : 'flex-start', opacity: clamp(q * 3), transform: `scale(${0.85 + 0.15 * q})`, transformOrigin: mio ? 'right bottom' : 'left bottom', maxWidth: w, background: mio ? '#d9fdd3' : C.bla, borderRadius: 26, padding: '14px 24px', boxShadow: '0 8px 20px rgba(0,0,0,.25)' }}><T size={34} c="#111" w={500}>{txt}</T></div>
}
const Registro = ({ t, h }) => {
  const filas = [[h.cit + 0.2, '📅', 'Cita agendada'], [h.cbr + 0.3, '💸', 'Cobro enviado'], [h.seg + 0.3, '🔥', 'Seguimiento enviado']]
  const lunes = t >= h.lun - 0.15
  if (t < filas[0][0] || lunes) return null
  return (
    <Abs x={70} y={720} style={{ width: 940 }}>
      {filas.map(([t0, e, n], i) => { const q = pr(t, t0, 0.35, outB); return t >= t0 ? <Abs key={n} x={i * 0} y={i * 0} style={{ position: 'relative', marginBottom: 8, opacity: clamp(q * 3), transform: `translateX(${(1 - q) * -200}px)` }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, background: VERDE, borderRadius: 30, padding: '4px 26px', border: `4px solid ${C.bla}`, marginRight: 12 }}><Emo size={34}>{e}</Emo><T size={30}>{n}</T><T size={30}>✓</T></div></Abs> : null })}
    </Abs>
  )
}
const Noche = ({ t, h }) => {
  const t0 = h.s[5] - 0.05, t1 = h.s[7] - 0.2
  if (t < t0 || t > t1 + 0.4) return null
  const sal = pr(t, t1, 0.3, io3), lab = pr(t, t0 + 0.2, 0.4, outB), card = pr(t, h.cnu - 0.2, 0.45, outB)
  const cita = pr(t, h.cit, 0.35, outB)
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 100}px)` }}>
      <Abs x={0} y={250} o={clamp(lab * 3) * (1 - pr(t, h.cnu - 0.2, 0.3))} s={0.7 + 0.3 * lab} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', background: VERDE, borderRadius: 40, padding: '12px 40px', border: `5px solid ${C.bla}`, boxShadow: '0 18px 40px rgba(11,16,48,.45)' }}><T size={64}>OTRA SEMANA ✨</T></div></Abs>
      {card > 0.01 && <Abs x={130} y={255} o={clamp(card * 3)} s={0.85 + 0.15 * card}>
        <div style={{ width: 820, borderRadius: 36, overflow: 'hidden', background: '#e5ddd5', border: `5px solid ${C.bla}`, boxShadow: '0 24px 54px rgba(11,16,48,.5)' }}>
          <div style={{ background: '#075e54', padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 62, height: 62, borderRadius: '50%', background: C.bla, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={36}>🧑</Emo></div>
            <div><T size={32}>Cliente nuevo</T><T size={24} c="#cfe9e5" w={500}>🕚 11:00 p. m.</T></div>
          </div>
          <div style={{ padding: '22px 22px 26px', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 330 }}>
            <Burbuja t={t} t0={h.esc - 0.1} texto="Hola, ¿tienen cita para mañana?" w={640} />
            <Burbuja t={t} t0={h.rsp} texto="¡Claro! Te agendo mañana a las 9:00 a. m. ✅" mio w={660} cps={30} />
            {cita > 0.01 && <div style={{ alignSelf: 'center', opacity: clamp(cita * 3), transform: `scale(${0.6 + 0.4 * cita})`, background: C.navy, border: `4px solid ${VERDE}`, borderRadius: 30, padding: '8px 30px', marginTop: 6 }}><T size={38}>📅 CITA AGENDADA</T></div>}
          </div>
        </div>
      </Abs>}
    </div>
  )
}
const Cobro = ({ t, h }) => {
  const t0 = h.s[7] - 0.2, t1 = h.s[8] - 0.15
  if (t < t0 || t > t1 + 0.4) return null
  const q = pr(t, h.ven - 0.2, 0.45, outB), sal = pr(t, t1, 0.3, io3), pago = pr(t, h.cbr + 0.15, 0.4, outB), env = pr(t, h.cbr - 0.05, 0.4)
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 100}px)` }}>
      <Abs x={170} y={280} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 740, borderRadius: 34, background: C.bla, border: `5px solid ${pago > 0.5 ? VERDE : ROJO}`, boxShadow: '0 24px 54px rgba(11,16,48,.5)', padding: '26px 34px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><T size={40} c={C.navy}>🧾 FACTURA</T><div style={{ background: pago > 0.5 ? VERDE : ROJO, borderRadius: 24, padding: '6px 22px' }}><T size={32}>{pago > 0.5 ? 'PAGADA ✓' : 'VENCIDA ⚠️'}</T></div></div>
          <div style={{ marginTop: 18, height: 12, borderRadius: 6, background: '#dde1ee' }} /><div style={{ marginTop: 12, height: 12, width: '70%', borderRadius: 6, background: '#dde1ee' }} />
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 14, opacity: clamp(env * 2) }}><Emo size={46}>📨</Emo><T size={34} c={C.navy}>Cobro enviado al cliente</T></div>
        </div>
      </Abs>
      {pago > 0.01 && Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.cbr - 0.2 - i * 0.07) / 0.9); return d > 0 && d < 1 ? <Abs key={i} x={620 + Math.sin(i * 2) * 120} y={430 - 150 * out3(d)} o={1 - d}><Emo size={60}>💸</Emo></Abs> : null })}
    </div>
  )
}
const Frio = ({ t, h }) => {
  const t0 = h.s[8] - 0.15, t1 = h.s[9] - 0.2
  if (t < t0 || t > t1 + 0.4) return null
  const q = pr(t, h.s[8], 0.45, outB), sal = pr(t, t1, 0.3, io3), seg = pr(t, h.seg, 0.45, outB), cal = clamp((t - h.seg) / 0.8)
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 100}px)` }}>
      <Abs x={170} y={280} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 740, borderRadius: 34, background: cal > 0.5 ? '#fff4e6' : '#e8f4ff', border: `5px solid ${cal > 0.5 ? C.amb : C.cia}`, boxShadow: '0 24px 54px rgba(11,16,48,.5)', padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 30 }}>
          <Emo size={120}>{cal > 0.5 ? '🔥' : '🥶'}</Emo>
          <div><T size={44} c={C.navy}>{cal > 0.5 ? 'CLIENTE ACTIVO' : 'CLIENTE FRÍO'}</T>
            <div style={{ marginTop: 14, width: 420, height: 22, borderRadius: 11, background: '#dde1ee', overflow: 'hidden' }}><div style={{ width: `${(0.15 + 0.85 * io3(cal)) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.cia}, ${C.amb})` }} /></div>
            {seg > 0.01 && <div style={{ marginTop: 16, display: 'inline-block', background: VERDE, borderRadius: 24, padding: '6px 24px', opacity: clamp(seg * 3) }}><T size={30}>✓ SEGUIMIENTO ENVIADO</T></div>}</div>
        </div>
      </Abs>
    </div>
  )
}

/* ───────────── el lunes: solo miras ───────────── */
const Lunes = ({ t, h }) => {
  const t0 = h.s[9] - 0.05, t1 = h.s[10] - 0.05
  if (t < t0 || t > t1 + 0.4) return null
  const q = pr(t, t0 + 0.05, 0.45, outB), sal = pr(t, t1, 0.3, io3), cero = pr(t, h.pre, 0.4, outB), fin = pr(t, h.nad2, 0.4, outB)
  const filas = [[h.abr, '📅', 'Cita agendada'], [h.pan, '💸', 'Cobro enviado'], [h.mir, '🔥', 'Seguimiento enviado']]
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 100}px)` }}>
      <Abs x={70} y={250} o={clamp(q * 3)} s={0.88 + 0.12 * q}>
        <div style={{ ...tarjeta, width: 940, padding: '20px 30px 26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><T size={40}>☀️ LUNES · 8:00 A. M.</T><T size={26} c={C.cia} w={500}>ejemplo</T></div>
          {filas.map(([t3, e, n], i) => { const qq = pr(t, t3 - 0.1, 0.35, outB); return <div key={n} style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(37,211,102,.18)', border: `3px solid ${VERDE}`, borderRadius: 24, padding: '10px 24px', opacity: clamp(qq * 3), transform: `translateX(${(1 - qq) * 120}px)` }}><Emo size={40}>{e}</Emo><T size={36} style={{ flex: 1 }}>{n}</T><T size={36} c={VERDE}>✓</T></div> })}
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: clamp(cero * 3) }}>
            <T size={34} c={C.cia}>PREGUNTAS A TU EQUIPO</T>
            <div style={{ minWidth: 120, height: 96, borderRadius: 26, background: fin > 0.5 ? VERDE : C.ind, border: `5px solid ${C.bla}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.18 * Math.exp(-Math.max(0, t - h.nad2) * 6)})` }}><T size={66}>0</T></div>
          </div>
        </div>
      </Abs>
    </div>
  )
}

/* ───────────── NIOVA y cierre ───────────── */
const Niova = ({ t, h }) => {
  const t0 = h.s[10] - 0.05, t1 = h.neg3 - 0.12
  if (t < t0 || t > t1 + 0.4) return null
  const q = pr(t, h.del - 0.1, 0.5, outB), sal = pr(t, t1, 0.3, io3), lg = pr(t, h.nio - 0.1, 0.5, outB)
  const chips = [['💬', 'Responde'], ['📅', 'Agenda'], ['💸', 'Cobra'], ['🔁', 'Da seguimiento'], ['📊', 'Te informa']]
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 100}px)` }}>
      <Abs x={0} y={250} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', background: GRAD, borderRadius: 40, padding: '12px 44px', border: `5px solid ${C.bla}`, boxShadow: '0 18px 40px rgba(11,16,48,.45)' }}><T size={66}>DELEGAR DE VERDAD</T></div></Abs>
      <Abs x={0} y={400} o={clamp(lg * 3)} s={0.6 + 0.4 * lg} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', ...tarjeta, padding: '10px 60px' }}><T size={120} style={{ letterSpacing: 4 }}>NIOVA<span style={{ color: C.cia }}>.IA</span></T></div></Abs>
      <Abs x={40} y={610} style={{ width: 1000, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
        {chips.map(([e, n], i) => { const qq = pr(t, h.del + 0.3 + i * 0.28, 0.4, outB); return t >= h.del + 0.25 + i * 0.28 ? <div key={n} style={{ opacity: clamp(qq * 3), transform: `scale(${0.6 + 0.4 * qq})`, background: C.bla, borderRadius: 34, padding: '10px 28px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 12px 28px rgba(11,16,48,.4)' }}><Emo size={40}>{e}</Emo><T size={36} c={C.navy}>{n}</T></div> : null })}
      </Abs>
    </div>
  )
}
const Cta = ({ t, h }) => {
  const t0 = h.neg3 - 0.1
  if (t < t0) return null
  const ser = pr(t, h.neg3 - 0.05, 0.4, outB), aut = pr(t, h.aut - 0.15, 0.4, outB), com = pr(t, h.com - 0.15, 0.45, outB)
  const env = t >= h.ctl + 0.55, txt = tipea('control', t, h.com + 0.4, 10), min = pr(t, h.min - 0.1, 0.4, outB), gra = pr(t, h.gra - 0.05, 0.4, outB), dia = pr(t, h.dia - 0.1, 0.4, outB)
  const sal = pr(t, h.com - 0.2, 0.3, io3)
  return (
    <>
      <div style={{ opacity: 1 - sal }}>
        <Abs x={60} y={260} o={clamp(ser * 3)} s={0.8 + 0.2 * ser} origen="left center"><div style={{ background: GRAD, borderRadius: 36, padding: '12px 34px', border: `4px solid ${C.bla}` }}><T size={50}>🏢 NEGOCIOS DE SERVICIOS</T></div></Abs>
        <Abs x={60} y={400} o={clamp(aut * 3)} s={0.8 + 0.2 * aut} origen="left center"><div style={{ ...tarjeta, padding: '12px 34px' }}><T size={50}>⚙️ AUTOMATIZACIONES</T></div></Abs>
      </div>
      {com > 0.01 && <Abs x={70} y={250} o={clamp(com * 3)} s={0.85 + 0.15 * com}>
        <div style={{ width: 940, background: C.bla, borderRadius: 40, padding: '24px 32px', boxShadow: '0 24px 54px rgba(11,16,48,.45)' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '10px 26px', border: `3px solid ${C.ind}` }}>
            <T size={58} c="#111" style={{ flex: 1 }}>{env ? 'control' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.ind }}>|</span>}</T>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: env ? VERDE : C.ind, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.ctl + 0.9 ? 1.2 : 1})` }}><T size={40}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>}
      <Abs x={70} y={470} o={clamp(min * 3)} s={0.85 + 0.15 * min} origen="left center"><div style={{ background: GRAD, borderRadius: 34, padding: '12px 34px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 16px 36px rgba(11,16,48,.45)' }}><Emo size={50}>📞</Emo><T size={42}>LLAMADA · 30 MIN</T></div></Abs>
      {gra > 0.01 && <Abs x={70} y={590} o={clamp(gra * 3)} s={0.6 + 0.4 * gra} r={-3} origen="left center"><div style={{ background: C.amb, borderRadius: 34, padding: '6px 34px', border: `5px solid ${C.bla}`, boxShadow: '0 16px 36px rgba(11,16,48,.45)' }}><T size={60} c={C.navy}>GRATIS</T></div></Abs>}
      {dia > 0.01 && <Abs x={420} y={600} o={clamp(dia * 3)} s={0.7 + 0.3 * dia} origen="left center"><div style={{ ...tarjeta, padding: '12px 30px' }}><T size={44}>DIAGNÓSTICO</T></div></Abs>}
    </>
  )
}

export const Dependencia = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos), h = E[0].h
  const choques = [h.dos, h.nad, h.neg2, h.cit, h.cbr, h.nio]
  const sh = choques.reduce((a, c) => (t >= c ? a + Math.exp(-(t - c) * 9) : a), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 40, right: 40, top: 44, height: 8, borderRadius: 4, background: 'rgba(11,16,48,.2)', zIndex: 50, overflow: 'hidden' }}><div style={{ width: `${clamp(t / h.fin) * 100}%`, height: '100%', background: GRAD }} /></div>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 7 * sh}px, ${Math.cos(t * 77) * 7 * sh}px)` }}>
        <Semana t={t} h={h} />
        <Hook t={t} h={h} />
        <Pasa t={t} h={h} />
        <Noche t={t} h={h} />
        <Cobro t={t} h={h} />
        <Frio t={t} h={h} />
        <Registro t={t} h={h} />
        <Lunes t={t} h={h} />
        <Niova t={t} h={h} />
        <Cta t={t} h={h} />
      </div>
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
