// Diseño «pauta1» (NIOVA · portada de la página, horizontal 1920×1080): tu cara es la base y los gráficos salen en la palabra exacta que dices.
// Caos (WhatsApp, cuaderno, Excel) → sello SIN CONTROL → takeover «no es falta de esfuerzo» → sistemas a la medida → quiz + llamada GRATIS.
// Tipografía nueva: Anton (títulos), Space Grotesk (texto), Space Mono (datos). Subtítulos sin caja, con contorno y palabra activa en lima.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta1.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, tipea, rnd } from './Tomas.jsx'

const K = { ink: '#0c0c10', ink2: '#17171f', lima: '#c8ff2e', roj: '#ff4533', bla: '#ffffff', cre: '#f3efe6', gri: '#8b8896', ver: '#22c55e', am: '#ffc933' }
const A = "'Anton', 'Impact', sans-serif"
const G = "'Space Grotesk', 'Helvetica Neue', sans-serif"
const M = "'Space Mono', 'Menlo', monospace"
const EMO = "'Apple Color Emoji', sans-serif"

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta1'))
  React.useEffect(() => {
    const caras = [new FontFace('Anton', `url(${staticFile('Anton.ttf')})`), new FontFace('Space Grotesk', `url(${staticFile('SpaceGrotesk.ttf')})`, { weight: '300 700' }), new FontFace('Space Mono', `url(${staticFile('SpaceMono.ttf')})`, { weight: '700' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const Tx = ({ f = G, size = 40, c = K.bla, w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>

// tarjeta que entra de lado con rebote; sale cuando `b` llega
const Card = ({ t, a, b = 1e9, x, y, w, h, from = 'l', rot = 0, bg = K.ink, borde = K.lima, children, shake = 0 }) => {
  if (t < a - 0.02 || t > b + 0.3) return null
  const q = pr(t, a, 0.5, outB), sal = pr(t, b, 0.25, io3)
  const dx = (from === 'l' ? -1 : from === 'r' ? 1 : 0) * (1 - q) * 700 + (from === 'l' ? -1 : 1) * sal * 700
  const dy = from === 'b' ? (1 - q) * 500 + sal * 500 : from === 't' ? -(1 - q) * 500 - sal * 500 : 0
  const sx = shake ? Math.sin(t * 95) * 7 * shake : 0
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `translate(${dx + sx}px, ${dy}px) rotate(${rot * q + (1 - q) * (from === 'l' ? -9 : 9)}deg)`, opacity: clamp(q * 4) * (1 - sal * 0.5), zIndex: 20 }}>
      <div style={{ width: w, height: h, borderRadius: 30, background: bg, border: `6px solid ${borde}`, boxShadow: `12px 14px 0 ${K.ink}, 0 30px 60px rgba(0,0,0,.35)`, overflow: 'hidden', position: 'relative' }}>{children}</div>
    </div>
  )
}

/* ───── HUD: barra de progreso, marca y cuenta regresiva de «30 segundos» ───── */
const Hud = ({ t, W, total }) => {
  const prog = clamp(t / total)
  const t30 = W[0].seg - 0.05, tFin = total - 0.5
  const q = pr(t, t30, 0.4, outB), left = clamp((t - t30) / (tFin - t30)), val = Math.max(0, Math.ceil(30 * (1 - left)))
  const circ = 2 * Math.PI * 34
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1920, height: 12, background: 'rgba(12,12,16,.35)', zIndex: 90 }}><div style={{ width: `${prog * 100}%`, height: '100%', background: K.lima }} /></div>
      <Abs x={36} y={28} o={pr(t, 0.2, 0.3)} s={1} style={{ zIndex: 90 }}><div style={{ background: K.ink, borderRadius: 12, padding: '6px 22px 4px', border: `4px solid ${K.lima}` }}><Tx f={A} size={42} c={K.lima} style={{ letterSpacing: 3 }}>NIOVA.IA</Tx></div></Abs>
      {t >= t30 && (
        <Abs x={1700} y={22} o={clamp(q * 3)} s={0.5 + 0.5 * q} origen="100% 0" style={{ zIndex: 90 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: K.ink, borderRadius: 50, border: `4px solid ${K.lima}`, padding: '4px 22px 4px 8px' }}>
            <svg width="76" height="76" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="8" /><circle cx="40" cy="40" r="34" fill="none" stroke={val <= 5 ? K.roj : K.lima} strokeWidth="8" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * left} transform="rotate(-90 40 40)" /></svg>
            <Tx f={M} size={52} c="#fff" w={700} style={{ width: 78, textAlign: 'center' }}>{String(val).padStart(2, '0')}s</Tx>
          </div>
        </Abs>
      )}
    </>
  )
}

