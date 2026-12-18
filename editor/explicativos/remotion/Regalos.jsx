// Diseño «regalos» (Elmejorperfume · Navidad + Black Friday): fondo rojo con nieve y etiquetas de regalo que cuelgan de un hilo y se balancean.
// Cada idea es una etiqueta (con hueco y cuerda) que entra con un golpe y se mece; fotos de producto como polaroids, sellos, camión de envíos,
// bio de Instagram con dedo, comentario «regalo» que se escribe y las recomendaciones. Tipos: navidad, perfumes, envios, pedido, regalo.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-regalos.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const DIDOT = "Didot, 'Bodoni 72', Georgia, serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { rojo: '#c8102e', rojoO: '#6e0617', neg: '#120709', cre: '#fff3df', cre2: '#f2dcb8', oro: '#f2c14e', ver: '#1f8a4c', tin: '#2a0a10' }
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 8) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const IMG = { mama: 'regalos/sirena.jpg', papa: 'regalos/legend.jpg', pareja: 'regalos/gio.jpg', amigos: 'regalos/diesel.jpg' }

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = C.cre, size = 40, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)

// Etiqueta de regalo: cuelga de un hilo desde (x, 0) hacia arriba y se balancea; se desliza desde arriba al aparecer
const Etiq = ({ t, t0, x, y, w, h, color = C.cre, tinta = C.tin, children, amp = 7, fase = 0, hilo = 120, style }) => {
  const q = pr(t, t0, 0.55, outB)
  if (t < t0 - 0.02) return null
  const dec = Math.exp(-(t - t0) * 0.25), ang = Math.sin((t - t0) * 3.2 + fase) * amp * (0.45 + 0.55 * dec) + (1 - q) * 14
  return (
    <div style={{ position: 'absolute', left: x, top: y - (1 - q) * 520, width: w, height: h, opacity: clamp(q * 4), transformOrigin: `${w / 2}px -${hilo}px`, transform: `rotate(${ang}deg)`, ...style }}>
      <div style={{ position: 'absolute', left: w / 2 - 3, top: -hilo, width: 6, height: hilo + 22, background: C.oro, borderRadius: 3 }} />
      <div style={{ position: 'absolute', inset: 0, background: color, color: tinta, borderRadius: 26, clipPath: 'polygon(14% 0, 86% 0, 100% 12%, 100% 100%, 0 100%, 0 12%)', boxShadow: '0 20px 40px rgba(0,0,0,.45)', padding: '46px 20px 20px' }}>{children}</div>
      <div style={{ position: 'absolute', left: w / 2 - 14, top: 16, width: 28, height: 28, borderRadius: '50%', background: C.rojoO, boxShadow: 'inset 0 3px 6px rgba(0,0,0,.6)' }} />
    </div>
  )
}
const Pill = ({ children, bg = C.rojo, c = C.cre, size = 36, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '8px 30px', borderRadius: 50, whiteSpace: 'nowrap', border: `4px solid ${C.cre}`, ...style }}>{children}</div>
const Polaroid = ({ src, w = 240, r = 0, children, style }) => (
  <div style={{ width: w, background: '#fff', padding: `${w * 0.06}px ${w * 0.06}px ${w * 0.2}px`, borderRadius: 8, boxShadow: '0 18px 36px rgba(0,0,0,.5)', transform: `rotate(${r}deg)`, ...style }}>
    <div style={{ width: '100%', aspectRatio: '1 / 1', background: `url(${staticFile(src)}) center/cover` }} />{children}
  </div>
)
const Sello = ({ t, t0, x, y, r = -8, size = 86, c = C.rojo, children }) => {
  const q = pr(t, t0, 0.3, outB)
  if (t < t0) return null
  return <Abs x={x} y={y} o={clamp(q * 3)} s={2.6 - 1.6 * q} r={r}><span style={{ display: 'inline-block', border: `9px solid ${c}`, borderRadius: 16, padding: '2px 28px', background: 'rgba(255,243,223,.95)' }}><T size={size} c={c} style={{ letterSpacing: 4 }}>{children}</T></span></Abs>
}

