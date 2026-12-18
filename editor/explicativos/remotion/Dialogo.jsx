// Diseño «dialogo» (NIOVA · sketch animado): oficina con tres personajes (Don Carlos, Laura y Nico de NIOVA) cuya boca sigue el volumen de cada voz,
// gestos, parpadeo y emociones; arriba aparecen el Excel viejo, la plataforma, el informe y el cierre. Cámara que empuja hacia quien habla.
import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-dialogo.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, useFuentes, tipea, rnd } from './Tomas.jsx'
import { Chispas } from './Hawas.jsx'

const FPS = 30
const P = { navy: '#0b1030', navy2: '#18205a', ind: '#5b5bf0', cia: '#22d3ee', roj: '#ef4452', ver: '#22b573', amb: '#ffb02e', ros: '#ff7aa2', bla: '#ffffff' }
const GRAD = `linear-gradient(135deg, ${P.ind}, ${P.cia})`
const rad = (d) => (d * Math.PI) / 180
const lerp = (a, b, k) => a + (b - a) * k
const POS = { carlos: 850, laura: 235, nico: 540 }
const NOM = { carlos: 'DON CARLOS', laura: 'LAURA', nico: 'NICO · NIOVA' }
const COL = { carlos: P.amb, laura: P.ros, nico: P.cia }

/* ───────── personaje ───────── */
const ROPA = { carlos: '#1d2a5c', laura: '#1fa397', nico: '#4b4be0' }
const PIEL = { carlos: '#dca57e', laura: '#f0c19a', nico: '#c78c61' }
const PELO = { carlos: '#9aa0a8', laura: '#2b1a14', nico: '#17120f' }
const SEMILLA = { carlos: 0.7, laura: 2.1, nico: 4.3 }
const BROW = {
  neutro: [[138, 150, 182, 150], [218, 150, 262, 150]], molesto: [[138, 144, 182, 162], [218, 162, 262, 144]], asombro: [[138, 130, 182, 128], [218, 128, 262, 130]],
  feliz: [[138, 146, 182, 140], [218, 140, 262, 146]], nervioso: [[138, 162, 182, 144], [218, 144, 262, 162]], triste: [[138, 160, 182, 146], [218, 146, 262, 160]], esperanza: [[138, 150, 182, 140], [218, 140, 262, 150]],
}
const CURVA = { neutro: 2, molesto: -12, asombro: 0, feliz: 16, nervioso: -5, triste: -14, esperanza: 8 }

