// Diseño «pauta6» (NIOVA · «un colegio, una ferretería y un consultorio», 9:16 = 1080×1920).
// Tu cara arriba (16:9 completo) en un marco de CRISTAL cuyo color cambia con cada caso (violeta → azul colegio → naranja ferretería → verde agua consultorio → dorado cierre) sobre una aurora oscura.
// Abajo el escenario: 3 mundos → SIN CONTROL → por caso, el caos de papeles se arremolina y se ordena en una laptop 3D con la pantalla del sistema (datos inventados) → los tres sistemas en
// abanico → boleto de la llamada GRATUITA (30 min). Tipografía: Syne (títulos) + Inter Tight (interfaz). Subtítulo sin caja, justo debajo de tu cara.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta6.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const BG = '#070a14'
const Y = { vio: '#8b5cf6', azu: '#3b82f6', nar: '#ff8a1f', ver: '#14d3b4', oro: '#ffd23f', roj: '#ff4d5e', bla: '#fff', gri: '#94a3b8' }
const SY = "'Syne', 'Arial Black', sans-serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const FACE = { x: 24, y: 184, w: 1032, h: 560 }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta6'))
  React.useEffect(() => {
    const caras = [new FontFace('Syne', `url(${staticFile('Syne.ttf')})`, { weight: '400 800' }), new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = IT, size = 40, c = '#fff', w = 700, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})` }

// color activo según el caso (con fundido de 0,5 s)
const colorEn = (t, S) => {
  const seg = [[0, Y.vio], [S[3] - 0.1, Y.azu], [S[5] - 0.1, Y.nar], [S[7] - 0.1, Y.ver], [S[9] - 0.1, Y.vio], [S[10] - 0.1, Y.oro]]
  let c = seg[0][1]
  for (let i = 1; i < seg.length; i++) { if (t >= seg[i][0]) c = mix(seg[i - 1][1], seg[i][1], clamp((t - seg[i][0]) / 0.5)); }
  return c
}

/* ───── marco de cristal con tu cara + aurora ───── */
const Marco = ({ t, S }) => {
  const c = colorEn(t, S)
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 780, width: 1080, height: 1140, overflow: 'hidden', zIndex: 1 }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 200 + i * 300 + Math.sin(t * 0.7 + i * 2) * 110, top: 260 + Math.cos(t * 0.6 + i) * 160, width: 640, height: 640, marginLeft: -320, marginTop: -320, borderRadius: '50%', background: `radial-gradient(circle, ${c}, transparent 68%)`, opacity: i === 1 ? 0.34 : 0.22, filter: 'blur(30px)' }} />)}
      </div>
      <div style={{ position: 'absolute', left: FACE.x, top: FACE.y, width: FACE.w, height: FACE.h, borderRadius: 44, boxShadow: `0 0 0 2400px ${BG}`, zIndex: 2 }} />
      <div style={{ position: 'absolute', left: FACE.x, top: FACE.y, width: FACE.w, height: FACE.h, borderRadius: 44, border: `5px solid ${c}`, boxShadow: `0 0 36px ${c}, inset 0 0 28px ${c}55`, boxSizing: 'border-box', zIndex: 3 }} />
      <Tx f={SY} size={26} c="#fff" w={800} style={{ position: 'absolute', left: 60, top: 150, letterSpacing: 7, opacity: 0.75, zIndex: 4 }}>NIOVA.IA</Tx>
    </>
  )
}

/* ───── intro: tres mundos y SIN CONTROL ───── */
const MUNDOS = [['🏫', 'COLEGIO', Y.azu, 'col'], ['🔧', 'FERRETERÍA', Y.nar, 'fer'], ['🩺', 'CONSULTORIO', Y.ver, 'con']]
const Intro = ({ t, W, S }) => {
  const fin = pr(t, S[3] - 0.25, 0.3, io3), ctl = pr(t, W[2].ctl - 0.05, 0.3, outB), caos = t > W[2].ctl ? Math.exp(-(t - W[2].ctl) * 7) : 0
  const bad = pr(t, W[1].pro - 0.05, 0.3, outB)
  if (t > S[3] + 0.2) return null
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 10, opacity: 1 - fin, transform: `translateY(${fin * 160}px)` }}>
      {MUNDOS.map(([e, n, c, k], i) => {
        const q = pr(t, W[0][k] - 0.1, 0.45, outB)
        return <div key={i} style={{ position: 'absolute', left: 40 + i * 350, top: 930, width: 320, height: 330, borderRadius: 34, background: `linear-gradient(160deg, ${c}44, rgba(255,255,255,.05))`, border: `3px solid ${c}`, boxShadow: `0 0 30px ${c}66`, backdropFilter: 'blur(6px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 160}px) scale(${0.7 + 0.3 * q}) translateX(${Math.sin(t * 80 + i) * 9 * caos}px)`, zIndex: 20 }}>
          <Emo size={120} style={{ transform: `rotate(${Math.sin(t * 2 + i) * 4}deg)` }}>{e}</Emo><Tx f={SY} size={27} c="#fff" w={800} style={{ letterSpacing: 0, whiteSpace: 'nowrap' }}>{n}</Tx>
          {bad > 0 && <div style={{ position: 'absolute', right: -14, top: -18, width: 58, height: 58, borderRadius: '50%', background: Y.roj, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${bad * (1 + 0.12 * Math.sin(t * 10 + i))})` }}><Tx f={SY} size={38} c="#fff" w={800}>!</Tx></div>}
        </div>
      })}
      {ctl > 0 && <Abs x={80} y={1010} o={clamp(ctl * 4)} s={2.5 - 1.5 * ctl} r={-6 * ctl} origen="50% 50%" style={{ zIndex: 30 }}><div style={{ background: Y.roj, border: '8px solid #fff', borderRadius: 22, padding: '4px 40px 8px', boxShadow: '0 14px 0 rgba(0,0,0,.5)' }}><Tx f={SY} size={112} c="#fff" w={800} style={{ letterSpacing: 2, whiteSpace: 'nowrap' }}>SIN CONTROL</Tx></div></Abs>}
    </div>
  )
}

/* ───── caos de papeles que se arremolina hacia el centro ───── */
const Caos = ({ t, a, orden, items, notas }) => {
  if (t < a - 0.02 || t > orden + 0.5) return null
  const conv = pr(t, orden - 0.45, 0.45, io3)
  return (
    <>
      {items.map((e, i) => {
        const q = pr(t, a + i * 0.07, 0.35, outB), x0 = 70 + rnd(i, 1) * 840, y0 = 900 + rnd(i, 2) * 470, ang = t * (rnd(i, 3) - 0.5) * 3 + rnd(i, 4) * 6
        const x = x0 + Math.sin(t * 1.6 + i) * 22 + (540 - x0) * conv, y = y0 + Math.cos(t * 1.3 + i * 2) * 18 + (1130 - y0) * conv
        return <div key={i} style={{ position: 'absolute', left: x, top: y, opacity: clamp(q * 3) * (1 - conv * 0.9), transform: `scale(${(0.5 + 0.5 * q) * (1 - conv * 0.6)}) rotate(${ang * 20 + conv * 540}deg)`, zIndex: 20 }}><Emo size={92 + rnd(i, 5) * 40}>{e}</Emo></div>
      })}
      {notas.map((n, i) => {
        const q = pr(t, a + 0.25 + i * 0.35, 0.4, outB), x = 60 + i * 340 + (i % 2) * 20, y = 1010 + (i % 2) * 190 + Math.sin(t * 2 + i) * 8
        return <div key={i} style={{ position: 'absolute', left: x * (1 - conv) + 340 * conv, top: y * (1 - conv) + 1130 * conv, opacity: clamp(q * 3) * (1 - conv), transform: `rotate(${(i - 1) * 6}deg) scale(${0.5 + 0.5 * q})`, background: '#fff', borderRadius: '22px 22px 22px 6px', padding: '10px 26px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', zIndex: 22 }}><Tx f={IT} size={34} c="#0b1020" w={800} style={{ whiteSpace: 'nowrap' }}>{n}</Tx></div>
      })}
    </>
  )
}

/* ───── laptop 3D ───── */
const UIW = 892, UIH = 547
const Laptop = ({ t, a, b, color, children, esc = 1, x = 80, y = 880, ry0 = -48 }) => {
  if (t < a - 0.02 || t > b + 0.5) return null
  const q = pr(t, a, 0.7, outB), sal = pr(t, b, 0.45, io3)
  const flot = Math.sin(t * 1.4) * 7
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 920, height: 600, transform: `perspective(1900px) translateX(${(1 - q) * 880 - sal * 900}px) translateY(${flot}px) rotateY(${(1 - q) * ry0 + sal * 48}deg) scale(${esc})`, transformOrigin: '50% 0', opacity: clamp(q * 3) * (1 - sal * 0.6), zIndex: 25, filter: `drop-shadow(0 30px 50px rgba(0,0,0,.6)) drop-shadow(0 0 40px ${color}55)` }}>
      <div style={{ width: 920, height: 575, borderRadius: 26, background: '#0b0d12', padding: 14, boxSizing: 'border-box', border: '3px solid #2a2f3d' }}>
        <div style={{ width: UIW, height: UIH, borderRadius: 14, overflow: 'hidden', position: 'relative', background: '#fff' }}>{children}</div>
      </div>
      <div style={{ width: 1000, height: 20, marginLeft: -40, background: 'linear-gradient(180deg, #3a4052, #1b1f2b)', borderRadius: '0 0 24px 24px' }} />
    </div>
  )
}
const Chip = ({ c, children }) => <div style={{ background: `${c}22`, color: c, border: `2px solid ${c}`, borderRadius: 30, padding: '2px 16px', fontFamily: IT, fontWeight: 800, fontSize: 18, whiteSpace: 'nowrap' }}>{children}</div>
const Stat = ({ t0, lt, x, y, w = 214, label, val, c, sub }) => { const q = pr(lt, t0, 0.35, outB); return <div style={{ position: 'absolute', left: x, top: y, width: w, height: 104, borderRadius: 16, background: '#fff', boxShadow: '0 6px 18px rgba(15,23,42,.1)', padding: '14px 18px', opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 24}px)` }}><Tx f={IT} size={15} c="#64748b" w={700}>{label}</Tx><Tx f={SY} size={34} c={c} w={800} style={{ marginTop: 6 }}>{val}</Tx>{sub && <Tx f={IT} size={14} c="#64748b" w={600} style={{ marginTop: 2 }}>{sub}</Tx>}</div> }
const Side = ({ bg, items, act, logo }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 170, height: UIH, background: bg }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '22px 18px' }}><div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={24}>{logo}</Emo></div></div>
    {items.map((m, i) => <div key={i} style={{ margin: '4px 12px', padding: '11px 14px', borderRadius: 12, background: i === act ? 'rgba(255,255,255,.18)' : 'transparent' }}><Tx f={IT} size={17} c="#fff" w={i === act ? 800 : 500} style={{ opacity: i === act ? 1 : 0.7 }}>{m}</Tx></div>)}
  </div>
)
const Fila = ({ lt, t0, cols, h = 60 }) => { const q = pr(lt, t0, 0.3, out3); return <div style={{ display: 'flex', alignItems: 'center', height: h, padding: '0 22px', borderBottom: '2px solid #e8edf5', opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 40}px)` }}>{cols}</div> }

const ColegioUI = ({ lt }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#eef3fb' }}>
    <Side bg="#0c2455" items={['Panel', 'Compras', 'Aprobaciones', 'Proveedores', 'Reportes']} act={2} logo="🏫" />
    <Tx f={SY} size={28} c="#0f172a" w={800} style={{ position: 'absolute', left: 196, top: 24 }}>Compras · Aprobaciones</Tx>
    <Stat lt={lt} t0={0.25} x={196} y={80} label="PEDIDOS ACTIVOS" val={Math.round(14 * io3(clamp((lt - 0.25) / 0.7)))} c="#1d4ed8" />
    <Stat lt={lt} t0={0.37} x={426} y={80} label="POR APROBAR" val={Math.round(8 * io3(clamp((lt - 0.37) / 0.7)))} c="#d97706" />
    <Stat lt={lt} t0={0.49} x={656} y={80} label="PRESUPUESTO USADO" val={`${Math.round(68 * io3(clamp((lt - 0.49) / 0.8)))}%`} c="#047857" />
    <div style={{ position: 'absolute', left: 196, top: 204, width: 674, borderRadius: 16, background: '#fff', boxShadow: '0 6px 18px rgba(15,23,42,.1)', overflow: 'hidden' }}>
      <div style={{ padding: '12px 22px', background: '#f8fafc' }}><Tx f={IT} size={15} c="#64748b" w={800} style={{ letterSpacing: 2 }}>SOLICITUDES RECIENTES</Tx></div>
      {[['Papelería · Resmas A4', 'Coordinación', '$1.240.000', 'Aprobada', '#047857'], ['Aseo · Insumos', 'Administración', '$860.000', 'Pendiente', '#d97706'], ['Deportes · Balones', 'Ed. Física', '$2.100.000', 'En revisión', '#1d4ed8'], ['Laboratorio · Reactivos', 'Ciencias', '$3.450.000', 'Aprobada', '#047857']].map((r, i) => (
        <Fila key={i} lt={lt} t0={0.8 + i * 0.16} cols={<><Tx f={IT} size={19} c="#0f172a" w={700} style={{ width: 240 }}>{r[0]}</Tx><Tx f={IT} size={17} c="#64748b" w={600} style={{ width: 160 }}>{r[1]}</Tx><Tx f={IT} size={19} c="#0f172a" w={800} style={{ width: 130 }}>{r[2]}</Tx><Chip c={r[4]}>{r[3]}</Chip></>} />
      ))}
    </div>
  </div>
)
const FerreteriaUI = ({ lt }) => {
  const bars = [46, 64, 52, 80, 70, 96, 58]
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff6ec' }}>
      <Side bg="#3b1d08" items={['Ventas', 'Inventario', 'Clientes', 'Deudas', 'Reportes']} act={1} logo="🔧" />
      <Tx f={SY} size={28} c="#3b1d08" w={800} style={{ position: 'absolute', left: 196, top: 24 }}>Resumen del día</Tx>
      <Stat lt={lt} t0={0.25} x={196} y={80} label="VENTAS HOY" val={`$${String(Math.round(4280000 * io3(clamp((lt - 0.25) / 0.8)))).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`} c="#c2410c" sub="▲ 12% vs ayer" />
      <Stat lt={lt} t0={0.37} x={426} y={80} label="PRODUCTOS EN STOCK" val={String(Math.round(1832 * io3(clamp((lt - 0.37) / 0.8)))).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} c="#0f172a" />
      <Stat lt={lt} t0={0.49} x={656} y={80} label="POR COBRAR" val={`$${String(Math.round(12450000 * io3(clamp((lt - 0.49) / 0.8)))).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`} c="#b91c1c" />
      <div style={{ position: 'absolute', left: 196, top: 204, width: 404, height: 316, borderRadius: 16, background: '#fff', boxShadow: '0 6px 18px rgba(59,29,8,.1)', padding: '14px 20px' }}>
        <Tx f={IT} size={15} c="#78716c" w={800} style={{ letterSpacing: 2 }}>VENTAS DE LA SEMANA</Tx>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 230, marginTop: 12 }}>{bars.map((b, i) => { const q = pr(lt, 0.7 + i * 0.08, 0.5, outB); return <div key={i} style={{ flex: 1, height: `${b * q * 2.2}px`, background: i === 5 ? '#ea580c' : '#fdba74', borderRadius: '8px 8px 0 0' }} /> })}</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>{['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <Tx key={i} f={IT} size={14} c="#78716c" w={700} style={{ flex: 1, textAlign: 'center' }}>{d}</Tx>)}</div>
      </div>
      <div style={{ position: 'absolute', left: 618, top: 204, width: 252, height: 316, borderRadius: 16, background: '#fff', boxShadow: '0 6px 18px rgba(59,29,8,.1)', padding: '14px 18px' }}>
        <Tx f={IT} size={15} c="#78716c" w={800} style={{ letterSpacing: 2 }}>STOCK BAJO</Tx>
        {[['Cemento 50 kg', 12, 0.18], ['Pintura blanca', 5, 0.08], ['Tornillo 2"', 28, 0.3], ['Cable #12', 9, 0.14]].map(([n, u, p], i) => { const q = pr(lt, 0.9 + i * 0.14, 0.35, out3); return <div key={i} style={{ marginTop: 16, opacity: clamp(q * 3) }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><Tx f={IT} size={17} c="#292524" w={700}>{n}</Tx><Tx f={IT} size={17} c="#b91c1c" w={800}>{u} und</Tx></div><div style={{ height: 9, background: '#fee2e2', borderRadius: 5, marginTop: 6 }}><div style={{ width: `${p * 100 * q}%`, height: '100%', background: '#dc2626', borderRadius: 5 }} /></div></div> })}
      </div>
    </div>
  )
}
const ConsultorioUI = ({ lt }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#effbf8' }}>
    <Side bg="#06403a" items={['Agenda', 'Pacientes', 'Historias', 'Cobros', 'Reportes']} act={0} logo="🩺" />
    <Tx f={SY} size={28} c="#06403a" w={800} style={{ position: 'absolute', left: 196, top: 24 }}>Agenda · Hoy</Tx>
    <div style={{ position: 'absolute', right: 26, top: 24 }}><Chip c="#0f766e">{Math.round(14 * io3(clamp((lt - 0.2) / 0.6)))} citas</Chip></div>
    <div style={{ position: 'absolute', left: 196, top: 80, width: 436, borderRadius: 16, background: '#fff', boxShadow: '0 6px 18px rgba(6,64,58,.1)', overflow: 'hidden' }}>
      {[['8:00', 'María López', 'Control', '#0f766e'], ['8:30', 'Juan Pérez', 'Primera vez', '#1d4ed8'], ['9:00', 'Ana Ruiz', 'Seguimiento', '#7c3aed'], ['9:30', 'Libre', '—', '#94a3b8'], ['10:00', 'Carlos Gil', 'Examen', '#d97706'], ['10:30', 'Sofía Mora', 'Control', '#0f766e'], ['11:00', 'Libre', '—', '#94a3b8']].map(([h, n, m, c], i) => (
        <Fila key={i} lt={lt} t0={0.3 + i * 0.12} h={64} cols={<><Tx f={SY} size={20} c="#64748b" w={800} style={{ width: 80 }}>{h}</Tx><div style={{ flex: 1, background: `${c}18`, borderLeft: `6px solid ${c}`, borderRadius: 10, padding: '8px 14px' }}><Tx f={IT} size={19} c="#0f172a" w={800}>{n}</Tx><Tx f={IT} size={14} c={c} w={700}>{m}</Tx></div></>} />
      ))}
    </div>
    {(() => { const q = pr(lt, 0.9, 0.5, outB); return <div style={{ position: 'absolute', left: 650, top: 80, width: 216, height: 440, borderRadius: 16, background: '#fff', boxShadow: '0 6px 18px rgba(6,64,58,.1)', padding: '20px 18px', opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 60}px)`, textAlign: 'center' }}>
      <div style={{ width: 92, height: 92, borderRadius: '50%', background: '#ccfbf1', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={52}>👩</Emo></div>
      <Tx f={SY} size={22} c="#06403a" w={800} style={{ marginTop: 12 }}>María López</Tx><Tx f={IT} size={15} c="#64748b" w={700}>Próxima cita · 8:00</Tx>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18, alignItems: 'center' }}><Chip c="#dc2626">Alergia: penicilina</Chip><Chip c="#0f766e">12 visitas</Chip><Chip c="#7c3aed">Historia al día ✓</Chip></div>
    </div> })()}
  </div>
)