/* ───────────── fondo y nieve ───────────── */
const Fondo = ({ t }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${C.rojo}, ${C.rojoO} 60%, ${C.neg} 100%)` }}>
    {Array.from({ length: 4 }, (_, i) => <div key={i} style={{ position: 'absolute', left: -300 + i * 380 + Math.sin(t * 0.3 + i) * 30, top: -200, width: 150, height: 2600, background: 'rgba(255,255,255,.05)', transform: 'rotate(18deg)' }} />)}
    {Array.from({ length: 56 }, (_, i) => {
      const v = 60 + rnd(i, 2) * 120, y = ((rnd(i, 1) * 2200 + t * v) % 2200) - 140, x = rnd(i, 3) * 1080 + Math.sin(t * (0.8 + rnd(i, 4)) + i) * 26, s = 6 + rnd(i, 5) * 14
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: '#fff', opacity: 0.35 + rnd(i, 6) * 0.55, filter: s > 14 ? 'blur(2px)' : 'none' }} />
    })}
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.55))' }} />
  </AbsoluteFill>
)

/* ───────────── escenas ───────────── */
const Navidad = ({ t, h }) => {
  const titulo = pr(t, 0.15, 0.5, outB) * (1 - pr(t, h.bla - 0.2, 0.3, io3))
  const arbol = pr(t, h.nav - 0.05, 0.6, outB)
  const sacude = t > h.bla + 0.25 && t < h.bla + 0.65 ? 1 - (t - h.bla - 0.25) / 0.4 : 0
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 14 * sacude}px, ${Math.cos(t * 77) * 10 * sacude}px)` }}>
      <Abs x={0} y={200} o={titulo} s={0.8 + 0.2 * titulo} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DIDOT} size={92} style={{ letterSpacing: 4 }}>¿AÚN SIN</T><T f={DIDOT} size={150} c={C.oro} style={{ letterSpacing: 4 }}>REGALOS?</T>
      </Abs>
      {t >= h.nav - 0.05 && <Abs x={230} y={560} o={clamp(arbol * 3)} s={0.4 + 0.6 * arbol} style={{ transform: `rotate(${Math.sin(t * 2) * 2}deg)` }}><Emo size={620}>🎄</Emo></Abs>}
      {[0, 1, 2, 3].map((i) => {
        const t0 = h.reg + i * 0.14, q = pr(t, t0, 0.4, outB)
        return t >= t0 ? <Abs key={i} x={40 + i * 255} y={1230 + (i % 2) * 80} o={clamp(q * 3)} s={0.3 + 0.7 * q} r={(i % 2 ? 1 : -1) * 8 * q}><Emo size={230}>🎁</Emo></Abs> : null
      })}
      <Etiq t={t} t0={h.bla - 0.1} x={110} y={470} w={860} h={420} color="#0d0d10" tinta={C.cre} amp={5} hilo={420}>
        <div style={{ textAlign: 'center', marginTop: 10 }}><T size={140} c="#fff" style={{ letterSpacing: 8 }}>BLACK</T><T size={140} c={C.rojo} style={{ letterSpacing: 8, textShadow: '0 0 30px rgba(200,16,46,.6)' }}>FRIDAY</T></div>
      </Etiq>
      <Sello t={t} t0={h.opo} x={250} y={1010} r={-7} size={84} c={C.oro}>OPORTUNIDAD</Sello>
    </div>
  )
}

