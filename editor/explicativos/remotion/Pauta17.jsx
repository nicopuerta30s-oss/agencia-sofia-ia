// Diseño «pauta17» (NIOVA · Solar 4 «El dueño que hace todo» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos sobre TU video: la pared blanca se vuelve una pantalla ARCADE (neón magenta/cian sobre fondo morado oscuro con líneas de escaneo).
// Retención: «ELIGE TU PERSONAJE» con Vendedor · Técnico · Secretaria · Dueño cae de golpe en el segundo 0 y se van encendiendo al nombrarlos (el dueño es los 4);
// barras de vida de 4 clientes que se enfrían, habilidades que se desbloquean (responder, agendar, seguimiento), «LEVEL UP» de la agencia, el dueño enfocado en VENDER y «PRESS START» como CTA.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta17.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const C = { fon: '#150a33', fon2: '#0c0522', mag: '#ff2e97', cia: '#19e3ff', lim: '#b6ff3b', oro: '#ffd23f', roj: '#ff4d5e', bla: '#fff', mor: '#2a1566', gri: '#9a8fc9' }
const BU = "'Bungee', 'Arial Black', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta17'))
  React.useEffect(() => {
    const caras = [new FontFace('Bungee', `url(${staticFile('Bungee.ttf')})`), new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = BU, size = 40, c = C.bla, style, children }) => <div style={{ fontFamily: f, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.35) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.08) => clamp((t - t0) / d)
const neon = (c, r = 18) => `0 0 ${r}px ${c}, 0 0 ${r * 2}px ${c}66`
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.3, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)

/* ───── pantalla arcade ───── */
const PX = 40, PY = 262, PW = 1000, PH = 506
const Pantalla = ({ t, children }) => (
  <div style={{ position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 30, overflow: 'hidden', background: `radial-gradient(ellipse at 50% 0%, ${C.mor}, ${C.fon} 55%, ${C.fon2})`, border: `6px solid ${C.mag}`, boxSizing: 'border-box', boxShadow: `${neon(C.mag, 14)}, 0 18px 40px rgba(0,0,0,.4)`, zIndex: 4 }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 50%, transparent 50%)', backgroundSize: '100% 6px', zIndex: 30, pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: (t * 90) % 620 - 60, height: 60, background: 'linear-gradient(transparent, rgba(25,227,255,.08), transparent)', zIndex: 31 }} />
    {children}
  </div>
)
// fase con transición glitch
const Fase = ({ t, a, b, children }) => {
  if (t < a - 0.02 || t > b + 0.02) return null
  const i = clamp((t - a) / 0.2), o = clamp((b - t) / 0.18)
  const g = Math.max(1 - i, 1 - o)
  return <div style={{ position: 'absolute', inset: 0, opacity: Math.min(i, o) > 0.3 ? 1 : 0.5, transform: `translateX(${Math.sin(t * 120) * 22 * g}px)`, filter: g > 0.05 ? `hue-rotate(${g * 60}deg)` : 'none' }}>{children}</div>
}
const Cab = ({ t, txt, c = C.cia }) => <Tx size={34} c={c} style={{ position: 'absolute', left: 0, width: PW, top: 14, textAlign: 'center', textShadow: neon(c, 10), opacity: 0.75 + 0.25 * Math.sin(t * 8) }}>{txt}</Tx>

