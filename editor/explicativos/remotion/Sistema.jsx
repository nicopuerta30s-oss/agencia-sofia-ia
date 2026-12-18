// Diseño «sistema»: documental de construcción (build in public). Cada escena inunda la pantalla con su propio color (papel, negro, rosa, cian,
// ámbar, verde, violeta), la transición es una inundación de color que nace de un punto, y cada una usa un recurso distinto: notas que se apilan,
// diagrama de nodos, un video que se corta en reels, comentario→DM→CRM, chat con puntuación y calendario, ciclo que se cierra, panel con cifras.
// Tipografía mezclada: Impact (golpes), Georgia cursiva (matices), Menlo (interfaz) y Poppins (texto).
// Tipos: problema, sistema, atraer, capturar, convertir, retener, cerebro, cierre.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { NOTAS, eventos, tNota } from '../tiempos-sistema.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const IMP = "Impact, 'Arial Narrow Bold', sans-serif"
const SER = "Georgia, 'Times New Roman', serif"
const MONO = "Menlo, 'Courier New', monospace"
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const K = { negro: '#07080c', papel: '#f1ece0', tinta: '#15130f', rosa: '#ff3d8b', cian: '#22d3ee', ambar: '#ffb020', verde: '#34d399', vio: '#8b5cf6', rojo: '#e5322d', blanco: '#ffffff' }
const BG = { problema: K.papel, sistema: K.negro, atraer: K.rosa, capturar: K.cian, convertir: K.ambar, retener: K.verde, cerebro: K.negro, cierre: K.vio }
const FG = { problema: K.tinta, sistema: '#fff', atraer: '#0a0a0a', capturar: '#0a0a0a', convertir: '#0a0a0a', retener: '#0a0a0a', cerebro: '#fff', cierre: '#fff' }
const ORIGEN = { problema: [540, 960], sistema: [230, 610], atraer: [540, 1000], capturar: [800, 900], convertir: [300, 1200], retener: [540, 960], cerebro: [540, 700], cierre: [540, 960] }
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = '#fff', size = 44, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const tipea = (txt, t, t0, cps = 24) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))

