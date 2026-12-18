// Diseño «yaramp» (El Mejor Perfume · Yara o Yara Elixir): negro lujo con rojo de la marca y dorado. Diagonal roja que parte el duelo, escáner sobre los frascos,
// etiquetas que cuelgan de un hilo, medidor de intensidad con aguja, lupa sobre el nombre y un deslizador de día a noche. Tipos: duelo, yara, elixir, nombre, dia, cta.
import React from 'react'
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-yaramp.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { TCtx, T, Emo, Abs, Pill, Chispas, DIDOT, rnd, tipea } from './Hawas.jsx'
import { useFuentes } from './Tomas.jsx'

const FPS = 30
const V = { vino: '#7a0a1a', rosa: '#ff3b57', rosaO: '#c8102e', oroR: '#e8c170', crema: '#fff3df', neg: '#0b0708', neg2: '#1d0b0f' }
const FOTOS = { yara: ['hawas/yara.jpg', 0.75], elixir: ['hawas/yara-elixir.png', 1] }

const Fondo = ({ t, ang = 0, glow = V.rosaO }) => (
  <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 30%, ${V.neg2}, ${V.neg} 80%)` }}>
    <div style={{ position: 'absolute', left: -300, top: 150, width: 1700, height: 1700, borderRadius: '50%', background: `radial-gradient(circle, ${glow}55, transparent 60%)`, transform: `translate(${Math.sin(t * 0.4 + ang) * 60}px, ${Math.cos(t * 0.3 + ang) * 60}px)` }} />
    <div style={{ position: 'absolute', left: -100 - ((t * 36) % 700), top: 980, whiteSpace: 'nowrap', fontFamily: DIDOT, fontSize: 500, color: 'transparent', WebkitTextStroke: `3px ${V.oroR}`, opacity: 0.08, letterSpacing: 8 }}>YARA YARA YARA</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', top: -200, bottom: -200, left: 150 + i * 380 + Math.sin(t * 0.5 + i) * 50, width: 90, transform: 'skewX(-18deg)', background: `linear-gradient(${V.rosaO}22, transparent)` }} />)}
    {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1080, top: ((rnd(i, 2) * 1920 - t * (18 + rnd(i, 3) * 34)) % 1920 + 1920) % 1920, width: 5 + rnd(i, 4) * 8, height: 5 + rnd(i, 4) * 8, borderRadius: '50%', background: V.oroR, opacity: 0.25 + rnd(i, 5) * 0.4 }} />)}
  </div>
)

const Foto = ({ k, h = 520, glow = V.oroR, borde = 8, extra, style }) => {
  const t = React.useContext(TCtx), [src, ratio] = FOTOS[k], w = h * ratio, sd = k.length * 1.9
  const barrido = ((t * 0.45 + sd * 0.1) % 1.8) - 0.4
  return (
    <div style={{ transform: `translateY(${Math.sin(t * 1.9 + sd) * 9}px) rotate(${Math.sin(t * 1.3 + sd) * 0.8}deg)`, ...style }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 30, overflow: 'hidden', background: '#fff', border: `${borde}px solid ${glow}`, boxShadow: `0 24px 54px rgba(0,0,0,.6), 0 0 ${borde > 8 ? 56 : 26}px ${glow}88` }}>
        <div style={{ position: 'absolute', inset: 0, background: `url(${staticFile(src)}) center / cover no-repeat` }} />
        <div style={{ position: 'absolute', top: -h * 0.2, bottom: -h * 0.2, left: `${barrido * 100}%`, width: '22%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.8), transparent)', transform: 'skewX(-18deg)', mixBlendMode: 'soft-light' }} />
        {extra}
      </div>
    </div>
  )
}
const Chip = ({ children, bg = V.vino, c = V.crema, size = 40, style }) => <Pill size={size} bg={bg} c={c} style={{ border: `3px solid ${V.oroR}`, ...style }}>{children}</Pill>

// Etiqueta de precio que cuelga de un hilo (desde una barra dorada) y se mece
const Etiqueta = ({ t, t0, x, largo, e, texto, bg, c = V.crema, i = 0 }) => {
  const q = pr(t, t0 - 0.05, 0.5, outB)
  if (t < t0 - 0.1) return null
  const sw = Math.sin((t - t0) * 3.2 + i) * 6 * Math.exp(-(t - t0) * 0.35) + Math.sin(t * 1.4 + i) * 1.2
  return (
    <div style={{ position: 'absolute', left: x, top: 340, width: 0, height: 0, transform: `rotate(${sw}deg) translateY(${(1 - q) * -500}px)`, transformOrigin: '0 0', opacity: clamp(q * 3) }}>
      <div style={{ position: 'absolute', left: -2, top: 0, width: 4, height: largo, background: V.oroR }} />
      <div style={{ position: 'absolute', left: -145, top: largo, width: 290, height: 130, borderRadius: 24, background: bg, border: `5px solid ${V.oroR}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: '0 18px 40px rgba(0,0,0,.55)' }}>
        <div style={{ position: 'absolute', left: '50%', top: -13, marginLeft: -13, width: 26, height: 26, borderRadius: '50%', background: V.neg, border: `5px solid ${V.oroR}` }} />
        <Emo size={56}>{e}</Emo><T size={38} c={c}>{texto}</T>
      </div>
    </div>
  )
}

