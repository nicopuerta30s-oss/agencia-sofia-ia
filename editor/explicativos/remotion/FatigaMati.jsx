// Diseño «fatigamati» (Santa Mati · fatiga olfativa): crema, dorado y negro con el logo de la marca. Anillo de olfato que se vacía, sello NO,
// señal que decae + batería, personas que sí huelen, dosis, puntos de pulso, carrusel que reinicia la nariz y trucos bloqueados.
// Tipos: gancho, no, nariz, otros, dosis, pulso, giro, trucos.
import React from 'react'
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-fatigamati.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { TCtx, T, Emo, Abs, Pill, Chispas, DIDOT, rnd, tipea } from './Hawas.jsx'
import { useFuentes } from './Tomas.jsx'

const FPS = 30
const K = { cre: '#f8eedd', cre2: '#eadbc2', neg: '#14100c', oro: '#c9973a', oro2: '#8a6420', oro3: '#f0d078', rojo: '#a3182c', ver: '#2f8f5a', gris: '#b9ab94' }
const FOT = { b1: 'combo/b1.jpg', b2: 'combo/b2.jpg', b4: 'combo/b4.jpg' }

const Fondo = ({ t, ang = 0, palabra = 'AROMA', glow = K.oro }) => (
  <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 30%, #fffaf0, ${K.cre} 55%, ${K.cre2})` }}>
    <div style={{ position: 'absolute', left: -300, top: 150, width: 1700, height: 1700, borderRadius: '50%', background: `radial-gradient(circle, ${glow}33, transparent 60%)`, transform: `translate(${Math.sin(t * 0.4 + ang) * 60}px, ${Math.cos(t * 0.3 + ang) * 60}px)` }} />
    <div style={{ position: 'absolute', left: -100 - ((t * 34) % 700), top: 980, whiteSpace: 'nowrap', fontFamily: DIDOT, fontSize: 480, color: 'transparent', WebkitTextStroke: `3px ${K.oro}`, opacity: 0.12, letterSpacing: 8 }}>{palabra} {palabra}</div>
    <div style={{ position: 'absolute', top: -200, bottom: -200, left: -300 + ((t * 120 + ang * 200) % 1800), width: 160, transform: 'skewX(-18deg)', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent)' }} />
    {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1080, top: ((rnd(i, 2) * 1920 - t * (16 + rnd(i, 3) * 30)) % 1920 + 1920) % 1920, width: 5 + rnd(i, 4) * 8, height: 5 + rnd(i, 4) * 8, borderRadius: '50%', background: K.oro, opacity: 0.25 + rnd(i, 5) * 0.4 }} />)}
  </div>
)
const Chip = ({ children, bg = K.neg, c = K.oro3, size = 40, style }) => <Pill size={size} bg={bg} c={c} style={{ border: `3px solid ${K.oro}`, boxShadow: '0 12px 26px rgba(80,50,10,.35)', ...style }}>{children}</Pill>
const Carta = ({ k, w = 300, borde = 8, glow = K.oro, style }) => {
  const t = React.useContext(TCtx), sd = k.length * 1.7 + w * 0.01, h = w / 0.75
  const barrido = ((t * 0.45 + sd * 0.13) % 1.8) - 0.4
  return (
    <div style={{ transform: `translateY(${Math.sin(t * 1.9 + sd) * 8}px) rotate(${Math.sin(t * 1.3 + sd) * 0.8}deg)`, ...style }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 28, overflow: 'hidden', border: `${borde}px solid ${glow}`, background: K.neg, boxShadow: '0 22px 48px rgba(80,50,10,.45)' }}>
        <div style={{ position: 'absolute', inset: 0, background: `url(${staticFile(FOT[k])}) center / cover no-repeat` }} />
        <div style={{ position: 'absolute', top: -h * 0.2, bottom: -h * 0.2, left: `${barrido * 100}%`, width: '22%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', transform: 'skewX(-18deg)', mixBlendMode: 'soft-light' }} />
      </div>
    </div>
  )
}

