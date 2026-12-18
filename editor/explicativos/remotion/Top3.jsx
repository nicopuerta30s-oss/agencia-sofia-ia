// Diseño «top3» (El Mejor Perfume · 3 perfumes en tendencia para regalar en Navidad): negro con rojo marca y dorado, luces navideñas arriba, nieve dorada,
// número gigante por recomendación, frasco real en tarjeta con brillo, etiquetas que saltan con cada palabra, barra de intensidad, ondas «se nota» y comparación de permanencia.
import React from 'react'
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-top3.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { TCtx, T, Emo, Abs, Pill, Chispas, DIDOT, rnd, tipea } from './Hawas.jsx'
import { useFuentes } from './Tomas.jsx'

const FPS = 30
const V = { vino: '#7a0a1a', rojo: '#c8102e', rosa: '#ff3b57', oro: '#e8c170', crema: '#fff3df', neg: '#0b0708', neg2: '#1d0b0f', verde: '#1f9d55', azul: '#4aa3ff', txt: '#fff3df', bgA: '#1d0b0f', bgB: '#0b0708', nieve: '#fff', dim: 'rgba(255,243,223,.15)', logo: 'regalos/logo.png', alto: false, insp: false }
// Santa Mati: crema, dorado y negro (fondo claro, textos oscuros)
const PAL = { mati: { vino: '#14100c', rojo: '#a3182c', rosa: '#c23a52', oro: '#c9973a', crema: '#f8eedd', neg: '#14100c', neg2: '#eadbc2', txt: '#14100c', bgA: '#fffaf0', bgB: '#eadbc2', nieve: '#f0d078', dim: 'rgba(20,16,12,.12)', logo: 'combo/logo.png', alto: true, insp: true } }
const FOTO = { yara: 'regalos3/yara.jpg', khamrah: 'regalos3/khamrah.jpg', asad: 'regalos3/asad.jpg', b1: 'combo/b1.jpg', b2: 'combo/b2.jpg', b4: 'combo/b4.jpg' }

