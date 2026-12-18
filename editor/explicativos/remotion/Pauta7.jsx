// Diseño «pauta7» (NIOVA · «¿puedes responder estas 3 preguntas en 10 segundos?», 9:16 = 1080×1920). Concurso de TV: «EL EXAMEN DEL DUEÑO».
// Tu cara en el centro dentro de un marco de BOMBILLOS de teatro (persecución de luces; cambian de color con el momento: dorado → rojo «todo mal» → cian preguntas →
// rojo «sin control» → verde respuestas → dorado premio). Arriba: letrero del programa + 3 casillas de progreso + cronómetro LED que baja de 10 a 0 durante las preguntas.
// Abajo: cartas boca abajo → tarjetas de pregunta con karaoke → marcador 0/3 + SIN CONTROL → hoja de respuestas del sistema (3/3) → premio: llamada GRATIS de 30 min.
// Subtítulo cinético de 3 colores dentro del marco (blanco / palabra activa en píldora dorada / palabras clave en rosa). Tipografías: Bungee + Orbitron + Sora.
// Datos de la hoja de respuestas: ilustrativos (no son de un cliente).
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta7.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { rnd } from './Tomas.jsx'

const BG = '#12041e'
const K = { oro: '#ffcf3f', ros: '#ff2d87', cia: '#22e6ff', roj: '#ff3b4e', ver: '#2bff8f', lila: '#c4a8ff', bla: '#ffffff', tinta: '#1a0b2e' }
const BU = "'Bungee', 'Arial Black', sans-serif"
const OR = "'Orbitron', 'Menlo', monospace"
const SO = "'Sora', 'Helvetica Neue', sans-serif"
const EMO = "'Apple Color Emoji', sans-serif"
const WIN = { x: 40, y: 470, w: 1000, h: 760, r: 40 }
const BOT = WIN.y + WIN.h // 1230

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta7'))
  React.useEffect(() => {
    const caras = [new FontFace('Bungee', `url(${staticFile('Bungee.ttf')})`), new FontFace('Orbitron', `url(${staticFile('Orbitron.ttf')})`, { weight: '400 900' }), new FontFace('Sora', `url(${staticFile('Sora.ttf')})`, { weight: '100 800' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = SO, size = 40, c = '#fff', w = 800, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.05, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('')}` }
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

// color del momento (bombillos, rayos, acentos), con fundido de 0,35 s
const animo = (t, W, S, R) => {
  const seg = [[0, K.oro], [W[1].mal - 0.05, K.roj], [S[2] - 0.15, K.cia], [R.b, K.roj], [S[7] - 0.12, K.ver], [S[8] - 0.12, K.oro]]
  let c = seg[0][1]
  for (let i = 1; i < seg.length; i++) if (t >= seg[i][0]) c = mix(seg[i - 1][1], seg[i][1], clamp((t - seg[i][0]) / 0.35))
  return c
}

/* ───── escenario: fondo con la ventana de tu cara + rayos de luz ───── */
const Rayos = ({ t, c, top, h, desde }) => (
  <div style={{ position: 'absolute', left: 0, top, width: 1080, height: h, overflow: 'hidden', zIndex: 3 }}>
    {[0, 1, 2, 3].map((i) => {
      const ang = (desde === 'arriba' ? 180 : 0) + (i - 1.5) * 18 + Math.sin(t * 0.9 + i * 1.7) * 14
      return <div key={i} style={{ position: 'absolute', left: 140 + i * 270, top: desde === 'arriba' ? -40 : h + 40, width: 220, height: 1100, marginLeft: -110, transformOrigin: '50% 0', transform: `rotate(${ang}deg)`, background: `linear-gradient(180deg, ${c}66, ${c}00 80%)`, filter: 'blur(18px)', opacity: 0.55 }} />
    })}
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: h, backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 2px, transparent 2px)', backgroundSize: '34px 34px' }} />
  </div>
)

const PUNTOS = (() => {
  const p = [], x0 = WIN.x - 7, y0 = WIN.y - 7, x1 = WIN.x + WIN.w + 7, y1 = WIN.y + WIN.h + 7, paso = 50
  for (let x = x0 + 46; x <= x1 - 46; x += paso) p.push([x, y0])
  p.push([x1 - 14, y0 + 14])
  for (let y = y0 + 46; y <= y1 - 46; y += paso) p.push([x1, y])
  p.push([x1 - 14, y1 - 14])
  for (let x = x1 - 46; x >= x0 + 46; x -= paso) p.push([x, y1])
  p.push([x0 + 14, y1 - 14])
  for (let y = y1 - 46; y >= y0 + 46; y -= paso) p.push([x0, y])
  p.push([x0 + 14, y0 + 14])
  return p
})()

const Marco = ({ t, c, alerta }) => {
  const enc = clamp(t / 0.55) // los bombillos se encienden en cadena al arrancar
  const fase = Math.floor(t * (alerta ? 16 : 9))
  return (
    <>
      <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: WIN.r, boxShadow: `0 0 0 2400px ${BG}`, zIndex: 2 }} />
      <Rayos t={t} c={c} top={0} h={WIN.y - 20} desde="abajo" />
      <Rayos t={t} c={c} top={BOT + 20} h={1920 - BOT - 20} desde="arriba" />
      <div style={{ position: 'absolute', left: WIN.x - 16, top: WIN.y - 16, width: WIN.w + 32, height: WIN.h + 32, borderRadius: WIN.r + 16, border: '16px solid #2c0e42', boxSizing: 'border-box', boxShadow: `0 0 60px ${c}55, inset 0 0 0 3px ${c}`, zIndex: 5 }} />
      {PUNTOS.map(([x, y], i) => {
        const vivo = i < enc * PUNTOS.length && (alerta ? (i + fase) % 2 === 0 : (i + fase) % 3 !== 0)
        return <div key={i} style={{ position: 'absolute', left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: '50%', background: vivo ? '#fffbe8' : '#4a2a55', boxShadow: vivo ? `0 0 6px #fff, 0 0 16px ${c}, 0 0 30px ${c}` : 'none', zIndex: 6 }} />
      })}
    </>
  )
}