// Anillo de olfato: se vacía con el tiempo
const Anillo = ({ x, y, r = 230, nivel, color, titulo, emo }) => {
  const C2 = 2 * Math.PI * r
  return (
    <Abs x={x - r - 30} y={y - r - 30}>
      <svg width={(r + 30) * 2} height={(r + 30) * 2} style={{ overflow: 'visible' }}>
        <circle cx={r + 30} cy={r + 30} r={r} fill="rgba(20,16,12,.06)" stroke="rgba(20,16,12,.16)" strokeWidth="34" />
        <circle cx={r + 30} cy={r + 30} r={r} fill="none" stroke={color} strokeWidth="34" strokeLinecap="round" strokeDasharray={`${C2 * clamp(nivel)} ${C2}`} transform={`rotate(-90 ${r + 30} ${r + 30})`} />
      </svg>
      <div style={{ position: 'absolute', left: 0, top: r - 70, width: (r + 30) * 2, textAlign: 'center' }}><Emo size={150}>{emo}</Emo><T size={40} c={K.neg} style={{ marginTop: 14, letterSpacing: 3 }}>{titulo}</T></div>
    </Abs>
  )
}

const Gancho = ({ t, h }) => {
  const seg = clamp((t - (h.ech + 0.2)) / (h.hue - h.ech - 0.2)), tiempo = Math.round(seg * 120)
  const cae = io3(clamp((t - (h.min - 0.4)) / (h.hue - h.min + 0.2)))
  const mm = String(Math.floor(tiempo / 60)).padStart(2, '0'), ss = String(tiempo % 60).padStart(2, '0')
  const q = pr(t, 0.1, 0.5, outB), tu = Math.max(0, 1 - cae)
  return (
    <>
      <Fondo t={t} />
      <Abs x={0} y={370} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center' }}><Chip size={44}>🧴 TE ECHAS PERFUME</Chip></Abs>
      <Abs x={0} y={0} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, height: 1000, transformOrigin: '540px 850px' }}><Anillo x={540} y={850} nivel={tu} color={tu > 0.2 ? K.oro : K.gris} titulo={tu > 0.12 ? 'SE SIENTE' : 'NADA'} emo={tu > 0.12 ? '👃' : '😶'} /></Abs>
      <Abs x={90} y={560 + (1 - q) * 300} o={clamp(q * 3)} r={-6}><Carta k="b1" w={190} borde={6} /></Abs>
      {t >= h.ech - 0.1 && Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.ech - i * 0.12) / 1.1); return d > 0 && d < 1 ? <Abs key={i} x={260 + (i % 3) * 60 + Math.sin(d * 8 + i) * 20} y={620 - d * 150} o={1 - d} s={0.6 + 0.6 * d}><Emo size={60}>💨</Emo></Abs> : null })}
      <Abs x={0} y={1190} o={clamp(pr(t, h.ech - 0.2, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(t, h.ech - 0.2, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}>
        <Pill size={72} bg={K.neg} c={tiempo >= 120 ? '#ff5a6e' : K.oro3} style={{ border: `4px solid ${tiempo >= 120 ? K.rojo : K.oro}`, fontVariantNumeric: 'tabular-nums' }}>⏱ {mm}:{ss}</Pill>
      </Abs>
      {t >= h.hue && <Abs x={0} y={1330} o={clamp(pr(t, h.hue, 0.3, outB) * 3)} s={0.6 + 0.4 * pr(t, h.hue, 0.3, outB)} style={{ width: 1080, textAlign: 'center' }}><T size={54} c={K.neg} w={600}>…y ya no lo hueles</T></Abs>}
    </>
  )
}

const No = ({ t, h }) => {
  const no = pr(t, h.no - 0.05, 0.35, outB), tit = pr(t, h.fat - 0.1, 0.5, outB), olf = pr(t, h.olf - 0.05, 0.5, outB)
  const salNo = pr(t, h.fat - 0.3, 0.3, io3)
  return (
    <>
      <Fondo t={t} ang={2} palabra="FATIGA" />
      {no > 0.01 && salNo < 0.99 && <Abs x={150} y={560} o={clamp(no * 3) * (1 - salNo)} s={(3 - 2 * no) * (1 - salNo * 0.4)} r={-9 * no}><div style={{ border: `22px solid ${K.rojo}`, borderRadius: 40, padding: '10px 100px', background: 'rgba(248,238,221,.85)' }}><T f={DIDOT} size={340} c={K.rojo}>NO</T></div></Abs>}
      <Abs x={0} y={420} o={clamp(pr(t, h.aca, 0.4, outB) * 3) * (1 - salNo)} style={{ width: 1080, textAlign: 'center' }}><T size={64} c={K.neg}>¿Se acabó? 🤔</T></Abs>
      {tit > 0.01 && <>
        <Abs x={0} y={350} o={clamp(tit * 3)} s={0.7 + 0.3 * tit} style={{ width: 1080, textAlign: 'center' }}><Chip size={40}>🩺 DIAGNÓSTICO</Chip></Abs>
        <Abs x={190} y={450 + (1 - tit) * 300} o={clamp(tit * 3)} s={0.9 + 0.1 * tit}><div style={{ transform: `rotate(${Math.sin(t * 3) * 3}deg)` }}><Emo size={300}>👃</Emo></div></Abs>
        <Abs x={640} y={470 - ((t * 60) % 120)} o={0.9}><Emo size={110}>😴</Emo></Abs>
        {['Z', 'z', 'Z'].map((z, i) => <Abs key={i} x={700 + i * 60} y={420 - i * 70 - ((t * 50 + i * 40) % 80)} o={0.85}><T f={DIDOT} size={90 - i * 14} c={K.oro2}>{z}</T></Abs>)}
        <Abs x={0} y={860} style={{ width: 1080, textAlign: 'center' }} o={clamp(tit * 3)} s={0.7 + 0.3 * tit}><T f={DIDOT} size={160} c={K.oro2} style={{ textShadow: `0 0 40px ${K.oro3}` }}>FATIGA</T></Abs>
        <Abs x={0} y={1040} style={{ width: 1080, textAlign: 'center' }} o={clamp(olf * 3)} s={0.7 + 0.3 * olf}><T f={DIDOT} size={160} c={K.neg}>OLFATIVA</T><div style={{ margin: '14px auto 0', width: 780 * olf, height: 10, borderRadius: 5, background: K.rojo }} /></Abs>
      </>}
      <Chispas t={t} t0={h.no} x={540} y={760} color={K.rojo} n={14} r={330} />
      <Chispas t={t} t0={h.olf} x={540} y={1100} color={K.oro} n={18} r={360} />
    </>
  )
}

const Nariz = ({ t, h }) => {
  const g = clamp((t - (h.aco - 0.2)) / (h.avi - h.aco + 0.8)), campana = pr(t, h.avi, 0.4, outB)
  const bat = pr(t, h.aho, 0.4, outB), nivel = 1 - 0.78 * io3(clamp((t - h.aho) / (h.ene - h.aho + 0.5)))
  const pts = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return [40 + x * 900, 440 - (40 + 330 * Math.exp(-4.2 * x))] })
  const vis = Math.max(2, Math.floor(41 * g))
  return (
    <>
      <Fondo t={t} ang={3} palabra="NARIZ" glow={K.ver} />
      <Abs x={0} y={370} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={42}>👃 TU NARIZ SE ACOSTUMBRA</Chip></Abs>
      <Abs x={50} y={480} o={clamp(pr(t, 0.2, 0.5, outB) * 3)} s={0.85 + 0.15 * pr(t, 0.2, 0.5, outB)}>
        <div style={{ width: 980, height: 520, borderRadius: 40, background: K.neg, border: `4px solid ${K.oro}`, position: 'relative', boxShadow: '0 24px 54px rgba(80,50,10,.5)', overflow: 'hidden' }}>
          <svg width="980" height="520" style={{ position: 'absolute', left: 0, top: 0 }}>
            <line x1="40" y1="170" x2="940" y2="170" stroke="#4cd18b" strokeWidth="7" strokeDasharray="18 14" opacity={clamp(pr(t, h.sie - 0.2, 0.4))} />
            <polyline points={pts.slice(0, vis).map(([x, y]) => `${x + 10},${y}`).join(' ')} fill="none" stroke={K.oro3} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            {vis > 3 && <circle cx={pts[vis - 1][0] + 10} cy={pts[vis - 1][1]} r="16" fill={K.oro3} />}
          </svg>
          <T size={30} c="#4cd18b" style={{ position: 'absolute', left: 50, top: 120, opacity: clamp(pr(t, h.sie - 0.2, 0.4)) }}>EL PERFUME: siempre ahí</T>
          <T size={30} c={K.oro3} style={{ position: 'absolute', left: 50, top: 30 }}>LO QUE SIENTES</T>
          <T size={28} c="rgba(248,238,221,.55)" w={500} style={{ position: 'absolute', right: 40, bottom: 18 }}>tiempo →</T>
        </div>
      </Abs>
      {campana > 0.01 && <Abs x={760} y={1060} o={clamp(campana * 3)} s={0.4 + 0.6 * campana} r={Math.sin(t * 25) * 10 * (1 - clamp((t - h.avi) / 0.8))}><div style={{ background: K.neg, border: `4px solid ${K.oro}`, borderRadius: 34, padding: '14px 30px', boxShadow: '0 16px 36px rgba(80,50,10,.45)', textAlign: 'center' }}><Emo size={96}>🔕</Emo><T size={30} c={K.oro3}>sin aviso</T></div></Abs>}
      {bat > 0.01 && <Abs x={70} y={1090} o={clamp(bat * 3)} s={0.7 + 0.3 * bat}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 440, height: 130, borderRadius: 28, border: `8px solid ${K.neg}`, position: 'relative', padding: 10 }}>
            <div style={{ width: `${nivel * 100}%`, height: '100%', borderRadius: 14, background: nivel > 0.4 ? K.ver : K.rojo }} />
            <div style={{ position: 'absolute', right: -26, top: 36, width: 18, height: 40, borderRadius: 6, background: K.neg }} />
          </div>
          <T size={50} c={K.neg} style={{ width: 130 }}>{Math.round(nivel * 100)}%</T>
        </div>
        <T size={34} c={K.oro2} style={{ marginTop: 10 }}>⚡ AHORRA ENERGÍA</T>
      </Abs>}
      <Chispas t={t} t0={h.ene} x={300} y={1150} color={K.ver} n={12} r={220} />
    </>
  )
}

