// Diseño «humo» (NIOVA · «te vendieron humo»): estética de monitor de estado (navy, tipografía mono, rojo de alerta y ámbar) como capas gráficas
// para pegar sobre TU video horizontal original. Arriba, el gancho «MEDIOCRES»; a la derecha, una ventana por idea: el curso de YouTube y la «agencia»,
// Claude + n8n, las tres carencias, el sistema caído sin alerta, la factura de una demo y el comentario REUNIÓN.
import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-humo.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, tipea, rnd, useFuentes } from './Tomas.jsx'

const FPS = 30
const MONO = "'SF Mono', Menlo, 'Courier New', monospace"
const H = { tin: '#070b1c', pan: '#0f1838', pan2: '#16224d', ind: '#5b5bf0', cia: '#22d3ee', roj: '#ff4757', amb: '#ffb02e', ver: '#2ee59d', bla: '#ffffff', gri: '#8c97bd' }
const GRAD = `linear-gradient(135deg, ${H.ind}, ${H.cia})`
const PX = 1120, PW = 760, PY = 60, PH = 800

const Pop = ({ t, t0, children, style, dur = 0.4 }) => { const q = pr(t, t0, dur, outB); return t < t0 - 0.02 ? null : <div style={{ opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})`, ...style }}>{children}</div> }

// Ventana de monitor a la derecha
const Panel = ({ t, t0, t1, titulo, borde = H.cia, alto = PH, children }) => {
  if (t < t0 - 0.05 || t > t1 + 0.5) return null
  const ent = pr(t, t0, 0.45, outB), sal = pr(t, t1, 0.3, io3)
  return (
    <div style={{ position: 'absolute', left: PX + (1 - ent) * 800 + sal * 260, top: PY, width: PW, height: alto, opacity: clamp(ent * 3) * (1 - sal), transform: `rotate(${(1 - ent) * 3 + sal * 4}deg)`, zIndex: 20 }}>
      <div style={{ width: PW, height: alto, borderRadius: 30, background: `linear-gradient(160deg, ${H.pan2}, ${H.pan})`, border: `5px solid ${borde}`, boxShadow: `0 26px 60px rgba(7,11,28,.55), 0 0 40px ${borde}44`, overflow: 'hidden', position: 'relative' }}>
        <div style={{ height: 54, background: 'rgba(255,255,255,.06)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', borderBottom: '2px solid rgba(255,255,255,.08)' }}>
          {[H.roj, H.amb, H.ver].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: '50%', background: c }} />)}
          <T f={MONO} size={22} c={H.gri} w={500} style={{ marginLeft: 12 }}>{titulo}</T>
        </div>
        <div style={{ position: 'relative', width: PW, height: alto - 54 }}>{children}</div>
      </div>
    </div>
  )
}

/* ───────────── gancho ───────────── */
const Gancho = ({ t, h, s1 }) => {
  const sal = pr(t, s1 - 0.05, 0.3, io3)
  if (sal >= 1) return null
  const a = pr(t, -0.2, 0.3, outB), m = pr(t, 0.05, 0.3, outB), x = pr(t, h.exp - 0.1, 0.4, outB)
  const sh = Math.exp(-Math.max(0, t - 0.1) * 9) * Math.sin(t * 95) * 12 + Math.exp(-Math.max(0, t - h.med) * 9) * Math.sin(t * 95) * 9
  const latido = 1 + 0.03 * Math.sin(t * 6)
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, opacity: 1 - sal, transform: `translateY(${-sal * 180}px)` }}>
      <Abs x={0} y={34} o={clamp(a * 4)} s={0.7 + 0.3 * a} style={{ width: 1920, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: H.tin, border: `4px solid ${H.cia}`, borderRadius: 40, padding: '8px 40px', boxShadow: '0 14px 34px rgba(7,11,28,.55)' }}>
          <Emo size={44}>🤖</Emo><T f={MONO} size={42} c={H.cia} w={700} style={{ letterSpacing: 3 }}>AUTOMATIZACIONES CON IA</T>
        </div>
      </Abs>
      {m > 0.01 && <Abs x={0} y={100 + (1 - m) * -60} o={clamp(m * 4)} s={(2.6 - 1.6 * m) * latido} r={-2 * m} style={{ width: 1920, textAlign: 'center', transform: `translateX(${sh}px)` }}>
        <div style={{ display: 'inline-block', position: 'relative' }}>
          <T size={188} c={H.roj} style={{ WebkitTextStroke: '10px #fff', paintOrder: 'stroke fill', textShadow: `0 14px 0 ${H.tin}, ${8 * (1 - m)}px 0 ${H.cia}`, letterSpacing: 6 }}>MEDIOCRES</T>
        </div>
      </Abs>}
      {x > 0.01 && <Abs x={1180} y={300} o={clamp(x * 3)} s={0.6 + 0.4 * x} r={4}><div style={{ background: H.amb, borderRadius: 30, padding: '4px 30px', border: '5px solid #fff' }}><T f={MONO} size={38} c={H.tin}>↓ TE EXPLICO POR QUÉ</T></div></Abs>}
    </div>
  )
}

/* ───────────── YouTube → «agencia» ───────────── */
const Youtube = ({ t, h, s0, s1 }) => {
  const lt = t - s0, play = clamp((t - h.you) / (h.age - h.you + 0.6))
  const sign = pr(t, h.age - 0.05, 0.55, outB), cero = pr(t, h.pri - 0.1, 0.4, outB)
  const sway = Math.sin((t - h.age) * 3.2) * 5 * Math.exp(-(t - h.age) * 0.3)
  return (
    <Panel t={t} t0={s0} t1={s1} titulo="curso_gratis_youtube.mp4" alto={730}>
      <Abs x={35} y={26} o={clamp(pr(t, s0 + 0.1, 0.4, outB) * 3)} s={0.85 + 0.15 * pr(t, s0 + 0.1, 0.4, outB)}>
        <div style={{ width: 690, height: 330, borderRadius: 22, background: 'linear-gradient(135deg, #1a0e2e, #3a1850)', position: 'relative', overflow: 'hidden', border: '3px solid rgba(255,255,255,.18)' }}>
          <T size={44} style={{ position: 'absolute', left: 30, top: 28, width: 520, lineHeight: 1.1 }}>CÓMO MONTAR TU AGENCIA DE IA EN 1 HORA</T>
          <div style={{ position: 'absolute', right: 40, bottom: 66, width: 110, height: 78, borderRadius: 22, background: '#ff0033', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.1 * Math.sin(t * 6)})` }}><div style={{ width: 0, height: 0, borderLeft: '34px solid #fff', borderTop: '20px solid transparent', borderBottom: '20px solid transparent', marginLeft: 8 }} /></div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, background: 'rgba(255,255,255,.2)' }}><div style={{ width: `${play * 100}%`, height: '100%', background: '#ff0033' }} /></div>
          <div style={{ position: 'absolute', left: 24, bottom: 24, background: 'rgba(0,0,0,.75)', borderRadius: 8, padding: '2px 12px' }}><T f={MONO} size={24} w={500}>1:00:00</T></div>
        </div>
      </Abs>
      {t >= h.ofr - 0.1 && t < h.age + 0.2 && <Abs x={30} y={400} o={clamp(pr(t, h.ofr - 0.1, 0.4) * 3) * (1 - pr(t, h.age - 0.1, 0.2))}>
        <T f={MONO} size={28} c={H.gri} w={500}>CADA VEZ MÁS GENTE OFRECE ESTO</T>
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>{['🧑‍💻', '👩‍💻', '🧑‍💻', '👨‍💻', '🧑‍💻', '👩‍💻', '🧑‍💻'].map((e, i) => <Pop key={i} t={t} t0={h.ofr + i * 0.35} dur={0.3}><Emo size={74}>{e}</Emo></Pop>)}</div>
      </Abs>}
      {sign > 0.01 && <Abs x={115} y={365 - (1 - sign) * 340} o={clamp(sign * 3)} r={sway} origen="50% 0">
        <div style={{ position: 'relative', width: 530, height: 190 }}>
          <div style={{ position: 'absolute', left: 80, top: 0, width: 6, height: 70, background: H.gri }} /><div style={{ position: 'absolute', right: 80, top: 0, width: 6, height: 70, background: H.gri }} />
          <div style={{ position: 'absolute', left: 0, top: 66, width: 530, height: 120, borderRadius: 18, background: GRAD, border: '5px solid #fff', boxShadow: '0 18px 34px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Emo size={54}>🏢</Emo><T size={50}>AGENCIA DE IA</T></div>
        </div>
      </Abs>}
      {cero > 0.01 && <Abs x={30} y={590} o={clamp(cero * 3)} s={0.7 + 0.3 * cero}>
        <T f={MONO} size={26} c={H.gri} w={500}>PROBLEMAS REALES RESUELTOS</T>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 4 }}><T size={120} c={H.roj}>0</T><div style={{ background: H.roj, borderRadius: 16, padding: '2px 18px' }}><T f={MONO} size={32}>EMPRESAS REALES</T></div></div>
      </Abs>}
    </Panel>
  )
}

