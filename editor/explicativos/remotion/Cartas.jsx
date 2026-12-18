// Diseño «cartas»: los dos modelos son cartas de juego coleccionables sobre una mesa azul noche con puntos de semitono. Cada cambio de
// escena lo tapa una carta gigante que cruza en diagonal (con un palo girando). Colores: naranja = Sonnet, violeta = Opus.
// Tipografía: Didot (títulos), Avenir Next Condensed (etiquetas), Menlo (código), Impact (sellos) y Poppins (subtítulos).
// Tipos: duo, ejecuta, piensa, error, regla, truco, cta.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { WIPE, eventos } from '../tiempos-cartas.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const DID = "Didot, 'Bodoni 72', Georgia, serif"
const ANC = "'Avenir Next Condensed', Futura, 'Helvetica Neue', sans-serif"
const IMP = "Impact, 'Arial Narrow Bold', sans-serif"
const MONO = "Menlo, 'Courier New', monospace"
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { fon: '#0e1024', fon2: '#1b1f4a', cre: '#fff4e0', am: '#ffd23f', son: '#ff6a3d', opu: '#8f78ff', ros: '#ff4d6d', lim: '#c8ff5a' }
const ACC = { duo: C.am, ejecuta: C.son, piensa: C.opu, error: C.ros, regla: C.lim, truco: C.am, cta: C.lim }
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 24) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = C.cre, size = 44, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Chip = ({ txt, bg, c = C.fon, size = 40, style }) => <span style={{ display: 'inline-block', background: bg, borderRadius: 14, padding: '8px 22px', border: `4px solid ${C.cre}`, boxShadow: `6px 6px 0 rgba(0,0,0,.45)`, ...style }}><T f={ANC} c={c} size={size} w={800} style={{ letterSpacing: 2, textTransform: 'uppercase' }}>{txt}</T></span>