/* ───── gancho: «ENCIMA DE TODO» y el 30 gigante ───── */
const Gancho = ({ t, W, fin }) => {
  const q1 = pr(t, W[0].neg - 0.05, 0.35, outB), q2 = pr(t, W[0].enc - 0.05, 0.45, outB), q3 = pr(t, W[0].tre - 0.05, 0.45, outB)
  const sal = pr(t, fin - 0.25, 0.25, io3)
  if (t > fin + 0.1) return null
  return (
    <div style={{ opacity: 1 - sal }}>
      <Abs x={70} y={120} o={clamp(q1 * 3)} s={0.7 + 0.3 * q1} r={-5} origen="0 0" style={{ zIndex: 20 }}><div style={{ background: K.cre, border: `6px solid ${K.ink}`, borderRadius: 18, padding: '8px 36px 4px', boxShadow: `9px 9px 0 ${K.ink}` }}><Tx f={A} size={92} c={K.ink} style={{ letterSpacing: 2 }}>TU NEGOCIO</Tx></div></Abs>
      {q2 > 0 && <div style={{ position: 'absolute', left: 1230, top: 150, zIndex: 20, transform: `translateX(${(1 - q2) * 700}px) rotate(${4 * q2}deg)`, opacity: clamp(q2 * 3) }}>
        {['ENCIMA', 'DE TODO'].map((l, i) => <div key={i} style={{ background: i ? K.ink : K.lima, border: `6px solid ${K.ink}`, borderRadius: 14, padding: '4px 30px 0', marginBottom: 10, width: 'fit-content', marginLeft: i * 40, boxShadow: `9px 9px 0 ${K.ink}` }}><Tx f={A} size={150} c={i ? K.lima : K.ink} style={{ letterSpacing: 2 }}>{l}</Tx></div>)}
        <Emo size={110} style={{ marginLeft: 330, marginTop: -20, transform: `rotate(${Math.sin(t * 9) * 8}deg)` }}>👀</Emo>
      </div>}
      {q3 > 0 && <Abs x={110} y={330} o={clamp(q3 * 3)} s={0.4 + 0.6 * q3} r={-8} origen="0 0" style={{ zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, background: K.lima, border: `7px solid ${K.ink}`, borderRadius: 24, padding: '0 38px', boxShadow: `12px 12px 0 ${K.ink}` }}><Tx f={A} size={330} c={K.ink} style={{ lineHeight: 1.02 }}>30</Tx><Tx f={A} size={86} c={K.ink}>SEG</Tx></div>
      </Abs>}
    </div>
  )
}

