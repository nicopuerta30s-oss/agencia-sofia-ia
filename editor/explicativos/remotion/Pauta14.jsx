// Diseño «pauta14» (NIOVA · Solar 1 «¿Cuántas cerraste?» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos transparente sobre TU video (pared blanca arriba de tu cabeza). Look sticker: amarillo sol + azul noche, tarjetas con borde y sombra dura.
// Retención: la pregunta entera cae en pantalla en el segundo 0; cada frase cambia el gráfico (contador → medidor → chat sin respuesta → «se la llevó otro» → sistema → pasos → CTA);
// marcador fijo arriba con el bucle abierto («cerradas: ?») que se cierra con el diagnóstico gratis; barridos amarillos entre escenas; temblor en las palabras de golpe.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta14.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const C = { sol: '#ffc21a', sol2: '#ff9f1a', navy: '#0b1f4b', bla: '#ffffff', rojo: '#ff3b3b', ver: '#14c26b', gri: '#6b7694', cre: '#fff6d6' }
const BR = "'Bricolage Grotesque', 'Arial Black', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta14'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Bricolage Grotesque', `url(${staticFile('Bricolage.ttf')})`, { weight: '200 800' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = BR, size = 40, c = C.navy, w = 800, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.02, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.4) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.1) => clamp((t - t0) / d)
// tarjeta sticker
const Card = ({ bg = C.bla, bd = C.navy, sh = 8, r = 26, style, children }) => (
  <div style={{ background: bg, border: `5px solid ${bd}`, borderRadius: r, boxShadow: `${sh}px ${sh + 1}px 0 ${C.navy}`, boxSizing: 'border-box', ...style }}>{children}</div>
)
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.55, children, style }) => (t < t0 ? null : (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>
))
const Capa = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.28), o = 1 - pr(t, b - 0.16, 0.16)
  return <div style={{ position: 'absolute', inset: 0, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 34}px)`, zIndex: 8 }}>{children}</div>
}
const Barrido = ({ t, t0 }) => {
  const q = clamp((t - t0) / 0.28)
  if (q <= 0 || q >= 1) return null
  return <div style={{ position: 'absolute', left: lerp(-1200, 1300, q), top: -200, width: 420, height: 2400, background: C.sol, transform: 'skewX(-14deg)', zIndex: 40, boxShadow: `14px 0 0 ${C.navy}` }} />
}

/* ───── marcador fijo: el bucle abierto ───── */
const Hud = ({ t, a, W }) => {
  if (t < a) return null
  const i = pr(t, a, 0.35)
  const fase = t >= W[7].bot ? 2 : t >= W[6].seg ? 1 : 0
  const txt = fase === 2 ? 'DIAGNÓSTICO GRATIS' : fase === 1 ? 'SEGUIMIENTO ✓' : 'CERRADAS: ?'
  const col = fase === 2 ? C.ver : fase === 1 ? C.ver : C.sol
  return (
    <div style={{ position: 'absolute', left: 60, top: 262, width: 960, height: 76, borderRadius: 38, background: C.navy, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxSizing: 'border-box', opacity: i, transform: `translateY(${(1 - i) * -40}px)`, boxShadow: '0 10px 24px rgba(0,0,0,.3)', zIndex: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Emo size={34}>☀️</Emo><Tx size={30} c="#fff" w={800}>COTIZACIONES SOLARES</Tx></div>
      <div style={{ background: col, borderRadius: 22, padding: '4px 20px', opacity: fase === 0 ? 0.65 + 0.35 * Math.abs(Math.sin(t * 5)) : 1 }}><Tx f={MO} size={28} c={C.navy} w={500}>{txt}</Tx></div>
    </div>
  )
}

/* ───── S0 · el hook: la pregunta entera cae en pantalla ───── */
const S0 = ({ t, W }) => {
  const lineas = ['¿CUÁNTAS', 'COTIZACIONES', 'CERRASTE ESTE MES?']
  const tam = [96, 92, 70]
  const ring = clamp((t - (W.ras - 0.9)) / 1.3)
  return (
    <>
      <Pop t={t} t0={0.02} x={150} y={282} w={780} h={60} from={0.3}><div style={{ background: C.navy, borderRadius: 30, padding: '6px 28px', textAlign: 'center' }}><Tx f={MO} size={28} c={C.sol} w={500}>☀️ PARA INSTALADORES DE PANELES SOLARES</Tx></div></Pop>
      <Card bg={C.sol} sh={10} style={{ position: 'absolute', left: 50, top: 358, width: 980, height: 290, padding: '14px 10px', transform: `rotate(${-1.5 + (1 - pp(t, 0.05, 0.3)) * 6}deg) scale(${0.85 + 0.15 * pp(t, 0.05, 0.3)})`, opacity: op(t, 0.04) }}>
        {lineas.map((l, i) => {
          const q = pp(t, 0.12 + i * 0.13, 0.28)
          return <Tx key={i} size={tam[i]} w={800} style={{ textAlign: 'center', lineHeight: 0.98, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -60}px) scale(${1 + (1 - q) * 0.3})` }}>{l}</Tx>
        })}
      </Card>
      <Pop t={t} t0={W.ras - 0.9} x={190} y={662} w={700} h={84} rot={1.5}>
        <Card bg={C.navy} bd={C.navy} sh={7} r={42} style={{ height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="21" fill="none" stroke="#2b4685" strokeWidth="7" /><circle cx="26" cy="26" r="21" fill="none" stroke={C.sol} strokeWidth="7" strokeDasharray={`${ring * 132} 132`} transform="rotate(-90 26 26)" strokeLinecap="round" /></svg>
          <Tx size={44} c="#fff">RESPÓNDEME RÁPIDO</Tx>
        </Card>
      </Pop>
    </>
  )
}

