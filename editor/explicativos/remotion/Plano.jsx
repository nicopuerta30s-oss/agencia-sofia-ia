// Diseño «plano»: todo se dibuja como un plano de ingeniería (azul cianotipia, líneas blancas, marcas de esquina y regla de avance) y cada
// cambio de escena lo hace un escáner naranja que baja revelando la escena nueva. Sellos de «EXPEDIENTE» para los veredictos.
// Tipografía: American Typewriter (títulos), Menlo (código), Impact (sellos) y Poppins (subtítulos).
// Tipos: portada, arnes, comando, caza, veredicto, pasadas, cta.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { inicios } from '../tiempos-pro.js'
import { WP, eventos } from '../tiempos-plano.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const TYPE = "'American Typewriter', 'Courier New', serif"
const IMP = "Impact, 'Arial Narrow Bold', sans-serif"
const MONO = "Menlo, 'Courier New', monospace"
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const P = { azu: '#0a3b8c', azu2: '#0e4fb8', osc: '#06214f', bla: '#f4f9ff', lin: 'rgba(210,230,255,.9)', nar: '#ff7a1a', roj: '#ff3b30', amb: '#ffc933', ver: '#39e08a', gri: '#9db6d8' }
const ACC = { portada: P.nar, arnes: P.nar, comando: P.ver, caza: P.roj, veredicto: P.amb, pasadas: P.ver, cta: P.nar }
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 24) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ f = SANS, c = P.bla, size = 44, w = 700, children, style }) => <div style={{ fontFamily: f, fontWeight: w, fontSize: size, color: c, lineHeight: 1.08, ...style }}>{children}</div>
const Emo = ({ children, size = 64, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
// caja de plano: contorno blanco, relleno azul oscuro translúcido
const Caja = ({ children, style, borde = P.lin, bg = 'rgba(6,33,79,.55)' }) => <div style={{ border: `5px solid ${borde}`, background: bg, borderRadius: 14, ...style }}>{children}</div>
const Chip = ({ txt, bg = P.nar, c = P.osc, size = 40, style }) => <span style={{ display: 'inline-block', background: bg, padding: '6px 22px', borderRadius: 8, border: `4px solid ${P.bla}`, ...style }}><T f={TYPE} c={c} size={size} w={700} style={{ letterSpacing: 2, textTransform: 'uppercase' }}>{txt}</T></span>
const Sello = ({ txt, c, t, t0, x, y, r = -8, size = 110 }) => {
  const q = pr(t, t0, 0.28, outB)
  return <Abs x={x} y={y} o={clamp(q * 3)} s={2.7 - 1.7 * q} r={r}><span style={{ display: 'inline-block', border: `9px solid ${c}`, borderRadius: 14, padding: '0 26px', background: 'rgba(6,33,79,.7)' }}><T f={IMP} size={size} c={c} style={{ letterSpacing: 3 }}>{txt}</T></span></Abs>
}

/* ───────────── escenas (t = segundos dentro de la escena) ───────────── */
const Portada = ({ t }) => {
  const dib = pr(t, 0.2, 1.3, io3), scan = pr(t, 3.0, 1.6, io3), lock = pr(t, 4.4, 0.4, outB)
  return (
    <>
      <Abs x={0} y={230} o={clamp(pr(t, 0.1, 0.4, outB) * 3)} s={0.7 + 0.3 * pr(t, 0.1, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><Chip txt="Cloudflare" bg={P.bla} size={64} /></Abs>
      <Abs x={0} y={380} o={pr(t, 0.5, 0.4)} style={{ width: 1080, textAlign: 'center' }}><T f={TYPE} size={52} c={P.lin} w={400} style={{ fontStyle: 'italic' }}>liberó una herramienta</T></Abs>
      <div style={{ position: 'absolute', left: 120, top: 520, width: 840, height: 700, clipPath: `inset(0 0 ${(1 - dib) * 100}% 0)` }}>
        <Caja style={{ position: 'absolute', inset: 0 }}>
          <div style={{ display: 'flex', gap: 14, padding: '18px 22px', borderBottom: `5px solid ${P.lin}` }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 24, height: 24, borderRadius: 12, border: `4px solid ${P.lin}` }} />)}<T f={MONO} size={26} w={400} c={P.lin} style={{ marginLeft: 20 }}>tu-proyecto.com</T></div>
          <div style={{ position: 'absolute', left: 24, top: 100, width: 170, bottom: 24, border: `4px solid ${P.lin}`, borderRadius: 10 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ margin: '28px 18px', height: 16, borderRadius: 8, background: P.lin, opacity: 0.6 - i * 0.07 }} />)}</div>
          {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 224 + i * 200, top: 120, width: 180, height: 130, border: `4px solid ${P.lin}`, borderRadius: 10 }} />)}
          <div style={{ position: 'absolute', left: 224, top: 280, right: 24, bottom: 24, border: `4px solid ${P.lin}`, borderRadius: 10, display: 'flex', alignItems: 'flex-end', gap: 22, padding: 28 }}>{[0.4, 0.7, 0.5, 0.9, 0.6, 0.8].map((h, i) => <div key={i} style={{ flex: 1, height: `${h * 80}%`, border: `4px solid ${P.lin}`, borderRadius: 6 }} />)}</div>
        </Caja>
      </div>
      {scan > 0 && scan < 1 && <div style={{ position: 'absolute', left: 100, width: 880, top: 520 + scan * 700, height: 10, background: P.nar, boxShadow: `0 0 40px ${P.nar}`, borderRadius: 5 }} />}
      {scan > 0 && scan < 1 && <Abs x={880} y={520 + scan * 700 - 40}><Emo size={90}>🔍</Emo></Abs>}
      <Abs x={780} y={470} o={clamp(lock * 3)} s={lock}><Emo size={150}>🔒</Emo></Abs>
      <Sello txt="GRATIS" c={P.ver} t={t} t0={1.4} x={640} y={1270} r={-7} size={130} />
      <Abs x={0} y={1290} o={pr(t, 3.4, 0.4)} style={{ width: 620, paddingLeft: 60 }}><T f={TYPE} size={44} c={P.bla}>auditoría de<br />seguridad</T></Abs>
    </>
  )
}