const DEST = [['mama', 'MAMÁ', '👩', 'mam'], ['papa', 'PAPÁ', '👨', 'pap'], ['pareja', 'PAREJA', '❤️', 'par'], ['amigos', 'AMIGOS', '🧑‍🤝‍🧑', 'ami']]
const Perfumes = ({ t, h }) => {
  const sello = pr(t, h.ori, 0.4, outB), buen = pr(t, h.bue, 0.45, outB)
  return (
    <>
      <Etiq t={t} t0={h.emp - 0.15} x={160} y={150} w={760} h={190} color="#fff" amp={4} hilo={150}>
        <img src={staticFile('regalos/logo.png')} style={{ width: 700, height: 'auto', marginTop: -30, marginLeft: -2 }} />
      </Etiq>
      {DEST.map(([k, nom, em, hk], i) => {
        const t0 = h[hk], x = 70 + (i % 2) * 490, y = 400 + Math.floor(i / 2) * 480
        const q = pr(t, t0 - 0.1, 0.5, outB)
        return t >= t0 - 0.1 ? (
          <Abs key={k} x={x} y={y} o={clamp(q * 3)} s={0.5 + 0.5 * q} r={(i % 2 ? 1 : -1) * 3 * q}>
            <Polaroid src={IMG[k]} w={440}><div style={{ position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center' }}><T size={44} c={C.tin} style={{ letterSpacing: 4 }}>{em} PARA {nom}</T></div></Polaroid>
          </Abs>
        ) : null
      })}
      {t >= h.ori && <Abs x={800} y={340} o={clamp(sello * 3)} s={0.3 + 0.7 * sello} r={-14 + sello * 6}>
        <div style={{ width: 250, height: 250, borderRadius: '50%', background: C.rojo, border: `8px solid ${C.cre}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 36px rgba(0,0,0,.5)', outline: `4px dashed ${C.cre}`, outlineOffset: -24 }}>
          <T size={74}>100%</T><T size={36} style={{ letterSpacing: 3 }}>ORIGINALES</T>
        </div>
      </Abs>}
      {t >= h.bue - 0.05 && <Abs x={0} y={1400} o={clamp(buen * 3)} s={0.5 + 0.5 * buen + 0.03 * Math.sin(t * 7)} r={-4} style={{ width: 1080, textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: C.oro, borderRadius: 30, padding: '16px 56px', border: `7px solid ${C.cre}`, boxShadow: '0 20px 44px rgba(0,0,0,.5)' }}>
          <T size={88} c={C.rojoO} style={{ letterSpacing: 3 }}>% BUEN DESCUENTO</T>
        </div>
      </Abs>}
    </>
  )
}

const Envios = ({ t, h }) => {
  const filas = [['MAMÁ', '👩'], ['PAPÁ', '👨'], ['PAREJA', '❤️'], ['AMIGOS', '🧑‍🤝‍🧑']]
  const cam = clamp((t - (h.env - 0.2)) / 1.75), x = -320 + io3(cam) * 1500
  return (
    <>
      <Etiq t={t} t0={h.reg - 0.5} x={190} y={250} w={700} h={620} amp={4} hilo={250}>
        <T size={50} c={C.rojo} style={{ letterSpacing: 4, textAlign: 'center' }}>TUS REGALOS</T>
        {filas.map(([n, e], i) => {
          const ts = h.reg + 0.1 + i * 0.28, ok = t >= ts + 0.2
          return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 92, borderBottom: `3px dashed ${C.cre2}`, marginTop: 6 }}>
            <Emo size={52}>{e}</Emo><T size={44} c={C.tin} style={{ flex: 1 }}>{n}</T>
            <div style={{ width: 66, height: 66, borderRadius: '50%', background: ok ? C.ver : 'rgba(0,0,0,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok && t < ts + 0.5 ? 1.25 : 1})` }}><T size={44} c="#fff">{ok ? '✓' : ''}</T></div>
          </div>
        })}
      </Etiq>
      <Sello t={t} t0={h.vez} x={520} y={820} r={-8} size={64} c={C.ver}>DE UNA VEZ</Sello>
      {t >= h.env - 0.3 && <>
        <div style={{ position: 'absolute', left: 0, top: 1330, width: 1080, height: 14, background: 'repeating-linear-gradient(90deg, rgba(255,243,223,.7) 0 50px, transparent 50px 90px)', transform: `translateX(${-(t * 400) % 90}px)` }} />
        {Array.from({ length: 5 }, (_, i) => <div key={i} style={{ position: 'absolute', left: x - 120 - i * 80, top: 1215 + i * 20, width: 100 - i * 12, height: 8, borderRadius: 4, background: C.cre, opacity: 0.55 - i * 0.1 }} />)}
        <Abs x={x - 100} y={1180} r={Math.sin(t * 40) * 1.2}><Emo size={230} style={{ transform: 'scaleX(-1)' }}>🚚</Emo></Abs>
      </>}
      <Etiq t={t} t0={h.todo - 0.1} x={640} y={1350} w={360} h={170} amp={6} hilo={90} color={C.oro}>
        <T size={44} c={C.rojoO} style={{ textAlign: 'center', marginTop: -16 }}>🇨🇴 TODO EL PAÍS</T>
      </Etiq>
    </>
  )
}