const Personaje = ({ q, t, x, y = 900, s = 0.95, boca = 0, emo = 'neutro', gesto = 0, mira = 0, o = 1, extra = 0, rojo = 0, pulso = 0, sx = 1, sy = 1 }) => {
  const sd = SEMILLA[q], skin = PIEL[q], pelo = PELO[q], ropa = ROPA[q]
  const parp = ((t + sd) % 3.4) < 0.13 ? 0.08 : 1
  const hab = boca > 0 || gesto > 0.05
  const dy = hab ? Math.sin(t * 9 + sd) * 3 * gesto : Math.sin(t * 1.6 + sd) * 2 + extra
  const tilt = Math.sin(t * 2.3 + sd) * 1.5 + (emo === 'triste' ? -4 : emo === 'esperanza' ? 3 : 0) + (hab ? Math.sin(t * 5 + sd) * 2 * gesto : 0)
  const cur = CURVA[emo] ?? 0
  const [bl, br] = BROW[emo] ?? BROW.neutro
  const arco = emo === 'feliz'
  const rEye = emo === 'asombro' ? 21 : 17, pup = emo === 'asombro' ? 6 : 8
  const jit = emo === 'nervioso' ? Math.sin(t * 17 + sd) * 3 : 0
  // brazos: hacia abajo (ocultos tras el escritorio) o levantados gesticulando
  const brazo = (lado, fase) => {
    const w = Math.sin(t * 6.5 + fase + sd) * 22 * gesto, w2 = Math.sin(t * 4.1 + fase * 2) * 10 * gesto
    const a1 = lerp(14, 34 + w2, gesto), a2 = lerp(4, 150 + w, gesto)
    const sx = 200 + lado * 112, sy = 408
    const p1 = [sx + lado * Math.sin(rad(a1)) * 95, sy + Math.cos(rad(a1)) * 95]
    const ang = a1 - a2
    const p2 = [p1[0] + lado * Math.sin(rad(ang)) * 92, p1[1] + Math.cos(rad(ang)) * 92]
    return <g key={lado}>
      <polyline points={`${sx},${sy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill="none" stroke={ropa} strokeWidth="50" strokeLinecap="round" strokeLinejoin="round" />
      {q === 'carlos' && <circle cx={p2[0]} cy={p2[1]} r="27" fill="#fff" />}
      <circle cx={p2[0]} cy={p2[1]} r="25" fill={skin} />
    </g>
  }
  const abierta = hab ? clamp(boca) : 0
  const sonrisa = cur
  return (
    <div style={{ position: 'absolute', left: x - 200 * s, top: y, width: 400, height: 560, opacity: o, transform: `translate(${200 * s * (1 - (1 + pulso) * sx)}px, ${560 * s * (1 - (1 + pulso) * sy)}px) scale(${s * (1 + pulso) * sx}, ${s * (1 + pulso) * sy})`, transformOrigin: '0 0' }}>
      <svg width="400" height="560" viewBox="0 0 400 560" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id={`pi${q}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={skin} /><stop offset="1" stopColor={skin} stopOpacity=".86" /></linearGradient>
        </defs>
        <g transform={`translate(0 ${dy * 0.6})`}>
          {q === 'laura' && <path d="M95 200 Q66 390 108 480 L292 480 Q334 390 305 200 Q300 78 200 76 Q100 78 95 200Z" fill={pelo} />}
          {/* torso */}
          <path d="M52 560 L66 410 Q86 346 150 334 L250 334 Q314 346 334 410 L348 560 Z" fill={ropa} />
          {q === 'carlos' && <><polygon points="162,334 238,334 200,440" fill="#fff" /><polygon points="192,350 208,350 216,426 200,448 184,426" fill="#c0283c" /><polygon points="162,334 200,380 150,360" fill="#13204a" /><polygon points="238,334 200,380 250,360" fill="#13204a" /></>}
          {q === 'laura' && <polygon points="166,334 234,334 200,392" fill={skin} />}
          {q === 'nico' && <><polygon points="168,334 232,334 200,372" fill={skin} /><polygon points="150,336 182,336 200,372 168,360" fill="#3b3bc0" /><polygon points="250,336 218,336 200,372 232,360" fill="#3b3bc0" />
            <rect x="248" y="402" width="76" height="30" rx="9" fill="url(#gradn)" /><text x="286" y="424" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="19" fill="#fff">NIOVA</text></>}
          <defs><linearGradient id="gradn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a7aff" /><stop offset="1" stopColor={P.cia} /></linearGradient></defs>
          {/* cuello */}
          <rect x="172" y="285" width="56" height="64" rx="18" fill={skin} /><rect x="172" y="320" width="56" height="26" fill="#000" opacity=".1" />
          {brazo(-1, 0)}{brazo(1, 1.7)}
        </g>
        <g transform={`translate(0 ${dy}) rotate(${tilt} 200 290)`}>
          <ellipse cx="108" cy="198" rx="15" ry="24" fill={skin} /><ellipse cx="292" cy="198" rx="15" ry="24" fill={skin} />
          <ellipse cx="200" cy="190" rx="92" ry="104" fill={`url(#pi${q})`} />
          {rojo > 0 && <ellipse cx="200" cy="190" rx="92" ry="104" fill="#ff2d2d" opacity={rojo * 0.42} />}
          {q === 'carlos' && <><ellipse cx="116" cy="170" rx="18" ry="34" fill={pelo} /><ellipse cx="284" cy="170" rx="18" ry="34" fill={pelo} /><path d="M112 150 Q118 96 200 90 Q282 96 288 150 Q268 118 200 116 Q132 118 112 150Z" fill={pelo} /></>}
          {q === 'laura' && <><path d="M104 180 Q128 90 214 96 Q292 104 296 182 Q252 128 182 136 Q128 144 104 180Z" fill={pelo} /><circle cx="106" cy="236" r="9" fill="#f0c04a" /><circle cx="294" cy="236" r="9" fill="#f0c04a" /></>}
          {q === 'nico' && <path d="M106 168 Q104 82 200 80 Q296 82 294 168 Q276 116 206 112 Q150 110 124 134 Q112 146 106 168Z" fill={pelo} />}
          {/* cejas */}
          <line x1={bl[0]} y1={bl[1]} x2={bl[2]} y2={bl[3]} stroke={pelo} strokeWidth="10" strokeLinecap="round" />
          <line x1={br[0]} y1={br[1]} x2={br[2]} y2={br[3]} stroke={pelo} strokeWidth="10" strokeLinecap="round" />
          {/* ojos */}
          {arco ? <>
            <path d="M140 190 Q160 168 180 190" fill="none" stroke="#2a1a14" strokeWidth="7" strokeLinecap="round" /><path d="M220 190 Q240 168 260 190" fill="none" stroke="#2a1a14" strokeWidth="7" strokeLinecap="round" />
          </> : [160, 240].map((ex) => <g key={ex}>
            <ellipse cx={ex} cy="188" rx={rEye} ry={rEye * 1.12 * parp * (emo === 'molesto' ? 0.7 : 1)} fill="#fff" />
            <circle cx={ex + mira * 5 + jit} cy={188 + (emo === 'molesto' ? 2 : 0)} r={pup} fill="#2a1a14" opacity={parp > 0.5 ? 1 : 0} />
            <circle cx={ex + mira * 5 + jit + 3} cy={184} r="2.6" fill="#fff" opacity={parp > 0.5 ? 1 : 0} />
          </g>)}
          {q === 'carlos' && <g fill="none" stroke="#1c1c24" strokeWidth="5"><circle cx="160" cy="188" r="30" /><circle cx="240" cy="188" r="30" /><line x1="190" y1="186" x2="210" y2="186" /></g>}
          {(emo === 'feliz' || emo === 'esperanza') && <><ellipse cx="136" cy="226" rx="20" ry="11" fill="#ff7a8a" opacity=".32" /><ellipse cx="264" cy="226" rx="20" ry="11" fill="#ff7a8a" opacity=".32" /></>}
          {/* nariz */}
          <path d="M197 206 Q186 228 202 231" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="5" strokeLinecap="round" />
          {q === 'carlos' && <path d="M162 242 Q200 222 238 242 Q218 258 200 248 Q182 258 162 242Z" fill={pelo} />}
          {/* boca */}
          {abierta > 0.12 || emo === 'asombro' && !hab ? (() => {
            const ab = emo === 'asombro' && !hab ? 0.35 : abierta
            return <g>
              <ellipse cx="200" cy={256 + ab * 6} rx={20 + ab * 8 + (cur > 8 ? 5 : 0)} ry={5 + ab * 26} fill="#4a1414" />
              {ab > 0.32 && <rect x={200 - 15 - ab * 4} y={256 + ab * 6 - 5 - ab * 26 + 2} width={30 + ab * 8} height="8" rx="3" fill="#fff" />}
              {ab > 0.25 && <ellipse cx="200" cy={256 + ab * 6 + ab * 14} rx={12 + ab * 4} ry={ab * 8} fill="#e0707a" />}
            </g>
          })() : <path d={`M174 254 Q200 ${254 + sonrisa * 2} 226 254`} fill="none" stroke="#5a2a22" strokeWidth="6" strokeLinecap="round" />}
          {emo === 'nervioso' && <g transform={`translate(0 ${((t * 40) % 50)})`} opacity={1 - ((t * 40) % 50) / 50}><path d="M296 110 Q288 130 296 138 Q306 130 296 110Z" fill="#7fd4ff" /></g>}
        </g>
      </svg>
    </div>
  )
}

/* ───────── oficina ───────── */
const Oficina = ({ t }) => (
  <>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(#e4ebf9, #c7d4ef 70%, #b6c6e6)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 880, height: 6, background: 'rgba(11,16,48,.12)' }} />
    {/* ventana con ciudad */}
    <div style={{ position: 'absolute', left: 50, top: 250, width: 300, height: 380, borderRadius: 20, background: 'linear-gradient(#8ec9ff, #d9f1ff)', border: '10px solid #fff', boxShadow: '0 12px 30px rgba(11,16,48,.25)', overflow: 'hidden' }}>
      {[[0, 150, 70], [70, 220, 60], [130, 120, 80], [210, 190, 70]].map(([x, h, w], i) => <div key={i} style={{ position: 'absolute', left: x, bottom: 0, width: w, height: h, background: i % 2 ? '#7aa0d0' : '#5f87bd' }} />)}
      <div style={{ position: 'absolute', left: ((t * 8) % 340) - 60, top: 40, width: 90, height: 26, borderRadius: 14, background: '#fff', opacity: 0.85 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 8, background: '#fff' }} /><div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 8, background: '#fff' }} />
    </div>
    {/* reloj */}
    <div style={{ position: 'absolute', left: 470, top: 270, width: 140, height: 140, borderRadius: '50%', background: '#fff', border: `8px solid ${P.navy}`, boxShadow: '0 10px 24px rgba(11,16,48,.25)' }}>
      <div style={{ position: 'absolute', left: 62, top: 22, width: 6, height: 48, background: P.navy, borderRadius: 3, transformOrigin: '3px 48px', transform: `rotate(${t * 6}deg)` }} />
      <div style={{ position: 'absolute', left: 62, top: 40, width: 6, height: 30, background: P.roj, borderRadius: 3, transformOrigin: '3px 30px', transform: `rotate(${t * 0.5 + 90}deg)` }} />
    </div>
    {/* estante */}
    <div style={{ position: 'absolute', left: 700, top: 270, width: 320, height: 330 }}>
      {[0, 1].map((r) => <div key={r} style={{ position: 'absolute', left: 0, right: 0, top: 150 + r * 160, height: 14, background: '#8a5a30', borderRadius: 4 }} />)}
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 12 + i * 33, top: 150 - 70 - (i % 3) * 14, width: 26, height: 70 + (i % 3) * 14, background: [P.ind, P.cia, P.amb, P.ros, '#6bd1a3'][i % 5], borderRadius: 4 }} />)}
      <Emo size={80} style={{ position: 'absolute', left: 230, top: 210 }}>🪴</Emo>
    </div>
  </>
)