/* ───── S1 · enviadas vs cerradas ───── */
const S1 = ({ t, W, a }) => {
  const n = Math.min(12, Math.max(0, Math.floor((t - W.cot) / 0.09)))
  const sale = t >= W.cer
  return (
    <>
      <Pop t={t} t0={a + 0.05} x={60} y={372} w={450} h={340} rot={-1.5}>
        <Card bg={C.navy} style={{ height: 340, padding: 20 }}>
          <Tx f={MO} size={28} c={C.sol} w={500}>ENVIADAS</Tx>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
            {Array.from({ length: n }, (_, i) => <Emo key={i} size={62} style={{ transform: `rotate(${(i % 3 - 1) * 6}deg)` }}>📄</Emo>)}
          </div>
        </Card>
      </Pop>
      <Pop t={t} t0={a + 0.2} x={570} y={372} w={450} h={340} rot={1.5}>
        <Card bg={sale ? C.rojo : C.sol} style={{ height: 340, padding: 20, position: 'relative', transform: sale ? `translate(${Math.sin(t * 80) * 5 * Math.exp(-(t - W.cer) * 5)}px, 0)` : 'none' }}>
          <Tx f={MO} size={28} c={sale ? '#fff' : C.navy} w={500}>CERRADAS</Tx>
          <Tx size={sale ? 250 : 220} w={800} c={sale ? '#fff' : C.navy} style={{ textAlign: 'center', marginTop: -10, transform: `scale(${sale ? 1 + 0.12 * Math.exp(-(t - W.cer) * 7) : 1 + 0.04 * Math.sin(t * 6)})` }}>?</Tx>
        </Card>
      </Pop>
    </>
  )
}

