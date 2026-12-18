// Diseño «fatiga» (Velvet House · por qué dejas de oler tu perfume): morado y coral con oro, medidores que se vacían,
// gráfica que cae, batería, personas que sí lo huelen, figura con puntos de pulso y tres trucos bloqueados.
// Tipos: gancho, no, nariz, otros, dosis, pulso, trucos. Usa el marco dinámico de Hawas (cámara, cortinas, chispas, temblor).
import React from 'react'
import { staticFile } from 'remotion'
import { hitos } from '../tiempos-fatiga.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Marco, T, Emo, Abs, Pill, Brillo, Chispas, Carta, C, DIDOT, rnd, tipea, FOTO } from './Hawas.jsx'

FOTO.khamrah = 'hawas/khamrah.jpg'
const MOR = '#2a1030', VIO = '#6b2a8a'
const Fondo = ({ t, ang = 0, palabra = 'AROMA', glow = C.cor }) => <Brillo t={t} c1={MOR} glow={glow} ang={ang} palabra={palabra} />

// Medidor vertical con rótulo
const Medidor = ({ x, y, w = 260, h = 520, nivel, color, titulo, emo, fin }) => (
  <Abs x={x} y={y}>
    <div style={{ width: w, textAlign: 'center' }}><Emo size={90}>{emo}</Emo><T size={38} c={C.crema} style={{ marginTop: 6, letterSpacing: 2 }}>{titulo}</T></div>
    <div style={{ marginTop: 18, marginLeft: w / 2 - 70, width: 140, height: h, borderRadius: 70, background: 'rgba(255,255,255,.1)', border: `4px solid ${color}`, position: 'relative', overflow: 'hidden', boxShadow: `0 0 36px ${color}66` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${clamp(nivel) * 100}%`, background: `linear-gradient(${color}, ${color}88)` }} />
    </div>
    <T size={44} c={color} style={{ marginTop: 14, width: w, textAlign: 'center' }}>{fin}</T>
  </Abs>
)

const Gancho = ({ t, h }) => {
  const seg = clamp((t - (h.ech + 0.2)) / (h.hue - h.ech - 0.2)), tiempo = Math.round(seg * 120)
  const cae = io3(clamp((t - (h.min - 0.4)) / (h.hue - h.min + 0.2)))
  const mm = String(Math.floor(tiempo / 60)).padStart(2, '0'), ss = String(tiempo % 60).padStart(2, '0')
  const q = pr(t, 0.1, 0.5, outB), dem = pr(t, h.dem, 0.4, outB), sie = pr(t, h.sie, 0.4, outB), tu = Math.max(0, 1 - cae)
  return (
    <>
      <Fondo t={t} />
      <Abs x={0} y={380} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center' }}><Pill size={44} bg={C.cor} c={C.crema}>🧴 TU PERFUME</Pill></Abs>
      <Medidor x={80} y={500} nivel={tu} color={tu > 0.2 ? C.oro : '#7a6a80'} titulo="TÚ" emo={tu > 0.12 ? '👃' : '😶'} fin={tu > 0.12 ? 'se siente' : 'nada'} />
      <Medidor x={740} y={500} nivel={dem > 0.2 ? 1 : 0} color={C.teal} titulo="LOS DEMÁS" emo="👥" fin={sie > 0.3 ? '😍 sí se siente' : ''} />
      <Abs x={410} y={640 + (1 - q) * 400} o={clamp(q * 3)} s={0.7 + 0.3 * q}><Carta k="khamrah" w={260} /></Abs>
      {t >= h.ech - 0.1 && Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.ech - i * 0.12) / 1.1); return d > 0 && d < 1 ? <Abs key={i} x={430 + (i % 3) * 70 + Math.sin(d * 8 + i) * 20} y={620 - d * 140} o={1 - d} s={0.6 + 0.6 * d}><Emo size={60}>💨</Emo></Abs> : null })}
      <Abs x={0} y={1030} o={clamp(pr(t, h.ech - 0.2, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(t, h.ech - 0.2, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}>
        <Pill size={70} bg={C.noche} c={tiempo >= 120 ? C.cor : C.oro} style={{ border: `4px solid ${tiempo >= 120 ? C.cor : C.oro}`, fontVariantNumeric: 'tabular-nums' }}>⏱ {mm}:{ss}</Pill>
      </Abs>
      {t >= h.hue && <Abs x={0} y={1180} o={clamp(pr(t, h.hue, 0.3, outB) * 3)} s={0.6 + 0.4 * pr(t, h.hue, 0.3, outB)} style={{ width: 1080, textAlign: 'center' }}><T size={52} c={C.crema} w={600}>…y ya no lo hueles</T></Abs>}
      <Chispas t={t} t0={h.sie} x={870} y={760} color={C.teal} n={12} r={200} />
    </>
  )
}

const No = ({ t, h }) => {
  const no = pr(t, h.no - 0.05, 0.35, outB), tit = pr(t, h.fat - 0.1, 0.5, outB), olf = pr(t, h.olf - 0.05, 0.5, outB)
  const salNo = pr(t, h.fat - 0.3, 0.3, io3)
  return (
    <>
      <Fondo t={t} ang={2} palabra="FATIGA" glow={C.oro} />
      {no > 0.01 && salNo < 0.99 && <Abs x={140} y={560} o={clamp(no * 3) * (1 - salNo)} s={(3 - 2 * no) * (1 - salNo * 0.4)} r={-9 * no}><div style={{ border: `22px solid ${C.cor}`, borderRadius: 40, padding: '10px 100px', background: 'rgba(7,5,10,.7)' }}><T f={DIDOT} size={340} c={C.cor}>NO</T></div></Abs>}
      <Abs x={0} y={420} o={clamp(pr(t, h.aca, 0.4, outB) * 3) * (1 - salNo)} style={{ width: 1080, textAlign: 'center' }}><T size={64} c={C.crema}>¿Se acabó? 🤔</T></Abs>
      {tit > 0.01 && <>
        <Abs x={190} y={400 + (1 - tit) * 300} o={clamp(tit * 3)} s={0.9 + 0.1 * tit}><div style={{ animation: 'none', transform: `rotate(${Math.sin(t * 3) * 3}deg)` }}><Emo size={330}>👃</Emo></div></Abs>
        <Abs x={640} y={430 - ((t * 60) % 120)} o={0.9}><Emo size={110}>😴</Emo></Abs>
        {['Z', 'z', 'Z'].map((z, i) => <Abs key={i} x={700 + i * 60} y={380 - i * 70 - ((t * 50 + i * 40) % 80)} o={0.8}><T f={DIDOT} size={90 - i * 14} c={C.oro}>{z}</T></Abs>)}
        <Abs x={0} y={860} style={{ width: 1080, textAlign: 'center' }} o={clamp(tit * 3)} s={0.7 + 0.3 * tit}><T f={DIDOT} size={150} c={C.oro} style={{ textShadow: `0 0 40px ${C.oro}88` }}>FATIGA</T></Abs>
        <Abs x={0} y={1030} style={{ width: 1080, textAlign: 'center' }} o={clamp(olf * 3)} s={0.7 + 0.3 * olf}><T f={DIDOT} size={150} c={C.crema}>OLFATIVA</T><div style={{ margin: '14px auto 0', width: 780 * olf, height: 10, borderRadius: 5, background: C.cor }} /></Abs>
      </>}
      <Chispas t={t} t0={h.no} x={540} y={760} color={C.cor} n={14} r={330} />
      <Chispas t={t} t0={h.olf} x={540} y={1090} n={18} r={360} />
    </>
  )
}

const Nariz = ({ t, h }) => {
  const g = clamp((t - (h.aco - 0.2)) / (h.avi - h.aco + 0.8)), campana = pr(t, h.avi, 0.4, outB)
  const bat = pr(t, h.aho, 0.4, outB), nivel = 1 - 0.78 * io3(clamp((t - h.aho) / (h.ene - h.aho + 0.5)))
  const pts = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return [90 + x * 900, 960 - (120 + 380 * Math.exp(-4.2 * x)) * 1] })
  const vis = Math.max(2, Math.floor(41 * g))
  return (
    <>
      <Fondo t={t} ang={3} palabra="NARIZ" glow={C.teal} />
      <Abs x={0} y={380} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={42} bg={C.crema}>👃 TU NARIZ SE ACOSTUMBRA</Pill></Abs>
      <Abs x={50} y={500} o={clamp(pr(t, 0.2, 0.5, outB) * 3)} s={0.85 + 0.15 * pr(t, 0.2, 0.5, outB)}>
        <div style={{ width: 980, height: 520, borderRadius: 40, background: 'rgba(7,5,10,.72)', border: `4px solid ${C.oro}55`, position: 'relative', boxShadow: '0 24px 54px rgba(0,0,0,.5)' }}>
          <svg width="980" height="520" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
            <line x1="60" y1="150" x2="940" y2="150" stroke={C.teal} strokeWidth="7" strokeDasharray="18 14" opacity={clamp(pr(t, h.sie - 0.2, 0.4) * 1)} />
            <polyline points={pts.slice(0, vis).map(([x, y]) => `${x - 50},${y - 500 + 50}`).join(' ')} fill="none" stroke={C.oro} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            {vis > 3 && <circle cx={pts[vis - 1][0] - 50} cy={pts[vis - 1][1] - 450} r="16" fill={C.oro} />}
          </svg>
          <T size={30} c={C.teal} style={{ position: 'absolute', left: 60, top: 100, opacity: clamp(pr(t, h.sie - 0.2, 0.4)) }}>EL PERFUME: siempre ahí</T>
          <T size={30} c={C.oro} style={{ position: 'absolute', left: 60, top: 30 }}>LO QUE SIENTES</T>
          <T size={28} c="rgba(255,243,228,.55)" w={500} style={{ position: 'absolute', right: 40, bottom: 18 }}>tiempo →</T>
        </div>
      </Abs>
      {campana > 0.01 && <Abs x={760} y={1060} o={clamp(campana * 3)} s={0.4 + 0.6 * campana} r={Math.sin(t * 25) * 10 * (1 - clamp((t - h.avi) / 0.8))}><div style={{ background: C.crema, borderRadius: 34, padding: '14px 30px', boxShadow: '0 16px 36px rgba(0,0,0,.5)' }}><Emo size={96}>🔕</Emo><T size={30} c={C.tinta} style={{ textAlign: 'center' }}>sin aviso</T></div></Abs>}
      {bat > 0.01 && <Abs x={80} y={1090} o={clamp(bat * 3)} s={0.7 + 0.3 * bat}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 460, height: 130, borderRadius: 28, border: `8px solid ${C.crema}`, position: 'relative', padding: 10 }}>
            <div style={{ width: `${nivel * 100}%`, height: '100%', borderRadius: 14, background: nivel > 0.4 ? C.teal : C.cor }} />
            <div style={{ position: 'absolute', right: -26, top: 36, width: 18, height: 40, borderRadius: 6, background: C.crema }} />
          </div>
          <T size={50} c={C.crema} style={{ width: 130 }}>{Math.round(nivel * 100)}%</T>
        </div>
        <T size={34} c={C.oro} style={{ marginTop: 10 }}>⚡ AHORRA ENERGÍA</T>
      </Abs>}
      <Chispas t={t} t0={h.ene} x={300} y={1150} color={C.teal} n={12} r={220} />
    </>
  )
}

const Otros = ({ t, h }) => {
  const gente = [['👩', 0, -1], ['👨', 1, -0.2], ['🧑', 2, 0.7], ['👵', 3, 1.4]]
  const nue = pr(t, h.nue - 0.1, 0.5, outB)
  const frases = ['¡Qué rico huele!', '¿Qué perfume es?', 'Huele increíble', '¡Dime cuál es!']
  return (
    <>
      <Fondo t={t} ang={4} palabra="NUEVO" glow={C.teal} />
      <Abs x={0} y={380} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={42} bg={C.teal} c={C.noche}>👥 LOS DEMÁS SÍ LO SIENTEN</Pill></Abs>
      {[0, 1, 2].map((i) => { const d = ((t * 0.5 + i / 3) % 1); return <div key={i} style={{ position: 'absolute', left: 540 - 130 - d * 380, top: 860 - 130 - d * 380, width: 260 + d * 760, height: 260 + d * 760, borderRadius: '50%', border: `5px solid ${C.oro}`, opacity: (1 - d) * 0.5 }} /> })}
      <Abs x={440} y={760} o={clamp(pr(t, 0.1, 0.4, outB) * 3)}><div style={{ width: 200, height: 200, borderRadius: '50%', background: `linear-gradient(${C.oro}, ${C.oroO})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${C.oro}99` }}><Emo size={120}>🙂</Emo></div></Abs>
      {gente.map(([e, i, ang]) => {
        const t0 = [h.dem, h.sig, h.sig + 0.35, h.nue - 0.2][i], q = pr(t, t0, 0.5, outB)
        const x = 540 + Math.cos(Math.PI * (0.2 + i * 0.2 + (i > 1 ? 0.0 : 0))) * 0, cx = [170, 760, 170, 760][i], cy = [560, 560, 1010, 1010][i]
        return t >= t0 - 0.05 ? <Abs key={i} x={cx} y={cy + (1 - q) * 200} o={clamp(q * 3)} s={0.5 + 0.5 * q} r={(i % 2 ? 1 : -1) * 4}>
          <div style={{ width: 150, height: 150, borderRadius: '50%', background: C.crema, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 30px rgba(0,0,0,.45)' }}><Emo size={96}>{e}</Emo></div>
          <div style={{ position: 'absolute', left: i % 2 ? -250 : 80, top: -40, background: '#fff', borderRadius: 26, padding: '10px 20px', width: 240, transform: `scale(${pr(t, t0 + 0.25, 0.35, outB)})`, boxShadow: '0 12px 26px rgba(0,0,0,.45)' }}><T size={28} c={C.tinta}>😍 {frases[i]}</T></div>
        </Abs> : null
      })}
      <Abs x={0} y={1240} o={clamp(nue * 3)} s={0.5 + 0.5 * nue} r={-3} style={{ width: 1080, textAlign: 'center' }}><Pill size={62} bg={C.oro}>✨ PARA ELLAS ES NUEVO</Pill></Abs>
      <Chispas t={t} t0={h.nue} x={540} y={1280} n={18} r={330} />
    </>
  )
}

const Dosis = ({ t, h }) => {
  const rociadas = [0, 1, 2, 3].map((k) => pr(t, h.ech + k * 0.32, 0.3, outB))
  const nivel = clamp((t - h.ech) / (h.pas - h.ech + 0.5)), rojo = pr(t, h.pas + 0.3, 0.4, outB), dos = pr(t, h.dos - 0.1, 0.4, outB)
  return (
    <>
      <Fondo t={t} ang={5} palabra="DOSIS" glow={C.cor} />
      <Abs x={0} y={380} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={42} bg={C.cor} c={C.crema}>🚫 NO TE ECHES MÁS</Pill></Abs>
      <Abs x={90} y={520} o={clamp(pr(t, 0.15, 0.5, outB) * 3)} r={-3}><Carta k="khamrah" w={380} glow={C.cor} borde={rojo > 0.5 ? 8 : 0} /></Abs>
      {rociadas.map((q, i) => q > 0.01 && q < 1 ? <Abs key={i} x={470 + q * 60} y={560 + i * 60} o={1 - q * 0.6} s={0.7 + q * 0.7}><Emo size={80}>💨</Emo></Abs> : null)}
      {rociadas.map((q, i) => t >= h.ech + i * 0.32 ? <Abs key={'c' + i} x={540 + i * 110} y={900 - (i % 2) * 70} s={0.4 + 0.6 * q}><div style={{ width: 96, height: 96, borderRadius: '50%', background: i > 2 ? C.cor : C.oro, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `5px solid ${C.crema}` }}><T size={46} c={C.tinta}>×{i + 1}</T></div></Abs> : null)}
      <Abs x={90} y={1060}>
        <div style={{ width: 900, height: 80, borderRadius: 40, background: 'rgba(255,255,255,.12)', border: `4px solid ${C.crema}`, overflow: 'hidden' }}>
          <div style={{ width: `${nivel * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.teal}, ${C.oro} 55%, ${C.cor})` }} />
        </div>
        <T size={34} c={C.crema} style={{ marginTop: 10 }}>DOSIS</T>
      </Abs>
      {dos > 0.01 && <Abs x={220} y={1200} o={clamp(dos * 3)} s={0.4 + 0.6 * dos} r={-6}><div style={{ border: `14px solid ${C.cor}`, borderRadius: 24, padding: '6px 40px', background: 'rgba(7,5,10,.85)' }}><T size={80} c={C.cor} style={{ letterSpacing: 4 }}>¡DEMASIADO!</T></div></Abs>}
      <Chispas t={t} t0={h.dos} x={540} y={1250} color={C.cor} n={16} r={300} />
    </>
  )
}

const Pulso = ({ t, h }) => {
  const pun = [[h.cue, 300, 215, 'CUELLO', 560, 480], [h.mun, 70, 640, 'MUÑECAS', 90, 1160], [h.mun + 0.25, 530, 640, null, 0, 0]]
  const lat = 1 + 0.12 * Math.max(0, Math.sin(t * 7))
  return (
    <>
      <Fondo t={t} ang={6} palabra="PULSO" glow={C.cor} />
      <Abs x={0} y={380} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={42} bg={C.oro}>MEJOR EN PUNTOS DE PULSO</Pill></Abs>
      <Abs x={240} y={470} o={clamp(pr(t, 0.1, 0.5, outB) * 3)} s={0.9 + 0.1 * pr(t, 0.1, 0.5, outB)}>
        <svg width="600" height="800" viewBox="0 0 600 800" style={{ overflow: 'visible' }}>
          <g fill="#3a1840" stroke={C.oro} strokeWidth="5" strokeLinejoin="round">
            <circle cx="300" cy="110" r="72" />
            <rect x="268" y="170" width="64" height="56" rx="12" />
            <path d="M120 270 Q300 215 480 270 L520 650 L440 650 L430 400 L420 740 L180 740 L170 400 L160 650 L80 650 Z" />
            <circle cx="70" cy="690" r="40" /><circle cx="530" cy="690" r="40" />
          </g>
          {pun.map(([t0, x, y], i) => t >= t0 ? <g key={i}>
            <circle cx={x} cy={y} r="16" fill={C.cor} transform={`translate(${x} ${y}) scale(${lat}) translate(${-x} ${-y})`} />
            {[0, 1].map((k) => { const d = ((t - t0) * 0.9 + k * 0.5) % 1; return <circle key={k} cx={x} cy={y} r={16 + d * 70} fill="none" stroke={C.cor} strokeWidth="5" opacity={1 - d} /> })}
          </g> : null)}
        </svg>
      </Abs>
      <Abs x={640} y={480} o={clamp(pr(t, h.cue, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.cue, 0.4, outB)}><Pill size={46} bg={C.crema}>CUELLO 💫</Pill></Abs>
      <Abs x={640} y={1100} o={clamp(pr(t, h.mun, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.mun, 0.4, outB)}><Pill size={46} bg={C.crema}>MUÑECAS 💫</Pill></Abs>
      <Abs x={110} y={1260} o={clamp(pr(t, h.pul, 0.4, outB) * 3)} s={lat * (0.6 + 0.4 * pr(t, h.pul, 0.4, outB))}><Emo size={110}>❤️</Emo></Abs>
      <Abs x={300} y={1280} o={clamp(pr(t, h.con, 0.4, outB) * 3)} s={0.6 + 0.4 * pr(t, h.con, 0.4, outB)}><Pill size={40} bg={C.teal} c={C.noche}>✓ SIGUE AHÍ</Pill></Abs>
      <Chispas t={t} t0={h.cue} x={540} y={680} n={10} r={160} />
    </>
  )
}

const Trucos = ({ t, h }) => {
  const q = pr(t, h.com - 0.2, 0.5, outB), env = t >= h.dur + 0.4, txt = tipea('duración', t, h.com + 0.1, 9)
  const ab = pr(t, h.dure - 0.1, 0.5, outB)
  return (
    <>
      <Fondo t={t} ang={7} palabra="TRUCOS" glow={C.oro} />
      <Abs x={70} y={370} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '28px 34px', boxShadow: '0 24px 54px rgba(0,0,0,.5)' }}>
          <T size={28} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '12px 26px', border: `3px solid ${C.oro}` }}>
            <T size={58} c="#111" style={{ flex: 1 }}>{env ? 'duración' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.oroO }}>|</span>}</T>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: env ? C.teal : C.oro, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.dur + 0.7 ? 1.2 : 1})` }}><T size={42} c={C.tinta}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      {[0, 1, 2].map((i) => {
        const t0 = h.tru - 0.2 + i * 0.28, qq = pr(t, t0, 0.5, outB), abre = ab > 0.01 ? pr(t, h.dure + i * 0.15, 0.4, outB) : 0
        return t >= t0 ? <Abs key={i} x={90} y={640 + i * 170 + (1 - qq) * 300} o={clamp(qq * 3)} s={0.8 + 0.2 * qq} r={(i - 1) * 1.5}>
          <div style={{ width: 900, height: 140, borderRadius: 34, background: abre > 0.5 ? C.oro : 'rgba(255,243,228,.12)', border: `4px solid ${C.oro}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px', boxShadow: abre > 0.5 ? `0 0 50px ${C.oro}99` : 'none' }}>
            <Emo size={72}>{abre > 0.5 ? '🔓' : '🔒'}</Emo>
            <T size={56} c={abre > 0.5 ? C.tinta : C.crema} style={{ flex: 1 }}>TRUCO {i + 1}</T>
            <T size={44} c={abre > 0.5 ? C.tinta : C.oro}>{abre > 0.5 ? '✓' : '???'}</T>
          </div>
        </Abs> : null
      })}
      <Abs x={0} y={1200} o={clamp(ab * 3)} s={0.6 + 0.4 * ab} style={{ width: 1080, textAlign: 'center' }}><Pill size={52} bg={C.oro}>PARA QUE DURE MÁS 🕐</Pill></Abs>
      <Abs x={0} y={1320} o={clamp(ab * 3)} style={{ width: 1080, textAlign: 'center' }}><T f={DIDOT} size={46} c={C.oro} style={{ letterSpacing: 3 }}>velvethouse.com.co</T></Abs>
      <Chispas t={t} t0={h.dure} x={540} y={1250} n={20} r={340} />
    </>
  )
}

const ESC = { gancho: Gancho, no: No, nariz: Nariz, otros: Otros, dosis: Dosis, pulso: Pulso, trucos: Trucos }
export const Fatiga = (props) => <Marco {...props} ESC={ESC} hitos={hitos} />