/* ───── cabecera: letrero, casillas 1-2-3 y cronómetro LED ───── */
const Cabecera = ({ t, c, W, S, E, R }) => {
  const q = pr(t, 0, 0.4, outB), q2 = pr(t, 0.12, 0.4, outB)
  const paso = (R.b - R.a) / 10
  const seg = t < R.a ? 10 : Math.max(0, 10 - Math.floor((t - R.a) / paso))
  const ok = t >= S[7] - 0.05, tiempo = t >= R.b && !ok
  const colR = ok ? K.ver : tiempo ? K.roj : seg <= 3 ? K.roj : seg <= 5 ? K.oro : K.cia
  const avance = t < R.a ? 1 : t >= R.b ? 0 : 1 - (t - R.a) / (R.b - R.a)
  const latido = t >= R.a && t < R.b ? 1 + 0.06 * Math.exp(-((t - R.a) % paso) * 10) : 1
  const qr = pr(t, W[0].diez - 0.08, 0.4, outB)
  const parpadeo = tiempo ? (Math.floor(t * 6) % 2 ? 0.35 : 1) : 1
  const Cr = 2 * Math.PI * 104
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 470, zIndex: 10 }}>
      <Tx f={SO} size={21} c={K.lila} w={700} style={{ position: 'absolute', left: 62, top: 178, letterSpacing: 8, opacity: clamp(q * 2) }}>NIOVA.IA PRESENTA</Tx>
      <div style={{ position: 'absolute', left: 54, top: 212, transform: `scale(${2.1 - 1.1 * q})`, transformOrigin: '0 0', opacity: clamp(q * 3) }}>
        <Tx f={BU} size={60} c="#fff" w={400} style={{ textShadow: `0 0 18px ${K.ros}, 0 4px 0 ${K.ros}` }}>EL EXAMEN</Tx>
      </div>
      <div style={{ position: 'absolute', left: 54, top: 280, transform: `scale(${2.1 - 1.1 * q2})`, transformOrigin: '0 0', opacity: clamp(q2 * 3) }}>
        <Tx f={BU} size={72} c={K.oro} w={400} style={{ textShadow: `0 0 22px ${K.oro}99, 0 5px 0 #a3530a` }}>DEL DUEÑO</Tx>
      </div>
      {[0, 1, 2].map((i) => {
        const s0 = S[2 + i], s1 = i < 2 ? S[3 + i] : R.b
        const act = t >= s0 - 0.1 && t < s1, hecho = t >= s1 && !ok, bien = ok && t >= W[7].sab + 0.35 + i * 0.45
        const qq = pr(t, W[0].tre + i * 0.12, 0.35, outB)
        const fondo = bien ? K.ver : hecho ? K.roj : act ? K.cia : 'transparent'
        return <div key={i} style={{ position: 'absolute', left: 60 + i * 84, top: 384, width: 66, height: 66, borderRadius: 18, border: `4px solid ${bien ? K.ver : hecho ? K.roj : act ? K.cia : '#ffffff55'}`, background: fondo, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(qq * 3), transform: `scale(${(0.5 + 0.5 * qq) * (act ? 1 + 0.06 * Math.sin(t * 9) : 1)})`, boxShadow: act || hecho || bien ? `0 0 22px ${fondo}` : 'none', boxSizing: 'border-box' }}>
          <Tx f={BU} size={34} c={act || hecho || bien ? K.tinta : '#fff'} w={400}>{bien ? '✓' : hecho ? '?' : i + 1}</Tx>
        </div>
      })}
      {(() => { const qa = pr(t, S[2] - 0.1, 0.4, outB), sa = pr(t, R.b, 0.3); return qa > 0 && sa < 1 && <div style={{ position: 'absolute', left: 318, top: 398, opacity: clamp(qa * 3) * (1 - sa), transform: `translateX(${(1 - qa) * -30}px)` }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: `2px solid ${K.lila}`, borderRadius: 30, padding: '6px 16px' }}><Emo size={22}>🔒</Emo><Tx f={SO} size={20} c={K.lila} w={700} style={{ whiteSpace: 'nowrap' }}>respuestas al final</Tx></div></div> })()}
      {qr > 0 && <div style={{ position: 'absolute', left: 790, top: 190, width: 240, height: 240, transform: `scale(${(0.4 + 0.6 * qr) * latido})`, opacity: clamp(qr * 3) }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle, #2a0d3e, #0b0213)', boxShadow: `0 0 40px ${colR}77` }} />
        <svg width={240} height={240} style={{ position: 'absolute', left: 0, top: 0, transform: 'rotate(-90deg)' }}>
          <circle cx={120} cy={120} r={104} stroke="#ffffff1f" strokeWidth={14} fill="none" />
          <circle cx={120} cy={120} r={104} stroke={colR} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={`${Cr * (ok ? 1 : avance)} ${Cr}`} style={{ filter: `drop-shadow(0 0 8px ${colR})` }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: parpadeo }}>
          <Tx f={OR} size={ok ? 70 : 92} c={colR} w={900} style={{ textShadow: `0 0 18px ${colR}` }}>{ok ? '3/3' : seg}</Tx>
          <Tx f={SO} size={16} c="#fff" w={700} style={{ letterSpacing: 4, marginTop: 4, opacity: 0.75 }}>{ok ? 'RESPONDIDO' : tiempo ? '¡TIEMPO!' : 'SEGUNDOS'}</Tx>
        </div>
      </div>}
    </div>
  )
}