/* ───── S2 · medidor de control que cae a cero ───── */
const arco = (cx, cy, r, a0, a1) => {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)]
  const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`
}
const S2 = ({ t, W, a }) => {
  const sw = pp(t, W.con - 0.25, 0.5)
  const ang = lerp(168, 14, 1 - (t < W.con - 0.25 ? 0 : sw)) // 168° = lleno ... 14° = vacío (se invierte abajo)
  const needle = t < a + 0.1 ? 150 : lerp(150, 14, t < W.con - 0.25 ? 0 : sw) + (t < W.con - 0.25 ? Math.sin(t * 9) * 5 : 0)
  const cx = 380, cy = 235, R = 205
  const nx = cx + (R - 24) * Math.cos((needle * Math.PI) / 180), ny = cy - (R - 24) * Math.sin((needle * Math.PI) / 180)
  return (
    <>
      <svg width="760" height="320" viewBox="0 0 760 320" style={{ position: 'absolute', left: 160, top: 356 }}>
        <path d={arco(cx, cy, R, 180, 125)} fill="none" stroke={C.ver} strokeWidth="40" strokeLinecap="butt" />
        <path d={arco(cx, cy, R, 125, 55)} fill="none" stroke={C.sol} strokeWidth="40" />
        <path d={arco(cx, cy, R, 55, 0)} fill="none" stroke={C.rojo} strokeWidth="40" />
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.navy} strokeWidth="14" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="26" fill={C.navy} />
        <text x={cx} y={cy + 56} textAnchor="middle" fontFamily="DM Mono" fontSize="28" fill={C.navy} fontWeight="500">CONTROL DE TUS VENTAS</text>
      </svg>
      <Pop t={t} t0={W.pen - 0.1} x={70} y={420} w={150} h={150} rot={-10}><Emo size={130}>🤔</Emo></Pop>
      <Pop t={t} t0={W.ven - 0.3} x={600} y={470} w={430} h={110} rot={-6}><Card bg={C.rojo} sh={9} style={{ height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={58} c="#fff">SIN CONTROL</Tx></Card></Pop>
    </>
  )
}

/* ───── S3 · el chat que nadie contesta ───── */
const S3 = ({ t, W, a }) => {
  const typing = t >= W.nad - 0.05 && t < W.esc + 0.1
  const dias = ['DÍA 1', 'DÍA 3', 'DÍA 7']
  return (
    <>
      <Pop t={t} t0={W.cli - 0.1} x={80} y={366} w={680} h={84}><Card bg="#fff" sh={6} style={{ height: 84, display: 'flex', alignItems: 'center', padding: '0 24px' }}><Tx size={32} w={700}>Hola, ¿me cotizas un sistema solar? ☀️</Tx></Card></Pop>
      <Pop t={t} t0={W.man - 0.1} x={290} y={462} w={700} h={84}><Card bg={C.sol} sh={6} style={{ height: 84, display: 'flex', alignItems: 'center', padding: '0 24px' }}><Tx size={32} w={700}>📄 Cotización enviada ✓✓</Tx></Card></Pop>
      {typing && <Pop t={t} t0={W.nad - 0.05} x={80} y={566} w={220} h={70}><Card bg="#e7eaf3" sh={5} style={{ height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: C.gri, opacity: 0.35 + 0.65 * Math.abs(Math.sin(t * 6 - i * 0.8)) }} />)}</Card></Pop>}
      {t >= W.esc && <Pop t={t} t0={W.esc} x={80} y={560} w={520} h={86} rot={-2}><Card bg={C.rojo} sh={8} style={{ height: 86, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={46} c="#fff">SIN RESPUESTA</Tx></Card></Pop>}
      <div style={{ position: 'absolute', left: 620, top: 574, display: 'flex', gap: 12 }}>
        {dias.map((d, i) => (t >= W.nad + 0.25 + i * 0.28 ? <Pop key={d} t={t} t0={W.nad + 0.25 + i * 0.28} x={0} y={0} w={120} h={60} style={{ position: 'relative' }}><Card bg="#fff" sh={4} r={18} style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={MO} size={24} c={C.rojo} w={500}>{d}</Tx></Card></Pop> : <div key={d} style={{ width: 120 }} />))}
      </div>
    </>
  )
}

/* ───── S4 · «no se perdió, se la llevó otro» ───── */
const S4 = ({ t, W, a }) => {
  const tacha = clamp((t - W.per) / 0.25)
  const mov = pp(t, W.lle, 0.6)
  const zas = t >= W.otr + 0.45
  return (
    <>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 360, textAlign: 'center' }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <Tx size={92} w={800}>NO SE PERDIÓ</Tx>
          <div style={{ position: 'absolute', left: -12, top: 46, height: 12, width: `${tacha * 104}%`, background: C.rojo, borderRadius: 6, transform: 'rotate(-2deg)' }} />
        </div>
      </div>
      <Pop t={t} t0={W.lle - 0.15} x={0} y={456} w={1080} h={100} from={0.7}><Tx size={88} c={C.rojo} style={{ textAlign: 'center' }}>SE LA LLEVÓ OTRO</Tx></Pop>
      <div style={{ position: 'absolute', left: lerp(70, 520, t >= W.lle ? mov : 0), top: 590, opacity: zas ? 0 : 1, zIndex: 3 }}>
        <Card bg={C.navy} sh={7} style={{ width: 400, height: 130, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px' }}><Emo size={64}>📄</Emo><Tx size={44} c="#fff">TU VENTA</Tx></Card>
        {t >= W.lle && !zas && [0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: -40 - i * 40, top: 26 + i * 34, width: 70, height: 8, borderRadius: 4, background: C.navy, opacity: 0.5 - i * 0.12 }} />)}
      </div>
      <Pop t={t} t0={W.otr - 0.1} x={560} y={580} w={470} h={150} rot={zas ? 0 : 2}>
        <Card bg={C.sol} sh={8} style={{ height: 150, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', transform: zas ? `scale(${1 + 0.1 * Math.exp(-(t - W.otr - 0.45) * 8)})` : 'none' }}><Emo size={74}>🚐</Emo><Tx size={40} style={{ lineHeight: 1 }}>OTRO<br />INSTALADOR</Tx></Card>
      </Pop>
    </>
  )
}

/* ───── S5 · llega el sistema: responde al instante ───── */
const S5 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.05} x={60} y={366} w={520} h={74} rot={-2}><Card bg={C.ver} sh={6} r={37} style={{ height: 74, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={42} c="#fff">✅ CON UN SISTEMA</Tx></Card></Pop>
    <Pop t={t} t0={W.sis} x={60} y={462} w={620} h={84}><Card bg="#fff" sh={6} style={{ height: 84, display: 'flex', alignItems: 'center', padding: '0 24px' }}><Tx size={32} w={700}>Hola, quiero cotizar ☀️</Tx></Card></Pop>
    <Pop t={t} t0={W.men + 0.1} x={260} y={562} w={760} h={110}><Card bg={C.ver} sh={6} style={{ height: 110, display: 'flex', alignItems: 'center', padding: '0 24px' }}><Tx size={32} c="#fff" w={700} style={{ lineHeight: 1.1 }}>¡Hola! 👋 Te cuento cuánto<br />puedes ahorrar ⚡</Tx></Card></Pop>
    <Pop t={t} t0={W.ins - 0.05} x={610} y={372} w={430} h={130} rot={7}><Card bg={C.sol} sh={9} style={{ height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.08 * Math.exp(-(t - W.ins) * 8)})` }}><Tx size={56}>⚡ AL INSTANTE</Tx></Card></Pop>
  </>
)

