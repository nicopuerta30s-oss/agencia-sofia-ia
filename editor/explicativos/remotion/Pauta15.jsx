// Diseño «pauta15» (NIOVA · Solar 2 «El recibo de las 9 de la noche» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos sobre TU video: la pared blanca se vuelve NOCHE (cielo oscuro con estrellas) con pantalla de bloqueo y notificaciones que vibran; el reloj salta a «mañana»,
// tres instaladores responden primero, y con «imagina» amanece: estimado de ahorro, visita agendada y reloj de 24 h. CTA como botón de WhatsApp.
// Retención: banner «9:04 p. m. — Nuevo mensaje» en el segundo 0 con vibración, cuenta de tiempo que corre, sello «YA PERDISTE», cambio noche→día, tap animado en el botón.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta15.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const C = { noche: '#070b20', noche2: '#0f1840', wa: '#25d366', wad: '#128c4a', amb: '#ffb300', rojo: '#ff4d5e', bla: '#fff', gri: '#9aa6d1', card: 'rgba(22,30,72,.93)' }
const SO = "'Sora', 'Helvetica Neue', sans-serif"
const MO = "'Space Mono', 'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta15'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Sora', `url(${staticFile('Sora.ttf')})`, { weight: '100 800' }),
      new FontFace('Space Mono', `url(${staticFile('SpaceMono.ttf')})`),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = SO, size = 40, c = C.bla, w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.4) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.1) => clamp((t - t0) / d)
const Capa = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.25), o = 1 - pr(t, b - 0.16, 0.16)
  return <div style={{ position: 'absolute', inset: 0, opacity: Math.min(i, o), zIndex: 8 }}>{children}</div>
}
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.6, children, style }) => (t < t0 ? null : (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>
))