/* ───── gancho: 3 cartas boca abajo → «TODO MAL» ───── */
const Gancho = ({ t, W, S }) => {
  const sal = pr(t, S[2] + 0.05, 0.25, io3)
  if (t > S[2] + 0.35) return null
  const mal = pr(t, W[1].mal - 0.04, 0.32, outB), tod = pr(t, W[1].tod - 0.04, 0.3, outB)
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 20, opacity: 1 - sal, transform: `translateY(${sal * 120}px)` }}>
      {[0, 1, 2].map((i) => {
        const q = pr(t, W[0].tre - 0.06 + i * 0.12, 0.45, outB), giro = (i - 1) * 7 + Math.sin(t * 2 + i) * 2
        return <div key={i} style={{ position: 'absolute', left: 52 + i * 336, top: 1288, width: 300, height: 300, borderRadius: 30, background: `linear-gradient(150deg, ${K.ros}, #7b1fd6)`, border: '6px solid #fff', boxShadow: '0 16px 0 rgba(0,0,0,.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(q * 3), transform: `translateY(${(1 - q) * 420}px) rotate(${giro + (1 - q) * 30}deg) scale(${0.85 + 0.15 * q})`, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.08) 0 14px, transparent 14px 28px)' }} />
          <Tx f={BU} size={150} c="#fff" w={400} style={{ textShadow: '0 8px 0 rgba(0,0,0,.25)' }}>?</Tx>
          <Tx f={OR} size={26} c="#fff" w={900} style={{ letterSpacing: 6 }}>PREGUNTA {i + 1}</Tx>
          {mal > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(255,59,78,${0.55 * clamp(mal)})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={BU} size={210} c="#fff" w={400} style={{ transform: `scale(${2 - mal})`, opacity: clamp(mal * 2) }}>✕</Tx></div>}
        </div>
      })}
      {tod > 0 && <div style={{ position: 'absolute', left: 0, top: 1356, width: 1080, textAlign: 'center', transform: `scale(${2.6 - 1.6 * tod}) rotate(${-5 * tod}deg)`, opacity: clamp(tod * 4), zIndex: 30 }}>
        <span style={{ fontFamily: BU, fontSize: 120, color: '#fff', background: K.roj, padding: '0 34px', borderRadius: 18, border: '8px solid #fff', boxShadow: '0 14px 0 rgba(0,0,0,.5)', whiteSpace: 'nowrap' }}>TODO MAL</span>
      </div>}
    </div>
  )
}

