// Diseño «tomas» (NIOVA · lo que aprendí en la consultoría con Tomás): tu video completo de base, con zooms que empujan en las frases fuertes,
// y arriba (en la pared vacía, sin tocar la cara) un gancho visual, los clips reales de la llamada, tres tarjetas y el comentario «control».
// Pocas animaciones y todas con sentido; los tiempos salen de las palabras exactas. Paleta NIOVA: azul marino, índigo y cian.
import React from 'react'
import { AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos, zooms } from '../tiempos-tomas.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { navy: '#0b1030', navy2: '#18205a', ind: '#5b5bf0', cia: '#22d3ee', ver: '#25d366', roj: '#ff4d5e', amb: '#ffb02e', bla: '#ffffff' }
const GRAD = `linear-gradient(135deg, ${C.ind}, ${C.cia})`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 9) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = C.bla, size = 40, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.1, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)

// zoom del video: salta a cada escala en 0.22 s y la sostiene hasta el siguiente corte; deriva muy leve para que no se sienta estático
const zoomEn = (t, pts) => {
  let z = pts[0][1]
  for (let i = 1; i < pts.length; i++) {
    const [t0, z1] = pts[i]
    if (t < t0) break
    z = pts[i - 1][1] + (z1 - pts[i - 1][1]) * io3(clamp((t - t0) / 0.22))
    if (t < t0 + 0.22) return z
    z = z1
  }
  return z
}

// Clip de la llamada: tarjeta con el video recortado de Tomás, etiqueta REC y cita debajo
const Clip = ({ t, t0, t1, src, x = 70, y = 135, w = 940, tilt = -1.5, cita, citaFuera, nombre, insignia }) => {
  if (t < t0 - 0.05 || t > t1 + 0.4) return null
  const ent = pr(t, t0, 0.45, outB), sal = pr(t, t1 - 0.05, 0.3, io3)
  const h = w * (686 / 1040)
  return (
    <Abs x={x + (1 - ent) * 420 + sal * -80} y={y - sal * 120} o={clamp(ent * 3) * (1 - sal)} s={0.9 + 0.1 * ent} r={tilt + (1 - ent) * 8}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 34, overflow: 'hidden', border: `6px solid ${C.bla}`, boxShadow: `0 26px 60px rgba(11,16,48,.55), 0 0 0 4px ${C.ind}`, background: C.navy }}>
        <Sequence from={Math.round(t0 * FPS)}><OffthreadVideo src={staticFile(src)} muted style={{ width: w, height: h, objectFit: 'cover' }} /></Sequence>
        <div style={{ position: 'absolute', left: 14, top: 14, display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(11,16,48,.82)', borderRadius: 30, padding: '6px 18px' }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', background: C.roj, opacity: Math.floor(t * 2.5) % 2 ? 0.35 : 1 }} />
          <T size={24} c={C.bla} w={500}>LLAMADA 1 A 1</T>
        </div>
        {cita && !citaFuera && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 26px 18px', background: 'linear-gradient(transparent, rgba(11,16,48,.94) 55%)' }}><T size={32} c={C.bla} w={500} style={{ fontStyle: 'italic', lineHeight: 1.25 }}>“{cita}”</T></div>}
        {insignia && <Abs x={w - 170} y={90} o={clamp(pr(t, t0 + insignia[0], 0.35, outB) * 3)} s={0.4 + 0.6 * pr(t, t0 + insignia[0], 0.35, outB)} r={8}><div style={{ background: C.roj, borderRadius: 22, padding: '4px 22px', border: `4px solid ${C.bla}` }}><T size={insignia[2] ?? 54}>{insignia[1]}</T></div></Abs>}
      </div>
      {citaFuera && cita && <Abs x={0} y={h + 14} o={clamp(pr(t, t0 + 0.3, 0.4, outB) * 3)} style={{ width: w }}><div style={{ background: C.navy, border: `3px solid ${C.ind}`, borderRadius: 22, padding: '10px 18px' }}><T size={26} c={C.bla} w={500} style={{ fontStyle: 'italic', lineHeight: 1.25 }}>“{cita}”</T></div></Abs>}
      {nombre && <Abs x={-8} y={h - 36} o={clamp(pr(t, t0 + 0.35, 0.4, outB) * 3)} s={0.8 + 0.2 * pr(t, t0 + 0.35, 0.4, outB)} origen="left center" style={{ width: w + 16 }}>
        <div style={{ display: 'inline-block', background: GRAD, borderRadius: 40, padding: '10px 26px', boxShadow: '0 12px 28px rgba(11,16,48,.45)' }}><T size={30}>Tomás Guerra · @tomasguerra.raw</T></div>
      </Abs>}
    </Abs>
  )
}