/* ───────────── la carta coleccionable (420 × 600) ───────────── */
const CARTAS = {
  son: { nombre: 'SONNET', ico: '⚡', rol: 'EJECUTA', g: ['#ff9468', '#ff5326'], c: C.son, bars: [['RAPIDEZ', 0.94], ['PROFUNDIDAD', 0.58]] },
  opu: { nombre: 'OPUS', ico: '🧠', rol: 'PIENSA', g: ['#a690ff', '#5636ee'], c: C.opu, bars: [['RAPIDEZ', 0.52], ['PROFUNDIDAD', 0.98]] },
}
const Carta = ({ k, fill = 1, brillo = 0, style }) => {
  const d = CARTAS[k]
  return (
    <div style={{ position: 'relative', width: 420, height: 600, borderRadius: 40, background: `linear-gradient(160deg, ${d.g[0]}, ${d.g[1]})`, border: `9px solid ${C.cre}`, boxShadow: '0 26px 0 rgba(0,0,0,.35)', overflow: 'hidden', ...style }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.16) 3px, transparent 3.5px)', backgroundSize: '26px 26px' }} />
      <div style={{ position: 'absolute', left: 28, top: 22 }}><T f={MONO} size={26} c={C.cre} w={400} style={{ letterSpacing: 3 }}>{d.rol}</T></div>
      <div style={{ position: 'absolute', right: 28, top: 20 }}><T f={DID} size={36} c={C.cre}>5.5</T></div>
      <div style={{ position: 'absolute', left: 90, top: 78, width: 240, height: 240, borderRadius: 120, background: 'rgba(255,255,255,.22)', border: `6px solid ${C.cre}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={150}>{d.ico}</Emo></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 340, textAlign: 'center' }}><T f={DID} size={78} style={{ letterSpacing: 3 }}>{d.nombre}</T></div>
      {d.bars.map(([n, v], i) => (
        <div key={n} style={{ position: 'absolute', left: 34, right: 34, top: 446 + i * 68 }}>
          <T f={ANC} size={24} c={C.cre} w={700} style={{ letterSpacing: 3, marginBottom: 6 }}>{n}</T>
          <div style={{ height: 20, borderRadius: 10, background: 'rgba(14,16,36,.45)' }}><div style={{ width: `${v * fill * 100}%`, height: '100%', borderRadius: 10, background: C.cre }} /></div>
        </div>
      ))}
      <div style={{ position: 'absolute', top: -200, bottom: -200, left: -300 + brillo * 1100, width: 140, background: 'rgba(255,255,255,.38)', transform: 'rotate(18deg)' }} />
    </div>
  )
}
// carta escalada, anclada arriba a la izquierda en (x, y)
const CartaEn = ({ k, x, y, s = 1, r = 0, o = 1, fill, brillo, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 420 * s, height: 600 * s, opacity: o, ...style }}>
    <div style={{ transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: '0 0' }}><Carta k={k} fill={fill} brillo={brillo} /></div>
  </div>
)
const Sello = ({ txt, c, t, t0, x, y, r = -8, size = 120 }) => {
  const q = pr(t, t0, 0.3, outB)
  return <Abs x={x} y={y} o={clamp(q * 3)} s={2.6 - 1.6 * q} r={r}><span style={{ display: 'inline-block', border: `9px solid ${c}`, borderRadius: 18, padding: '0 28px', background: 'rgba(14,16,36,.55)' }}><T f={IMP} size={size} c={c} style={{ letterSpacing: 3 }}>{txt}</T></span></Abs>
}

/* ───────────── escenas (t = segundos dentro de la escena) ───────────── */
const Duo = ({ t }) => {
  const a = pr(t, 0.05, 0.7, outB), b = pr(t, 0.55, 0.7, outB), vs = pr(t, 0.9, 0.4, outB)
  const bueno = pr(t, 2.4, 0.35, outB), malo = pr(t, 3.7, 0.35, outB), tacha = pr(t, 3.95, 0.3, out3), dos = pr(t, 4.9, 0.5, outB)
  const bob = (ph) => Math.sin(t * 2.2 + ph) * 12
  return (
    <>
      <Abs x={110} y={230} o={clamp(bueno * 3) * (1 - 0.7 * dos)} s={0.6 + 0.4 * bueno}><Chip txt="bueno" bg={C.lim} size={64} /></Abs>
      <Abs x={660} y={230} o={clamp(malo * 3) * (1 - 0.7 * dos)} s={0.6 + 0.4 * malo}><Chip txt="malo" bg={C.ros} size={64} /></Abs>
      <div style={{ position: 'absolute', left: 90, top: 275, width: 880 * tacha, height: 12, background: C.cre, borderRadius: 6, transform: 'rotate(-3deg)', transformOrigin: 'left center', opacity: 1 - 0.7 * dos }} />
      <CartaEn k="opu" x={50 - (1 - a) * 700} y={470 + bob(0)} s={1} r={-5 + (1 - a) * -20} o={clamp(a * 3)} fill={pr(t, 0.7, 0.8, out3)} brillo={pr(t, 1.6, 0.9, io3)} />
      <CartaEn k="son" x={610 + (1 - b) * 700} y={470 + bob(2)} s={1} r={5 + (1 - b) * 20} o={clamp(b * 3)} fill={pr(t, 1.2, 0.8, out3)} brillo={pr(t, 2.0, 0.9, io3)} />
      <Abs x={440} y={690} o={clamp(vs * 3) * (1 - dos)} s={vs * (1 - 0.4 * dos)} r={-10}><div style={{ width: 200, height: 200, borderRadius: 100, background: C.am, border: `8px solid ${C.cre}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 0 rgba(0,0,0,.4)' }}><T f={IMP} c={C.fon} size={100}>VS</T></div></Abs>
      <Abs x={0} y={1240} o={clamp(dos * 3)} s={0.7 + 0.3 * dos} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DID} size={118} style={{ letterSpacing: -2 }}>2 <span style={{ fontStyle: 'italic', color: C.am }}>trabajadores</span></T>
        <T f={DID} size={74} c={C.cre} w={400} style={{ fontStyle: 'italic', marginTop: 6, opacity: 0.85 }}>distintos</T>
      </Abs>
    </>
  )
}