/* ───── tarjetas de pregunta (karaoke) ───── */
const Pregunta = ({ t, fr, i, k, W, S, R }) => {
  const a = i === 2 ? S[i] + 0.12 : S[i] - 0.12, b = i < 4 ? S[i + 1] - 0.12 : R.b + 0.05
  if (t < a || t > b + 0.4) return null
  const ent = pr(t, a, 0.42, outB), sal = pr(t, b, 0.32, io3)
  const pals = fr[i].palabras
  return (
    <div style={{ position: 'absolute', left: 40, top: 1262, width: 1000, perspective: 1800, zIndex: 25 }}>
      <div style={{ width: 1000, minHeight: 360, borderRadius: 34, background: '#fff', boxShadow: `0 18px 0 ${K.cia}, 0 30px 60px rgba(0,0,0,.5)`, padding: '26px 38px 28px', boxSizing: 'border-box', transform: `rotateY(${(1 - ent) * -80 + sal * 85}deg) translateY(${(1 - ent) * 40}px)`, transformOrigin: '50% 50%', opacity: clamp(ent * 3) * (1 - sal) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ background: K.ros, borderRadius: 14, padding: '6px 18px 4px' }}><Tx f={BU} size={26} c="#fff" w={400} style={{ whiteSpace: 'nowrap' }}>PREGUNTA {k + 1}/3</Tx></div>
          <Tx f={OR} size={24} c="#8a7aa8" w={800} style={{ letterSpacing: 3 }}>¿SÍ O NO?</Tx>
        </div>
        <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', rowGap: 6 }}>
          {pals.map((p, j) => {
            const on = t >= p.t0 - 0.03, act = on && (!pals[j + 1] || t < pals[j + 1].t0 - 0.03)
            return <span key={j} style={{ fontFamily: SO, fontWeight: 800, fontSize: 47, lineHeight: 1.18, color: p.k ? K.ros : K.tinta, opacity: on ? 1 : 0.18, background: act ? K.oro : 'transparent', borderRadius: 10, padding: '0 6px', margin: '0 10px 0 -6px', transform: `scale(${act ? 1.05 : 1})`, display: 'inline-block' }}>{p.w}</span>
          })}
        </div>
        <Extra t={t} k={k} W={W} i={i} />
      </div>
    </div>
  )
}
const Extra = ({ t, k, W, i }) => {
  if (k === 0) return (
    <div style={{ display: 'flex', gap: 18, marginTop: 20 }}>
      {[['📊', 'Excel', W[i].exc], ['📒', 'Cuaderno', W[i].cua]].map(([e, n, t0], j) => { const q = pr(t, t0 - 0.05, 0.3, outB), raya = pr(t, t0 + 0.22, 0.25, out3); return (
        <div key={j} style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 10, background: '#f3eefc', borderRadius: 16, padding: '8px 20px', opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q})` }}>
          <Emo size={34}>{e}</Emo><Tx f={SO} size={30} c={K.tinta} w={800}>{n}</Tx>
          <div style={{ position: 'absolute', left: 8, right: 8, top: '50%', height: 7, background: K.roj, borderRadius: 4, transform: `scaleX(${raya}) rotate(-6deg)`, transformOrigin: '0 50%' }} />
        </div> ) })}
    </div>
  )
  if (k === 1) return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>
      {[0, 1, 2, 3, 4, 5].map((j) => { const q = pr(t, W[i].cli + j * 0.06, 0.3, outB), va = j >= 2 ? pr(t, W[i].vol + (j - 2) * 0.08, 0.5, io3) : 0; return (
        <div key={j} style={{ width: 66, height: 66, borderRadius: '50%', background: j < 2 ? '#d9fbe8' : '#ffe0e4', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(q * 3) * (1 - va * 0.8), transform: `scale(${0.5 + 0.5 * q}) translateX(${va * 80}px)` }}><Emo size={38}>👤</Emo></div> ) })}
      {(() => { const q = pr(t, W[i].vol, 0.3, outB); return <Tx f={SO} size={26} c={K.roj} w={800} style={{ marginLeft: 6, opacity: clamp(q * 3), whiteSpace: 'nowrap' }}>← ya no volvieron</Tx> })()}
    </div>
  )
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 22, marginTop: 30 }}>
      {['👩‍💼', '👨‍🔧', '👩‍⚕️', '🧑‍💻', '👨‍🍳'].map((e, j) => { const q = pr(t, W[i].per + j * 0.08, 0.3, outB), b = pr(t, W[i].equ + j * 0.1, 0.3, outB); return (
        <div key={j} style={{ position: 'relative', opacity: clamp(q * 3), transform: `scale(${0.5 + 0.5 * q})` }}>
          <Emo size={56}>{e}</Emo>
          {b > 0 && <div style={{ position: 'absolute', left: 34, top: -34, background: K.roj, borderRadius: '50%', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${b})` }}><Tx f={BU} size={24} c="#fff" w={400}>?</Tx></div>}
        </div> ) })}
    </div>
  )
}

