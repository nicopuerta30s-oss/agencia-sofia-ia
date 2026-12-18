// Diseño «pauta21» (NIOVA · Clínicas 1 «¿Cuánto vale?» · 9:16 = 1080×1920 · PANTALLA DIVIDIDA).
// Arriba: chat de Instagram (DM) a todo el ancho sobre fondo lavanda; abajo: tu video en una ventana de 1080×900 (el recorte lo hace componer-hdr con plano «telefono»; tu cara no se toca).
// Retención: «¿cuánto vale?» se repite y llena el chat desde el segundo 0 con la insignia 99+; el precio queda «en visto»; el mensaje de las 10 p. m. se enfría; el paciente agenda en otra clínica;
// el anuncio pagado; y el sistema responde al instante, lleva a la valoración y deja la cita agendada. Subtítulos sobre tu camiseta, justo bajo la barbilla.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta21.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const C = { fon: '#f4f1fa', tin: '#14141f', gri: '#8a8aa0', ent: '#ececf3', mor: '#6d28d9', ind: '#4f46e5', ros: '#dc2743', nar: '#f09433', ver: '#16a34a', roj: '#ef4444', hie: '#9be3ff', bla: '#fff' }
const IGG = 'linear-gradient(45deg, #f09433, #e6683c 30%, #dc2743 55%, #cc2366 75%, #bc1888)'
const IN = "'Inter', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta21'))
  React.useEffect(() => {
    const caras = [new FontFace('Inter', `url(${staticFile('Inter.ttf')})`, { weight: '100 900' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ size = 30, c = C.tin, w = 700, style, children }) => <div style={{ fontFamily: IN, fontWeight: w, fontSize: size, color: c, lineHeight: 1.12, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.35) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.08) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.5, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)

const AV = ['#f472b6', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#fb7185', '#22d3ee', '#f97316']
const Av = ({ i, size = 52, ch }) => <div style={{ width: size, height: size, borderRadius: size / 2, background: AV[i % AV.length], color: '#fff', textAlign: 'center', lineHeight: `${size + 2}px`, fontFamily: IN, fontWeight: 800, fontSize: size * 0.46, flex: 'none' }}>{ch ?? 'ABCDEFGH'[i % 8]}</div>

/* ───── chat ───── */
const CX = 24, CY = 262, CW = 1032, CH = 740
const Marco = ({ t, W, children }) => {
  const n = Math.min(99, Math.floor(clamp((t - 0.05) / 2.8) * 99)), badge = n >= 99 ? '99+' : n
  return (
    <div style={{ position: 'absolute', left: CX, top: CY, width: CW, height: CH, borderRadius: 34, background: '#fff', boxShadow: '0 20px 44px rgba(79,70,229,.28)', overflow: 'hidden', zIndex: 4 }}>
      <div style={{ height: 92, borderBottom: '2px solid #ececf3', display: 'flex', alignItems: 'center', gap: 16, padding: '0 26px' }}>
        <Tx size={44} w={400} c={C.tin}>‹</Tx>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: IGG, padding: 4, boxSizing: 'border-box' }}><div style={{ width: '100%', height: '100%', borderRadius: 27, background: '#fff', textAlign: 'center', lineHeight: '48px' }}><Emo size={28}>🦷</Emo></div></div>
        <div><Tx size={32} w={800}>tuclinica</Tx><Tx size={18} c={C.gri} w={500}>Activo ahora</Tx></div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 22, position: 'relative' }}>
          <Emo size={34}>📞</Emo><Emo size={34}>🎥</Emo>
          <div style={{ position: 'relative' }}><Emo size={38}>✉️</Emo><div style={{ position: 'absolute', right: -16, top: -14, minWidth: 40, height: 32, borderRadius: 16, background: C.roj, border: '3px solid #fff', textAlign: 'center', padding: '0 6px', boxSizing: 'border-box', transform: `scale(${1 + 0.15 * Math.abs(Math.sin(t * 9)) * (t < 3.1 ? 1 : 0)})` }}><Tx size={20} c="#fff" w={900}>{badge}</Tx></div></div>
        </div>
      </div>
      {children}
    </div>
  )
}
const Bub = ({ t, t0, lado = 'in', x, y, w, i = 0, nombre, rot = 0, children, fondo, tono, big }) => {
  if (t < t0) return null
  const q = pp(t, t0, 0.35)
  const out = lado === 'out'
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: clamp(q * 4), transform: `translateY(${(1 - q) * 30}px) scale(${0.85 + 0.15 * q}) rotate(${rot}deg)`, transformOrigin: out ? 'right bottom' : 'left bottom', display: 'flex', alignItems: 'flex-end', gap: 12, flexDirection: out ? 'row-reverse' : 'row' }}>
      {!out && <Av i={i} size={big ? 60 : 50} />}
      <div style={{ background: fondo ?? (out ? 'linear-gradient(135deg, #7c3aed, #4f46e5)' : C.ent), color: out ? '#fff' : C.tin, borderRadius: out ? '30px 30px 8px 30px' : '30px 30px 30px 8px', padding: big ? '18px 28px' : '14px 24px', boxShadow: '0 6px 14px rgba(0,0,0,.08)', flex: 'none', maxWidth: w - 70 }}>
        {nombre && <Tx size={15} c={C.gri} w={700} style={{ marginBottom: 2 }}>@{nombre}</Tx>}
        {children}
      </div>
    </div>
  )
}
const Typing = ({ t, t0, t1, x, y, i = 0 }) => (t < t0 || t > t1 ? null : <div style={{ position: 'absolute', left: x, top: y, display: 'flex', gap: 10, alignItems: 'flex-end' }}><Av i={i} size={44} /><div style={{ background: C.ent, borderRadius: 26, padding: '16px 22px', display: 'flex', gap: 8 }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 14, height: 14, borderRadius: 7, background: C.gri, opacity: 0.3 + 0.7 * Math.abs(Math.sin(t * 6 - k * 0.9)) }} />)}</div></div>)