const Otros = ({ t, h }) => {
  const gente = ['👩', '👨', '🧑', '👵']
  const nue = pr(t, h.nue - 0.1, 0.5, outB)
  const frases = ['¡Qué rico huele!', '¿Qué perfume es?', 'Huele increíble', '¡Dime cuál es!']
  return (
    <>
      <Fondo t={t} ang={4} palabra="NUEVO" glow={K.ver} />
      <Abs x={0} y={370} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={42}>👥 LOS DEMÁS SÍ LO SIENTEN</Chip></Abs>
      {[0, 1, 2].map((i) => { const d = ((t * 0.5 + i / 3) % 1); return <div key={i} style={{ position: 'absolute', left: 540 - 130 - d * 380, top: 860 - 130 - d * 380, width: 260 + d * 760, height: 260 + d * 760, borderRadius: '50%', border: `5px solid ${K.oro}`, opacity: (1 - d) * 0.55 }} /> })}
      <Abs x={440} y={760} o={clamp(pr(t, 0.1, 0.4, outB) * 3)}><div style={{ width: 200, height: 200, borderRadius: '50%', background: `linear-gradient(${K.oro3}, ${K.oro})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${K.oro}99` }}><Emo size={120}>🙂</Emo></div></Abs>
      {gente.map((e, i) => {
        const t0 = [h.dem, h.sig, h.sig + 0.35, h.nue - 0.2][i], q = pr(t, t0, 0.5, outB)
        const cx = [170, 760, 170, 760][i], cy = [560, 560, 1010, 1010][i]
        return t >= t0 - 0.05 ? <Abs key={i} x={cx} y={cy + (1 - q) * 200} o={clamp(q * 3)} s={0.5 + 0.5 * q} r={(i % 2 ? 1 : -1) * 4}>
          <div style={{ width: 150, height: 150, borderRadius: '50%', background: K.neg, border: `5px solid ${K.oro}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 30px rgba(80,50,10,.45)' }}><Emo size={96}>{e}</Emo></div>
          <div style={{ position: 'absolute', left: i % 2 ? -250 : 80, top: -40, background: '#fff', border: `3px solid ${K.oro}`, borderRadius: 26, padding: '10px 20px', width: 240, transform: `scale(${pr(t, t0 + 0.25, 0.35, outB)})`, boxShadow: '0 12px 26px rgba(80,50,10,.35)' }}><T size={28} c={K.neg}>😍 {frases[i]}</T></div>
        </Abs> : null
      })}
      <Abs x={0} y={1240} o={clamp(nue * 3)} s={0.5 + 0.5 * nue} r={-3} style={{ width: 1080, textAlign: 'center' }}><Chip size={60} bg={K.oro} c={K.neg}>✨ PARA ELLAS ES NUEVO</Chip></Abs>
      <Chispas t={t} t0={h.nue} x={540} y={1280} n={18} r={330} />
    </>
  )
}

const Dosis = ({ t, h }) => {
  const rociadas = [0, 1, 2, 3].map((i) => pr(t, h.ech + i * 0.32, 0.3, outB))
  const nivel = clamp((t - h.ech) / (h.pas - h.ech + 0.5)), rojo = pr(t, h.pas + 0.3, 0.4, outB), dos = pr(t, h.dos - 0.1, 0.4, outB)
  return (
    <>
      <Fondo t={t} ang={5} palabra="DOSIS" glow={K.rojo} />
      <Abs x={0} y={370} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={42} bg={K.rojo} c="#fff">🚫 NO TE ECHES MÁS</Chip></Abs>
      <Abs x={90} y={500} o={clamp(pr(t, 0.15, 0.5, outB) * 3)} r={-3}><Carta k="b2" w={360} glow={rojo > 0.5 ? K.rojo : K.oro} /></Abs>
      {rociadas.map((q, i) => q > 0.01 && q < 1 ? <Abs key={i} x={470 + q * 60} y={540 + i * 60} o={1 - q * 0.6} s={0.7 + q * 0.7}><Emo size={80}>💨</Emo></Abs> : null)}
      {rociadas.map((q, i) => t >= h.ech + i * 0.32 ? <Abs key={'c' + i} x={540 + i * 110} y={880 - (i % 2) * 70} s={0.4 + 0.6 * q}><div style={{ width: 96, height: 96, borderRadius: '50%', background: i > 2 ? K.rojo : K.oro, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `5px solid ${K.cre}` }}><T size={46} c={i > 2 ? '#fff' : K.neg}>×{i + 1}</T></div></Abs> : null)}
      <Abs x={90} y={1100}>
        <div style={{ width: 900, height: 80, borderRadius: 40, background: 'rgba(20,16,12,.1)', border: `4px solid ${K.neg}`, overflow: 'hidden' }}>
          <div style={{ width: `${nivel * 100}%`, height: '100%', background: `linear-gradient(90deg, ${K.ver}, ${K.oro} 55%, ${K.rojo})` }} />
        </div>
        <T size={34} c={K.neg} style={{ marginTop: 10 }}>DOSIS</T>
      </Abs>
      {dos > 0.01 && <Abs x={220} y={1240} o={clamp(dos * 3)} s={0.4 + 0.6 * dos} r={-6}><div style={{ border: `14px solid ${K.rojo}`, borderRadius: 24, padding: '6px 40px', background: 'rgba(248,238,221,.92)' }}><T size={80} c={K.rojo} style={{ letterSpacing: 4 }}>¡DEMASIADO!</T></div></Abs>}
      <Chispas t={t} t0={h.dos} x={540} y={1290} color={K.rojo} n={16} r={300} />
    </>
  )
}

const Pulso = ({ t, h }) => {
  const pun = [[h.cue, 300, 215], [h.mun, 70, 640], [h.mun + 0.25, 530, 640]]
  const lat = 1 + 0.12 * Math.max(0, Math.sin(t * 7))
  return (
    <>
      <Fondo t={t} ang={6} palabra="PULSO" glow={K.rojo} />
      <Abs x={0} y={370} o={clamp(pr(t, 0.05, 0.4) * 3)} style={{ width: 1080, textAlign: 'center' }}><Chip size={42}>MEJOR EN PUNTOS DE PULSO</Chip></Abs>
      <Abs x={240} y={470} o={clamp(pr(t, 0.1, 0.5, outB) * 3)} s={0.9 + 0.1 * pr(t, 0.1, 0.5, outB)}>
        <svg width="600" height="800" viewBox="0 0 600 800" style={{ overflow: 'visible' }}>
          <g fill={K.neg} stroke={K.oro} strokeWidth="6" strokeLinejoin="round">
            <circle cx="300" cy="110" r="72" /><rect x="268" y="170" width="64" height="56" rx="12" />
            <path d="M120 270 Q300 215 480 270 L520 650 L440 650 L430 400 L420 740 L180 740 L170 400 L160 650 L80 650 Z" />
            <circle cx="70" cy="690" r="40" /><circle cx="530" cy="690" r="40" />
          </g>
          {pun.map(([t0, x, y], i) => t >= t0 ? <g key={i}>
            <circle cx={x} cy={y} r="16" fill="#ff5a6e" transform={`translate(${x} ${y}) scale(${lat}) translate(${-x} ${-y})`} />
            {[0, 1].map((k) => { const d = ((t - t0) * 0.9 + k * 0.5) % 1; return <circle key={k} cx={x} cy={y} r={16 + d * 70} fill="none" stroke={K.rojo} strokeWidth="5" opacity={1 - d} /> })}
          </g> : null)}
        </svg>
      </Abs>
      <Abs x={640} y={480} o={clamp(pr(t, h.cue, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.cue, 0.4, outB)}><Chip size={46} bg={K.oro} c={K.neg}>CUELLO 💫</Chip></Abs>
      <Abs x={640} y={1100} o={clamp(pr(t, h.mun, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, h.mun, 0.4, outB)}><Chip size={46} bg={K.oro} c={K.neg}>MUÑECAS 💫</Chip></Abs>
      <Abs x={110} y={1260} o={clamp(pr(t, h.pul, 0.4, outB) * 3)} s={lat * (0.6 + 0.4 * pr(t, h.pul, 0.4, outB))}><Emo size={110}>❤️</Emo></Abs>
      <Abs x={300} y={1280} o={clamp(pr(t, h.con, 0.4, outB) * 3)} s={0.6 + 0.4 * pr(t, h.con, 0.4, outB)}><Chip size={40} bg={K.ver} c="#fff">✓ SIGUE AHÍ</Chip></Abs>
      <Chispas t={t} t0={h.cue} x={540} y={680} n={10} r={160} />
    </>
  )
}

// Carrusel: cada fragancia nueva reinicia la nariz (barra al 100 %); después, la marca
const Giro = ({ t, h }) => {
  const ks = ['b1', 'b2', 'b4'], q = pr(t, 0.05, 0.5, outB), rei = pr(t, h.rei, 0.4, outB)
  const t1 = h.fra + 0.1, paso = 0.55
  const idx = Math.min(2, Math.max(0, Math.floor((t - t1) / paso)))
  const san = pr(t, h.san - 0.1, 0.5, outB), fort = pr(t, h.for - 0.1, 0.4, outB), spin = clamp((t - h.rei) / 1.2)
  return (
    <>
      <Fondo t={t} ang={7} palabra="NUEVO" />
      <Abs x={0} y={360} o={clamp(q * 3)} s={0.7 + 0.3 * q} style={{ width: 1080, textAlign: 'center' }}><Chip size={42}>🔄 CAMBIA DE FRAGANCIA</Chip></Abs>
      {ks.map((k, i) => {
        const on = t >= t1 + i * paso, act = t >= t1 && idx === i && t < h.rei + 1.2, lleno = clamp((t - (t1 + i * paso)) / 0.45)
        const qq = pr(t, 0.1 + i * 0.12, 0.5, outB)
        return <React.Fragment key={k}>
          <Abs x={40 + i * 350} y={440 + (1 - qq) * 300} o={clamp(qq * 3)} s={act ? 1.05 : 0.95} r={(i - 1) * 3}><Carta k={k} w={300} glow={on ? K.oro3 : K.oro} borde={act ? 12 : 8} /></Abs>
          <Abs x={40 + i * 350} y={870} o={clamp(qq * 3)}><div style={{ width: 300, height: 34, borderRadius: 17, background: 'rgba(20,16,12,.12)', border: `3px solid ${K.neg}`, overflow: 'hidden' }}><div style={{ width: `${(on ? 0.15 + 0.85 * lleno : 0.15) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${K.oro}, ${K.ver})` }} /></div><T size={26} c={K.neg} w={500} style={{ marginTop: 6 }}>👃 {on ? 'se siente más' : 'apagada'}</T></Abs>
        </React.Fragment>
      })}
      {rei > 0.01 && <Abs x={0} y={990} o={clamp(rei * 3)} s={0.6 + 0.4 * rei} style={{ width: 1080, textAlign: 'center' }}><Chip size={50} bg={K.ver} c="#fff"><span style={{ display: 'inline-block', transform: `rotate(${spin * 360}deg)` }}>🔄</span> NARIZ REINICIADA</Chip></Abs>}
      {san > 0.01 && <Abs x={0} y={1090} o={clamp(san * 3)} s={0.6 + 0.4 * san} style={{ width: 1080, textAlign: 'center' }}><img src={staticFile('combo/logo.png')} style={{ height: 230 }} /></Abs>}
      {fort > 0.01 && <Abs x={0} y={1350} o={clamp(fort * 3)} s={0.6 + 0.4 * fort} style={{ width: 1080, textAlign: 'center' }}><Chip size={44} bg={K.oro} c={K.neg}>💸 SIN GASTAR UNA FORTUNA</Chip></Abs>}
      <Chispas t={t} t0={h.rei + 0.1} x={540} y={660} color={K.oro3} n={18} r={360} />
      <Chispas t={t} t0={h.san} x={540} y={1190} color={K.oro} n={14} r={260} />
    </>
  )
}

const Trucos = ({ t, h }) => {
  const q = pr(t, h.com - 0.2, 0.5, outB), env = t >= h.dur + 0.4, txt = tipea('duración', t, h.com + 0.1, 9)
  const ab = pr(t, h.dure - 0.1, 0.5, outB)
  return (
    <>
      <Fondo t={t} ang={8} palabra="TRUCOS" />
      <Abs x={70} y={370} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 940, background: '#fff', borderRadius: 40, padding: '28px 34px', boxShadow: '0 24px 54px rgba(80,50,10,.4)' }}>
          <T size={28} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 20, background: '#f2f2f2', borderRadius: 60, padding: '12px 26px', border: `3px solid ${K.oro}` }}>
            <T size={58} c="#111" style={{ flex: 1 }}>{env ? 'duración' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: K.oro2 }}>|</span>}</T>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: env ? K.ver : K.oro, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.dur + 0.7 ? 1.2 : 1})` }}><T size={42} c={env ? '#fff' : K.neg}>{env ? '✓' : '➤'}</T></div>
          </div>
        </div>
      </Abs>
      {[0, 1, 2].map((i) => {
        const t0 = h.tru - 0.2 + i * 0.28, qq = pr(t, t0, 0.5, outB), abre = ab > 0.01 ? pr(t, h.dure + i * 0.15, 0.4, outB) : 0
        return t >= t0 ? <Abs key={i} x={90} y={640 + i * 170 + (1 - qq) * 300} o={clamp(qq * 3)} s={0.8 + 0.2 * qq} r={(i - 1) * 1.5}>
          <div style={{ width: 900, height: 140, borderRadius: 34, background: abre > 0.5 ? K.oro : K.neg, border: `4px solid ${K.oro}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px', boxShadow: abre > 0.5 ? `0 0 50px ${K.oro}aa` : '0 14px 30px rgba(80,50,10,.35)' }}>
            <Emo size={72}>{abre > 0.5 ? '🔓' : '🔒'}</Emo>
            <T size={56} c={abre > 0.5 ? K.neg : K.cre} style={{ flex: 1 }}>TRUCO {i + 1}</T>
            <T size={44} c={abre > 0.5 ? K.neg : K.oro3}>{abre > 0.5 ? '✓' : '???'}</T>
          </div>
        </Abs> : null
      })}
      <Abs x={0} y={1180} o={clamp(ab * 3)} s={0.6 + 0.4 * ab} style={{ width: 1080, textAlign: 'center' }}><Chip size={52} bg={K.oro} c={K.neg}>PARA QUE DURE MÁS 🕐</Chip></Abs>
      <Abs x={0} y={1290} o={clamp(ab * 3)} style={{ width: 1080, textAlign: 'center' }}><img src={staticFile('combo/logo.png')} style={{ height: 170 }} /></Abs>
      <Chispas t={t} t0={h.dure} x={540} y={1250} n={20} r={340} />
    </>
  )
}

const ESC = { gancho: Gancho, no: No, nariz: Nariz, otros: Otros, dosis: Dosis, pulso: Pulso, giro: Giro, trucos: Trucos }

/* ───────── marco: logo, cortina dorada y subtítulos ───────── */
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
      <T size={58} c={K.cre} style={{ whiteSpace: 'nowrap', background: 'rgba(20,16,12,.94)', border: `3px solid ${K.oro}`, padding: '8px 24px', borderRadius: 30, boxShadow: '0 10px 26px rgba(80,50,10,.45)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? `linear-gradient(${K.oro3}, ${K.oro})` : 'transparent', color: p.k ? K.neg : K.cre, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const SACUDE = ['hue', 'no', 'fat', 'avi', 'ene', 'nue', 'pas', 'dos', 'rei', 'for', 'dure']
export const FatigaMati = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  return (
    <TCtx.Provider value={t}>
      <AbsoluteFill style={{ overflow: 'hidden', background: K.cre }}>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 54, display: 'flex', gap: 8, zIndex: 50 }}>
          {E.map((x, i) => <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: 'rgba(20,16,12,.16)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${K.oro2}, ${K.oro3})` }} /></div>)}
        </div>
        <div style={{ position: 'absolute', left: 54, top: 70, zIndex: 50 }}><img src={staticFile('combo/logo.png')} style={{ height: 120, display: 'block' }} /></div>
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
          return <div key={'c' + i} style={{ position: 'absolute', top: -100, bottom: -100, left: -400 + e * 1900, width: 520, transform: 'skewX(-14deg)', zIndex: 45, background: `linear-gradient(90deg, ${K.oro3}, ${K.oro} 14%, ${K.neg} 20%, ${K.neg})`, boxShadow: `0 0 80px ${K.oro}aa` }} />
        })}
        <Subs t={t} fr={frases} />
      </AbsoluteFill>
    </TCtx.Provider>
  )
}