const Fondo = ({ t, glow = V.rojo }) => (
  <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 35%, ${V.bgA}, ${V.bgB} 80%)` }}>
    <div style={{ position: 'absolute', left: -300, top: 200, width: 1700, height: 1700, borderRadius: '50%', background: `radial-gradient(circle, ${glow}55, transparent 60%)`, transform: `translate(${Math.sin(t * 0.4) * 60}px, ${Math.cos(t * 0.3) * 60}px)` }} />
    {Array.from({ length: 34 }, (_, i) => { const sz = 6 + rnd(i, 4) * 12; return <div key={i} style={{ position: 'absolute', left: ((rnd(i) * 1100 + Math.sin(t * 0.8 + i) * 30) % 1100) - 10, top: ((rnd(i, 2) * 1920 + t * (40 + rnd(i, 3) * 70)) % 1960) - 20, width: sz, height: sz, borderRadius: '50%', background: i % 3 ? V.nieve : V.oro, opacity: 0.2 + rnd(i, 5) * 0.45, filter: sz > 12 ? 'blur(1px)' : 'none' }} /> })}
  </div>
)
const Luces = ({ t }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 90, zIndex: 55 }}>
    <svg width="1080" height="90" style={{ position: 'absolute', inset: 0 }}><path d="M0 10 Q 270 70 540 14 T 1080 10" stroke="#222" strokeWidth="4" fill="none" /></svg>
    {Array.from({ length: 14 }, (_, i) => { const x = 20 + i * 78, y = 10 + Math.sin((i / 13) * Math.PI * 2 + 0.2) * 24 + 24, c = [V.rosa, V.oro, '#3ddc84', '#fff'][i % 4], on = 0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 22, height: 34, borderRadius: '50% 50% 45% 45%', background: c, opacity: on, boxShadow: `0 0 ${14 * on}px ${c}` }} /> })}
  </div>
)
const Chip = ({ children, bg = V.vino, c = V.crema, size = 46, style }) => <Pill size={size} bg={bg} c={c} style={{ border: `3px solid ${V.oro}`, ...style }}>{children}</Pill>

const Frasco = ({ k, w = 560, h = 700, glow = V.oro, borde = 10 }) => {
  const t = React.useContext(TCtx), sd = k.length * 1.9, barrido = ((t * 0.45 + sd * 0.1) % 1.8) - 0.4
  return (
    <div style={{ transform: `translateY(${Math.sin(t * 1.9 + sd) * 10}px) rotate(${Math.sin(t * 1.3 + sd) * 0.8}deg)` }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 34, overflow: 'hidden', background: '#fff', border: `${borde}px solid ${glow}`, boxShadow: `0 26px 60px rgba(0,0,0,.65), 0 0 64px ${glow}88` }}>
        <div style={{ position: 'absolute', inset: 14, background: `url(${staticFile(FOTO[k])}) center / contain no-repeat` }} />
        <div style={{ position: 'absolute', top: -h * 0.2, bottom: -h * 0.2, left: `${barrido * 100}%`, width: '22%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.85), transparent)', transform: 'skewX(-18deg)', mixBlendMode: 'soft-light' }} />
      </div>
    </div>
  )
}
const Num = ({ n, t }) => <div style={{ position: 'absolute', left: 0, top: 120, width: 1080, textAlign: 'center', fontFamily: DIDOT, fontSize: 900, lineHeight: 1, color: 'transparent', WebkitTextStroke: `4px ${V.oro}`, opacity: 0.16 + 0.04 * Math.sin(t * 2), transform: `scale(${1 + 0.02 * Math.sin(t)})` }}>{n}</div>
const Sticker = ({ t, t0, x, y, r = 0, children, bg = V.rojo, size = 50 }) => { const q = pr(t, t0 - 0.05, 0.4, outB); return t < t0 - 0.08 ? null : <Abs x={x} y={y} o={clamp(q * 3)} s={0.4 + 0.6 * q} r={r * q} origen="0 0" style={{ zIndex: 20 }}><Chip bg={bg} size={size}>{children}</Chip></Abs> }
const Cabecera = ({ t, n, h }) => { const q = pr(t, h.num - 0.15, 0.45, outB); return <Abs x={0} y={160} o={clamp(q * 3)} s={0.6 + 0.4 * q} style={{ width: 1080, textAlign: 'center', zIndex: 15 }}><div style={{ display: 'inline-block', background: V.rojo, border: `5px solid ${V.oro}`, borderRadius: 50, padding: '4px 44px', transform: 'rotate(-2deg)' }}><T f={DIDOT} size={76} c="#fff" style={{ letterSpacing: 4 }}>NÚMERO {n}</T></div></Abs> }
const Nombre = ({ t, h, txt, y = 1090 }) => { const q = pr(t, h.nom - 0.05, 0.5, outB); return <>{V.insp && <Abs x={0} y={y - 62} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center', zIndex: 15 }}><Chip size={34} bg={V.neg} c={V.oro}>✨ FRAGANCIA INSPIRADA EN</Chip></Abs>}<Abs x={0} y={y} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center', zIndex: 15 }}><T f={DIDOT} size={170} c={V.txt} style={{ textShadow: `0 0 40px ${V.rojo}`, letterSpacing: 6 }}>{txt}</T><div style={{ margin: '0 auto', width: 640 * q, height: 8, background: V.oro, borderRadius: 4 }} /></Abs></> }

/* ───── gancho ───── */
const Hook = ({ t, h }) => {
  const q0 = pr(t, 0, 0.4, outB), nav = pr(t, h.nav - 0.1, 0.4, outB), cua = pr(t, h.cua - 0.1, 0.35, outB), tach = pr(t, h.cua + 0.35, 0.3, out3), tre = pr(t, h.tre - 0.1, 0.45, outB), ten = pr(t, h.ten - 0.1, 0.45, outB)
  const fuera = pr(t, h.tre - 0.15, 0.3, io3)
  return (
    <>
      <Fondo t={t} />
      <Abs x={0} y={250} o={clamp(q0 * 3) * (1 - fuera)} s={0.6 + 0.4 * q0} style={{ width: 1080, textAlign: 'center' }}><Emo size={220}>🎁</Emo></Abs>
      <div style={{ opacity: 1 - fuera, transform: `translateY(${-fuera * 160}px)` }}>
        <Abs x={0} y={560} o={clamp(nav * 3)} s={0.7 + 0.3 * nav} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={92} c={V.oro} style={{ letterSpacing: 10 }}>ESTA NAVIDAD</T></Abs>
        <Abs x={0} y={700} o={clamp(q0 * 3)} s={0.8 + 0.2 * q0} style={{ width: 1080, textAlign: 'center' }}><T size={120} c={V.txt} style={{ lineHeight: 1.02 }}>NO REGALES<br />UN PERFUME</T></Abs>
        {cua > 0.01 && <Abs x={0} y={1000} o={clamp(cua * 3)} s={(2.2 - 1.2 * cua)} r={-3 * cua} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', position: 'relative' }}><T size={156} c={V.rosa} style={{ WebkitTextStroke: '8px #fff', paintOrder: 'stroke fill', textShadow: `0 12px 0 ${V.neg}` }}>CUALQUIERA</T><div style={{ position: 'absolute', left: -20, top: '52%', width: `${tach * 105}%`, height: 14, background: V.oro, borderRadius: 7, transform: 'rotate(-3deg)', boxShadow: '0 0 20px #000' }} /></div></Abs>}
      </div>
      {tre > 0.01 && <>
        <Abs x={0} y={260} o={clamp(tre * 3)} s={(2.4 - 1.4 * tre)} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={620} c={V.oro} style={{ lineHeight: 1, WebkitTextStroke: '6px #fff', paintOrder: 'stroke fill', textShadow: `0 20px 0 ${V.vino}` }}>3</T></Abs>
        {[0, 1, 2].map((i) => { const qq = pr(t, h.tre + 0.15 + i * 0.16, 0.4, outB); return <Abs key={i} x={90 + i * 300} y={1010 + (1 - qq) * 300} o={clamp(qq * 3)} s={0.7 + 0.3 * qq} r={(i - 1) * 4}><div style={{ width: 260, height: 330, borderRadius: 28, background: `linear-gradient(160deg, ${V.neg2}, ${V.vino})`, border: `6px solid ${V.oro}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 20px 44px rgba(0,0,0,.6), 0 0 30px ${V.rojo}88` }}><T f={DIDOT} size={190} c={V.oro}>?</T></div></Abs> })}
      </>}
      {ten > 0.01 && <Abs x={0} y={1380} o={clamp(ten * 3)} s={0.6 + 0.4 * ten} style={{ width: 1080, textAlign: 'center' }}><Chip size={62} bg={V.rojo}>🔥 EN TENDENCIA ↗</Chip></Abs>}
      <Chispas t={t} t0={h.tre} x={540} y={600} color={V.oro} n={26} r={420} />
    </>
  )
}

/* ───── 1 · Yara ───── */
const Yara = ({ t, h }) => {
  const f = pr(t, h.num + 0.05, 0.55, outB), rec = pr(t, h.rec - 0.1, 0.5, outB)
  return (
    <>
      <Fondo t={t} glow="#ff3b8a" /><Num n="1" t={t} /><Cabecera t={t} n={1} h={h} />
      <Abs x={260} y={290 + (1 - f) * 600} o={clamp(f * 3)} s={0.85 + 0.15 * f} r={(1 - f) * -6}><Frasco k="yara" glow="#ff7aa8" /></Abs>
      <Sticker t={t} t0={h.ell} x={640} y={330} r={6} bg="#e0307a" size={54}>PARA ELLA 💖</Sticker>
      {rec > 0.01 && <Abs x={0} y={900} o={clamp(rec * 3)} s={1.6 - 0.6 * rec} r={-3 * rec} style={{ width: 1080, textAlign: 'center', zIndex: 18 }}><Chip size={54} bg={V.oro} c={V.neg}>⭐ EL MÁS RECONOCIDO</Chip></Abs>}
      <Nombre t={t} h={h} txt="YARA" />
      <Sticker t={t} t0={h.dul} x={70} y={1300} r={-4}>🍬 DULCE</Sticker><Sticker t={t} t0={h.cre} x={560} y={1300} r={4}>🥛 CREMOSO</Sticker>
      <Sticker t={t} t0={h.vai} x={70} y={1390} r={3}>🍦 VAINILLA</Sticker><Sticker t={t} t0={h.fru} x={560} y={1390} r={-3}>🍓 FRUTA</Sticker>
      <Chispas t={t} t0={h.nom} x={540} y={640} color="#ff9ec0" n={18} r={360} />
    </>
  )
}
/* ───── 2 · Khamrah ───── */
const Khamrah = ({ t, h }) => {
  const f = pr(t, h.num + 0.05, 0.55, outB), cal = pr(t, h.cal - 0.1, 0.6, out3)
  return (
    <>
      <Fondo t={t} glow="#ff9a1f" /><Num n="2" t={t} /><Cabecera t={t} n={2} h={h} />
      <Abs x={260} y={290 + (1 - f) * 600} o={clamp(f * 3)} s={0.85 + 0.15 * f} r={(1 - f) * 6}><Frasco k="khamrah" glow="#ffb347" /></Abs>
      {t >= h.cal - 0.1 && <Abs x={60} y={380} o={clamp(cal * 3)} s={0.6 + 0.4 * cal}><div style={{ width: 70, height: 360, borderRadius: 35, background: V.dim, border: `5px solid ${V.crema}`, position: 'relative', overflow: 'hidden' }}><div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${cal * 100}%`, background: 'linear-gradient(0deg, #ff3b1f, #ffb347)' }} /></div><Emo size={70} style={{ marginTop: 8 }}>🔥</Emo></Abs>}
      <Sticker t={t} t0={h.ell} x={650} y={330} r={5} bg="#e0307a" size={44}>PARA ELLA 💖</Sticker>
      <Sticker t={t} t0={h.el} x={650} y={450} r={-4} bg="#2d6fd1" size={44}>PARA ÉL 💙</Sticker>
      <Nombre t={t} h={h} txt="KHAMRAH" />
      <Sticker t={t} t0={h.can} x={70} y={1300} r={-4}>🪵 CANELA</Sticker><Sticker t={t} t0={h.vai} x={560} y={1300} r={4}>🍦 VAINILLA</Sticker>
      <Sticker t={t} t0={h.cal} x={70} y={1400} r={3}>🔥 CÁLIDO</Sticker><Sticker t={t} t0={h.dic} x={520} y={1405} r={-3} bg={V.verde}>🎄 DICIEMBRE</Sticker>
      <Chispas t={t} t0={h.nom} x={540} y={640} color="#ffb347" n={18} r={360} />
    </>
  )
}
/* ───── 3 · Asad ───── */
const Asad = ({ t, h }) => {
  const f = pr(t, h.num + 0.05, 0.55, outB), inte = pr(t, h.int - 0.05, 0.7, out3), n = t >= h.not - 0.05 ? (t - h.not + 0.05) : -1
  return (
    <>
      <Fondo t={t} glow="#6a2bd1" /><Num n="3" t={t} /><Cabecera t={t} n={3} h={h} />
      {n >= 0 && [0, 1, 2].map((i) => { const k = ((n * 0.9 + i / 3) % 1); return <div key={i} style={{ position: 'absolute', left: 540 - 220 - k * 330, top: 640 - 220 - k * 330, width: 440 + k * 660, height: 440 + k * 660, borderRadius: '50%', border: `${8 - k * 6}px solid ${V.oro}`, opacity: (1 - k) * 0.8 }} /> })}
      <Abs x={260} y={290 + (1 - f) * 600} o={clamp(f * 3)} s={0.85 + 0.15 * f} r={(1 - f) * -6}><Frasco k="asad" glow="#b9b2c9" /></Abs>
      <Sticker t={t} t0={h.hom} x={650} y={330} r={5} bg="#2d6fd1" size={54}>PARA ÉL 💙</Sticker>
      {n >= 0 && <Abs x={0} y={900} o={clamp(n * 5)} s={1.5 - 0.5 * clamp(n * 4)} r={-3} style={{ width: 1080, textAlign: 'center', zIndex: 18 }}><Chip size={60} bg={V.rojo}>👀 SE NOTA</Chip></Abs>}
      <Nombre t={t} h={h} txt="ASAD" />
      <Sticker t={t} t0={h.pim} x={70} y={1300} r={-4}>🌶️ PIMIENTA</Sticker><Sticker t={t} t0={h.tab} x={560} y={1300} r={4}>🍂 TABACO</Sticker>
      {inte > 0.01 && <Abs x={70} y={1425} o={clamp(inte * 3)}><div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><T size={44} c={V.txt} f={DIDOT} style={{ letterSpacing: 3 }}>INTENSO</T><div style={{ width: 640, height: 46, borderRadius: 23, background: V.dim, border: `4px solid ${V.crema}`, overflow: 'hidden' }}><div style={{ width: `${inte * 100}%`, height: '100%', background: `repeating-linear-gradient(45deg, ${V.rojo}, ${V.rojo} 18px, ${V.rosa} 18px, ${V.rosa} 36px)` }} /></div></div></Abs>}
      <Chispas t={t} t0={h.nom} x={540} y={640} color="#b9b2c9" n={18} r={360} />
    </>
  )
}
/* ───── 4 · se quedan en la piel ───── */
const Piel = ({ t, h }) => {
  const q = pr(t, 0.05, 0.5, outB), a = pr(t, h.mej - 0.1, 0.5, outB), dren = clamp((t - h.pie) / (h.hor - h.pie + 0.2)), fin = pr(t, h.hor + 0.1, 0.4, outB)
  const hr = 6 + clamp((t - h.pie) / (h.hor - h.pie + 0.4)) * 5
  return (
    <>
      <Fondo t={t} glow="#ffb347" />
      <Abs x={0} y={250} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={96} c={V.txt}>¿Cuánto <span style={{ color: V.oro }}>dura</span>?</T></Abs>
      <Abs x={0} y={420} o={clamp(a * 3)} s={0.9 + 0.1 * a} style={{ width: 1080, textAlign: 'center' }}><Emo size={150}>⏱️</Emo></Abs>
      <Abs x={90} y={650} o={clamp(a * 3)}><T size={44} c={V.gri ?? '#b9aaa0'} w={800} style={{ marginBottom: 10 }}>UN PERFUME CUALQUIERA</T><div style={{ width: 900, height: 76, borderRadius: 38, background: V.dim, border: `5px solid ${V.crema}`, overflow: 'hidden' }}><div style={{ width: `${(1 - dren) * 100}%`, height: '100%', background: dren > 0.6 ? V.rosa : '#9aa' }} /></div></Abs>
      <Abs x={90} y={900} o={clamp(a * 3)}><T size={44} c={V.oro} w={800} style={{ marginBottom: 10 }}>LOS 3 DE LA LISTA</T><div style={{ width: 900, height: 76, borderRadius: 38, background: V.dim, border: `5px solid ${V.oro}`, overflow: 'hidden' }}><div style={{ width: `${(0.97 + 0.03 * Math.sin(t * 5)) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${V.oro}, #fff3c0, ${V.oro})`, boxShadow: `0 0 30px ${V.oro}` }} /></div></Abs>
      {fin > 0.01 && <Abs x={0} y={1130} o={clamp(fin * 3)} s={0.6 + 0.4 * fin} r={-3} style={{ width: 1080, textAlign: 'center' }}><Chip size={64} bg={V.rojo}>NO SE VAN A LA HORA</Chip></Abs>}
      <Abs x={0} y={1290} o={clamp(fin * 3)} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={70} c={V.txt} style={{ letterSpacing: 4 }}>SE QUEDAN EN LA PIEL</T></Abs>
    </>
  )
}
/* ───── 5 · cierre ───── */
const Cta = ({ t, h }) => {
  const q = pr(t, 0.05, 0.5, outB), ab = pr(t, h.com - 0.2, 0.5, outB), env = t >= h.reg + 0.45, txt = tipea('REGALO', t, h.com + 0.1, 9), lg = pr(t, h.mej - 0.1, 0.5, outB), esc = pr(t, h.esc - 0.1, 0.5, outB), pre = V.insp ? pr(t, h.pre - 0.1, 0.45, outB) : 0
  return (
    <>
      <Fondo t={t} glow={V.rojo} />
      <Abs x={0} y={230} o={clamp(lg * 3)} s={0.8 + 0.2 * lg} style={{ width: 1080, textAlign: 'center' }}>{V.alto ? <img src={staticFile(V.logo)} style={{ height: 230 }} /> : <div style={{ display: 'inline-block', background: V.crema, borderRadius: 30, padding: '14px 40px' }}><img src={staticFile(V.logo)} style={{ width: 460, display: 'block' }} /></div>}</Abs>
      {(V.insp ? ['b1', 'b2', 'b4'] : ['yara', 'khamrah', 'asad']).map((k, i) => { const qq = pr(t, 0.25 + i * 0.15, 0.5, outB); return <Abs key={k} x={90 + i * 300} y={480 + (1 - qq) * 400} o={clamp(qq * 3)} s={0.9} r={(i - 1) * 4}><Frasco k={k} w={270} h={340} borde={7} /></Abs> })}
      {V.insp && pre > 0.01 && <Abs x={0} y={880} o={clamp(pre * 3)} s={0.6 + 0.4 * pre} r={-2} style={{ width: 1080, textAlign: 'center', zIndex: 18 }}><Chip size={60} bg={V.rojo} c="#fff">💰 DESDE $49.900</Chip></Abs>}
      <Abs x={0} y={V.insp ? 1020 : 900} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={78} c={V.txt}>Los <span style={{ color: V.oro }}>tienes</span> todos</T></Abs>
      <Abs x={0} y={V.insp ? 1200 : 1040} o={clamp(ab * 3)} s={0.9 + 0.1 * ab} style={{ width: 1080 }}>
        <div style={{ margin: '0 auto', width: 900, background: '#fff', borderRadius: 40, padding: '22px 34px', boxShadow: '0 24px 54px rgba(0,0,0,.6)' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 20, background: '#f4f4f4', borderRadius: 60, padding: '10px 26px', border: `3px solid ${V.rojo}` }}>
            <T size={56} c="#111" style={{ flex: 1 }}>{env ? 'REGALO' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: V.rojo }}>|</span>}</T>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: env ? V.rojo : V.vino, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={38} c="#fff">{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={0} y={V.insp ? 1400 : 1290} o={clamp(esc * 3)} s={0.6 + 0.4 * esc} style={{ width: 1080, textAlign: 'center' }}><Chip size={52} bg={V.rojo} c="#fff">🎁 TE AYUDAMOS A ESCOGER</Chip></Abs>
      <Chispas t={t} t0={h.esc} x={540} y={1320} color={V.oro} n={22} r={360} />
    </>
  )
}