const Arnes = ({ t }) => {
  const pasos = ['RECONOCER', 'CAZAR', 'VALIDAR', 'ESTRUCTURAR', 'VERIFICAR', 'REPORTAR']
  const tacha = pr(t, 0.9, 0.25, out3), arn = pr(t, 1.4, 0.35, outB)
  return (
    <>
      <Abs x={60} y={250} o={pr(t, 0.1, 0.3)} style={{ width: 960 }}><T f={TYPE} size={76} style={{ position: 'relative', display: 'inline-block' }}>no es una <span style={{ position: 'relative', color: P.lin }}>skill<span style={{ position: 'absolute', left: -8, top: '52%', height: 10, width: `${tacha * 112}%`, background: P.roj, borderRadius: 5 }} /></span></T></Abs>
      <Abs x={60} y={420} o={clamp(arn * 3)} s={0.6 + 0.4 * arn} origen="left center"><span style={{ display: 'inline-block', background: P.nar, border: `7px solid ${P.bla}`, borderRadius: 14, padding: '0 34px' }}><T f={IMP} size={150} c={P.osc} style={{ letterSpacing: 2 }}>ES UN ARNÉS</T></span></Abs>
      <Abs x={60} y={690} o={pr(t, 1.9, 0.3)}><T f={TYPE} size={44} c={P.lin} w={400} style={{ fontStyle: 'italic' }}>proceso de seis fases</T></Abs>
      {pasos.map((n, i) => {
        const q = pr(t, 2.0 + i * 0.25, 0.3, outB), x = 60 + (i % 3) * 330, y = 800 + Math.floor(i / 3) * 250
        const on = q > 0.5
        return (
          <Abs key={i} x={x} y={y} o={0.35 + 0.65 * clamp(q * 2)} s={0.9 + 0.1 * q} style={{ width: 300 }}>
            <Caja borde={on ? P.nar : P.lin} bg={on ? 'rgba(255,122,26,.22)' : 'rgba(6,33,79,.55)'} style={{ padding: '22px 10px', textAlign: 'center', height: 190 }}>
              <T f={IMP} size={80} c={on ? P.nar : P.lin}>{i + 1}</T>
              <T f={TYPE} size={30} style={{ marginTop: 8, letterSpacing: 1 }}>{n}</T>
            </Caja>
          </Abs>
        )
      })}
    </>
  )
}