/* ───────────── Claude + n8n → «ya puedo facturar» ───────────── */
const Nodo = ({ x, y, nombre, col, q }) => <Abs x={x} y={y} o={clamp(q * 3)} s={0.6 + 0.4 * q}><div style={{ width: 300, height: 130, borderRadius: 26, background: H.tin, border: `5px solid ${col}`, boxShadow: `0 0 34px ${col}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><div style={{ width: 22, height: 22, borderRadius: '50%', background: col }} /><T f={MONO} size={52} c="#fff">{nombre}</T></div></Abs>
const Conectan = ({ t, h, s0, s1 }) => {
  const a = pr(t, h.cla - 0.1, 0.4, outB), b = pr(t, h.n8n - 0.1, 0.4, outB), uni = clamp((t - h.n8n) / 0.4)
  const meter = clamp((t - h.fun) / 1.2) * 0.62, fa = pr(t, h.fac - 0.05, 0.4, outB)
  return (
    <Panel t={t} t0={h.hac - 0.15} t1={s1} titulo="workflow.json" alto={790}>
      <Pop t={t} t0={h.hac} style={{ position: 'absolute', left: 30, top: 24 }}><div style={{ background: H.amb, borderRadius: 26, padding: '4px 26px' }}><T f={MONO} size={34} c={H.tin}>LO QUE HACEN AHORITA</T></div></Pop>
      <Nodo x={30} y={100} nombre="Claude" col={H.amb} q={a} />
      <Nodo x={430} y={100} nombre="n8n" col={H.ver} q={b} />
      {uni > 0 && <svg style={{ position: 'absolute', left: 0, top: 0, width: PW, height: 340 }}>
        <line x1="330" y1="165" x2={330 + 100 * uni} y2="165" stroke={H.cia} strokeWidth="8" strokeLinecap="round" />
        {uni >= 1 && [0, 1, 2].map((i) => { const d = ((t * 1.3 + i / 3) % 1); return <circle key={i} cx={330 + 100 * d} cy="165" r="8" fill="#fff" /> })}
      </svg>}
      <Pop t={t} t0={h.emp2} style={{ position: 'absolute', left: 30, top: 280 }}><div style={{ background: H.pan2, border: `3px solid ${H.cia}`, borderRadius: 18, padding: '10px 24px' }}><T f={MONO} size={32} c={H.cia}>⚙ automatización_nueva ✓</T></div></Pop>
      {t >= h.fun - 0.1 && <Abs x={30} y={380} o={clamp(pr(t, h.fun - 0.1, 0.3) * 3)}>
        <T f={MONO} size={28} c={H.gri} w={500}>¿FUNCIONA?</T>
        <div style={{ marginTop: 8, width: 690, height: 50, borderRadius: 25, background: 'rgba(255,255,255,.1)', border: '3px solid rgba(255,255,255,.25)', overflow: 'hidden' }}><div style={{ width: `${meter * 100}%`, height: '100%', background: `linear-gradient(90deg, ${H.ver}, ${H.amb})`, borderRadius: 25 }} /></div>
        <T size={44} c={H.amb} style={{ marginTop: 10, opacity: clamp((meter - 0.4) * 5) }}>más o menos… 🤷</T>
      </Abs>}
      {fa > 0.01 && <Abs x={110} y={545} o={clamp(fa * 3)} s={(2 - fa) * 0.9} r={-6 * fa}><div style={{ border: `10px solid ${H.ver}`, borderRadius: 26, padding: '2px 44px', background: 'rgba(7,11,28,.9)' }}><T size={110} c={H.ver}>$ FACTURAR</T></div></Abs>}
      {Array.from({ length: 10 }, (_, i) => { const d = clamp((t - h.fac - i * 0.06) / 1.0); return d > 0 && d < 1 ? <Abs key={i} x={60 + rnd(i) * 640} y={500 + d * 200} o={1 - d} r={d * 200}><Emo size={50}>🪙</Emo></Abs> : null })}
    </Panel>
  )
}

/* ───────────── las tres carencias ───────────── */
const Falla = ({ t, t0, y, emo, titulo, sub }) => {
  const q = pr(t, t0 - 0.05, 0.45, outB), x = pr(t, t0 + 0.25, 0.3, outB)
  return t < t0 - 0.08 ? null : (
    <Abs x={30 + (1 - q) * 500} y={y} o={clamp(q * 3)} s={0.92 + 0.08 * q}>
      <div style={{ width: 690, height: 210, borderRadius: 24, background: H.tin, border: `4px solid ${H.roj}`, boxShadow: `0 0 30px ${H.roj}55`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', position: 'relative' }}>
        <div style={{ width: 8, height: 130, borderRadius: 4, background: H.roj }} />
        <Emo size={84}>{emo}</Emo>
        <div style={{ flex: 1 }}><T f={MONO} size={36} c="#fff">{titulo}</T><T size={30} c={H.gri} w={500} style={{ marginTop: 8 }}>{sub}</T></div>
        <div style={{ width: 70, height: 70, borderRadius: '50%', background: H.roj, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${x})` }}><T size={46}>✕</T></div>
      </div>
    </Abs>
  )
}
const Fallas = ({ t, h, s0, s1 }) => (
  <Panel t={t} t0={s0} t1={s1} titulo="lo_que_le_falta.log" borde={H.roj} alto={770}>
    <Falla t={t} t0={h.err} y={26} emo="🐛" titulo="SIN MANEJO DE ERRORES" sub="falla y nadie sabe por qué" />
    <Falla t={t} t0={h.cre} y={262} emo="📉" titulo="NO CRECE CON TU NEGOCIO" sub="más clientes y se rompe" />
    <Falla t={t} t0={h.vul} y={498} emo="🔓" titulo="VULNERABILIDADES EXPUESTAS" sub="tus datos al alcance de cualquiera" />
  </Panel>
)

