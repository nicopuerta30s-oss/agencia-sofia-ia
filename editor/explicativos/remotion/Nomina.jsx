// Diseños «nom1…nom5» (cliente que terceriza nómina y aportes · 9:16 = 1080×1920 · solo voz + animación). Cinco mundos distintos:
// nom1 CALENDARIO (azul noche + oro) · nom2 HOJA DE CÁLCULO (blanco + verde) · nom3 POV en el CELULAR (carbón + rojo) · nom4 POP (amarillo + negro, tragamonedas y balanza) · nom5 TEXTO EN MOVIMIENTO (negro + violeta).
// Cifras y nombres de los ejemplos: ilustrativos.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitosN } from '../tiempos-nomina.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, rnd } from './Tomas.jsx'

const BR = "'Bricolage Grotesque', 'Helvetica Neue', sans-serif"
const SE = "'Instrument Serif', Georgia, serif"
const MO = "'DM Mono', monospace"
const MA = "'Manrope', 'Helvetica Neue', sans-serif"
const AN = "'Anton', 'Impact', sans-serif"
const UN = "'Unbounded', 'Helvetica Neue', sans-serif"
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-nomina'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Bricolage Grotesque', `url(${staticFile('Bricolage.ttf')})`, { weight: '200 800' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif-Italic.ttf')})`, { style: 'italic' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
      new FontFace('Manrope', `url(${staticFile('Manrope.ttf')})`, { weight: '200 800' }),
      new FontFace('Anton', `url(${staticFile('Anton.ttf')})`),
      new FontFace('Unbounded', `url(${staticFile('Unbounded.ttf')})`, { weight: '200 900' }),
      new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = BR, size = 40, c = '#fff', w = 800, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const pp = (t, t0, d = 0.45) => outB(clamp((t - t0) / d))
const op = (t, t0, d = 0.14) => clamp((t - t0) / d)
const Pop = ({ t, t0, x, y, w, h, rot = 0, children, style }) => (t < t0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: op(t, t0), transform: `scale(${0.6 + 0.4 * pp(t, t0)}) rotate(${rot}deg)`, transformOrigin: 'center', ...style }}>{children}</div>)
const Caja = ({ bg = '#fff', bd = 'transparent', r = 30, style, children }) => <div style={{ background: bg, border: `3px solid ${bd}`, borderRadius: r, boxSizing: 'border-box', ...style }}>{children}</div>

const Esc = ({ t, a, b, children }) => {
  if (t < a - 0.05 || t > b + 0.05) return null
  const i = pr(t, a, 0.4), o = 1 - pr(t, b - 0.22, 0.22)
  return <div style={{ position: 'absolute', left: 0, top: 250, width: 1080, height: 920, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 70 - (1 - o) * 40}px)`, zIndex: 10 }}>{children}</div>
}

// subtítulos grandes por trozos de ≤3 palabras; la palabra activa lleva fondo de color
const Subs = ({ t, fr, base = '#fff', dim = 'rgba(255,255,255,.28)', pill = '#2447ff', pillTx = '#fff', font = BR, max = 92, y = 1196 }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0) - 1
      if (cur.length >= 3 || largo >= 15 || (/[,:.?!…]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], t0 = z.p[0].t0 - 0.04
  const limpio = (w) => w.replace(/[¿¡]/g, '').replace(/[,.?!…:]+$/, '').toUpperCase()
  const chars = z.p.reduce((n, p) => n + limpio(p.w).length, 0)
  const fs = Math.min(max, Math.floor((1000 - z.p.length * 52) / (chars * 0.66)))
  const e = out3(clamp((t - t0) / 0.14))
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center', zIndex: 90, opacity: e, transform: `translateY(${(1 - e) * 22}px)` }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        {z.p.map((p, i) => {
          const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
          return <div key={i} style={{ fontFamily: font, fontWeight: 800, fontSize: fs, lineHeight: 1, color: act ? pillTx : on ? base : dim, background: act ? pill : 'transparent', borderRadius: 22, padding: '8px 18px', transform: `scale(${act ? 1.05 : 1})` }}>{limpio(p.w)}</div>
        })}
      </div>
    </div>
  )
}

// armazón común: ini/fin por frase, sacudida en los golpes
const Marco = ({ frases, grupos, dis, fondo, escenas, golpes, subs, bg }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitosN(dis)(frases, grupos), h = E[0].h, W = h.w, S = h.s, En = h.e
  const n = S.length
  const ini = S.map((s) => s - 0.06), fin = (i) => (i < n - 1 ? S[i + 1] - 0.06 : En[n - 1] + 0.5)
  const sh = golpes(W, S).reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 10) : s), 0)
  return (
    <AbsoluteFill style={{ background: bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 4 * sh}px, ${Math.cos(t * 77) * 4 * sh}px)` }}>
        {fondo(t, h)}
        {escenas.map((Sc, i) => <Esc key={i} t={t} a={ini[i]} b={fin(i)}><Sc t={t} W={W[i]} a={ini[i]} h={h} /></Esc>)}
        {subs && subs(t, frases)}
      </div>
    </AbsoluteFill>
  )
}