/* ───── caos: WhatsApp, cuaderno, Excel ───── */
const Whats = ({ lt }) => {
  const msgs = ['¿Tienes precio?', 'Hola?? me respondes', 'Ya pagué 👀', '¿Cuánto es?', '???']
  const n = Math.min(27, Math.floor(lt * 22))
  return (
    <div style={{ background: '#0b141a', width: '100%', height: '100%' }}>
      <div style={{ height: 78, background: '#1f2c34', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><div style={{ width: 46, height: 46, borderRadius: '50%', background: '#25d366' }} /><Tx size={34} c="#e9edef" w={700}>WhatsApp</Tx></div>
        <div style={{ background: K.roj, borderRadius: 30, padding: '2px 20px', minWidth: 62, textAlign: 'center', transform: `scale(${1 + 0.12 * Math.sin(lt * 14)})` }}><Tx f={M} size={40} c="#fff">{n}</Tx></div>
      </div>
      <div style={{ padding: '14px 22px', display: 'flex', flexDirection: 'column', gap: 11 }}>
        {msgs.map((m, i) => { const q = pr(lt, 0.15 + i * 0.16, 0.25, outB); return <div key={i} style={{ alignSelf: i % 2 ? 'flex-end' : 'flex-start', background: i % 2 ? '#005c4b' : '#202c33', borderRadius: 18, padding: '8px 20px', transform: `scale(${0.6 + 0.4 * q})`, opacity: clamp(q * 3), transformOrigin: i % 2 ? '100% 50%' : '0 50%' }}><Tx size={32} c="#e9edef" w={500}>{m}</Tx></div> })}
      </div>
    </div>
  )
}
const Cuaderno = ({ lt }) => {
  const L = [['Pedro ....... 150.000', 0.15], ['Doña Luz ..... ¿?', 0.55], ['Carlos debe ???', 0.95], ['(no me acuerdo)', 1.3]]
  return (
    <div style={{ background: K.cre, width: '100%', height: '100%', position: 'relative', backgroundImage: 'repeating-linear-gradient(transparent 0 61px, #b9c7e8 61px 63px)', backgroundPosition: '0 66px' }}>
      <div style={{ position: 'absolute', left: 64, top: 0, bottom: 0, width: 4, background: '#e58a8a' }} />
      <Tx f="'Marker Felt', 'Bradley Hand', cursive" size={44} c="#2a2f4d" w={500} style={{ position: 'absolute', left: 36, top: 14, width: 480 }}>CUENTAS</Tx>
      {L.map(([txt, t0], i) => <Tx key={i} f="'Marker Felt', 'Bradley Hand', cursive" size={38} c={i === 3 ? K.roj : '#2a2f4d'} w={500} style={{ position: 'absolute', left: 84, top: 82 + i * 62, whiteSpace: 'nowrap' }}>{tipea(txt, lt, t0, 20)}</Tx>)}
      <svg width="100%" height="100%" style={{ position: 'absolute', left: 0, top: 0 }} viewBox="0 0 560 420"><path d="M70 214 C 200 196, 380 232, 520 206" fill="none" stroke={K.roj} strokeWidth="6" strokeLinecap="round" strokeDasharray="500" strokeDashoffset={500 * (1 - clamp((lt - 1.5) / 0.4))} /></svg>
    </div>
  )
}
const Excel = ({ lt, t }) => {
  const filas = [['Cliente', 'Monto', 'Estado'], ['Pedro', '150000', 'pend'], ['Luz', '#N/A', '???'], ['Carlos', '#¡REF!', '--'], ['Ana', '90000', 'pend']]
  return (
    <div style={{ background: '#fff', width: '100%', height: '100%' }}>
      <div style={{ height: 52, background: '#1d6f42', display: 'flex', alignItems: 'center', padding: '0 20px' }}><Tx size={30} c="#fff" w={700}>cobros_FINAL_v3 (copia).xlsx</Tx></div>
      {filas.map((f, i) => <div key={i} style={{ display: 'flex', height: 46, borderBottom: '2px solid #d0d7de', background: i === 0 ? '#e8eef3' : '#fff' }}>{f.map((c, j) => { const mal = /#|\?|--/.test(c), vis = lt > 0.1 + i * 0.1 + j * 0.03; return <div key={j} style={{ flex: j === 0 ? 1 : 1.1, borderRight: '2px solid #d0d7de', padding: '0 12px', display: 'flex', alignItems: 'center', background: mal && Math.sin(t * 16 + i) > -0.2 ? '#ffd6d2' : 'transparent' }}>{vis && <Tx f={M} size={26} c={mal ? K.roj : '#1f2328'} w={700}>{c}</Tx>}</div> })}</div>)}
    </div>
  )
}
const Caos = ({ t, W, b, sh }) => (
  <>
    <Card t={t} a={W[1].wa - 0.1} b={b} x={60} y={110} w={560} h={420} from="l" rot={-3} shake={sh}>{(() => <Whats lt={t - (W[1].wa - 0.1)} />)()}</Card>
    <Card t={t} a={W[1].cua - 0.1} b={b} x={1300} y={110} w={560} h={420} from="r" rot={3} bg={K.cre} shake={sh}><Cuaderno lt={t - (W[1].cua - 0.1)} /></Card>
    <Card t={t} a={W[1].exc - 0.1} b={b} x={60} y={560} w={560} h={310} from="l" rot={2} shake={sh}><Excel lt={t - (W[1].exc - 0.1)} t={t} /></Card>
  </>
)

/* ───── SIN CONTROL (sello rojo gigante) ───── */
const SinControl = ({ t, W, b }) => {
  const a = W[2].ctl - 0.05
  if (t < a || t > b + 0.2) return null
  const q = pr(t, a, 0.3, outB), sal = pr(t, b - 0.15, 0.2, io3)
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 1, right: 0, bottom: 0, background: K.roj, opacity: 0.28 * Math.exp(-(t - a) * 7) * (1 - sal), zIndex: 22 }} />
      <Abs x={1310} y={600} o={clamp(q * 4) * (1 - sal)} s={2.6 - 1.6 * q} r={-9 * q} origen="50% 50%" style={{ zIndex: 24 }}>
        <div style={{ border: `12px solid ${K.roj}`, borderRadius: 24, background: 'rgba(255,255,255,.94)', padding: '6px 34px 0', boxShadow: `10px 10px 0 ${K.ink}` }}>
          <Tx f={A} size={150} c={K.roj} style={{ letterSpacing: 3, whiteSpace: 'nowrap' }}>SIN</Tx><Tx f={A} size={150} c={K.roj} style={{ letterSpacing: 3, marginTop: -26 }}>CONTROL</Tx>
        </div>
      </Abs>
    </>
  )
}

/* ───── takeover «no es falta de esfuerzo» ───── */
const Cabeza = ({ t, W, a, b }) => {
  if (t < a || t > b + 0.1) return null
  const lt = t - a
  const sal = pr(t, b - 0.12, 0.12, io3)
  const q1 = pr(t, a + 0.1, 0.35, outB), q2 = pr(t, W[3].esf - 0.05, 0.4, outB), strike = pr(t, W[3].esf + 0.45, 0.3, io3)
  const q3 = pr(t, W[3].tod - 0.1, 0.4, outB), q4 = pr(t, W[3].sis - 0.15, 0.35, outB)
  const chips = [['💬', 'WhatsApp'], ['📓', 'Cuaderno'], ['📊', 'Excel']]
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 1, background: K.ink, zIndex: 40, opacity: 1 - sal, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(rgba(200,255,46,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(200,255,46,.07) 2px, transparent 2px)`, backgroundSize: '80px 80px', backgroundPosition: `${-lt * 40}px ${-lt * 40}px` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', opacity: clamp(q1 * 3), transform: `translateY(${(1 - q1) * 60}px)` }}><Tx f={A} size={150} c="#fff" style={{ letterSpacing: 3 }}>NO ES FALTA DE</Tx></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', opacity: clamp(q2 * 3), transform: `scale(${0.5 + 0.5 * q2})` }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <Tx f={A} size={290} c={K.lima} style={{ letterSpacing: 4, opacity: 1 - 0.45 * strike }}>ESFUERZO</Tx>
          <div style={{ position: 'absolute', left: -30, top: '52%', height: 26, width: `${strike * 112}%`, background: K.roj, transform: 'rotate(-4deg)', borderRadius: 14, boxShadow: `0 0 30px ${K.roj}` }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', opacity: clamp(q3 * 3), transform: `translateY(${(1 - q3) * 50}px)` }}><Tx f={G} size={62} c="#fff" w={700}>ES QUE TIENES <span style={{ background: K.lima, color: K.ink, padding: '0 16px', borderRadius: 10 }}>TODO</span> EN ESTO:</Tx></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', gap: 34 }}>
        {chips.map(([e, n], i) => { const q = pr(t, W[3].sis - 0.2 + i * 0.16, 0.35, outB); return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, background: K.ink2, border: `5px solid ${q4 > 0.5 ? K.roj : K.gri}`, borderRadius: 24, padding: '10px 30px', opacity: clamp(q * 3), transform: `scale(${0.5 + 0.5 * q}) translate(${q4 > 0.6 ? Math.sin(t * 70 + i) * 5 : 0}px, 0)` }}><Emo size={64}>{e}</Emo><Tx size={46} c="#fff">{n}</Tx></div> })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 810, textAlign: 'center', opacity: clamp(q4 * 3) }}><Tx f={M} size={40} c={K.roj} w={700} style={{ letterSpacing: 4 }}>▲ NADA CONECTADO ▲</Tx></div>
    </div>
  )
}

/* ───── solución: sistemas a la medida ───── */
const Solucion = ({ t, W, a, b }) => {
  const lt = t - a
  if (t < a - 0.02 || t > b + 0.3) return null
  const sal = pr(t, b, 0.25, io3)
  const qT = pr(t, W[4].sis - 0.1, 0.45, outB), qR = pr(t, W[4].med - 0.15, 0.7, io3)
  const men = W[5].men - 0.1, cob = W[5].cob - 0.1
  const pagado = t > cob + 0.9
  const chips = [['📅', 'AGENDA', 60, 640], ['👥', 'CLIENTES', 350, 640], ['📈', 'REPORTES', 1240, 640], ['🔔', 'AVISOS', 1590, 640]]
  return (
    <div style={{ opacity: 1 - sal }}>
      <Abs x={0} y={56} o={clamp(qT * 3)} s={0.7 + 0.3 * qT} style={{ width: 1920, textAlign: 'center', zIndex: 20 }}>
        <div style={{ display: 'inline-block', position: 'relative' }}>
          <div style={{ background: K.lima, border: `7px solid ${K.ink}`, borderRadius: 18, padding: '4px 44px 0', boxShadow: `10px 10px 0 ${K.ink}` }}><Tx f={A} size={104} c={K.ink} style={{ letterSpacing: 3 }}>SISTEMAS A LA MEDIDA</Tx></div>
          <div style={{ position: 'absolute', left: 14, right: 14, bottom: -34, height: 22, background: K.ink, borderRadius: 4, width: `calc(${qR * 100}% - 28px)`, overflow: 'hidden' }}>{Array.from({ length: 36 }, (_, i) => <div key={i} style={{ position: 'absolute', left: i * 28, bottom: 0, width: 3, height: i % 4 === 0 ? 20 : 11, background: K.lima }} />)}</div>
        </div>
      </Abs>
      <Card t={t} a={men} b={b} x={60} y={230} w={560} h={360} from="l" rot={-2}>
        <div style={{ background: K.ink2, height: '100%' }}>
          <div style={{ background: K.lima, padding: '8px 24px 2px' }}><Tx f={A} size={50} c={K.ink} style={{ letterSpacing: 2 }}>MENSAJES SOLOS</Tx></div>
          <div style={{ padding: 22 }}>
            <div style={{ background: '#005c4b', borderRadius: 20, padding: '12px 22px', width: 'fit-content', maxWidth: 480 }}><Tx size={32} c="#e9edef" w={500}>{tipea('Hola Pedro, tu cita es mañana a las 3 pm.', t, men + 0.25, 30)}</Tx></div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 18, opacity: pr(t, men + 1.5, 0.3) }}><Tx f={M} size={30} c="#53bdeb">✓✓</Tx><Tx size={30} c={K.lima} w={700}>ENVIADO SOLO</Tx></div>
            <div style={{ marginTop: 14, opacity: pr(t, men + 1.9, 0.3), background: '#202c33', borderRadius: 20, padding: '10px 22px', width: 'fit-content' }}><Tx size={30} c="#e9edef" w={500}>¡Confirmo! 👍</Tx></div>
          </div>
        </div>
      </Card>
      <Card t={t} a={cob} b={b} x={1340} y={230} w={520} h={360} from="r" rot={2}>
        <div style={{ background: K.ink2, height: '100%' }}>
          <div style={{ background: K.lima, padding: '8px 24px 2px' }}><Tx f={A} size={50} c={K.ink} style={{ letterSpacing: 2 }}>COBROS AL DÍA</Tx></div>
          {[['Pedro', '350.000', true], ['Ana', '90.000', false], ['Luis', '120.000', false]].map(([n, v, flip], i) => { const ok = flip ? pagado : t > cob + 1.2 + i * 0.35; return <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', height: 90, borderBottom: '2px solid rgba(255,255,255,.1)' }}><div><Tx size={36} c="#fff">{n}</Tx><Tx f={M} size={28} c={K.gri} w={700}>${v}</Tx></div><div style={{ background: ok ? K.ver : K.roj, borderRadius: 14, padding: '4px 18px', transform: `scale(${ok ? 1 + 0.25 * Math.exp(-(t - (flip ? cob + 0.9 : cob + 1.2 + i * 0.35)) * 9) : 1})` }}><Tx f={M} size={30} c="#fff">{ok ? 'PAGADO ✓' : 'VENCIDO'}</Tx></div></div> })}
        </div>
      </Card>
      {chips.map(([e, n, x, y], i) => { const q = pr(t, W[5].nec - 0.05 + (i < 2 ? i : i - 2 + 0.05) * 0.13, 0.4, outB); return q <= 0 ? null : <Abs key={i} x={x} y={y} o={clamp(q * 3)} s={0.4 + 0.6 * q} r={(i % 2 ? 3 : -3) * q} origen="0 0" style={{ zIndex: 20 }}><div style={{ display: 'flex', alignItems: 'center', gap: 12, background: K.cre, border: `6px solid ${K.ink}`, borderRadius: 22, padding: '8px 26px', boxShadow: `8px 8px 0 ${K.ink}` }}><Emo size={54}>{e}</Emo><Tx f={A} size={52} c={K.ink} style={{ letterSpacing: 2 }}>{n}</Tx></div></Abs> })}
    </div>
  )
}

/* ───── cierre: quiz de 5 preguntas, 20 segundos, llamada GRATIS ───── */
const Cierre = ({ t, W, a, fin }) => {
  if (t < a - 0.02) return null
  const lt = t - a
  const cin = W[6].cin - 0.1, vei = W[6].vei - 0.1, aba = W[6].aba - 0.1, lla = W[6].lla - 0.1, gra = W[6].gra - 0.05
  const q = pr(t, gra, 0.3, outB)
  const ringQ = clamp((t - (vei + 0.3)) / 1.3), c2 = 2 * Math.PI * 70
  const bote = Math.abs(Math.sin((t - aba) * 6)) * 26
  const parts = t >= gra ? Array.from({ length: 28 }, (_, i) => { const p = clamp((t - gra) / 1.4), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 430) * out3(p); return { x: 1560 + Math.cos(ang) * d, y: 690 + Math.sin(ang) * d + p * p * 160, o: 1 - p, c: [K.lima, K.roj, K.am, '#fff'][i % 4], r: rnd(i, 7) * 360 } }) : []
  const qN = pr(t, W[7].nos - 0.1, 0.45, outB), fuera = pr(t, W[7].nos - 0.2, 0.25, io3)
  return (
    <>
      <div style={{ opacity: 1 - fuera, transform: `translateY(${fuera * -60}px)` }}>
      <Card t={t} a={cin} x={60} y={110} w={560} h={450} from="l" rot={-2} bg={K.cre} borde={K.ink}>
        <div style={{ padding: '18px 26px' }}>
          <Tx f={A} size={74} c={K.ink} style={{ letterSpacing: 2 }}>RESPONDE</Tx>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Tx f={A} size={230} c={K.ink} style={{ lineHeight: 1 }}>5</Tx><Tx f={A} size={92} c={K.ink} style={{ lineHeight: 0.95 }}>PREGUNTAS</Tx></div>
          <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>{[1, 2, 3, 4, 5].map((n) => { const on = t >= cin + 0.35 + (n - 1) * 0.14; return <div key={n} style={{ width: 72, height: 72, borderRadius: '50%', background: on ? K.ink : 'transparent', border: `6px solid ${K.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on ? 1 + 0.35 * Math.exp(-(t - (cin + 0.35 + (n - 1) * 0.14)) * 12) : 1})` }}><Tx f={A} size={50} c={on ? K.lima : K.ink}>{n}</Tx></div> })}</div>
        </div>
      </Card>
      <Card t={t} a={vei} x={1300} y={110} w={560} h={420} from="r" rot={2}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, height: '100%' }}>
          <svg width="190" height="190" viewBox="0 0 190 190"><circle cx="95" cy="95" r="70" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="18" /><circle cx="95" cy="95" r="70" fill="none" stroke={K.lima} strokeWidth="18" strokeLinecap="round" strokeDasharray={c2} strokeDashoffset={c2 * (1 - ringQ)} transform="rotate(-90 95 95)" /><text x="95" y="118" textAnchor="middle" fontFamily={A} fontSize="74" fill="#fff">{Math.max(0, Math.round(20 * (1 - ringQ)))}</text></svg>
          <div><Tx f={A} size={150} c={K.lima} style={{ lineHeight: 0.95 }}>20</Tx><Tx f={A} size={70} c="#fff" style={{ letterSpacing: 2 }}>SEGUNDOS</Tx></div>
        </div>
      </Card>
      {t >= aba && <>
        {[70, 1420].map((x, i) => <Abs key={i} x={x} y={600 + bote} o={pr(t, aba, 0.2)} s={1} style={{ zIndex: 25 }}><div style={{ display: 'flex', alignItems: 'center', gap: 14, background: K.lima, border: `6px solid ${K.ink}`, borderRadius: 22, padding: '2px 30px 0', boxShadow: `8px 8px 0 ${K.ink}`, opacity: i === 1 ? 0 : 1 }}><Tx f={A} size={70} c={K.ink} style={{ letterSpacing: 2 }}>ACÁ ABAJO</Tx><Tx f={A} size={90} c={K.ink}>↓</Tx></div></Abs>)}
      </>}
      <Card t={t} a={lla} x={1300} y={570} w={560} h={250} from="b" rot={-2} bg={K.cre} borde={K.ink}>
        <div style={{ padding: '18px 26px', position: 'relative', height: '100%' }}>
          <Tx f={M} size={28} c={K.ink} w={700} style={{ letterSpacing: 3 }}>🎟 NIOVA.IA</Tx>
          <Tx f={A} size={88} c={K.ink} style={{ lineHeight: 0.98, marginTop: 6 }}>LLAMADA</Tx><Tx f={A} size={88} c={K.ink} style={{ lineHeight: 0.98 }}>DIAGNÓSTICO</Tx>
          <div style={{ position: 'absolute', left: -20, top: 100, width: 40, height: 40, borderRadius: '50%', background: K.ink }} /><div style={{ position: 'absolute', right: -20, top: 100, width: 40, height: 40, borderRadius: '50%', background: K.ink }} />
        </div>
      </Card>
      {t >= gra && <Abs x={1375} y={640} o={clamp(q * 4)} s={2.8 - 1.8 * q} r={-9 * q} origen="50% 50%" style={{ zIndex: 30 }}><div style={{ background: K.lima, border: `10px solid ${K.ink}`, borderRadius: 22, padding: '0 40px', boxShadow: `12px 12px 0 ${K.ink}` }}><Tx f={A} size={118} c={K.ink} style={{ letterSpacing: 4 }}>GRATIS</Tx></div></Abs>}
      {parts.map((p, i) => <div key={i} style={{ position: 'absolute', left: p.x, top: p.y, width: 18, height: 30, background: p.c, opacity: p.o, transform: `rotate(${p.r + t * 300}deg)`, zIndex: 31 }} />)}
      </div>
      {qN > 0 && <Abs x={0} y={60} o={clamp(qN * 3)} s={0.6 + 0.4 * qN} style={{ width: 1920, textAlign: 'center', zIndex: 35 }}><div style={{ display: 'inline-block', background: K.ink, border: `8px solid ${K.lima}`, borderRadius: 26, padding: '10px 60px 4px' }}><Tx f={A} size={130} c={K.lima} style={{ letterSpacing: 5 }}>NIOVA.IA</Tx></div><Tx f={M} size={44} c="#fff" w={700} style={{ marginTop: 8, textShadow: `0 4px 0 ${K.ink}, 0 0 16px ${K.ink}` }}>@nicopuerta_30</Tx></Abs>}
    </>
  )
}

/* ───── subtítulos sin caja: Anton con contorno, palabra activa en lima ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0)
      if (cur.length >= 4 || largo >= 24 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1920, top: 905, display: 'flex', justifyContent: 'center', zIndex: 80, transform: `translateY(${(1 - q) * 14}px) scale(${0.94 + 0.06 * q})`, opacity: clamp(q * 3) }}>
      <div style={{ fontFamily: A, fontSize: 96, lineHeight: 1.05, letterSpacing: 2, textTransform: 'uppercase', whiteSpace: 'nowrap', WebkitTextStroke: `11px ${K.ink}`, paintOrder: 'stroke fill', textShadow: `0 8px 0 ${K.ink}` }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03); return <span key={i} style={{ display: 'inline-block', marginRight: 40, color: p.k || act ? K.lima : '#fff', opacity: on ? 1 : 0.35, transform: `scale(${act ? 1.08 : 1})` }}>{p.w}</span> })}
      </div>
    </div>
  )
}

/* ───── barrido diagonal lima entre bloques ───── */
const Barrido = ({ t, a }) => {
  const p = clamp((t - a) / 0.5)
  if (p <= 0 || p >= 1) return null
  const x = -900 + p * 3700
  return <div style={{ position: 'absolute', left: x, top: 1, width: 640, height: 1079, background: K.lima, transform: 'skewX(-18deg)', zIndex: 70, boxShadow: `-40px 0 0 ${K.ink}, 40px 0 0 ${K.ink}` }} />
}

export const Pauta1 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const choques = [W[0].enc, W[0].tre, W[2].ctl, W[3].esf, W[4].med, W[6].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  const cabA = S[3] - 0.05, cabB = S[4] - 0.05
  const caosB = cabA
  const ctl = t >= W[2].ctl && t < cabA ? 1 : 0
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 7 * sh}px, ${Math.cos(t * 77) * 7 * sh}px)` }}>
        <Gancho t={t} W={W} fin={W[1].wa - 0.15} />
        <Caos t={t} W={W} b={caosB} sh={ctl * 0.5} />
        <SinControl t={t} W={W} b={caosB} />
        <Cabeza t={t} W={W} a={cabA} b={cabB} />
        <Solucion t={t} W={W} a={cabB} b={S[6] - 0.1} />
        <Cierre t={t} W={W} a={S[6] - 0.1} fin={h.fin} />
        <Barrido t={t} a={cabA - 0.3} />
        <Barrido t={t} a={cabB - 0.3} />
      </div>
      <Hud t={t} W={W} total={h.fin} />
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
