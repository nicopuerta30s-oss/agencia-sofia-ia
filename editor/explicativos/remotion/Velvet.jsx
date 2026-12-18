// Diseño «velvet»: vitrina de lujo (negro, vino, coral y oro) con un celular al centro que reproduce el recorrido REAL de la página.
// Encima del celular: dedo y ondas en cada toque (taps medidos de la grabación), zooms a la pantalla y objetos que salen del celular
// (sello −20%, barra de URL que se escribe, pasos de compra, chips de filtros, medios de pago, camión de envío, regalo, medalla, botón final).
// Todo está sincronizado al segundo con la voz: los tiempos de las palabras salen de las frases y los toques de taps.json.
import React from 'react'
import { AbsoluteFill, OffthreadVideo, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import TAPS from './velvet-taps.json'

const FPS = 30
const DIDOT = "Didot, 'Bodoni 72', Georgia, serif"
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { neg: '#07050a', vin: '#4a0b22', cor: '#ff3d5a', cor2: '#ff7a4d', oro: '#f6c667', oro2: '#b98230', cre: '#fff3e4', mor: '#2a1030' }
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const K = 600 / 432 // css px de la grabación → px de pantalla del celular
const PX = 240, PY = 266, SW = 600, SH = 1067 // pantalla del celular

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = C.cre, size = 44, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const grad = `linear-gradient(135deg, ${C.cor}, ${C.cor2} 55%, ${C.oro})`
const Pill = ({ children, bg = grad, c = C.neg, size = 40, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '10px 28px', borderRadius: 60, boxShadow: '0 10px 30px rgba(0,0,0,.5)', whiteSpace: 'nowrap', ...style }}>{children}</div>

// palabra del guion → segundo en que se dice
const palabra = (fr, fi, re) => { const w = fr[fi].palabras.find((p) => re.test(p.w)); return w ? w.t0 : fr[fi].ini }

/* ───────────── fondo ───────────── */
const Fondo = ({ t }) => (
  <AbsoluteFill style={{ background: C.neg }}>
    <div style={{ position: 'absolute', left: -300 + Math.sin(t * 0.35) * 160, top: 120 + Math.cos(t * 0.3) * 120, width: 1100, height: 1100, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,61,90,.42), transparent 66%)` }} />
    <div style={{ position: 'absolute', left: 380 + Math.cos(t * 0.28) * 160, top: 900 + Math.sin(t * 0.33) * 140, width: 1000, height: 1000, borderRadius: '50%', background: `radial-gradient(circle, rgba(246,198,103,.3), transparent 66%)` }} />
    <div style={{ position: 'absolute', left: -200, top: 1300, width: 900, height: 900, borderRadius: '50%', background: `radial-gradient(circle, rgba(120,20,70,.5), transparent 66%)` }} />
    {Array.from({ length: 34 }, (_, i) => {
      const y = ((rnd(i, 2) * 2200 - t * (18 + rnd(i, 3) * 40)) % 2200 + 2200) % 2200 - 140
      const x = rnd(i, 1) * 1080 + Math.sin(t * (0.6 + rnd(i, 4)) + i) * 30
      const s = 4 + rnd(i, 5) * 9
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: C.oro, opacity: 0.18 + rnd(i, 6) * 0.45, boxShadow: `0 0 ${s * 3}px ${C.oro}` }} />
    })}
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,.65))' }} />
  </AbsoluteFill>
)

/* ───────────── toques (dedo + onda) sobre la pantalla ───────────── */
const Toques = ({ t, taps }) => (
  <>
    {taps.map((q, i) => {
      const x = q.x * K, y = q.y * K, d = t - q.t
      const dedo = clamp((d + 0.55) / 0.15) * (1 - clamp((d - 0.45) / 0.25))
      const e = out3(clamp((d + 0.5) / 0.5)), pres = d > -0.02 && d < 0.14 ? 0.88 : 1
      const onda = clamp(d / 0.6), flash = clamp(1 - Math.abs(d) / 0.14)
      return (
        <React.Fragment key={i}>
          {d > 0 && d < 0.6 && <>
            <div style={{ position: 'absolute', left: x - 26 - 90 * out3(onda), top: y - 26 - 90 * out3(onda), width: 52 + 180 * out3(onda), height: 52 + 180 * out3(onda), borderRadius: '50%', border: `7px solid ${C.oro}`, opacity: 1 - onda }} />
            <div style={{ position: 'absolute', left: x - 50 * (1 - onda * 0.4), top: y - 50 * (1 - onda * 0.4), width: 100 * (1 - onda * 0.4), height: 100 * (1 - onda * 0.4), borderRadius: '50%', background: 'rgba(255,255,255,.55)', opacity: 1 - onda * 1.6 < 0 ? 0 : 1 - onda * 1.6 }} />
          </>}
          {dedo > 0.01 && <div style={{ position: 'absolute', left: x - 34 + 80 * (1 - e), top: y - 14 + 150 * (1 - e), opacity: dedo, transform: `scale(${pres}) rotate(${-12 * (1 - e)}deg)`, transformOrigin: '40% 10%', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.5))' }}><Emo size={118}>👆</Emo></div>}
          {flash > 0 && <div style={{ position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: '50%', background: '#fff', opacity: flash * 0.9 }} />}
        </React.Fragment>
      )
    })}
  </>
)

/* ───────────── celular ───────────── */
const ZOOMS = [
  { a: 3.2, b: 6.7, x: 216, y: 430, s: 1.28 }, // ventana «hasta −20%»
  { a: 22.4, b: 25.4, x: 216, y: 470, s: 1.3 }, // método de pago
  { a: 25.4, b: 28.6, x: 216, y: 330, s: 1.28 }, // envío 24 a 48 h
  { a: 28.8, b: 30.9, x: 216, y: 330, s: 1.25 }, // total y muestra
]
const Celular = ({ t, taps, shake }) => {
  const ent = pr(t, 0.05, 0.9, outB)
  const zm = ZOOMS.map((z) => ({ ...z, k: io3(clamp((t - z.a) / 0.55)) * (1 - io3(clamp((t - (z.b - 0.55)) / 0.55))) })).sort((p, q) => q.k - p.k)[0]
  const s = 1 + (zm.s - 1) * zm.k
  const sx = Math.sin(t * 95) * 9 * shake, sy = Math.cos(t * 83) * 7 * shake
  const fy = Math.sin(t * 1.3) * 6
  return (
    <div style={{ position: 'absolute', left: PX - 36 + sx, top: PY - 36 + (1 - ent) * 420 + fy + sy, opacity: clamp(ent * 2), transform: `scale(${0.82 + 0.18 * ent}) rotate(${Math.sin(t * 0.9) * 0.5}deg)`, transformOrigin: '50% 60%' }}>
      <div style={{ position: 'absolute', inset: -16, borderRadius: 112, background: 'rgba(255,61,90,.35)', filter: 'blur(50px)' }} />
      <div style={{ position: 'relative', width: SW + 72, height: SH + 72, borderRadius: 96, background: `linear-gradient(150deg, ${C.oro}, ${C.oro2} 40%, #f2d49a 65%, ${C.oro2})`, padding: 8, boxShadow: '0 40px 90px rgba(0,0,0,.7)' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 88, background: '#050407', padding: 28, position: 'relative' }}>
          <div style={{ position: 'relative', width: SW, height: SH, borderRadius: 64, overflow: 'hidden', background: '#000' }}>
            <div style={{ position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: `${zm.x * K}px ${zm.y * K}px` }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${SW / 1080})`, transformOrigin: '0 0' }}>
                <OffthreadVideo src={staticFile('velvet-recorrido.mp4')} muted style={{ width: 1080, height: 1920 }} />
              </div>
              <Toques t={t} taps={taps} />
            </div>
            <div style={{ position: 'absolute', left: SW / 2 - 62, top: 14, width: 124, height: 34, borderRadius: 20, background: '#000', zIndex: 5 }} />
          </div>
        </div>
        <div style={{ position: 'absolute', right: -9, top: 250, width: 9, height: 120, borderRadius: 5, background: C.oro2 }} />
        <div style={{ position: 'absolute', left: -9, top: 200, width: 9, height: 70, borderRadius: 5, background: C.oro2 }} />
        <div style={{ position: 'absolute', left: -9, top: 300, width: 9, height: 70, borderRadius: 5, background: C.oro2 }} />
      </div>
    </div>
  )
}

/* ───────────── encabezado: marca, pasos de compra ───────────── */
const PASOS = [['OFERTAS', 9.9], ['ESCOGE', 18.2], ['AGREGA', 19.5], ['PAGA', 22.2], ['RECIBE', 25.4]]
const Cabecera = ({ t }) => {
  const ini = pr(t, 0.1, 0.5, outB)
  const pasos = pr(t, 9.5, 0.5, outB) * (1 - pr(t, 30.9, 0.4, io3))
  const mej = pr(t, 31.2, 0.5, outB) * (1 - pr(t, 34.4, 0.35, io3))
  const fin = pr(t, 34.9, 0.5, outB)
  const act = PASOS.reduce((a, [, ts], i) => (t >= ts ? i : a), -1)
  return (
    <>
      <Abs x={0} y={36} o={ini * (1 - pr(t, 9.4, 0.3, io3))} s={0.8 + 0.2 * ini} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DIDOT} size={84} w={700} style={{ background: `linear-gradient(90deg, ${C.oro}, #fff3d0, ${C.oro})`, WebkitBackgroundClip: 'text', color: 'transparent', letterSpacing: 6 }}>VELVET HOUSE</T>
        <div style={{ marginTop: 14 }}><Pill size={32} style={{ padding: '6px 26px' }}>● BLACK WEEK · 19 AL 30 DE NOVIEMBRE</Pill></div>
      </Abs>
      <div style={{ position: 'absolute', left: 36, top: 70, width: 1008, opacity: pasos, transform: `translateY(${(1 - pasos) * -30}px)` }}>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 38, height: 6, background: 'rgba(255,255,255,.14)', borderRadius: 3 }} />
        <div style={{ position: 'absolute', left: 60, top: 38, height: 6, borderRadius: 3, background: grad, width: act < 0 ? 0 : Math.min(888, ((act + clamp((t - PASOS[act][1]) / 1.2)) / 4) * 888) }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {PASOS.map(([n, ts], i) => {
            const on = i === act, hecho = i < act, q = pr(t, ts, 0.3, outB)
            return (
              <div key={n} style={{ width: 188, textAlign: 'center', transform: `scale(${on ? 1 + 0.08 * Math.sin((t - ts) * 6) * (1 - clamp((t - ts) / 1.5)) + 0.1 * q : 1})` }}>
                <div style={{ width: 82, height: 82, margin: '0 auto', borderRadius: '50%', background: on ? grad : hecho ? C.oro : '#1c1420', border: `5px solid ${on || hecho ? C.cre : 'rgba(255,255,255,.25)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? `0 0 40px ${C.cor}` : 'none' }}>
                  <T size={42} c={on || hecho ? C.neg : 'rgba(255,255,255,.5)'}>{hecho ? '✓' : i + 1}</T>
                </div>
                <T size={26} c={on ? C.cre : hecho ? C.oro : 'rgba(255,255,255,.45)'} style={{ marginTop: 10, letterSpacing: 2 }}>{n}</T>
              </div>
            )
          })}
        </div>
      </div>
      <Abs x={0} y={48} o={mej} s={0.85 + 0.15 * mej} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DIDOT} size={72} style={{ background: `linear-gradient(90deg, ${C.oro}, #fff3d0, ${C.oro})`, WebkitBackgroundClip: 'text', color: 'transparent', letterSpacing: 4 }}>LA MEJOR</T>
        <T f={DIDOT} size={72} style={{ background: `linear-gradient(90deg, ${C.oro}, #fff3d0, ${C.oro})`, WebkitBackgroundClip: 'text', color: 'transparent', letterSpacing: 4 }}>PERFUMERÍA</T>
      </Abs>
      <Abs x={0} y={48} o={fin} s={0.85 + 0.15 * fin} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DIDOT} size={68} style={{ background: `linear-gradient(90deg, ${C.oro}, #fff3d0, ${C.oro})`, WebkitBackgroundClip: 'text', color: 'transparent', letterSpacing: 4 }}>NO TE QUEDES</T>
        <T f={DIDOT} size={68} style={{ background: `linear-gradient(90deg, ${C.oro}, #fff3d0, ${C.oro})`, WebkitBackgroundClip: 'text', color: 'transparent', letterSpacing: 4 }}>SIN TU PERFUME</T>
      </Abs>
    </>
  )
}

/* ───────────── objetos que salen del celular ───────────── */
const Estrella = ({ s = 1, r = 0 }) => (
  <svg width={420 * s} height={420 * s} viewBox="-210 -210 420 420" style={{ transform: `rotate(${r}deg)` }}>
    <polygon points={Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * Math.PI * 2, rr = i % 2 ? 150 : 205; return `${Math.cos(a) * rr},${Math.sin(a) * rr}` }).join(' ')} fill={C.cor} stroke={C.oro} strokeWidth="8" />
  </svg>
)
const Sello20 = ({ t, t0, t1 }) => {
  const q = pr(t, t0, 0.5, outB), sal = pr(t, t1, 0.4, io3)
  if (t < t0 || t > t1 + 0.4) return null
  return (
    <Abs x={-40 - sal * 420} y={380} o={clamp(q * 3)} s={q * (1 + 0.04 * Math.sin((t - t0) * 7))} r={-10}>
      <Estrella s={1.2} r={(t - t0) * 30} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'rotate(0deg)' }}>
        <T size={44} c={C.cre} style={{ letterSpacing: 4 }}>HASTA</T>
        <T size={150} c={C.cre} w={700} style={{ lineHeight: 0.95, textShadow: '0 6px 0 rgba(0,0,0,.35)' }}>−20%</T>
      </div>
    </Abs>
  )
}
const BarraUrl = ({ t, t0, t1 }) => {
  const q = pr(t, t0, 0.4, outB), sal = pr(t, t1, 0.35, io3)
  if (t < t0 || t > t1 + 0.4) return null
  const txt = 'velvethouse.com.co', n = Math.floor(clamp((t - t0 - 0.3) / 1.3) * txt.length)
  return (
    <Abs x={120} y={1400 + sal * 160} o={clamp(q * 3) * (1 - sal)} s={0.85 + 0.15 * q} style={{ width: 840 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: '#fff', borderRadius: 70, padding: '20px 34px', boxShadow: `0 18px 50px rgba(0,0,0,.6), 0 0 0 5px ${C.oro}` }}>
        <Emo size={44}>🔒</Emo>
        <T c="#444" size={34} w={500}>https://</T>
        <T c="#111" size={46} w={700}>{txt.slice(0, n)}<span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.cor }}>|</span></T>
      </div>
    </Abs>
  )
}
const Etiqueta = ({ t, t0, t1, x, y, r = 0, children, desde = 'izq' }) => {
  const q = pr(t, t0, 0.45, outB), sal = pr(t, t1, 0.35, io3)
  if (t < t0 || t > t1 + 0.4) return null
  const d = desde === 'izq' ? -1 : 1
  return <Abs x={x + d * (1 - q) * 300 + d * sal * 360} y={y} o={clamp(q * 3) * (1 - sal)} s={0.8 + 0.2 * q} r={r * q}>{children}</Abs>
}
const Camion = ({ t, t0, t1 }) => {
  if (t < t0 || t > t1) return null
  const q = io3(clamp((t - t0) / (t1 - t0)))
  const x = -300 + q * 1560
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 1540, width: 1080, height: 10, background: 'rgba(255,255,255,.18)', borderRadius: 5 }}>
        <div style={{ height: 10, width: q * 1080, background: grad, borderRadius: 5 }} />
      </div>
      {Array.from({ length: 5 }, (_, i) => <div key={i} style={{ position: 'absolute', left: x - 150 - i * 70, top: 1420 + i * 18, width: 90 - i * 8, height: 8, borderRadius: 4, background: C.cre, opacity: 0.5 - i * 0.09 }} />)}
      <Abs x={x - 90} y={1400} r={Math.sin(t * 40) * 1.2}><Emo size={190} style={{ transform: 'scaleX(-1)' }}>🚚</Emo></Abs>
    </>
  )
}
const Regalo = ({ t, t0, t1, tM }) => {
  if (t < t0 || t > t1 + 0.4) return null
  const q = pr(t, t0, 0.6, outB), sal = pr(t, t1, 0.35, io3)
  const salto = Math.abs(Math.sin((t - t0) * 5)) * 40 * (1 - clamp((t - t0) / 1.6))
  const chip = pr(t, tM, 0.4, outB)
  return (
    <>
      <Abs x={400} y={1395 - salto + sal * 300} o={(1 - sal) * clamp(q * 3)} s={q * (1 + 0.05 * Math.sin(t * 8))}><Emo size={230}>🎁</Emo></Abs>
      {Array.from({ length: 14 }, (_, i) => {
        const a = rnd(i, 7) * Math.PI * 2, d = clamp((t - tM) / 1.0), r = 90 + rnd(i, 8) * 330
        return d > 0 && d < 1 ? <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * r * out3(d), top: 1490 + Math.sin(a) * r * out3(d) * 0.55 + 80 * d * d, width: 18, height: 18, borderRadius: i % 2 ? '50%' : 3, background: [C.cor, C.oro, C.cre, C.cor2][i % 4], opacity: 1 - d, transform: `rotate(${d * 540}deg)` }} /> : null
      })}
      <Abs x={0} y={1330} o={chip * (1 - sal)} s={0.8 + 0.2 * chip} style={{ width: 1080, textAlign: 'center' }}><Pill size={50} style={{ padding: '14px 40px' }}>🎁 MUESTRA INCLUIDA</Pill></Abs>
    </>
  )
}
const Medalla = ({ t, t0, t1, tAcaban }) => {
  if (t < t0 || t > t1 + 0.4) return null
  const q = pr(t, t0, 0.55, outB), sal = pr(t, t1, 0.35, io3)
  const urg = clamp((t - tAcaban) / 0.2) * (1 - clamp((t - tAcaban - 0.8) / 0.4))
  const resta = 1 - 0.78 * clamp((t - (t0 + 1.4)) / (t1 - t0 - 1.4))
  return (
    <Abs x={0} y={1400 + sal * 240} o={(1 - sal) * clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}>
      <div style={{ display: 'inline-block', position: 'relative', transform: `translateX(${Math.sin(t * 70) * 8 * urg}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, background: 'linear-gradient(180deg, #2b1a10, #140a08)', border: `6px solid ${C.oro}`, borderRadius: 30, padding: '16px 40px', boxShadow: `0 0 50px rgba(246,198,103,.4)` }}>
          <Emo size={72} style={{ transform: `rotate(${Math.sin(t * 3) * 6}deg)` }}>🏆</Emo>
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 6 }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ fontSize: 44, color: C.oro, opacity: clamp((t - t0 - 0.5 - i * 0.18) / 0.15), transform: `scale(${0.5 + 0.5 * outB(clamp((t - t0 - 0.5 - i * 0.18) / 0.3))})` }}>★</span>)}</div>
            <T size={38} c={C.cre} style={{ letterSpacing: 2 }}>EJE CAFETERO</T>
          </div>
        </div>
        <div style={{ marginTop: 22, width: 760, margin: '22px auto 0' }}>
          <T size={30} c={urg > 0 ? C.cor : C.cre} style={{ textAlign: 'left', marginBottom: 8, letterSpacing: 2 }}>⏳ BLACK WEEK TERMINA EL 30 DE NOVIEMBRE</T>
          <div style={{ height: 22, borderRadius: 11, background: 'rgba(255,255,255,.15)', overflow: 'hidden' }}><div style={{ width: `${resta * 100}%`, height: '100%', background: grad, borderRadius: 11 }} /></div>
        </div>
      </div>
    </Abs>
  )
}
const BotonFinal = ({ t, t0, tTap }) => {
  if (t < t0) return null
  const q = pr(t, t0, 0.55, outB), pulso = 1 + 0.035 * Math.sin((t - t0) * 7), pres = t > tTap && t < tTap + 0.18 ? 0.93 : 1
  const hecho = t > tTap + 0.1
  return (
    <>
      <Abs x={0} y={1405} o={clamp(q * 3)} s={(0.7 + 0.3 * q) * pulso * pres} style={{ width: 1080, textAlign: 'center' }}>
        <Pill size={66} style={{ padding: '24px 70px', boxShadow: `0 0 0 ${8 + 10 * Math.abs(Math.sin((t - t0) * 3))}px rgba(255,61,90,.25), 0 20px 50px rgba(0,0,0,.6)` }}>{hecho ? '✓ ¡A COMPRAR!' : 'PEDIR AHORA →'}</Pill>
        <div style={{ marginTop: 20 }}><T f={DIDOT} size={62} c={C.oro} style={{ letterSpacing: 3 }}>velvethouse.com.co</T></div>
      </Abs>
      {Array.from({ length: 26 }, (_, i) => {
        const a = rnd(i, 11) * Math.PI * 2, d = clamp((t - tTap) / 1.3), r = 140 + rnd(i, 12) * 520
        return d > 0 && d < 1 ? <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * r * out3(d), top: 1440 + Math.sin(a) * r * out3(d) * 0.7 + 160 * d * d, width: 20, height: 28, borderRadius: 4, background: [C.cor, C.oro, C.cre, C.cor2][i % 4], opacity: 1 - d, transform: `rotate(${d * 720 + i * 30}deg)` }} /> : null
      })}
    </>
  )
}

/* ───────────── subtítulos ───────────── */
const Subs = ({ t, fr }) => {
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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1672, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={60} style={{ whiteSpace: 'nowrap', textShadow: '0 4px 0 rgba(0,0,0,.8)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: '0 14px', borderRadius: 10, background: p.k ? grad : 'transparent', color: p.k ? C.neg : C.cre, textShadow: p.k ? 'none' : undefined, opacity: t >= p.t0 - 0.03 ? 1 : 0.35 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Velvet = ({ frases }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const fr = frases
  // toques falsos (solo ondas sobre el menú) se ajustan a la palabra que se dice
  const fw = { mujer: palabra(fr, 2, /^mujer/i), hombre: palabra(fr, 2, /^hombre/i), arabes: palabra(fr, 2, /^árabes/i), decants: palabra(fr, 2, /^decants/i) }
  const taps = TAPS.taps.map((q) => (q.real || !fw[q.k] ? q : { ...q, t: fw[q.k] }))
  const wVeinte = palabra(fr, 0, /^veinte/i), wOfertas = palabra(fr, 1, /^Ofertas/i), wEnv = palabra(fr, 4, /^enviamos/i), wPais = palabra(fr, 4, /^todo/i), wGuia = palabra(fr, 4, /^guía/i)
  const wTarj = palabra(fr, 4, /^tarjeta/i), wPse = palabra(fr, 4, /^PSE/i), wNeq = palabra(fr, 4, /^Nequi/i), wBan = palabra(fr, 4, /^Bancolombia/i)
  const wMuestra = palabra(fr, 5, /^muestra/i), wAcaban = palabra(fr, 6, /^acaban/i), wMejor = palabra(fr, 6, /^mejor/i)
  const shake = [wVeinte + 0.15, wMuestra, wMejor + 0.1].reduce((a, s) => (t >= s && t < s + 0.35 ? Math.max(a, 1 - (t - s) / 0.35) : a), 0)
  const addT = TAPS.taps.find((q) => q.k === 'agregar').t
  const vuelo = clamp((t - addT) / 0.8)
  const chipsT = [[fw.mujer, 'MUJER', '👩', 12, 700, 'izq'], [fw.hombre, 'HOMBRE', '👨', 780, 800, 'der'], [fw.arabes, 'ÁRABES', '🕌', 12, 930, 'izq'], [fw.decants, 'DECANTS', '🧪', 780, 1030, 'der']]
  const pagos = [[wTarj, '💳 TARJETA', '#3a4bd1', C.cre, 12, 640, 'izq'], [wPse, 'PSE', '#1f8fe0', C.cre, 800, 700, 'der'], [wNeq, 'NEQUI', '#c8167a', C.cre, 12, 790, 'izq'], [wBan, 'BANCOLOMBIA', C.oro, C.neg, 730, 860, 'der']]
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: C.neg }}>
      <Fondo t={t} />
      <Cabecera t={t} />
      <Celular t={t} taps={taps} shake={shake} />
      <Sello20 t={t} t0={wVeinte} t1={6.8} />
      <BarraUrl t={t} t0={7.0} t1={9.9} />
      <Etiqueta t={t} t0={wOfertas} t1={13.2} x={14} y={560} r={-4}><Pill size={44}>🔥 OFERTAS</Pill><div style={{ marginTop: 14, marginLeft: 20 }}><Pill size={32} bg="rgba(20,10,16,.9)" c={C.cre} style={{ border: `3px solid ${C.oro}` }}>123 perfumes · hasta −20%</Pill></div></Etiqueta>
      {chipsT.map(([tt, n, e, x, y, d]) => <Etiqueta key={n} t={t} t0={tt} t1={18.0} x={x} y={y} r={d === 'izq' ? -5 : 5} desde={d}><Pill size={40} bg="rgba(20,10,16,.92)" c={C.cre} style={{ border: `4px solid ${C.oro}`, padding: '12px 28px' }}><Emo size={46}>{e}</Emo>{n}</Pill></Etiqueta>)}
      {vuelo > 0 && vuelo < 1 && <Abs x={240 + 363 * K - 40 + (800 - (240 + 363 * K)) * out3(vuelo)} y={PY + 738 * K - 40 - 700 * out3(vuelo) - Math.sin(vuelo * Math.PI) * 120} o={1 - vuelo * 0.4} s={1.3 - 0.6 * vuelo}><Emo size={88}>🛍️</Emo></Abs>}
      <Etiqueta t={t} t0={addT + 0.7} t1={21.2} x={640} y={1010} r={4} desde="der"><Pill size={42}>🛍️ +1 AL CARRITO</Pill></Etiqueta>
      <Etiqueta t={t} t0={TAPS.taps.find((q) => q.k === 'finalizar').t + 0.1} t1={22.4} x={560} y={1150} r={-3} desde="der"><Pill size={40} bg="#fff" c={C.neg}>✓ FINALIZAR COMPRA</Pill></Etiqueta>
      {pagos.map(([tt, n, bg, c, x, y, d]) => <Etiqueta key={n} t={t} t0={tt} t1={25.1} x={x} y={y} r={d === 'izq' ? -4 : 4} desde={d}><Pill size={40} bg={bg} c={c}>{n}</Pill></Etiqueta>)}
      <Etiqueta t={t} t0={wEnv + 0.1} t1={28.7} x={14} y={640} r={-5}><Pill size={50}>⏱ 24–48 H</Pill></Etiqueta>
      <Etiqueta t={t} t0={wPais} t1={28.7} x={720} y={760} r={4} desde="der"><Pill size={40} bg="rgba(20,10,16,.92)" c={C.cre} style={{ border: `4px solid ${C.oro}` }}>🇨🇴 TODO EL PAÍS</Pill></Etiqueta>
      <Etiqueta t={t} t0={wGuia} t1={28.7} x={14} y={810} r={-3}><Pill size={38} bg="rgba(20,10,16,.92)" c={C.cre} style={{ border: `4px solid ${C.oro}` }}>📍 GUÍA DE RASTREO</Pill></Etiqueta>
      <Camion t={t} t0={wEnv - 0.2} t1={28.8} />
      <Regalo t={t} t0={28.85} t1={31.0} tM={wMuestra} />
      <Medalla t={t} t0={wMejor - 0.3} t1={34.5} tAcaban={wAcaban} />
      <BotonFinal t={t} t0={35.3} tTap={TAPS.taps.find((q) => q.k === 'cta').t} />
      <div style={{ position: 'absolute', right: 40, top: 20, zIndex: 40 }}><T size={24} c="rgba(255,243,228,.55)" w={500} style={{ letterSpacing: 3 }}>@VELVET_HOUSE__</T></div>
      <Subs t={t} fr={fr} />
    </AbsoluteFill>
  )
}