const Comando = ({ t }) => {
  const cmd = ['$ npx skills add', '  github.com/cloudflare/', '  security-audit-skill', '  --skill security-audit']
  const total = cmd.join('').length, n = Math.floor(Math.max(0, t - 0.25) * 36)
  let rest = n
  const lineas = cmd.map((l) => { const s = l.slice(0, Math.max(0, rest)); rest -= l.length; return s })
  const ok = pr(t, 2.5, 0.3, outB)
  const msg = tipea('audita mi aplicación', t, 2.3, 18)
  return (
    <>
      <Abs x={60} y={230} o={pr(t, 0.1, 0.3)}><Chip txt="un comando" size={50} /></Abs>
      <Abs x={60} y={380} o={pr(t, 0.1, 0.3)} style={{ width: 960 }}>
        <Caja bg="rgba(3,16,40,.85)" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 14, padding: '16px 22px', borderBottom: `4px solid ${P.lin}` }}>{[P.roj, P.amb, P.ver].map((c, i) => <div key={i} style={{ width: 24, height: 24, borderRadius: 12, background: c }} />)}<T f={MONO} size={24} w={400} c={P.gri} style={{ marginLeft: 16 }}>terminal</T></div>
          <div style={{ padding: '26px 30px', minHeight: 330 }}>
            {lineas.map((l, i) => <T key={i} f={MONO} size={38} w={400} c={i === 0 ? P.ver : P.bla} style={{ minHeight: 52, whiteSpace: 'pre' }}>{l}{n > 0 && n < total && Math.floor(t * 4) % 2 === 0 && l.length > 0 && l.length === cmd[i].length ? '' : ''}</T>)}
            {ok > 0.1 && <T f={MONO} size={38} w={700} c={P.ver} style={{ marginTop: 12, opacity: ok }}>✓ instalada</T>}
          </div>
        </Caja>
      </Abs>
      <Abs x={60} y={1000} o={pr(t, 2.2, 0.3)} s={0.9 + 0.1 * pr(t, 2.2, 0.4, outB)} style={{ width: 960 }}>
        <Caja bg={P.bla} borde={P.nar} style={{ padding: '26px 30px', display: 'flex', alignItems: 'center', gap: 20, borderRadius: 50 }}>
          <Emo size={56}>💬</Emo>
          <T f={SANS} c={P.osc} size={46}>{msg}<span style={{ opacity: Math.floor(t * 3) % 2, color: P.nar }}>▌</span></T>
        </Caja>
      </Abs>
    </>
  )
}

const Caza = ({ t }) => {
  const scan = pr(t, 0.2, 2.8, io3)
  const bichos = [[1.6, 160, 0.2], [2.1, 520, 0.55], [2.6, 330, 0.85]]
  const ag = pr(t, 3.0, 0.5, outB)
  const golpe = (t0) => { const u = (t - t0) / 0.3; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0 }
  const caida = pr(t, 5.2, 0.5, outB)
  return (
    <>
      <Abs x={60} y={230} o={pr(t, 0.1, 0.3)}><Chip txt="busca fallas" size={46} /></Abs>
      <Abs x={60} y={360} style={{ width: 960 }}>
        <Caja bg="rgba(3,16,40,.85)" style={{ height: 600, position: 'relative', overflow: 'hidden' }}>
          {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 36 + (i % 3) * 34, top: 28 + i * 50, width: 120 + rnd(i) * 520, height: 18, borderRadius: 9, background: [P.gri, P.bla, P.ver, P.amb][i % 4], opacity: 0.55 }} />)}
          <div style={{ position: 'absolute', left: 0, right: 0, top: scan * 560, height: 12, background: P.nar, boxShadow: `0 0 36px ${P.nar}`, opacity: scan < 1 ? 1 : 0 }} />
        </Caja>
        {bichos.map(([t0, x, y], i) => { const q = pr(t, t0, 0.3, outB); return <Abs key={i} x={x + 400 * 0 + 330 * (i % 2)} y={60 + y * 480} o={clamp(q * 3)} s={q} style={{ left: 120 + i * 270 }}><Emo size={80}>🐞</Emo></Abs> })}
      </Abs>
      {[0, 1, 2].map((i) => {
        const q = pr(t, 2.2 + i * 0.2, 0.35, outB), shake = i === 0 ? golpe(4.4) + golpe(4.8) : i === 1 ? golpe(4.8) * 0 : 0
        const cae = i === 0 ? caida : 0
        return (
          <Abs key={i} x={60 + i * 330 + Math.sin(t * 70) * 8 * shake} y={1000 + cae * 60} o={clamp(q * 3) * (1 - 0.5 * cae)} s={0.8 + 0.2 * q} r={cae * 12} style={{ width: 300 }}>
            <Caja borde={cae > 0.5 ? P.gri : P.roj} bg="rgba(255,59,48,.18)" style={{ padding: '18px 10px', textAlign: 'center' }}><T f={TYPE} size={34}>hallazgo {i + 1}</T></Caja>
          </Abs>
        )
      })}
      <Abs x={300} y={1210 + (1 - ag) * 300} o={clamp(ag * 3)} s={0.8 + 0.2 * ag} style={{ width: 480 }}>
        <Caja borde={P.bla} bg={P.azu2} style={{ padding: '14px 10px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}><Emo size={70}>🕵️</Emo><T f={TYPE} size={36}>verificador</T></Caja>
      </Abs>
      {t > 4.3 && t < 5.6 && <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}><path d={`M540 1210 L${210 + (t > 4.75 ? 0 : 0)} 1150`} stroke={P.nar} strokeWidth="10" strokeLinecap="round" strokeDasharray="20 14" strokeDashoffset={-t * 90} /></svg>}
    </>
  )
}

