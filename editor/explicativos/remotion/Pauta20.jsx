// Diseño «pauta20» (NIOVA · Clínicas 4 «Los que no vuelven» · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos sobre TU video: la pared blanca se vuelve una tarjeta EDITORIAL CÁLIDA (crema, terracota, café, titulares en serif itálica) con un CELULAR de lista de contactos que se desliza sin fin.
// Retención: «¿Cuántos volvieron?» en el segundo 0; los pacientes están «dormidos» (grises, 💤) y despiertan uno a uno cuando el sistema les escribe justo antes del control; un mapa de puntos cuenta cuántos volvieron
// (sin cifras inventadas) y el cierre pone el «30 min» gigante.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta20.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const C = { cre: '#f7efe2', cre2: '#fffaf1', ter: '#d4693a', caf: '#3b2416', ore: '#e2a84b', sal: '#6f9a72', are: '#e6d5b8', gri: '#a8957b', bla: '#fff', roj: '#c8442c' }
const SE = "'Instrument Serif', Georgia, serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta20'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif-Italic.ttf')})`, { style: 'italic' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif.ttf')})`),
      new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Se = ({ size = 90, c = C.caf, style, children }) => <div style={{ fontFamily: SE, fontStyle: 'italic', fontSize: size, color: c, lineHeight: 0.98, letterSpacing: -1, ...style }}>{children}</div>