/* ───── marcador 0/3 → SIN CONTROL → se te escapa ───── */
const Marcador = ({ t, W, S, R }) => {
  const a = R.b - 0.02, b = S[7] - 0.15
  if (t < a || t > b + 0.4) return null
  const ent = pr(t, a, 0.4, outB), sal = pr(t, b, 0.3, io3), ctl = pr(t, W[5].ctl - 0.05, 0.3, outB)
  const cero = t >= W[5].dud - 0.05
  const esc = t >= W[6].esc - 0.05 ? clamp((t - W[6].esc + 0.05) / 1.4) : 0
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 25, opacity: 1 - sal }}>
      <div style={{ position: 'absolute', left: 40, top: 1262, width: 1000, height: 330, borderRadius: 34, background: 'linear-gradient(160deg, #2a0a22, #12041e)', border: `5px solid ${K.roj}`, boxShadow: `0 0 50px ${K.roj}66`, transform: `translateY(${(1 - ent) * 260}px)`, opacity: clamp(ent * 3), boxSizing: 'border-box', padding: '28px 44px' }}>
        <Tx f={SO} size={26} c="#ffb3bd" w={800} style={{ letterSpacing: 6 }}>TU PUNTAJE</Tx>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: 6 }}>
          <Tx f={BU} size={170} c={K.roj} w={400} style={{ textShadow: `0 0 30px ${K.roj}`, lineHeight: 1 }}>{cero ? '0' : '?'}<span style={{ fontSize: 90, color: '#fff' }}>/3</span></Tx>
          <div style={{ display: 'flex', gap: 16 }}>{[0, 1, 2].map((j) => { const q = pr(t, a + 0.25 + j * 0.15, 0.3, outB); return <div key={j} style={{ width: 92, height: 92, borderRadius: 22, background: K.roj, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q}) rotate(${(1 - q) * 40}deg)` }}><Tx f={BU} size={58} c="#fff" w={400}>✕</Tx></div> })}</div>
        </div>
      </div>
      {ctl > 0 && <div style={{ position: 'absolute', left: 0, top: 1350, width: 1080, textAlign: 'center', transform: `scale(${2.5 - 1.5 * ctl}) rotate(${-7 * ctl}deg)`, opacity: clamp(ctl * 4) * (1 - esc * 0.15), zIndex: 30 }}>
        <span style={{ fontFamily: BU, fontSize: 104, color: '#fff', background: K.roj, padding: '0 30px', borderRadius: 16, border: '8px solid #fff', boxShadow: '0 14px 0 rgba(0,0,0,.5)', whiteSpace: 'nowrap' }}>SIN CONTROL</span>
      </div>}
      {esc > 0 && ['💸', '👤', '📋', '📅', '💵', '🧾', '👤', '💸', '📦', '⏰'].map((e, j) => {
        const d0 = clamp((t - W[6].esc - j * 0.09) / 1.2), ang = -Math.PI * (0.1 + 0.8 * rnd(j, 4)), dist = out3(d0) * (700 + rnd(j, 2) * 500)
        return d0 > 0 && <div key={j} style={{ position: 'absolute', left: 520 + Math.cos(ang) * dist * (j % 2 ? 1 : -1), top: 1430 + Math.sin(ang) * dist * 0.55 - d0 * 120, opacity: 1 - d0, transform: `scale(${1 + d0 * 0.6}) rotate(${d0 * 360 * (j % 2 ? 1 : -1)}deg)`, zIndex: 32 }}><Emo size={84}>{e}</Emo></div>
      })}
      {(() => { const q = pr(t, W[6].dia - 0.3, 0.35, outB); return q > 0 && <div style={{ position: 'absolute', left: 0, top: 1612, width: 1080, textAlign: 'center', opacity: clamp(q * 3), transform: `scale(${0.7 + 0.3 * q})`, zIndex: 33 }}><Tx f={SO} size={36} c="#fff" w={800} style={{ whiteSpace: 'nowrap' }}>se te escapa <span style={{ color: K.roj }}>TODOS LOS DÍAS</span></Tx></div> })()}
    </div>
  )
}

/* ───── hoja de respuestas: el sistema responde las 3 en un segundo ───── */
const Respuestas = ({ t, W, S }) => {
  const a = S[7] - 0.1, b = S[8] - 0.15
  if (t < a || t > b + 0.4) return null
  const ent = pr(t, a, 0.45, outB), sal = pr(t, b, 0.3, io3), sis = pr(t, W[7].sis - 0.06, 0.35, outB)
  const FILAS = [['💰', 'Te deben hoy', (q) => `$${fmt(4850000 * q)}`], ['🔁', 'No volvieron este mes', (q) => `${Math.round(12 * q)} clientes`], ['👥', 'Tu equipo ahora', (q) => `${Math.round(4 * q)} en tarea · 1 libre`]]
  return (
    <div style={{ position: 'absolute', left: 40, top: 1250, width: 1000, zIndex: 25, opacity: clamp(ent * 3) * (1 - sal), transform: `translateY(${(1 - ent) * 220 + sal * 60}px) scale(${0.92 + 0.08 * ent})` }}>
      <div style={{ borderRadius: 32, background: '#fff', overflow: 'hidden', boxShadow: `0 18px 0 ${K.ver}, 0 30px 60px rgba(0,0,0,.5)` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#062a1a', padding: '16px 30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><div style={{ width: 16, height: 16, borderRadius: '50%', background: K.ver, boxShadow: `0 0 ${10 + 6 * Math.sin(t * 8)}px ${K.ver}` }} /><Tx f={SO} size={24} c="#fff" w={800} style={{ letterSpacing: 4 }}>TU SISTEMA · EN VIVO</Tx></div>
          <Tx f={OR} size={22} c={K.ver} w={900}>3/3 ✓</Tx>
        </div>
        {FILAS.map(([e, n, val], j) => {
          const t0 = W[7].sab + 0.35 + j * 0.45, q = pr(t, t0, 0.35, outB), n0 = clamp((t - t0) / 0.7), ck = pr(t, t0 + 0.35, 0.3, outB)
          return <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '20px 30px', borderBottom: j < 2 ? '2px solid #eef2f0' : 'none', opacity: clamp(q * 3), transform: `translateX(${(1 - q) * 60}px)` }}>
            <div style={{ width: 66, height: 66, borderRadius: 18, background: '#ecfdf3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={36}>{e}</Emo></div>
            <div style={{ flex: 1 }}><Tx f={SO} size={22} c="#5b6b63" w={700}>{n}</Tx><Tx f={SO} size={38} c="#0b2a1c" w={800} style={{ marginTop: 4, whiteSpace: 'nowrap' }}>{val(io3(n0))}</Tx></div>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: K.ver, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ck})` }}><Tx f={BU} size={28} c="#062a1a" w={400}>✓</Tx></div>
          </div>
        })}
      </div>
      {sis > 0 && <div style={{ position: 'absolute', left: 0, top: -34, width: 1000, textAlign: 'center', transform: `scale(${1.8 - 0.8 * sis}) rotate(${-3 * sis}deg)`, opacity: clamp(sis * 4) }}><span style={{ fontFamily: BU, fontSize: 40, color: K.tinta, background: K.oro, padding: '6px 26px', borderRadius: 14, border: '5px solid #fff', whiteSpace: 'nowrap', boxShadow: '0 8px 0 rgba(0,0,0,.35)' }}>SISTEMA A LA MEDIDA</span></div>}
    </div>
  )
}