const CASOS = [
  { i: 3, o: 4, color: Y.azu, UI: ColegioUI, items: ['📄', '📁', '🗂️', '📑', '✏️', '📎', '🗃️', '📋'], notas: ['¿dónde está el listado?', '¿quién lo aprobó?', 'ya no sé en qué carpeta'], nombre: 'COLEGIO' },
  { i: 5, o: 6, color: Y.nar, UI: FerreteriaUI, items: ['🔩', '🧰', '🧾', '🛒', '🔨', '📦', '🪛', '🧱'], notas: ['¿cuánto vendí hoy?', '¿qué hay en bodega?', '¿quién me debe?'], nombre: 'FERRETERÍA' },
  { i: 7, o: 8, color: Y.ver, UI: ConsultorioUI, items: ['📅', '🩺', '📋', '☎️', '💊', '🗒️', '📞', '🩻'], notas: ['¿quién sigue?', '¿a qué hora era?', 'se me cruzaron dos citas'], nombre: 'CONSULTORIO' },
]
const Caso = ({ t, c, W, S }) => {
  const a = S[c.i] - 0.05, ord = W[c.o].aho ?? W[c.o].sol, b = S[c.i + 2] - 0.08
  const o = c.o === 6 ? W[6].sol - 0.1 : W[c.o].aho - 0.1
  const lt = t - o
  const label = pr(t, a, 0.4, outB), flash = t > o && t < o + 0.35 ? 1 - (t - o) / 0.35 : 0
  return (
    <>
      {t < o + 0.2 && <Abs x={40} y={884} o={clamp(label * 3) * (1 - pr(t, o - 0.1, 0.3))} s={0.7 + 0.3 * label} origen="0 0" style={{ zIndex: 28 }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: c.color, borderRadius: 40, padding: '6px 28px 8px', boxShadow: `0 0 30px ${c.color}99` }}><Tx f={SY} size={34} c={BG} w={800} style={{ letterSpacing: 2 }}>{c.nombre}</Tx><Tx f={IT} size={24} c={BG} w={800}>· sin control</Tx></div></Abs>}
      <Caos t={t} a={a} orden={o} items={c.items} notas={c.notas} />
      <Laptop t={t} a={o} b={b} color={c.color}>{<c.UI lt={Math.max(0, lt - 0.5)} />}</Laptop>
      {flash > 0 && <div style={{ position: 'absolute', left: 0, top: 800, width: 1080, height: 700, background: `radial-gradient(ellipse at 50% 55%, ${c.color}, transparent 65%)`, opacity: flash * 0.8, zIndex: 24 }} />}
    </>
  )
}