const Pedido = ({ t, h }) => {
  const qIG = pr(t, 17.8, 0.5, outB), bag = pr(t, h.ped, 0.5, outB)
  const dedo = clamp((t - (h.lin - 0.5)) / 0.15) * (1 - clamp((t - h.lin - 0.55) / 0.25)), e = out3(clamp((t - (h.lin - 0.5)) / 0.5))
  const onda = clamp((t - h.lin) / 0.6)
  return (
    <>
      <Abs x={70} y={130} o={clamp(qIG * 3)} s={0.85 + 0.15 * qIG}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '28px 34px', boxShadow: '0 24px 54px rgba(0,0,0,.5)', color: '#111', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <div style={{ width: 130, height: 130, borderRadius: '50%', background: 'linear-gradient(135deg, #f58529, #dd2a7b, #8134af)', padding: 6 }}><div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}><img src={staticFile('regalos/logo.png')} style={{ width: 170, marginLeft: -4 }} /></div></div>
            <div><T size={42} c="#111">elmejorperfume</T><T size={28} c="#555" w={500} style={{ marginTop: 6 }}>Perfumes originales · Envíos a todo el país</T></div>
          </div>
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px', borderRadius: 20, background: t >= h.lin - 0.3 ? '#e7f0ff' : '#f2f2f2', position: 'relative', border: t >= h.lin - 0.3 ? `3px solid #1877f2` : '3px solid transparent' }}>
            <Emo size={40}>🔗</Emo><T size={36} c="#0a58d6">elmejorperfume.com</T>
          </div>
          {t > h.lin && t < h.lin + 0.6 && <div style={{ position: 'absolute', left: 280 - 30 - 150 * out3(onda), top: 300 - 30 - 150 * out3(onda), width: 60 + 300 * out3(onda), height: 60 + 300 * out3(onda), borderRadius: '50%', border: `7px solid ${C.rojo}`, opacity: 1 - onda }} />}
          {dedo > 0.01 && <div style={{ position: 'absolute', left: 250 + 80 * (1 - e), top: 270 + 150 * (1 - e), opacity: dedo, filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.5))' }}><Emo size={120}>👆</Emo></div>}
        </div>
      </Abs>
      {DEST.map(([k, nom, em], i) => {
        const t0 = h.uno + i * 0.26 - 0.1, q = pr(t, 19.9 + i * 0.12, 0.45, outB), sel = t >= h.uno + i * 0.26
        const x = 70 + (i % 2) * 480, y = 640 + Math.floor(i / 2) * 400
        return t >= 19.9 + i * 0.12 ? (
          <Abs key={k} x={x} y={y} o={clamp(q * 3)} s={0.5 + 0.5 * q}>
            <div style={{ width: 460, height: 370, borderRadius: 26, overflow: 'hidden', border: `${sel ? 9 : 4}px solid ${sel ? C.oro : C.cre}`, background: `url(${staticFile(IMG[k])}) center/cover`, boxShadow: sel ? `0 0 40px ${C.oro}` : '0 14px 30px rgba(0,0,0,.5)', position: 'relative', transform: `scale(${sel && t < t0 + 0.55 ? 1.04 : 1})` }}>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(18,7,9,.78)', padding: '8px 0', textAlign: 'center' }}><T size={34}>{em} {nom}</T></div>
              {sel && <Abs x={380} y={16} s={0.4 + 0.6 * outB(clamp((t - h.uno - i * 0.26) / 0.3))}><div style={{ width: 62, height: 62, borderRadius: '50%', background: C.ver, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `4px solid ${C.cre}` }}><T size={38}>✓</T></div></Abs>}
            </div>
          </Abs>
        ) : null
      })}
      {t >= h.ped && <Abs x={0} y={1470} o={clamp(bag * 3)} s={0.4 + 0.6 * bag} style={{ width: 1080, textAlign: 'center' }}><Pill size={50} bg={C.cre} c={C.rojo} style={{ border: `5px solid ${C.rojo}` }}><Emo size={54} style={{ transform: `rotate(${Math.sin(t * 8) * 8}deg)` }}>🛍️</Emo> TU PEDIDO</Pill></Abs>}
      <Sello t={t} t0={h.hoy} x={640} y={1440} r={-9} size={70} c={C.oro}>HOY</Sello>
    </>
  )
}

