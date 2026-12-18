// Diseño «reunion» (NIOVA · momentos clave de una mentoría de IA, 9:16 = 1080×1920).
// Tu cámara recortada en un cuadro grande sobre fondo oscuro con 4 lecciones numeradas, subtítulos grandes con palabras clave resaltadas, stickers que salen cuando dices cada concepto
// (referente, link, subtítulos, transcribe, inversión, cripto, vacas, pantallazo, específico, automatiza…), la pantalla real de uso de Claude con barras animadas, y cierre con tu usuario.
// La alumna sale en pantalla en algunos instantes: su cara va SIEMPRE tapada con un sticker que la sigue (props.cobertura = tramos y posiciones calculados con detección de caras).
import React from 'react'
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const C = { fon: '#070a1c', fon2: '#0e1438', ind: '#5b5bf0', cia: '#22d3ee', ros: '#ff5c9a', amb: '#ffc23a', ver: '#34d399', bla: '#fff', gri: '#8f9bd0' }
const SY = "'Syne', 'Arial Black', sans-serif"
const IN = "'Inter', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const GRAD = `linear-gradient(135deg, ${C.ind}, ${C.cia})`
const lerp = (a, b, p) => a + (b - a) * p
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-reunion'))
  React.useEffect(() => {
    const caras = [new FontFace('Syne', `url(${staticFile('Syne.ttf')})`, { weight: '400 800' }), new FontFace('Inter', `url(${staticFile('Inter.ttf')})`, { weight: '100 900' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = IN, size = 40, c = C.bla, w = 800, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.06, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.4) => outB(clamp((t - t0) / d))

/* ───── estructura ───── */
const LEC = [
  { n: 0, tit: ['¿Y SI HABLAS', 'DE VACAS? 🐄'], col: C.amb },
  { n: 1, tit: ['LA HERRAMIENTA QUE', 'ENTIENDE TU VIDEO'], col: C.cia },
  { n: 2, tit: ['CÓMO LE HABLO', 'A LA IA'], col: C.ros },
  { n: 3, tit: ['AUTOMATIZA', 'TODO'], col: C.ver },
  { n: 4, tit: ['MI USO REAL', 'DE CLAUDE'], col: C.ind },
]
const LEC_DE_CORTE = [0, 1, 1, 2, 2, 3, 3, 4, 4]
const KC = 1000 / 720, X0 = 250, CARD = 1000, CX = 40, CY = 440

const palabras = (frases, i) => frases[i].palabras
const tw = (frases, i, re, n = 0) => { const ws = palabras(frases, i).filter((p) => re.test(p.w.toLowerCase().replace(/[«»¿?¡!.,:]/g, ''))); return (ws[n] ?? ws[0])?.t0 }

/* ───── fondo ───── */
const Fondo = ({ t, col }) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at ${30 + 10 * Math.sin(t * 0.3)}% 18%, ${col}33, transparent 48%), radial-gradient(circle at ${75 + 8 * Math.cos(t * 0.25)}% 85%, ${C.ind}40, transparent 50%), linear-gradient(${C.fon}, ${C.fon2})` }} />
    <div style={{ position: 'absolute', inset: 0, opacity: 0.35, backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.04) 2px, transparent 2px)', backgroundSize: '90px 90px', transform: `translateY(${(t * 12) % 90}px)` }} />
  </>
)

/* ───── cabecera de lección ───── */
const Cabecera = ({ t, lec, t0 }) => {
  const L = LEC[lec], q = pp(t, t0, 0.5), nuevo = clamp((t - t0) / 0.5)
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, top: 150, zIndex: 20, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -40}px)` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {lec > 0 ? <div style={{ background: L.col, borderRadius: 18, padding: '6px 20px' }}><Tx size={26} c={C.fon} w={900} style={{ letterSpacing: 3 }}>LECCIÓN {lec}/4</Tx></div> : <div style={{ background: L.col, borderRadius: 18, padding: '6px 20px' }}><Tx size={26} c={C.fon} w={900} style={{ letterSpacing: 3 }}>MENTORÍA DE IA</Tx></div>}
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>{[1, 2, 3, 4].map((k) => <div key={k} style={{ width: 62, height: 10, borderRadius: 5, background: k <= lec ? L.col : 'rgba(255,255,255,.18)' }} />)}</div>
      </div>
      {L.tit.map((l, i) => <Tx key={i} f={SY} size={lec === 0 ? 80 : Math.min(62, Math.floor(900 / (Math.max(...L.tit.map((x) => x.length)) * 1.1)))} w={800} style={{ whiteSpace: 'nowrap', marginTop: i ? 2 : 14, opacity: clamp(nuevo * 3 - i * 0.4), transform: `translateX(${(1 - out3(clamp((t - t0 - i * 0.12) / 0.4))) * -60}px)` }}>{l}</Tx>)}
    </div>
  )
}

/* ───── tarjeta de video ───── */
const Tarjeta = ({ col, children, glow = true }) => (
  <div style={{ position: 'absolute', left: CX, top: CY, width: CARD, height: CARD, borderRadius: 44, overflow: 'hidden', background: '#000', border: `5px solid ${col}`, boxSizing: 'border-box', boxShadow: glow ? `0 0 70px ${col}66, 0 30px 60px rgba(0,0,0,.5)` : 'none', zIndex: 10 }}>{children}</div>
)
const Cam = ({ ini, zoom, ox = 350, oy = 320, x0 = X0 }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: CARD, height: CARD, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: -x0 * KC, top: 0, width: 1280 * KC, height: CARD, transform: `scale(${zoom})`, transformOrigin: `${610 * KC}px ${oy}px` }}>
      <OffthreadVideo src={staticFile('reunion/original.mp4')} startFrom={Math.round(ini * FPS)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.12) brightness(1.03)' }} />
    </div>
  </div>
)