/* ───── abanico de los tres sistemas ───── */
const Abanico = ({ t, W, S, fin }) => {
  const q = pr(t, S[9] - 0.05, 0.55, outB), dis = pr(t, W[9].dis - 0.08, 0.4, outB), sal = pr(t, fin - 0.05, 0.3, io3)
  if (t < S[9] - 0.1 || t > fin + 0.4) return null
  const L = [[ColegioUI, Y.azu, -300, 28, 'COLEGIO'], [FerreteriaUI, Y.nar, 300, -28, 'FERRETERÍA'], [ConsultorioUI, Y.ver, 0, 0, 'CONSULTORIO']]
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 10, opacity: 1 - sal }}>
      <Abs x={0} y={888} o={clamp(dis * 3)} s={0.6 + 0.4 * dis} style={{ width: 1080, textAlign: 'center', zIndex: 30 }}><Tx f={SY} size={50} c="#fff" w={800} style={{ textShadow: `0 0 40px ${Y.vio}`, letterSpacing: 0, whiteSpace: 'nowrap' }}>CADA UNO, <span style={{ color: Y.oro }}>DISTINTO</span></Tx></Abs>
      {[0, 1, 2].map((k) => { const [UI, c, dx, ry, n] = L[k], qq = pr(t, S[9] + 0.12 + k * 0.18, 0.55, outB); return (
        <div key={k} style={{ position: 'absolute', left: 80 + dx, top: 1010 + (k === 2 ? 40 : 0) - (1 - qq) * 300, width: 920, height: 600, transform: `perspective(1600px) rotateY(${ry}deg) scale(${k === 2 ? 0.42 : 0.38})`, transformOrigin: '50% 0', opacity: clamp(qq * 3) * q, zIndex: k === 2 ? 32 : 31, filter: `drop-shadow(0 20px 30px rgba(0,0,0,.6)) drop-shadow(0 0 30px ${c}77)` }}>
          <div style={{ width: 920, height: 575, borderRadius: 26, background: '#0b0d12', padding: 14, boxSizing: 'border-box', border: '3px solid #2a2f3d' }}><div style={{ width: UIW, height: UIH, borderRadius: 14, overflow: 'hidden', position: 'relative' }}><UI lt={5} /></div></div>
        </div> ) })}
      {[['COLEGIO', Y.azu, 240], ['FERRETERÍA', Y.nar, 840], ['CONSULTORIO', Y.ver, 540]].map(([n, c, x], k) => { const qq = pr(t, S[9] + 0.5 + k * 0.15, 0.4, outB); return <Abs key={k} x={x - 160} y={1340} o={clamp(qq * 3)} s={0.7 + 0.3 * qq} style={{ width: 320, textAlign: 'center', zIndex: 40 }}><div style={{ display: 'inline-block', background: c, borderRadius: 30, padding: '4px 16px 6px' }}><Tx f={SY} size={21} c={BG} w={800} style={{ letterSpacing: 0, whiteSpace: 'nowrap' }}>{n}</Tx></div></Abs> })}
    </div>
  )
}