const Ejecuta = ({ t }) => {
  const carta = pr(t, 0.0, 0.5, outB), tk = pr(t, 1.2, 0.5, outB)
  const filas = [['QUÉ quieres', C.am, 2.8], ['CÓMO', C.lim, 3.6], ['FORMATO', C.cre, 4.1]]
  const prog = pr(t, 4.85, 0.75, io3)
  return (
    <>
      <CartaEn k="son" x={50} y={190 - (1 - carta) * 500} s={0.62} r={-4} o={clamp(carta * 3)} fill={pr(t, 0.3, 0.6, out3)} brillo={pr(t, 0.5, 0.8, io3)} />
      <Sello txt="EJECUTA" c={C.son} t={t} t0={0.3} x={360} y={250} r={-9} size={118} />
      <Abs x={60} y={660 + (1 - tk) * 400} o={clamp(tk * 3)} r={(1 - tk) * 5} style={{ width: 960 }}>
        <div style={{ background: C.cre, borderRadius: 26, padding: '26px 34px 34px', boxShadow: '0 20px 0 rgba(0,0,0,.35)' }}>
          <T f={MONO} c={C.fon} size={30} w={700} style={{ letterSpacing: 4, marginBottom: 20 }}>TAREA ▸ clara</T>
          {filas.map(([n, c, t0], i) => {
            const q = pr(t, t0, 0.35, outB), ln = pr(t, t0, 0.5, out3)
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '16px 0' }}>
                <div style={{ width: 250, transform: `scale(${0.5 + 0.5 * q})`, transformOrigin: 'left center', opacity: clamp(q * 3) }}><Chip txt={n} bg={c} size={32} style={{ boxShadow: 'none', border: `4px solid ${C.fon}` }} /></div>
                <div style={{ flex: 1, height: 22, borderRadius: 11, background: '#d7cfbd' }}><div style={{ width: `${ln * 100}%`, height: '100%', borderRadius: 11, background: C.fon }} /></div>
                <div style={{ width: 54, height: 54, borderRadius: 27, background: q > 0.5 ? C.lim : '#d7cfbd', border: `5px solid ${C.fon}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T f={ANC} c={C.fon} size={36} style={{ transform: `scale(${q})` }}>✓</T></div>
              </div>
            )
          })}
        </div>
      </Abs>
      <Abs x={60} y={1250} o={pr(t, 4.7, 0.3)} style={{ width: 960 }}>
        <div style={{ position: 'relative', height: 70, borderRadius: 35, background: 'rgba(255,255,255,.14)', border: `5px solid ${C.cre}` }}>
          <div style={{ width: `${prog * 100}%`, height: '100%', borderRadius: 30, background: `linear-gradient(90deg, ${C.son}, ${C.am})` }} />
          <div style={{ position: 'absolute', left: `calc(${prog * 100}% - 45px)`, top: -22, transform: `rotate(${prog * 360}deg)` }}><Emo size={100}>⚡</Emo></div>
        </div>
      </Abs>
      <Sello txt="¡LISTO!" c={C.lim} t={t} t0={5.55} x={650} y={1370} r={7} size={100} />
    </>
  )
}

const Piensa = ({ t }) => {
  const carta = pr(t, 0.0, 0.5, outB), fase1 = pr(t, 1.3, 0.4, outB) * (1 - pr(t, 3.7, 0.3))
  const b1 = pr(t, 4.0, 0.45, outB), b2 = pr(t, 5.5, 0.45, outB), lista = pr(t, 6.5, 0.4, outB), x = pr(t, 6.85, 0.25, outB)
  return (
    <>
      <CartaEn k="opu" x={790} y={190 - (1 - carta) * 500} s={0.62} r={4} o={clamp(carta * 3)} fill={pr(t, 0.3, 0.6, out3)} brillo={pr(t, 0.5, 0.8, io3)} />
      <Sello txt="PIENSA" c={C.opu} t={t} t0={0.3} x={70} y={250} r={-7} size={118} />
      {Array.from({ length: 6 }, (_, i) => {
        const q = pr(t, 1.3 + i * 0.28, 0.4, outB), a = t * 0.9 + i * 1.05
        return <Abs key={i} x={140 + (i % 3) * 260 + Math.cos(a) * 30} y={640 + Math.floor(i / 3) * 250 + Math.sin(a * 1.2) * 30} o={clamp(q * 3) * fase1} s={q * (0.8 + 0.4 * rnd(i))} r={(rnd(i, 3) - 0.5) * 30}><T f={IMP} size={200} c={i % 2 ? C.opu : C.am}>?</T></Abs>
      })}
      <Abs x={0} y={1180} o={clamp(fase1 * 3)} s={0.8 + 0.2 * fase1} style={{ width: 1080, textAlign: 'center' }}><T f={DID} size={84} style={{ fontStyle: 'italic' }}>¿por dónde empiezo?</T></Abs>
      {[['ayúdame a construir esto', b1, 700, 60, C.cre, C.fon], ['arréglame esto', b2, 930, 360, C.opu, C.cre]].map(([txt, q, y, x0, bg, c], i) => (
        <Abs key={i} x={x0 + (i ? 1 : -1) * (1 - q) * 500} y={y} o={clamp(q * 3)} s={0.85 + 0.15 * q} origen={i ? 'right center' : 'left center'}>
          <div style={{ background: bg, borderRadius: 40, borderBottomLeftRadius: i ? 40 : 8, borderBottomRightRadius: i ? 8 : 40, padding: '26px 40px', boxShadow: '0 12px 0 rgba(0,0,0,.35)', border: `5px solid ${C.cre}` }}><T f={SANS} c={c} size={44}>{txt}</T></div>
        </Abs>
      ))}
      <Abs x={110} y={1230} o={clamp(lista * 3)} s={0.7 + 0.3 * lista} r={-2} style={{ width: 860 }}>
        <div style={{ position: 'relative', background: C.cre, borderRadius: 24, padding: '24px 34px', boxShadow: '0 16px 0 rgba(0,0,0,.35)' }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, margin: '14px 0' }}><div style={{ width: 40, height: 40, border: `5px solid ${C.fon}`, borderRadius: 10 }} /><div style={{ flex: 1, height: 18, borderRadius: 9, background: '#d7cfbd' }} /></div>)}
          <svg width="860" height="230" viewBox="0 0 860 230" style={{ position: 'absolute', left: 0, top: 0 }}>
            <path d="M40 30 L820 200 M820 30 L40 200" stroke={C.ros} strokeWidth="22" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - x)} fill="none" />
          </svg>
        </div>
        <Abs x={0} y={-68} o={clamp(x * 3)} style={{ width: 860, textAlign: 'center' }}><Chip txt="sin lista" bg={C.ros} c={C.cre} size={46} /></Abs>
      </Abs>
    </>
  )
}

const Error_ = ({ t }) => {
  const carta = pr(t, 0.0, 0.5, outB), tk = pr(t, 1.4, 0.5, outB), usa = pr(t, 1.9, 0.5, io3)
  const dr = pr(t, 3.2, 1.0, io3), res = pr(t, 4.4, 0.4, outB)
  const nivel = 1 - 0.68 * dr
  const col = dr > 0.35 ? C.ros : C.lim
  return (
    <>
      <CartaEn k="opu" x={50} y={190 - (1 - carta) * 500} s={0.5} r={-4} o={clamp(carta * 3)} fill={pr(t, 0.3, 0.6, out3)} />
      <Abs x={290 + (1 - tk) * 400} y={250} o={clamp(tk * 3) * (1 - 0.6 * usa)} s={0.8 + 0.2 * tk} style={{ width: 700 }}>
        <div style={{ background: C.cre, borderRadius: 22, padding: '20px 28px', boxShadow: '0 12px 0 rgba(0,0,0,.35)', transform: `rotate(${3 - 3 * tk}deg)` }}>
          <T f={MONO} size={26} c={C.fon} w={700} style={{ letterSpacing: 3 }}>TAREA ▸ fácil</T>
          <T f={ANC} size={50} c={C.fon} w={700} style={{ marginTop: 8 }}>renombrar un archivo</T>
          <T f={DID} size={38} c="#6d6a5c" w={400} style={{ fontStyle: 'italic', marginTop: 6 }}>ya sabes cómo se hace</T>
        </div>
      </Abs>
      <Abs x={0} y={650} o={pr(t, 3.1, 0.3)} style={{ width: 1080, textAlign: 'center' }}><T f={ANC} size={46} w={700} style={{ letterSpacing: 6 }}>LÍMITE DE USO</T></Abs>
      <Abs x={90} y={730} o={pr(t, 3.0, 0.3)} style={{ width: 900 }}>
        <div style={{ position: 'relative', height: 190, borderRadius: 34, border: `10px solid ${C.cre}`, background: 'rgba(255,255,255,.1)', padding: 12 }}>
          <div style={{ width: `${nivel * 100}%`, height: '100%', borderRadius: 18, background: col }} />
          <div style={{ position: 'absolute', right: -34, top: 52, width: 24, height: 60, borderRadius: 8, background: C.cre }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T f={IMP} size={96} c={C.fon} style={{ mixBlendMode: 'normal', background: C.cre, padding: '0 22px', borderRadius: 14 }}>{Math.round(nivel * 100)}%</T></div>
        </div>
      </Abs>
      {Array.from({ length: 5 }, (_, i) => { const q = clamp((t - 3.25 - i * 0.18) / 0.9); return <Abs key={i} x={380 + i * 90 + q * 60} y={720 - q * 330} o={q > 0 ? Math.sin(Math.PI * q) : 0} s={0.8 + 0.5 * q} r={q * 40}><Emo size={80}>💸</Emo></Abs> })}
      <Abs x={60} y={1080} o={clamp(res * 3)} s={0.8 + 0.2 * res} style={{ width: 960 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {[['SONNET', C.son], ['OPUS', C.opu]].map(([n, c], i) => (
            <React.Fragment key={n}>
              <div style={{ width: 380, background: C.cre, borderRadius: 26, padding: '22px 10px', textAlign: 'center', boxShadow: '0 14px 0 rgba(0,0,0,.35)', borderTop: `20px solid ${c}` }}><T f={DID} size={50} c={C.fon}>{n}</T><T f={ANC} size={40} c={C.fon} w={700} style={{ marginTop: 8 }}>mismo resultado ✓</T></div>
              {i === 0 && <T f={IMP} size={110} c={C.am}>=</T>}
            </React.Fragment>
          ))}
        </div>
      </Abs>
      <Abs x={0} y={1400} o={clamp(res * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip txt="gastas más, no sale mejor" bg={C.ros} c={C.cre} size={42} /></Abs>
    </>
  )
}

const Regla = ({ t }) => {
  const q = pr(t, 0.2, 0.45, outB)
  const txt = tipea('pasos_claros ? sonnet : opus', t, 0.8, 16)
  const l1 = pr(t, 0.9, 0.4, out3), tok1 = pr(t, 3.0, 0.6, io3), tok2 = pr(t, 4.4, 0.6, io3)
  const sonSel = t >= 3.55 ? 1 : 0, opuSel = t >= 5.0 ? 1 : 0
  // posición de la ficha: baja por el tronco, se reparte y llega a una carta
  const ficha = (u, lado) => {
    const x0 = 540, y0 = 450, x1 = lado ? 790 : 290
    if (u < 0.4) { const v = u / 0.4; return [x0, y0 + 110 * v] }
    if (u < 0.65) { const v = (u - 0.4) / 0.25; return [x0 + (x1 - x0) * v, y0 + 110] }
    const v = (u - 0.65) / 0.35; return [x1, y0 + 110 + 220 * v]
  }
  const fp = t < 4.2 ? ficha(tok1, 0) : ficha(tok2, 1)
  const fo = t < 3.0 ? 0 : t < 3.9 ? 1 : t < 4.4 ? 0 : t < 5.1 ? 1 : 0
  return (
    <>
      <Abs x={90} y={230} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 900 }}>
        <div style={{ background: C.cre, borderRadius: 30, padding: '30px 20px', textAlign: 'center', boxShadow: '0 18px 0 rgba(0,0,0,.35)' }}><T f={DID} size={64} c={C.fon}>¿puedes escribir <span style={{ fontStyle: 'italic', color: '#d4421c' }}>los pasos</span>?</T></div>
      </Abs>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <g fill="none" stroke={C.cre} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14 14" opacity={l1}>
          <path d="M540 450 L540 560 M290 560 L790 560 M290 560 L290 780 M790 560 L790 780" strokeDashoffset={-t * 30} />
        </g>
      </svg>
      <Abs x={190} y={585} o={pr(t, 1.2, 0.3)} s={pr(t, 1.2, 0.4, outB)}><Chip txt="sí" bg={C.son} c={C.fon} size={38} /></Abs>
      <Abs x={700} y={585} o={pr(t, 1.2, 0.3)} s={pr(t, 1.2, 0.4, outB)}><Chip txt="no" bg={C.opu} c={C.cre} size={38} /></Abs>
      <CartaEn k="son" x={164} y={790} s={0.6} r={-3} o={clamp(pr(t, 0.7, 0.5, outB) * 3) * (t < 3.9 ? 1 : 0.4)} brillo={pr(t, 3.5, 0.8, io3)} />
      <CartaEn k="opu" x={664} y={790} s={0.6} r={3} o={clamp(pr(t, 0.85, 0.5, outB) * 3) * (t < 3.0 || t >= 4.4 ? 1 : 0.4)} brillo={pr(t, 5.0, 0.8, io3)} />
      {fo > 0 && <div style={{ position: 'absolute', left: fp[0] - 28, top: fp[1] - 28, width: 56, height: 56, borderRadius: 28, background: C.lim, border: `7px solid ${C.cre}`, boxShadow: `0 0 40px ${C.lim}` }} />}
      <Abs x={140} y={1200} o={clamp(pr(t, 3.55, 0.3) * 3)} s={pr(t, 3.55, 0.4, outB)}><Chip txt="sonnet" bg={C.son} c={C.fon} size={46} /></Abs>
      <Abs x={650} y={1200} o={clamp(pr(t, 5.0, 0.3) * 3)} s={pr(t, 5.0, 0.4, outB)}><Chip txt="opus" bg={C.opu} c={C.cre} size={46} /></Abs>
      <Abs x={60} y={1360} o={pr(t, 0.8, 0.3)} style={{ width: 960 }}><div style={{ background: 'rgba(0,0,0,.4)', borderRadius: 18, padding: '18px 26px', border: `3px solid ${C.lim}` }}><T f={MONO} size={38} c={C.lim} w={400}>{'> '}{txt}<span style={{ opacity: Math.floor(t * 3) % 2 }}>▌</span></T></div></Abs>
    </>
  )
}

const Truco = ({ t }) => {
  const a = pr(t, 0.05, 0.45, outB), b = pr(t, 0.2, 0.45, outB)
  const lineas = [0.9, 1.35, 1.8]
  const flujo = pr(t, 2.2, 0.5, out3)
  const checks = [2.7, 3.0, 3.3]
  return (
    <>
      <CartaEn k="opu" x={24 - (1 - a) * 400} y={420} s={0.6} r={-4} o={clamp(a * 3)} fill={pr(t, 0.2, 0.5, out3)} />
      <CartaEn k="son" x={804 + (1 - b) * 400} y={420} s={0.6} r={4} o={clamp(b * 3)} fill={pr(t, 0.3, 0.5, out3)} />
      <Abs x={50} y={800} o={pr(t, 0.4, 0.3)}><Chip txt="planea" bg={C.opu} c={C.cre} size={36} /></Abs>
      <Abs x={810} y={800} o={pr(t, 2.2, 0.3)}><Chip txt="ejecuta" bg={C.son} c={C.fon} size={36} /></Abs>
      <Abs x={290} y={400} o={clamp(a * 3)} s={0.7 + 0.3 * a} style={{ width: 500 }}>
        <div style={{ background: C.cre, borderRadius: 22, padding: '22px 26px', boxShadow: '0 16px 0 rgba(0,0,0,.35)' }}>
          <T f={MONO} size={30} c={C.fon} w={700} style={{ letterSpacing: 4, marginBottom: 14 }}>PLAN</T>
          {lineas.map((l, i) => {
            const ln = pr(t, l, 0.4, out3), ck = pr(t, checks[i], 0.25, outB)
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '16px 0' }}>
                <T f={DID} size={40} c={C.fon}>{i + 1}</T>
                <div style={{ flex: 1, height: 20, borderRadius: 10, background: '#d7cfbd' }}><div style={{ width: `${ln * 100}%`, height: '100%', borderRadius: 10, background: C.fon }} /></div>
                <div style={{ width: 46, height: 46, borderRadius: 23, background: ck > 0.5 ? C.lim : 'transparent', border: `4px solid ${ck > 0.5 ? C.fon : '#d7cfbd'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T f={ANC} c={C.fon} size={30} style={{ transform: `scale(${ck})` }}>✓</T></div>
              </div>
            )
          })}
        </div>
      </Abs>
      <svg width="1080" height="400" viewBox="0 0 1080 400" style={{ position: 'absolute', left: 0, top: 960, opacity: flujo }}>
        <path d="M120 40 C 120 220, 960 120, 960 330" fill="none" stroke={C.lim} strokeWidth="12" strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-t * 80} />
        <path d="M930 300 L960 345 L995 305" fill="none" stroke={C.lim} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Abs x={0} y={1290} o={clamp(pr(t, 0.6, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><T f={DID} size={84} style={{ fontStyle: 'italic' }}>Opus <span style={{ color: C.am }}>planea</span>,<br />Sonnet <span style={{ color: C.son }}>ejecuta</span></T></Abs>
    </>
  )
}

const Cta = ({ t }) => {
  const q = pr(t, 0.1, 0.4, outB), m = pr(t, 0.5, 0.4, outB)
  const flip = pr(t, 1.8, 0.5, io3), cara = flip > 0.5
  const sx = Math.abs(Math.cos(flip * Math.PI))
  return (
    <>
      <Abs x={0} y={250} o={clamp(q * 3)} s={1.6 - 0.6 * q} style={{ width: 1080, textAlign: 'center' }}><T f={IMP} size={190} style={{ letterSpacing: 2 }}>COMENTA</T></Abs>
      <Abs x={0} y={470} o={clamp(m * 3)} s={1.6 - 0.6 * m} style={{ width: 1080, textAlign: 'center' }}><span style={{ display: 'inline-block', background: C.lim, border: `8px solid ${C.cre}`, borderRadius: 24, boxShadow: '0 16px 0 rgba(0,0,0,.4)', padding: '0 40px' }}><T f={IMP} size={170} c={C.fon}>MODELOS</T></span></Abs>
      <Abs x={300} y={860 - 20 * Math.sin(t * 2.4)} o={pr(t, 0.9, 0.4)} s={0.8 + 0.2 * pr(t, 0.9, 0.5, outB)} r={-4 + 4 * flip}>
        <div style={{ width: 480 * sx, height: 640, marginLeft: 240 * (1 - sx) }}>
          {!cara ? (
            <div style={{ width: '100%', height: '100%', borderRadius: 40, background: `repeating-linear-gradient(45deg, ${C.fon2} 0 26px, #262b66 26px 52px)`, border: `9px solid ${C.cre}`, boxShadow: '0 26px 0 rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T f={DID} size={190} c={C.am}>♠</T></div>
          ) : (
            <div style={{ width: '100%', height: '100%', borderRadius: 40, background: `linear-gradient(160deg, ${C.cre}, #ffe3b0)`, border: `9px solid ${C.cre}`, boxShadow: `0 26px 0 rgba(0,0,0,.35), 0 0 80px ${C.lim}`, padding: '36px 20px', textAlign: 'center', overflow: 'hidden' }}>
              <T f={MONO} size={28} c={C.fon} w={700} style={{ letterSpacing: 4 }}>GUÍA</T>
              <div style={{ marginTop: 18 }}><Emo size={100}>⚡</Emo><Emo size={100}>🧠</Emo></div>
              <T f={DID} size={70} c={C.fon} style={{ marginTop: 20 }}>cuál modelo<br /><span style={{ fontStyle: 'italic', color: '#d4421c' }}>elegir</span></T>
              <T f={ANC} size={34} c="#6d6a5c" w={700} style={{ marginTop: 22, letterSpacing: 3 }}>TE LA MANDO</T>
            </div>
          )}
        </div>
      </Abs>
      {t > 1.95 && Array.from({ length: 28 }, (_, i) => { const qq = t - 1.95, a = rnd(i) * Math.PI * 2, v = 260 + rnd(i, 2) * 520; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * v * qq, top: 1150 + Math.sin(a) * v * qq * 0.8 + 700 * qq * qq, opacity: clamp(1 - qq / 1.6), transform: `rotate(${qq * 380}deg)` }}><T f={DID} size={56} c={[C.am, C.son, C.opu, C.lim][i % 4]}>{['♠', '♥', '♦', '♣'][i % 4]}</T></div> })}
    </>
  )
}

const ESC = { duo: Duo, ejecuta: Ejecuta, piensa: Piensa, error: Error_, regla: Regla, truco: Truco, cta: Cta }

/* ───────────── subtítulos, transición y composición ───────────── */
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
      <T size={62} c={C.cre} style={{ whiteSpace: 'nowrap', textShadow: '0 4px 0 rgba(0,0,0,.55)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: '0 14px', borderRadius: 12, background: p.k ? acc : 'transparent', color: p.k ? C.fon : C.cre, textShadow: p.k ? 'none' : undefined, opacity: t >= p.t0 - 0.03 ? 1 : 0.35 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const PALOS = ['♠', '♥', '♦', '♣']
export const Cartas = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.4
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  const tipo = grupos[gi].escena?.tipo ?? 'duo'
  const acc = ACC[tipo]
  const tl = t - gs[gi]
  let sac = 0
  eventos(tipo, 9).forEach(([te, kk]) => { if (kk === 'impact' && tl >= te && tl < te + 0.4) sac = Math.max(sac, 1 - (tl - te) / 0.4) })
  const dx = Math.sin(tl * 90) * 12 * sac, dy = Math.cos(tl * 77) * 9 * sac
  // carta gigante que tapa la pantalla alrededor de cada cambio
  const k = gs.findIndex((g, i) => i > 0 && Math.abs(t - g) < WIPE)
  const u = k > 0 ? clamp((t - (gs[k] - WIPE)) / (WIPE * 2)) : -1
  const Sc = ESC[tipo] ?? Duo
  return (
    <AbsoluteFill style={{ background: C.fon, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(900px 900px at 15% 12%, ${acc}55, transparent 70%), radial-gradient(1000px 1000px at 95% 85%, ${tipo === 'ejecuta' ? C.son : C.opu}44, transparent 70%)` }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 3px, transparent 3.5px)', backgroundSize: '38px 38px', backgroundPosition: `${t * 6}px ${t * 6}px` }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy + 100}px)` }}><Sc t={tl} /></div>
      <div style={{ position: 'absolute', left: 40, top: 62, right: 40, display: 'flex', alignItems: 'center', gap: 10, zIndex: 40 }}>
        <T f={MONO} size={24} c={C.cre} w={400} style={{ opacity: 0.7, marginRight: 12 }}>@NICOPUERTA_30</T>
        {grupos.map((_, i) => <div key={i} style={{ flex: 1, height: 10, borderRadius: 5, background: i < gi ? C.cre : i === gi ? acc : 'rgba(255,255,255,.18)' }} />)}
      </div>
      {u >= 0 && (
        <div style={{ position: 'absolute', left: -2700 + u * 5200, top: -700, width: 2200, height: 3400, transform: 'rotate(14deg)', transformOrigin: 'center', zIndex: 80, background: `linear-gradient(90deg, ${ACC[grupos[k].escena?.tipo] ?? C.am} 0 12%, ${C.cre} 12% 14%, ${C.fon2} 14% 100%)` }}>
          <div style={{ position: 'absolute', left: '27%', top: 1330, transform: `rotate(${-14 + u * 540}deg)` }}><T f={DID} size={420} c={ACC[grupos[k].escena?.tipo] ?? C.am}>{PALOS[k % 4]}</T></div>
        </div>
      )}
      <div style={{ position: 'absolute', left: 0, top: 0, width: `${clamp(t / total) * 100}%`, height: 8, background: acc, zIndex: 90 }} />
      <Subs t={t} fr={frases} acc={acc} />
    </AbsoluteFill>
  )
}
