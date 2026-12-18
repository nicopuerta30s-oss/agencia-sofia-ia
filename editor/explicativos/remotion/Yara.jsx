// Diseño «yara» (Velvet House · Yara o Yara Elixir): versus en rosa claro con dorado rosa. Los dos frascos chocan, se comparan con barras,
// una lupa lee el nombre en el medallón y un deslizador va de «delicada» a «marcada». Usa el marco dinámico de Hawas en versión clara.
// Tipos: duelo, yara, elixir, nombre, dia, cta.
import React from 'react'
import { staticFile } from 'remotion'
import { hitos } from '../tiempos-yara.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Marco, TCtx, T, Emo, Abs, Pill, Chispas, C, DIDOT, rnd, tipea } from './Hawas.jsx'

const V = { vino: '#4a0b22', rosa: '#ff7aa2', rosaO: '#a0334f', oroR: '#c97b84', crema: '#fff6f0', fondo1: '#fff1f4', fondo2: '#f6bfd0' }
const FOTOS = { yara: ['hawas/yara.jpg', 0.75], elixir: ['hawas/yara-elixir.png', 1] }

// Fondo claro con corazones y puntos que flotan
const Fondo = ({ t, ang = 0, glow = V.rosa }) => (
  <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 35%, ${V.fondo1}, ${V.fondo2} 85%)` }}>
    <div style={{ position: 'absolute', left: -300, top: 200, width: 1700, height: 1700, borderRadius: '50%', background: `radial-gradient(circle, ${glow}33, transparent 60%)`, transform: `translate(${Math.sin(t * 0.4 + ang) * 50}px, ${Math.cos(t * 0.3 + ang) * 50}px)` }} />
    <div style={{ position: 'absolute', left: -100 - ((t * 30) % 600), top: 980, whiteSpace: 'nowrap', fontFamily: DIDOT, fontSize: 480, color: 'transparent', WebkitTextStroke: `3px ${V.rosaO}`, opacity: 0.07, letterSpacing: 8 }}>YARA YARA YARA</div>
    {Array.from({ length: 16 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1040, top: ((rnd(i, 2) * 1920 - t * (20 + rnd(i, 3) * 30)) % 1920 + 1920) % 1920, opacity: 0.35, fontSize: 30 + rnd(i, 4) * 40 }}><Emo size={30 + rnd(i, 4) * 40}>{i % 3 ? '✦' : '♡'}</Emo></div>)}
  </div>
)

// Foto real en tarjeta (la altura sale de la proporción de cada foto)
const Foto = ({ k, h = 520, glow = V.oroR, borde = 0, extra, style }) => {
  const t = React.useContext(TCtx), [src, ratio] = FOTOS[k], w = h * ratio, sd = k.length * 1.9
  const barrido = ((t * 0.45 + sd * 0.1) % 1.8) - 0.4
  return (
    <div style={{ transform: `translateY(${Math.sin(t * 1.9 + sd) * 9}px) rotate(${Math.sin(t * 1.3 + sd) * 0.8}deg)`, ...style }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 34, overflow: 'hidden', background: '#fff', border: borde ? `${borde}px solid ${glow}` : 'none', boxShadow: `0 22px 48px rgba(74,11,34,.35), 0 0 ${borde ? 46 : 12}px ${glow}${borde ? '' : '66'}` }}>
        <div style={{ position: 'absolute', inset: 0, background: `url(${staticFile(src)}) center / cover no-repeat` }} />
        <div style={{ position: 'absolute', top: -h * 0.2, bottom: -h * 0.2, left: `${barrido * 100}%`, width: '22%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.8), transparent)', transform: 'skewX(-18deg)', mixBlendMode: 'soft-light' }} />
        {extra}
      </div>
    </div>
  )
}
const Chip = ({ children, bg = V.vino, c = V.crema, size = 40, style }) => <Pill size={size} bg={bg} c={c} style={{ ...style }}>{children}</Pill>
const Estela = ({ t, t0, x, y, color, amp = 30, alto = 300, i = 0 }) => {
  const q = clamp((t - t0) / 0.6)
  if (q <= 0) return null
  const pts = Array.from({ length: 26 }, (_, k) => `${x + Math.sin(k * 0.5 - t * 4 + i) * amp * (0.3 + k / 26)},${y - (k / 25) * alto * out3(q)}`).join(' ')
  return <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible', opacity: 0.9 * q }}><polyline points={pts} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" /></svg>
}

const Duelo = ({ t, h }) => {
  const q1 = pr(t, h.yar - 0.1, 0.55, outB), q2 = pr(t, h.eli - 0.2, 0.45, outB), vs = pr(t, h.eli + 0.1, 0.4, outB)
  const gem = pr(t, h.igu - 0.1, 0.4, outB), olo = pr(t, h.olo - 0.1, 0.5, outB), fra = pr(t, h.fra, 0.4, outB)
  const choque = Math.exp(-Math.max(0, t - h.eli - 0.1) * 6)
  return (
    <>
      <Fondo t={t} />
      <Abs x={0} y={390} style={{ width: 1080, textAlign: 'center' }}>
        <T f={DIDOT} size={104} c={V.vino}>
          <span style={{ display: 'inline-block', opacity: clamp(q1 * 3), transform: `translateX(${(1 - q1) * -300}px)` }}>¿Yara </span>
          <span style={{ display: 'inline-block', fontSize: 60, color: V.rosaO, opacity: clamp(pr(t, h.yar + 0.35, 0.3) * 3) }}> o </span>
          <span style={{ display: 'inline-block', color: V.rosaO, opacity: clamp(q2 * 3), transform: `translateX(${(1 - q2) * 300}px)` }}> Elixir?</span>
        </T>
      </Abs>
      <Abs x={50 + (1 - q1) * -500 + choque * 30} y={650} o={clamp(q1 * 3)} r={-3 + choque * -4}><Foto k="yara" h={520} /></Abs>
      <Abs x={470 + (1 - q2) * 500 - choque * 30} y={650} o={clamp(q2 * 3)} r={3 + choque * 4}><Foto k="elixir" h={520} /></Abs>
      {vs > 0.01 && <Abs x={430} y={820} o={clamp(vs * 3)} s={0.4 + 0.6 * vs}><div style={{ width: 220, height: 220, borderRadius: '50%', background: `linear-gradient(${V.rosaO}, ${V.vino})`, border: `10px solid ${V.crema}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(74,11,34,.55)' }}><T f={DIDOT} size={100} c={V.crema}>VS</T></div></Abs>}
      <Chispas t={t} t0={h.eli + 0.1} x={540} y={930} color={V.rosa} n={16} r={300} />
      <Abs x={0} y={1230} o={clamp(fra * 3) * (1 - olo)} s={0.7 + 0.3 * fra} style={{ width: 1080, textAlign: 'center' }}><Chip size={46}>{gem > 0.3 ? '≈ CASI GEMELAS' : '🧴 LOS FRASCOS'}</Chip></Abs>
      <Estela t={t} t0={h.olo} x={250} y={650} color={V.rosa} i={0} />
      <Estela t={t} t0={h.olo + 0.12} x={720} y={650} color={V.rosaO} i={3} />
      <Abs x={0} y={1230} o={clamp(olo * 3)} s={0.6 + 0.4 * olo} style={{ width: 1080, textAlign: 'center' }}><Chip size={52} bg={V.rosaO}>≠ PERO EL OLOR NO</Chip></Abs>
    </>
  )
}