/* ───────────── el sistema se cae y nadie se entera ───────────── */
const Caida = ({ t, h, s0, s1 }) => {
  const caido = t >= h.cae, flash = Math.exp(-Math.max(0, t - h.cae) * 6), ped = pr(t, h.cli - 0.05, 0.45, outB)
  return (
    <Panel t={t} t0={s0} t1={s1} titulo="estado_del_sistema" borde={caido ? H.roj : H.ver} alto={660}>
      <Abs x={30} y={30} style={{ width: 700 }} o={clamp(pr(t, s0 + 0.1, 0.4, outB) * 3)}>
        <div style={{ background: H.tin, borderRadius: 22, border: `4px solid ${caido ? H.roj : H.ver}`, padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 20, boxShadow: caido ? `0 0 ${20 + 40 * flash}px ${H.roj}` : 'none' }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: caido ? H.roj : H.ver, opacity: caido ? (Math.floor(t * 3) % 2 ? 0.45 : 1) : 1 }} />
          <div style={{ flex: 1 }}><T f={MONO} size={30} c={H.gri} w={500}>Automatización de pedidos</T><T size={54} c={caido ? H.roj : H.ver}>{caido ? 'CAÍDA' : 'FUNCIONANDO'}</T></div>
        </div>
      </Abs>
      {[['ALERTAS ENVIADAS', '0', pr(t, h.nad - 0.1, 0.4, outB), H.roj], ['QUIÉN SE ENTERÓ', 'NADIE 👀', pr(t, h.nad + 0.3, 0.4, outB), H.amb]].map(([a, b, q, c], i) => q > 0.01 ? (
        <Abs key={a} x={30} y={200 + i * 120} o={clamp(q * 3)} s={0.85 + 0.15 * q}><div style={{ width: 700, background: 'rgba(255,255,255,.06)', borderRadius: 18, padding: '14px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><T f={MONO} size={30} c={H.gri} w={500}>{a}</T><T size={52} c={c}>{b}</T></div></Abs>
      ) : null)}
      {ped > 0.01 && <Abs x={60 + (1 - ped) * 400} y={470} o={clamp(ped * 3)} s={0.85 + 0.15 * ped}>
        <div style={{ width: 640, background: '#fff', borderRadius: 30, padding: '18px 26px', boxShadow: '0 20px 40px rgba(0,0,0,.4)' }}>
          <T f={MONO} size={26} c="#777" w={500}>CLIENTE 😡 · ahora</T>
          <T size={50} c="#111" style={{ marginTop: 6 }}>¿Por qué no funciona?</T>
        </div>
      </Abs>}
    </Panel>
  )
}

/* ───────────── la factura de una demo ───────────── */
const Demo = ({ t, h, s0, s1 }) => {
  const dem = pr(t, h.dem - 0.05, 0.4, outB), f = pr(t, h.fct - 0.05, 0.4, outB), c = pr(t, h.clo - 0.1, 0.4, outB)
  return (
    <Panel t={t} t0={s0} t1={s1} titulo="factura.pdf" borde={H.amb} alto={650}>
      <Abs x={50} y={24} o={clamp(f * 3 + pr(t, s0 + 0.1, 0.4) * 3)} s={0.9 + 0.1 * Math.max(f, 0.01)}>
        <div style={{ width: 660, height: 560, borderRadius: 18, background: '#fff', padding: '30px 34px', boxShadow: '0 24px 50px rgba(0,0,0,.45)', position: 'relative' }}>
          <T size={50} c="#111">FACTURA</T><div style={{ height: 6, background: '#111', margin: '8px 0 24px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><T size={40} c="#111" w={500} style={{ textDecoration: dem > 0.3 ? 'line-through' : 'none', textDecorationColor: H.roj, textDecorationThickness: 5 }}>Automatización</T><T size={40} c="#111" w={500}>$ ■■■</T></div>
          <div style={{ height: 3, background: '#ddd', margin: '22px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', background: c > 0.3 ? '#ffe3e6' : 'transparent', borderRadius: 10, padding: '2px 8px', margin: '0 -8px' }}><T size={40} c={c > 0.3 ? H.roj : '#111'} w={c > 0.3 ? 700 : 500}>Cloud (el mes)</T><T size={40} c={c > 0.3 ? H.roj : '#111'} w={c > 0.3 ? 700 : 500}>$ ■■■</T></div>
          <div style={{ height: 3, background: '#ddd', margin: '22px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><T size={40} c="#111">TOTAL</T><T size={48} c="#111">$ ■■■■</T></div>
          {dem > 0.01 && <Abs x={60} y={320} o={clamp(dem * 3)} s={(2.6 - 1.6 * dem)} r={-12}><div style={{ border: `16px solid ${H.roj}`, borderRadius: 26, padding: '0 50px', background: 'rgba(255,255,255,.88)' }}><T size={190} c={H.roj}>DEMO</T></div></Abs>}
        </div>
      </Abs>
    </Panel>
  )
}

/* ───────────── llamada a la acción ───────────── */
const Cta = ({ t, h, s0 }) => {
  const q = pr(t, h.com - 0.1, 0.45, outB), env = t >= h.reu + 0.9, txt = tipea('REUNIÓN', t, h.reu - 0.25, 8)
  const ase = pr(t, h.ase - 0.1, 0.45, outB), gra = pr(t, h.gra - 0.1, 0.4, outB), min = pr(t, h.min - 0.1, 0.4, outB), neg = pr(t, h.neg - 0.2, 0.5, outB)
  return (
    <Panel t={t} t0={h.pag - 0.15} t1={h.fin + 5} titulo="comentarios" borde={H.cia} alto={790}>
      <Pop t={t} t0={h.pag} style={{ position: 'absolute', left: 30, top: 24 }}><div style={{ background: H.amb, borderRadius: 26, padding: '4px 26px' }}><T f={MONO} size={34} c={H.tin}>💸 ANTES DE PAGAR</T></div></Pop>
      <Abs x={30} y={120} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 700, background: '#fff', borderRadius: 34, padding: '22px 28px' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 16, background: '#f2f2f2', borderRadius: 50, padding: '8px 22px', border: `3px solid ${H.ind}` }}>
            <T size={54} c="#111" style={{ flex: 1 }}>{env ? 'REUNIÓN' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: H.ind }}>|</span>}</T>
            <div style={{ width: 66, height: 66, borderRadius: '50%', background: env ? H.ver : H.ind, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.reu + 1.2 ? 1.2 : 1})` }}><T size={38}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={30} y={340} o={clamp(ase * 3)} s={0.8 + 0.2 * ase} origen="left center"><div style={{ background: GRAD, borderRadius: 32, padding: '12px 36px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 16px 36px rgba(0,0,0,.4)' }}><Emo size={54}>📞</Emo><T size={50}>ASESORÍA</T></div></Abs>
      {gra > 0.01 && <Abs x={30} y={460} o={clamp(gra * 3)} s={0.6 + 0.4 * gra} r={-3} origen="left center"><div style={{ background: H.amb, border: '6px solid #fff', borderRadius: 32, padding: '4px 44px' }}><T size={92} c={H.tin}>GRATIS</T></div></Abs>}
      {min > 0.01 && <Abs x={470} y={500} o={clamp(min * 3)} s={0.6 + 0.4 * min} r={3}><div style={{ background: H.tin, border: `5px solid ${H.cia}`, borderRadius: 30, padding: '8px 30px' }}><T f={MONO} size={52} c={H.cia}>20 MIN</T></div></Abs>}
      {neg > 0.01 && <Abs x={0} y={620} style={{ width: PW }} o={clamp(neg * 3)} s={0.85 + 0.15 * neg}><div style={{ textAlign: 'center' }}><div style={{ display: 'inline-block', background: GRAD, borderRadius: 28, padding: '8px 40px' }}><T size={76}>NIOVA.IA</T></div><T size={34} c="#fff" w={500} style={{ marginTop: 14 }}>automatizamos tu negocio, bien hecho</T></div></Abs>}
    </Panel>
  )
}

/* ───────────── subtítulos ───────────── */
const Subs = ({ t, fr }) => {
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
    <div style={{ position: 'absolute', left: 30, width: 1860, top: 930, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 12}px)`, opacity: clamp(q * 3) }}>
      <T size={66} style={{ whiteSpace: 'nowrap', background: 'rgba(7,11,28,.9)', border: `3px solid ${H.cia}55`, borderRadius: 22, padding: '6px 28px', boxShadow: '0 10px 26px rgba(0,0,0,.4)' }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03; return <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: '0 10px', borderRadius: 10, background: p.k ? H.amb : 'transparent', color: p.k ? H.tin : '#fff', opacity: on ? 1 : 0.42 }}>{p.w}</span> })}
      </T>
    </div>
  )
}

export const Humo = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos), h = E[0].h
  const [, yt, cn, fl, ca, de, ct] = E
  const choques = [h.med, h.age, h.fac, h.err, h.cre, h.vul, h.dem, h.gra, h.clo]
  const sh = choques.reduce((a, c) => (t >= c ? a + Math.exp(-(t - c) * 9) : a), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 7 * sh}px, ${Math.cos(t * 77) * 7 * sh}px)` }}>
        <Gancho t={t} h={h} s1={E[0].s1} />
        <Youtube t={t} h={h} s0={yt.s0} s1={yt.s1} />
        <Conectan t={t} h={h} s0={cn.s0} s1={cn.s1} />
        <Fallas t={t} h={h} s0={fl.s0} s1={fl.s1} />
        <Caida t={t} h={h} s0={ca.s0} s1={ca.s1} />
        <Demo t={t} h={h} s0={de.s0} s1={de.s1} />
        <Cta t={t} h={h} s0={ct.s0} />
      </div>
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