// letras que caen con rebote
const Caida = ({ txt, t, t0 = 0, size = 190, c = '#000', f = IMP, x = 70, y = 330, gap = 0.04, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, display: 'flex', ...style }}>
    {[...txt].map((ch, i) => {
      const q = pr(t, t0 + i * gap, 0.38, outB)
      return <span key={i} style={{ display: 'inline-block', fontFamily: f, fontSize: size, color: c, lineHeight: 1, letterSpacing: 2, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -190}px) rotate(${(1 - q) * -18}deg)`, whiteSpace: 'pre' }}>{ch}</span>
    })}
  </div>
)
// texto que sube desde detrás de una línea
const Sube = ({ txt, t, t0 = 0, size = 60, c = '#fff', f = SER, w = 700, x = 70, y = 600, it = true }) => {
  const q = pr(t, t0, 0.5, out3)
  return <div style={{ position: 'absolute', left: x, top: y, overflow: 'hidden', height: size * 1.25 }}><div style={{ fontFamily: f, fontStyle: it ? 'italic' : 'normal', fontWeight: w, fontSize: size, color: c, lineHeight: 1.2, transform: `translateY(${(1 - q) * 110}%)` }}>{txt}</div></div>
}
const Num = ({ n, t, c }) => <Abs x={70} y={262} o={pr(t, 0.05, 0.3)}><T f={MONO} size={34} c={c} style={{ letterSpacing: 6 }}>{`0${n} /`}</T></Abs>

/* ───────────── escenas ───────────── */
const Problema = ({ t, dur }) => {
  const tareas = ['Mandar mensajes', 'Publicar un reel', 'Hacer seguimiento', 'Responder DMs', 'Agendar llamadas', 'Cotizar', 'Subir historias', 'Pasar todo a Excel']
  const cols = ['#ffe14d', '#ffffff', '#ffb3c7', '#bfe3ff']
  const ts = Math.min(dur - 0.9, 4.0), sello = pr(t, ts, 0.28, outB)
  const vis = tareas.filter((_, i) => t >= tNota(i)).length
  const q0 = pr(t, 0.05, 0.4, outB)
  return (
    <>
      <Abs x={0} y={250} o={clamp(q0 * 3)} s={1.8 - 0.8 * q0} style={{ width: 1080, textAlign: 'center' }}><T f={IMP} size={190} c={K.tinta} style={{ letterSpacing: 2 }}>UNO POR UNO</T></Abs>
      <svg width="900" height="40" viewBox="0 0 900 40" style={{ position: 'absolute', left: 90, top: 450 }}><path d="M0 22 Q150 0 300 22 T600 20 T900 18" pathLength="1" fill="none" stroke={K.rojo} strokeWidth="14" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - clamp((t - 0.4) / 0.5)} /></svg>
      <Abs x={650} y={500} o={pr(t, 0.4, 0.3)}><div style={{ background: K.tinta, color: K.papel, fontFamily: MONO, fontSize: 30, padding: '10px 22px', borderRadius: 6 }}>PENDIENTES: {String(vis * 3 + (vis ? 2 : 0)).padStart(2, '0')}</div></Abs>
      {tareas.map((txt, i) => {
        const t0 = tNota(i), q = pr(t, t0, 0.35, outB), y = 580 + i * 98, rot = (rnd(i) - 0.5) * 9, dx = (rnd(i, 3) - 0.5) * 90
        const frio = i % 3 === 1, tinte = frio ? pr(t, t0 + 0.7, 0.4) : 0
        return (
          <Abs key={i} x={150 + dx} y={y - (1 - q) * 900} o={clamp(q * 4)} r={rot} s={1} style={{ width: 640 }}>
            <div style={{ background: cols[i % 4], padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 20, boxShadow: '8px 10px 0 rgba(21,19,15,.22)', borderRadius: 4, filter: frio ? `hue-rotate(${tinte * 0}deg)` : 'none' }}>
              <div style={{ width: 34, height: 34, border: `4px solid ${K.tinta}`, borderRadius: 6, flexShrink: 0 }} />
              <T f={SER} size={42} c={K.tinta} w={700} style={{ fontStyle: 'italic', flex: 1 }}>{txt}</T>
              {frio && <Emo size={44} style={{ opacity: tinte }}>❄️</Emo>}
            </div>
          </Abs>
        )
      })}
      <Abs x={140} y={690} o={clamp(sello * 3)} s={3.2 - 2.2 * sello} r={-9}>
        <div style={{ border: `16px solid ${K.rojo}`, color: K.rojo, fontFamily: IMP, fontSize: 250, padding: '0 40px', borderRadius: 20, background: 'rgba(241,236,224,.72)', display: 'flex', alignItems: 'center', gap: 20, lineHeight: 1.15 }}>A MANO<Emo size={190}>✋</Emo></div>
      </Abs>
    </>
  )
}

const NODOS = [
  { n: '01', nom: 'ATRAER', c: K.rosa, e: '🎬', x: 230, y: 650 },
  { n: '02', nom: 'CAPTURAR', c: K.cian, e: '🧲', x: 850, y: 650 },
  { n: '03', nom: 'CONVERTIR', c: K.ambar, e: '🤝', x: 850, y: 1230 },
  { n: '04', nom: 'RETENER', c: K.verde, e: '🔁', x: 230, y: 1230 },
]
const Sistema = ({ t }) => {
  const hub = pr(t, 2.7, 0.55, outB), pulso = (t - 3.1) % 1.3
  const pts = NODOS.map((n) => [n.x, n.y])
  const pos = (u) => { const i = Math.floor(u) % 4, f = u - Math.floor(u), a = pts[i], b = pts[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] }
  const viaja = clamp((t - 3.6) / 0.3)
  return (
    <>
      <Sube txt="4 capas" t={t} t0={0.05} size={96} c="#fff" x={70} y={250} f={IMP} it={false} />
      <Sube txt="+ 1 cerebro" t={t} t0={0.25} size={96} c={K.vio} x={400} y={250} f={IMP} it={false} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        {NODOS.map((n, i) => { const m = NODOS[(i + 1) % 4]; return <line key={i} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={n.c} strokeWidth="6" strokeDasharray="22 16" strokeLinecap="round" opacity={clamp((t - 1.0 - i * 0.35) / 0.4) * 0.9} strokeDashoffset={-t * 60} /> })}
        {NODOS.map((n, i) => <line key={i} x1={540} y1={940} x2={n.x} y2={n.y} stroke={K.vio} strokeWidth="4" opacity={clamp((t - 2.9 - i * 0.12) / 0.3) * 0.7} strokeDasharray="8 10" strokeDashoffset={t * 40} />)}
      </svg>
      {viaja > 0 && [0, 1].map((k) => { const [px, py] = pos(((t - 3.6) * 0.9 + k * 2) % 4); return <div key={k} style={{ position: 'absolute', left: px - 16, top: py - 16, width: 32, height: 32, borderRadius: 16, background: '#fff', boxShadow: `0 0 30px ${K.vio}`, opacity: viaja }} /> })}
      {NODOS.map((n, i) => {
        const q = pr(t, 0.3 + i * 0.4, 0.5, outB)
        return (
          <Abs key={i} x={n.x - 150} y={n.y - 115} o={clamp(q * 3)} s={0.3 + 0.7 * q} r={(1 - q) * 14} style={{ width: 300, height: 230 }}>
            <div style={{ width: 300, height: 230, borderRadius: 34, background: '#101320', border: `5px solid ${n.c}`, boxShadow: `0 0 50px ${n.c}55`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <T f={MONO} size={26} c={n.c} style={{ letterSpacing: 4 }}>{n.n}</T><Emo size={66}>{n.e}</Emo><T f={IMP} size={58} c="#fff" style={{ letterSpacing: 2 }}>{n.nom}</T>
            </div>
          </Abs>
        )
      })}
      <Abs x={540 - 190} y={940 - 190} o={clamp(hub * 3)} s={0.2 + 0.8 * hub} style={{ width: 380, height: 380 }}>
        {pulso > 0 && pulso < 1 && t > 3.1 && <div style={{ position: 'absolute', left: -pulso * 110, top: -pulso * 110, right: -pulso * 110, bottom: -pulso * 110, borderRadius: '50%', border: `5px solid ${K.vio}`, opacity: 1 - pulso }} />}
        <div style={{ width: 380, height: 380, borderRadius: '50%', background: `radial-gradient(circle, ${K.vio}, #4c2fb8)`, border: '6px solid #fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 90px ${K.vio}aa` }}>
          <Emo size={90}>🧠</Emo><T f={IMP} size={70} style={{ letterSpacing: 2 }}>CEREBRO</T><T f={MONO} size={24} w={400}>CRM + AGENTES IA</T>
        </div>
      </Abs>
    </>
  )
}

const Reel = ({ x, y, s = 1, o = 1, r = 0, c = '#fff', etq }) => (
  <Abs x={x - 150 * s} y={y - 266 * s} o={o} s={1} r={r} style={{ width: 300 * s, height: 532 * s }}>
    <div style={{ width: '100%', height: '100%', background: '#0a0a0a', border: `${6 * s}px solid #fff`, borderRadius: 34 * s, overflow: 'hidden', position: 'relative', boxShadow: '0 22px 0 rgba(0,0,0,.28)' }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${c} 0%, #0a0a0a 85%)`, opacity: 0.9 }} />
      <div style={{ position: 'absolute', left: '50%', top: '42%', width: 0, height: 0, transform: 'translate(-30%, -50%)', borderTop: `${40 * s}px solid transparent`, borderBottom: `${40 * s}px solid transparent`, borderLeft: `${66 * s}px solid #fff` }} />
      {etq && <T f={MONO} size={26 * s} c="#fff" style={{ position: 'absolute', left: 20 * s, bottom: 24 * s, letterSpacing: 2 }}>{etq}</T>}
    </div>
  </Abs>
)
const Atraer = ({ t }) => {
  const ts = 1.5, cortada = t > ts
  const q = pr(t, 0.2, 0.5, outB), corte = pr(t, ts - 0.25, 0.3, io3)
  const redes = [['Instagram', '#fff'], ['TikTok', '#fff'], ['Shorts', '#fff'], ['LinkedIn', '#fff']]
  const ondas = Array.from({ length: 9 }, (_, i) => 20 + 70 * Math.abs(Math.sin(t * 7 + i * 1.3)))
  return (
    <>
      <Num n={1} t={t} c="#0a0a0a" />
      <Caida txt="ATRAER" t={t} t0={0.05} c="#0a0a0a" size={200} y={300} />
      <Sube txt="un video, cuatro reels" t={t} t0={0.7} size={56} c="#0a0a0a" x={70} y={530} />
      {!cortada && (
        <>
          <Reel x={540} y={1000} s={1.1} o={clamp(q * 3)} c="#fff" etq="EXPLICATIVO · 45 s" />
          <div style={{ position: 'absolute', left: 540 - 165 + 52, top: 1000 - 266 * 1.1 + 40, display: 'flex', gap: 8, alignItems: 'flex-end', height: 100 }}>{ondas.map((h, i) => <div key={i} style={{ width: 10, height: h, background: '#fff', borderRadius: 5 }} />)}</div>
          <div style={{ position: 'absolute', left: 120, top: 700 + corte * 600, width: 840, height: 8, background: '#fff', boxShadow: '0 0 20px #fff', opacity: corte > 0 ? 1 : 0 }} />
          <Abs x={90 + corte * 800} y={640 + corte * 560} o={corte > 0 ? 1 : 0} r={-20}><Emo size={110}>✂️</Emo></Abs>
        </>
      )}
      {cortada && [0, 1, 2, 3].map((i) => {
        const q = pr(t, ts + 0.15 + i * 0.18, 0.55, outB), x = 540 + (165 - 540 + i * 250) * q, y = 1000 + (i % 2 ? 24 : -24) * q
        return <Reel key={i} x={x} y={y} s={0.68 * (0.7 + 0.3 * q)} o={clamp(q * 3)} r={(i - 1.5) * 4 * q} c={['#fff', '#ffd1e6', '#ffe4f0', '#fff'][i]} etq={`REEL ${i + 1}`} />
      })}
      {cortada && redes.map(([n], i) => {
        const q = pr(t, ts + 1.4 + i * 0.2, 0.4, outB)
        return <Abs key={i} x={30 + i * 255} y={1330 + (1 - q) * 60} o={clamp(q * 3)} s={0.6 + 0.4 * q} style={{ width: 240 }}><div style={{ background: '#0a0a0a', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 32, padding: '16px 0', borderRadius: 40, textAlign: 'center' }}>{n}</div></Abs>
      })}
      <Abs x={640} y={420} o={pr(t, ts + 0.5, 0.3)} s={pr(t, ts + 0.5, 0.4, outB)} r={8}><T f={IMP} size={150} c="#fff" style={{ textShadow: '8px 8px 0 #0a0a0a' }}>×4</T></Abs>
    </>
  )
}

const Capturar = ({ t }) => {
  const c1 = pr(t, 0.6, 0.45, outB), dm = pr(t, 2.1, 0.45, outB), lead = pr(t, 3.2, 0.7, io3), typ = t > 1.7 && t < 2.3
  const filas = [['María G.', 'hace 2 m'], ['Carlos R.', 'hace 1 m'], ['Juan P.', 'ahora']]
  return (
    <>
      <Num n={2} t={t} c="#0a0a0a" />
      <Caida txt="CAPTURAR" t={t} t0={0.05} c="#0a0a0a" size={185} y={300} />
      <Abs x={70 - (1 - c1) * 700} y={540} o={clamp(c1 * 3)} style={{ width: 800 }}>
        <div style={{ background: '#fff', borderRadius: '40px 40px 40px 8px', padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 22, boxShadow: '10px 12px 0 rgba(0,0,0,.25)' }}>
          <div style={{ width: 80, height: 80, borderRadius: 40, background: 'linear-gradient(135deg,#ff3d8b,#ffb020)', flexShrink: 0 }} />
          <div><T f={SANS} size={26} c="#555" w={500}>@juan.p comentó</T><T f={SANS} size={52} c="#0a0a0a">{tipea('GUÍA', t, 0.9, 8)}<span style={{ opacity: Math.floor(t * 3) % 2, color: K.rosa }}>|</span> 🔥</T></div>
        </div>
      </Abs>
      <Abs x={500} y={690} o={pr(t, 1.5, 0.3)} s={pr(t, 1.5, 0.4, outB)}><T f={IMP} size={90} c="#0a0a0a">↓</T></Abs>
      <Abs x={200 + (1 - dm) * 700} y={800} o={clamp(dm * 3)} style={{ width: 810 }}>
        <div style={{ background: '#0a0a0a', borderRadius: '40px 40px 8px 40px', padding: '26px 34px', boxShadow: '10px 12px 0 rgba(255,255,255,.4)' }}>
          {typ ? <div style={{ display: 'flex', gap: 12, padding: '14px 0' }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 22, height: 22, borderRadius: 11, background: K.cian, transform: `translateY(${Math.sin(t * 10 + k) * 8}px)` }} />)}</div>
            : <><T f={SANS} size={48} c="#fff">Tu diagnóstico gratis 📄</T><T f={MONO} size={26} c={K.cian} w={400} style={{ marginTop: 8 }}>enviado por mensaje directo</T></>}
        </div>
      </Abs>
      <Abs x={70} y={1060} o={pr(t, 2.9, 0.4)} s={0.9 + 0.1 * pr(t, 2.9, 0.4, outB)} origen="left top" style={{ width: 940 }}>
        <div style={{ background: '#0a0a0a', borderRadius: 26, padding: '22px 28px', boxShadow: '10px 12px 0 rgba(255,255,255,.35)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}><T f={IMP} size={44} c={K.cian} style={{ letterSpacing: 3 }}>CRM</T><T f={MONO} size={26} c="#9aa" w={400}>leads: {String(2 + (t > 3.5 ? 1 : 0)).padStart(2, '0')}</T></div>
          {filas.map(([n, h], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderTop: '2px solid #1f2430', opacity: i < 2 ? 1 : clamp((t - 3.4) / 0.3), transform: i === 2 ? `translateX(${(1 - lead) * 500}px)` : 'none' }}>
              <div style={{ width: 22, height: 22, borderRadius: 11, background: i === 2 ? K.verde : '#475', boxShadow: i === 2 ? `0 0 16px ${K.verde}` : 'none' }} />
              <T f={MONO} size={32} c="#fff" w={400} style={{ flex: 1 }}>{n}</T><T f={MONO} size={26} c={i === 2 ? K.verde : '#789'} w={400}>{h}</T>
            </div>
          ))}
        </div>
      </Abs>
    </>
  )
}