const Ui = ({ size = 24, c = C.caf, w = 700, style, children }) => <div style={{ fontFamily: IT, fontWeight: w, fontSize: size, color: c, lineHeight: 1.1, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.12) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, from = 0.7, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `translateY(${(1 - pp(t, t0)) * 24}px) scale(${from + (1 - from) * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'left center', ...style }}>{children}</div>)

/* ───── pacientes ───── */
const NOM = ['María Gómez', 'Jorge Ruiz', 'Camila Torres', 'Andrés Silva', 'Laura Pérez', 'Pedro Díaz', 'Sofía Ramírez', 'Daniel Castro', 'Valentina Ríos', 'Mateo Vargas', 'Isabela León', 'Santiago Mora', 'Luisa Ortiz', 'Felipe Rojas', 'Carolina Vega', 'Nicolás Peña', 'Paula Herrera', 'David Navarro', 'Natalia Cruz', 'Sebastián Gil', 'Mariana Soto', 'Julián Paz', 'Andrea Cano', 'Esteban Luna', 'Juliana Roa', 'Tomás Bravo']
const N = NOM.length
const PAL = ['#d4693a', '#e2a84b', '#6f9a72', '#b5524a', '#c98a5b', '#7d8f69']
const despierta = (i, t, W) => {
  if (i === 3 && t >= W[1].vol + 0.2) return true
  if (i === 11 && t >= W[1].vol + 0.55) return true
  return t >= W[6].cta + 0.3 + ((i * 7) % N) * 0.3
}

const PX = 40, PY = 262, PW = 1000, PH = 506
const Panel = ({ children, oro }) => (
  <div style={{ position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 34, background: `radial-gradient(ellipse at 30% 20%, #fffaf1, ${C.cre})`, boxShadow: '0 22px 46px rgba(59,36,22,.32), 0 0 0 5px #fff', overflow: 'hidden', zIndex: 4 }}>
    <div style={{ position: 'absolute', inset: 0, opacity: 0.35, backgroundImage: `radial-gradient(${C.are} 1.2px, transparent 1.4px)`, backgroundSize: '14px 14px' }} />
    {children}
  </div>
)

/* ───── celular con lista que se desliza ───── */
const Celular = ({ t, W, oro, escribiendo, burbuja }) => {
  const off = (t * 140) % (N * 66), base = Math.floor(off / 66)
  return (
    <div style={{ position: 'absolute', left: 26, top: 16, width: 292, height: 474, borderRadius: 46, background: '#2a1a12', boxShadow: oro ? `0 0 0 6px ${C.ore}, 0 0 40px ${C.ore}` : '0 10px 24px rgba(59,36,22,.4)', padding: 10, boxSizing: 'border-box' }}>
      <div style={{ position: 'relative', width: 272, height: 454, borderRadius: 36, background: C.cre2, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 100, top: 8, width: 72, height: 18, borderRadius: 9, background: '#2a1a12', zIndex: 5 }} />
        <Ui size={22} c={C.caf} w={800} style={{ position: 'absolute', left: 20, top: 34 }}>Pacientes</Ui>
        <div style={{ position: 'absolute', left: 14, top: 68, right: 14, bottom: escribiendo ? 70 : 0, overflow: 'hidden' }}>
          {Array.from({ length: 9 }, (_, r) => {
            const i = (base + r) % N, y = r * 66 - (off % 66), des = despierta(i, t, W)
            return (
              <div key={r} style={{ position: 'absolute', left: 0, right: 0, top: y, height: 60, display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${C.are}` }}>
                <div style={{ width: 40, height: 40, borderRadius: 20, background: des ? PAL[i % PAL.length] : '#d9cdb8', color: '#fff', textAlign: 'center', lineHeight: '42px', fontFamily: IT, fontWeight: 800, fontSize: 18, flex: 'none' }}>{NOM[i][0]}</div>
                <div style={{ flex: 1, minWidth: 0 }}><Ui size={16} c={des ? C.caf : C.gri} w={700}>{NOM[i]}</Ui><Ui size={12} c={des ? C.sal : C.gri} w={500}>{des ? '✓ control agendado' : `última cita: hace ${8 + (i % 5)} meses`}</Ui></div>
                <Emo size={18}>{des ? '🦷' : '💤'}</Emo>
              </div>
            )
          })}
        </div>
        {escribiendo && <div style={{ position: 'absolute', left: 12, right: 12, bottom: 14, height: 48, borderRadius: 24, background: '#fff', border: `2px solid ${C.are}`, display: 'flex', alignItems: 'center', padding: '0 16px' }}><div style={{ width: 2, height: 24, background: C.caf, opacity: Math.floor(t * 2) % 2 }} /><Ui size={14} c={C.gri} w={500} style={{ marginLeft: 8 }}>Escribe un mensaje…</Ui></div>}
        {burbuja}
      </div>
    </div>
  )
}
const Mapa = ({ t, W, a }) => (
  <div style={{ position: 'absolute', left: 350, top: 410, width: 620, opacity: op(t, a, 0.3) }}>
    <Ui size={14} c={C.gri} w={600} style={{ letterSpacing: 3, marginBottom: 8 }}>MAPA DE PACIENTES · ● VOLVIERON · ○ DORMIDOS</Ui>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>{Array.from({ length: N }, (_, i) => { const d = despierta(i, t, W); return <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: d ? PAL[i % PAL.length] : 'transparent', border: `2.5px solid ${d ? PAL[i % PAL.length] : '#cdbd9f'}`, transform: d ? `scale(${1 + 0.4 * Math.exp(-(t - (i === 3 ? W[1].vol + 0.2 : i === 11 ? W[1].vol + 0.55 : W[6].cta + 0.3 + ((i * 7) % N) * 0.3)) * 6)})` : 'none' }} /> })}</div>
  </div>
)

/* ───── escenas (columna derecha x 350–970) ───── */
const RX = 350
const F0 = ({ t, W }) => (
  <>
    <Pop t={t} t0={0.05} x={RX} y={50} w={640} h={230} from={0.8}><Se size={116}>¿Cuántos <span style={{ color: C.ter }}>volvieron</span>?</Se></Pop>
    <Pop t={t} t0={W[0].pac} x={RX} y={300} w={620} h={50}><div style={{ display: 'inline-block', background: C.caf, borderRadius: 26, padding: '8px 22px' }}><Ui size={22} c={C.cre} w={700} style={{ letterSpacing: 3 }}>PACIENTES · AÑO PASADO</Ui></div></Pop>
  </>
)
const F1 = ({ t, W }) => (
  <>
    <Pop t={t} t0={W[1].vol - 0.4} x={RX} y={46} w={640} h={200}><Se size={86}>¿cuántos <span style={{ color: C.ter }}>volvieron</span> a un control?</Se></Pop>
    <Pop t={t} t0={W[1].con} x={RX} y={270} w={620} h={70}><div style={{ display: 'inline-block', background: C.ter, borderRadius: 30, padding: '10px 28px' }}><Ui size={30} c="#fff" w={800}>🦷 CONTROL</Ui></div></Pop>
    <Pop t={t} t0={W[1].vol + 0.4} x={RX + 270} y={276} w={340} h={50} rot={-2}><Se size={46} c={C.sal}>…solo unos pocos</Se></Pop>
  </>
)
const F2 = ({ t, W }) => (
  <>
    <Se size={62} style={{ position: 'absolute', left: RX, top: 40, opacity: op(t, 4.4) }}>¿y cuántos volvieron a…</Se>
    {[[W[2].con, 'Control', C.ter, '🦷'], [W[2].man, 'Mantenimiento', C.ore, '🛠️'], [W[2].ret, 'Retoque', C.sal, '✨']].map(([t0, n, c, e], i) => (
      <Pop key={n} t={t} t0={t0 - 0.1} x={RX} y={130 + i * 94} w={600} h={80} rot={i % 2 ? 1 : -1}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `3px solid ${c}`, borderRadius: 40, padding: '10px 26px', boxShadow: '0 10px 20px rgba(59,36,22,.14)' }}>
          <Emo size={40}>{e}</Emo><Ui size={34} c={C.caf} w={800}>{n}</Ui><Se size={50} c={c} style={{ marginLeft: 'auto' }}>¿?</Se>
        </div>
      </Pop>
    ))}
  </>
)
const F3 = ({ t, W }) => (
  <>
    <Pop t={t} t0={W[3].bas - 0.1} x={RX} y={40} w={620} h={60}><div style={{ display: 'inline-block', background: C.ore, borderRadius: 14, padding: '6px 20px' }}><Ui size={24} c={C.caf} w={800} style={{ letterSpacing: 3 }}>TU BASE DE PACIENTES</Ui></div></Pop>
    <Pop t={t} t0={W[3].pla - 0.1} x={RX} y={120} w={640} h={240} from={0.8}><Se size={120}>la plata más <span style={{ color: C.ter }}>fácil</span></Se></Pop>
    {t >= W[3].pla && Array.from({ length: 8 }, (_, i) => { const d = ((t - W[3].pla) * 0.8 + i / 8) % 1; return <Emo key={i} size={36 + rnd(i, 2) * 14} style={{ position: 'absolute', left: RX + 380 + rnd(i) * 230, top: 300 - d * 220, opacity: 1 - d }}>💰</Emo> })}
  </>
)
const F4 = ({ t, W }) => (
  <>
    <Pop t={t} t0={W[4].con - 0.1} x={RX} y={46} w={630} h={130}><Se size={92}>ya te <span style={{ color: C.ter }}>conocen</span></Se></Pop>
    <Pop t={t} t0={W[4].fia - 0.1} x={RX} y={180} w={630} h={130}><Se size={92}>y <span style={{ color: C.sal }}>confían</span> en ti</Se></Pop>
    {t >= W[4].fia && <Pop t={t} t0={W[4].fia} x={RX} y={310} w={620} h={60}><div style={{ fontSize: 44, letterSpacing: 6 }}>⭐⭐⭐⭐⭐</div></Pop>}
    <Pop t={t} t0={W[4].con} x={RX + 440} y={290} w={160} h={100} rot={8}><Emo size={80}>🤝</Emo></Pop>
  </>
)
const F5 = ({ t, W }) => (
  <>
    <Pop t={t} t0={W[5].gra - 0.2} x={RX} y={40} w={630} h={90}><Ui size={28} c={C.roj} w={800} style={{ letterSpacing: 2 }}>PERO HAY UN PROBLEMA MUY GRANDE</Ui></Pop>
    <Pop t={t} t0={W[5].nad - 0.1} x={RX} y={110} w={640} h={260} from={0.8}>
      <div style={{ position: 'relative', display: 'inline-block' }}><Se size={150}>nadie</Se></div>
      <Se size={110} style={{ marginTop: 4 }}>les <span style={{ color: C.ter, textDecoration: 'line-through', textDecorationThickness: 7 }}>escribe</span></Se>
    </Pop>
    {t >= W[5].esc && <Pop t={t} t0={W[5].esc} x={RX + 400} y={90} w={220} h={110} rot={6}><div style={{ background: C.roj, borderRadius: 28, textAlign: 'center', padding: '10px 0' }}><Ui size={64} c="#fff" w={900}>0</Ui><Ui size={18} c="#fff" w={700}>MENSAJES</Ui></div></Pop>}
  </>
)
const F6 = ({ t, W }) => (
  <>
    <Pop t={t} t0={W[6].age - 0.1} x={RX} y={34} w={630} h={50}><div style={{ display: 'inline-block', background: C.caf, borderRadius: 24, padding: '6px 20px' }}><Ui size={20} c={C.cre} w={700} style={{ letterSpacing: 3 }}>🤖 AGENCIA IA · SISTEMA</Ui></div></Pop>
    {[[W[6].con, 'Control', 'justo antes del control', C.ter], [W[6].man, 'Mantenimiento', 'tu mantenimiento', C.ore], [W[6].tra, 'Siguiente tratamiento', 'el siguiente tratamiento', C.sal]].map(([t0, n, sub, c], i) => (
      <Pop key={n} t={t} t0={t0 - 0.15} x={RX} y={100 + i * 96} w={620} h={84}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 24, borderLeft: `10px solid ${c}`, padding: '10px 22px', boxShadow: '0 10px 20px rgba(59,36,22,.14)' }}>
          <div style={{ width: 46, height: 46, borderRadius: 23, background: c, textAlign: 'center', lineHeight: '48px', color: '#fff', fontFamily: IT, fontWeight: 900, fontSize: 24 }}>{i + 1}</div>
          <div><Se size={38}>{n}</Se><Ui size={14} c={C.gri} w={600}>📅 mensaje automático antes de la cita</Ui></div>
        </div>
      </Pop>
    ))}
    <Pop t={t} t0={W[6].aut - 0.1} x={RX + 330} y={28} w={300} h={56} rot={-2} from={0.5}><div style={{ background: C.ter, borderRadius: 30, textAlign: 'center', padding: '8px 0', transform: `scale(${1 + 0.07 * Math.exp(-(t - W[6].aut) * 7)})` }}><Ui size={22} c="#fff" w={800}>⚙️ AUTOMÁTICO</Ui></div></Pop>
  </>
)
const F7 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.05} x={RX} y={300} w={620} h={80}><Se size={60} c={C.gri}>de esa manera…</Se></Pop>
    <Pop t={t} t0={W[7].per - 0.2} x={RX} y={40} w={630} h={140}><Se size={96}>dejas de <span style={{ color: C.roj, textDecoration: 'line-through', textDecorationThickness: 6 }}>perder</span></Se></Pop>
    <Pop t={t} t0={W[7].cli - 0.1} x={RX} y={180} w={630} h={130}><Se size={90}>clientes que <span style={{ color: C.sal }}>ya te conocen</span></Se></Pop>
    <Pop t={t} t0={W[7].con} x={RX + 440} y={310} w={170} h={70} rot={4}><Emo size={60}>💚</Emo></Pop>
  </>
)
const F8 = ({ t, W, a }) => {
  const pul = 1 + 0.035 * Math.sin(t * 7)
  return (
    <>
      {t < W[8].lla - 0.5 && <Pop t={t} t0={a + 0.05} x={RX} y={60} w={640} h={250} from={0.8}><Se size={110}>¿quieres <span style={{ color: C.ter }}>saber más</span>?</Se></Pop>}
      <Pop t={t} t0={W[8].lla - 0.5} x={RX} y={28} w={300} h={220} from={0.5}><Se size={210} c={C.ter}>30</Se></Pop>
      <Pop t={t} t0={W[8].min - 0.1} x={RX + 190} y={160} w={400} h={90}><Se size={70}>minutos</Se></Pop>
      <Pop t={t} t0={W[8].lla - 0.1} x={RX} y={262} w={620} h={50}><Ui size={26} c={C.caf} w={800} style={{ letterSpacing: 2 }}>LLAMADA DE DIAGNÓSTICO</Ui></Pop>
      <Pop t={t} t0={W[8].cli - 0.15} x={RX} y={330} w={620} h={96}><div style={{ background: C.ter, borderRadius: 48, textAlign: 'center', padding: '22px 0', boxShadow: '0 16px 30px rgba(212,105,58,.5)', transform: `scale(${pul})` }}><Ui size={36} c="#fff" w={800}>Dale clic acá abajo ↓</Ui></div></Pop>
      {t >= W[8].gra - 0.05 && <Pop t={t} t0={W[8].gra - 0.05} x={RX + 470} y={36} w={170} h={170} rot={12} from={0.2}><div style={{ width: 170, height: 170, borderRadius: 85, background: C.ore, border: '6px solid #fff', boxShadow: '0 12px 26px rgba(0,0,0,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}><Ui size={34} c={C.caf} w={900}>GRATIS</Ui></div></Pop>}
    </>
  )
}
const Flecha = ({ t, a }) => (t < a ? null : <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500 + Math.abs(Math.sin(t * 6)) * 26, textAlign: 'center', opacity: pr(t, a, 0.3), zIndex: 30 }}><Emo size={120}>👇</Emo></div>)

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
  const fs = Math.min(80, Math.floor((1000 - z.p.length * 50) / (chars * 0.62)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: IT, fontWeight: 900, fontSize: fs, lineHeight: 1, color: act ? C.cre2 : '#fff', background: act ? C.ter : 'transparent', borderRadius: 16, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.75)', boxShadow: act ? '0 8px 18px rgba(212,105,58,.55)' : 'none', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta20 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => (i === 0 ? 0 : S[i] - 0.04)
  const fin = (i) => (i < 8 ? S[i + 1] - 0.04 : En[8] + 0.5)
  const choques = [W[1].vol, W[3].pla, W[4].fia, W[5].nad, W[6].aut, W[7].con, W[8].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const entra = pp(t, 0, 0.4)
  const Es = [F0, F1, F2, F3, F4, F5, F6, F7, F8]
  const f = (i) => t >= ini(i) - 0.02 && t < fin(i) + 0.02
  const burbuja = (t >= W[6].cta - 0.05 && t < S[7]) ? (
    <div style={{ position: 'absolute', left: 14, right: 14, bottom: 46, zIndex: 8 }}>
      <div style={{ background: C.ter, borderRadius: '20px 20px 20px 4px', padding: '10px 14px', opacity: op(t, W[6].cta - 0.05), transform: `scale(${0.8 + 0.2 * pp(t, W[6].cta - 0.05)})`, transformOrigin: 'left bottom', boxShadow: '0 8px 16px rgba(0,0,0,.25)' }}><Ui size={14} c="#fff" w={600}>Hola Sofía 🦷 tu control es la próxima semana. ¿Te agendo?</Ui></div>
      {t >= W[6].jus && <div style={{ marginTop: 8, marginLeft: 60, background: '#fff', border: `2px solid ${C.sal}`, borderRadius: '20px 20px 4px 20px', padding: '8px 14px', opacity: op(t, W[6].jus), transform: `scale(${0.8 + 0.2 * pp(t, W[6].jus)})`, transformOrigin: 'right bottom' }}><Ui size={14} c={C.caf} w={700}>Sí, agéndame 🙌</Ui></div>}
    </div>
  ) : null
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <div style={{ opacity: clamp(entra * 3), transform: `translateY(${(1 - entra) * -50}px) rotate(${(1 - entra) * -1.5}deg)` }}>
            <Panel>
              <Celular t={t} W={W} oro={f(3)} escribiendo={f(5) || (t >= W[6].cta - 0.1 && t < S[7])} burbuja={burbuja} />
              {t >= S[1] && t < S[8] && <Mapa t={t} W={W} a={S[1]} />}
              {Es.map((F, i) => (f(i) ? <div key={i} style={{ position: 'absolute', inset: 0, opacity: Math.min(clamp((t - ini(i)) / 0.2), clamp((fin(i) - t) / 0.15)) }}><F t={t} W={W} a={ini(i)} /></div> : null))}
            </Panel>
          </div>
          <Flecha t={t} a={W[8].cli - 0.1} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
