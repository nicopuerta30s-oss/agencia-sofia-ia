// Diseño «pauta12» (NIOVA · «RETO $1M»: con 1 millón de pauta voy a intentar cerrar 5 clientes · 9:16 = 1080×1920 · tu video vertical a pantalla completa).
// Capa de gráficos transparente sobre TU video: un MARCADOR del reto fijo arriba, números grandes que explotan sobre la pared blanca (arriba de tu cabeza) y dos CORTES a pantalla completa
// con tu grabación de la campaña (5 videos = 5 ángulos) y de la landing. Subtítulos grandes abajo, sobre la camiseta. Cifras = las que dices en el video (metas, no resultados).
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender, OffthreadVideo, Sequence, Img } from 'remotion'
import { hitos } from '../tiempos-pauta12.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const C = { ink: '#0b0b0f', or: '#ff5a1f', gr: '#19d36b', bla: '#fff', cre: '#f4efe6', gri: '#8a8a95', ro: '#ff3b3b' }
const AN = "'Anton', 'Impact', sans-serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const MO = "'DM Mono', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p
const peso = (n) => '$' + Math.round(n).toLocaleString('es-CO').replace(/,/g, '.')

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta12'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Anton', `url(${staticFile('Anton.ttf')})`),
      new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = IT, size = 40, c = C.ink, w = 800, sh, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.02, textShadow: sh ? `${sh}px ${sh}px 0 ${C.ink}` : 'none', ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.12) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${0.55 + 0.45 * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)
const Chip = ({ bg = C.ink, c = '#fff', size = 40, children, style, bd }) => <div style={{ background: bg, color: c, borderRadius: 18, padding: '10px 26px 12px', fontFamily: AN, fontSize: size, lineHeight: 1.05, border: bd ? `5px solid ${C.ink}` : 'none', boxShadow: bd ? `8px 9px 0 ${C.ink}` : 'none', ...style }}>{children}</div>