const Duelo = ({ t, h }) => {
  const q1 = pr(t, h.yar - 0.1, 0.55, outB), q2 = pr(t, h.eli - 0.2, 0.45, outB), vs = pr(t, h.eli + 0.1, 0.4, outB)
  const gem = pr(t, h.igu - 0.1, 0.4, outB), olo = pr(t, h.olo - 0.1, 0.5, outB), fra = pr(t, h.fra, 0.4, outB)
  const choque = Math.exp(-Math.max(0, t - h.eli - 0.1) * 6)
  const diag = pr(t, 0.0, 0.5, out3), esc = clamp((t - h.fra) / (h.igu - h.fra + 0.4))
  return (
    <>
      <Fondo t={t} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${V.rosaO}, ${V.vino})`, clipPath: `polygon(0 0, ${70 * diag}% 0, ${40 * diag}% 100%, 0 100%)`, opacity: 0.88 }} />
      <Abs x={0} y={380} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DIDOT} size={108} c={V.crema} style={{ textShadow: '0 6px 24px rgba(0,0,0,.6)' }}>
          <span style={{ display: 'inline-block', opacity: clamp(q1 * 3), transform: `translateX(${(1 - q1) * -300}px)` }}>¿Yara </span>
          <span style={{ display: 'inline-block', fontSize: 60, color: V.oroR, opacity: clamp(pr(t, h.yar + 0.35, 0.3) * 3) }}> o </span>
          <span style={{ display: 'inline-block', color: V.oroR, opacity: clamp(q2 * 3), transform: `translateX(${(1 - q2) * 300}px)` }}> Elixir?</span>
        </T>
      </Abs>
      <Abs x={50 + (1 - q1) * -500 + choque * 30} y={650} o={clamp(q1 * 3)} r={-3 + choque * -4}><Foto k="yara" h={520} /></Abs>
      <Abs x={470 + (1 - q2) * 500 - choque * 30} y={650} o={clamp(q2 * 3)} r={3 + choque * 4}><Foto k="elixir" h={520} /></Abs>
      {esc > 0 && esc < 1 && <div style={{ position: 'absolute', left: 40 + esc * 1000, top: 620, width: 10, height: 590, background: '#fff', boxShadow: `0 0 40px 14px ${V.oroR}`, opacity: 0.9 }} />}
      {vs > 0.01 && <Abs x={430} y={820} o={clamp(vs * 3)} s={0.4 + 0.6 * vs}><div style={{ width: 220, height: 220, borderRadius: '50%', background: `linear-gradient(${V.oroR}, #b8893a)`, border: `10px solid ${V.neg}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(0,0,0,.7)' }}><T f={DIDOT} size={100} c={V.neg}>VS</T></div></Abs>}
      <Chispas t={t} t0={h.eli + 0.1} x={540} y={930} color={V.oroR} n={16} r={300} />
      <Abs x={0} y={1230} o={clamp(fra * 3) * (1 - olo)} s={0.7 + 0.3 * fra} style={{ width: 1080, textAlign: 'center' }}><Chip size={46}>{gem > 0.3 ? '≈ CASI GEMELAS' : '🧴 LOS FRASCOS'}</Chip></Abs>
      <Abs x={0} y={1230} o={clamp(olo * 3)} s={0.6 + 0.4 * olo} style={{ width: 1080, textAlign: 'center' }}><Chip size={52} bg={V.rosaO}>≠ PERO EL OLOR NO</Chip></Abs>
    </>
  )
}

