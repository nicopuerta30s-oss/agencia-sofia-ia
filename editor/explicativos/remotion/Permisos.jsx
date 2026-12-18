// Diseño «permisos» (NIOVA · control de permisos): capas gráficas 16:9 que se pegan sobre TU video horizontal (ver componer-hdr.mjs).
// Estilo «papel»: crema, tinta, naranja y verde. Paneles que entran por la derecha sin tocar tu cara; cada cosa que dices se dibuja
// (cuenta atrás, cronómetro, plano del sistema con carrera 5:00 contra 1:00, tabla de ejemplo, informe con gráficas, medidor de control).
// Subtítulos en otro estilo: texto blanco con contorno de tinta y la palabra clave en amarillo.
import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-permisos.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, tipea, rnd, useFuentes } from './Tomas.jsx'

const FPS = 30
const P = { cre: '#f6f1e7', tin: '#14213d', nar: '#fb5607', ver: '#06d6a0', ama: '#ffbe0b', roj: '#ef233c', azu: '#3a86ff', azo: '#0b2a6f', bla: '#ffffff', gri: '#8d99ae' }
const PX = 1150, PW = 730, PY = 50, PH = 960
const sombra = '0 26px 60px rgba(20,33,61,.45)'
const VCtx = React.createContext(false) // versión vertical 9:16: los paneles se centran y se reducen, y el gancho va en dos bloques
const KV = 0.82