/* ───── S6 · tres pasos del sistema ───── */
const S6 = ({ t, W, a }) => {
  const dias = [['DÍA 1', 0], ['DÍA 3', 1], ['DÍA 7', 2]]
  const m = (i) => W.seg + 0.35 + i * 0.4
  const base = { height: 350, padding: 18 }
  return (
    <>
      <Pop t={t} t0={W.vis - 0.1} x={50} y={372} w={310} h={350} rot={-1.5}>
        <Card bg="#fff" style={base}><Emo size={96}>📅</Emo><Tx size={34} style={{ marginTop: 10 }}>VISITA TÉCNICA</Tx>{t >= W.tec && <Pop t={t} t0={W.tec} x={0} y={0} w={240} h={56} style={{ position: 'relative', marginTop: 14 }}><div style={{ background: C.ver, borderRadius: 18, padding: '6px 14px' }}><Tx size={30} c="#fff">AGENDADA ✓</Tx></div></Pop>}</Card>
      </Pop>
      <Pop t={t} t0={W.seg - 0.1} x={385} y={372} w={310} h={350} rot={1}>
        <Card bg={C.cre} style={base}><Emo size={96}>🔁</Emo><Tx size={34} style={{ marginTop: 10 }}>SEGUIMIENTO</Tx>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>{dias.map(([d, i]) => <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: t >= m(i) ? 1 : 0.3 }}><div style={{ width: 28, height: 28, borderRadius: 14, background: t >= m(i) ? C.ver : '#ccd2e0', color: '#fff', fontSize: 20, textAlign: 'center', lineHeight: '28px', fontFamily: BR, fontWeight: 800 }}>{t >= m(i) ? '✓' : ''}</div><Tx f={MO} size={24} w={500}>{d}</Tx></div>)}</div>
        </Card>
      </Pop>
      <Pop t={t} t0={W.res - 0.1} x={720} y={372} w={310} h={350} rot={-1}>
        <Card bg="#fff" style={base}><Tx size={34} style={{ textAlign: 'center' }}>EL CLIENTE DECIDE</Tx>
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ height: 96, borderRadius: 20, background: t >= W.si ? C.ver : '#d9f3e6', border: `4px solid ${C.navy}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= W.si ? 1 + 0.1 * Math.exp(-(t - W.si) * 8) : 1})` }}><Tx size={64} c={t >= W.si ? '#fff' : C.ver}>SÍ</Tx></div>
            <div style={{ height: 96, borderRadius: 20, background: t >= W.no ? C.rojo : '#fde1e1', border: `4px solid ${C.navy}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= W.no ? 1 + 0.1 * Math.exp(-(t - W.no) * 8) : 1})` }}><Tx size={64} c={t >= W.no ? '#fff' : C.rojo}>NO</Tx></div>
          </div>
        </Card>
      </Pop>
    </>
  )
}