const YaraEsc = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), ped = pr(t, h.ped - 0.1, 0.5, outB), lat = pr(t, h.lat, 0.4, outB), ins = pr(t, h.ins - 0.05, 0.4, outB)
  return (
    <>
      <Fondo t={t} ang={2} />
      <Abs x={40} y={400 + (1 - q) * 400} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={-3}><Foto k="yara" h={560} /></Abs>
      <div style={{ position: 'absolute', left: 450, top: 336, width: 600 * clamp(pr(t, h.sua - 0.3, 0.4, out3) * 2), height: 10, borderRadius: 5, background: V.oroR }} />
      <Etiqueta t={t} t0={h.sua} x={600} largo={110} e="☁️" texto="SUAVE" bg={V.vino} i={0} />
      <Etiqueta t={t} t0={h.cre} x={900} largo={110} e="🍦" texto="CREMOSA" bg={V.rosaO} i={1} />
      <Etiqueta t={t} t0={h.dul} x={750} largo={310} e="🍬" texto="DULCE" bg={V.neg2} i={2} />
      <Abs x={40} y={1010} o={clamp(ped * 3)} s={0.6 + 0.4 * ped}><Chip size={34} bg={V.rosaO}>🔥 DE LAS MÁS PEDIDAS</Chip></Abs>
      <Abs x={640} y={1010} o={clamp(lat * 3)} s={0.6 + 0.4 * lat}><Chip size={34} bg={V.crema} c={V.neg}>LATTAFA</Chip></Abs>
      {ins > 0.01 && <Abs x={60} y={1150} o={clamp(ins * 3)} s={0.6 + 0.4 * ins} style={{ width: 960, textAlign: 'center' }}><Chip size={56} bg={V.rosaO}>⚡ GUSTA AL INSTANTE</Chip></Abs>}
      {Array.from({ length: 12 }, (_, i) => { const d = clamp((t - h.ins - i * 0.07) / 1.3); return d > 0 && d < 1 ? <Abs key={i} x={120 + rnd(i) * 800} y={1140 - d * 420} o={1 - d} s={0.7 + rnd(i, 2) * 0.6}><Emo size={60}>❤️</Emo></Abs> : null })}
      <Chispas t={t} t0={h.ped + 0.15} x={300} y={1040} color={V.oroR} n={12} r={200} />
    </>
  )
}