// Panel que entra por la derecha con rebote y sale hacia arriba/derecha; los hijos se dibujan en coordenadas del panel
const Panel = ({ t, t0, t1, bg = P.cre, borde = P.tin, children, y = PY, h = PH, x = PX, w = PW }) => {
  const v = React.useContext(VCtx)
  if (t < t0 - 0.05 || t > t1 + 0.5) return null
  const ent = pr(t, t0, 0.5, outB), sal = pr(t, t1, 0.35, io3)
  if (v) {
    return (
      <div style={{ position: 'absolute', left: (1080 - w * KV) / 2 + (1 - ent) * 900 + sal * 260, top: y === PY ? 135 : y + 20, width: w * KV, height: h * KV, opacity: clamp(ent * 3) * (1 - sal), transform: `rotate(${(1 - ent) * 4 + sal * 5}deg)` }}>
        <div style={{ width: w, height: h, borderRadius: 40, background: bg, border: `6px solid ${borde}`, boxShadow: sombra, overflow: 'hidden', transform: `scale(${KV})`, transformOrigin: '0 0', position: 'relative' }}>{children}</div>
      </div>
    )
  }
  return (
    <div style={{ position: 'absolute', left: x + (1 - ent) * 900 + sal * 260, top: y, width: w, height: h, borderRadius: 40, background: bg, border: `6px solid ${borde}`, boxShadow: sombra, opacity: clamp(ent * 3) * (1 - sal), transform: `rotate(${(1 - ent) * 4 + sal * 5}deg)`, overflow: 'hidden' }}>
      {children}
    </div>
  )
}
const Etq = ({ t, t0, children, bg = P.tin, c = P.bla, size = 38, style }) => {
  const q = pr(t, t0, 0.35, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ display: 'inline-block', opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})`, background: bg, borderRadius: 26, padding: '6px 24px', ...style }}><T size={size} c={c}>{children}</T></div>
}

/* ───────────── 1 · gancho: texto grande y cuenta atrás ───────────── */
const Gancho = ({ t, h }) => {
  const v = React.useContext(VCtx)
  const sal = pr(t, h.s[1] - 0.1, 0.3, io3)
  if (sal >= 1) return null
  const palabras = [['¿QUIÉN', -0.3, P.bla], ['SACA', -0.2, P.bla], ['MÁS', -0.1, P.bla], ['PERMISOS?', h.per - 0.15, P.ama]]
  const cd = clamp((t - h.diez) / 0.75), num = Math.max(0, 10 - Math.floor(cd * 11)), ring = pr(t, h.res - 0.25, 0.4, outB)
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 140}px)` }}>
      <div style={{ position: 'absolute', left: 40, top: v ? 140 : 30, width: v ? 1000 : 1040, height: 300, borderRadius: 36, background: P.nar, border: `6px solid ${P.tin}`, boxShadow: sombra, padding: '6px 36px', overflow: 'hidden' }}>
        <T size={98} style={{ lineHeight: 1.02, letterSpacing: 1 }}>
          {palabras.map(([w, t0, c], i) => { const q = pr(t, t0, 0.35, outB); return <span key={i} style={{ display: 'inline-block', color: c, marginRight: 20, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 60}px) rotate(${(1 - q) * -6}deg)` }}>{w}</span> })}
        </T>
        <T size={46} c={P.cre} w={500} style={{ marginTop: 4, opacity: clamp(pr(t, h.emp - 0.2, 0.3) * 3) }}>EN TU EMPRESA</T>
      </div>
      <Abs x={v ? 330 : 1330} y={v ? 470 : 60} o={clamp(ring * 3)} s={(0.6 + 0.4 * ring) * (v ? 0.95 : 1)}>
        <div style={{ width: 420, height: 420, borderRadius: '50%', background: P.cre, border: `8px solid ${P.tin}`, boxShadow: sombra, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="420" height="420" style={{ position: 'absolute', left: -8, top: -8 }}><circle cx="210" cy="210" r="186" fill="none" stroke="#e0dac9" strokeWidth="22" /><circle cx="210" cy="210" r="186" fill="none" stroke={cd >= 1 ? P.roj : P.nar} strokeWidth="22" strokeLinecap="round" strokeDasharray={`${1169 * (1 - cd)} 1169`} transform="rotate(-90 210 210)" /></svg>
          <div style={{ textAlign: 'center' }}><T size={190} c={P.tin} style={{ lineHeight: 1 }}>{ring > 0.3 ? (t < h.diez ? 10 : num) : ''}</T><T size={40} c={P.tin} w={500}>SEGUNDOS</T></div>
        </div>
      </Abs>
    </div>
  )
}

/* ───────────── 2 · cliente nuevo y el cronómetro de 5 minutos ───────────── */
const Cliente = ({ t, h }) => {
  const t0 = h.s[1] - 0.1, t1 = h.s[3] - 0.15
  const avance = clamp((t - (h.reg + 0.1)) / (h.hac - h.reg + 0.2)), seg = Math.round(avance * 300)
  const mm = Math.floor(seg / 60), ss = String(seg % 60).padStart(2, '0')
  const sello = pr(t, h.cli - 0.1, 0.4, outB), cinco = pr(t, h.cin - 0.05, 0.3, outB)
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={50} y={46} o={clamp(pr(t, h.cer - 0.1, 0.4, outB) * 3)} s={0.8 + 0.2 * pr(t, h.cer - 0.1, 0.4, outB)} origen="left center"><div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Emo size={80}>🤝</Emo><T size={54} c={P.tin}>CLIENTE NUEVO</T></div></Abs>
      <Abs x={580} y={34} o={clamp(sello * 3)} s={2.4 - 1.4 * sello} r={-8}><div style={{ width: 100, height: 100, borderRadius: '50%', background: P.ver, border: `7px solid ${P.tin}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={64}>✓</T></div></Abs>
      <Abs x={0} y={200} o={clamp(pr(t, h.reg - 0.3, 0.4, outB) * 3)} style={{ width: PW - 12, textAlign: 'center' }}>
        <T size={38} c={P.tin} w={500}>REGISTRAR A UNA PERSONA</T>
        <div style={{ position: 'relative', width: 400, height: 400, margin: '16px auto 0', borderRadius: '50%', background: P.bla, border: `10px solid ${P.tin}`, boxShadow: '0 18px 40px rgba(20,33,61,.3)' }}>
          {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 190, top: 8, width: 10, height: i % 3 ? 20 : 34, background: P.tin, borderRadius: 5, transformOrigin: '5px 182px', transform: `rotate(${i * 30}deg)` }} />)}
          <div style={{ position: 'absolute', left: 193, top: 60, width: 14, height: 140, background: P.nar, borderRadius: 7, transformOrigin: '7px 134px', transform: `rotate(${avance * 360}deg)` }} />
          <div style={{ position: 'absolute', left: 178, top: 178, width: 44, height: 44, borderRadius: '50%', background: P.tin }} />
        </div>
        <div style={{ marginTop: 26, display: 'inline-block', background: P.tin, borderRadius: 26, padding: '4px 40px' }}><T size={110} c={cinco > 0.5 ? P.roj : P.bla} style={{ fontVariantNumeric: 'tabular-nums' }}>{mm}:{ss}</T></div>
      </Abs>
      {cinco > 0.01 && <Abs x={400} y={330} o={clamp(cinco * 3)} s={2.2 - 1.2 * cinco} r={-10}><div style={{ border: `10px solid ${P.roj}`, borderRadius: 24, padding: '0 28px', background: P.cre }}><T size={86} c={P.roj}>5 MIN</T></div></Abs>}
      <Abs x={50} y={870} o={clamp(cinco * 3)}><T size={34} c={P.tin} w={500}>…por cada persona que registraba</T></Abs>
    </Panel>
  )
}