const Veredicto = ({ t }) => {
  const filas = [
    { n: 'CONFIRMADO', d: 'falla comprobada', c: P.roj, t0: 1.0, ic: '✕', y: 360 },
    { n: 'POR VALIDAR', d: 'falta probarla', c: P.amb, t0: 2.0, ic: '?', y: 660 },
    { n: 'DESCARTADO', d: 'no era una falla', c: P.gri, t0: 2.7, ic: '✓', y: 960 },
  ]
  return (
    <>
      <Abs x={60} y={225} o={pr(t, 0.1, 0.3)}><Chip txt="veredicto" size={46} /></Abs>
      {filas.map((f, i) => {
        const q = pr(t, 0.2 + i * 0.2, 0.4, outB)
        return (
          <Abs key={i} x={60 - (1 - q) * 700} y={f.y} o={clamp(q * 3)} style={{ width: 960 }}>
            <Caja borde={f.c} bg="rgba(6,33,79,.7)" style={{ height: 240, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px' }}>
              <div style={{ width: 120, height: 120, borderRadius: 60, border: `8px solid ${f.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T f={IMP} size={80} c={f.c}>{f.ic}</T></div>
              <T f={TYPE} size={40} c={P.lin} w={400} style={{ fontStyle: 'italic', width: 250 }}>{f.d}</T>
            </Caja>
          </Abs>
        )
      })}
      {filas.map((f, i) => <Sello key={i} txt={f.n} c={f.c} t={t} t0={f.t0} x={500} y={f.y + 75} r={[-8, 6, -4][i]} size={80} />)}
    </>
  )
}

const Pasadas = ({ t }) => {
  const carp = pr(t, 0.9, 0.4, outB)
  const barras = [[2.2, [[200, P.bla]]], [3.3, [[200, P.bla], [190, P.nar]]], [4.7, [[200, P.bla], [190, P.nar], [190, P.nar]]]]
  return (
    <>
      <Abs x={60} y={230} o={pr(t, 0.1, 0.3)}><Chip txt="más de una vez" size={46} /></Abs>
      <Abs x={60} y={380} o={clamp(carp * 3)} s={0.7 + 0.3 * carp} origen="left center"><Caja borde={P.ver} bg="rgba(57,224,138,.18)" style={{ display: 'inline-flex', alignItems: 'center', gap: 18, padding: '12px 30px' }}><Emo size={60}>📁</Emo><T f={TYPE} size={44}>tu propio código</T><T f={IMP} size={60} c={P.ver}>✓</T></Caja></Abs>
      <div style={{ position: 'absolute', left: 90, top: 560, width: 900, height: 760 }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 60, height: 6, background: P.lin }} />
        {barras.map(([t0, segs], i) => {
          const q = pr(t, t0, 0.6, out3)
          let acum = 0
          return (
            <div key={i}>
              {segs.map(([h, c], k) => { const base = acum; acum += h; return <div key={k} style={{ position: 'absolute', left: 40 + i * 290, bottom: 66 + base * q, width: 220, height: h * q, background: c, border: `5px solid ${P.azu}`, boxSizing: 'border-box', opacity: c === P.nar ? 1 : 0.9 }} /> })}
              <div style={{ position: 'absolute', left: 20 + i * 290, bottom: 8, width: 260, textAlign: 'center', opacity: pr(t, t0, 0.3) }}><T f={TYPE} size={34}>pasada {i + 1}</T></div>
            </div>
          )
        })}
      </div>
      <Abs x={0} y={1340} o={pr(t, 4.4, 0.3)} s={0.8 + 0.2 * pr(t, 4.4, 0.4, outB)} style={{ width: 1080, textAlign: 'center' }}><T f={IMP} size={120} c={P.nar} style={{ letterSpacing: 2 }}>CADA PASADA SUMA</T></Abs>
      <Abs x={60} y={1500} o={pr(t, 4.6, 0.3)}><T f={MONO} size={24} c={P.gri} w={400}>ilustrativo · sin cifras reales</T></Abs>
    </>
  )
}

const Cta = ({ t }) => {
  const q = pr(t, 0.1, 0.4, outB), m = pr(t, 0.5, 0.4, outB), esc = pr(t, 1.0, 0.6, outB), ck = pr(t, 1.95, 0.35, outB)
  return (
    <>
      <Abs x={0} y={250} o={clamp(q * 3)} s={1.6 - 0.6 * q} style={{ width: 1080, textAlign: 'center' }}><T f={IMP} size={190} style={{ letterSpacing: 2 }}>COMENTA</T></Abs>
      <Abs x={0} y={470} o={clamp(m * 3)} s={1.6 - 0.6 * m} style={{ width: 1080, textAlign: 'center' }}><span style={{ display: 'inline-block', background: P.nar, border: `8px solid ${P.bla}`, borderRadius: 16, padding: '0 40px' }}><T f={IMP} size={170} c={P.osc}>AUDITA</T></span></Abs>
      <Abs x={290} y={860} o={clamp(esc * 3)} s={0.6 + 0.4 * esc}>
        <svg width="500" height="580" viewBox="0 0 500 580">
          <path d="M250 20 L460 100 L460 290 C460 420 360 510 250 560 C140 510 40 420 40 290 L40 100 Z" fill="rgba(6,33,79,.75)" stroke={P.bla} strokeWidth="14" strokeLinejoin="round" />
          <path d="M250 70 L415 132 L415 288 C415 392 336 468 250 510 C164 468 85 392 85 288 L85 132 Z" fill="none" stroke={P.nar} strokeWidth="6" strokeDasharray="18 14" strokeDashoffset={-t * 30} />
          <path d="M150 290 L225 365 L360 210" fill="none" stroke={P.ver} strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="420" strokeDashoffset={420 * (1 - ck)} />
        </svg>
      </Abs>
      <Abs x={0} y={1480} o={pr(t, 2.0, 0.4)} style={{ width: 1080, textAlign: 'center' }}><T f={TYPE} size={52} c={P.lin} w={400} style={{ fontStyle: 'italic' }}>te mando el paso a paso</T></Abs>
      {t > 1.95 && Array.from({ length: 24 }, (_, i) => { const qq = t - 1.95, a = rnd(i) * Math.PI * 2, v = 240 + rnd(i, 2) * 500; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * v * qq, top: 1150 + Math.sin(a) * v * qq * 0.8 + 600 * qq * qq, width: 22, height: 22, background: [P.nar, P.bla, P.ver, P.amb][i % 4], opacity: clamp(1 - qq / 1.5), transform: `rotate(${qq * 400}deg)` }} /> })}
    </>
  )
}

const ESC = { portada: Portada, arnes: Arnes, comando: Comando, caza: Caza, veredicto: Veredicto, pasadas: Pasadas, cta: Cta }

/* ───────────── fondo, subtítulos y composición ───────────── */
const Fondo = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, background: P.azu, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.1) 2px, transparent 2px)', backgroundSize: '60px 60px' }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.22) 3px, transparent 3px), linear-gradient(90deg, rgba(255,255,255,.22) 3px, transparent 3px)', backgroundSize: '300px 300px', backgroundPosition: '-30px -30px' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(14,79,184,.55), transparent 70%)' }} />
    {children}
  </div>
)

const Subs = ({ t, fr, acc }) => {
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
    return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.28)
  })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.18, outB)
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1650, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={62} c={P.bla} style={{ whiteSpace: 'nowrap', textShadow: '0 4px 0 rgba(3,16,40,.7)' }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 16, padding: '0 14px', borderRadius: 8, background: p.k ? acc : 'transparent', color: p.k ? P.osc : P.bla, textShadow: p.k ? 'none' : undefined, opacity: t >= p.t0 - 0.03 ? 1 : 0.35 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

export const Plano = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const gs = inicios(frases, grupos, [])
  const total = frases.at(-1).fin + 1.4
  let gi = 0
  gs.forEach((a, i) => { if (t >= a) gi = i })
  const k = gs.findIndex((g, i) => i > 0 && Math.abs(t - g) < WP)
  const u = k > 0 ? clamp((t - (gs[k] - WP)) / (WP * 2)) : -1
  const viejo = u >= 0 ? k - 1 : gi
  const tipo = grupos[gi].escena?.tipo ?? 'portada'
  const acc = ACC[tipo]
  const tl = t - gs[gi]
  let sac = 0
  eventos(tipo, 9).forEach(([te, kk]) => { if (kk === 'impact' && tl >= te && tl < te + 0.4) sac = Math.max(sac, 1 - (tl - te) / 0.4) })
  const dx = Math.sin(tl * 90) * 12 * sac, dy = Math.cos(tl * 77) * 9 * sac
  const capa = (i, extra) => { const Sc = ESC[grupos[i].escena?.tipo] ?? Portada; return <Fondo><div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy + 80}px)` }}><Sc t={t - gs[i]} /></div></Fondo> }
  return (
    <AbsoluteFill style={{ background: P.azu, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0 }}>{capa(viejo)}</div>
      {u >= 0 && <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - u) * 100}% 0)` }}>{capa(k)}</div>}
      {u >= 0 && u < 1 && <div style={{ position: 'absolute', left: 0, right: 0, top: u * 1920 - 8, height: 16, background: P.nar, boxShadow: `0 0 60px 10px ${P.nar}`, zIndex: 85 }} />}
      {/* marcas de esquina, regla de avance y cuadro de rotulación */}
      {[[24, 24, 'top', 'left'], [24, 24, 'top', 'right'], [24, 24, 'bottom', 'left'], [24, 24, 'bottom', 'right']].map(([a, b, v, h], i) => <div key={i} style={{ position: 'absolute', [v]: 20, [h]: 20, width: 56, height: 56, [`border${v === 'top' ? 'Top' : 'Bottom'}`]: `5px solid ${P.bla}`, [`border${h === 'left' ? 'Left' : 'Right'}`]: `5px solid ${P.bla}`, zIndex: 40, opacity: 0.8 }} />)}
      <div style={{ position: 'absolute', left: 100, right: 100, top: 52, height: 40, zIndex: 40 }}>
        <T f={MONO} size={22} c={P.lin} w={400} style={{ position: 'absolute', left: 0, top: 0 }}>@NICOPUERTA_30</T>
        <div style={{ position: 'absolute', left: 300, right: 0, top: 24, height: 3, background: P.lin, opacity: 0.6 }} />
        {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 300 + (i / 20) * (880 - 300 - 100 + 100), top: 14, width: 3, height: i % 5 === 0 ? 22 : 12, background: P.lin, opacity: 0.6 }} />)}
        <div style={{ position: 'absolute', left: 300 + clamp(t / total) * 580 - 12, top: 0, width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: `20px solid ${P.nar}` }} />
      </div>
      <div style={{ position: 'absolute', right: 90, bottom: 40, zIndex: 40, border: `3px solid ${P.lin}`, padding: '6px 16px', background: 'rgba(6,33,79,.7)' }}><T f={MONO} size={20} c={P.lin} w={400}>{`PLANO ${String(gi + 1).padStart(2, '0')}/07 · AUDITORÍA`}</T></div>
      <Subs t={t} fr={frases} acc={acc} />
    </AbsoluteFill>
  )
}