/* ───── escenas (coordenadas globales dentro del marco; origen = marco) ───── */
const NOMS = ['sofi_23', 'andrea.m', 'caro_ruiz', 'dani_09', 'juli.vega', 'lau_perez', 'vale.t', 'mariana_c', 'paula.gm', 'cami_47', 'nata.r', 'isa_lo']
const TXT = ['¿Cuánto vale?', '¿Cuánto vale?', 'precio?', '¿Cuánto vale?', '¿Cuánto vale? 🙏', '¿Cuánto vale?', 'valor porfa', '¿Cuánto vale?', '¿Cuánto vale?', 'info y precio', '¿Cuánto vale?', '¿Cuánto vale?']
const F0 = ({ t, W }) => (
  <>
    {TXT.map((tx, i) => {
      const t0 = 0.04 + i * 0.22, col = i % 2, row = Math.floor(i / 2)
      return <Bub key={i} t={t} t0={t0} lado="in" x={22 + col * 500} y={110 + row * 102 + col * 30} w={500} i={i} nombre={NOMS[i]} rot={(i % 3 - 1) * 2.2}><Tx size={34} w={800}>{tx}</Tx></Bub>
    })}
    {t >= W[0].pla && Array.from({ length: 12 }, (_, i) => { const d = ((t - W[0].pla) * 0.9 + i / 12) % 1; return <Emo key={i} size={46} style={{ position: 'absolute', left: 30 + rnd(i) * 940, top: 90 + d * 600, opacity: Math.min(1, (1 - d) * 2) }}>💸</Emo> })}
    <Pop t={t} t0={W[0].men - 0.1} x={190} y={300} w={650} h={110} rot={-2} from={0.4} style={{ zIndex: 6 }}><div style={{ background: C.tin, borderRadius: 30, textAlign: 'center', padding: '14px 0', boxShadow: '0 16px 34px rgba(0,0,0,.4)' }}><Tx size={40} c="#fff" w={800}>UN MENSAJE TE CUESTA <span style={{ color: C.nar }}>PLATA</span></Tx></div></Pop>
  </>
)
const F1 = ({ t, W, a }) => {
  const q = pp(t, a + 0.02, 0.3)
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 0, width: CW, height: CH, background: 'rgba(255,255,255,.88)', zIndex: 5 }} />
      <div style={{ position: 'absolute', left: 0, top: 150, width: CW, textAlign: 'center', zIndex: 6, transform: `scale(${0.4 + 0.6 * q}) rotate(${Math.sin(t * 40) * 2 * Math.exp(-(t - a) * 4)}deg)`, opacity: clamp(q * 3) }}>
        <div style={{ display: 'inline-block', backgroundImage: IGG, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}><Tx size={150} w={900} c="transparent">¿CUÁNTO</Tx><Tx size={150} w={900} c="transparent">VALE?</Tx></div>
      </div>
    </>
  )
}
const F2 = ({ t, W }) => (
  <>
    <Bub t={0} t0={-1} lado="in" x={26} y={120} w={760} i={3} big><Tx size={52} w={800}>¿Cuánto vale?</Tx></Bub>
    <Typing t={t} t0={W[2].res} t1={W[2].pre + 0.2} x={640} y={300} i={0} />
    <Bub t={t} t0={W[2].pre + 0.2} lado="out" x={120} y={260} w={890} big><Tx size={38} c="#fff" w={700}>Hola 👋 el valor del tratamiento es $ ••••</Tx></Bub>
    {t >= W[2].vis && <div style={{ position: 'absolute', right: 30, top: 372, opacity: op(t, W[2].vis, 0.2), display: 'flex', alignItems: 'center', gap: 10 }}><Emo size={30}>👀</Emo><Tx size={26} c={C.gri} w={700}>Visto 10:04 p. m.</Tx></div>}
    <Pop t={t} t0={W[2].vis - 0.05} x={170} y={440} w={700} h={170} rot={-6} from={1.6}><div style={{ border: `10px solid ${C.roj}`, borderRadius: 26, background: 'rgba(239,68,68,.1)', textAlign: 'center', padding: '10px 0', transform: `scale(${1 + 0.07 * Math.exp(-(t - W[2].vis) * 7)})` }}><Tx size={110} c={C.roj} w={900}>EN VISTO</Tx></div></Pop>
  </>
)
const F3 = ({ t, W }) => {
  const a = W[3].otr - 0.1, b = W[3].dia + 0.3
  let min = 22 * 60
  if (t >= a) min = lerp(min, 32 * 60, out3(clamp((t - a) / (b - a))))
  const m = Math.floor(min) % 1440, hh = Math.floor(m / 60), mm = m % 60, am = hh < 12, h12 = hh % 12 === 0 ? 12 : hh % 12
  const frio = t >= W[3].enf
  return (
    <>
      <Pop t={t} t0={W[3].noc - 0.5} x={300} y={100} w={440} h={110} from={0.6}><div style={{ background: C.tin, borderRadius: 26, textAlign: 'center', padding: '10px 0', boxShadow: '0 12px 26px rgba(0,0,0,.25)' }}><Tx size={72} c={t >= a && am ? C.nar : '#fff'} w={300}>{h12}:{String(mm).padStart(2, '0')} <span style={{ fontSize: 30 }}>{am ? 'a. m.' : 'p. m.'}</span></Tx></div></Pop>
      <Bub t={t} t0={W[3].llg} lado="in" x={26} y={250} w={820} i={5} big nombre="vale.t" fondo={frio ? C.hie : undefined}><Tx size={50} w={800}>¿Cuánto vale? 🙏</Tx></Bub>
      {t >= W[3].nad && t < W[3].otr && <div style={{ position: 'absolute', left: 26, top: 420, opacity: op(t, W[3].nad) }}><Tx size={30} c={C.gri} w={600}>… nadie responde</Tx></div>}
      {t >= W[3].lea && <Pop t={t} t0={W[3].lea - 0.05} x={500} y={410} w={240} h={70} rot={3}><div style={{ background: C.ind, borderRadius: 18, textAlign: 'center', padding: '10px 0' }}><Tx size={34} c="#fff" w={900}>LEAD</Tx></div></Pop>}
      {frio && <><Pop t={t} t0={W[3].enf} x={560} y={236} w={200} h={110} from={0.3}><Emo size={96} style={{ transform: `rotate(${Math.sin(t * 20) * 8}deg)` }}>🥶</Emo></Pop><Pop t={t} t0={W[3].enf + 0.1} x={150} y={500} w={760} h={110} rot={-2} from={0.5}><div style={{ background: C.hie, border: `6px solid ${C.ind}`, borderRadius: 24, textAlign: 'center', padding: '12px 0' }}><Tx size={64} c={C.ind} w={900}>❄️ SE ENFRIÓ</Tx></div></Pop></>}
      {frio && Array.from({ length: 12 }, (_, i) => { const d = ((t - W[3].enf) * 0.7 + i / 12) % 1; return <Emo key={i} size={30 + rnd(i) * 22} style={{ position: 'absolute', left: 30 + rnd(i, 2) * 940, top: 100 + d * 540, opacity: 1 - d }}>❄️</Emo> })}
    </>
  )
}
const F4 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.05} x={30} y={150} w={300} h={170}><div style={{ textAlign: 'center' }}><Av i={5} size={110} ch="V" /><Tx size={30} w={800} style={{ marginTop: 8 }}>vale.t</Tx></div></Pop>
    <div style={{ position: 'absolute', left: 340 + Math.min(1, clamp((t - W[4].otr + 0.2) / 0.7)) * 40, top: 190, opacity: op(t, W[4].otr - 0.3) }}><Tx size={110} c={C.ind} w={900}>→→</Tx></div>
    <Pop t={t} t0={W[4].otr - 0.1} x={530} y={110} w={470} h={420} rot={2}>
      <div style={{ height: 420, background: '#f3fff7', border: `6px solid ${C.ver}`, borderRadius: 34, boxShadow: `0 18px 40px rgba(22,163,74,.35)`, textAlign: 'center', padding: '26px 20px', boxSizing: 'border-box' }}>
        <Emo size={96}>🏥</Emo><Tx size={46} c={C.ver} w={900} style={{ marginTop: 10 }}>OTRA CLÍNICA</Tx>
        <div style={{ marginTop: 18, background: C.ver, borderRadius: 22, padding: '12px 0' }}><Tx size={32} c="#fff" w={800}>✓ Cita confirmada</Tx></div>
      </div>
    </Pop>
    <Pop t={t} t0={W[4].cli - 0.05} x={60} y={380} w={440} h={110} rot={-3}><div style={{ background: C.roj, borderRadius: 24, textAlign: 'center', padding: '14px 0' }}><Tx size={42} c="#fff" w={900}>SE FUE CON OTRA</Tx></div></Pop>
  </>
)
const F5 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.05} x={26} y={110} w={540} h={540} rot={-1.5}>
      <div style={{ height: 540, background: '#fff', borderRadius: 30, border: '2px solid #ececf3', boxShadow: '0 16px 36px rgba(0,0,0,.18)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px' }}><div style={{ width: 48, height: 48, borderRadius: 24, background: IGG, padding: 3, boxSizing: 'border-box' }}><div style={{ width: '100%', height: '100%', borderRadius: 21, background: '#fff', textAlign: 'center', lineHeight: '38px' }}><Emo size={22}>🦷</Emo></div></div><div><Tx size={22} w={800}>tuclinica</Tx><Tx size={15} c={C.gri} w={500}>Patrocinado</Tx></div></div>
        <div style={{ height: 300, background: 'linear-gradient(135deg, #a78bfa, #f472b6 60%, #fbbf24)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={150}>😁</Emo></div>
        <div style={{ margin: '16px 18px', background: C.ind, borderRadius: 14, textAlign: 'center', padding: '14px 0', transform: `scale(${1 + 0.04 * Math.sin(t * 7)})` }}><Tx size={26} c="#fff" w={800}>Enviar mensaje</Tx></div>
      </div>
    </Pop>
    <Pop t={t} t0={W[5].pag - 0.1} x={590} y={120} w={420} h={90} rot={3}><div style={{ background: C.tin, borderRadius: 26, textAlign: 'center', padding: '14px 0' }}><Tx size={38} c="#fff" w={800}>💸 PAGAS PAUTA</Tx></div></Pop>
    {t >= W[5].pau && Array.from({ length: 8 }, (_, i) => { const d = ((t - W[5].pau) * 0.8 + i / 8) % 1; return <Emo key={i} size={44} style={{ position: 'absolute', left: 570 + d * 120, top: 250 + (i % 4) * 60 + Math.sin(d * 6 + i) * 12, opacity: Math.min(1, (1 - d) * 2.5) }}>💸</Emo> })}
    {[0, 1, 2].map((i) => <Bub key={i} t={t} t0={W[5].esc + i * 0.2} lado="in" x={590} y={340 + i * 90} w={420} i={i + 2} nombre={NOMS[i + 3]}><Tx size={28} w={800}>¿Cuánto vale?</Tx></Bub>)}
  </>
)
const F6 = ({ t, W, a }) => (
  <>
    {[[W[6].rap, '⚡ RÁPIDO', 50], [W[6].bie, '💬 BIEN', 560]].map(([t0, tx, x]) => (
      <Pop key={tx} t={t} t0={t0 - 0.1} x={x} y={120} w={420} h={110}><div style={{ background: '#fff', border: `5px solid ${C.ind}`, borderRadius: 30, textAlign: 'center', padding: '16px 0', boxShadow: '0 12px 26px rgba(0,0,0,.15)' }}><Tx size={52} c={C.ind} w={900}>{tx}</Tx></div></Pop>
    ))}
    {t >= W[6].nad && t < W[6].pie && <div style={{ position: 'absolute', left: 30, top: 310, opacity: op(t, W[6].nad) }}><Tx size={40} c={C.gri} w={700}>… sin respuesta</Tx></div>}
    {t >= W[6].pla && Array.from({ length: 10 }, (_, i) => { const d = ((t - W[6].pla) * 1.0 + i / 10) % 1; return <Emo key={i} size={50} style={{ position: 'absolute', left: 60 + rnd(i) * 880, top: 380 + d * 280, opacity: 1 - d }}>💸</Emo> })}
    <Pop t={t} t0={W[6].pie - 0.05} x={40} y={440} w={950} h={190} rot={-4} from={1.7}><div style={{ border: `12px solid ${C.roj}`, borderRadius: 30, background: 'rgba(239,68,68,.12)', textAlign: 'center', padding: '14px 0', transform: `scale(${1 + 0.07 * Math.exp(-(t - W[6].pie) * 7)})` }}><Tx size={96} c={C.roj} w={900} style={{ whiteSpace: "nowrap" }}>PLATA PERDIDA</Tx></div></Pop>
  </>
)
const F7 = ({ t, W, a }) => {
  const hi = t >= W[7].ins
  return (
    <>
      <Pop t={t} t0={W[7].age - 0.1} x={26} y={106} w={470} h={64}><div style={{ background: IGG, borderRadius: 32, textAlign: 'center', padding: '12px 0' }}><Tx size={28} c="#fff" w={900}>🤖 SISTEMA DE IA</Tx></div></Pop>
      <Bub t={0} t0={-1} lado="in" x={26} y={190} w={600} i={4} nombre="sofi_23"><Tx size={38} w={800}>¿Cuánto vale?</Tx></Bub>
      <Bub t={t} t0={W[7].ins - 0.08} lado="out" x={200} y={290} w={820}><Tx size={34} c="#fff" w={700}>¡Hola! 👋 Con gusto te cuento ⚡</Tx></Bub>
      {hi && <Pop t={t} t0={W[7].ins - 0.05} x={640} y={100} w={380} h={70} rot={3}><div style={{ background: C.nar, borderRadius: 20, textAlign: 'center', padding: '12px 0' }}><Tx size={32} c="#fff" w={900}>⚡ AL INSTANTE</Tx></div></Pop>}
      <Bub t={t} t0={W[7].lle} lado="out" x={110} y={385} w={910}><Tx size={34} c="#fff" w={700}>Lo ideal es que te vea el especialista. ¿Te agendo tu valoración?</Tx></Bub>
      <Bub t={t} t0={W[7].val + 0.15} lado="in" x={26} y={520} w={300} i={4}><Tx size={38} w={800}>Sí 🙌</Tx></Bub>
      <Pop t={t} t0={W[7].agd - 0.1} x={200} y={560} w={820} h={150} from={0.6}>
        <div style={{ height: 150, background: '#f3fff7', border: `5px solid ${C.ver}`, borderRadius: 30, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', boxShadow: `0 14px 30px rgba(22,163,74,.35)`, transform: `scale(${1 + 0.05 * Math.exp(-(t - W[7].agd) * 7)})` }}>
          <Emo size={72}>📅</Emo><div><Tx size={36} c={C.ver} w={900}>Valoración agendada ✓</Tx><Tx size={24} c={C.gri} w={600}>mañana · 4:00 p. m.</Tx></div>
        </div>
      </Pop>
    </>
  )
}
const F8 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={W[8].bot - 0.1} x={30} y={120} w={970} h={160}><div style={{ height: 160, background: IGG, borderRadius: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 44px rgba(220,39,67,.45)', transform: `scale(${1 + 0.035 * Math.sin(t * 7)})` }}><Tx size={58} c="#fff" w={900}>📞 AGENDA TU LLAMADA</Tx></div></Pop>
    <Pop t={t} t0={W[8].lla - 0.1} x={30} y={330} w={470} h={84} rot={-1.5}><div style={{ background: '#fff', border: `5px solid ${C.ind}`, borderRadius: 42, textAlign: 'center', padding: '16px 0' }}><Tx size={32} c={C.ind} w={900}>TOCA EL BOTÓN ↓</Tx></div></Pop>
    <Pop t={t} t0={W[8].cas - 0.15} x={520} y={330} w={480} h={84} rot={1.5}><div style={{ background: '#fff', border: `5px solid ${C.mor}`, borderRadius: 42, textAlign: 'center', padding: '16px 0' }}><Tx size={32} c={C.mor} w={900}>REVISAMOS TU CASO</Tx></div></Pop>
    <Pop t={t} t0={W[8].gra - 0.05} x={680} y={80} w={320} h={120} rot={8} from={0.3} style={{ zIndex: 7 }}><div style={{ background: C.ver, border: '6px solid #fff', borderRadius: 30, textAlign: 'center', padding: '16px 0', boxShadow: '0 14px 30px rgba(0,0,0,.3)', transform: `scale(${1 + 0.1 * Math.exp(-(t - W[8].gra) * 7)})` }}><Tx size={64} c="#fff" w={900}>GRATIS</Tx></div></Pop>
    <div style={{ position: 'absolute', left: 30, top: 470, width: 960, opacity: op(t, W[8].lla) }}><Tx size={34} c={C.gri} w={700}>Sin compromiso · hablas conmigo directamente</Tx></div>
  </>
)
const Flecha = ({ t, a }) => (t < a ? null : <div style={{ position: 'absolute', left: 0, width: 1080, top: 1730 + Math.abs(Math.sin(t * 6)) * 24, textAlign: 'center', opacity: pr(t, a, 0.3), zIndex: 30 }}><Emo size={110}>👇</Emo></div>)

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
  const limpio = (w) => w.replace(/[¿¡«»]/g, '').replace(/[,.?!:»]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(76, Math.floor((1000 - z.p.length * 50) / (chars * 0.72)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1590, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: IN, fontWeight: 900, fontSize: fs, lineHeight: 1, color: '#fff', backgroundImage: act ? IGG : 'none', borderRadius: 16, padding: '6px 16px 8px', opacity: on ? 1 : 0.45, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.8)', boxShadow: act ? '0 8px 18px rgba(220,39,67,.5)' : 'none', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta21 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => (i === 0 ? 0 : S[i] - 0.04)
  const fin = (i) => (i < 8 ? S[i + 1] - 0.04 : En[8] + 0.5)
  const choques = [W[0].pla, S[1], W[2].vis, W[3].enf, W[4].otr, W[6].pie, W[7].agd, W[8].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const entra = pp(t, 0, 0.35)
  const Es = [F0, F1, F2, F3, F4, F5, F6, F7, F8]
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <div style={{ opacity: clamp(entra * 3), transform: `translateY(${(1 - entra) * -50}px)` }}>
            <Marco t={t} W={W}>
              {Es.map((F, i) => (t >= ini(i) - 0.02 && t < fin(i) + 0.02 ? <div key={i} style={{ position: 'absolute', left: 0, top: 92, width: CW, height: CH - 92, opacity: Math.min(clamp((t - ini(i)) / 0.12), clamp((fin(i) - t) / 0.12)) }}><div style={{ position: 'absolute', left: 0, top: -92 }}><F t={t} W={W} a={ini(i)} /></div></div> : null))}
            </Marco>
          </div>
          {/* costura de la pantalla dividida */}
          <div style={{ position: 'absolute', left: 0, top: 1010, width: 1080, height: 12, background: IGG, boxShadow: '0 -6px 20px rgba(220,39,67,.35)', zIndex: 6 }} />
          <Flecha t={t} a={W[8].bot - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