/* ───────────── 3 · la respuesta no salía en ningún lado ───────────── */
const SinRespuesta = ({ t, h }) => {
  const t0 = h.s[3] - 0.1, t1 = h.s[5] - 0.15
  const filas = [[h.aus, '¿QUIÉN SE AUSENTA MÁS?', '👤'], [h.mot, '¿POR QUÉ MOTIVO?', '📋'], [h.tie, '¿POR CUÁNTO TIEMPO?', '⏱️']]
  const nin = pr(t, h.nin - 0.05, 0.3, outB)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={P.tin} borde={P.nar}>
      <Abs x={50} y={40} o={clamp(pr(t, h.rsp - 0.2, 0.4, outB) * 3)}><T size={50} c={P.ama}>LO QUE NO SALÍA</T></Abs>
      <svg style={{ position: 'absolute', left: 50, top: 130, overflow: 'visible' }} width="620" height="170">
        <line x1="0" y1="150" x2="620" y2="150" stroke="#4a5b86" strokeWidth="5" />
        <line x1="0" y1="0" x2="0" y2="150" stroke="#4a5b86" strokeWidth="5" />
        <line x1="10" y1="120" x2={10 + 600 * pr(t, h.rsp, 0.8)} y2="120" stroke={P.roj} strokeWidth="8" strokeDasharray="14 12" strokeLinecap="round" />
      </svg>
      <Abs x={190} y={110} o={clamp(pr(t, h.rsp + 0.5, 0.3, outB) * 3)}><T size={38} c={P.roj}>SIN DATOS</T></Abs>
      {filas.map(([t3, txt, e], i) => {
        const q = pr(t, t3 - 0.1, 0.4, outB)
        return t >= t3 - 0.15 ? <Abs key={i} x={40 + (1 - q) * 500} y={340 + i * 190} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
          <div style={{ width: 640, height: 150, borderRadius: 30, background: P.cre, border: `5px solid ${P.nar}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px' }}>
            <Emo size={64}>{e}</Emo><T size={36} c={P.tin} style={{ flex: 1 }}>{txt}</T><T size={110} c={P.roj} style={{ transform: `translateY(${Math.sin(t * 5 + i) * 6}px) rotate(${Math.sin(t * 4 + i) * 6}deg)` }}>?</T>
          </div>
        </Abs> : null
      })}
      {nin > 0.01 && t < h.aus + 0.4 && <Abs x={70} y={330} o={clamp(nin * 3) * (1 - pr(t, h.aus - 0.1, 0.35))} s={2.2 - 1.2 * nin} r={-9}><div style={{ border: `12px solid ${P.roj}`, borderRadius: 26, padding: '0 28px', background: 'rgba(20,33,61,.94)' }}><T size={72} c={P.roj}>EN NINGÚN LADO</T></div></Abs>}
    </Panel>
  )
}

/* ───────────── 4 · el plan: así lo vamos a armar (diagrama + carrera 5:00 contra 1:00) ───────────── */
const Plan = ({ t, h }) => {
  const t0 = h.s[5] - 0.1, t1 = h.s[6] - 0.15
  const nodos = [[h.mon, '📝', 'FORMULARIO RÁPIDO'], [h.sis, '🗂️', 'REGISTRO AUTOMÁTICO'], [h.ing, '📊', 'INFORME PARA EL DUEÑO']]
  const carrera = (t - (h.una2 - 0.1)), nuevo = clamp(carrera / 1.0), viejo = clamp(carrera / 5.0 * 1.9)
  const seg = (v, tope) => { const s = Math.round(v * tope); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }
  const lleg = pr(t, h.una2 + 0.9, 0.3, outB)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={P.azo} borde={P.ama}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.08) 2px, transparent 2px)', backgroundSize: '48px 48px' }} />
      <Abs x={44} y={34} o={clamp(pr(t, h.vam - 0.1, 0.4, outB) * 3)}><T size={46} c={P.ama} style={{ letterSpacing: 3 }}>ASÍ LO VAMOS A ARMAR</T></Abs>
      {nodos.map(([t3, e, n], i) => {
        const q = pr(t, t3 - 0.1, 0.4, outB), y = 110 + i * 150
        return t >= t3 - 0.15 ? (
          <React.Fragment key={n}>
            {i > 0 && <Abs x={350} y={y - 52} o={clamp(q * 3)}><div style={{ width: 8, height: 46, background: P.ama, borderRadius: 4, position: 'relative' }}><div style={{ position: 'absolute', left: -12, bottom: -14, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `20px solid ${P.ama}` }} /></div></Abs>}
            <Abs x={50 + (1 - q) * 300} y={y} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
              <div style={{ width: 620, height: 100, borderRadius: 26, background: P.cre, border: `5px dashed ${P.tin}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px' }}><Emo size={54}>{e}</Emo><T size={34} c={P.tin}>{n}</T></div>
            </Abs>
          </React.Fragment>
        ) : null
      })}
      {t >= h.una2 - 0.3 && <Abs x={44} y={590} o={clamp(pr(t, h.una2 - 0.3, 0.4, outB) * 3)}>
        <T size={36} c={P.ama} style={{ letterSpacing: 2, marginBottom: 14 }}>REGISTRAR A UNA PERSONA</T>
        {[['ANTES', P.nar, viejo, 300, seg(viejo, 300)], ['CON EL SISTEMA', P.ver, nuevo, 60, seg(nuevo, 60)]].map(([n, c, v, tope, txt], i) => (
          <div key={n} style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: 640 }}><T size={32}>{n}</T><T size={36} c={c} style={{ fontVariantNumeric: 'tabular-nums' }}>{txt}</T></div>
            <div style={{ width: 640, height: 40, borderRadius: 20, background: 'rgba(255,255,255,.16)', overflow: 'hidden', marginTop: 6 }}><div style={{ width: `${(i === 0 ? v : v) * 100}%`, height: '100%', background: c, borderRadius: 20 }} /></div>
          </div>
        ))}
      </Abs>}
      {lleg > 0.01 && <Abs x={440} y={780} o={clamp(lleg * 3)} s={2 - lleg} r={-6}><div style={{ background: P.ver, border: `8px solid ${P.tin}`, borderRadius: 26, padding: '0 30px' }}><T size={80} c={P.tin}>1 MIN ✓</T></div></Abs>}
    </Panel>
  )
}

