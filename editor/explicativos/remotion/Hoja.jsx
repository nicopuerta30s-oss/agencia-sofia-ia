// Diseño «hoja»: todo ocurre dentro de una sola hoja de cálculo gigante y la cámara viaja de una zona a otra (con zoom-out, desenfoque de
// movimiento y barra de fórmulas fija que escribe la fórmula de cada paso). Fondo claro de cuadrícula y colores de resaltador.
// Tipografía: Futura (títulos), Menlo (datos), Georgia cursiva (matices), Impact (cifras) y Poppins (subtítulos).
// Tipos: cuentas, leer, rendimiento, patrones, dato, reglas, cta.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { CAM, eventos } from '../tiempos-hoja.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const FUT = "Futura, 'Avenir Next', 'Helvetica Neue', sans-serif"
const IMP = "Impact, 'Arial Narrow Bold', sans-serif"
const SER = "Georgia, 'Times New Roman', serif"
const MONO = "Menlo, 'Courier New', monospace"
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const H = { papel: '#f8f8f3', linea: '#e3e3d8', tinta: '#121212', gris: '#8a8a80', am: '#ffe14d', ver: '#7ee081', ros: '#ff8fb1', azu: '#8ecbff', nar: '#ffb25b', vio: '#c4a7ff', rojo: '#ff4d4d' }
const ACC = { cuentas: H.am, leer: H.ver, rendimiento: H.ros, patrones: H.azu, dato: H.nar, reglas: H.vio, cta: H.am }
const FORMULA = {
  cuentas: '=ELEGIR(cuentas, nicho)', leer: '=LEER(vistas, comentarios, seguidores)', rendimiento: '=VISTAS / SEGUIDORES', patrones: '=PATRONES(formato, gancho, llamada)',
  dato: '=COMPARAR(con_llamada, sin_llamada)', reglas: '=REGLAS() → PROBAR → MEDIR', cta: '=COMENTA("ANÁLISIS")',
}
const ESP = 1200
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = H.tinta, size = 44, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const tipea = (txt, t, t0, cps = 24) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const Titulo = ({ txt, t, acc, sub, y = 250 }) => {
  const q = pr(t, 0.05, 0.45, outB)
  return (
    <>
      <Abs x={70} y={y} o={clamp(q * 3)} s={0.7 + 0.3 * q} origen="left center">
        <span style={{ display: 'inline-block', background: acc, padding: '0 22px', boxShadow: `8px 8px 0 ${H.tinta}` }}><T f={FUT} size={110} style={{ textTransform: 'uppercase', letterSpacing: -2 }}>{txt}</T></span>
      </Abs>
      {sub && <Abs x={76} y={y + 150} o={pr(t, 0.4, 0.4)}><T f={SER} size={50} c={H.gris} style={{ fontStyle: 'italic', fontWeight: 400 }}>{sub}</T></Abs>}
    </>
  )
}