const YaraEsc = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), ped = pr(t, h.ped - 0.1, 0.5, outB), lat = pr(t, h.lat, 0.4, outB)
  const ing = [['☁️', 'SUAVE', h.sua, '#ffd9e6'], ['🍦', 'CREMOSA', h.cre, '#fff0c9'], ['🍬', 'DULCE', h.dul, V.rosa]]
  const ins = pr(t, h.ins - 0.05, 0.4, outB), n = Math.round(12400 * clamp((t - h.ins) / 0.9))
  return (
    <>
      <Fondo t={t} ang={2} />
      <Abs x={60} y={380 + (1 - q) * 400} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={-3}><Foto k="yara" h={640} /></Abs>
      <Abs x={560} y={380} o={clamp(ped * 3)} s={0.6 + 0.4 * ped}><Chip size={36} bg={V.vino}>🔥 DE LAS MÁS PEDIDAS</Chip></Abs>
      <Abs x={560} y={460} o={clamp(lat * 3)} s={0.6 + 0.4 * lat}><Chip size={36} bg={V.crema} c={V.vino} style={{ border: `3px solid ${V.vino}` }}>LATTAFA</Chip></Abs>
      {ing.map(([e, n2, t0, col], i) => {
        const qq = pr(t, t0 - 0.05, 0.5, outB)
        return t >= t0 - 0.1 ? <Abs key={i} x={590 + (i % 2) * 40} y={580 + i * 210} o={clamp(qq * 3)} s={0.4 + 0.6 * qq} r={(i - 1) * 4}>
          <div style={{ width: 400, height: 170, borderRadius: 85, background: col, display: 'flex', alignItems: 'center', gap: 20, padding: '0 36px', boxShadow: '0 16px 36px rgba(74,11,34,.3)' }}><Emo size={84}>{e}</Emo><T size={46} c={V.vino}>{n2}</T></div>
        </Abs> : null
      })}
      {ins > 0.01 && <Abs x={60} y={1100} o={clamp(ins * 3)} s={0.6 + 0.4 * ins} style={{ width: 960, textAlign: 'center' }}><Chip size={56} bg={V.rosaO}>⚡ GUSTA AL INSTANTE</Chip>
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center' }}><Emo size={80}>❤️</Emo><T size={70} c={V.vino}>{n.toLocaleString('es-CO')}</T></div></Abs>}
      <Chispas t={t} t0={h.ped + 0.15} x={680} y={420} color={V.rosaO} n={12} r={200} />
      <Chispas t={t} t0={h.ins} x={540} y={1150} color={V.rosa} n={18} r={320} />
    </>
  )
}