const ESC = { hook: Hook, uno: Yara, dos: Khamrah, tres: Asad, piel: Piel, cta: Cta }
const SACUDE = ['tre', 'rec', 'int', 'not', 'pie', 'reg']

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
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.18, outB)
  return (
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1560, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c={V.crema} style={{ whiteSpace: 'nowrap', background: 'rgba(11,7,8,.92)', border: `3px solid ${V.oro}`, padding: '8px 24px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.55)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? V.rojo : 'transparent', color: V.crema, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Top3 = ({ frases, grupos, paleta }) => {
  Object.assign(V, { txt: '#fff3df', bgA: '#1d0b0f', bgB: '#0b0708', nieve: '#fff', dim: 'rgba(255,243,223,.15)', logo: 'regalos/logo.png', alto: false, insp: false, vino: '#7a0a1a', rojo: '#c8102e', rosa: '#ff3b57', oro: '#e8c170', crema: '#fff3df', neg: '#0b0708', neg2: '#1d0b0f' }, PAL[paleta] ?? {})
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <TCtx.Provider value={t}>
      <AbsoluteFill style={{ overflow: 'hidden', background: V.bgB }}>
        <Luces t={t} />
        <div style={{ position: 'absolute', right: 40, top: 100, zIndex: 50, display: 'flex', gap: 12 }}>{[1, 2, 3].map((n) => { const on = E.slice(1, 4).findIndex((x) => t >= x.s0 - 0.1) + 1 >= n; return <div key={n} style={{ width: 54, height: 54, borderRadius: '50%', background: on ? V.rojo : V.dim, border: `4px solid ${on ? V.oro : 'rgba(255,243,223,.35)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={32} c="#fff">{n}</T></div> })}</div>
        {V.alto ? <div style={{ position: 'absolute', left: 36, top: 92, zIndex: 50 }}><img src={staticFile(V.logo)} style={{ height: 110, display: 'block' }} /></div> : <div style={{ position: 'absolute', left: 40, top: 96, zIndex: 50, background: V.crema, borderRadius: 18, padding: '6px 16px', boxShadow: '0 8px 22px rgba(0,0,0,.5)' }}><img src={staticFile(V.logo)} style={{ width: 200, display: 'block' }} /></div>}
        {E.map((x, i) => {
          const Sc = ESC[x.tipo]
          if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.45) return null
          const lt = t - x.s0, dur = x.s1 - x.s0
          const ent = pr(t, x.s0, 0.35, out3), sal = pr(t, x.s1 - 0.05, 0.3, io3)
          const sh = SACUDE.reduce((a, k) => (x.h[k] != null && t >= x.h[k] ? a + Math.exp(-(t - x.h[k]) * 9) : a), 0)
          const zoom = 1 + 0.05 * clamp(lt / dur) + (1 - ent) * 0.12 + sal * 0.1
          return <div key={i} style={{ position: 'absolute', inset: 0, opacity: 1 - sal, transform: `translate(${Math.sin(t * 90) * 9 * sh}px, ${Math.cos(t * 77) * 9 * sh}px) scale(${zoom}) rotate(${(1 - ent) * -1.5}deg)`, transformOrigin: '50% 45%', zIndex: 20 }}><Sc t={lt} h={Object.fromEntries(Object.entries(x.h).map(([k, v]) => [k, v - x.s0]))} /></div>
        })}
        {E.map((x, i) => {
          if (i === 0) return null
          const p = clamp((t - (x.s0 - 0.28)) / 0.55)
          if (p <= 0 || p >= 1) return null
          const e = io3(p)
          return <div key={'c' + i} style={{ position: 'absolute', top: -100, bottom: -100, left: -400 + e * 1900, width: 520, transform: 'skewX(-14deg)', zIndex: 45, background: `linear-gradient(90deg, ${V.oro}, ${V.rojo} 14%, ${V.vino} 20%, ${V.neg})`, boxShadow: `0 0 80px ${V.rojo}aa` }} />
        })}
        <Subs t={t} fr={frases} />
      </AbsoluteFill>
    </TCtx.Provider>
  )
}