const Escritorio = ({ t, boca }) => (
  <>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1370, bottom: 0, background: 'linear-gradient(#c58a52, #9a6a3a 18%, #8a5a30)', boxShadow: '0 -14px 30px rgba(11,16,48,.28)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 14, background: 'rgba(255,255,255,.28)' }} />
    </div>
    {/* portátil de Laura (tapa por detrás) */}
    <div style={{ position: 'absolute', left: 130, top: 1262, width: 250, height: 150, borderRadius: '14px 14px 4px 4px', background: 'linear-gradient(#d5dae6, #aeb6c8)', boxShadow: '0 10px 20px rgba(0,0,0,.3)' }}>
      <div style={{ position: 'absolute', left: 110, top: 54, width: 30, height: 30, borderRadius: '50%', background: '#fff', opacity: 0.7 }} />
    </div>
    {/* monitor de Carlos */}
    <div style={{ position: 'absolute', left: 730, top: 1230, width: 240, height: 160, borderRadius: 14, background: 'linear-gradient(#2a2f45, #171a2a)', boxShadow: '0 10px 20px rgba(0,0,0,.35)' }}>
      <div style={{ position: 'absolute', left: 105, top: 60, width: 30, height: 30, borderRadius: '50%', background: '#fff', opacity: 0.3 }} />
    </div>
    <div style={{ position: 'absolute', left: 60, top: 1350, fontSize: 70 }}><Emo size={70}>☕</Emo>
      {[0, 1].map((i) => <div key={i} style={{ position: 'absolute', left: 14 + i * 22, top: -((t * 30 + i * 18) % 50), width: 8, height: 26, borderRadius: 6, background: '#fff', opacity: 0.5 - (((t * 30 + i * 18) % 50) / 120) }} />)}</div>
    <div style={{ position: 'absolute', left: 980, top: 1340 }}><Emo size={64}>📄</Emo></div>
  </>
)