/* ───── premio: llamada gratis de 30 min → botón ───── */
const Premio = ({ t, W, S, fin }) => {
  const a = S[8] - 0.1
  if (t < a) return null
  const ent = pr(t, a, 0.45, outB), gra = pr(t, W[8].gra - 0.05, 0.3, outB), boton = pr(t, S[9] - 0.08, 0.4, outB), salC = pr(t, S[9] - 0.12, 0.3, io3)
  const tap = clamp((t - W[9].lin) / 0.3), bote = Math.abs(Math.sin((t - W[9].aba) * 6)) * 14
  const conf = t >= W[8].gra ? Array.from({ length: 44 }, (_, i) => { const p = clamp((t - W[8].gra - rnd(i, 9) * 0.25) / 1.8); return { x: rnd(i, 1) * 1080 + Math.sin(t * 3 + i) * 30, y: -40 + p * (900 + rnd(i, 2) * 900), o: p > 0 ? 1 - p * 0.6 : 0, c: [K.oro, K.ros, K.cia, K.ver, '#fff'][i % 5], r: rnd(i, 7) * 360 + t * 400 } }) : []
  return (
    <>
      {salC < 1 && <div style={{ position: 'absolute', left: 40, top: 1262, width: 1000, height: 330, borderRadius: 34, background: `linear-gradient(150deg, ${K.oro}, #ff9a1f)`, border: '6px solid #fff', boxShadow: '0 18px 0 #a3530a, 0 0 60px #ffcf3f88', boxSizing: 'border-box', padding: '24px 40px', zIndex: 25, opacity: clamp(ent * 3) * (1 - salC), transform: `translateY(${(1 - ent) * 260 - salC * 80}px) scale(${1 - salC * 0.1})` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Emo size={40}>🏆</Emo><Tx f={SO} size={26} c={K.tinta} w={800} style={{ letterSpacing: 6 }}>TU PREMIO</Tx></div>
        <Tx f={BU} size={54} c={K.tinta} w={400} style={{ marginTop: 14, lineHeight: 1.05 }}>LLAMADA DE<br />DIAGNÓSTICO</Tx>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 16, background: K.tinta, borderRadius: 30, padding: '6px 22px' }}><Tx f={OR} size={30} c={K.oro} w={900}>⏱ 30 MIN</Tx></div>
        {gra > 0 && <div style={{ position: 'absolute', right: 26, top: 92, transform: `scale(${2.4 - 1.4 * gra}) rotate(${-10 * gra}deg)`, opacity: clamp(gra * 4) }}><span style={{ fontFamily: BU, fontSize: 84, color: '#fff', background: K.ros, padding: '2px 26px', borderRadius: 16, border: '7px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,.35)' }}>GRATIS</span></div>}
      </div>}
      {conf.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 14, height: 24, background: q.c, opacity: q.o, transform: `rotate(${q.r}deg)`, zIndex: 28 }} />)}
      {boton > 0 && <div style={{ position: 'absolute', left: 0, top: 1300 + bote * 0.4, width: 1080, textAlign: 'center', opacity: clamp(boton * 3), transform: `scale(${0.6 + 0.4 * boton})`, zIndex: 30 }}>
        <Tx f={SO} size={30} c="#fff" w={800} style={{ marginBottom: 18, letterSpacing: 2 }}>Responde 5 preguntas y elige tu hora</Tx>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 18, background: `linear-gradient(180deg, ${K.ros}, #d5106a)`, borderRadius: 70, padding: '22px 60px', border: '6px solid #fff', boxShadow: `0 ${12 - 8 * Math.sin(tap * Math.PI)}px 0 #8a0844, 0 0 50px ${K.ros}88`, transform: `translateY(${8 * Math.sin(tap * Math.PI)}px)` }}>
          <Tx f={BU} size={54} c="#fff" w={400} style={{ whiteSpace: 'nowrap' }}>AGENDA GRATIS</Tx><Tx f={BU} size={54} c="#fff" w={400} style={{ transform: `translateY(${bote}px)` }}>↓</Tx>
        </div>
        <Emo size={90} style={{ position: 'absolute', left: 740, top: 150 - 18 * Math.sin(tap * Math.PI) + (1 - boton) * 90 }}>👆</Emo>
      </div>}
    </>
  )
}