// Gancho: tus vistas suben y los clientes se quedan en cero
const T0 = 2.0 // la gráfica entra cuando termina el gancho de texto
const Gancho = ({ t, h }) => {
  if (t < T0 - 0.1) return null
  const q = pr(t, T0 - 0.1, 0.4, outB), sal = pr(t, h.pub + 4.2, 0.3, io3), draw = clamp((t - T0) / 2.6), stamp = pr(t, h.cli + 0.05, 0.3, outB)
  if (sal >= 1) return null
  const N = 34, vis = Math.max(2, Math.floor(N * draw))
  const pts = Array.from({ length: N }, (_, i) => { const x = i / (N - 1); return [60 + x * 760, 330 - (x * x * 0.55 + x * 0.35) * 250 - Math.sin(i * 1.7) * 14 * (0.3 + x)] })
  const shake = Math.exp(-Math.max(0, t - h.cli - 0.05) * 8) * Math.sin(t * 90) * 8
  return (
    <Abs x={90 + shake} y={170} o={clamp(q * 3) * (1 - sal)} s={(0.9 + 0.1 * q) * (1 - 0.06 * sal)}>
      <div style={{ width: 900, height: 560, borderRadius: 40, background: 'rgba(11,16,48,.92)', border: `4px solid ${C.ind}`, boxShadow: '0 28px 64px rgba(11,16,48,.5)', position: 'relative', overflow: 'hidden' }}>
        <T size={30} c={C.cia} w={500} style={{ position: 'absolute', left: 40, top: 30, letterSpacing: 3 }}>📈 VISTAS</T>
        <svg width="900" height="470" style={{ position: 'absolute', left: 0, top: 50 }}>
          <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.cia} stopOpacity=".35" /><stop offset="1" stopColor={C.cia} stopOpacity="0" /></linearGradient></defs>
          <polygon points={`60,380 ${pts.slice(0, vis).map(([x, y]) => `${x},${y}`).join(' ')} ${pts[vis - 1][0]},380`} fill="url(#g1)" />
          <polyline points={pts.slice(0, vis).map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke={C.cia} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={pts[vis - 1][0]} cy={pts[vis - 1][1]} r="14" fill={C.cia} />
          <line x1="60" y1="380" x2="840" y2="380" stroke={C.roj} strokeWidth="8" strokeLinecap="round" opacity={clamp((t - T0 - 0.3) / 0.4)} />
        </svg>
        <T size={30} c={C.roj} w={500} style={{ position: 'absolute', left: 40, top: 470, letterSpacing: 3, opacity: clamp((t - T0 - 0.3) / 0.4) }}>● CLIENTES · ORGÁNICO</T>
        {stamp > 0.01 && <Abs x={430} y={215} o={clamp(stamp * 3)} s={2.4 - 1.4 * stamp} r={-7}><div style={{ border: `12px solid ${C.roj}`, borderRadius: 24, padding: '0 40px', background: 'rgba(11,16,48,.9)' }}><T size={150} c={C.roj}>0</T><T size={34} c={C.bla} style={{ textAlign: 'center', marginTop: -14, marginBottom: 12 }}>CLIENTES NUEVOS</T></div></Abs>}
      </div>
    </Abs>
  )
}