/* ───── llamada gratuita de 30 minutos ───── */
const Cierre = ({ t, W, S }) => {
  const a = S[10] - 0.05
  if (t < a) return null
  const qL = pr(t, W[10].lla - 0.1, 0.45, outB), g = pr(t, W[10].gra - 0.05, 0.3, outB), qM = pr(t, W[10].min - 0.05, 0.4, outB), qB = pr(t, S[11] - 0.05, 0.45, outB)
  const tap = clamp((t - W[11].cli) / 0.3), bote = Math.abs(Math.sin((t - W[11].aba) * 6)) * 12
  const parts = t >= W[10].gra ? Array.from({ length: 28 }, (_, i) => { const p = clamp((t - W[10].gra) / 1.3), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 420) * out3(p); return { x: 540 + Math.cos(ang) * d, y: 1060 + Math.sin(ang) * d * 0.6 + p * p * 140, o: 1 - p, c: [Y.oro, Y.azu, Y.nar, Y.ver, '#fff'][i % 5], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      {qL > 0 && <div style={{ position: 'absolute', left: 50, top: 940, width: 980, height: 330, borderRadius: 40, background: 'linear-gradient(160deg, rgba(255,210,63,.22), rgba(255,255,255,.06))', border: `3px solid ${Y.oro}`, boxShadow: `0 0 50px ${Y.oro}55`, backdropFilter: 'blur(8px)', opacity: clamp(qL * 3), transform: `translateY(${(1 - qL) * 300}px) scale(${0.9 + 0.1 * qL})`, zIndex: 20, padding: '28px 44px' }}>
        <Tx f={IT} size={26} c={Y.oro} w={800} style={{ letterSpacing: 8 }}>NIOVA.IA · SISTEMA A LA MEDIDA</Tx>
        <Tx f={SY} size={46} c="#fff" w={800} style={{ marginTop: 12, letterSpacing: 0, whiteSpace: 'nowrap', lineHeight: 1.1 }}>LLAMADA DE<br />DIAGNÓSTICO</Tx>
        {qM > 0 && <div style={{ display: 'inline-block', marginTop: 16, background: '#fff', borderRadius: 40, padding: '4px 28px', transform: `scale(${qM})`, transformOrigin: '0 50%' }}><Tx f={SY} size={38} c={BG} w={800}>⏱ 30 MIN</Tx></div>}
      </div>}
      {g > 0 && <Abs x={520} y={1120} o={clamp(g * 4)} s={2.6 - 1.6 * g} r={-9 * g} origen="50% 50%" style={{ zIndex: 30 }}><div style={{ background: Y.oro, border: `8px solid ${BG}`, borderRadius: 20, padding: '0 34px', boxShadow: `0 0 50px ${Y.oro}99` }}><Tx f={SY} size={54} c={BG} w={800} style={{ letterSpacing: 1 }}>GRATUITA</Tx></div></Abs>}
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)`, zIndex: 26 }} />)}
      {qB > 0 && <Abs x={0} y={1310 + bote * 0.3} o={clamp(qB * 3)} s={0.6 + 0.4 * qB} style={{ width: 1080, textAlign: 'center', zIndex: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: Y.oro, borderRadius: 60, padding: '10px 54px', boxShadow: `0 8px 0 #a68500, 0 0 40px ${Y.oro}88`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx f={SY} size={44} c={BG} w={800}>Agendar llamada</Tx><Tx f={SY} size={44} c={BG} w={800} style={{ transform: `translateY(${bote}px)` }}>↓</Tx></div>
        <Emo size={80} style={{ position: 'absolute', left: 720, top: 36 - 14 * Math.sin(tap * Math.PI) + (1 - qB) * 80 }}>👆</Emo>
      </Abs>}
    </>
  )
}