const Convertir = ({ t }) => {
  const qs = ['¿Qué negocio tienes?', '¿Cuántos leads al mes?', '¿Qué presupuesto manejas?', '¿Cuándo quieres empezar?']
  const score = pr(t, 2.7, 0.5, outB), n = Math.round(82 * pr(t, 2.8, 0.8, out3))
  const dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D']
  return (
    <>
      <Num n={3} t={t} c="#0a0a0a" />
      <Caida txt="CONVERTIR" t={t} t0={0.05} c="#0a0a0a" size={175} y={300} />
      {qs.map((q, i) => {
        const a = pr(t, 0.7 + i * 0.4, 0.35, outB), ok = pr(t, 0.95 + i * 0.4, 0.25, outB)
        return (
          <Abs key={i} x={70 - (1 - a) * 500} y={525 + i * 92} o={clamp(a * 3)} style={{ width: 940 }}>
            <div style={{ background: '#fff', borderRadius: 40, padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 20, boxShadow: '6px 8px 0 rgba(0,0,0,.25)' }}>
              <T f={SANS} size={36} c="#0a0a0a" w={500} style={{ flex: 1 }}>{q}</T>
              <div style={{ width: 54, height: 54, borderRadius: 27, background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})` }}><T size={34} c={K.verde}>✓</T></div>
            </div>
          </Abs>
        )
      })}
      <Abs x={70} y={925} o={clamp(score * 3)} s={0.6 + 0.4 * score} origen="left center" style={{ width: 940 }}>
        <div style={{ background: '#0a0a0a', borderRadius: 30, padding: '22px 34px', display: 'flex', alignItems: 'center', gap: 28 }}>
          <T f={IMP} size={120} c={K.ambar}>{n}</T><T f={MONO} size={30} c="#9aa" w={400}>/100</T>
          <div style={{ flex: 1 }}><T f={SANS} size={34} c="#fff">Lead score</T><T size={40} c={K.ambar}>{'★'.repeat(4)}<span style={{ opacity: 0.3 }}>★</span></T></div>
          <div style={{ background: K.verde, color: '#06231a', fontFamily: SANS, fontWeight: 700, fontSize: 30, padding: '10px 20px', borderRadius: 30 }}>vale la pena</div>
        </div>
      </Abs>
      <Abs x={70} y={1170} o={pr(t, 3.3, 0.4)} style={{ width: 940 }}>
        <div style={{ background: '#fff', borderRadius: 30, padding: '18px 22px', boxShadow: '8px 10px 0 rgba(0,0,0,.25)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
            {dias.map((d, i) => <T key={d} f={MONO} size={26} c="#888" w={400} style={{ textAlign: 'center' }}>{d}</T>)}
            {Array.from({ length: 14 }, (_, i) => {
              const lleno = [1, 3, 4, 8, 10, 12].indexOf(i), on = lleno >= 0 && t > 3.5 + lleno * 0.28, hoy = i === 9
              return <div key={i} style={{ height: 66, borderRadius: 14, background: on ? ['#0a0a0a', K.rosa, K.cian, K.verde, K.vio, '#0a0a0a'][lleno] : '#efefef', transform: `scale(${on ? 1 : 0.92})`, border: hoy && t > 5.3 ? '5px solid #0a0a0a' : 'none' }} />
            })}
          </div>
        </div>
      </Abs>
      <Abs x={70} y={1480} o={pr(t, 5.0, 0.3)} s={pr(t, 5.0, 0.4, outB)} origen="left center"><div style={{ background: '#0a0a0a', color: K.ambar, fontFamily: MONO, fontSize: 32, padding: '12px 26px', borderRadius: 30 }}>● mini demo lista antes de la llamada</div></Abs>
    </>
  )
}

const Retener = ({ t }) => {
  const cx = 540, cy = 1000, R = 290
  const nodos = [['ONBOARDING', '🚀', 0.6], ['REPORTES', '📊', 1.5], ['REFERIDOS', '🤝', 2.4], ['CONTENIDO', '🎥', 3.3]]
  const ang = (i) => (-90 + i * 90) * Math.PI / 180
  const prog = clamp((t - 0.5) / 3.6), cierre = pr(t, 4.0, 0.4, outB)
  const arc = (a0, a1) => { const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1); return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}` }
  const dot = ((t - 0.5) * 0.7) % 1, da = -Math.PI / 2 + dot * Math.PI * 2
  return (
    <>
      <Num n={4} t={t} c="#0a0a0a" />
      <Caida txt="RETENER" t={t} t0={0.05} c="#0a0a0a" size={200} y={300} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(0,0,0,.14)" strokeWidth="14" />
        {nodos.map((_, i) => <path key={i} d={arc(ang(i) + 0.32, ang(i + 1) - 0.32)} pathLength="1" fill="none" stroke="#0a0a0a" strokeWidth="14" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - clamp(prog * 4 - i)} />)}
      </svg>
      {prog > 0.05 && <div style={{ position: 'absolute', left: cx + R * Math.cos(da) - 22, top: cy + R * Math.sin(da) - 22, width: 44, height: 44, borderRadius: 22, background: '#fff', border: '8px solid #0a0a0a' }} />}
      {nodos.map(([nom, e, t0], i) => {
        const q = pr(t, t0, 0.45, outB)
        return (
          <Abs key={i} x={cx + R * Math.cos(ang(i)) - 130} y={cy + R * Math.sin(ang(i)) - 80} o={clamp(q * 3)} s={0.4 + 0.6 * q} style={{ width: 260, height: 160 }}>
            <div style={{ width: 260, height: 160, background: '#0a0a0a', borderRadius: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '8px 10px 0 rgba(255,255,255,.4)' }}><Emo size={60}>{e}</Emo><T f={IMP} size={40} c="#fff" style={{ letterSpacing: 2 }}>{nom}</T></div>
          </Abs>
        )
      })}
      <Abs x={cx - 190} y={cy - 70} o={clamp(cierre * 3)} s={0.4 + 0.6 * cierre} style={{ width: 380, textAlign: 'center' }}>
        <T f={IMP} size={120} c="#fff" style={{ textShadow: '7px 7px 0 #0a0a0a' }}>∞</T><T f={SER} size={46} c="#0a0a0a" style={{ fontStyle: 'italic' }}>el ciclo se cierra</T>
      </Abs>
    </>
  )
}

const Cerebro = ({ t }) => {
  const kpis = [['LEADS', 128, '', K.vio, 0.5], ['COSTO / LEAD', 2.4, '$', K.cian, 0.9], ['CITAS', 14, '', K.ambar, 1.3]]
  const tops = [['Explicativo 1', 0.95], ['Explicativo 2', 0.62], ['Explicativo 3', 0.34]]
  const pts = Array.from({ length: 25 }, (_, i) => `${i * 36},${210 - Math.pow(i / 24, 1.6) * 190 - Math.sin(i * 1.7) * 8}`)
  const n = Math.floor(clamp((t - 1.4) / 2.4) * 24)
  return (
    <>
      <Caida txt="CEREBRO" t={t} t0={0.05} c="#fff" size={190} y={300} />
      <Abs x={70} y={520} o={pr(t, 0.4, 0.3)}><div style={{ background: K.vio, color: '#fff', fontFamily: MONO, fontSize: 24, padding: '6px 16px', borderRadius: 6 }}>DATOS DE PRUEBA</div></Abs>
      {kpis.map(([nom, v, pre, c, t0], i) => {
        const q = pr(t, t0, 0.45, outB), val = v * pr(t, t0 + 0.2, 1.2, out3)
        return (
          <Abs key={i} x={50 + i * 330} y={600 + (1 - q) * 60} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 310 }}>
            <div style={{ background: '#11141f', border: `3px solid ${c}`, borderRadius: 26, padding: '22px 20px', boxShadow: `0 0 40px ${c}44` }}>
              <T f={MONO} size={22} c="#9aa" w={400} style={{ letterSpacing: 2 }}>{nom}</T>
              <T f={IMP} size={104} c={c} style={{ marginTop: 6 }}>{pre}{v % 1 ? val.toFixed(2) : Math.round(val)}</T>
            </div>
          </Abs>
        )
      })}
      <Abs x={50} y={920} o={pr(t, 1.2, 0.4)} style={{ width: 980 }}>
        <div style={{ background: '#11141f', border: `3px solid ${K.borde ?? '#252b3f'}`, borderRadius: 26, padding: '22px 28px' }}>
          <T f={MONO} size={24} c="#9aa" w={400}>LEADS POR SEMANA</T>
          <svg width="920" height="230" viewBox="0 0 880 230" style={{ marginTop: 8 }}><polyline points={pts.slice(0, n + 1).join(' ')} fill="none" stroke={K.verde} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </Abs>
      <Abs x={50} y={1240} o={pr(t, 3.0, 0.4)} style={{ width: 980 }}>
        <div style={{ background: '#11141f', border: '3px solid #252b3f', borderRadius: 26, padding: '22px 28px' }}>
          <T f={MONO} size={24} c="#9aa" w={400} style={{ marginBottom: 12 }}>CONTENIDO QUE DEJA PLATA</T>
          {tops.map(([n, v], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 10 }}>
              <T f={MONO} size={26} c="#fff" w={400} style={{ width: 230 }}>{n}</T>
              <div style={{ flex: 1, height: 26, background: '#1b2033', borderRadius: 13, overflow: 'hidden' }}><div style={{ width: `${v * 100 * pr(t, 3.2 + i * 0.25, 0.8, out3)}%`, height: '100%', background: i === 0 ? K.verde : K.vio, borderRadius: 13 }} /></div>
              {i === 0 && <Emo size={36}>💰</Emo>}
            </div>
          ))}
        </div>
      </Abs>
    </>
  )
}