/* ───── S7 · CTA ───── */
const S7 = ({ t, W, a }) => {
  const b = 1 + 0.035 * Math.sin(t * 7)
  return (
    <>
      <Pop t={t} t0={W.bot - 0.1} x={60} y={366} w={960} h={130}><Card bg={C.sol} sh={10} style={{ height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${b})` }}><Tx size={62}>👇 TOCA EL BOTÓN DE ABAJO</Tx></Card></Pop>
      <Pop t={t} t0={W.tre - 0.1} x={60} y={514} w={580} h={90} rot={-1}><Card bg="#fff" sh={7} style={{ height: 90, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px' }}><div style={{ background: C.navy, color: C.sol, borderRadius: 22, width: 44, height: 44, textAlign: 'center', lineHeight: '46px', fontFamily: BR, fontWeight: 800, fontSize: 30 }}>1</div><Tx size={34}>RESPONDE 3 PREGUNTAS</Tx></Card></Pop>
      <Pop t={t} t0={W.lla - 0.1} x={60} y={624} w={620} h={90} rot={1}><Card bg="#fff" sh={7} style={{ height: 90, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px' }}><div style={{ background: C.navy, color: C.sol, borderRadius: 22, width: 44, height: 44, textAlign: 'center', lineHeight: '46px', fontFamily: BR, fontWeight: 800, fontSize: 30 }}>2</div><Tx size={34}>AGENDA TU DIAGNÓSTICO</Tx></Card></Pop>
      <Pop t={t} t0={W.gra - 0.05} x={670} y={540} w={380} h={150} rot={8} from={0.3}><Card bg={C.ver} sh={10} style={{ height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.07 * Math.exp(-(t - W.gra) * 7)})` }}><Tx size={84} c="#fff">GRATIS</Tx></Card></Pop>
    </>
  )
}

/* ───── flecha al botón (bucle del CTA) ───── */
const Flecha = ({ t, a }) => {
  if (t < a) return null
  const i = pr(t, a, 0.3)
  return <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500 + Math.abs(Math.sin(t * 6)) * 26, textAlign: 'center', opacity: i, zIndex: 30 }}><Emo size={120}>👇</Emo></div>
}

/* ───── subtítulos grandes sobre la camiseta ───── */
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
  const fs = Math.min(84, Math.floor((1000 - z.p.length * 50) / (chars * 0.62)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: BR, fontWeight: 800, fontSize: fs, lineHeight: 1, color: act ? C.navy : '#fff', background: act ? C.sol : 'transparent', borderRadius: 14, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.7)', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta14 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => S[i] - 0.05
  const fin = (i) => (i < 7 ? S[i + 1] - 0.05 : En[7] + 0.5)
  const choques = [W[1].cer, W[2].con, W[3].esc, W[4].otr + 0.45, W[5].ins, W[6].si, W[7].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <Hud t={t} a={S[1]} W={W} />
          <Capa t={t} a={0} b={fin(0)}><S0 t={t} W={W[0]} /></Capa>
          <Capa t={t} a={ini(1)} b={fin(1)}><S1 t={t} W={W[1]} a={ini(1)} /></Capa>
          <Capa t={t} a={ini(2)} b={fin(2)}><S2 t={t} W={W[2]} a={ini(2)} /></Capa>
          <Capa t={t} a={ini(3)} b={fin(3)}><S3 t={t} W={W[3]} a={ini(3)} /></Capa>
          <Capa t={t} a={ini(4)} b={fin(4)}><S4 t={t} W={W[4]} a={ini(4)} /></Capa>
          <Capa t={t} a={ini(5)} b={fin(5)}><S5 t={t} W={W[5]} a={ini(5)} /></Capa>
          <Capa t={t} a={ini(6)} b={fin(6)}><S6 t={t} W={W[6]} a={ini(6)} /></Capa>
          <Capa t={t} a={ini(7)} b={fin(7)}><S7 t={t} W={W[7]} a={ini(7)} /></Capa>
          {[1, 2, 3, 4, 5, 6, 7].map((i) => <Barrido key={i} t={t} t0={S[i] - 0.14} />)}
          <Flecha t={t} a={W[7].bot - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