// Gancho de texto: golpea desde el primer frame, arriba, sin tocar la cara
const Hook = ({ t }) => {
  const sal = pr(t, T0 - 0.25, 0.25, io3)
  if (sal >= 1) return null
  const a = pr(t, -0.2, 0.3, outB), b = pr(t, 0.5, 0.22, outB), c = pr(t, 1.2, 0.3, outB)
  const sh = (t0, k) => Math.exp(-Math.max(0, t - t0) * 9) * Math.sin(t * 95) * k
  const gx = sh(0.5, 14), gy = sh(0.5, 6)
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, opacity: 1 - sal, transform: `translateY(${-sal * 90}px)` }}>
      <Abs x={90 + sh(-0.2, 9)} y={150} o={clamp(a * 4)} s={0.7 + 0.3 * a} r={-3 + (1 - a) * 8} origen="left center">
        <div style={{ background: C.navy, border: `5px solid ${C.cia}`, borderRadius: 34, padding: '14px 44px', boxShadow: '0 22px 50px rgba(11,16,48,.55)' }}><T size={92} c={C.cia}>MUCHAS VISTAS</T></div>
      </Abs>
      {b > 0.01 && <Abs x={60 + gx} y={330 + gy} o={clamp(b * 4)} s={2.2 - 1.2 * b} r={2} origen="left center">
        <div style={{ position: 'relative', background: C.roj, border: `8px solid ${C.bla}`, borderRadius: 36, padding: '4px 50px 10px', boxShadow: '0 26px 60px rgba(11,16,48,.6)' }}>
          <T size={150} style={{ textShadow: `${6 * (1 - b)}px 0 ${C.cia}, ${-6 * (1 - b)}px 0 ${C.amb}` }}>0 CLIENTES</T>
        </div>
      </Abs>}
      {c > 0.01 && <Abs x={640} y={640} o={clamp(c * 4)} s={0.5 + 0.5 * c} r={-6 + (1 - c) * 20}>
        <div style={{ background: C.amb, border: `6px solid ${C.bla}`, borderRadius: 40, padding: '6px 40px', boxShadow: '0 18px 40px rgba(11,16,48,.5)' }}><T size={84} c={C.navy}>¿POR QUÉ?</T></div>
      </Abs>}
    </div>
  )
}