/* ───── sticker que tapa la cara de la alumna ───── */
const Sticker = ({ t, cob, zoom }) => {
  const sp = cob.find((s) => t >= s.t0 - 0.02 && t <= s.t1 + 0.02)
  if (!sp) return null
  const ks = sp.keys
  let a = ks[0], b = ks.at(-1)
  for (let i = 0; i < ks.length - 1; i++) if (t >= ks[i].t && t <= ks[i + 1].t) { a = ks[i]; b = ks[i + 1]; break }
  if (t < ks[0].t) { a = b = ks[0] } else if (t > ks.at(-1).t) { a = b = ks.at(-1) }
  const k = b.t > a.t ? clamp((t - a.t) / (b.t - a.t)) : 0
  const O = [(610 - X0) * KC, 320]
  const cx0 = lerp(a.cx, b.cx, k), cy0 = lerp(a.cy, b.cy, k), d = lerp(a.d, b.d, k) * zoom
  const cx = O[0] + (cx0 - O[0]) * zoom, cy = O[1] + (cy0 - O[1]) * zoom
  const sc = clamp((t - (sp.t0 - 0.02)) / 0.06) * clamp((sp.t1 + 0.02 - t) / 0.06)
  return (
    <div style={{ position: 'absolute', left: cx - d / 2, top: cy - d / 2, width: d, height: d, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, ${C.cia}, ${C.ind} 70%)`, border: '8px solid #fff', boxSizing: 'border-box', boxShadow: '0 0 40px rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sc})`, zIndex: 30 }}>
      <Emo size={d * 0.5}>🙈</Emo>
    </div>
  )
}

/* ───── stickers de conceptos ───── */
const Chip = ({ t, t0, dur = 2.6, em, txt, col = C.cia, slot = 0, lado = 'd' }) => {
  if (t < t0 || t > t0 + dur) return null
  const q = pp(t, t0, 0.35), o = 1 - clamp((t - (t0 + dur - 0.3)) / 0.3)
  const y = 1130 + (slot % 3) * 92
  return (
    <div style={{ position: 'absolute', [lado === 'd' ? 'right' : 'left']: 36, top: y, zIndex: 25, opacity: clamp(q * 3) * o, transform: `translateX(${(1 - q) * (lado === 'd' ? 120 : -120)}px) rotate(${lado === 'd' ? -2 : 2}deg)` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#0b1030', border: `4px solid ${col}`, borderRadius: 30, padding: '8px 24px 10px 16px', boxShadow: `0 10px 28px ${col}55` }}>
        <Emo size={44}>{em}</Emo><Tx size={34} c="#fff" w={900}>{txt}</Tx>
      </div>
    </div>
  )
}
const Vaca = ({ t, ts }) => {
  const b = ts.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 7) : s), 0)
  const vis = ts.length && t >= ts[0] - 0.05 && t <= ts.at(-1) + 1.0
  if (!vis) return null
  return <div style={{ position: 'absolute', right: 70, top: 560, zIndex: 26, transform: `translateY(${-b * 26}px) scale(${1 + b * 0.18}) rotate(${Math.sin(t * 22) * 4 * Math.min(1, b)}deg)`, filter: 'drop-shadow(0 18px 24px rgba(0,0,0,.5))', opacity: clamp((t - (ts[0] - 0.05)) / 0.15) * (1 - clamp((t - (ts.at(-1) + 0.7)) / 0.3)) }}><Emo size={230}>🐄</Emo></div>
}