/* ───────────── 5 · queda registrado: qué, quién y por cuánto tiempo ───────────── */
const Registro = ({ t, h }) => {
  const t0 = h.s[6] - 0.1, t1 = h.s[7] - 0.15
  const cols = [['QUÉ', h.qe], ['QUIÉN', h.qn], ['TIEMPO', h.tp]]
  const filas = [['Cita médica', 'Laura M.', '2 h'], ['Calamidad', 'Carlos R.', '1 día'], ['Trámite', 'Ana P.', '3 h']]
  const tipeo = (i) => h.que + 0.35 + i * 0.5
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={34} o={clamp(pr(t, h.que - 0.2, 0.4, outB) * 3)}><T size={52} c={P.tin}>🗂️ REGISTRO DE PERMISOS</T></Abs>
      <Abs x={470} y={102} o={clamp(pr(t, h.que, 0.4) * 3)}><T size={26} c={P.gri} w={500}>datos de ejemplo</T></Abs>
      <div style={{ position: 'absolute', left: 36, top: 170, width: 650 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          {cols.map(([n, t3], i) => { const q = pr(t, t3 - 0.1, 0.35, outB), on = t >= t3 - 0.05; return <div key={n} style={{ flex: i === 2 ? 0.7 : 1, background: on ? P.nar : '#d8d2c0', borderRadius: 18, padding: '10px 0', textAlign: 'center', transform: `scale(${on ? 1 + 0.08 * (1 - q) : 1})` }}><T size={34} c={on ? P.bla : P.gri}>{n}</T></div> })}
        </div>
        {filas.map((f, i) => {
          const q = pr(t, tipeo(i), 0.35, outB)
          return t >= tipeo(i) - 0.05 ? <div key={i} style={{ display: 'flex', gap: 10, marginTop: 14, opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 120}px)` }}>
            {f.map((c, j) => <div key={j} style={{ flex: j === 2 ? 0.7 : 1, background: P.bla, border: `3px solid ${P.tin}`, borderRadius: 18, padding: '14px 10px', textAlign: 'center' }}><T size={32} c={P.tin} w={500}>{c}</T></div>)}
          </div> : null
        })}
      </div>
      {t >= h.tp && <Abs x={90} y={640} o={clamp(pr(t, h.tp + 0.1, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(t, h.tp + 0.1, 0.4, outB)}><div style={{ background: P.ver, border: `6px solid ${P.tin}`, borderRadius: 30, padding: '8px 34px', display: 'flex', alignItems: 'center', gap: 16 }}><T size={46} c={P.tin} style={{ whiteSpace: 'nowrap' }}>✓ TODO REGISTRADO</T></div></Abs>}
      <Abs x={50} y={790} o={clamp(pr(t, h.tp + 0.3, 0.4) * 3)}><T size={34} c={P.tin} w={500}>Cada permiso queda guardado y se puede consultar.</T></Abs>
    </Panel>
  )
}

/* ───────────── 6 · el informe con gráficas, a la medida ───────────── */
const Informe = ({ t, h }) => {
  const t0 = h.s[7] - 0.1, t1 = h.s[8] - 0.15
  const g = (d) => pr(t, h.gra + d, 0.8, out3)
  const barras = [['Carlos R.', 9, P.nar], ['Laura M.', 6, P.azu], ['Ana P.', 4, P.azu], ['Juan P.', 3, P.azu]]
  const segm = [[0.5, P.nar], [0.3, P.azu], [0.2, P.ama]]
  const med = pr(t, h.med - 0.05, 0.4, outB)
  let acc = 0
  return (
    <Panel t={t} t0={t0} t1={t1}>
      <Abs x={44} y={26} o={clamp(pr(t, h.inf - 0.2, 0.4, outB) * 3)}><T size={46} c={P.tin}>📊 INFORME DEL DUEÑO</T></Abs>
      <Abs x={470} y={92} o={clamp(pr(t, h.inf, 0.4) * 3)}><T size={24} c={P.gri} w={500}>datos de ejemplo</T></Abs>
      <Abs x={36} y={130} o={clamp(g(-0.2) * 3)} style={{ width: 650 }}>
        <T size={30} c={P.tin} w={500}>QUIÉN SACA MÁS PERMISOS</T>
        {barras.map(([n, v, c], i) => <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 12 }}><div style={{ width: 150 }}><T size={28} c={P.tin} w={500}>{n}</T></div><div style={{ height: 44, width: 400 * (v / 9) * clamp(g(i * 0.12) * 1.1), borderRadius: 14, background: c }} />{i === 0 && g(0.5) > 0.9 && <Emo size={44}>👑</Emo>}</div>)}
      </Abs>
      <Abs x={36} y={470} o={clamp(g(0.45) * 3)}>
        <T size={30} c={P.tin} w={500}>MOTIVOS</T>
        <svg width="260" height="260" viewBox="0 0 260 260"><g transform="rotate(-90 130 130)">{segm.map(([v, c], i) => { const len = 2 * Math.PI * 90, a = acc; acc += v; return <circle key={i} cx="130" cy="130" r="90" fill="none" stroke={c} strokeWidth="46" strokeDasharray={`${len * v * g(0.5 + i * 0.2)} ${len}`} strokeDashoffset={-len * a} /> })}</g></svg>
      </Abs>
      <Abs x={360} y={470} o={clamp(g(0.7) * 3)}>
        <T size={30} c={P.tin} w={500}>TIEMPO POR MES</T>
        <svg width="320" height="260" viewBox="0 0 320 260"><line x1="10" y1="230" x2="310" y2="230" stroke={P.tin} strokeWidth="4" />
          <polyline points={[[20, 190], [80, 150], [140, 170], [200, 100], [260, 120], [300, 60]].slice(0, 1 + Math.floor(6 * g(0.8))).map((p) => p.join(',')).join(' ')} fill="none" stroke={P.nar} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Abs>
      {med > 0.01 && <Abs x={40} y={790} o={clamp(med * 3)} s={0.7 + 0.3 * med}>
        <div style={{ background: P.tin, borderRadius: 32, padding: '12px 36px', display: 'flex', alignItems: 'center', gap: 20, boxShadow: sombra }}><Emo size={54}>🛠️</Emo><T size={50} c={P.ama}>A LA MEDIDA DE TU NEGOCIO</T></div>
      </Abs>}
    </Panel>
  )
}

/* ───────────── 7 · menos tiempo, más control ───────────── */
const Valor = ({ t, h }) => {
  const t0 = h.s[8] - 0.1, t1 = h.s[9] - 0.15
  const q = pr(t, h.men - 0.1, 0.45, outB), con = pr(t, h.con - 0.1, 1.0, out3)
  const a = Math.PI * (1 - con)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={P.nar} borde={P.tin}>
      <Abs x={0} y={60} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: PW - 12, textAlign: 'center' }}>
        <T size={44} c={P.cre}>MENOS TIEMPO EN EL REGISTRO</T>
        <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, whiteSpace: 'nowrap' }}>
          <div style={{ position: 'relative' }}><T size={92} c={P.cre} style={{ opacity: 0.75 }}>5 MIN</T><div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 12, background: P.tin, borderRadius: 6, transform: `scaleX(${pr(t, h.men + 0.4, 0.3)})`, transformOrigin: 'left' }} /></div>
          <T size={70} c={P.tin}>→</T>
          <div style={{ background: P.tin, borderRadius: 26, padding: '0 22px' }}><T size={110} c={P.ver}>1 MIN</T></div>
        </div>
      </Abs>
      <Abs x={0} y={470} o={clamp(pr(t, h.con - 0.3, 0.4, outB) * 3)} style={{ width: PW - 12, textAlign: 'center' }}>
        <T size={42} c={P.cre}>MÁS CONTROL SOBRE TU GENTE</T>
        <svg width="560" height="330" viewBox="0 0 560 330" style={{ marginTop: 14 }}>
          <path d="M 40 290 A 240 240 0 0 1 520 290" fill="none" stroke="rgba(20,33,61,.3)" strokeWidth="46" strokeLinecap="round" />
          <path d="M 40 290 A 240 240 0 0 1 520 290" fill="none" stroke={P.tin} strokeWidth="46" strokeLinecap="round" strokeDasharray={`${Math.PI * 240 * con} 1000`} />
          <line x1="280" y1="290" x2={280 - Math.cos(a) * 190} y2={290 - Math.sin(a) * 190} stroke={P.cre} strokeWidth="14" strokeLinecap="round" /><circle cx="280" cy="290" r="26" fill={P.cre} />
        </svg>
      </Abs>
    </Panel>
  )
}

/* ───────────── 8 · la agencia ───────────── */
const Agencia = ({ t, h }) => {
  const t0 = h.s[9] - 0.1, t1 = h.s[10] - 0.15
  const lg = pr(t, h.age - 0.1, 0.5, outB), aut = pr(t, h.aut - 0.1, 0.4, outB), ope = pr(t, h.con2 - 0.1, 0.9, out3)
  return (
    <Panel t={t} t0={t0} t1={t1} bg={P.tin} borde={P.ver}>
      <Abs x={0} y={50} o={clamp(lg * 3)} s={0.6 + 0.4 * lg} style={{ width: PW - 12, textAlign: 'center' }}>
        <T size={130} c={P.bla} style={{ letterSpacing: 4 }}>NIOVA<span style={{ color: P.ver }}>.IA</span></T>
        <T size={28} c={P.ama} w={500} style={{ letterSpacing: 2, whiteSpace: 'nowrap' }}>AGENCIA DE INTELIGENCIA ARTIFICIAL</T>
      </Abs>
      <Abs x={50} y={300} o={clamp(aut * 3)} s={0.8 + 0.2 * aut} style={{ width: 620 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ transform: `rotate(${t * 60}deg)` }}><Emo size={110}>⚙️</Emo></div>
          <div><T size={44} c={P.bla}>AUTOMATIZAMOS</T><T size={44} c={P.ver}>PROCESOS</T></div>
        </div>
        <div style={{ marginTop: 22, display: 'flex', gap: 14 }}>
          {['📝', '🗂️', '📊'].map((e, i) => { const x = pr(t, h.pro + i * 0.18, 0.4, outB); return <div key={i} style={{ flex: 1, height: 110, borderRadius: 24, background: P.cre, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: clamp(x * 3), transform: `translateY(${(1 - x) * 40}px)` }}><Emo size={50}>{e}</Emo><T size={38} c={P.ver}>✓</T></div> })}
        </div>
      </Abs>
      <Abs x={0} y={600} o={clamp(pr(t, h.con2 - 0.3, 0.4, outB) * 3)} style={{ width: PW - 12, textAlign: 'center' }}>
        <T size={46} c={P.bla}>CONTROL SOBRE TODA TU OPERACIÓN</T>
        <div style={{ margin: '24px auto 0', width: 600, height: 54, borderRadius: 27, background: 'rgba(255,255,255,.15)', overflow: 'hidden' }}><div style={{ width: `${ope * 100}%`, height: '100%', background: `linear-gradient(90deg, ${P.azu}, ${P.ver})`, borderRadius: 27 }} /></div>
        <T size={40} c={P.ver} style={{ marginTop: 10 }}>{Math.round(ope * 100)} %</T>
      </Abs>
    </Panel>
  )
}

/* ───────────── 9 · llamada a la acción ───────────── */
const Cta = ({ t, h }) => {
  const t0 = h.s[10] - 0.1
  const env = t >= h.ctl + 0.55, txt = tipea('control', t, h.com + 0.4, 10)
  const mi = pr(t, h.mi - 0.1, 0.4, outB), gr = pr(t, h.grt - 0.05, 0.4, outB), di = pr(t, h.dia - 0.1, 0.4, outB)
  return (
    <Panel t={t} t0={t0} t1={9999} bg={P.azo} borde={P.ver} y={120} h={800}>
      <Abs x={36} y={44} o={clamp(pr(t, h.com - 0.15, 0.4, outB) * 3)} style={{ width: 650 }}>
        <div style={{ background: P.bla, borderRadius: 36, padding: '22px 30px' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 16, background: '#f2f2f2', borderRadius: 50, padding: '8px 22px', border: `3px solid ${P.azu}` }}>
            <T size={54} c="#111" style={{ flex: 1 }}>{env ? 'control' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: P.azu }}>|</span>}</T>
            <div style={{ width: 66, height: 66, borderRadius: '50%', background: env ? P.ver : P.azu, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.ctl + 0.9 ? 1.2 : 1})` }}><T size={38}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={40} y={300} o={clamp(mi * 3)} s={0.8 + 0.2 * mi} origen="left center"><div style={{ background: P.ama, borderRadius: 32, padding: '10px 34px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={54}>📞</Emo><T size={50} c={P.tin}>LLAMADA · 30 MIN</T></div></Abs>
      {gr > 0.01 && <Abs x={40} y={440} o={clamp(gr * 3)} s={0.6 + 0.4 * gr} r={-3} origen="left center"><div style={{ background: P.ver, border: `6px solid ${P.tin}`, borderRadius: 32, padding: '6px 40px' }}><T size={84} c={P.tin}>GRATIS</T></div></Abs>}
      {di > 0.01 && <Abs x={40} y={620} o={clamp(di * 3)} s={0.7 + 0.3 * di} origen="left center"><div style={{ background: P.cre, borderRadius: 32, padding: '10px 36px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={50}>🩺</Emo><T size={52} c={P.tin}>DIAGNÓSTICO</T></div></Abs>}
    </Panel>
  )
}

/* ───────────── subtítulos: texto blanco con contorno de tinta, palabra clave en amarillo ───────────── */
const Subs = ({ t, fr }) => {
  const v = React.useContext(VCtx)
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
  return (
    <div style={{ position: 'absolute', left: v ? 20 : 30, width: v ? 1040 : 1090, top: v ? 1565 : 930, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 14}px)` }}>
      <T size={v ? 62 : 66} style={{ whiteSpace: 'nowrap', textAlign: 'center', WebkitTextStroke: `${v ? 9 : 11}px ${P.tin}`, paintOrder: 'stroke fill', textShadow: `0 6px 0 ${P.tin}` }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, pop = pr(t, p.t0, 0.16, outB); return <span key={i} style={{ display: 'inline-block', marginRight: v ? 24 : 16, color: p.k ? P.ama : P.bla, opacity: on ? 1 : 0.35, transform: `scale(${on && p.k ? 1 + 0.12 * (1 - pop) + 0.04 : 1})` }}>{p.w}</span> })}
      </T>
    </div>
  )
}

export const Permisos = ({ frases, grupos, capas = false, vertical = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos), h = E[0].h
  const choques = [h.seg + 0.15, h.cin, h.lad, h.mnt, h.vis, h.con, h.con2, h.grt]
  const sh = choques.reduce((a, c) => (t >= c ? a + Math.exp(-(t - c) * 9) : a), 0)
  return (
    <VCtx.Provider value={vertical}>
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 8 * sh}px, ${Math.cos(t * 77) * 8 * sh}px)` }}>
        <div style={{ position: 'absolute', left: 40, top: 30, opacity: clamp(pr(t, h.s[1], 0.4) * 1), display: t > h.s[1] ? 'block' : 'none' }}><T size={34} c={P.tin} style={{ background: P.cre, borderRadius: 22, padding: '4px 22px', border: `4px solid ${P.tin}`, letterSpacing: 3 }}>NIOVA<span style={{ color: P.nar }}>.IA</span></T></div>
        <Gancho t={t} h={h} />
        <Cliente t={t} h={h} />
        <SinRespuesta t={t} h={h} />
        <Plan t={t} h={h} />
        <Registro t={t} h={h} />
        <Informe t={t} h={h} />
        <Valor t={t} h={h} />
        <Agencia t={t} h={h} />
        <Cta t={t} h={h} />
      </div>
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
    </VCtx.Provider>
  )
}