const Tres = ({ t, h }) => {
  const fin = h.vid - 0.2, sal = pr(t, fin, 0.3, io3)
  if (t < h.cos - 0.4 || sal >= 1) return null
  const cab = pr(t, h.cos - 0.3, 0.4, outB)
  const items = [[h.pri, '1', 'ORDENAR MI MARCA PERSONAL', ''], [h.seg, '2', 'A QUIÉN LE HABLO', 'DUEÑOS DE NEGOCIO'], [h.ter, '3', 'CORREGIR MI CONTENIDO', 'PARA UN PÚBLICO ESPECÍFICO']]
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 80}px)` }}>
      <Abs x={40} y={110} o={clamp(cab * 3)} s={0.8 + 0.2 * cab} origen="left center"><div style={{ background: C.bla, borderRadius: 40, padding: '8px 30px', boxShadow: '0 12px 28px rgba(11,16,48,.35)' }}><T size={34} c={C.navy}>3 COSAS QUE ME ENSEÑÓ</T></div></Abs>
      {items.map(([t0, n, a, b], i) => {
        const q = pr(t, t0 - 0.1, 0.45, outB)
        const sub = b && (i === 1 ? t >= h.due - 0.05 : t >= h.esp - 0.1)
        return t >= t0 - 0.15 ? <Abs key={n} x={40 + (1 - q) * -500} y={200 + i * 180} o={clamp(q * 3)} s={0.9 + 0.1 * q} origen="left center">
          <div style={{ width: 510, minHeight: 150, borderRadius: 30, background: C.navy, border: `4px solid ${C.ind}`, boxShadow: '0 20px 44px rgba(11,16,48,.5)', display: 'flex', alignItems: 'center', gap: 22, padding: '16px 24px' }}>
            <div style={{ minWidth: 84, height: 84, borderRadius: 24, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={56}>{n}</T></div>
            <div><T size={31}>{a}</T>{sub && <T size={26} c={C.cia} style={{ marginTop: 6 }}>{b}</T>}</div>
          </div>
        </Abs> : null
      })}
    </div>
  )
}

// Declaración: para quién son los videos de ahora en adelante
const Para = ({ t, h }) => {
  const q1 = pr(t, h.due2 - 0.1, 0.45, outB), q2 = pr(t, h.dep - 0.35, 0.45, outB), sal = pr(t, h.com - 0.5, 0.3, io3)
  if (t < h.vid - 0.1 || sal >= 1) return null
  return (
    <div style={{ opacity: 1 - sal, transform: `translateY(${-sal * 80}px)` }}>
      <Abs x={60} y={170} o={clamp(q1 * 3)} s={0.85 + 0.15 * q1} origen="left center"><div style={{ background: GRAD, borderRadius: 34, padding: '14px 36px', boxShadow: '0 16px 36px rgba(11,16,48,.45)' }}><T size={56}>PARA DUEÑOS DE NEGOCIO</T></div></Abs>
      <Abs x={60} y={310} o={clamp(q2 * 3)} s={0.85 + 0.15 * q2} origen="left center"><div style={{ background: C.navy, border: `4px solid ${C.ind}`, borderRadius: 34, padding: '16px 36px', boxShadow: '0 16px 36px rgba(11,16,48,.45)' }}><T size={40}>CANSADOS DE QUE</T><T size={46} c={C.cia} style={{ marginTop: 4 }}>TODO DEPENDA DE ELLOS</T></div></Abs>
    </div>
  )
}

const Cta = ({ t, h }) => {
  const q = pr(t, h.com - 0.2, 0.45, outB), env = t >= h.ctl + 0.55, txt = tipea('control', t, h.com + 0.35, 10)
  const min = pr(t, h.min - 0.15, 0.45, outB), gra = pr(t, h.gra - 0.1, 0.4, outB)
  if (t < h.com - 0.3) return null
  return (
    <>
      <Abs x={70} y={150} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 940, background: C.bla, borderRadius: 40, padding: '24px 32px', boxShadow: '0 24px 54px rgba(11,16,48,.45)' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '10px 26px', border: `3px solid ${C.ind}` }}>
            <T size={58} c="#111" style={{ flex: 1 }}>{env ? 'control' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.ind }}>|</span>}</T>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: env ? C.ver : C.ind, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.ctl + 0.9 ? 1.2 : 1})` }}><T size={40}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={70} y={400} o={clamp(min * 3)} s={0.85 + 0.15 * min} origen="left center"><div style={{ background: GRAD, borderRadius: 34, padding: '12px 34px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 16px 36px rgba(11,16,48,.45)' }}><Emo size={50}>📞</Emo><T size={42}>DIAGNÓSTICO · 30 MIN</T></div></Abs>
      {gra > 0.01 && <Abs x={70} y={520} o={clamp(gra * 3)} s={0.6 + 0.4 * gra} r={-3} origen="left center"><div style={{ background: C.amb, borderRadius: 34, padding: '6px 34px', border: `5px solid ${C.bla}`, boxShadow: '0 16px 36px rgba(11,16,48,.45)' }}><T size={60} c={C.navy}>GRATIS</T></div></Abs>}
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
    return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25)
  })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.16, outB)
  return (
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1570, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 18}px) scale(${0.95 + 0.05 * q})` }}>
      <T size={60} style={{ whiteSpace: 'nowrap', background: 'rgba(11,16,48,.9)', padding: '8px 26px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.4)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? GRAD : 'transparent', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Tomas = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos), h = E[0].h
  const z = zoomEn(t, zooms(h)) + 0.004 * Math.sin(t * 1.4)
  const flash = 0
  const total = h.fin
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      {!capas && <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 68%' }}>
        <OffthreadVideo src={staticFile('tomas/cara.mp4')} muted style={{ width: 1080, height: 1920 }} />
      </div>}
      <div style={{ position: 'absolute', left: 40, right: 40, top: 44, height: 8, borderRadius: 4, background: 'rgba(11,16,48,.18)', zIndex: 50, overflow: 'hidden' }}><div style={{ width: `${clamp(t / total) * 100}%`, height: '100%', background: GRAD }} /></div>
      <Hook t={t} />
      <Gancho t={t} h={h} />
      <Clip t={t} t0={h.f1 + 0.05} t1={h.f2 + 0.05} src="tomas/d1.mp4" nombre />
      <Clip t={t} t0={h.f2 + 0.05} t1={h.f4 - 0.1} src="tomas/d2.mp4" tilt={1.5} cita="…ahorita mismo estás igual que las otras 40 personas que venden agencias de IA para negocios." insignia={[2.2, '40', 60]} />
      <Clip t={t} t0={h.f4 + 0.05} t1={h.f4 + 8.6} src="tomas/d4.mp4" cita="Si tu contenido le llega a personas que no tienen nada que ver con tu ICP, tus ángulos de contenido están mal." />
      <Tres t={t} h={h} />
      <Clip t={t} t0={h.seg - 0.15} t1={h.ter - 0.05} src="tomas/d3.mp4" x={575} y={185} w={450} tilt={2} citaFuera cita="…lo que realmente es nicharse y por qué deberías elegir tu cliente." />
      <Para t={t} h={h} />
      <Cta t={t} h={h} />
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.5, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}

export { T, Emo, Abs, C, GRAD, Subs, tipea, rnd, useFuentes }