const Cierre = ({ t, dur }) => {
  const tt = Math.max(2.8, dur - 1.8), tap = pr(t, tt, 0.15) * (1 - pr(t, tt + 0.15, 0.2))
  const banda = (txt, y, dir, c, f) => <div style={{ position: 'absolute', left: 0, top: y, display: 'flex', width: 9000, transform: `translateX(${dir > 0 ? -1500 + ((t * 150) % 1500) : -((t * 150) % 1500)}px)` }}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ width: 1500, flexShrink: 0 }}><T f={f} size={74} c={c} style={{ fontStyle: f === SER ? 'italic' : 'normal', letterSpacing: 4, whiteSpace: 'nowrap' }}>{txt + '  ✦'}</T></div>)}</div>
  return (
    <>
      {banda('SEMANA POR SEMANA', 290, -1, '#fff', IMP)}
      {banda('BUILD IN PUBLIC', 395, 1, 'rgba(255,255,255,.55)', SER)}
      <Caida txt="@NICOPUERTA_30" t={t} t0={0.2} c="#fff" size={118} x={60} y={710} gap={0.07} />
      <Abs x={0} y={900} o={pr(t, 1.6, 0.4)} style={{ width: 1080, textAlign: 'center' }}><T f={SER} size={60} c="#fff" style={{ fontStyle: 'italic' }}>sígueme para ver cómo sale</T></Abs>
      <Abs x={270} y={1070} o={pr(t, 2.2, 0.4)} s={(0.7 + 0.3 * pr(t, 2.2, 0.5, outB)) * (1 - 0.08 * tap) * (1 + 0.03 * Math.sin(t * 6))}>
        <div style={{ width: 540, height: 130, borderRadius: 65, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 0 rgba(0,0,0,.3)' }}><T f={IMP} size={70} c={K.vio} style={{ letterSpacing: 3 }}>SEGUIR +</T></div>
      </Abs>
      {t > tt && Array.from({ length: 26 }, (_, i) => { const q = t - tt, a = rnd(i) * Math.PI * 2, v = 300 + rnd(i, 2) * 500; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * v * q, top: 1130 + Math.sin(a) * v * q * 0.8 + 700 * q * q, width: 18, height: 28, background: ['#fff', K.rosa, K.cian, K.ambar, K.verde][i % 5], transform: `rotate(${q * 400}deg)`, opacity: clamp(1 - q / 1.5) }} /> })}
    </>
  )
}