/* ───── subtítulo cinético de 3 colores dentro del marco (se oculta durante las preguntas: ahí la tarjeta es el karaoke) ───── */
const Subs = ({ t, fr, S, R }) => {
  if (t >= S[2] + 0.12 && t < R.b + 0.05) return null
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0)
      if (cur.length >= 3 || largo >= 18 || (/[,:.?!]$/.test(p.w) && cur.length >= 1) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.2) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.16, outB)
  return (
    <div style={{ position: 'absolute', left: WIN.x, width: WIN.w, top: BOT - 150, display: 'flex', justifyContent: 'center', zIndex: 90, transform: `scale(${0.75 + 0.25 * q})`, opacity: clamp(q * 3) }}>
      <div style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center' }}>
        {z.p.map((p, i) => {
          const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03)
          return <span key={i} style={{ fontFamily: SO, fontWeight: 800, fontSize: 66, lineHeight: 1.15, margin: '0 8px', padding: '0 12px', borderRadius: 14, color: act ? K.tinta : p.k ? K.ros : '#fff', background: act ? K.oro : 'transparent', WebkitTextStroke: act ? '0' : '3px #12041e', paintOrder: 'stroke fill', textShadow: act ? 'none' : '0 5px 0 rgba(0,0,0,.6)', opacity: on ? 1 : 0.5, transform: `scale(${act ? 1.08 : 1}) rotate(${act ? -2 : 0}deg)`, display: 'inline-block' }}>{p.w.replace(/[.,]$/, '')}</span>
        })}
      </div>
    </div>
  )
}