/* ───── pantalla de uso de Claude + barras ───── */
const Uso = ({ t, F }) => {
  const t79 = tw(F, 7, /^79/), t18 = tw(F, 7, /^18/)
  const b1 = out3(clamp((t - t79) / 1.2)), b2 = out3(clamp((t - t18) / 1.0))
  const Z = 1000 / 620
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 0, width: CARD, height: 242, overflow: 'hidden', background: '#111', borderBottom: `4px solid ${C.cia}` }}>
        <img src={staticFile('reunion/uso.png')} style={{ width: CARD, height: 242 }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 240, bottom: 0, background: 'linear-gradient(#0b1030, #070a1c)', padding: '34px 50px' }}>
        <Tx size={28} c={C.gri} w={800} style={{ letterSpacing: 4 }}>MI USO DE ESTA SEMANA</Tx>
        {[['CLAUDE CODE', b1, 79, C.cia, t79], ['CHAT', b2, 18, C.ind, t18]].map(([n, b, v, c, t0], i) => (
          <div key={n} style={{ marginTop: 40, opacity: clamp((t - t0 + 0.2) / 0.2) }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}><Tx size={46} w={900}>{n}</Tx><Tx f={SY} size={118} c={c} w={800} style={{ transform: `scale(${1 + 0.1 * Math.exp(-(t - t0 - 0.8) * 6) * (t > t0 + 0.8 ? 1 : 0)})`, transformOrigin: 'right' }}>{Math.round(v * b)}%</Tx></div>
            <div style={{ height: 44, borderRadius: 22, background: 'rgba(255,255,255,.1)', marginTop: 8, overflow: 'hidden' }}><div style={{ width: `${v * b}%`, height: '100%', background: `linear-gradient(90deg, ${c}, #fff)`, borderRadius: 22, boxShadow: `0 0 30px ${c}` }} /></div>
          </div>
        ))}
      </div>
    </>
  )
}
const Proyectos = ({ t, F }) => {
  const t0 = tw(F, 8, /^brutal/), tn = tw(F, 8, /^nada/), tp = tw(F, 8, /proyectos/)
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(#0b1030, #070a1c)', padding: '60px 50px' }}>
      <Tx f={SY} size={92} w={800} style={{ opacity: clamp((t - t0) / 0.2), transform: `scale(${0.8 + 0.2 * pp(t, t0)})`, transformOrigin: 'left' }}>🔥 BRUTAL</Tx>
      <Tx size={50} c={C.cia} w={900} style={{ marginTop: 24, opacity: clamp((t - tn + 0.4) / 0.3) }}>NO CONSUME NADA</Tx>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, marginTop: 50 }}>
        {['AGENCIA IA', 'NIOVA.IA', 'FERRETERÍA', 'COLEGIO', 'CLIENTES', 'VIDEOS'].map((n, i) => {
          const q = pp(t, tp - 0.9 + i * 0.16, 0.4)
          return <div key={n} style={{ height: 150, borderRadius: 26, background: i % 2 ? 'rgba(91,91,240,.25)' : 'rgba(34,211,238,.2)', border: `3px solid ${i % 2 ? C.ind : C.cia}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8, opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})` }}><Emo size={46}>📁</Emo><Tx size={22} w={900}>{n}</Tx></div>
        })}
      </div>
      <Tx size={44} c={C.amb} w={900} style={{ marginTop: 40, opacity: clamp((t - tp + 0.5) / 0.3) }}>⚡ AL MISMO TIEMPO</Tx>
    </div>
  )
}