/* ══════════ NOM1 · CALENDARIO (azul noche + oro) ══════════ */
const A = { bg: '#0b1530', card: '#15234d', gold: '#f5c542', red: '#ff5a5f', gr: '#3ddc97', w: '#fff', mut: '#8fa0d0' }
const Calendario = ({ t, dia = 20, t0 = 0, marca = -1, rojo = -1 }) => (
  <div style={{ position: 'absolute', left: 90, top: 20, width: 900, height: 800 }}>
    <div style={{ background: A.gold, borderRadius: '34px 34px 0 0', height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <Tx f={BR} size={74} c={A.bg}>DICIEMBRE</Tx>
    </div>
    <div style={{ background: A.card, borderRadius: '0 0 34px 34px', height: 670, padding: 26, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, border: `3px solid ${A.gold}`, borderTop: 'none' }}>
      {[...Array(31)].map((_, i) => {
        const d = i + 1, on = t >= t0 + 0.2 + i * 0.015
        const es = d === dia, post = rojo > 0 && d > dia && t >= rojo + (d - dia) * 0.04, fue = marca > 0 && es && t >= marca
        return (
          <div key={d} style={{ height: 106, borderRadius: 18, background: fue ? A.gold : post ? 'rgba(255,90,95,.35)' : 'rgba(255,255,255,.06)', border: es ? `5px solid ${A.gold}` : `2px solid rgba(255,255,255,.08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on ? 1 : 0, transform: `scale(${es && fue ? 1.18 : 1})`, boxShadow: es && fue ? `0 0 40px ${A.gold}` : 'none', zIndex: es ? 3 : 1 }}>
            <Tx f={MO} size={es && fue ? 56 : 40} c={fue ? A.bg : post ? A.red : '#cdd7ff'} w={500}>{d}</Tx>
          </div>
        )
      })}
    </div>
  </div>
)
const N1S0 = ({ t, W }) => (
  <>
    <Calendario t={t} dia={20} marca={W.pri + 0.35} />
    <Pop t={t} t0={Math.min(W.emp, 0.6)} x={90} y={835} w={300} h={84}><Caja bg={A.w} style={{ width: 300, height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}><Emo size={44}>🏢</Emo><Tx size={32} c={A.bg}>TU EMPRESA</Tx></Caja></Pop>
    {t >= W.pri && <Abs x={400 + 8 * 0} y={lerp(-120, 330, out3(clamp((t - W.pri) / 0.5)))} o={op(t, W.pri, 0.1)} s={1.2}><Caja bg={A.gold} style={{ padding: '10px 28px', display: 'flex', gap: 12, alignItems: 'center' }}><Emo size={50}>💰</Emo><Tx size={52} c={A.bg}>PRIMA</Tx></Caja></Abs>}
    {t >= W.dic + 0.3 && <Tx f={SE} size={90} c={A.gold} w={400} style={{ position: 'absolute', left: 420, width: 600, top: 825, textAlign: 'center', fontStyle: 'italic', opacity: op(t, W.dic + 0.3, 0.3) }}>¿estás listo?</Tx>}
  </>
)
const Prov = ({ t, a, W }) => {
  const f = [['💰', 'PRIMA', W.pri], ['🏖️', 'VACACIONES', W.vac], ['🏦', 'CESANTÍAS', W.ces]]
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={140} y={0} w={800} h={90}><Caja bg={A.gold} style={{ width: 800, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}><Emo size={46}>🏢</Emo><Tx size={46} c={A.bg}>NOSOTROS PROVISIONAMOS</Tx></Caja></Pop>
      {f.map(([e, n, t0], i) => {
        const q = pr(t, t0 - 0.05, 0.9, io3), ok = q >= 1
        return (
          <Pop key={n} t={t} t0={a + 0.2 + i * 0.14} x={50} y={115 + i * 232} w={980} h={206}>
            <Caja bg={A.card} bd={ok ? A.gr : 'rgba(255,255,255,.12)'} style={{ width: 980, height: 206, padding: '24px 34px', boxShadow: ok ? `0 0 34px ${A.gr}55` : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                <div style={{ width: 100, height: 100, borderRadius: 26, background: 'rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={60}>{e}</Emo></div>
                <Tx size={60} style={{ flex: 1 }}>{n}</Tx>
                <Tx size={ok ? 40 : 34} c={ok ? A.gr : A.mut} w={800}>{ok ? 'PROVISIONADO ✓' : `${Math.round(q * 100)}%`}</Tx>
              </div>
              <div style={{ marginTop: 22, height: 26, borderRadius: 13, background: 'rgba(255,255,255,.1)', overflow: 'hidden' }}><div style={{ width: `${q * 100}%`, height: 26, borderRadius: 13, background: ok ? A.gr : A.gold }} /></div>
            </Caja>
          </Pop>
        )
      })}
    </>
  )
}
const N1S1 = ({ t, W, a }) => <Prov t={t} a={a} W={W} />
const N1S2 = ({ t, W, a }) => (
  <>
    <Pop t={t} t0={a + 0.1} x={60} y={0} w={960} h={190}>
      <Caja bg={A.card} bd="rgba(255,255,255,.15)" style={{ width: 960, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}><Emo size={80}>📅</Emo><Tx size={66}>SE CAUSA</Tx><Tx size={70} c={A.gold}>→</Tx></Caja>
    </Pop>
    {t >= W.lis - 0.4 && <Pop t={t} t0={W.lis - 0.4} x={60} y={230} w={960} h={270}>
      <Caja bg={A.gr} style={{ width: 960, height: 270, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, boxShadow: `0 0 ${30 + 20 * Math.sin(t * 7)}px ${A.gr}` }}><Emo size={130}>💰</Emo><div><Tx size={84} c={A.bg}>DINERO</Tx><Tx size={84} c={A.bg}>LISTO ✓</Tx></div></Caja>
    </Pop>}
    {t >= W.bus - 0.1 && <Pop t={t} t0={W.bus - 0.1} x={60} y={550} w={470} h={170} rot={-2}><Caja bg={A.card} bd={A.red} style={{ width: 470, height: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}><Emo size={56}>🔍</Emo><Tx size={36} c="#fff" style={{ textAlign: 'center' }}>NO TIENES QUE <span style={{ color: A.red }}>BUSCARLO</span></Tx></Caja></Pop>}
    {t >= W.ley - 0.1 && <Pop t={t} t0={W.ley - 0.1} x={550} y={550} w={470} h={170} rot={2}><Caja bg={A.card} bd={A.gold} style={{ width: 470, height: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}><Emo size={56}>⚖️</Emo><Tx size={36} c="#fff" style={{ textAlign: 'center' }}>TIEMPOS DE LEY <span style={{ color: A.gr }}>✓</span></Tx></Caja></Pop>}
  </>
)
const N1S3 = ({ t, W, a }) => {
  const f = [['👥', 'ADMINISTRACIÓN DE PERSONAL', W.adm], ['🪪', 'AFILIACIÓN', W.afi], ['🏥', 'PAGO DE SEGURIDAD SOCIAL', W.seg]]
  return (
    <>
      <Pop t={t} t0={a + 0.1} x={240} y={0} w={600} h={110}><Caja bg={A.gold} style={{ width: 600, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}><Emo size={54}>⭐</Emo><Tx size={58} c={A.bg}>SOMOS EXPERTOS</Tx></Caja></Pop>
      {f.map(([e, n, t0], i) => (
        <Pop key={n} t={t} t0={Math.min(t0 - 0.1, a + 0.5 + i * 0.4)} x={50} y={150 + i * 230} w={980} h={200}>
          <Caja bg={A.card} bd={t >= t0 ? A.gold : 'rgba(255,255,255,.12)'} style={{ width: 980, height: 200, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', boxShadow: t >= t0 ? `0 0 34px ${A.gold}44` : 'none' }}>
            <div style={{ width: 120, height: 120, borderRadius: 30, background: 'rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={70}>{e}</Emo></div>
            <Tx size={n.length > 14 ? 50 : 62} style={{ flex: 1 }}>{n}</Tx>
            <Tx size={64} c={t >= t0 ? A.gr : 'transparent'}>✓</Tx>
          </Caja>
        </Pop>
      ))}
    </>
  )
}
const N1S4 = ({ t, W, a }) => (
  <>
    <Tx f={MO} size={36} c={A.mut} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 20, textAlign: 'center', opacity: op(t, a + 0.1, 0.2) }}>RESPONDE 3 PREGUNTAS</Tx>
    <div style={{ position: 'absolute', left: 0, top: 90, width: 1080, display: 'flex', gap: 34, justifyContent: 'center' }}>
      {[1, 2, 3].map((n) => <Pop key={n} t={t} t0={Math.min(W.tre - 0.1 + n * 0.12, a + 0.2 + n * 0.15)} x={0} y={0} w={200} h={200} style={{ position: 'relative' }}><div style={{ width: 200, height: 200, borderRadius: 100, background: A.card, border: `6px solid ${A.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx size={116} c={A.gold}>{n}</Tx></div></Pop>)}
    </div>
    {t >= W.esc - 0.05 && <Pop t={t} t0={W.esc - 0.05} x={110} y={380} w={860} h={130}><Caja bg={A.gr} style={{ width: 860, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Emo size={60}>💬</Emo><Tx size={64} c={A.bg}>ESCRÍBENOS</Tx></Caja></Pop>}
    {t >= W.sol - 0.05 && <Pop t={t} t0={W.sol - 0.05} x={70} y={560} w={940} h={160} rot={-3}><Caja bg={A.red} bd="#fff" style={{ width: 940, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}><Emo size={70}>🏢</Emo><Tx size={70}>SOLO PARA EMPRESAS</Tx></Caja></Pop>}
  </>
)
const fondoN1 = (t) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 20%, #1c2f6b 0%, ${A.bg} 62%)` }} />
    {[...Array(14)].map((_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i, 1) * 1080, top: ((rnd(i, 2) * 1920 + t * (30 + rnd(i, 3) * 40)) % 1960) - 20, width: 10, height: 10, borderRadius: 5, background: A.gold, opacity: 0.35 }} />)}
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 168, display: 'flex', justifyContent: 'center', zIndex: 20 }}><div style={{ background: A.gold, borderRadius: 40, padding: '10px 28px' }}><Tx f={MO} size={26} c={A.bg} w={500}>PRESTACIONES · DICIEMBRE</Tx></div></div>
  </>
)
export const Nom1 = ({ frases, grupos }) => <Marco frases={frases} grupos={grupos} dis="nom1" bg={A.bg} fondo={fondoN1} escenas={[N1S0, N1S1, N1S2, N1S3, N1S4]} golpes={(W) => [W[0].dic, W[1].vac, W[2].lis, W[3].exp, W[4].sol]} subs={(t, fr) => <Subs t={t} fr={fr} pill={A.gold} pillTx={A.bg} />} />

/* ══════════ NOM2 · HOJA DE CÁLCULO (blanco + verde) ══════════ */
const G = { bg: '#eef3f0', gr: '#188038', grS: '#d7f0df', ink: '#13201a', ln: '#cfd9d3', red: '#d93025', redS: '#fde4e1', w: '#fff' }
const Ventana = ({ children, titulo = 'nomina_diciembre.xlsx', y = 0, h = 880, hot = false }) => (
  <div style={{ position: 'absolute', left: 40, top: y, width: 1000, height: h, background: G.w, borderRadius: 30, border: `3px solid ${hot ? G.red : G.ln}`, boxShadow: '0 24px 50px rgba(20,60,40,.18)', overflow: 'hidden' }}>
    <div style={{ height: 78, background: hot ? G.red : G.gr, display: 'flex', alignItems: 'center', gap: 12, padding: '0 28px' }}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}
      <Tx f={MO} size={28} c="#fff" w={500} style={{ marginLeft: 16 }}>{titulo}</Tx>
    </div>
    {children}
  </div>
)
const Fila = ({ t, t0, n, e, v, y, rojo = false, total = false, cuenta = true }) => {
  if (t < t0) return null
  const q = cuenta ? pr(t, t0, 0.5, out3) : 1
  return (
    <div style={{ position: 'absolute', left: 0, top: y, width: 1000, height: 84, opacity: op(t, t0), background: total ? G.grS : rojo ? G.redS : G.w, borderBottom: `2px solid ${G.ln}`, display: 'flex', alignItems: 'center', transform: `translateX(${(1 - pp(t, t0, 0.35)) * -40}px)` }}>
      <div style={{ width: 90, textAlign: 'center' }}><Emo size={40}>{e}</Emo></div>
      <Tx f={MA} size={40} c={rojo ? G.red : G.ink} w={800} style={{ flex: 1 }}>{n}</Tx>
      <Tx f={MO} size={44} c={rojo ? G.red : total ? G.gr : G.ink} w={500} style={{ width: 220, textAlign: 'right', paddingRight: 36 }}>{rojo ? '+' : ''}{Math.round(v * q)} h</Tx>
    </div>
  )
}
const N2S0 = ({ t, W }) => {
  const girando = t < W.hor + 0.4
  const num = girando ? String(Math.floor(rnd(Math.floor(t * 20), 4) * 90 + 10)) : '¿?'
  return (
    <Ventana h={820}>
      <div style={{ padding: '40px 40px' }}>
        <Tx f={MO} size={30} c={G.gr} w={500}>A1 · HORAS PERDIDAS EN NÓMINA / MES</Tx>
        <div style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 40 }}>
          <div style={{ width: 330, height: 330, borderRadius: 165, border: `14px solid ${G.ink}`, position: 'relative', background: '#fff', flex: 'none' }}>
            <div style={{ position: 'absolute', left: 151, top: 40, width: 14, height: 125, background: G.ink, borderRadius: 7, transformOrigin: '7px 125px', transform: `rotate(${t * 360}deg)` }} />
            <div style={{ position: 'absolute', left: 151, top: 90, width: 14, height: 75, background: G.gr, borderRadius: 7, transformOrigin: '7px 75px', transform: `rotate(${t * 30}deg)` }} />
            <div style={{ position: 'absolute', left: 137, top: 137, width: 42, height: 42, borderRadius: 21, background: G.gr }} />
          </div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <Tx f={MA} size={girando ? 230 : 210} c={girando ? G.ink : G.red} w={800}>{num}</Tx>
            <Tx f={MA} size={52} c={G.ink}>HORAS / MES</Tx>
          </div>
        </div>
        <div style={{ marginTop: 40, height: 6, background: G.ln }} />
        <div style={{ marginTop: 26, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {['NÓMINA', 'PLANILLA', 'PRIMA', 'DOTACIÓN'].map((c, i) => <Pop key={c} t={t} t0={W.nom + i * 0.15} x={0} y={0} w={220} h={70} style={{ position: 'relative' }}><div style={{ background: G.grS, borderRadius: 14, padding: '12px 22px' }}><Tx f={MO} size={28} c={G.gr} w={500}>{c}</Tx></div></Pop>)}
        </div>
      </div>
    </Ventana>
  )
}
const N2S1 = ({ t, W }) => {
  const dic = t >= W.dic - 0.05
  const base = [['👥', 'CONTRATAR PERSONAL', 4, W.con], ['📝', 'LIQUIDAR NÓMINA', 3, W.liq], ['🎁', 'PRESTACIONES SOCIALES', 2, W.pre], ['🏥', 'SEGURIDAD SOCIAL', 3, W.seg]]
  const ext = [['🎁', 'PRIMA', 3, W.pri], ['👕', 'DOTACIÓN', 2, W.dot], ['📤', 'LIQUIDACIONES', 4, W.lqs]]
  const total = base.reduce((s, r) => s + (t >= r[3] ? r[2] * pr(t, r[3], 0.5, out3) : 0), 0) + ext.reduce((s, r) => s + (t >= r[3] ? r[2] * pr(t, r[3], 0.5, out3) : 0), 0)
  return (
    <Ventana h={900} hot={dic} titulo={dic ? 'nomina_DICIEMBRE.xlsx' : 'nomina_mensual.xlsx'}>
      <div style={{ position: 'absolute', top: 78, left: 0, width: 1000, height: 50, background: '#f1f5f3', borderBottom: `2px solid ${G.ln}`, display: 'flex', alignItems: 'center' }}>
        <Tx f={MO} size={24} c="#6b7b73" w={500} style={{ flex: 1, paddingLeft: 100 }}>TAREA</Tx><Tx f={MO} size={24} c="#6b7b73" w={500} style={{ width: 220, textAlign: 'right', paddingRight: 36 }}>HORAS</Tx>
      </div>
      {base.map(([e, n, v, t0], i) => <Fila key={n} t={t} t0={t0 - 0.05} n={n} e={e} v={v} y={128 + i * 84} />)}
      {ext.map(([e, n, v, t0], i) => <Fila key={n} t={t} t0={t0 - 0.05} n={n} e={e} v={v} y={128 + (4 + i) * 84} rojo />)}
      <Fila t={t} t0={W.con} n="TOTAL" e="Σ" v={total} y={128 + 7 * 84 + 20} total cuenta={false} />
      <Tx f={MO} size={22} c="#6b7b73" w={500} style={{ position: 'absolute', left: 30, bottom: 18 }}>*horas de ejemplo, ilustrativas</Tx>
    </Ventana>
  )
}
const N2SX = ({ t, W, a }) => {
  const it = [['👥', 'CONTRATACIÓN DE PERSONAL', W.con], ['📝', 'LIQUIDACIÓN DE NÓMINA', W.liq], ['🎁', 'PRESTACIONES SOCIALES', W.pre], ['🏥', 'SEGURIDAD SOCIAL', W.seg]]
  return (
    <Ventana h={880} titulo="procesos_administrativos.xlsx">
      <div style={{ position: 'absolute', top: 78, left: 0, width: 1000, height: 120, background: G.grS, borderBottom: `2px solid ${G.ln}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, transform: `scale(${0.9 + 0.1 * pp(t, a + 0.1, 0.4)})` }}>
        <Emo size={56}>⭐</Emo><Tx f={MA} size={46} c={G.gr}>EXPERTOS EN PROCESOS ADMINISTRATIVOS</Tx>
      </div>
      {it.map(([e, n, t0], i) => {
        const ok = t >= t0 - 0.05, y = 220 + i * 150
        return (
          <div key={n} style={{ position: 'absolute', left: 0, top: y, width: 1000, height: 134, background: ok ? G.grS : G.w, borderBottom: `2px solid ${G.ln}`, display: 'flex', alignItems: 'center', opacity: op(t, a + 0.25 + i * 0.12), transform: `translateX(${(1 - pp(t, a + 0.25 + i * 0.12, 0.35)) * -40}px)` }}>
            <div style={{ width: 120, textAlign: 'center' }}><Emo size={58}>{e}</Emo></div>
            <Tx f={MA} size={n.length > 22 ? 36 : 42} c={G.ink} style={{ flex: 1 }}>{n}</Tx>
            <div style={{ width: 90, height: 90, borderRadius: 45, marginRight: 36, background: ok ? G.gr : 'transparent', border: `5px solid ${ok ? G.gr : G.ln}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok ? 1 + 0.3 * Math.exp(-(t - t0 + 0.05) * 8) : 1})` }}><Tx f={MA} size={56} c="#fff">{ok ? '✓' : ''}</Tx></div>
          </div>
        )
      })}
    </Ventana>
  )
}
const N2S2 = ({ t, W, a }) => {
  const dev = t >= W.neg
  return (
    <>
      <Ventana h={560} hot={!dev} titulo="resultado.xlsx">
        <div style={{ padding: 40, textAlign: 'center' }}>
          <Tx f={MO} size={30} c={dev ? G.gr : G.red} w={500}>{dev ? 'HORAS PARA TU NEGOCIO' : 'HORAS DE PAPELEO'}</Tx>
          <Tx f={MA} size={250} c={dev ? G.gr : G.red} w={800} style={{ marginTop: 12 }}>{dev ? '+21' : '21'}<span style={{ fontSize: 90 }}> h</span></Tx>
          {dev && <Tx f={SE} size={70} c={G.ink} w={400} style={{ fontStyle: 'italic' }}>de vuelta para ti</Tx>}
        </div>
      </Ventana>
      {t >= W.esc - 0.05 && <Pop t={t} t0={W.esc - 0.05} x={140} y={620} w={800} h={110}><Caja bg={G.gr} style={{ width: 800, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Emo size={52}>💬</Emo><Tx f={MA} size={54}>ESCRÍBENOS</Tx></Caja></Pop>}
      {t >= W.sol - 0.05 && <Pop t={t} t0={W.sol - 0.05} x={90} y={760} w={900} h={130} rot={-2}><Caja bg={G.ink} style={{ width: 900, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Emo size={60}>🏢</Emo><Tx f={MA} size={60}>SOLO PARA EMPRESAS</Tx></Caja></Pop>}
    </>
  )
}
const fondoN2 = (t) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: G.bg }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${G.ln} 2px, transparent 2px), linear-gradient(90deg, ${G.ln} 2px, transparent 2px)`, backgroundSize: '120px 80px', opacity: 0.55, transform: `translateY(${(t * 10) % 80}px)` }} />
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 168, display: 'flex', justifyContent: 'center', zIndex: 20 }}><div style={{ background: G.gr, borderRadius: 40, padding: '10px 28px' }}><Tx f={MO} size={26} c="#fff" w={500}>TU TIEMPO EN LA NÓMINA</Tx></div></div>
  </>
)
export const Nom2 = ({ frases, grupos }) => <Marco frases={frases} grupos={grupos} dis="nom2" bg={G.bg} fondo={fondoN2} escenas={[N2S0, N2S1, N2SX, N2S2]} golpes={(W) => [W[0].hor, W[1].dic, W[2].exp, W[3].neg, W[3].sol]} subs={(t, fr) => <Subs t={t} fr={fr} base={G.ink} dim="rgba(19,32,26,.25)" pill={G.gr} font={MA} />} />

/* ══════════ NOM3 · POV EN EL CELULAR (carbón + rojo) ══════════ */
const R = { bg: '#0d0d10', red: '#ff3b30', redS: '#3a1210', w: '#fff', mut: '#8c8c96', gr: '#34c759', card: '#1c1c22' }
const Celu = ({ t, rot = -3, children, alerta = false }) => (
  <div style={{ position: 'absolute', left: 215, top: 10, width: 650, height: 900, borderRadius: 78, background: '#000', border: `10px solid ${alerta ? R.red : '#2a2a30'}`, boxShadow: alerta ? `0 0 70px ${R.red}88` : '0 30px 60px rgba(0,0,0,.6)', transform: `rotate(${rot}deg) translate(${Math.sin(t * 61) * (alerta ? 3 : 0.8)}px, ${Math.cos(t * 53) * (alerta ? 3 : 0.8)}px)`, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 190, top: 14, width: 200, height: 40, borderRadius: 20, background: '#000', zIndex: 5 }} />
    {children}
  </div>
)
const N3S0 = ({ t, W }) => {
  const caida = pr(t, W.req - 0.4, 0.5, outB)
  return (
    <>
      <Tx f={SE} size={190} c={R.w} w={400} style={{ position: 'absolute', left: 0, width: 1080, top: -30, textAlign: 'center', fontStyle: 'italic', zIndex: 8, opacity: 1 - clamp((t - W.req) / 0.4) * 0.8 }}>POV:</Tx>
      <Celu t={t} alerta={t >= W.req}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #232338, #0a0a12)' }}>
          <Tx f={IT} size={150} c={R.w} w={300} style={{ textAlign: 'center', marginTop: 150 }}>9:41</Tx>
          <Tx f={IT} size={34} c={R.mut} w={500} style={{ textAlign: 'center' }}>Notificación nueva</Tx>
          <div style={{ position: 'absolute', left: 26, right: 26, top: lerp(-200, 470, caida), opacity: caida > 0 ? 1 : 0 }}>
            <Caja bg="rgba(255,255,255,.14)" r={34} style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><div style={{ width: 54, height: 54, borderRadius: 14, background: R.red, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={34}>✉️</Emo></div><Tx f={IT} size={30} c={R.mut} w={600}>SEGURIDAD SOCIAL</Tx></div>
              <Tx f={IT} size={44} c={R.w} w={800} style={{ marginTop: 14 }}>REQUERIMIENTO</Tx>
              <Tx f={IT} size={32} c="#d0d0d8" w={500} style={{ marginTop: 6 }}>Aportes con inconsistencias.</Tx>
            </Caja>
          </div>
        </div>
      </Celu>
      {t >= W.req + 0.3 && <Abs x={760} y={150} o={op(t, W.req + 0.3)} s={pp(t, W.req + 0.3)}><div style={{ width: 120, height: 120, borderRadius: 60, background: R.red, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${R.red}` }}><Tx size={80}>1</Tx></div></Abs>}
    </>
  )
}
const N3S1 = ({ t, W, a }) => {
  const meses = ['AGO', 'SEP', 'OCT', 'NOV', 'DIC']
  const interes = Math.round(pr(t, W.int, 1.2, out3) * 100)
  return (
    <Celu t={t} alerta rot={2}>
      <div style={{ position: 'absolute', inset: 0, background: R.bg, padding: '90px 26px 0', boxSizing: 'border-box' }}>
        <Tx f={IT} size={38} c={R.mut} w={600}>REQUERIMIENTO · APORTES</Tx>
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          {meses.map((m, i) => <div key={m} style={{ flex: 1, height: 76, borderRadius: 14, background: i === 0 && t >= W.apo ? R.red : R.card, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${i === 0 && t >= W.apo ? 1.12 : 1})` }}><Tx f={MO} size={26} c={i === 0 && t >= W.apo ? '#fff' : R.mut} w={500}>{m}</Tx></div>)}
        </div>
        {t >= W.apo && <Pop t={t} t0={W.apo} x={0} y={0} w={520} h={90} style={{ position: 'relative', marginTop: 22 }}><Caja bg={R.redS} bd={R.red} r={20} style={{ padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 14 }}><Tx size={46} c={R.red}>✕</Tx><Tx f={IT} size={44} c="#fff" w={700}>Aporte con error</Tx></Caja></Pop>}
        {[['📈', '+ INTERESES', W.int, `${interes}%`], ['⚖️', '+ SANCIÓN', W.san, '!'], ['⏳', 'TIEMPO PERDIDO', W.tie, '∞ h']].map(([e, n, t0, v], i) => t >= t0 - 0.05 && (
          <Pop key={n} t={t} t0={t0 - 0.05} x={0} y={0} w={520} h={96} style={{ position: 'relative', marginTop: 16 }}>
            <Caja bg={R.card} r={20} style={{ padding: '0 22px', height: 96, display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={44}>{e}</Emo><Tx f={IT} size={40} c="#fff" w={800} style={{ flex: 1 }}>{n}</Tx><Tx f={MO} size={42} c={R.red} w={500}>{i === 0 ? v : v}</Tx></Caja>
          </Pop>
        ))}
      </div>
    </Celu>
  )
}
const N3S2 = ({ t, W }) => {
  const ok = t >= W.evi - 0.05
  return (
    <>
      <Celu t={t} alerta={!ok} rot={-2}>
        <div style={{ position: 'absolute', inset: 0, background: ok ? '#0c2216' : R.bg, padding: '120px 30px 0', boxSizing: 'border-box', textAlign: 'center' }}>
          {!ok && <><Emo size={150}>😰</Emo><Tx f={IT} size={50} c="#fff" w={800} style={{ marginTop: 20 }}>Pasa más de lo que crees…</Tx></>}
          {ok && <div style={{ transform: `scale(${pp(t, W.evi - 0.05)})` }}><div style={{ width: 230, height: 230, borderRadius: 115, background: R.gr, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${R.gr}` }}><Tx size={150} c="#04210f">✓</Tx></div><Tx f={IT} size={60} c="#fff" w={800} style={{ marginTop: 34 }}>SE EVITA</Tx>{t >= W.rev && <Tx f={IT} size={36} c="#9fe8b8" w={600} style={{ marginTop: 20 }}>Nómina revisada ✓</Tx>}</div>}
        </div>
      </Celu>
      {t >= W.esc - 0.05 && <Pop t={t} t0={W.esc - 0.05} x={20} y={700} w={420} h={100} rot={-5}><Caja bg={R.gr} style={{ width: 420, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}><Emo size={44}>💬</Emo><Tx f={IT} size={46} c="#04210f">ESCRÍBENOS</Tx></Caja></Pop>}
      {t >= W.sol - 0.05 && <Pop t={t} t0={W.sol - 0.05} x={560} y={780} w={500} h={110} rot={4}><Caja bg={R.red} style={{ width: 500, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}><Emo size={44}>🏢</Emo><Tx f={IT} size={44}>SOLO EMPRESAS</Tx></Caja></Pop>}
    </>
  )
}
const fondoN3 = (t) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: R.bg }} />
    <div style={{ position: 'absolute', left: 140, top: 380, width: 800, height: 800, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,59,48,${0.22 + 0.06 * Math.sin(t * 5)}), transparent 66%)` }} />
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.65))' }} />
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 168, display: 'flex', justifyContent: 'center', zIndex: 20 }}><div style={{ background: R.red, borderRadius: 40, padding: '10px 28px' }}><Tx f={MO} size={26} c="#fff" w={500}>● POV · DUEÑO DE EMPRESA</Tx></div></div>
  </>
)
export const Nom3 = ({ frases, grupos }) => <Marco frases={frases} grupos={grupos} dis="nom3" bg={R.bg} fondo={fondoN3} escenas={[N3S0, N3S1, N3S2]} golpes={(W) => [W[0].req, W[1].apo, W[1].int, W[1].san, W[1].tie, W[2].evi, W[2].sol]} subs={(t, fr) => <Subs t={t} fr={fr} pill={R.red} font={IT} />} />

/* ══════════ NOM4 · POP: TRAGAMONEDAS Y BALANZA (amarillo + negro) ══════════ */
const Y = { bg: '#ffd60a', ink: '#111', w: '#fff', red: '#ff3b2f', gr: '#00a86b', bl: '#2b44ff' }
const N4S0 = ({ t, W }) => {
  const fin = [W.cuan + 0.6, W.cos + 0.7, W.err + 0.5]
  return (
    <>
      <Tx f={AN} size={150} c={Y.ink} w={400} style={{ position: 'absolute', left: 0, width: 1080, top: 0, textAlign: 'center', transform: `rotate(${-3 + Math.sin(t * 6) * 0.8}deg)` }}>¿CUÁNTO?</Tx>
      <div style={{ position: 'absolute', left: 80, top: 200, width: 920, height: 480, background: Y.ink, borderRadius: 50, padding: 30, boxSizing: 'border-box', display: 'flex', gap: 22, boxShadow: '0 20px 0 rgba(0,0,0,.25)' }}>
        {[0, 1, 2].map((i) => {
          const parado = t >= fin[i]
          const sim = parado ? (i === 0 ? '$' : '?') : ['$', '€', '7', '%', '?', '0', '9'][Math.floor(t * 18 + i * 3) % 7]
          return <div key={i} style={{ flex: 1, background: Y.w, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
            <Tx f={AN} size={300} c={parado ? (i === 0 ? Y.red : Y.ink) : '#bbb'} w={400} style={{ transform: parado ? `scale(${1 + 0.15 * Math.exp(-(t - fin[i]) * 9)})` : `translateY(${Math.sin(t * 40 + i) * 14}px)` }}>{sim}</Tx>
          </div>
        })}
      </div>
      {t >= W.err && <Pop t={t} t0={W.err} x={150} y={720} w={780} h={130} rot={-5}><Caja bg={Y.red} bd={Y.ink} style={{ width: 780, height: 130, borderWidth: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}><Emo size={64}>🧾</Emo><Tx f={AN} size={76} c="#fff" w={400}>ERROR EN LA NÓMINA</Tx></Caja></Pop>}
    </>
  )
}
const N4S1 = ({ t, W }) => {
  const bien = t >= W.bien - 0.2
  const peso = (t >= W.mul ? 1 : 0) + (t >= W.int ? 1 : 0) + (t >= W.tie ? 1 : 0)
  const ang = lerp(0, -9, clamp(peso / 3)) * pr(t, W.mul, 0.4) + (bien ? 0 : 0)
  const blocks = [['MULTA', '💥', W.mul, Y.red], ['INTERESES', '📈', W.int, Y.bl], ['TIEMPO', '⏳', W.tie, Y.ink]]
  return (
    <>
      <div style={{ position: 'absolute', left: 536, top: 330, width: 8, height: 430, background: Y.ink }} />
      <div style={{ position: 'absolute', left: 440, top: 740, width: 200, height: 40, background: Y.ink, borderRadius: 12 }} />
      <div style={{ position: 'absolute', left: 40, top: 330, width: 1000, height: 14, background: Y.ink, borderRadius: 7, transformOrigin: '500px 7px', transform: `rotate(${ang}deg)` }}>
        <div style={{ position: 'absolute', left: 0, top: 7, width: 420, height: 440, transform: `rotate(${-ang}deg)`, transformOrigin: '210px 0' }}>
          <div style={{ position: 'absolute', left: 0, top: 330, width: 420, height: 34, background: Y.ink, borderRadius: 17 }} /><div style={{ position: 'absolute', left: 207, top: 0, width: 6, height: 330, background: Y.ink }} />
          {blocks.map(([n, e, t0, c], i) => { const q = pr(t, t0 - 0.05, 0.45, outB); return t >= t0 - 0.05 && <div key={n} style={{ position: 'absolute', left: 20, top: lerp(-120, 330 - (i + 1) * 100, q), width: 380, height: 92, background: c, borderRadius: 20, border: `5px solid ${Y.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}><Emo size={44}>{e}</Emo><Tx f={AN} size={52} c="#fff" w={400}>{n}</Tx></div> })}
        </div>
        <div style={{ position: 'absolute', left: 620, top: 7 + 0, width: 380, height: 440, transform: `rotate(${-ang}deg)`, transformOrigin: '190px 0' }}>
          <div style={{ position: 'absolute', left: 0, top: 330, width: 380, height: 34, background: Y.ink, borderRadius: 17 }} /><div style={{ position: 'absolute', left: 187, top: 0, width: 6, height: 330, background: Y.ink }} />
          {bien && <div style={{ position: 'absolute', left: 80, top: lerp(100, 255, pr(t, W.bien - 0.2, 0.4, outB)), width: 220, height: 74, background: Y.gr, borderRadius: 18, border: `5px solid ${Y.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={AN} size={36} c="#fff" w={400}>HACERLO BIEN ✓</Tx></div>}
        </div>
      </div>
      {t >= W.mas && <Pop t={t} t0={W.mas} x={20} y={820} w={1040} h={100}><Tx f={AN} size={84} c={Y.ink} w={400} style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>CASI SIEMPRE CUESTA MÁS</Tx></Pop>}
    </>
  )
}
const N4SB = ({ t, W, a }) => {
  const it = [['⏱️', 'AHORRAS TIEMPO', W.tie, Y.bl], ['✅', 'MENOS ERRORES', W.err, Y.gr], ['⚙️', 'PROCESOS OPTIMIZADOS', W.opt, Y.ink]]
  return (
    <>
      <Pop t={t} t0={a + 0.05} x={60} y={0} w={960} h={130}><Tx f={AN} size={74} c={Y.ink} w={400} style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>PROCESOS ADMINISTRATIVOS</Tx></Pop>
      {it.map(([e, n, t0, c], i) => {
        const on = t >= t0 - 0.05
        return (
          <Pop key={n} t={t} t0={a + 0.25 + i * 0.15} x={60} y={160 + i * 235} w={960} h={205} rot={[-2, 2, -1.5][i]}>
            <Caja bg={on ? c : Y.w} bd={Y.ink} r={36} style={{ width: 960, height: 205, borderWidth: 8, display: 'flex', alignItems: 'center', gap: 28, padding: '0 40px', boxShadow: '0 12px 0 rgba(0,0,0,.3)' }}>
              <Emo size={100}>{e}</Emo>
              <Tx f={AN} size={n.length > 16 ? 62 : 78} c={on ? '#fff' : Y.ink} w={400} style={{ flex: 1 }}>{n}</Tx>
              <Tx f={AN} size={100} c={on ? '#fff' : 'transparent'} w={400}>✓</Tx>
            </Caja>
          </Pop>
        )
      })}
    </>
  )
}
const N4SE = ({ t, W, a }) => {
  const it = [['🧾', 'NÓMINA', W.nom], ['🤝', 'CONTRATACIÓN', W.con], ['🏥', 'SEGURIDAD SOCIAL', W.seg]]
  return (
    <>
      <Pop t={t} t0={a + 0.05} x={60} y={0} w={960} h={250}>
        <Caja bg={Y.ink} r={40} style={{ width: 960, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}><Emo size={110}>🏭</Emo><div><Tx f={MO} size={32} c={Y.bg} w={500}>TU EMPRESA SE ENFOCA EN</Tx><Tx f={AN} size={110} c="#fff" w={400}>PRODUCIR</Tx></div></Caja>
      </Pop>
      {it.map(([e, n, t0], i) => {
        const on = t >= t0 - 0.05
        return (
          <Pop key={n} t={t} t0={Math.min(t0 - 0.2, a + 0.5 + i * 0.3)} x={60} y={285 + i * 195} w={960} h={170}>
            <Caja bg={Y.w} bd={Y.ink} r={32} style={{ width: 960, height: 170, borderWidth: 7, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', boxShadow: '0 10px 0 rgba(0,0,0,.3)', position: 'relative' }}>
              <Emo size={72}>{e}</Emo>
              <Tx f={AN} size={n.length > 12 ? 58 : 70} c={on ? 'rgba(0,0,0,.3)' : Y.ink} w={400} style={{ flex: 1, textDecoration: on ? 'line-through' : 'none' }}>{n}</Tx>
              {on && <div style={{ background: Y.gr, borderRadius: 18, padding: '10px 22px', transform: `scale(${pp(t, t0 - 0.05, 0.35)}) rotate(-4deg)` }}><Tx f={AN} size={46} c="#fff" w={400}>NOSOTROS ✓</Tx></div>}
            </Caja>
          </Pop>
        )
      })}
    </>
  )
}
const N4S2 = ({ t, W }) => (
  <>
    <Pop t={t} t0={W.dia - 0.1} x={80} y={30} w={920} h={380} rot={-3}>
      <Caja bg={Y.ink} r={40} style={{ width: 920, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, border: `6px dashed ${Y.bg}` }}>
        <Tx f={MO} size={34} c={Y.bg} w={500}>★ TU EMPRESA ★</Tx>
        <Tx f={AN} size={130} c="#fff" w={400}>DIAGNÓSTICO</Tx>
        {t >= W.gra - 0.05 && <Tx f={AN} size={130} c={Y.bg} w={400} style={{ transform: `scale(${pp(t, W.gra - 0.05, 0.4)})` }}>GRATIS</Tx>}
      </Caja>
    </Pop>
    {t >= W.tre - 0.3 && (
      <div style={{ position: 'absolute', left: 0, top: 460, width: 1080, textAlign: 'center' }}>
        <Tx f={AN} size={76} c={Y.ink} w={400} style={{ opacity: op(t, W.tre - 0.3, 0.2) }}>RESPONDE 3 PREGUNTAS</Tx>
        <div style={{ display: 'flex', gap: 34, justifyContent: 'center', marginTop: 28 }}>
          {[1, 2, 3].map((n) => <Pop key={n} t={t} t0={W.tre - 0.1 + n * 0.13} x={0} y={0} w={200} h={200} style={{ position: 'relative' }}><div style={{ width: 200, height: 200, borderRadius: 40, background: Y.w, border: `7px solid ${Y.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 0 rgba(0,0,0,.3)' }}><Tx f={AN} size={140} c={Y.ink} w={400}>{n}</Tx></div></Pop>)}
        </div>
      </div>
    )}
    {t >= W.tre + 0.9 && <Pop t={t} t0={W.tre + 0.9} x={100} y={820} w={880} h={90}><Caja bg={Y.w} bd={Y.ink} style={{ width: 880, height: 100, borderWidth: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}><Emo size={50}>🏢</Emo><Tx f={AN} size={58} c={Y.ink} w={400}>SOLO PARA EMPRESAS</Tx></Caja></Pop>}
  </>
)
const fondoN4 = (t) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: Y.bg }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(45deg, rgba(0,0,0,.05) 0 40px, transparent 40px 80px)`, transform: `translateX(${(t * 20) % 113}px)` }} />
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 168, display: 'flex', justifyContent: 'center', zIndex: 20 }}><div style={{ background: Y.ink, borderRadius: 40, padding: '10px 28px' }}><Tx f={MO} size={26} c={Y.bg} w={500}>LA PREGUNTA INCÓMODA</Tx></div></div>
  </>
)
export const Nom4 = ({ frases, grupos }) => <Marco frases={frases} grupos={grupos} dis="nom4" bg={Y.bg} fondo={fondoN4} escenas={[N4S0, N4S1, N4SB, N4SE, N4S2]} golpes={(W) => [W[0].err, W[1].mul, W[1].int, W[1].tie, W[1].bien, W[2].opt, W[3].pro, W[4].gra]} subs={(t, fr) => <Subs t={t} fr={fr} base={Y.ink} dim="rgba(0,0,0,.25)" pill={Y.ink} pillTx={Y.bg} font={AN} max={100} />} />

/* ══════════ NOM5 · TEXTO EN MOVIMIENTO (negro + violeta) ══════════ */
const V = { bg: '#07050d', vi: '#8b5cf6', viS: '#c4b5fd', red: '#ff3b5c', gr: '#2ee6a6', w: '#fff' }
const Gigante = ({ t, t0, txt, c = V.w, size = 200, dy = 0, extra }) => {
  const q = pp(t, t0, 0.4)
  return <Tx f={UN} size={size} c={c} w={900} style={{ position: 'absolute', left: 0, width: 1080, top: 300 + dy, textAlign: 'center', transform: `scale(${0.5 + 0.5 * q})`, opacity: op(t, t0, 0.1), letterSpacing: -4, ...extra }}>{txt}</Tx>
}
const N5S0 = ({ t, W, a }) => {
  const celdas = [...Array(30)].map((_, i) => i)
  return (
    <>
      <div style={{ position: 'absolute', left: 90, top: 60, width: 900, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
        {celdas.map((i) => <div key={i} style={{ height: 80, borderRadius: 12, background: i === 13 && t > a + 1.4 ? V.red : 'rgba(255,255,255,.07)', opacity: op(t, a + 0.1 + i * 0.02), border: i === 13 && t > a + 1.4 ? `3px solid #fff` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={MO} size={26} c="rgba(255,255,255,.5)" w={500}>{i === 13 && t > a + 1.4 ? '✕' : (rnd(i, 5) * 9000 + 1000 | 0)}</Tx></div>)}
      </div>
      <Tx f={UN} size={104} c={V.w} w={900} style={{ position: 'absolute', left: 40, width: 1000, top: 585, textAlign: 'center', letterSpacing: -3, opacity: op(t, a + 0.15, 0.2) }}>UNA PLANILLA</Tx>
      {t >= W.pla && <Tx f={UN} size={104} c={V.red} w={900} style={{ position: 'absolute', left: 40, width: 1000, top: 715, textAlign: 'center', letterSpacing: -3, transform: `scale(${0.7 + 0.3 * pp(t, W.pla, 0.4)})` }}>MAL PAGADA.</Tx>}
    </>
  )
}
const N5S1 = ({ t, W, a }) => (
  <>
    <Gigante t={t} t0={a + 0.05} txt="MULTA." c={V.red} size={230} extra={{ transform: `scale(${0.5 + 0.5 * pp(t, a + 0.05, 0.4)}) translate(${Math.sin(t * 70) * 6 * Math.exp(-(t - a) * 3)}px, 0)` }} />
    <Tx f={MO} size={130} c={V.w} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 640, textAlign: 'center', opacity: op(t, a + 0.35, 0.2) }}>− $ {t < a + 1.0 ? String(Math.floor(rnd(Math.floor(t * 24), 7) * 900 + 100)) : '???'}</Tx>
  </>
)
const N5S2 = ({ t, W, a }) => (
  <>
    <Gigante t={t} t0={a + 0.05} txt="INTERESES." c={V.viS} size={140} />
    {[...Array(9)].map((_, i) => { const q = (t - a - 0.2 - i * 0.12); return q > 0 && <Tx key={i} f={UN} size={70 + rnd(i, 9) * 60} c={V.vi} w={900} style={{ position: 'absolute', left: 80 + rnd(i, 8) * 860, top: 620 - Math.min(q, 1.6) * 260 + (i % 3) * 60, opacity: 0.2 + 0.8 * clamp(1 - q / 1.8) }}>%</Tx> })}
    <Tx f={MO} size={120} c={V.w} w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 620, textAlign: 'center' }}>+{(pr(t, a + 0.3, 1.4, out3) * 100).toFixed(0)}%</Tx>
  </>
)
const N5S3 = ({ t, W, a }) => {
  const fall = pr(t, W.tie + 0.2, 1.2, io3)
  return (
    <>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 260, display: 'flex', justifyContent: 'center', gap: 6 }}>{'TIEMPO'.split('').map((ch, i) => <Tx key={i} f={UN} size={150} c={V.w} w={900} style={{ transform: `translateY(${fall * (20 + i * 22)}px) rotate(${fall * (i % 2 ? 14 : -12)}deg)`, opacity: 1 - fall * 0.35 }}>{ch}</Tx>)}</div>
      <Tx f={UN} size={130} c={V.red} w={900} style={{ position: 'absolute', left: 0, width: 1080, top: 470 + fall * 30, textAlign: 'center', letterSpacing: -3, opacity: op(t, W.tie + 0.1, 0.2), transform: `scaleY(${1 - fall * 0.25})` }}>PERDIDO.</Tx>
      <Emo size={240} style={{ position: 'absolute', left: 420, top: 650, transform: `rotate(${fall * 180}deg)` }}>⏳</Emo>
    </>
  )
}
const N5S4 = ({ t, W, a }) => (
  <>
    <Gigante t={t} t0={a + 0.05} txt="EVÍTALO." c={V.gr} size={190} />
    <div style={{ position: 'absolute', left: 340, top: 560, width: 400, height: 400, borderRadius: 200, background: V.gr, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pp(t, W.evi + 0.1, 0.5)})`, boxShadow: `0 0 80px ${V.gr}`, opacity: t > W.evi ? 1 : 0 }}><Tx f={UN} size={260} c={V.bg} w={900}>✓</Tx></div>
  </>
)
const N5S5 = ({ t, W, a }) => (
  <>
    <Tx f={UN} size={118} c={V.w} w={900} style={{ position: 'absolute', left: 0, width: 1080, top: 120, textAlign: 'center', letterSpacing: -3, opacity: op(t, W.esc, 0.15), transform: `scale(${0.6 + 0.4 * pp(t, W.esc, 0.4)})` }}>ESCRÍBENOS.</Tx>
    {t >= W.sol - 0.05 && <Pop t={t} t0={W.sol - 0.05} x={60} y={330} w={960} h={330}><Caja bg={V.vi} r={40} style={{ width: 960, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><Tx f={MO} size={34} c="#e9ddff" w={500}>DIAGNÓSTICO</Tx><Tx f={UN} size={200} c="#fff" w={900} style={{ letterSpacing: -6 }}>$0</Tx></Caja></Pop>}
    {t >= W.emp - 0.1 && <Pop t={t} t0={W.emp - 0.1} x={60} y={720} w={960} h={130}><Caja bg="transparent" bd={V.viS} style={{ width: 960, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Emo size={56}>🏢</Emo><Tx f={UN} size={50} c="#fff" w={800}>SOLO PARA EMPRESAS</Tx></Caja></Pop>}
  </>
)
const fondoN5 = (t) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: V.bg }} />
    <div style={{ position: 'absolute', left: -100 + Math.sin(t * 0.6) * 80, top: 500, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,.35), transparent 65%)' }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 2px, transparent 2.5px)', backgroundSize: '60px 60px' }} />
  </>
)
export const Nom5 = ({ frases, grupos }) => <Marco frases={frases} grupos={grupos} dis="nom5" bg={V.bg} fondo={fondoN5} escenas={[N5S0, N5S1, N5S2, N5S3, N5S4, N5S5]} golpes={(W) => [W[1].mul, W[2].int, W[3].tie, W[4].evi, W[5].sol]} subs={null} />