export const Pauta7 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E0 = hitos(frases, grupos), h = E0[0].h, W = h.w, S = h.s, E = h.e, R = h.reloj
  const c = animo(t, W, S, R)
  const golpes = [W[1].mal, R.b, W[5].ctl, W[8].gra]
  const sh = golpes.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  const rojo = [W[1].mal, R.b, W[5].ctl].reduce((s, k) => (t >= k ? Math.max(s, Math.exp(-(t - k) * 5)) : s), 0)
  const alerta = (t >= W[1].mal && t < S[2] - 0.15) || (t >= R.b && t < S[7] - 0.12)
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#888', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1, width: 1080, height: 1919, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -1, width: 1080, height: 1920, transform: `translate(${Math.sin(t * 90) * 7 * sh}px, ${Math.cos(t * 77) * 7 * sh}px)` }}>
          <Marco t={t} c={c} alerta={alerta} />
          <Cabecera t={t} c={c} W={W} S={S} E={E} R={R} />
          <Gancho t={t} W={W} S={S} />
          {[2, 3, 4].map((i) => <Pregunta key={i} t={t} fr={frases} i={i} k={i - 2} W={W} S={S} R={R} />)}
          <Marcador t={t} W={W} S={S} R={R} />
          <Respuestas t={t} W={W} S={S} />
          <Premio t={t} W={W} S={S} fin={h.fin} />
          <Subs t={t} fr={frases} S={S} R={R} />
          {rojo > 0.02 && <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, transparent 35%, ${K.roj})`, opacity: rojo * 0.55, zIndex: 95 }} />}
        </div>
      </div>
    </AbsoluteFill>
  )
}