/* ───── subtítulo: sin caja, justo debajo de tu cara, palabra activa en el color del caso ───── */
const Subs = ({ t, fr, S }) => {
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
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB), c = colorEn(t, S)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 792, display: 'flex', justifyContent: 'center', zIndex: 90, transform: `translateY(${(1 - q) * 14}px)`, opacity: clamp(q * 3) }}>
      <div style={{ fontFamily: IT, fontWeight: 800, fontSize: 56, lineHeight: 1.1, whiteSpace: 'nowrap', color: '#fff', letterSpacing: -0.5 }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03); return <span key={i} style={{ display: 'inline-block', margin: '0 9px', color: act ? c : '#fff', opacity: on ? 1 : 0.4, textShadow: act ? `0 0 22px ${c}` : 'none', transform: `scale(${act ? 1.1 : 1})`, borderBottom: act ? `5px solid ${c}` : '5px solid transparent' }}>{p.w}</span> })}
      </div>
    </div>
  )
}

export const Pauta6 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s
  const choques = [W[0].con, W[1].pro, W[2].ctl, W[4].aho, W[6].sol, W[8].aho, W[9].dis, W[10].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 5 * sh}px, ${Math.cos(t * 77) * 5 * sh}px)` }}>
          <Marco t={t} S={S} />
          <Intro t={t} W={W} S={S} />
          {CASOS.map((c, k) => <Caso key={k} t={t} c={c} W={W} S={S} />)}
          <Abanico t={t} W={W} S={S} fin={S[10] - 0.05} />
          <Cierre t={t} W={W} S={S} />
          <Subs t={t} fr={frases} S={S} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