/* ───────────── escenas (t = segundos dentro de la escena; puede ser negativo antes de llegar) ───────────── */
const Cuentas = ({ t }) => {
  const circ = [[250, 330, 230], [620, 190, 160], [830, 420, 120], [470, 570, 96], [110, 110, 76], [330, 60, 60], [890, 140, 64], [690, 600, 56], [130, 610, 52], [560, 30, 44], [890, 660, 48], [340, 690, 44]]
  const n = Math.round(59 * pr(t, 0.2, 1.2, out3))
  return (
    <>
      <Abs x={64} y={190} o={pr(t, 0.05, 0.3)}><T f={IMP} size={330} c={H.tinta} style={{ letterSpacing: -4 }}>{n}</T></Abs>
      <Abs x={430} y={330} o={pr(t, 0.4, 0.4)}><T f={SER} size={78} style={{ fontStyle: 'italic', fontWeight: 400 }}>cuentas<br />de mi nicho</T></Abs>
      <div style={{ position: 'absolute', left: 60, top: 640 }}>
        {circ.map(([cx, cy, d], i) => {
          const q = pr(t, 0.3 + i * 0.11, 0.4, outB), sel = clamp((t - 2.4 - i * 0.18) / 0.3)
          return (
            <div key={i} style={{ position: 'absolute', left: cx - (d / 2) * q, top: cy - (d / 2) * q, width: d * q, height: d * q, borderRadius: '50%', background: sel > 0.5 ? H.am : '#dcdcd0', border: `5px solid ${H.tinta}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `6px 6px 0 ${H.tinta}` }}>
              {sel > 0.5 && d > 70 && <T f={FUT} size={d * 0.5} style={{ transform: `scale(${sel})` }}>✓</T>}
            </div>
          )
        })}
        <Abs x={90} y={30} o={pr(t, 1.7, 0.3)} s={pr(t, 1.7, 0.4, outB)} origen="left center"><div style={{ background: H.tinta, color: '#fff', fontFamily: MONO, fontSize: 30, padding: '8px 20px', borderRadius: 8 }}>GRANDES ↓</div></Abs>
        <Abs x={40} y={720} o={pr(t, 2.7, 0.3)} s={pr(t, 2.7, 0.4, outB)} origen="left center"><div style={{ background: H.tinta, color: '#fff', fontFamily: MONO, fontSize: 30, padding: '8px 20px', borderRadius: 8 }}>↑ PEQUEÑAS</div></Abs>
      </div>
    </>
  )
}

const Leer = ({ t }) => {
  const filas = [['@cuenta_01', 84200, 612, 12400], ['@cuenta_02', 5300, 48, 1900], ['@cuenta_03', 41800, 390, 9100], ['@cuenta_04', 2900, 25, 860], ['@cuenta_05', 128000, 1140, 31000], ['@cuenta_06', 9700, 130, 2500], ['@cuenta_07', 3600, 31, 1200], ['@cuenta_08', 22400, 205, 6400]]
  const cur = clamp((t - 0.6) / (0.45 * 8))
  const reels = Math.round(800 * pr(t, 0.6, 4.2, io3))
  return (
    <>
      <Titulo txt="Leer datos" t={t} acc={H.ver} y={250} />
      <Abs x={560} y={430} o={pr(t, 0.4, 0.3)} s={pr(t, 0.4, 0.4, outB)} origen="left center"><div style={{ background: H.tinta, color: '#fff', fontFamily: MONO, fontSize: 30, padding: '12px 24px', borderRadius: 40, display: 'flex', gap: 14 }}><Emo size={34}>🤖</Emo>Claude leyendo · Reels: {reels}</div></Abs>
      <div style={{ position: 'absolute', left: 50, top: 560, width: 980, border: `5px solid ${H.tinta}`, background: '#fff', boxShadow: `10px 10px 0 ${H.tinta}` }}>
        <div style={{ display: 'flex', background: H.ver, borderBottom: `5px solid ${H.tinta}` }}>{['CUENTA', 'VISTAS', 'COMENT.', 'SEGUIDORES'].map((c, i) => <T key={c} f={MONO} size={26} style={{ flex: i === 0 ? 1.3 : 1, padding: '16px 14px', borderRight: i < 3 ? `3px solid ${H.tinta}` : 'none' }}>{c}</T>)}</div>
        {filas.map((fl, i) => {
          const q = clamp((t - (0.6 + i * 0.45)) / 0.45)
          return (
            <div key={i} style={{ display: 'flex', borderBottom: i < 7 ? `2px solid ${H.linea}` : 'none', background: q > 0 && q < 1 ? '#d9f7db' : 'transparent' }}>
              {fl.map((c, k) => <T key={k} f={MONO} size={28} w={400} style={{ flex: k === 0 ? 1.3 : 1, padding: '22px 14px', borderRight: k < 3 ? `2px solid ${H.linea}` : 'none' }}>{k === 0 ? c : (Math.round(c * q)).toLocaleString('es-CO')}</T>)}
            </div>
          )
        })}
      </div>
      <Abs x={50} y={1330} o={pr(t, 0.8, 0.3)}><T f={MONO} size={24} c={H.gris} w={400}>datos de ejemplo</T></Abs>
      <div style={{ position: 'absolute', left: 50, top: 560 + 62 + cur * 8 * 76, width: 980, height: 8, background: H.tinta, opacity: cur > 0 && cur < 1 ? 0.9 : 0 }} />
    </>
  )
}

const Rendimiento = ({ t }) => {
  const m = pr(t, 2.6, 0.9, io3), c1 = pr(t, 0.5, 0.5, outB), win = pr(t, 3.4, 0.4, outB)
  const barras = [{ n: 'Cuenta grande', a: 1, b: 0.08, va: '50 K', vb: '0,1×', c: H.azu }, { n: 'Cuenta pequeña', a: 0.18, b: 1, va: '9 K', vb: '9×', c: H.ros }]
  return (
    <>
      <Titulo txt="Rendimiento" t={t} acc={H.ros} y={250} />
      <Abs x={70} y={450} o={pr(t, 0.4, 0.4)}><T f={SER} size={50} c={H.gris} style={{ fontStyle: 'italic', fontWeight: 400 }}>{m < 0.5 ? 'vistas' : 'vistas ÷ seguidores'}</T></Abs>
      {barras.map((b, i) => {
        const w = (b.a + (b.b - b.a) * m) * 700
        return (
          <Abs key={i} x={70} y={600 + i * 330} o={clamp(c1 * 3)} s={0.8 + 0.2 * c1} origen="left center" style={{ width: 940 }}>
            <T f={FUT} size={50} style={{ marginBottom: 14 }}>{b.n}</T>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: Math.max(14, w * pr(t, 0.7 + i * 0.2, 0.7, out3)), height: 110, background: b.c, border: `5px solid ${H.tinta}`, boxShadow: `8px 8px 0 ${H.tinta}`, transition: 'none' }} />
              <T f={IMP} size={90}>{m < 0.5 ? b.va : b.vb}</T>
              {i === 1 && <Abs x={0} y={0} o={clamp(win * 3)} s={win} style={{ position: 'relative', left: 0, top: 0 }}><Emo size={90}>🏆</Emo></Abs>}
            </div>
          </Abs>
        )
      })}
      <Abs x={0} y={1290} o={clamp(win * 3)} s={0.7 + 0.3 * win} style={{ width: 1080, textAlign: 'center' }}><span style={{ display: 'inline-block', background: H.am, border: `5px solid ${H.tinta}`, boxShadow: `8px 8px 0 ${H.tinta}`, padding: '8px 28px' }}><T f={FUT} size={54}>rinde más la pequeña</T></span></Abs>
      <Abs x={70} y={1420} o={pr(t, 0.8, 0.3)}><T f={MONO} size={24} c={H.gris} w={400}>números de ejemplo</T></Abs>
    </>
  )
}

const Patrones = ({ t }) => {
  const cols = [
    { n: 'FORMATO', c: H.azu, chips: ['Cara a cámara', 'Pantalla', 'Animado'] },
    { n: 'GANCHO', c: H.am, chips: ['Pregunta', 'Dato', 'Promesa'] },
    { n: 'LLAMADA', c: H.ros, chips: ['Comenta X', 'Link en bio', 'Guarda'] },
  ]
  return (
    <>
      <Titulo txt="Patrones" t={t} acc={H.azu} y={250} />
      {cols.map((col, ci) => {
        const q = pr(t, 0.3 + ci * 0.15, 0.4, outB)
        return (
          <div key={ci}>
            <Abs x={40 + ci * 335} y={520} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 320 }}><div style={{ background: col.c, border: `5px solid ${H.tinta}`, boxShadow: `7px 7px 0 ${H.tinta}`, padding: '16px 0', textAlign: 'center' }}><T f={FUT} size={44}>{col.n}</T></div></Abs>
            {col.chips.map((ch, k) => {
              const t0 = 0.8 + (ci * 3 + k) * 0.35, qq = pr(t, t0, 0.55, outB)
              const fx = (rnd(ci * 3 + k) - 0.5) * 900, fy = -500 - rnd(ci * 3 + k, 2) * 300
              const brilla = ci === 2 && k === 0 && t > 4.0
              return (
                <Abs key={k} x={50 + ci * 335 + fx * (1 - qq)} y={650 + k * 170 + fy * (1 - qq)} o={clamp(qq * 3)} r={(1 - qq) * 25} style={{ width: 300 }}>
                  <div style={{ background: brilla ? H.am : '#fff', border: `5px solid ${H.tinta}`, boxShadow: `6px 6px 0 ${H.tinta}`, padding: '18px 10px', textAlign: 'center', transform: `scale(${brilla ? 1 + 0.06 * Math.sin(t * 9) : 1})` }}><T f={SANS} size={31}>{ch}</T></div>
                </Abs>
              )
            })}
          </div>
        )
      })}
      <Abs x={60} y={1230} o={pr(t, 4.0, 0.4)} s={0.8 + 0.2 * pr(t, 4.0, 0.5, outB)} origen="left center" style={{ width: 960 }}><T f={SER} size={52} c={H.gris} style={{ fontStyle: 'italic', fontWeight: 400 }}>lo que se repite en los que ganan → ✨</T></Abs>
    </>
  )
}

const Dato = ({ t }) => {
  const a = pr(t, 0.5, 1.2, out3), b = pr(t, 1.2, 1.6, out3), sello = pr(t, 3.7, 0.3, outB)
  return (
    <>
      <Titulo txt="El dato" t={t} acc={H.nar} y={250} />
      <Abs x={70} y={450} o={pr(t, 0.4, 0.3)}><T f={SER} size={50} c={H.gris} style={{ fontStyle: 'italic', fontWeight: 400 }}>comentarios por video (mediana)</T></Abs>
      <div style={{ position: 'absolute', left: 120, top: 560, width: 840, height: 800 }}>
        {[{ v: 47, h: 80, c: '#cfcfc4', n: 'SIN llamada', q: a, x: 40 }, { v: 693, h: 640, c: H.nar, n: 'CON «comenta X»', q: b, x: 470 }].map((bar, i) => (
          <div key={i}>
            <div style={{ position: 'absolute', left: bar.x, bottom: 60, width: 330, height: bar.h * bar.q, background: bar.c, border: `6px solid ${H.tinta}`, boxShadow: `10px 10px 0 ${H.tinta}`, backgroundImage: i ? 'repeating-linear-gradient(45deg, transparent 0 22px, rgba(0,0,0,.1) 22px 44px)' : 'none' }} />
            <div style={{ position: 'absolute', left: bar.x, bottom: 60 + bar.h * bar.q + 14, width: 330, textAlign: 'center' }}><T f={IMP} size={100}>{Math.round(bar.v * bar.q)}</T></div>
            <div style={{ position: 'absolute', left: bar.x - 20, bottom: 0, width: 370, textAlign: 'center' }}><T f={FUT} size={34}>{bar.n}</T></div>
          </div>
        ))}
      </div>
      <Abs x={90} y={500} o={clamp(sello * 3)} s={3 - 2 * sello} r={-8}><T f={IMP} size={300} c={H.rojo} style={{ textShadow: `10px 10px 0 ${H.tinta}`, WebkitTextStroke: `4px ${H.tinta}` }}>≈15×</T></Abs>
      <Abs x={70} y={1440} o={pr(t, 4.0, 0.3)}><T f={MONO} size={24} c={H.gris} w={400}>mediana · 59 cuentas · es relación, no causa</T></Abs>
    </>
  )
}

const Reglas = ({ t }) => {
  const reglas = ['Una llamada a la acción en cada video', 'Gancho en los primeros 3 segundos', 'Una sola idea por video']
  const dot = ((t - 2.8) * 0.6) % 1, ang = -Math.PI / 2 + dot * Math.PI * 2
  const pasos = [['PRUEBA', -90], ['MIDE', 30], ['AJUSTA', 150]]
  const cx = 540, cy = 1190, R = 190
  return (
    <>
      <Titulo txt="Reglas" t={t} acc={H.vio} y={250} />
      {reglas.map((r, i) => {
        const t0 = 0.5 + i * 0.7, q = pr(t, t0, 0.4, outB), ok = pr(t, t0 + 0.25, 0.3, outB)
        return (
          <Abs key={i} x={70 - (1 - q) * 500} y={470 + i * 130} o={clamp(q * 3)} style={{ width: 940 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: '#fff', border: `5px solid ${H.tinta}`, boxShadow: `8px 8px 0 ${H.tinta}`, padding: '18px 24px' }}>
              <div style={{ width: 54, height: 54, border: `5px solid ${H.tinta}`, background: ok > 0.4 ? H.vio : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T f={FUT} size={40} style={{ transform: `scale(${ok})` }}>✓</T></div>
              <T f={SANS} size={36} w={700}>{r}</T>
            </div>
          </Abs>
        )
      })}
      <Abs x={70} y={885} o={pr(t, 1.0, 0.3)}><T f={MONO} size={24} c={H.gris} w={400}>reglas de ejemplo</T></Abs>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={H.tinta} strokeWidth="8" strokeDasharray="18 14" strokeDashoffset={-t * 40} opacity={pr(t, 2.6, 0.4)} />
      </svg>
      {t > 2.7 && <div style={{ position: 'absolute', left: cx + R * Math.cos(ang) - 20, top: cy + R * Math.sin(ang) - 20, width: 40, height: 40, borderRadius: 20, background: H.vio, border: `6px solid ${H.tinta}` }} />}
      {pasos.map(([n, a], i) => {
        const q = pr(t, 2.7 + i * 0.3, 0.4, outB), an = a * Math.PI / 180
        return <Abs key={i} x={cx + R * Math.cos(an) - 110} y={cy + R * Math.sin(an) - 42} o={clamp(q * 3)} s={0.5 + 0.5 * q} style={{ width: 220 }}><div style={{ background: H.am, border: `5px solid ${H.tinta}`, boxShadow: `6px 6px 0 ${H.tinta}`, padding: '12px 0', textAlign: 'center' }}><T f={FUT} size={40}>{n}</T></div></Abs>
      })}
    </>
  )
}

const Cta = ({ t }) => {
  const txt = tipea('=COMENTA("ANÁLISIS")', t, 0.5, 14), listo = t > 1.9
  const q = pr(t, 0.1, 0.4, outB), res = pr(t, 2.0, 0.4, outB), clic = pr(t, 1.8, 0.1) * (1 - pr(t, 1.95, 0.15))
  const cur = pr(t, 0.9, 1.0, io3)
  return (
    <>
      <Abs x={0} y={260} o={clamp(q * 3)} s={1.6 - 0.6 * q} style={{ width: 1080, textAlign: 'center' }}><T f={IMP} size={190} style={{ letterSpacing: 2 }}>COMENTA</T></Abs>
      <Abs x={0} y={470} o={clamp(pr(t, 0.3, 0.4, outB) * 3)} s={1.6 - 0.6 * pr(t, 0.3, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><span style={{ display: 'inline-block', background: H.am, border: `7px solid ${H.tinta}`, boxShadow: `12px 12px 0 ${H.tinta}`, padding: '0 36px' }}><T f={IMP} size={170}>ANÁLISIS</T></span></Abs>
      <Abs x={80} y={860} o={pr(t, 0.4, 0.4)} style={{ width: 920 }}>
        <div style={{ border: `7px solid #2f6bff`, background: '#fff', boxShadow: `10px 10px 0 ${H.tinta}`, padding: '34px 30px', minHeight: 130 }}>
          {listo ? <T f={FUT} size={52} style={{ transform: `scale(${0.8 + 0.2 * res})`, transformOrigin: 'left center' }}>📄 MÉTODO PASO A PASO</T> : <T f={MONO} size={44} w={400}>{txt}<span style={{ opacity: Math.floor(t * 3) % 2, color: '#2f6bff' }}>▌</span></T>}
        </div>
      </Abs>
      <Abs x={0} y={1100} o={res} style={{ width: 1080, textAlign: 'center' }}><T f={SER} size={54} c={H.gris} style={{ fontStyle: 'italic', fontWeight: 400 }}>te lo mando por mensaje</T></Abs>
      <svg width="90" height="110" viewBox="0 0 30 40" style={{ position: 'absolute', left: 880 - (1 - cur) * 400 - 20, top: 900 + (1 - cur) * 380 + clic * 8, zIndex: 20, filter: 'drop-shadow(4px 5px 0 rgba(0,0,0,.35))' }}><path d="M3 2 L3 30 L10 24 L15 36 L20 34 L15 22 L24 22 Z" fill="#fff" stroke={H.tinta} strokeWidth="2.5" strokeLinejoin="round" /></svg>
      {listo && Array.from({ length: 30 }, (_, i) => { const qq = t - 1.95, a = rnd(i) * Math.PI * 2, v = 260 + rnd(i, 2) * 520; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * v * qq, top: 940 + Math.sin(a) * v * qq * 0.8 + 700 * qq * qq, width: 28, height: 28, background: [H.am, H.ver, H.ros, H.azu, H.nar, H.vio][i % 6], border: `3px solid ${H.tinta}`, transform: `rotate(${qq * 380}deg)`, opacity: clamp(1 - qq / 1.6) }} /> })}
    </>
  )
}

const ESC = { cuentas: Cuentas, leer: Leer, rendimiento: Rendimiento, patrones: Patrones, dato: Dato, reglas: Reglas, cta: Cta }

/* ───────────── subtítulos y composición ───────────── */
const Subs = ({ t, fr, acc }) => {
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
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1650, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={62} c={H.tinta} style={{ whiteSpace: 'nowrap' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: '0 12px', background: p.k ? acc : 'rgba(255,255,255,.92)', border: p.k ? `4px solid ${H.tinta}` : '4px solid transparent', opacity: t >= p.t0 - 0.03 ? 1 : 0.35 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Hoja = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.4
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  // cámara: viaja entre escenas con zoom-out y desenfoque de movimiento, centrada en el instante del cambio
  let ci = gi, mov = 0
  const k = gs.findIndex((g, i) => i > 0 && Math.abs(t - g) < CAM)
  if (k > 0) { const u = clamp((t - (gs[k] - CAM)) / (CAM * 2)); ci = k - 1 + io3(u); mov = Math.sin(Math.PI * u) }
  const tipo = grupos[gi].escena?.tipo ?? 'cuentas'
  const acc = ACC[tipo]
  const sc = 1 - 0.3 * mov
  const tl = t - gs[gi]
  let sac = 0
  eventos(tipo, 9).forEach(([te, kk]) => { if (kk === 'impact' && tl >= te && tl < te + 0.4) sac = Math.max(sac, 1 - (tl - te) / 0.4) })
  const dx = Math.sin(tl * 90) * 14 * sac, dy = Math.cos(tl * 77) * 10 * sac
  const form = tipea(FORMULA[tipo], tl, 0.05, 36)
  return (
    <AbsoluteFill style={{ background: H.papel, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${540 - (ci * ESP + 540) * sc + dx}px, ${960 - 960 * sc + dy}px) scale(${sc})`, filter: mov > 0.02 ? `blur(${mov * 9}px)` : 'none' }}>
        <div style={{ position: 'absolute', left: -1000, top: -600, width: ESP * grupos.length + 3000, height: 3200, backgroundImage: `linear-gradient(${H.linea} 2px, transparent 2px), linear-gradient(90deg, ${H.linea} 2px, transparent 2px)`, backgroundSize: '90px 90px' }} />
        {Array.from({ length: Math.ceil(ESP * grupos.length / 180) + 12 }, (_, i) => <div key={i} style={{ position: 'absolute', left: -540 + i * 180, top: 0, width: 180, height: 56, background: '#ececE2', borderRight: `2px solid ${H.linea}`, borderBottom: `3px solid ${H.gris}`, textAlign: 'center' }}><T f={MONO} size={26} c={H.gris} w={400} style={{ lineHeight: '56px' }}>{String.fromCharCode(65 + (i % 26))}</T></div>)}
        {grupos.map((g, i) => {
          const Sc = ESC[g.escena?.tipo] ?? Cuentas
          return <div key={i} style={{ position: 'absolute', left: i * ESP, top: 110, width: 1080, height: 1920 }}><Sc t={t - gs[i]} /></div>
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 70, height: 96, background: '#fff', borderTop: `4px solid ${H.tinta}`, borderBottom: `4px solid ${H.tinta}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px', zIndex: 40 }}>
        <div style={{ background: acc, border: `3px solid ${H.tinta}`, fontFamily: MONO, fontWeight: 700, fontSize: 30, padding: '6px 16px' }}>fx</div>
        <T f={MONO} size={36} w={400} style={{ whiteSpace: 'nowrap' }}>{form}<span style={{ opacity: Math.floor(t * 3) % 2, color: '#2f6bff' }}>▌</span></T>
      </div>
      <div style={{ position: 'absolute', left: 30, top: 1840, zIndex: 40 }}><T f={MONO} size={24} c={H.gris} w={400}>{`@NICOPUERTA_30   ·   paso ${({ cuentas: 1, leer: 2, rendimiento: 3, patrones: 4, dato: 4, reglas: 5, cta: 5 })[tipo]}/5`}</T></div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: `${clamp(t / total) * 100}%`, height: 8, background: H.tinta, zIndex: 70 }} />
      <Subs t={t} fr={frases} acc={acc} />
    </AbsoluteFill>
  )
}