/* ───── subtítulos ───── */
const Subs = ({ t, F }) => {
  const todas = F.flatMap((f) => f.palabras.map((p) => ({ ...p, fr: f.corte })))
  const trozos = []
  let cur = []
  todas.forEach((p, j) => {
    if (cur.length && p.fr !== cur[0].fr) { trozos.push(cur); cur = [] }
    cur.push(p)
    const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
    if (cur.length >= 4 || largo >= 24 || (/[,:.?!»]$/.test(p.w) && cur.length >= 2) || j === todas.length - 1) { trozos.push(cur); cur = [] }
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z[0].t0 - 0.04 && t < (sig && sig[0].fr === z[0].fr ? sig[0].t0 - 0.04 : z.at(-1).t1 + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], e = out3(clamp((t - (z[0].t0 - 0.04)) / 0.12))
  const limpio = (w) => w.replace(/[¿¡«»]/g, '').replace(/[,.?!:»]+$/, '').toUpperCase()
  const chars = z.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(74, Math.floor((1000 - z.length * 44) / (chars * 0.66)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1500, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 60 }}>
      {z.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z[i + 1] || t < z[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: IN, fontWeight: 900, fontSize: fs, lineHeight: 1, color: '#fff', background: p.k ? GRAD : (act ? 'rgba(255,255,255,.2)' : 'transparent'), borderRadius: 14, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: p.k ? 'none' : '0 3px 12px rgba(0,0,0,.8)', transform: `scale(${act ? 1.07 : 1})`, boxShadow: p.k && on ? `0 8px 22px ${C.ind}88` : 'none' }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

/* ───── cierre ───── */
const Cierre = ({ t, t0 }) => {
  const q = pp(t, t0, 0.6)
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, opacity: clamp((t - t0) / 0.3), background: `radial-gradient(circle at 50% 40%, ${C.ind}66, ${C.fon} 70%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
      <Tx f={SY} size={150} w={800} style={{ backgroundImage: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', transform: `scale(${0.6 + 0.4 * q})` }}>NIOVA.IA</Tx>
      <Tx size={44} c={C.gri} w={800} style={{ letterSpacing: 6, opacity: clamp((t - t0 - 0.3) / 0.3) }}>IA PARA TU NEGOCIO</Tx>
      <div style={{ marginTop: 30, background: GRAD, borderRadius: 60, padding: '22px 60px', opacity: clamp((t - t0 - 0.5) / 0.3), transform: `scale(${0.8 + 0.2 * pp(t, t0 + 0.5)})` }}><Tx size={62} c="#fff" w={900}>@nicopuerta_30</Tx></div>
      <Tx size={36} c="#fff" w={700} style={{ opacity: clamp((t - t0 - 0.9) / 0.3) }}>Sígueme para más 👇</Tx>
    </div>
  )
}

export const Reunion = ({ cortes, frases, cobertura, total, fps = 30 }) => {
  useFuentes()
  const t = useCurrentFrame() / fps
  const i = Math.max(0, cortes.findIndex((c, k) => t >= c.out && (k === cortes.length - 1 || t < cortes[k + 1].out)))
  const c = cortes[i], fuera = t >= total
  const lec = LEC_DE_CORTE[i], L = LEC[lec]
  const t0Lec = cortes.find((_, k) => LEC_DE_CORTE[k] === lec).out
    const F = frases
  // zoom con salto cada frase (alterna encuadre)
  const ps = palabras(F, i)
  const inicios = ps.filter((p, k) => k > 0 && /[.?!:»]$/.test(ps[k - 1].w)).map((p) => p.t0)
  const nIni = inicios.filter((x) => t >= x).length
  const tCambio = nIni ? inicios[nIni - 1] : c.out
  const objetivo = nIni % 2 ? 1.13 : 1.0, previo = nIni % 2 ? 1.0 : 1.13
  const zoom = nIni === 0 ? 1.0 + 0.02 * ((t - c.out) / 6) : lerp(previo, objetivo, io3(clamp((t - tCambio) / 0.3))) + 0.015 * Math.sin(t * 0.8)
  const esShare = c.n === 'E1', esPanel = c.n === 'E3'
  // chips por cut
  const chips = []
  const add = (ci, re, em, txt, col, n = 0, dur = 2.4) => { const t0 = tw(F, ci, re, n); if (t0 !== undefined) chips.push({ t0, em, txt, col, dur, ci }) }
  add(1, /referente/, '🎬', 'VIDEO REFERENTE', C.cia); add(1, /^link/, '🔗', 'LINK DE IG / TIKTOK', C.ind); add(1, /subt/, '💬', 'SUBTÍTULOS', C.ros); add(1, /aplicarlo/, '✨', 'APLICA ESE ESTILO', C.amb, 0, 2.8)
  add(2, /^transcribe$/, '📝', 'TRANSCRIBE EL VIDEO', C.cia); add(2, /^analiza/, '🔍', 'LO ANALIZA', C.ind); add(2, /^inversi/, '📈', 'INVERSIÓN', C.ver); add(2, /^cripto/, '₿', 'CRIPTO', C.amb); add(2, /^motion/, '✨', 'MOTION GRAPHICS', C.ros, 0, 2.8)
  add(3, /^pantallazo/, '📸', 'PANTALLAZO', C.ros, 0, 2.6); add(3, /^corregir/, '✏️', 'LO QUE QUIERES CORREGIR', C.amb); add(3, /^misma/, '💬', 'COMO A UNA PERSONA', C.cia, 0, 3.2)
  add(5, /^estrat/, '🧠', 'PARTE ESTRATÉGICA', C.ind, 0, 2.2)
  add(6, /^automatizar/, '⚙️', 'AUTOMATIZA', C.ver, 0, 2.8)
  const vis = chips.filter((k) => k.ci === i)
  vis.forEach((k, n) => { k.slot = n; k.lado = i === 5 ? 'i' : 'd' })
  const tPant = tw(F, 3, /^pantallazo/)
  const flash = tPant !== undefined && t >= tPant && t < tPant + 0.2 && i === 3 ? 1 - (t - tPant) / 0.2 : 0
  const vacas = [...palabras(F, 0).filter((p) => /^tan/.test(p.w.toLowerCase())).map((p) => p.t0), ...palabras(F, 2).filter((p) => /^tan/.test(p.w.toLowerCase())).map((p) => p.t0)]
  const vacaTs = i === 0 ? vacas.slice(0, 4) : i === 2 ? vacas.slice(4) : []
  // medidor «específicos»
  const tEsp = tw(F, 4, /^espec/)
  return (
    <AbsoluteFill style={{ background: C.fon, overflow: 'hidden' }}>
      <Fondo t={t} col={L.col} />
      {!fuera && <Cabecera key={lec} t={t} lec={lec} t0={t0Lec} />}
      {!fuera && (
        <Tarjeta col={L.col}>
          {!esShare && !esPanel && <Sequence from={Math.round(c.out * fps)} durationInFrames={Math.ceil(c.dur * fps) + 2} layout="none"><Cam ini={c.ini} zoom={zoom} x0={X0} /></Sequence>}
          {esShare && <Sequence from={Math.round(c.out * fps)} durationInFrames={Math.ceil(c.dur * fps) + 2} layout="none"><Uso t={t} F={F} /></Sequence>}
          {esPanel && <Proyectos t={t} F={F} />}
          {!esShare && !esPanel && <Sticker t={t} cob={cobertura} zoom={zoom} />}
          {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.85, zIndex: 40 }} />}
          {i === 3 && tPant !== undefined && t >= tPant && t < tPant + 0.6 && <Emo size={160} style={{ position: 'absolute', left: 420, top: 420, zIndex: 41, opacity: 1 - clamp((t - tPant - 0.3) / 0.3), transform: `scale(${0.6 + 0.6 * pp(t, tPant, 0.3)})` }}>📸</Emo>}
        </Tarjeta>
      )}
      {!fuera && !esShare && !esPanel && vis.map((k, n) => <Chip key={n} t={t} t0={k.t0} dur={k.dur} em={k.em} txt={k.txt} col={k.col} slot={k.slot} lado={k.lado} />)}
      {!fuera && <Vaca t={t} ts={vacaTs} />}
      {!fuera && i === 4 && tEsp !== undefined && t >= tEsp - 0.1 && (
        <div style={{ position: 'absolute', left: 60, right: 60, top: 1178, zIndex: 25, opacity: clamp((t - tEsp + 0.1) / 0.2) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><Tx size={30} c={C.ver} w={900}>QUÉ TAN ESPECÍFICO</Tx><Tx size={30} c={C.ver} w={900}>{Math.round(100 * out3(clamp((t - tEsp) / 1.4)))}%</Tx></div>
          <div style={{ height: 26, borderRadius: 13, background: 'rgba(255,255,255,.14)', marginTop: 8, overflow: 'hidden' }}><div style={{ width: `${100 * out3(clamp((t - tEsp) / 1.4))}%`, height: '100%', background: `linear-gradient(90deg, ${C.ver}, #fff)` }} /></div>
        </div>
      )}
      {!fuera && <Subs t={t} F={F} />}
      {t > 0.6 && !fuera && <Tx size={26} c="rgba(255,255,255,.6)" w={800} style={{ position: 'absolute', left: 50, top: 92, letterSpacing: 5, zIndex: 20 }}>NIOVA.IA</Tx>}
      {fuera && <Cierre t={t} t0={total} />}
    </AbsoluteFill>
  )
}