const Regalo = ({ t, h }) => {
  const q = pr(t, h.com - 0.2, 0.5, outB), env = t >= h.reg + 0.15, txt = tipea('regalo', t, h.com + 0.15, 9)
  const per = pr(t, h.per, 0.5, outB)
  return (
    <>
      <Abs x={70} y={150} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '30px 36px', boxShadow: '0 24px 54px rgba(0,0,0,.5)', color: '#111' }}>
          <T size={30} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '14px 28px', border: `3px solid ${C.rojo}` }}>
            <T size={60} c="#111" style={{ flex: 1 }}>{env ? 'regalo' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.rojo }}>|</span>}</T>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: env ? C.ver : C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.reg + 0.45 ? 1.2 : 1})` }}><T size={44}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      {env && Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.reg - 0.25 - i * 0.07) / 1.1); return d > 0 && d < 1 ? <Abs key={i} x={760 + Math.sin(d * 8 + i) * 60 + i * 20} y={380 - 320 * out3(d)} o={1 - d} s={0.8 + 0.5 * rnd(i, 3)}><Emo size={80}>❤️</Emo></Abs> : null })}
      <Abs x={70} y={470} o={clamp(pr(t, h.rec - 0.3, 0.4, outB) * 3)} s={0.9 + 0.1 * pr(t, h.rec - 0.3, 0.4, outB)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: C.cre, borderRadius: 36, padding: '16px 30px', color: C.tin, width: 940, boxShadow: '0 16px 36px rgba(0,0,0,.45)' }}>
          <div style={{ width: 70, height: 70, borderRadius: '50%', background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={44}>E</T></div>
          <div><T size={30} c="#777" w={500}>Mensaje de Elmejorperfume</T><T size={40} c={C.tin}>Te recomendamos estos 4 👇</T></div>
        </div>
      </Abs>
      {DEST.map(([k, nom, em], i) => {
        const t0 = h.rec + i * 0.33, q2 = pr(t, t0, 0.45, outB)
        return t >= t0 ? <Abs key={k} x={40 + i * 255} y={680} o={clamp(q2 * 3)} s={0.5 + 0.5 * q2} r={(i % 2 ? 1 : -1) * 3 * q2}><Polaroid src={IMG[k]} w={240}><div style={{ position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center' }}><T size={28} c={C.tin}>{em} {nom}</T></div></Polaroid></Abs> : null
      })}
      <Etiq t={t} t0={h.per - 0.1} x={150} y={1230} w={780} h={330} color={C.oro} amp={5} hilo={190} fase={1}>
        <div style={{ textAlign: 'center' }}><T size={44} c={C.rojoO}>EL PERFECTO PARA</T><T f={DIDOT} size={108} c={C.rojoO} style={{ letterSpacing: 4 }}>CADA UNO 🎁</T></div>
      </Etiq>
    </>
  )
}

const ESC = { navidad: Navidad, perfumes: Perfumes, envios: Envios, pedido: Pedido, regalo: Regalo }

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
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.18, outB)
  return (
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1680, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={60} c={C.tin} style={{ whiteSpace: 'nowrap', background: C.cre, padding: '8px 24px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.45)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? C.rojo : 'transparent', color: p.k ? C.cre : C.tin, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Regalos = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const total = E.at(-1).s1
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: C.rojoO }}>
      <Fondo t={t} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 54, display: 'flex', gap: 8, zIndex: 50 }}>
        {E.map((x, i) => <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: 'rgba(255,243,223,.3)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: C.cre }} /></div>)}
      </div>
      <div style={{ position: 'absolute', left: 60, top: 82, zIndex: 50, opacity: 1 - pr(t, 3.1, 0.3, io3) * 0 }}><T size={26} c={C.cre} w={500} style={{ letterSpacing: 5 }}>BLACK FRIDAY · NAVIDAD</T></div>
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.4) return null
        const sal = pr(t, x.s1 - 0.05, 0.35, io3)
        return <div key={i} style={{ position: 'absolute', inset: 0, opacity: 1 - sal, transform: `translateY(${sal * 200}px)`, zIndex: 20 }}><Sc t={t} h={x.h} /></div>
      })}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