/* ───── marcador fijo del reto ───── */
const Hud = ({ t, a, b }) => {
  if (t < a || t > b) return null
  const i = pr(t, a, 0.4), o = 1 - pr(t, b - 0.15, 0.15)
  return (
    <div style={{ position: 'absolute', left: 60, top: 262, width: 960, height: 88, borderRadius: 44, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', boxSizing: 'border-box', opacity: Math.min(i, o), transform: `translateY(${(1 - i) * -40}px)`, boxShadow: '0 12px 28px rgba(0,0,0,.35)', zIndex: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><div style={{ width: 16, height: 16, borderRadius: 8, background: C.ro, opacity: 0.6 + 0.4 * Math.sin(t * 7) }} /><Tx f={MO} size={26} c="#fff" w={500}>RETO</Tx></div>
      <Tx f={AN} size={38} c="#fff" w={400}>$1.000.000 <span style={{ color: C.or }}>→</span> 5 CLIENTES</Tx>
      <Tx f={MO} size={26} c={C.or} w={500}>DÍA 1</Tx>
    </div>
  )
}
const Capa = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.3), o = 1 - pr(t, b - 0.18, 0.18)
  return <div style={{ position: 'absolute', inset: 0, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 36}px)`, zIndex: 8 }}>{children}</div>
}

/* ───── gráficos sobre la pared (y 380–790) ───── */
const B0 = ({ t, W }) => {
  const v1 = Math.round(1000000 * out3(clamp((t - 0.1) / 0.9)))
  const v2 = Math.round(10000000 * out3(clamp((t - (W.die - 0.15)) / 1.0)))
  return (
    <>
      <Tx f={MO} size={28} c={C.gri} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 380, textAlign: 'center', opacity: op(t, 0.1) }}>MI PAUTA</Tx>
      <Tx f={AN} size={150} c={C.ink} w={400} style={{ position: 'absolute', left: 0, width: 1080, top: 395, textAlign: 'center', transform: `scale(${1 + 0.05 * Math.exp(-(t - W.mil) * 7) * (t > W.mil ? 1 : 0)})` }}>{peso(v1)}</Tx>
      <Pop t={t} t0={W.die - 0.8} x={400} y={540} w={280} h={90}><Chip bg={C.or} size={56} bd style={{ textAlign: 'center' }}>× 10 ↓</Chip></Pop>
      {t >= W.die - 0.15 && <Tx f={AN} size={180} c={C.or} w={400} sh={7} style={{ position: 'absolute', left: 0, width: 1080, top: 625, textAlign: 'center', transform: `scale(${1 + 0.06 * Math.exp(-(t - W.die - 1.0) * 7) * (t > W.die + 1.0 ? 1 : 0)})` }}>{peso(v2)}</Tx>}
    </>
  )
}
const B1 = ({ t, W, a }) => {
  const f = pr(t, a + 0.2, Math.max(0.8, W.niv - a - 0.1), io3)
  const ok = t >= W.niv
  return (
    <>
      <Tx f={MO} size={30} c={C.ink} w={500} style={{ position: 'absolute', left: 60, top: 395 }}>TU AGENCIA DE IA</Tx>
      <div style={{ position: 'absolute', left: 60, top: 450, width: 960, height: 64, borderRadius: 32, background: '#d9d4c8', border: `5px solid ${C.ink}`, overflow: 'hidden', boxSizing: 'border-box' }}>
        <div style={{ width: `${(ok ? 1 : f) * 100}%`, height: '100%', background: ok ? C.gr : C.or }} />
      </div>
      <Tx f={AN} size={64} c={C.ink} w={400} style={{ position: 'absolute', left: 60, top: 535 }}>NIVEL 1</Tx>
      <Tx f={AN} size={ok ? 92 : 64} c={ok ? C.gr : C.gri} w={400} sh={ok ? 5 : 0} style={{ position: 'absolute', right: 60, top: ok ? 515 : 535, transform: `scale(${ok ? 1 + 0.1 * Math.exp(-(t - W.niv) * 8) : 1})`, transformOrigin: 'right center' }}>NIVEL 2 ⚡</Tx>
      <Pop t={t} t0={W.pau - 0.05} x={230} y={660} w={620} h={100} rot={-3}><Chip bg={C.or} size={54} bd style={{ textAlign: 'center' }}>📣 PAUTA PUBLICITARIA</Chip></Pop>
    </>
  )
}
const B2 = ({ t, W, a }) => {
  const fila = (t0, txt, y, c) => (
    <Pop t={t} t0={t0 - 0.1} x={60} y={y} w={960} h={150}>
      <div style={{ width: 960, height: 150, borderRadius: 26, background: '#fff', border: `6px solid ${C.ink}`, boxShadow: `9px 10px 0 ${C.ink}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', boxSizing: 'border-box' }}>
        <div style={{ width: 80, height: 80, borderRadius: 40, background: c, border: `5px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={AN} size={52} c="#fff" w={400}>✓</Tx></div>
        <Tx f={AN} size={txt.length > 22 ? 52 : 62} w={400}>{txt}</Tx>
      </div>
    </Pop>
  )
  return (
    <>
      {fila(W.aut, 'AUTOMATIZACIONES LISTAS', 395, C.gr)}
      {fila(W.nic, 'NICHO: NEGOCIOS DE SERVICIOS', 570, C.or)}
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 745, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {['🏫', '🔧', '🩺', '🛒', '✂️'].map((e, i) => <Pop key={i} t={t} t0={W.ser - 0.1 + i * 0.08} x={0} y={0} w={80} h={70} style={{ position: 'relative' }}><Emo size={60}>{e}</Emo></Pop>)}
      </div>
    </>
  )
}
const B3 = ({ t, W, a }) => {
  const v = Math.round(2000000 * out3(clamp((t - (W.dos - 0.1)) / 0.8)))
  return (
    <>
      <Tx f={MO} size={30} c={C.ink} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 392, textAlign: 'center', opacity: op(t, a + 0.1) }}>SOLUCIÓN PERSONALIZADA</Tx>
      <Tx f={AN} size={190} c={C.ink} w={400} sh={7} style={{ position: 'absolute', left: 0, width: 1080, top: 430, textAlign: 'center', opacity: op(t, W.dos - 0.2), transform: `scale(${0.8 + 0.2 * pp(t, W.dos - 0.2, 0.5)})` }}>{peso(v)}</Tx>
      <Pop t={t} t0={W.men - 0.1} x={190} y={660} w={700} h={100} rot={-2}><Chip bg={C.or} size={56} bd style={{ textAlign: 'center' }}><span style={{ display: 'inline-block', transform: `rotate(${(t - W.men) * 260}deg)` }}>↻</span> + MENSUALIDAD</Chip></Pop>
    </>
  )
}
const B6 = ({ t, W, a }) => {
  const n = Math.min(5, Math.max(0, Math.floor((t - (W.cer + 0.05)) / 0.22) + 1))
  return (
    <>
      <Tx f={MO} size={28} c={C.ink} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 385, textAlign: 'center', opacity: op(t, a + 0.1) }}>LA META</Tx>
      <div style={{ position: 'absolute', left: 60, top: 430, width: 960, display: 'flex', gap: 14 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const on = i < n
          return (
            <div key={i} style={{ flex: 1, height: 220, borderRadius: 22, background: on ? C.gr : 'transparent', border: `${on ? 6 : 5}px ${on ? 'solid' : 'dashed'} ${C.ink}`, boxShadow: on ? `7px 8px 0 ${C.ink}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `scale(${on ? 1 + 0.15 * Math.exp(-(t - W.cer - 0.05 - i * 0.22) * 9) : 1})` }}>
              <Emo size={64} style={{ opacity: on ? 1 : 0.25 }}>👤</Emo>
              <Tx f={AN} size={42} c={on ? '#fff' : C.gri} w={400}>{on ? '$2M' : '?'}</Tx>
            </div>
          )
        })}
      </div>
      <Pop t={t} t0={W.cli - 0.1} x={120} y={690} w={840} h={110}><Tx f={AN} size={88} c={C.ink} w={400} sh={5} style={{ textAlign: 'center' }}>5 CLIENTES</Tx></Pop>
    </>
  )
}
const B7 = ({ t, W, a }) => {
  const v = Math.round(10000000 * out3(clamp((t - (W.die - 0.15)) / 0.9)))
  return (
    <>
      <Tx f={MO} size={30} c={C.ink} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 392, textAlign: 'center', opacity: op(t, W.fac - 0.1) }}>FACTURACIÓN</Tx>
      <Tx f={AN} size={196} c={C.or} w={400} sh={7} style={{ position: 'absolute', left: 0, width: 1080, top: 440, textAlign: 'center', opacity: op(t, W.die - 0.2), transform: `scale(${0.8 + 0.2 * pp(t, W.die - 0.2, 0.5)})` }}>{peso(v)}</Tx>
      <Pop t={t} t0={W.men - 0.1} x={130} y={690} w={820} h={90} rot={-2}><Chip bg="#fff" c={C.ink} size={46} bd style={{ textAlign: 'center' }}>SIN CONTAR MENSUALIDADES ↻</Chip></Pop>
    </>
  )
}
const B8 = ({ t, W, a }) => {
  const v = Math.round(9000000 * out3(clamp((t - (W.nue - 0.1)) / 0.9)))
  return (
    <>
      <Pop t={t} t0={W.des - 0.05} x={160} y={390} w={760} h={90} rot={-2}><Chip bg={C.ro} size={46} bd style={{ textAlign: 'center' }}>− $1.000.000 DE PAUTA</Chip></Pop>
      <Tx f={AN} size={206} c={C.gr} w={400} sh={7} style={{ position: 'absolute', left: 0, width: 1080, top: 495, textAlign: 'center', opacity: op(t, W.nue - 0.2), transform: `scale(${0.8 + 0.2 * pp(t, W.nue - 0.2, 0.5)})` }}>{peso(v)}</Tx>
      <Pop t={t} t0={W.rei - 0.1} x={110} y={710} w={860} h={90} rot={1.5}><Chip bg={C.ink} size={44} style={{ textAlign: 'center' }}><span style={{ display: 'inline-block', transform: `rotate(${(t - W.rei) * 220}deg)` }}>🔁</span> PARA REINVERTIR EN ADS</Chip></Pop>
    </>
  )
}
const B9 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.1} x={60} y={385} w={960} h={330}>
      <div style={{ width: 960, height: 330, borderRadius: 30, background: C.ink, border: `5px solid ${C.or}`, padding: '24px 34px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><Tx f={MO} size={28} c={C.or} w={500}>RETO $1M · DÍA 1</Tx><Tx f={MO} size={26} c={C.gri} w={500}>MARCADOR</Tx></div>
        <div style={{ display: 'flex', gap: 20, marginTop: 22 }}>
          {[['CLIENTES', '0 / 5', W.cli], ['LLAMADAS', '0', W.lla], ['FACTURADO', '$0', W.cli]].map(([n, v, t0]) => (
            <div key={n} style={{ flex: 1, borderRadius: 20, background: '#17171f', padding: '16px 14px', textAlign: 'center', transform: `scale(${t >= t0 - 0.05 ? 1 + 0.08 * Math.exp(-(t - t0) * 8) : 1})`, border: `3px solid ${t >= t0 - 0.05 ? C.or : '#2a2a35'}` }}>
              <Tx f={MO} size={22} c={C.gri} w={500}>{n}</Tx><Tx f={AN} size={70} c="#fff" w={400}>{v}</Tx>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, height: 22, borderRadius: 11, background: '#2a2a35' }}><div style={{ width: '4%', height: 22, borderRadius: 11, background: C.or }} /></div>
      </div>
    </Pop>
    <Pop t={t} t0={W.lla + 0.5} x={150} y={730} w={780} h={90} rot={-2}><Chip bg={C.or} size={50} bd style={{ textAlign: 'center' }}>SIGUE EL RETO → @nicopuerta_30</Chip></Pop>
  </>
)

/* ───── cortes a pantalla completa ───── */
const Ventana = ({ children, x = 40, y = 360, w = 1000, h = 562, bd = C.or }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, overflow: 'hidden', border: `6px solid ${bd}`, boxShadow: `0 0 50px ${bd}88, 0 24px 50px rgba(0,0,0,.5)`, background: '#000', boxSizing: 'border-box' }}>{children}</div>
)
const Barrido = ({ t, t0 }) => {
  const q = clamp((t - t0) / 0.3)
  if (q <= 0 || q >= 1) return null
  return <div style={{ position: 'absolute', left: lerp(-1300, 1300, q), top: -200, width: 520, height: 2400, background: C.or, transform: 'skewX(-14deg)', zIndex: 40 }} />
}
const Corte = ({ t, a, b, children }) => {
  if (t < a || t > b) return null
  const i = clamp((t - (a + 0.12)) / 0.001), o = 1 - clamp((t - (b - 0.1)) / 0.1)
  return <div style={{ position: 'absolute', inset: 0, background: C.ink, zIndex: 30, opacity: Math.min(i, o) }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px)', backgroundSize: '90px 90px', transform: `translateY(${(t * 20) % 90}px)` }} />
    {children}
  </div>
}
const Campana = ({ t, W, a }) => {
  const nombres = ['3 PREGUNTAS', '3 CASOS', 'COSTO DEL DESORDEN', 'WHATSAPP', 'MÉTODO ANTIGUO']
  return (
    <>
      <Tx f={AN} size={66} c="#fff" w={400} style={{ position: 'absolute', left: 0, width: 1080, top: 262, textAlign: 'center', opacity: op(t, a + 0.1) }}>CAMPAÑA #1 · <span style={{ color: C.or }}>5 ÁNGULOS</span></Tx>
      <Ventana>
        <Sequence from={Math.round(a * 30)} durationInFrames={108}><OffthreadVideo src={staticFile('reto/campa.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Sequence>
        <Sequence from={Math.round((a + 3.6) * 30)} durationInFrames={130}><OffthreadVideo src={staticFile('reto/campb.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Sequence>
      </Ventana>
      <div style={{ position: 'absolute', left: 71, top: 950, display: 'flex', gap: 22 }}>
        {nombres.map((n, i) => {
          const t0 = W.cin + 0.15 + i * 0.4
          return t >= t0 ? (
            <div key={n} style={{ width: 170, opacity: op(t, t0), transform: `scale(${0.6 + 0.4 * pp(t, t0)}) rotate(${[-3, 2, -2, 3, -1][i]}deg)` }}>
              <div style={{ width: 170, height: 302, borderRadius: 18, overflow: 'hidden', border: `5px solid ${C.or}`, boxShadow: '0 12px 24px rgba(0,0,0,.5)' }}><Img src={staticFile(`reto/a${i + 1}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
              <Tx f={MO} size={19} c="#fff" w={500} style={{ textAlign: 'center', marginTop: 8, lineHeight: 1.1 }}>0{i + 1} · {n}</Tx>
            </div>
          ) : <div key={n} style={{ width: 170 }} />
        })}
      </div>
    </>
  )
}
const Landing = ({ t, W, a, dur }) => {
  const rate = clamp(12.5 / Math.max(2, dur), 1, 4)
  const pasos = [['1', 'DA CLIC', W.pag], ['2', 'RESPONDE 5 PREGUNTAS', W.pre], ['3', 'AGENDA 30 MIN', W.lla]]
  return (
    <>
      <Tx f={AN} size={66} c="#fff" w={400} style={{ position: 'absolute', left: 0, width: 1080, top: 262, textAlign: 'center', opacity: op(t, a + 0.1) }}>LA <span style={{ color: C.or }}>LANDING</span> DONDE ATERRIZAN</Tx>
      <Ventana>
        <Sequence from={Math.round(a * 30)} durationInFrames={Math.round(dur * 30) + 6}><OffthreadVideo src={staticFile('reto/landing.mp4')} muted playbackRate={rate} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Sequence>
      </Ventana>
      <div style={{ position: 'absolute', left: 40, top: 960, display: 'flex', gap: 14 }}>
        {pasos.map(([n, tx, t0], i) => t >= t0 - 0.2 ? (
          <div key={n} style={{ width: 312, height: 210, borderRadius: 24, background: i === 2 && t >= W.lla ? C.or : '#17171f', border: `4px solid ${C.or}`, padding: 22, boxSizing: 'border-box', opacity: op(t, t0 - 0.2), transform: `scale(${0.7 + 0.3 * pp(t, t0 - 0.2, 0.4)})` }}>
            <Tx f={AN} size={84} c={i === 2 && t >= W.lla ? '#fff' : C.or} w={400}>{n}</Tx><Tx f={AN} size={38} c="#fff" w={400} style={{ marginTop: 4 }}>{tx}</Tx>
          </div>
        ) : <div key={n} style={{ width: 312 }} />)}
      </div>
      {t >= W.tre - 0.1 && <Pop t={t} t0={W.tre - 0.1} x={160} y={1205} w={760} h={100} rot={-2} style={{ zIndex: 5 }}><Chip bg={C.gr} size={52} bd style={{ textAlign: 'center' }}>DIAGNÓSTICO · 30 MIN</Chip></Pop>}
    </>
  )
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
  const fs = Math.min(84, Math.floor((1000 - z.p.length * 50) / (chars * 0.6)))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1350, display: 'flex', justifyContent: 'center', gap: 14, opacity: e, transform: `translateY(${(1 - e) * 18}px)`, zIndex: 90 }}>
      {z.p.map((p, i) => {
        const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
        return <div key={i} style={{ fontFamily: AN, fontSize: fs, lineHeight: 1, color: '#fff', background: act ? C.or : 'transparent', borderRadius: 14, padding: '6px 16px 8px', opacity: on ? 1 : 0.4, textShadow: act ? 'none' : '0 3px 12px rgba(0,0,0,.7)', transform: `scale(${act ? 1.06 : 1})` }}>{limpio(p.w)}</div>
      })}
    </div>
  )
}

export const Pauta12 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const ini = (i) => S[i] - 0.05
  const fin = (i) => (i < 9 ? S[i + 1] - 0.05 : En[9] + 0.5)
  const c1 = [ini(4), fin(4)], c2 = [ini(5), fin(5)]
  const choques = [W[0].die, W[1].niv, W[2].nic, W[3].dos, W[6].cli, W[7].die, W[8].nue]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  const dentro = (t >= c1[0] && t < c2[1])
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#999', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
          <Hud t={t} a={0.9} b={c1[0]} />
          <Hud t={t} a={c2[1] + 0.1} b={9999} />
          <Capa t={t} a={ini(0)} b={fin(0)}><B0 t={t} W={W[0]} /></Capa>
          <Capa t={t} a={ini(1)} b={fin(1)}><B1 t={t} W={W[1]} a={ini(1)} /></Capa>
          <Capa t={t} a={ini(2)} b={fin(2)}><B2 t={t} W={W[2]} a={ini(2)} /></Capa>
          <Capa t={t} a={ini(3)} b={fin(3)}><B3 t={t} W={W[3]} a={ini(3)} /></Capa>
          <Corte t={t} a={c1[0]} b={c1[1]}><Campana t={t} W={W[4]} a={c1[0]} /></Corte>
          <Corte t={t} a={c2[0]} b={c2[1]}><Landing t={t} W={W[5]} a={c2[0]} dur={c2[1] - c2[0]} /></Corte>
          <Capa t={t} a={ini(6)} b={fin(6)}><B6 t={t} W={W[6]} a={ini(6)} /></Capa>
          <Capa t={t} a={ini(7)} b={fin(7)}><B7 t={t} W={W[7]} a={ini(7)} /></Capa>
          <Capa t={t} a={ini(8)} b={fin(8)}><B8 t={t} W={W[8]} a={ini(8)} /></Capa>
          <Capa t={t} a={ini(9)} b={fin(9)}><B9 t={t} W={W[9]} a={ini(9)} /></Capa>
          <Barrido t={t} t0={c1[0] - 0.1} /><Barrido t={t} t0={c2[1] - 0.2} />
          <Subs t={t} fr={frases} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