/* ───── cielo: noche → amanecer sobre la pared ───── */
const Cielo = ({ t, W }) => {
  const k = clamp((t - W[5].ima) / 1.3)
  const mask = 'linear-gradient(#000 0%, #000 62%, transparent 100%)'
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 830, zIndex: 1, WebkitMaskImage: mask, maskImage: mask }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(${C.noche}, ${C.noche2})`, opacity: (1 - k) * 0.97 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(#ff8a4c, #ffc27a 55%, #ffe9c2)', opacity: k * 0.93 }} />
      {Array.from({ length: 34 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1060 + 10, top: rnd(i, 2) * 560 + 10, width: 3 + rnd(i, 3) * 4, height: 3 + rnd(i, 3) * 4, borderRadius: '50%', background: '#fff', opacity: (1 - k) * (0.3 + 0.7 * Math.pow(Math.sin(t * 2 + i), 2)) }} />)}
      <div style={{ position: 'absolute', left: 900, top: 300, width: 90, height: 90, borderRadius: '50%', background: '#f4f1d8', boxShadow: 'inset -18px -6px 0 #d9d5b0, 0 0 40px rgba(244,241,216,.5)', opacity: 1 - k }} />
      <div style={{ position: 'absolute', left: 890, top: 292, width: 110, height: 110, borderRadius: '50%', background: '#fff3b0', boxShadow: '0 0 70px 30px rgba(255,200,80,.8)', opacity: k, transform: `scale(${0.7 + 0.3 * k})` }} />
    </div>
  )
}

/* ───── reloj de la pantalla de bloqueo (corre cuando dice «mañana») ───── */
const reloj = (t, W) => {
  const a = W[3].man + 0.15, b = W[3].per - 0.25
  let min = 21 * 60 + 4
  if (t >= a) min = lerp(min, 24 * 60 + 8 * 60, out3(clamp((t - a) / (b - a))))
  const m = Math.floor(min) % 1440, hh = Math.floor(m / 60), mm = m % 60
  const am = hh < 12, h12 = hh % 12 === 0 ? 12 : hh % 12
  return { txt: `${h12}:${String(mm).padStart(2, '0')}`, ap: am ? 'a. m.' : 'p. m.' }
}
const Reloj = ({ t, W, a, b }) => {
  if (t < a || t > b) return null
  const r = reloj(t, W), q = pp(t, a, 0.4), o = 1 - pr(t, b - 0.2, 0.2)
  const vib = t < a + 0.5 ? Math.sin(t * 90) * 7 * Math.exp(-(t - a) * 5) : 0
  const tarde = t >= W[3].man + 0.15
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 262, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 14, opacity: Math.min(q, o), transform: `translate(${vib}px, ${(1 - q) * -40}px)`, zIndex: 20 }}>
      <Tx size={118} w={300} style={{ letterSpacing: -2, color: tarde && r.ap === 'a. m.' ? C.amb : '#fff' }}>{r.txt}</Tx>
      <Tx f={MO} size={34} c={C.gri} w={400}>{r.ap}</Tx>
    </div>
  )
}

/* ───── notificación estilo iOS ───── */
const Notif = ({ t, t0, y, ic = '💬', icBg = C.wa, titulo, cuerpo, hora = 'ahora', x = 50, w = 980, h = 116, vib = true, borde }) => {
  if (t < t0) return null
  const q = pp(t, t0, 0.45), v = vib ? Math.sin((t - t0) * 80) * 6 * Math.exp(-(t - t0) * 6) : 0
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0, 0.08), transform: `translate(${v}px, ${(1 - q) * -90}px) scale(${0.94 + 0.06 * q})`, background: C.card, border: `2px solid ${borde ?? 'rgba(255,255,255,.22)'}`, borderRadius: 30, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', boxShadow: '0 14px 34px rgba(0,0,0,.45)' }}>
      <div style={{ width: 70, height: 70, borderRadius: 18, background: icBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Emo size={40}>{ic}</Emo></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><Tx size={28} w={700}>{titulo}</Tx><Tx f={MO} size={22} c={C.gri} w={400}>{hora}</Tx></div>
        <Tx size={28} c="#dfe5ff" w={400} style={{ marginTop: 5 }}>{cuerpo}</Tx>
      </div>
    </div>
  )
}

/* ───── escenas ───── */
const E0 = ({ t, W }) => (
  <>
    {/* banner del segundo 0 */}
    {t < W[0].rec + 0.2 && <div style={{ position: 'absolute', left: 0, width: 1080, top: 392, display: 'flex', justifyContent: 'center', opacity: op(t, 0.05) * (1 - pr(t, W[0].rec - 0.15, 0.15)), transform: `translate(${Math.sin(t * 90) * 8 * Math.exp(-t * 4)}px, ${(1 - pp(t, 0.05, 0.35)) * -60}px)`, zIndex: 10 }}>
      <div style={{ background: C.wa, borderRadius: 36, padding: '12px 36px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 0 40px rgba(37,211,102,.55)' }}><Emo size={40}>💬</Emo><Tx size={40} c={C.noche} w={800}>9:04 p. m. — Nuevo mensaje</Tx></div>
    </div>}
    <Notif t={t} t0={W[0].rec - 0.1} y={398} titulo="Cliente nuevo" cuerpo="📷 recibo_de_luz.jpg" />
  </>
)
const E1 = ({ t, W }) => (
  <>
    <Notif t={0} t0={-1} y={398} titulo="Cliente nuevo" cuerpo="📷 recibo_de_luz.jpg" vib={false} />
    <Notif t={t} t0={W[1].cob - 0.15} y={530} titulo="Cliente nuevo" cuerpo="Hola, ¿cuánto cobras por la instalación solar?" h={128} />
    <Pop t={t} t0={W[1].sol} x={640} y={690} w={380} h={60} rot={-3}><div style={{ background: C.amb, borderRadius: 30, padding: '6px 22px', textAlign: 'center' }}><Tx size={30} c={C.noche} w={800}>⏱ SIN RESPONDER…</Tx></div></Pop>
  </>
)
const E2 = ({ t, W, a }) => (
  <>
    <Notif t={0} t0={-1} y={398} titulo="Cliente nuevo" cuerpo="Hola, ¿cuánto cobras por la instalación solar?" h={128} vib={false} />
    <Pop t={t} t0={W[2].qui - 0.05} x={0} y={560} w={1080} h={140} from={0.8}><Tx size={84} w={800} style={{ textAlign: 'center', textShadow: `0 0 30px ${C.wa}` }}>¿QUIÉN LE <span style={{ color: C.wa }}>RESPONDE</span>?</Tx></Pop>
    <div style={{ position: 'absolute', left: 60, top: 690, display: 'flex', gap: 10, opacity: op(t, W[2].res) }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: C.gri, opacity: 0.3 + 0.7 * Math.abs(Math.sin(t * 7 - i * 0.9)) }} />)}</div>
  </>
)
const E3 = ({ t, W }) => {
  const frase = 'Mañana le respondo 🙏'
  const n = Math.max(0, Math.min(frase.length, Math.floor((t - W[3].man) * 14)))
  return (
    <>
      <Notif t={0} t0={-1} y={398} titulo="Cliente nuevo" cuerpo="Hola, ¿cuánto cobras por la instalación solar?" h={128} vib={false} />
      {t >= W[3].man - 0.05 && <div style={{ position: 'absolute', right: 50, top: 548, maxWidth: 700, background: C.wad, borderRadius: '30px 30px 6px 30px', padding: '16px 28px', boxShadow: '0 12px 26px rgba(0,0,0,.4)' }}><Tx size={40} w={600}>{frase.slice(0, n)}<span style={{ opacity: Math.floor(t * 4) % 2 ? 0 : 1 }}>|</span></Tx></div>}
      {t >= W[3].per && <Pop t={t} t0={W[3].per - 0.03} x={150} y={640} w={780} h={120} rot={-5} from={1.5}><div style={{ border: `8px solid ${C.rojo}`, borderRadius: 24, background: 'rgba(255,77,94,.16)', textAlign: 'center', padding: '4px 0', transform: `scale(${1 + 0.08 * Math.exp(-(t - W[3].per) * 7)})` }}><Tx size={84} c={C.rojo} w={800}>YA PERDISTE</Tx></div></Pop>}
    </>
  )
}
const E4 = ({ t, W }) => {
  const rows = [[W[4].tre, 'Instalador 1', 380], [W[4].ins, 'Instalador 2', 490], [W[4].mas, 'Instalador 3', 600]]
  return (
    <>
      <Pop t={t} t0={W[4].rec} x={640} y={262} w={380} h={90} rot={4}><div style={{ background: C.card, border: '2px solid rgba(255,255,255,.25)', borderRadius: 22, padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 12 }}><Emo size={44}>📷</Emo><Tx f={MO} size={24} c={C.gri} w={400}>el mismo recibo →</Tx></div></Pop>
      {rows.map(([t0, nom, y]) => <Notif key={nom} t={t} t0={t0 - 0.05} y={y} ic="👷" icBg="#34407a" titulo={nom} cuerpo="✅ ¡Hola! Te cotizo ahora mismo" hora="9:05 p. m." h={98} borde={C.wa} />)}
      {t >= W[4].mas + 0.15 && <Pop t={t} t0={W[4].mas + 0.15} x={780} y={655} w={240} h={100} rot={-6} from={0.3}><div style={{ background: C.rojo, borderRadius: 26, textAlign: 'center', padding: '4px 0', boxShadow: '0 12px 30px rgba(0,0,0,.4)' }}><Tx size={78} w={800}>×3</Tx></div></Pop>}
    </>
  )
}
const E5 = ({ t, W, a }) => {
  const b1 = pp(t, W[5].est, 0.7), b2 = pp(t, W[5].aho - 0.1, 0.7)
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={50} y={376} w={980} h={330}>
        <div style={{ height: 330, background: '#fff', borderRadius: 34, boxShadow: '0 16px 38px rgba(0,0,0,.35)', padding: '22px 30px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><div style={{ width: 52, height: 52, borderRadius: 14, background: C.wa, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={30}>⚡</Emo></div><Tx size={32} c={C.noche} w={800}>Tu estimado de ahorro está listo</Tx></div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 80, marginTop: 14, height: 200 }}>
            <div style={{ textAlign: 'center' }}><div style={{ width: 150, height: 170 * b1, background: C.rojo, borderRadius: '14px 14px 0 0' }} /><Tx f={MO} size={22} c="#44507a" w={400} style={{ marginTop: 6 }}>RECIBO ACTUAL</Tx></div>
            <Emo size={70} style={{ opacity: b2, marginBottom: 60 }}>➜</Emo>
            <div style={{ textAlign: 'center' }}><div style={{ width: 150, height: 170 * 0.35 * b2 + 8, background: C.wa, borderRadius: '14px 14px 0 0' }} /><Tx f={MO} size={22} c="#44507a" w={400} style={{ marginTop: 6 }}>CON PANELES</Tx></div>
          </div>
        </div>
      </Pop>
    </>
  )
}
const E6 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a - 1} x={50} y={376} w={470} h={300}>
      <div style={{ height: 300, background: '#fff', borderRadius: 30, padding: 20, boxSizing: 'border-box', boxShadow: '0 16px 38px rgba(0,0,0,.35)' }}><Tx size={26} c={C.noche} w={800}>⚡ Estimado de ahorro</Tx>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 26, justifyContent: 'center', height: 190, marginTop: 8 }}><div style={{ width: 100, height: 160, background: C.rojo, borderRadius: '10px 10px 0 0' }} /><div style={{ width: 100, height: 56, background: C.wa, borderRadius: '10px 10px 0 0' }} /></div></div>
    </Pop>
    <Pop t={t} t0={W[6].age - 0.1} x={560} y={376} w={470} h={300} rot={1.5}>
      <div style={{ height: 300, background: C.card, border: `3px solid ${C.wa}`, borderRadius: 30, padding: 22, boxSizing: 'border-box', boxShadow: `0 0 36px rgba(37,211,102,.4)` }}>
        <Emo size={70}>📅</Emo><Tx size={34} w={800} style={{ marginTop: 8 }}>Visita técnica</Tx>
        <div style={{ display: 'inline-block', marginTop: 12, background: C.wa, borderRadius: 18, padding: '6px 18px' }}><Tx size={30} c={C.noche} w={800}>AGENDADA ✓</Tx></div>
        <Tx f={MO} size={24} c={C.gri} w={400} style={{ marginTop: 14 }}>mañana · 10:00 a. m.</Tx>
      </div>
    </Pop>
    <Pop t={t} t0={W[6].ded - 0.1} x={200} y={690} w={680} h={70} rot={-2}><div style={{ background: C.amb, borderRadius: 35, textAlign: 'center', padding: '8px 0' }}><Tx size={34} c={C.noche} w={800}>🚫👆 SIN MOVER UN DEDO</Tx></div></Pop>
  </>
)
const E7 = ({ t, W, a }) => {
  const ang = 360 * clamp((t - W[7].wha) / (W[7].hor + 1.0 - W[7].wha)), R = 130, cx = 540, cy = 520
  return (
    <>
      <svg width="1080" height="440" viewBox="0 0 1080 440" style={{ position: 'absolute', left: 0, top: 360 }}>
        <circle cx={cx} cy={160} r={R} fill="rgba(22,30,72,.9)" stroke="#34407a" strokeWidth="14" />
        <circle cx={cx} cy={160} r={R} fill="none" stroke={C.wa} strokeWidth="14" strokeDasharray={`${(ang / 360) * 2 * Math.PI * R} ${2 * Math.PI * R}`} transform={`rotate(-90 ${cx} 160)`} strokeLinecap="round" />
        {Array.from({ length: 24 }, (_, i) => { const a2 = (i / 24) * Math.PI * 2; return <line key={i} x1={cx + (R - 26) * Math.sin(a2)} y1={160 - (R - 26) * Math.cos(a2)} x2={cx + (R - 12) * Math.sin(a2)} y2={160 - (R - 12) * Math.cos(a2)} stroke={i % 6 === 0 ? '#fff' : '#5b69a8'} strokeWidth={i % 6 === 0 ? 5 : 3} /> })}
        <line x1={cx} y1="160" x2={cx + (R - 40) * Math.sin((ang * Math.PI) / 180)} y2={160 - (R - 40) * Math.cos((ang * Math.PI) / 180)} stroke={C.amb} strokeWidth="8" strokeLinecap="round" />
        <circle cx={cx} cy="160" r="12" fill={C.amb} />
      </svg>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 488, textAlign: 'center', opacity: op(t, W[7].v24 - 0.1) }}><Tx size={64} w={800} style={{ transform: `scale(${1 + 0.12 * Math.exp(-(t - W[7].v24) * 7)})` }}>24H</Tx></div>
      {Array.from({ length: 6 }, (_, i) => { const d = ((t - W[7].wha) * 0.8 + i / 6) % 1, sd = i % 2 ? 1 : -1; return t >= W[7].wha ? <div key={i} style={{ position: 'absolute', left: 540 + sd * (230 + rnd(i) * 160), top: 440 - d * 120 + rnd(i, 2) * 90, opacity: 1 - d }}><Emo size={50}>💬</Emo></div> : null })}
      <Pop t={t} t0={W[7].wha - 0.1} x={290} y={678} w={500} h={50}><div style={{ background: C.wa, borderRadius: 28, textAlign: 'center', padding: '6px 0' }}><Tx size={30} c={C.noche} w={800}>WHATSAPP · ATENDIENDO 24/7</Tx></div></Pop>
    </>
  )
}
const E8 = ({ t, W, a }) => {
  const tap = clamp((t - (W[8].bot + 0.6)) / 0.4), pul = 1 + 0.03 * Math.sin(t * 7)
  return (
    <>
      <Pop t={t} t0={W[8].bot - 0.1} x={60} y={380} w={960} h={140}><div style={{ height: 140, background: C.wa, borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, boxShadow: '0 0 50px rgba(37,211,102,.6)', transform: `scale(${pul})` }}><Emo size={60}>💬</Emo><Tx size={52} c={C.noche} w={800}>DIAGNÓSTICO GRATIS</Tx></div></Pop>
      {t >= W[8].bot + 0.6 && <div style={{ position: 'absolute', left: 740, top: 450 + (1 - tap) * 90, opacity: tap, zIndex: 3 }}><Emo size={110} style={{ transform: `rotate(-20deg) scale(${1 - 0.15 * Math.exp(-((t - W[8].bot - 1.0)) * 4) * (t > W[8].bot + 1.0 ? 1 : 0)})` }}>👆</Emo></div>}
      <Pop t={t} t0={W[8].lla - 0.1} x={60} y={550} w={440} h={80} rot={-1.5}><div style={{ background: C.card, border: `2px solid ${C.wa}`, borderRadius: 40, textAlign: 'center', padding: '14px 0' }}><Tx size={34} w={800}>3 PREGUNTAS</Tx></div></Pop>
      <Pop t={t} t0={W[8].gra - 0.1} x={540} y={550} w={480} h={80} rot={1.5}><div style={{ background: C.amb, borderRadius: 40, textAlign: 'center', padding: '14px 0', transform: `scale(${1 + 0.08 * Math.exp(-(t - W[8].gra) * 7)})` }}><Tx size={34} c={C.noche} w={800}>LLAMADA GRATUITA</Tx></div></Pop>
    </>
  )
}
const Flecha = ({ t, a }) => {
  if (t < a) return null
  return <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500 + Math.abs(Math.sin(t * 6)) * 26, textAlign: 'center', opacity: pr(t, a, 0.3), zIndex: 30 }}><Emo size={120}>👇</Emo></div>
}

/* ───── subtítulos ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 16 || (/[,:.?!»]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.12))
  const limpio = (w) => w.replace(/[¿¡«»"]/g, '').replace(/[,.?!:»]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(80, Math.floor((1000 - z.p.length * 50) / (chars * 0.66)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: SO, fontWeight: 800, fontSize: fs, lineHeight: 1, color: act ? C.noche : '#fff', background: act ? C.wa : 'transparent', borderRadius: 16, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.75)', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta15 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => (i === 0 ? 0 : S[i] - 0.04)
  const fin = (i) => (i < 8 ? S[i + 1] - 0.04 : En[8] + 0.5)
  const choques = [W[3].per, W[4].mas, W[5].aho, W[6].ded, W[7].v24, W[8].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <Cielo t={t} W={W} />
          <Reloj t={t} W={W} a={0.05} b={S[4] - 0.04} />
          <Capa t={t} a={ini(0)} b={fin(0)}><E0 t={t} W={W} /></Capa>
          <Capa t={t} a={ini(1)} b={fin(1)}><E1 t={t} W={W} /></Capa>
          <Capa t={t} a={ini(2)} b={fin(2)}><E2 t={t} W={W} a={ini(2)} /></Capa>
          <Capa t={t} a={ini(3)} b={fin(3)}><E3 t={t} W={W} /></Capa>
          <Capa t={t} a={ini(4)} b={fin(4)}><E4 t={t} W={W} /></Capa>
          <Capa t={t} a={ini(5)} b={fin(5)}><E5 t={t} W={W} a={ini(5)} /></Capa>
          <Capa t={t} a={ini(6)} b={fin(6)}><E6 t={t} W={W} a={ini(6)} /></Capa>
          <Capa t={t} a={ini(7)} b={fin(7)}><E7 t={t} W={W} a={ini(7)} /></Capa>
          <Capa t={t} a={ini(8)} b={fin(8)}><E8 t={t} W={W} a={ini(8)} /></Capa>
          <Flecha t={t} a={W[8].bot - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