/* ───── F0: elige tu personaje ───── */
const ROLES = [['VENDEDOR', '💼', C.cia], ['TÉCNICO', '🔧', C.lim], ['SECRETARIA', '📞', C.mag], ['DUEÑO', '👑', C.oro]]
const F0 = ({ t, W }) => {
  const enc = [W[0].ven, W[0].tec, W[0].wha, W[0].due] // cuándo se «enciende» cada rol (dueño: al decir dueño se marca P1 y al final los 4)
  const todos = t >= W[0].cot
  const cur = t < W[0].due ? -1 : t < W[0].ven ? 3 : t < W[0].tec ? 0 : t < W[0].wha ? 1 : t < W[0].cot ? 2 : 0
  return (
    <>
      <Cab t={t} txt="▶ ELIGE TU PERSONAJE" />
      {ROLES.map(([n, ic, col], i) => {
        const t0 = 0.12 + i * 0.2, q = pp(t, t0, 0.4)
        const on = i === 3 ? t >= W[0].due : t >= enc[i], sel = cur === i
        return (
          <div key={n} style={{ position: 'absolute', left: 20 + i * 246, top: 80 + (1 - q) * -120, width: 210, height: 290, opacity: op(t, t0), transform: `scale(${(sel ? 1.06 : 1)}) rotate(${(1 - q) * (i % 2 ? 8 : -8)}deg)` }}>
            <div style={{ width: 210, height: 290, borderRadius: 22, background: on ? `linear-gradient(${col}33, ${C.fon2})` : '#1c0f45', border: `5px solid ${on ? col : '#4a3a8f'}`, boxSizing: 'border-box', boxShadow: on ? neon(col, 16) : 'none', textAlign: 'center', paddingTop: 26 }}>
              <Emo size={104} style={{ filter: on ? 'none' : 'grayscale(.9) brightness(.7)' }}>{ic}</Emo>
              <Tx size={n.length > 7 ? 25 : 31} c={on ? col : C.gri} style={{ marginTop: 14 }}>{n}</Tx>
              <div style={{ margin: '18px auto 0', width: 150, height: 14, borderRadius: 7, background: '#0c0522', border: `2px solid ${on ? col : '#4a3a8f'}`, overflow: 'hidden' }}><div style={{ width: on ? '100%' : '0%', height: '100%', background: col }} /></div>
              {on && <Tx f={MO} size={20} c={col} style={{ marginTop: 8 }}>{i === 3 ? 'P1 · TÚ' : '+1 TRABAJO'}</Tx>}
            </div>
            {sel && <Emo size={58} style={{ position: 'absolute', left: 78, top: 258, transform: `translateY(${Math.sin(t * 12) * 6}px)` }}>👆</Emo>}
          </div>
        )
      })}
      {todos && <Pop t={t} t0={W[0].cot + 0.15} x={150} y={400} w={700} h={80} from={0.5}><div style={{ background: C.oro, borderRadius: 40, textAlign: 'center', padding: '10px 0', boxShadow: neon(C.oro, 14), transform: `scale(${1 + 0.05 * Math.sin(t * 9)})` }}><Tx size={42} c={C.fon2}>👑 = 4 TRABAJOS</Tx></div></Pop>}
    </>
  )
}
/* ───── F1: el techo y los clientes que se enfrían ───── */
const F1 = ({ t, W, a }) => {
  const drain = clamp((t - W[1].enf) / 0.9)
  return (
    <>
      <Cab t={t} txt="NIVEL 2 · EL TECHO" c={C.lim} />
      <Pop t={t} t0={W[1].tec - 0.1} x={20} y={90} w={320} h={380}>
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <Emo size={190} style={{ position: 'absolute', left: 60, top: 150 }}>🏠</Emo>
          <Emo size={100} style={{ position: 'absolute', left: 105, top: 60 }}>👷</Emo>
          {t >= W[1].ins && <Emo size={64} style={{ position: 'absolute', left: 200, top: 64 + Math.abs(Math.sin(t * 9)) * 16, transform: `rotate(${-30 + Math.sin(t * 9) * 25}deg)` }}>🔨</Emo>}
          <Tx f={MO} size={24} c={C.lim} style={{ position: 'absolute', left: 0, width: 320, top: 345 }}>TÚ · INSTALANDO</Tx>
        </div>
      </Pop>
      {[0, 1, 2, 3].map((i) => {
        const t0 = W[1].cua + i * 0.18
        const hp = 1 - drain * (0.9 + i * 0.01)
        const col = drain > 0.15 ? `hsl(${lerp(150, 190, drain)} 90% 55%)` : C.lim
        return (
          <Pop key={i} t={t} t0={t0} x={360} y={92 + i * 92} w={620} h={78} from={0.6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, height: 78, background: '#1c0f45', border: `4px solid ${drain > 0.3 ? C.cia : '#4a3a8f'}`, borderRadius: 18, padding: '0 16px', boxSizing: 'border-box', boxShadow: drain > 0.3 ? neon(C.cia, 8) : 'none' }}>
              <Emo size={40}>{drain > 0.5 ? '🥶' : '💬'}</Emo>
              <div style={{ flex: 1 }}>
                <Tx f={MO} size={22} c="#fff">CLIENTE {i + 1}</Tx>
                <div style={{ marginTop: 6, height: 18, background: '#0c0522', borderRadius: 9, overflow: 'hidden', border: '2px solid #4a3a8f' }}><div style={{ width: `${Math.max(6, hp * 100)}%`, height: '100%', background: col }} /></div>
              </div>
              {drain > 0.6 && <Emo size={34}>❄️</Emo>}
            </div>
          </Pop>
        )
      })}
      {t >= W[1].enf + 0.5 && <Pop t={t} t0={W[1].enf + 0.5} x={380} y={455} w={580} h={46} from={0.6}><Tx size={32} c={C.roj} style={{ textAlign: 'center', textShadow: neon(C.roj, 10), opacity: Math.floor(t * 5) % 2 ? 1 : 0.5 }}>¡SE ENFRÍAN!</Tx></Pop>}
      {t >= W[1].wha && <Pop t={t} t0={W[1].wha} x={250} y={110} w={80} h={80} from={0.2}><div style={{ background: C.roj, borderRadius: 40, textAlign: 'center', padding: '12px 0', boxShadow: neon(C.roj, 10) }}><Tx size={36}>+4</Tx></div></Pop>}
    </>
  )
}
/* ───── F2: ni más horas ni más esfuerzo: habilidades que se desbloquean ───── */
const F2 = ({ t, W, a }) => {
  const sk = [[W[2].res, '💬', 'RESPONDER', C.cia, 20], [W[2].age, '📅', 'AGENDAR VISITAS', C.lim, 345], [W[2].seg, '🔁', 'SEGUIMIENTO', C.mag, 670]]
  return (
    <>
      <Cab t={t} txt="MODO AUTOMÁTICO" c={C.mag} />
      <Pop t={t} t0={a + 0.15} x={20} y={82} w={300} h={190}>
        <div style={{ position: 'relative', height: 190, background: '#1c0f45', border: `4px solid ${t >= W[2].hor ? C.roj : '#4a3a8f'}`, borderRadius: 20, textAlign: 'center', paddingTop: 20, boxSizing: 'border-box' }}>
          <Emo size={80}>⏰</Emo><Tx size={34} c="#fff" style={{ marginTop: 8 }}>MÁS HORAS</Tx>
          {t >= W[2].hor && <svg width="300" height="190" style={{ position: 'absolute', left: -4, top: -4 }}><path d="M26 26 L270 160 M270 26 L26 160" stroke={C.roj} strokeWidth="14" strokeLinecap="round" strokeDasharray="1" pathLength="1" strokeDashoffset={1 - clamp((t - W[2].hor) / 0.25)} /></svg>}
        </div>
      </Pop>
      <Pop t={t} t0={W[2].rep - 0.1} x={350} y={82} w={630} h={190}>
        <div style={{ height: 190, background: '#1c0f45', border: `4px solid ${C.cia}`, borderRadius: 20, boxShadow: neon(C.cia, 8), boxSizing: 'border-box', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 22 }}>
          <Emo size={92} style={{ transform: `rotate(${(t - W[2].rep) * 220}deg)`, transformOrigin: '50% 50%' }}>🔁</Emo>
          <div><Tx size={36} c={C.cia}>LO REPETITIVO</Tx>
            {t >= W[2].solo ? <Tx size={44} c={C.lim} style={{ marginTop: 8, textShadow: neon(C.lim, 8), transform: `scale(${1 + 0.1 * Math.exp(-(t - W[2].solo) * 8)})`, transformOrigin: 'left' }}>🤖 SE HACE SOLO</Tx> : <Tx size={32} c={C.gri} style={{ marginTop: 8 }}>… ∞</Tx>}
          </div>
        </div>
      </Pop>
      {sk.map(([t0, ic, nom, col, x]) => (
        <Pop key={nom} t={t} t0={t0 - 0.05} x={x} y={300} w={310} h={190}>
          <div style={{ height: 190, background: `linear-gradient(${col}2e, #150a33)`, border: `5px solid ${col}`, borderRadius: 22, boxShadow: neon(col, 14), boxSizing: 'border-box', textAlign: 'center', paddingTop: 16, transform: `scale(${1 + 0.06 * Math.exp(-(t - t0) * 8)})` }}>
            <Emo size={72}>{ic}</Emo><Tx size={nom.length > 11 ? 24 : 30} c={col} style={{ marginTop: 8 }}>{nom}</Tx>
            <div style={{ display: 'inline-block', marginTop: 10, background: col, borderRadius: 14, padding: '2px 14px' }}><Tx f={MO} size={22} c={C.fon2}>AUTO ✓ UNLOCKED</Tx></div>
          </div>
        </Pop>
      ))}
    </>
  )
}
/* ───── F3: level up de la agencia ───── */
const F3 = ({ t, W, a }) => {
  const q = pp(t, a + 0.05, 0.45)
  return (
    <>
      <div style={{ position: 'absolute', left: 90, top: 70, width: 820, height: 230, background: `linear-gradient(135deg, ${C.mag}, ${C.oro})`, clipPath: 'polygon(0 20%, 12% 0, 25% 18%, 38% 0, 50% 16%, 62% 0, 75% 18%, 88% 0, 100% 20%, 92% 50%, 100% 80%, 88% 100%, 75% 82%, 62% 100%, 50% 84%, 38% 100%, 25% 82%, 12% 100%, 0 80%, 8% 50%)', transform: `scale(${0.4 + 0.6 * q}) rotate(${(1 - q) * 20}deg)`, opacity: clamp(q * 3), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Tx size={96} c={C.fon2} style={{ transform: `scale(${1 + 0.05 * Math.sin(t * 10)})` }}>LEVEL UP!</Tx>
      </div>
      {[0, 1, 2].map((i) => <Pop key={i} t={t} t0={W[3].con + i * 0.22} x={120 + i * 290} y={330} w={120} h={90} from={0.2}><Emo size={80} style={{ transform: `translateY(${-i * 8}px)` }}>🧱</Emo></Pop>)}
      <Pop t={t} t0={W[3].age - 0.1} x={140} y={390} w={720} h={90} rot={-2}><div style={{ background: C.cia, borderRadius: 45, textAlign: 'center', padding: '12px 0', boxShadow: neon(C.cia, 14) }}><Tx size={40} c={C.fon2}>🤖 AGENCIA DE IA · NIOVA.IA</Tx></div></Pop>
    </>
  )
}
/* ───── F4: el dueño se enfoca en vender ───── */
const F4 = ({ t, W, a }) => {
  const auto = [[W[4].aut, 'RESPONDER'], [W[4].aut + 0.22, 'AGENDAR'], [W[4].aut + 0.44, 'SEGUIMIENTO']]
  const foco = clamp((t - W[4].enf) / 1.2)
  const ven = t >= W[4].ven
  return (
    <>
      <Cab t={t} txt="▶ TÚ, EL DUEÑO" c={C.oro} />
      {auto.map(([t0, n], i) => <Pop key={n} t={t} t0={t0} x={20} y={84 + i * 112} w={310} h={96} from={0.5}><div style={{ height: 96, background: '#1c0f45', border: `4px solid ${C.gri}`, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', opacity: 0.85 }}><Emo size={44}>🤖</Emo><div><Tx size={n.length > 8 ? 22 : 26} c={C.gri}>{n}</Tx><Tx f={MO} size={20} c={C.lim}>AUTOMÁTICO ✓</Tx></div></div></Pop>)}
      <Pop t={t} t0={W[4].due - 0.1} x={360} y={84} w={620} h={400}>
        <div style={{ height: 400, background: `linear-gradient(${C.oro}33, #150a33)`, border: `6px solid ${C.oro}`, borderRadius: 26, boxShadow: neon(C.oro, 16), boxSizing: 'border-box', textAlign: 'center', paddingTop: 26 }}>
          <Emo size={110}>👑</Emo><Tx size={42} c={C.oro} style={{ marginTop: 6 }}>DUEÑO</Tx>
          <div style={{ margin: '16px auto 0', width: 460 }}><Tx f={MO} size={24} c="#fff" style={{ textAlign: 'left' }}>ENFOQUE</Tx><div style={{ height: 26, borderRadius: 13, background: '#0c0522', border: `3px solid ${C.oro}`, overflow: 'hidden', marginTop: 4 }}><div style={{ width: `${(t >= W[4].enf ? foco : 0.12) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.mag}, ${C.oro})` }} /></div></div>
          {ven ? <Tx size={64} c={C.lim} style={{ marginTop: 18, textShadow: neon(C.lim, 12), transform: `scale(${1 + 0.14 * Math.exp(-(t - W[4].ven) * 7)})` }}>💰 VENDER</Tx> : <Tx size={44} c={C.gri} style={{ marginTop: 24 }}>LO QUE IMPORTA…</Tx>}
        </div>
      </Pop>
      {ven && Array.from({ length: 12 }, (_, i) => { const d = ((t - W[4].ven) * 1.1 + rnd(i)) % 1.3; return <Emo key={i} size={34 + rnd(i, 2) * 20} style={{ position: 'absolute', left: 380 + rnd(i, 3) * 560, top: 60 + d * 380, opacity: clamp(1 - d / 1.3) }}>💰</Emo> })}
    </>
  )
}
/* ───── F5: press start ───── */
const F5 = ({ t, W, a }) => {
  const pul = 1 + 0.04 * Math.sin(t * 8), par = Math.floor(t * 3) % 2
  return (
    <>
      <Pop t={t} t0={W[5].cli - 0.2} x={80} y={70} w={840} h={130} from={0.5}><div style={{ height: 130, background: C.mag, borderRadius: 30, boxShadow: neon(C.mag, 20), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pul})`, border: `5px solid #fff`, boxSizing: 'border-box' }}><Tx size={par ? 58 : 52} c="#fff">▶ PRESS START</Tx></div></Pop>
      {[[W[5].cli, '1', 'DALE CLIC ABAJO', C.cia], [W[5].tre, '2', 'RESPONDE 3 PREGUNTAS', C.lim], [W[5].lla, '3', 'LLAMADA DE DIAGNÓSTICO', C.oro]].map(([t0, n, tx, col], i) => (
        <Pop key={n} t={t} t0={t0 - 0.05} x={80} y={222 + i * 92} w={640} h={78} rot={i % 2 ? 1 : -1}><div style={{ height: 78, background: '#1c0f45', border: `4px solid ${col}`, borderRadius: 20, boxShadow: neon(col, 8), display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', boxSizing: 'border-box' }}><div style={{ width: 46, height: 46, borderRadius: 23, background: col, textAlign: 'center', lineHeight: '48px' }}><Tx size={30} c={C.fon2}>{n}</Tx></div><Tx size={tx.length > 20 ? 25 : 30} c="#fff">{tx}</Tx></div></Pop>
      ))}
      {t >= W[5].gra - 0.05 && <Pop t={t} t0={W[5].gra - 0.05} x={730} y={226} w={240} h={240} from={0.2}><div style={{ width: 240, height: 240, borderRadius: 120, background: `radial-gradient(${C.oro}, #d99a00)`, border: '8px solid #fff1b8', boxShadow: neon(C.oro, 20), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotateY(${(t - W[5].gra) * 360}deg)` }}><Tx size={46} c={C.fon2}>GRATIS</Tx></div></Pop>}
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
      if (cur.length >= 3 || largo >= 16 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig ? Math.min(sig.p[0].t0 - 0.04, sig.fi === z.fi ? 1e9 : fr[z.fi].fin + 0.25) : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z.p[0].t0 - 0.04)) / 0.12))
  const limpio = (w) => w.replace(/[¿¡]/g, '').replace(/[,.?!:]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(74, Math.floor((1000 - z.p.length * 50) / (chars * 0.78)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: BU, fontSize: fs, lineHeight: 1, color: '#fff', background: act ? C.mag : 'transparent', borderRadius: 14, padding: '8px 16px 10px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.75)', boxShadow: act ? neon(C.mag, 10) : 'none', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta17 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => (i === 0 ? 0 : S[i] - 0.04)
  const fin = (i) => (i < 5 ? S[i + 1] - 0.04 : En[5] + 0.5)
  const choques = [W[0].cot + 0.55, W[1].enf + 0.8, W[2].solo, W[3].age, W[4].ven, W[5].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const entra = pp(t, 0, 0.35)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <div style={{ opacity: clamp(entra * 3), transform: `scale(${0.9 + 0.1 * entra})`, transformOrigin: '50% 40%' }}>
            <Pantalla t={t}>
              <Fase t={t} a={ini(0)} b={fin(0)}><F0 t={t} W={W} /></Fase>
              <Fase t={t} a={ini(1)} b={fin(1)}><F1 t={t} W={W} a={ini(1)} /></Fase>
              <Fase t={t} a={ini(2)} b={fin(2)}><F2 t={t} W={W} a={ini(2)} /></Fase>
              <Fase t={t} a={ini(3)} b={fin(3)}><F3 t={t} W={W} a={ini(3)} /></Fase>
              <Fase t={t} a={ini(4)} b={fin(4)}><F4 t={t} W={W} a={ini(4)} /></Fase>
              <Fase t={t} a={ini(5)} b={fin(5)}><F5 t={t} W={W} a={ini(5)} /></Fase>
            </Pantalla>
          </div>
          <Flecha t={t} a={W[5].cli - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