/* ───────── tarjetas ───────── */
const Tarjeta = ({ t, a, b, x = 60, y = 240, w = 960, h = 640, rot = 0, borde = P.bla, children }) => {
  if (t < a - 0.05 || t > b + 0.4) return null
  const q = pr(t, a, 0.45, outB), sal = pr(t, b, 0.3, io3)
  return (
    <Abs x={x} y={y - sal * 180} o={clamp(q * 3) * (1 - sal)} s={0.82 + 0.18 * q} r={rot + (1 - q) * 5}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: 34, overflow: 'hidden', background: '#fff', border: `6px solid ${borde}`, boxShadow: '0 32px 70px rgba(11,16,48,.5)' }}>{children(t - a)}</div>
    </Abs>
  )
}

const FILAS = [
  ['NOMBRE', 'FECHA', 'MOTIVO', 'HORAS', 'OBS.'], ['Pedro G.', '12/03', 'cita méd.', '2', ''], ['pedro g', '12/03', 'cita med', '2h', '¿repetido?'], ['Marta R.', '', 'personal', '?', ''],
  ['J. Ruiz', '03/04', '3 días??', '—', 'ver nota'], ['Ana', 'lunes', 'calamidad', '4', ''], ['Luis M.', '', '', '', ''], ['PEDRO', '28/04', 'trámite', '1.5', '#¿REF!'], ['Marta', '15/05', 'médico', '3', ''], ['Sofía C.', '—', '—', '—', 'no anotó'],
]
const ANCH = [230, 150, 210, 120, 200]
const Excel = ({ lt, cinco, quien }) => (
  <div style={{ width: '100%', height: '100%', background: '#fff', fontFamily: "'Helvetica Neue', Arial, sans-serif", position: 'relative' }}>
    <div style={{ height: 66, background: '#1d6f42', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px' }}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: '50%', background: c }} />)}
      <T size={26} c="#fff" w={500} style={{ marginLeft: 10 }}>Permisos_2026_FINAL_v3 (2).xlsx</T>
    </div>
    <div style={{ height: 44, background: '#eef1f5', display: 'flex', alignItems: 'center', padding: '0 20px', borderBottom: '2px solid #d7dce4' }}><T size={24} c="#556" w={500}>fx</T></div>
    <div style={{ transform: `translateY(${-Math.max(0, lt - 3) * 14}px)` }}>
      {FILAS.map((f, i) => {
        const v = clamp((lt - 0.3 - i * 0.2) / 0.2)
        return <div key={i} style={{ display: 'flex', height: 50, opacity: v, transform: `translateX(${(1 - v) * -40}px)`, background: i === 0 ? '#d9e8df' : i % 2 ? '#fff' : '#f7f8fa' }}>
          <div style={{ width: 44, background: '#eef1f5', borderRight: '2px solid #d7dce4' }} />
          {f.map((c, j) => {
            const malo = i > 0 && (c === '' || c === '?' || c === '—' || /REF|nota|repet|anot|\?\?/.test(c))
            return <div key={j} style={{ width: ANCH[j], borderRight: '2px solid #e1e5ec', borderBottom: '2px solid #e1e5ec', display: 'flex', alignItems: 'center', padding: '0 12px', background: malo ? (lt > 1.8 && Math.floor(lt * 3) % 2 ? '#ffb3b8' : '#ffd6d9') : 'transparent' }}>
              <T size={26} c={i === 0 ? '#1d6f42' : malo ? P.roj : '#2b3140'} w={i === 0 ? 700 : 500}>{c}</T>
            </div>
          })}
        </div>
      })}
    </div>
    {[['¿quién faltó más?', 640, 150, 5, 1.9], ['ver nota 📝', 700, 300, -6, 2.7], ['pedir a RRHH!!', 720, 470, 4, 3.4]].map(([tx, x, y, r, t0], i) => {
      const q = pr(lt, t0, 0.35, outB)
      return <Abs key={i} x={x} y={y} o={clamp(q * 3)} s={0.5 + 0.5 * q} r={r}><div style={{ width: 230, padding: '14px 16px', background: '#ffe97a', boxShadow: '0 12px 22px rgba(0,0,0,.28)' }}><T size={28} c="#4a3b00" w={500}>{tx}</T></div></Abs>
    })}
    {cinco > 0.01 && <Abs x={300} y={545} o={clamp(cinco * 3)} s={0.5 + 0.5 * cinco} r={-4}><div style={{ background: P.roj, border: '5px solid #fff', borderRadius: 26, padding: '6px 26px', boxShadow: '0 14px 30px rgba(0,0,0,.4)' }}><T size={54}>⏱ 5:00 por persona</T></div></Abs>}
    {quien > 0.01 && <Abs x={30} y={500} o={clamp(quien * 3)} s={0.6 + 0.4 * quien} r={3}><div style={{ background: P.navy, border: `5px solid ${P.amb}`, borderRadius: 26, padding: '6px 26px', boxShadow: '0 14px 30px rgba(0,0,0,.4)' }}><T size={50} c={P.amb}>❓ ¿QUIÉN? ¿POR QUÉ? ¿CUÁNTO?</T></div></Abs>}
  </div>
)

const Plataforma = ({ lt, uno }) => {
  const nom = tipea('María Gómez', lt, 0.5, 14), mot = pr(lt, 1.3, 0.3, outB), fec = pr(lt, 1.7, 0.3, outB), dur = tipea('2 horas', lt, 1.95, 12)
  const clic = lt > 2.45, toast = pr(lt, 2.55, 0.4, outB), ant = pr(lt, 0.25, 0.4, outB), aho = pr(lt, uno, 0.4, outB)
  const campo = (et, v, y, ok) => <Abs x={250} y={y}><T size={22} c="#6a7390" w={500}>{et}</T><div style={{ marginTop: 6, width: 440, height: 62, borderRadius: 16, background: '#f3f5fb', border: `3px solid ${ok ? P.ind : '#dfe3f0'}`, display: 'flex', alignItems: 'center', padding: '0 18px' }}><T size={30} c={P.navy} w={500}>{v}</T></div></Abs>
  return (
    <div style={{ width: '100%', height: '100%', background: '#f6f8ff', position: 'relative' }}>
      <div style={{ height: 70, background: GRAD, display: 'flex', alignItems: 'center', padding: '0 26px', gap: 14 }}><Emo size={36}>🗂️</Emo><T size={32}>Gestión de permisos</T></div>
      <div style={{ position: 'absolute', left: 0, top: 70, bottom: 0, width: 190, background: P.navy, padding: '24px 0' }}>
        {['➕ Registrar', '📋 Historial', '📊 Informes', '👥 Personal'].map((m, i) => <div key={m} style={{ padding: '16px 20px', background: i === 0 ? P.ind : 'transparent' }}><T size={24} w={500}>{m}</T></div>)}
      </div>
      {campo('EMPLEADO', nom + (lt < 1.3 ? '|' : ''), 100, lt < 1.3)}
      <Abs x={250} y={210}><T size={22} c="#6a7390" w={500}>MOTIVO</T><div style={{ marginTop: 6, display: 'flex', gap: 10 }}>{['Salud', 'Trámite', 'Personal'].map((m, i) => <div key={m} style={{ padding: '10px 22px', borderRadius: 30, background: i === 0 && mot > 0.5 ? P.ind : '#e8ebf6', transform: `scale(${i === 0 ? 1 + 0.12 * Math.sin(mot * Math.PI) : 1})` }}><T size={26} c={i === 0 && mot > 0.5 ? '#fff' : '#55607f'} w={500}>{m}</T></div>)}</div></Abs>
      {campo('FECHA', fec > 0.5 ? 'Hoy · 27 nov' : '', 320, false)}
      <Abs x={730} y={320}><T size={22} c="#6a7390" w={500}>DURACIÓN</T><div style={{ marginTop: 6, width: 170, height: 62, borderRadius: 16, background: '#f3f5fb', border: '3px solid #dfe3f0', display: 'flex', alignItems: 'center', padding: '0 18px' }}><T size={30} c={P.navy} w={500}>{dur}</T></div></Abs>
      <Abs x={250} y={450} s={clic && lt < 2.7 ? 0.94 : 1}><div style={{ width: 440, height: 74, borderRadius: 18, background: clic ? P.ver : GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(91,91,240,.4)' }}><T size={32}>{clic ? '✓ Guardado' : 'Guardar permiso'}</T></div></Abs>
      {toast > 0.01 && <Abs x={700} y={470} o={clamp(toast * 3)} s={0.6 + 0.4 * toast}><div style={{ background: '#fff', border: `4px solid ${P.ver}`, borderRadius: 20, padding: '10px 20px', boxShadow: '0 12px 26px rgba(0,0,0,.2)' }}><T size={26} c={P.ver}>✓ Permiso registrado</T></div></Abs>}
      <Abs x={690} y={110} o={clamp(ant * 3)} s={0.6 + 0.4 * ant} r={-4}><div style={{ background: P.roj, borderRadius: 24, padding: '8px 22px', border: '4px solid #fff', boxShadow: '0 12px 26px rgba(0,0,0,.3)', position: 'relative' }}><T size={24} w={500}>ANTES</T><T size={52} style={{ textDecoration: aho > 0.3 ? 'line-through' : 'none' }}>5:00</T></div></Abs>
      {aho > 0.01 && <Abs x={700} y={235} o={clamp(aho * 3)} s={0.4 + 0.6 * aho} r={3}><div style={{ background: P.ver, borderRadius: 24, padding: '8px 22px', border: '4px solid #fff', boxShadow: '0 12px 26px rgba(0,0,0,.3)' }}><T size={24} w={500}>AHORA</T><T size={64}>1:00</T></div></Abs>}
    </div>
  )
}

const NOMBRES = [['María G.', 0.92, '14'], ['Pedro S.', 0.7, '11'], ['Ana R.', 0.55, '8'], ['Luis M.', 0.4, '6'], ['Sofía C.', 0.26, '4']]
const MOT = [['Salud', 38, P.ind], ['Trámite', 27, P.cia], ['Personal', 21, P.amb], ['Calamidad', 14, P.roj]]
const Informe = ({ lt }) => {
  const R = 78, C2 = 2 * Math.PI * R
  let acc = 0
  return (
    <div style={{ width: '100%', height: '100%', background: '#f6f8ff', position: 'relative' }}>
      <div style={{ height: 70, background: GRAD, display: 'flex', alignItems: 'center', padding: '0 26px', gap: 14 }}><Emo size={36}>📊</Emo><T size={32}>Informe de permisos</T><T size={22} w={500} style={{ marginLeft: 'auto', opacity: 0.85 }}>datos de ejemplo</T></div>
      {[['PERMISOS', '128', P.ind], ['HORAS', '412', P.cia], ['MÁS FRECUENTE', 'Salud', P.amb]].map(([a, b, c], i) => {
        const q = pr(lt, 0.3 + i * 0.15, 0.4, outB)
        return <Abs key={a} x={30 + i * 310} y={92} o={clamp(q * 3)} s={0.7 + 0.3 * q}><div style={{ width: 290, height: 104, borderRadius: 22, background: '#fff', border: `4px solid ${c}`, padding: '10px 18px', boxShadow: '0 10px 22px rgba(11,16,48,.12)' }}><T size={20} c="#6a7390" w={500}>{a}</T><T size={52} c={P.navy}>{b}</T></div></Abs>
      })}
      <Abs x={30} y={222}><T size={24} c={P.navy}>QUIÉN SACA MÁS PERMISOS</T>
        {NOMBRES.map(([n, v, c], i) => {
          const g = out3(clamp((lt - 0.8 - i * 0.15) / 0.7))
          return <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}><T size={24} c={P.navy} w={500} style={{ width: 130 }}>{n}</T>
            <div style={{ width: 360, height: 40, borderRadius: 20, background: '#e4e8f5', overflow: 'hidden' }}><div style={{ width: `${v * 100 * g}%`, height: '100%', background: i === 0 ? `linear-gradient(90deg, ${P.amb}, ${P.roj})` : GRAD, borderRadius: 20 }} /></div>
            <T size={24} c={P.navy} style={{ opacity: g }}>{c}</T></div>
        })}
      </Abs>
      <Abs x={640} y={222}><T size={24} c={P.navy}>MOTIVOS</T>
        <svg width="280" height="200" viewBox="0 0 200 200" style={{ marginTop: 6, marginLeft: -4 }}><g transform="rotate(-90 100 100)">
          {MOT.map(([n, v, c]) => { const len = (v / 100) * C2 * out3(clamp((lt - 1.1) / 1.0)); const off = acc; acc += (v / 100) * C2; return <circle key={n} cx="100" cy="100" r={R} fill="none" stroke={c} strokeWidth="34" strokeDasharray={`${len} ${C2}`} strokeDashoffset={-off} /> })}
        </g></svg>
        <div style={{ marginTop: 4 }}>{MOT.map(([n, v, c]) => <div key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginRight: 14 }}><div style={{ width: 14, height: 14, borderRadius: 4, background: c }} /><T size={20} c={P.navy} w={500}>{n}</T></div>)}</div>
      </Abs>
      {lt > 2.0 && <Abs x={430} y={190} o={clamp(pr(lt, 2.0, 0.4, outB) * 3)} s={0.4 + 0.6 * pr(lt, 2.0, 0.4, outB)} r={-8}><div style={{ background: P.amb, border: '4px solid #fff', borderRadius: 20, padding: '4px 16px', boxShadow: '0 10px 22px rgba(0,0,0,.25)' }}><T size={26} c={P.navy}>👑 ¡quien más!</T></div></Abs>}
      <Abs x={30} y={580} o={clamp(pr(lt, 2.3, 0.4) * 3)}><T size={24} c={P.navy} w={500}>⏱ tiempo total · 👤 quién · 📝 motivo — todo en un vistazo</T></Abs>
    </div>
  )
}

const Cierre = ({ lt, texto }) => {
  const env = lt > 2.0, q = pr(lt, 0.2, 0.5, outB)
  return (
    <div style={{ width: '100%', height: '100%', background: `linear-gradient(160deg, ${P.navy}, ${P.navy2})`, position: 'relative' }}>
      <Abs x={0} y={30} style={{ width: 948, textAlign: 'center' }}><div style={{ display: 'inline-block', background: GRAD, borderRadius: 24, padding: '6px 34px' }}><T size={64}>NIOVA.IA</T></div></Abs>
      <Abs x={0} y={140} style={{ width: 948, textAlign: 'center' }} o={clamp(q * 3)}><T size={36} c={P.cia} w={500}>Procesos automatizados que corren solos</T></Abs>
      <Abs x={34} y={250} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <div style={{ width: 880, background: '#fff', borderRadius: 34, padding: '20px 28px' }}><T size={24} c="#777" w={500}>Añade un comentario…</T>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 16, background: '#f2f2f2', borderRadius: 50, padding: '8px 22px', border: `3px solid ${P.ind}` }}>
            <T size={52} c="#111" style={{ flex: 1 }}>{env ? 'CONTROL' : tipea('CONTROL', lt, 0.7, 8)}{!env && <span style={{ color: P.ind, opacity: Math.floor(lt * 3) % 2 ? 0 : 1 }}>|</span>}</T>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: env ? P.ver : P.ind, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={36}>{env ? '✓' : '➤'}</T></div>
          </div></div>
      </Abs>
      <Abs x={0} y={470} style={{ width: 948, textAlign: 'center' }} o={clamp(pr(lt, 2.2, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(lt, 2.2, 0.4, outB)}><div style={{ display: 'inline-block', background: P.amb, borderRadius: 30, padding: '6px 34px', border: '5px solid #fff' }}><T size={46} c={P.navy}>📞 DIAGNÓSTICO GRATIS · 30 MIN</T></div></Abs>
    </div>
  )
}

/* ───────── subtítulos ───────── */
const Subs = ({ t, L }) => {
  const i = L.reduce((a, l, j) => (t >= l.ini - 0.05 && t <= l.fin + 0.25 ? j : a), -1)
  if (i < 0) return null
  const l = L[i], trozos = []
  let cur = []
  l.palabras.forEach((p, j) => {
    cur.push(p)
    const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
    if (cur.length >= 4 || largo >= 22 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === l.palabras.length - 1) { trozos.push(cur); cur = [] }
  })
  const k = Math.max(0, trozos.findIndex((z, n) => t < (trozos[n + 1]?.[0].t0 ?? 1e9) - 0.03))
  const z = trozos[k], q = pr(t, z[0].t0 - 0.05, 0.16, outB)
  return (
    <div style={{ position: 'absolute', left: 24, right: 24, top: 1560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 60, transform: `translateY(${(1 - q) * 16}px) scale(${0.95 + 0.05 * q})` }}>
      <div style={{ background: COL[l.quien], borderRadius: 20, padding: '2px 22px' }}><T size={28} c={P.navy}>{NOM[l.quien]}</T></div>
      <T size={60} style={{ whiteSpace: 'nowrap', background: 'rgba(11,16,48,.92)', padding: '8px 26px', borderRadius: 30, boxShadow: '0 10px 26px rgba(0,0,0,.45)' }}>
        {z.map((p, n) => <span key={n} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 12, background: p.k ? GRAD : 'transparent', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

/* ───────── escena ───────── */
export const Dialogo = ({ lineas: L }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const h = hitos(L)
  const act = L.findIndex((l) => t >= l.ini - 0.1 && t <= l.fin + 0.15)
  const ult = L.reduce((a, l, i) => (l.ini <= t + 0.1 ? i : a), 0)
  const foco = L[act >= 0 ? act : ult]
  // cámara: se acerca a quien habla (suave)
  const pasado = L.slice(0, ult).at(-1)
  const camX = lerp(POS[pasado?.quien ?? foco.quien], POS[foco.quien], io3(clamp((t - foco.ini + 0.1) / 0.5)))
  const zoom = 1 + 0.045 + 0.02 * Math.sin(t * 0.5) + (act >= 0 ? 0.03 * pr(t, foco.ini, 0.8) : 0)
  const emoDe = (q) => { let e = 'neutro'; for (const l of L) { if (l.ini <= t + 0.05 && l.emo?.[q]) e = l.emo[q] } return e }
  const estado = (q) => {
    const l = L.find((x) => x.quien === q && t >= x.ini && t <= x.fin)
    const todas = L.filter((x) => x.quien === q)
    let ges = 0
    todas.forEach((x) => { ges = Math.max(ges, pr(t, x.ini, 0.25) * (1 - pr(t, x.fin - 0.05, 0.3))) })
    return { boca: l ? (l.env[Math.min(l.env.length - 1, Math.floor((t - l.ini) * FPS))] ?? 0) : 0, gesto: ges }
  }
  const mirar = (q, x) => (foco.quien === q ? 0 : Math.sign(POS[foco.quien] - x))
  const nicoX = lerp(-260, POS.nico, io3(clamp((t - h.entra0) / (h.entra1 - h.entra0))))
  const nicoVisible = t >= h.entra0 - 0.1
  const caminando = t >= h.entra0 && t < h.entra1
  const wt = (i, re) => (L[i].palabras.find((p) => re.test(p.w)) ?? L[i].palabras[0]).t0
  const cinco = pr(t, wt(2, /cinco/i) - 0.1, 0.4, outB)
  const quien = pr(t, L[3].fin - 1.6, 0.4, outB) * (t < h.excelOut ? 1 : 0)
  const fest = t > L[8].fin - 0.3
  const E = (q) => ({ ...estado(q), emo: emoDe(q) })
  const eC = E('carlos'), eL = E('laura'), eN = E('nico')
  const hookIn = pr(t, 0.05, 0.5, outB), hookOut = pr(t, L[1].ini + 0.2, 0.35, io3)
  return (
    <AbsoluteFill style={{ background: P.navy, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${camX}px 1150px`, transform: `scale(${zoom})` }}>
        <Oficina t={t} />
        <Tarjeta t={t} a={h.excelIn} b={h.excelOut} rot={-1.5}>{(lt) => <Excel lt={lt} cinco={cinco} quien={quien} />}</Tarjeta>
        <Tarjeta t={t} a={h.platIn} b={h.platOut} rot={1}>{(lt) => <Plataforma lt={lt} uno={h.uno - h.platIn} />}</Tarjeta>
        <Tarjeta t={t} a={h.repIn} b={h.repOut} rot={-1}>{(lt) => <Informe lt={lt} />}</Tarjeta>
        <Tarjeta t={t} a={h.ctaIn} b={h.fin + 5} y={250} h={620} borde={P.cia}>{(lt) => <Cierre lt={lt} />}</Tarjeta>
        <Personaje q="laura" t={t} x={POS.laura} boca={eL.boca} gesto={eL.gesto} emo={eL.emo} mira={mirar('laura', POS.laura)} extra={fest ? Math.abs(Math.sin(t * 7)) * -14 : 0} />
        <Personaje q="carlos" t={t} x={POS.carlos} boca={eC.boca} gesto={eC.gesto} emo={eC.emo} mira={mirar('carlos', POS.carlos)} extra={fest ? Math.abs(Math.sin(t * 7 + 1)) * -14 : 0} />
        {nicoVisible && <Personaje q="nico" t={t} x={nicoX} y={900 + (caminando ? Math.abs(Math.sin(t * 9)) * -22 : 0)} boca={eN.boca} gesto={eN.gesto} emo={eN.emo} mira={0} extra={fest ? Math.abs(Math.sin(t * 7 + 2)) * -14 : 0} />}
        <Escritorio t={t} />
        <Chispas t={t} t0={L[8].fin - 0.4} x={540} y={1050} color={P.cia} n={22} r={420} />
        <Chispas t={t} t0={L[7].fin + 0.6} x={850} y={1050} color={P.amb} n={14} r={260} />
      </div>
      {/* gancho de texto */}
      <Abs x={0} y={110 - (1 - hookIn) * 80 - hookOut * 120} o={clamp(hookIn * 3) * (1 - hookOut)} style={{ width: 1080, textAlign: 'center', zIndex: 55 }}>
        <div style={{ display: 'inline-block', background: P.navy, border: `5px solid ${P.cia}`, borderRadius: 30, padding: '12px 34px', boxShadow: '0 18px 40px rgba(11,16,48,.5)', transform: `rotate(${-2 + (1 - hookIn) * 4}deg)` }}>
          <T size={30} c={P.cia} w={500} style={{ letterSpacing: 4 }}>EL DUEÑO PREGUNTA…</T>
          <T size={62} c="#fff">¿QUIÉN SACA MÁS PERMISOS?</T>
        </div>
      </Abs>
      <div style={{ position: 'absolute', right: 34, top: 58, zIndex: 55, background: GRAD, borderRadius: 20, padding: '4px 20px', opacity: clamp((t - 3.4) / 0.4) }}><T size={28}>NIOVA.IA</T></div>
      <Subs t={t} L={L} />
    </AbsoluteFill>
  )
}

export { Subs, Personaje, Oficina, Escritorio, Excel, Plataforma, Informe, Cierre, P, GRAD, POS, NOM, COL, ROPA }