const ESC = { problema: Problema, sistema: Sistema, atraer: Atraer, capturar: Capturar, convertir: Convertir, retener: Retener, cerebro: Cerebro, cierre: Cierre }
const TIPOS = Object.keys(ESC)

/* ───────────── fondo, HUD, subtítulos ───────────── */
const Fondo = ({ tipo, t }) => {
  const c = BG[tipo]
  return (
    <>
      <AbsoluteFill style={{ background: c }} />
      {tipo === 'problema' && <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 62px, rgba(21,19,15,.08) 62px 64px)', backgroundPosition: `0 ${t * 4}px` }} />}
      {(tipo === 'sistema' || tipo === 'cerebro') && <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(139,92,246,.28) 3px, transparent 3.5px)', backgroundSize: '60px 60px', backgroundPosition: `${(t * 12) % 60}px ${(t * 8) % 60}px` }} />}
      {tipo === 'cierre' && <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 70%, rgba(255,255,255,.22), transparent 60%)' }} />}
      {['atraer', 'capturar', 'convertir', 'retener'].includes(tipo) && <div style={{ position: 'absolute', left: -200, top: 1200 + Math.sin(t) * 30, width: 1500, height: 1500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,.28), transparent 62%)' }} />}
    </>
  )
}

const Hud = ({ tipo, t, gi }) => {
  const fg = FG[tipo]
  return (
    <>
      <div style={{ position: 'absolute', left: 70, top: 120, zIndex: 40, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: K.rojo, opacity: Math.floor(t * 1.6) % 2 ? 0.25 : 1 }} /><T f={MONO} size={24} c={fg} w={400} style={{ letterSpacing: 4 }}>BUILD IN PUBLIC</T>
      </div>
      <div style={{ position: 'absolute', right: 70, top: 120, zIndex: 40 }}><T f={MONO} size={24} c={fg} w={400} style={{ letterSpacing: 4 }}>NIOVA.IA</T></div>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 1860, display: 'flex', gap: 8, zIndex: 40 }}>{TIPOS.map((_, i) => <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: fg, opacity: i <= gi ? 0.95 : 0.2 }} />)}</div>
    </>
  )
}