const Elixir = ({ t, h }) => {
  const q = pr(t, 0.05, 0.6, outB), par = pr(t, h.par - 0.1, 0.4, outB), pro = pr(t, h.pro - 0.1, 0.8, out3), int = pr(t, h.int - 0.3, 0.8, out3)
  const barras = [['PROFUNDIDAD', 0.5, 0.92, pro], ['INTENSIDAD', 0.58, 0.96, int]]
  return (
    <>
      <Fondo t={t} ang={3} glow={V.oroR} />
      <Abs x={190} y={370 + (1 - q) * 400} o={clamp(q * 3)} s={0.7 + 0.3 * q} r={(1 - q) * 6}><Foto k="elixir" h={600} glow={V.oroR} borde={8} /></Abs>
      <Abs x={0} y={340} o={clamp(pr(t, h.eli, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={44} bg={V.oroR} c="#fff">✨ YARA ELIXIR</Chip></Abs>
      <Abs x={30} y={720} o={clamp(par * 3)} s={0.5 + 0.5 * par} r={-8}><Chip size={34} bg={V.crema} c={V.vino}>frasco parecido</Chip></Abs>
      <Abs x={730} y={620} o={clamp(pr(t, h.per, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.per, 0.4, outB)} r={7}><Chip size={34} bg={V.vino}>otro perfil</Chip></Abs>
      {barras.map(([n, a, b, g], i) => (
        <Abs key={n} x={90} y={1050 + i * 150}>
          <T size={32} c={V.vino} style={{ marginBottom: 8, letterSpacing: 2 }}>{n}</T>
          <div style={{ width: 900, height: 44, borderRadius: 22, background: 'rgba(74,11,34,.12)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${a * 100 * clamp(g * 1.4)}%`, borderRadius: 22, background: '#ff9fbb' }} />
            <div style={{ position: 'absolute', left: 0, top: 14, bottom: 0, width: `${b * 100 * g}%`, borderRadius: 22, background: `linear-gradient(90deg, ${V.oroR}, ${V.rosaO})` }} />
          </div>
        </Abs>
      ))}
      <Abs x={90} y={1360} style={{ width: 900 }} o={clamp(pro * 3)}><T size={28} c={V.vino} w={500}><span style={{ color: '#e66a93' }}>●</span> Yara &nbsp;&nbsp; <span style={{ color: V.rosaO }}>●</span> Yara Elixir</T></Abs>
      <Chispas t={t} t0={h.int} x={800} y={1180} color={V.rosaO} n={16} r={240} />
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
      <Abs x={60} y={450 + (1 - del) * 400} o={clamp(del * 3)} s={0.7 + 0.3 * del} r={-3}><Foto k="yara" h={480} /></Abs>
      <Abs x={470} y={450 + (1 - mar) * 400} o={clamp(mar * 3)} s={0.7 + 0.3 * mar} r={3}>
        {des > 0.1 && <div style={{ position: 'absolute', left: -60, right: -60, top: -80, height: 900, background: `linear-gradient(rgba(255,255,255,.65), transparent)`, clipPath: 'polygon(35% 0, 65% 0, 100% 100%, 0 100%)', opacity: des * 0.9 }} />}
        <Foto k="elixir" h={480} glow={V.oroR} borde={des > 0.5 ? 8 : 0} />
      </Abs>
      <Abs x={50} y={370} o={clamp(del * 3)} s={0.6 + 0.4 * del}><Chip size={36} bg="#ffd9e6" c={V.vino}>☀️ TODOS LOS DÍAS</Chip></Abs>
      <Abs x={560} y={370} o={clamp(mar * 3)} s={0.6 + 0.4 * mar}><Chip size={36} bg={V.vino}>✨ PARA DESTACAR</Chip></Abs>
      <Abs x={60} y={1010} o={clamp(del * 3)} s={0.6 + 0.4 * del}><Chip size={50} bg="#ffb8cc" c={V.vino}>DELICADA</Chip></Abs>
      <Abs x={560} y={1010} o={clamp(mar * 3)} s={0.6 + 0.4 * mar}><Chip size={50} bg={V.rosaO} c="#fff">MARCADA</Chip></Abs>
      <Abs x={90} y={1190} o={clamp(del * 3)}>
        <div style={{ width: 900, height: 36, borderRadius: 18, background: `linear-gradient(90deg, #ffb8cc, ${V.rosaO})`, position: 'relative' }}>
          <div style={{ position: 'absolute', left: `calc(${knob * 100}% - 34px)`, top: -16, width: 68, height: 68, borderRadius: '50%', background: V.crema, border: `8px solid ${V.vino}`, boxShadow: '0 10px 24px rgba(74,11,34,.4)' }} />
        </div>
      </Abs>
      {Array.from({ length: 8 }, (_, i) => { const d = clamp((t - h.des - i * 0.05) / 0.9); return d > 0 && d < 1 ? <Abs key={i} x={700 + Math.cos(i) * 200 * d} y={640 + Math.sin(i * 2) * 200 * d} o={1 - d} s={0.8}><Emo size={50}>✨</Emo></Abs> : null })}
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
      <Abs x={0} y={380} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={100} c={V.vino}>¿Cuál te gusta más?</T></Abs>
      {['yara', 'elixir'].map((k, i) => {
        const on = !fin ? sel === i : false, qq = pr(t, 0.15 + i * 0.15, 0.5, outB)
        return <Abs key={k} x={i ? 550 : 50} y={560 + (1 - qq) * 400} o={clamp(qq * 3)} s={on ? 1.05 : 0.95} r={i ? 2 : -2}><Foto k={k} h={i ? 440 : 440} glow={V.rosaO} borde={on ? 8 : 0} /></Abs>
      })}
      <Abs x={0} y={1080} o={clamp(ab * 3)} s={0.9 + 0.1 * ab} style={{ width: 1080 }}>
        <div style={{ margin: '0 auto', width: 900, background: '#fff', borderRadius: 40, padding: '22px 34px', boxShadow: '0 24px 54px rgba(74,11,34,.35)' }}>
          <T size={26} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 20, background: '#f4f4f4', borderRadius: 60, padding: '10px 26px', border: `3px solid ${V.rosaO}` }}>
            <T size={54} c="#111" style={{ flex: 1 }}>{env ? 'yara' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: V.rosaO }}>|</span>}</T>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: env ? V.vino : V.rosa, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={38} c="#fff">{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      <Abs x={0} y={1290} o={clamp(ole * 3)} s={0.6 + 0.4 * ole} style={{ width: 1080, textAlign: 'center' }}><Chip size={50} bg={V.vino}>👃 TE LA PONEMOS A OLER</Chip></Abs>
      <Abs x={0} y={1385} o={clamp(ole * 3)} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={44} c={V.rosaO} style={{ letterSpacing: 3 }}>velvethouse.com.co</T></Abs>
      <Chispas t={t} t0={h.ole} x={540} y={1320} color={V.rosa} n={20} r={340} />
    </>
  )
}

const ESC = { duelo: Duelo, yara: YaraEsc, elixir: Elixir, nombre: Nombre, dia: Dia, cta: Cta }
export const Yara = (props) => <Marco {...props} ESC={ESC} hitos={hitos} claro />