// Medidor: la aguja de Yara queda en suave y la de Elixir barre hasta intenso
const Elixir = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), par = pr(t, h.par - 0.1, 0.4, outB), pro = clamp((t - (h.pro - 0.2)) / (h.int - h.pro + 0.9))
  const gx = 540, gy = 1280, R = 380
  const ang = (v) => Math.PI * (1 - v)
  const pt = (v, r) => [gx + Math.cos(ang(v)) * r, gy - Math.sin(ang(v)) * r]
  const vE = 0.18 + 0.76 * io3(pro) + Math.sin(t * 22) * 0.008 * clamp(pro * 3) * (1 - clamp((pro - 0.9) * 10))
  const gm = pr(t, h.par, 0.5, out3)
  const aguja = (v, col, len, ancho) => { const [x, y] = pt(v, len); return <line x1={gx} y1={gy} x2={x} y2={y} stroke={col} strokeWidth={ancho} strokeLinecap="round" /> }
  const arco = (v0, v1, col, w) => { const [x0, y0] = pt(v0, R), [x1, y1] = pt(v1, R); return <path d={`M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" /> }
  return (
    <>
      <Fondo t={t} ang={3} glow={V.oroR} />
      <Abs x={300} y={340 + (1 - q) * 400} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={(1 - q) * 6}><Foto k="elixir" h={460} glow={V.oroR} borde={12} /></Abs>
      <Abs x={0} y={290} o={clamp(pr(t, h.eli, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={40} bg={V.oroR} c={V.neg}>✨ YARA ELIXIR</Chip></Abs>
      <Abs x={40} y={640} o={clamp(par * 3)} s={0.5 + 0.5 * par} r={-8}><Chip size={32} bg={V.crema} c={V.neg}>frasco parecido</Chip></Abs>
      <Abs x={740} y={560} o={clamp(pr(t, h.per, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.per, 0.4, outB)} r={7}><Chip size={32} bg={V.rosaO}>otro perfil</Chip></Abs>
      <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: clamp(gm * 3) }}>
        {arco(0, 1, 'rgba(255,243,223,.14)', 56)}
        {arco(0, 0.34, '#ff9fb0', 56)}{arco(0.34, 0.67, V.oroR, 56)}{arco(0.67, 1, V.rosaO, 56)}
        {Array.from({ length: 11 }, (_, i) => { const [x0, y0] = pt(i / 10, R - 48), [x1, y1] = pt(i / 10, R - 78); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={V.crema} strokeWidth="5" opacity=".7" /> })}
        {aguja(0.2, '#ff9fb0', R - 90, 12)}
        {aguja(vE, V.crema, R - 40, 16)}
        <circle cx={gx} cy={gy} r="34" fill={V.crema} stroke={V.oroR} strokeWidth="10" />
      </svg>
      <Abs x={110} y={1310} o={clamp(gm * 3)}><T size={36} c={V.crema} w={500}>SUAVE</T></Abs>
      <Abs x={800} y={1310} o={clamp(gm * 3)}><T size={36} c={V.crema} w={500}>INTENSO</T></Abs>
      <Abs x={0} y={1370} o={clamp(gm * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={34} c={V.crema} w={500}><span style={{ color: '#ff9fb0' }}>▮</span> Yara &nbsp;&nbsp; <span style={{ color: V.crema }}>▮</span> Yara Elixir</T></Abs>
      {pro > 0.6 && <Abs x={0} y={900} o={clamp((pro - 0.6) * 4)} s={0.6 + 0.4 * clamp((pro - 0.6) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={50} bg={V.rosaO}>🔥 MÁS PROFUNDO · MÁS INTENSO</Chip></Abs>}
      <Chispas t={t} t0={h.int} x={800} y={1000} color={V.oroR} n={16} r={240} />
    </>
  )
}

const Nombre = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), lupa = pr(t, h.nom - 0.3, 0.5, outB), pag = pr(t, h.pag - 0.1, 0.5, outB)
  const W = 800, X0 = 140, Y0 = 470, mx = 125 / 550, my = 352 / 550
  const cx = X0 + W * mx, cy = Y0 + W * my, R = 190, Z = 3.4
  const barre = io3(clamp((t - (h.nom - 0.6)) / 1.1))
  const lx = cx + (1 - barre) * 330, ly = cy - (1 - barre) * 360
  return (
    <>
      <Fondo t={t} ang={4} />
      <Abs x={X0} y={Y0 + (1 - q) * 300} o={clamp(q * 3)} s={0.8 + 0.2 * q}><Foto k="elixir" h={W} /></Abs>
      <Abs x={0} y={370} o={clamp(pr(t, h.con, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(t, h.con, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><Chip size={46} bg={V.rosaO}>😵‍💫 LA CONFUSIÓN</Chip></Abs>
      {lupa > 0.01 && <>
        <div style={{ position: 'absolute', left: lx - R, top: ly - R, width: R * 2, height: R * 2, borderRadius: '50%', border: `16px solid ${V.vino}`, overflow: 'hidden', opacity: clamp(lupa * 3), boxShadow: '0 20px 50px rgba(74,11,34,.55)', background: `#fff url(${staticFile('hawas/yara-elixir.png')}) no-repeat`, backgroundSize: `${W * Z}px ${W * Z}px`, backgroundPosition: `${R - (lx - X0) * Z}px ${R - (ly - Y0) * Z}px`}} />
        <div style={{ position: 'absolute', left: lx + R * 0.7, top: ly + R * 0.7, width: 30, height: 220, borderRadius: 15, background: V.vino, transform: 'rotate(-45deg)', transformOrigin: 'top center', opacity: clamp(lupa * 3) }} />
      </>}
      <Abs x={0} y={1330} o={clamp(lupa * 3)} s={0.6 + 0.4 * lupa} style={{ width: 1080, textAlign: 'center' }}><Chip size={52} bg={V.vino}>🔍 LEE EL NOMBRE</Chip></Abs>
      {pag > 0.01 && <Abs x={0} y={1330} o={clamp(pag * 3)} s={0.6 + 0.4 * pag} style={{ width: 1080, textAlign: 'center' }}><Chip size={52} bg={V.oroR} c="#fff">💳 ANTES DE PAGAR ✓</Chip></Abs>}
      <Chispas t={t} t0={h.pag} x={540} y={1360} color={V.rosaO} n={16} r={300} />
    </>
  )
}