const Subs = ({ t, fr, fg, bg }) => {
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
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1640, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={64} c={fg} style={{ whiteSpace: 'nowrap' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: p.k ? '0 14px' : 0, borderRadius: 12, background: p.k ? fg : 'transparent', color: p.k ? bg : fg, opacity: t >= p.t0 - 0.03 ? 1 : 0.3 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

/* ───────────── composición ───────────── */
export const Sistema_ = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.4
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  const tipo = grupos[gi].escena?.tipo ?? 'problema'
  const Sc = ESC[tipo] ?? Problema
  const t0 = gs[gi], dur = (gs[gi + 1] ?? total) - t0, tl = t - t0
  let sac = 0
  eventos(tipo, dur).forEach(([te, k]) => { if (k === 'impact' && tl >= te && tl < te + 0.4) sac = Math.max(sac, 1 - (tl - te) / 0.4) })
  const dx = Math.sin(tl * 90) * 14 * sac, dy = Math.cos(tl * 77) * 10 * sac
  const sig = grupos[gi + 1]?.escena?.tipo
  const u = sig ? clamp((t - (gs[gi + 1] - 0.42)) / 0.42) : 0
  const [ox, oy] = ORIGEN[tipo]
  const r = 2600 * out3(u)
  return (
    <AbsoluteFill style={{ background: BG[tipo], overflow: 'hidden' }}>
      <Fondo tipo={tipo} t={t} />
      <Hud tipo={tipo} t={t} gi={gi} />
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${dx}px, ${dy}px) scale(${1 + 0.025 * clamp(tl / dur)})`, transformOrigin: '50% 50%' }}><Sc t={tl} dur={dur} /></div>
      {u > 0 && <div style={{ position: 'absolute', left: ox - r, top: oy - r, width: r * 2, height: r * 2, borderRadius: '50%', background: BG[sig], zIndex: 50 }} />}
      <Subs t={t} fr={frases} fg={FG[u > 0.55 ? sig : tipo]} bg={BG[u > 0.55 ? sig : tipo]} />
    </AbsoluteFill>
  )
}