const Dia = ({ t, h }) => {
  const del = pr(t, h.del - 0.1, 0.5, outB), mar = pr(t, h.mar - 0.1, 0.5, outB), des = pr(t, h.des - 0.1, 0.5, outB)
  const knob = io3(clamp((t - (h.del + 0.3)) / (h.des - h.del - 0.2)))
  return (
    <>
      <Fondo t={t} ang={5} />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 20% 30%, rgba(255,190,80,${0.5 * (1 - knob)}), transparent 55%), radial-gradient(circle at 85% 30%, rgba(70,60,200,${0.55 * knob}), transparent 55%)` }} />
      {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 540 + rnd(i) * 520, top: 330 + rnd(i, 2) * 560, width: 8, height: 8, borderRadius: '50%', background: '#fff', opacity: knob * (0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i))) }} />)}
      <Abs x={60} y={450 + (1 - del) * 400} o={clamp(del * 3)} s={0.7 + 0.3 * del} r={-3}><Foto k="yara" h={480} /></Abs>
      <Abs x={470} y={450 + (1 - mar) * 400} o={clamp(mar * 3)} s={0.7 + 0.3 * mar} r={3}>
        {des > 0.1 && <div style={{ position: 'absolute', left: -60, right: -60, top: -80, height: 900, background: 'linear-gradient(rgba(255,255,255,.5), transparent)', clipPath: 'polygon(35% 0, 65% 0, 100% 100%, 0 100%)', opacity: des * 0.9 }} />}
        <Foto k="elixir" h={480} borde={des > 0.5 ? 14 : 8} />
      </Abs>
      <Abs x={50} y={365} o={clamp(del * 3)} s={0.6 + 0.4 * del}><Chip size={34} bg="#a86a0a">☀️ TODOS LOS DÍAS</Chip></Abs>
      <Abs x={560} y={365} o={clamp(mar * 3)} s={0.6 + 0.4 * mar}><Chip size={34} bg="#2a2a9a">🌙 PARA DESTACAR</Chip></Abs>
      <Abs x={60} y={1010} o={clamp(del * 3)} s={0.6 + 0.4 * del}><Chip size={50} bg={V.neg2}>DELICADA</Chip></Abs>
      <Abs x={560} y={1010} o={clamp(mar * 3)} s={0.6 + 0.4 * mar}><Chip size={50} bg={V.rosaO}>MARCADA</Chip></Abs>
      <Abs x={90} y={1190} o={clamp(del * 3)}>
        <div style={{ width: 900, height: 36, borderRadius: 18, background: 'linear-gradient(90deg, #ffbe50, #6a5af0)', position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,.5)' }}>
          <div style={{ position: 'absolute', left: -6, top: -52 }}><Emo size={46}>☀️</Emo></div><div style={{ position: 'absolute', right: -6, top: -52 }}><Emo size={46}>🌙</Emo></div>
          <div style={{ position: 'absolute', left: `calc(${knob * 100}% - 34px)`, top: -16, width: 68, height: 68, borderRadius: '50%', background: V.crema, border: `8px solid ${V.rosaO}`, boxShadow: '0 10px 24px rgba(0,0,0,.6)' }} />
        </div>
      </Abs>
      <Chispas t={t} t0={h.des} x={760} y={690} color={V.oroR} n={14} r={260} />
    </>
  )
}

const Cta = ({ t, h }) => {
  const q = pr(t, 0.05, 0.5, outB), env = t >= h.com + 0.8, txt = tipea('yara', t, h.com + 0.1, 9)
  const ab = pr(t, h.com - 0.2, 0.5, outB), ole = pr(t, h.ole - 0.1, 0.5, outB)
  const sel = Math.floor((t - h.cua) * 2.2) % 2, fin = t > h.com
  return (
    <>
      <Fondo t={t} ang={6} />
      <Abs x={0} y={370} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={100} c={V.crema}>¿Cuál te gusta <span style={{ color: V.oroR }}>más</span>?</T></Abs>
      {['yara', 'elixir'].map((k, i) => {
        const on = !fin ? sel === i : false, qq = pr(t, 0.15 + i * 0.15, 0.5, outB)
        return <Abs key={k} x={i ? 550 : 50} y={560 + (1 - qq) * 400} o={clamp(qq * 3)} s={on ? 1.05 : 0.95} r={i ? 2 : -2}><Foto k={k} h={440} glow={on ? V.rosaO : V.oroR} borde={on ? 14 : 8} /></Abs>
      })}
      <Abs x={0} y={1080} o={clamp(ab * 3)} s={0.9 + 0.1 * ab} style={{ width: 1080 }}>
        <div style={{ margin: '0 auto', width: 900, background: '#fff', borderRadius: 40, padding: '22px 34px', boxShadow: '0 24px 54px rgba(0,0,0,.6)' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 20, background: '#f4f4f4', borderRadius: 60, padding: '10px 26px', border: `3px solid ${V.rosaO}` }}>
            <T size={54} c="#111" style={{ flex: 1 }}>{env ? 'yara' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: V.rosaO }}>|</span>}</T>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: env ? V.rosaO : V.vino, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={38} c="#fff">{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={0} y={1290} o={clamp(ole * 3)} s={0.6 + 0.4 * ole} style={{ width: 1080, textAlign: 'center' }}><Chip size={50} bg={V.rosaO}>👃 TE LA PONEMOS A OLER</Chip></Abs>
      <Abs x={0} y={1385} o={clamp(ole * 3)} s={0.8 + 0.2 * ole} style={{ width: 1080, textAlign: 'center' }}><div style={{ display: 'inline-block', background: V.crema, borderRadius: 26, padding: '10px 30px' }}><img src={staticFile('regalos/logo.png')} style={{ width: 340, display: 'block' }} /></div></Abs>
      <Chispas t={t} t0={h.ole} x={540} y={1320} color={V.oroR} n={20} r={340} />
    </>
  )
}

const ESC = { duelo: Duelo, yara: YaraEsc, elixir: Elixir, nombre: Nombre, dia: Dia, cta: Cta }

/* ───────── marco: logo de la marca, cortina roja y subtítulos ───────── */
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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1500, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c={V.crema} style={{ whiteSpace: 'nowrap', background: 'rgba(11,7,8,.92)', border: `3px solid ${V.oroR}`, padding: '8px 24px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.55)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? V.rosaO : 'transparent', color: V.crema, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const SACUDE = ['eli', 'igu', 'olo', 'ped', 'ins', 'int', 'pag', 'des', 'ole']
export const Yaramp = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <TCtx.Provider value={t}>
      <AbsoluteFill style={{ overflow: 'hidden', background: V.neg }}>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 54, display: 'flex', gap: 8, zIndex: 50 }}>
          {E.map((x, i) => <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: 'rgba(255,243,223,.25)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: V.oroR }} /></div>)}
        </div>
        <div style={{ position: 'absolute', left: 60, top: 82, zIndex: 50, background: V.crema, borderRadius: 18, padding: '6px 16px', boxShadow: '0 8px 22px rgba(0,0,0,.5)' }}><img src={staticFile('regalos/logo.png')} style={{ width: 210, display: 'block' }} /></div>
        {E.map((x, i) => {
          const Sc = ESC[x.tipo]
          if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.45) return null
          const lt = t - x.s0, dur = x.s1 - x.s0
          const ent = pr(t, x.s0, 0.35, out3), sal = pr(t, x.s1 - 0.05, 0.3, io3)
          const sh = SACUDE.reduce((a, k) => (x.h[k] != null && t >= x.h[k] ? a + Math.exp(-(t - x.h[k]) * 9) : a), 0)
          const zoom = 1 + 0.07 * clamp(lt / dur) + (1 - ent) * 0.12 + sal * 0.1
          return <div key={i} style={{ position: 'absolute', inset: 0, opacity: 1 - sal, transform: `translate(${Math.sin(t * 90) * 9 * sh}px, ${Math.cos(t * 77) * 9 * sh}px) scale(${zoom}) rotate(${(1 - ent) * -1.5}deg)`, transformOrigin: '50% 45%', zIndex: 20 }}><Sc t={lt} h={Object.fromEntries(Object.entries(x.h).map(([k, v]) => [k, v - x.s0]))} /></div>
        })}
        {E.map((x, i) => {
          if (i === 0) return null
          const p = clamp((t - (x.s0 - 0.28)) / 0.55)
          if (p <= 0 || p >= 1) return null
          const e = io3(p)
          return <div key={'c' + i} style={{ position: 'absolute', top: -100, bottom: -100, left: -400 + e * 1900, width: 520, transform: 'skewX(-14deg)', zIndex: 45, background: `linear-gradient(90deg, ${V.oroR}, ${V.rosaO} 14%, ${V.vino} 20%, ${V.neg})`, boxShadow: `0 0 80px ${V.rosaO}aa` }} />
        })}
        <Subs t={t} fr={frases} />
      </AbsoluteFill>
    </TCtx.Provider>
  )
}
