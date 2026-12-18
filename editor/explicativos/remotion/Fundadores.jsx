// Diseño «fundadores» (anuncio de Facebook, solo voz): nómina y seguridad social para Fundadores Servicios Temporales.
// Fondo azul profundo con rejilla, tarjetas blancas con borde negro, amarillo y verde WhatsApp. Escenas: cal, tareas, multa, marca, solucion, form, chat, cta.
// Zona segura: gancho abajo de los 110 px, escenario escalado 0.82 (termina ~1530) y subtítulos a 1590 para no chocar con la interfaz de Facebook.
import React from 'react'
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-fundadores.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { bg: '#0f2a66', ink: '#0a0f1e', azu: '#1d5ce0', cel: '#6fb1ff', ama: '#ffd23f', ver: '#25d366', nar: '#ff7a1a', roj: '#ff3b4e', bla: '#ffffff', gri: '#5b6577', sua: '#eef3fb' }
const BORDE = `5px solid ${C.ink}`
const SOMBRA = `10px 10px 0 #061233`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const HOOKS = {
  cal: [['CADA MES', C.ama, C.ink], ['PIERDE DÍAS 😩', C.bla, C.ink]],
  tareas: [['EN VEZ DE', C.bla, C.ink], ['CRECER 📈', C.ver, C.ink]],
  multa: [['SI ALGO FALLA', C.bla, C.ink], ['LA MULTA ES SUYA 💸', C.roj, C.bla]],
  marca: [['NOSOTROS LO', C.bla, C.ink], ['MANEJAMOS ✅', C.ama, C.ink]],
  solucion: [['USTED NO TOCA', C.bla, C.ink], ['UNA PLANILLA MÁS 🙌', C.ver, C.ink]],
  form: [['LLENE EL', C.bla, C.ink], ['FORMULARIO 📝', C.ama, C.ink]],
  chat: [['SIGA HABLANDO', C.bla, C.ink], ['POR WHATSAPP 💬', C.ver, C.ink]],
  cta: [['TOQUE EL BOTÓN', C.bla, C.ink], ['HABLEMOS HOY 💚', C.ama, C.ink]],
}
const SY = 490 // arriba del escenario (escala 0.82)

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ c = C.ink, size = 40, w = 700, children, style }) => <div style={{ fontFamily: SANS, fontWeight: w, fontSize: size, color: c, lineHeight: 1.1, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Card = ({ children, style }) => <div style={{ background: C.bla, border: BORDE, borderRadius: 12, boxShadow: SOMBRA, color: C.ink, ...style }}>{children}</div>
const Pill = ({ children, bg = C.ama, c = C.ink, size = 34, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '6px 26px', borderRadius: 8, border: BORDE, boxShadow: `5px 5px 0 ${C.ink}`, whiteSpace: 'nowrap', ...style }}>{children}</div>
const Pop = ({ t, t0, dx = 0, dy = 40, children, style }) => {
  const q = pr(t, t0, 0.4, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ opacity: clamp(q * 3), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.85 + 0.15 * q})`, ...style }}>{children}</div>
}
const LI = ({ size = 120, style }) => <div style={{ width: size, height: size, borderRadius: 10, background: C.azu, border: BORDE, boxShadow: `6px 6px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}><T c="#fff" size={size * 0.62} style={{ letterSpacing: -2, paddingBottom: size * 0.04 }}>in</T></div>
const Check = ({ ok, size = 56 }) => <div style={{ width: size, height: size, borderRadius: '50%', background: ok ? C.ver : '#e6e9ef', border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T size={size * 0.6} c={C.ink}>{ok ? '✓' : ''}</T></div>
const Barra = ({ w, h = 18, c = '#cfd6e2', k = 1, style }) => <div style={{ width: w * k, height: h, borderRadius: 9, background: c, ...style }} />
const tipo = (txt, t, t0, cps = 40) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const Confeti = ({ t, t0, n = 34, x = 540, y = 600 }) => {
  const d = clamp((t - t0) / 1.3)
  if (t < t0 || d >= 1) return null
  return Array.from({ length: n }, (_, i) => {
    const a = rnd(i, 3) * Math.PI * 2, r = 120 + rnd(i, 4) * 460
    return <Abs key={i} x={x + Math.cos(a) * r * out3(d)} y={y + Math.sin(a) * r * out3(d) * 0.7 + 240 * d * d} o={1 - d} r={d * 540}><div style={{ width: 24, height: 38, borderRadius: 6, border: `3px solid ${C.ink}`, background: [C.cel, C.ver, C.nar, C.ama, C.bla][i % 5] }} /></Abs>
  })
}
const Sello = ({ t, t0, x, y, r = -6, bg = C.ver, c = C.ink, size = 96, children }) => {
  if (t < t0 - 0.05) return null
  const q = clamp((t - t0 + 0.05) / 0.3)
  return <Abs x={x} y={y} o={clamp(q * 4)} s={2.6 - 1.6 * outB(q)} r={r}><span style={{ display: 'inline-block', border: `10px solid ${C.ink}`, background: bg, borderRadius: 18, padding: '4px 40px', boxShadow: SOMBRA }}><T size={size} c={c} style={{ letterSpacing: 4, whiteSpace: 'nowrap' }}>{children}</T></span></Abs>
}


/* ───────────── escenas (coordenadas locales 1080×1380) ───────────── */
const Cal = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB), ini = h.mes + 0.1, n = 9
  const tachados = Math.max(0, Math.min(n, Math.floor((t - ini) / 0.22) + 1))
  const DIAS = [3, 4, 5, 8, 9, 10, 11, 12, 15]
  return (
    <>
      <Abs x={60} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 960, height: 860, overflow: 'hidden' }}>
          <div style={{ background: C.azu, borderBottom: BORDE, padding: '20px 36px', display: 'flex', alignItems: 'center', gap: 18 }}>
            <Emo size={64}>🗓️</Emo><T size={58} c="#fff">NÓMINA DEL MES</T>
          </div>
          <div style={{ padding: '26px 34px', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 14 }}>
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <T key={'h' + i} size={30} c={C.gri} style={{ textAlign: 'center' }}>{d}</T>)}
            {Array.from({ length: 28 }, (_, i) => {
              const k = DIAS.indexOf(i + 1), x = k >= 0 && k < tachados
              return (
                <div key={i} style={{ position: 'relative', height: 100, borderRadius: 10, border: `3px solid ${C.ink}`, background: x ? '#ffe3e6' : C.sua, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <T size={42} c={x ? C.roj : C.ink}>{i + 1}</T>
                  {x && <T size={92} c={C.roj} style={{ position: 'absolute', transform: `scale(${1 + 0.3 * (1 - clamp((t - ini - k * 0.22) / 0.15))})`, lineHeight: 1 }}>✕</T>}
                </div>
              )
            })}
          </div>
        </Card>
      </Abs>
      {t >= ini && <Abs x={0} y={930} o={clamp((t - ini) / 0.2)} s={0.8 + 0.2 * outB(clamp((t - ini) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Pill size={80} bg={C.roj} c="#fff" style={{ padding: '10px 44px' }}>−{tachados} DÍAS 😩</Pill></Abs>}
      {['🧮', '📑', '⏰'].map((em, i) => <Abs key={i} x={[20, 900, 880][i]} y={[820, 700, 1180][i] + Math.sin(t * 3 + i) * 12} o={clamp((t - ini - 0.4 - i * 0.3) / 0.3)} r={[-14, 12, 10][i]} style={{ zIndex: 5 }}><Emo size={130}>{em}</Emo></Abs>)}
    </>
  )
}

const TAREAS = [['🧮', 'Calcular la nómina', 'cal'], ['📋', 'Liquidar', 'liq'], ['🏥', 'Pagar seguridad social', 'seg'], ['🔧', 'Corregir errores', 'cor']]
const Tareas = ({ t, s0, h }) => {
  const q = pr(t, h.neg - 0.2, 0.5, outB)
  return (
    <>
      {TAREAS.map(([em, tx, k], i) => {
        const ts = h[k] - 0.15, a = pr(t, ts, 0.4, outB)
        if (t < ts) return null
        return (
          <Abs key={i} x={70} y={20 + i * 215} o={clamp(a * 3)} style={{ width: 940, transform: `translateX(${(1 - a) * (i % 2 ? 500 : -500)}px) rotate(${(i % 2 ? 1.2 : -1.2)}deg)` }}>
            <Card style={{ height: 185, padding: '0 36px', display: 'flex', alignItems: 'center', gap: 28, background: i % 2 ? '#fff6d6' : C.bla }}>
              <Emo size={100}>{em}</Emo><T size={60}>{tx}</T>
              <div style={{ marginLeft: 'auto' }}><Check ok={false} size={64} /></div>
            </Card>
          </Abs>
        )
      })}
      {t >= h.neg - 0.2 && (
        <Abs x={70} y={930} o={clamp(q * 3)} s={0.85 + 0.15 * q} style={{ width: 940 }}>
          <Card style={{ height: 240, padding: '0 40px', display: 'flex', alignItems: 'center', gap: 28, background: '#dfe9f7', filter: `grayscale(${0.7 * clamp((t - h.neg) / 0.8)})`, opacity: 1 - 0.25 * clamp((t - h.neg) / 0.8) }}>
            <Emo size={120} style={{ transform: `translateY(${Math.sin(t * 4) * 6}px)` }}>📈</Emo>
            <div><T size={62}>Su negocio</T><T size={36} c={C.gri} w={500} style={{ marginTop: 8 }}>esperando su turno… ⏳</T></div>
          </Card>
        </Abs>
      )}
    </>
  )
}

const Multa = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB), sh = t >= h.mul && t < h.mul + 0.35 ? Math.sin(t * 90) * 10 * (1 - (t - h.mul) / 0.35) : 0
  return (
    <>
      <Abs x={90} y={40} o={clamp(q * 3)} s={0.9 + 0.1 * q} style={{ transform: `translateX(${sh}px)` }}>
        <Card style={{ width: 900, height: 760, padding: '34px 44px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Emo size={80}>📄</Emo><T size={46}>PLANILLA SEGURIDAD SOCIAL</T></div>
          {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 36 }}><Barra w={i % 2 ? 460 : 560} h={22} /><div style={{ marginLeft: 'auto' }}><Barra w={150} h={22} c={i === 3 ? C.roj : '#b6c3d6'} /></div></div>)}
          {t >= h.fal && <Abs x={600} y={330} o={clamp((t - h.fal) / 0.2)} s={1 + 0.1 * Math.sin(t * 10)}><Emo size={110}>⚠️</Emo></Abs>}
        </Card>
      </Abs>
      <Sello t={t} t0={h.mul} x={120} y={330} r={-9} bg={C.roj} c="#fff" size={170}>MULTA</Sello>
      {Array.from({ length: 6 }, (_, i) => { const d = clamp((t - h.mul - i * 0.1) / 1.1); return t >= h.mul && d < 1 ? <Abs key={i} x={90 + i * 150} y={900 + d * 260} o={1 - d} r={d * 90 * (i % 2 ? 1 : -1)}><Emo size={110}>💸</Emo></Abs> : null })}
    </>
  )
}

const Marca = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.6, outB), q2 = pr(t, h.nos + 0.3, 0.5, outB)
  return (
    <>
      <Abs x={310} y={40} o={clamp(q * 3)} s={0.4 + 0.6 * q} r={(1 - q) * -25}>
        <div style={{ width: 460, height: 460, background: C.ama, border: `8px solid ${C.ink}`, borderRadius: 70, boxShadow: '14px 14px 0 #061233', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <T size={340} c={C.ink} style={{ lineHeight: 1, marginTop: 10, transform: `scale(${1 + 0.03 * Math.sin(t * 5)})` }}>F</T>
        </div>
      </Abs>
      <Abs x={0} y={560} o={clamp(q2 * 3)} s={0.8 + 0.2 * q2} style={{ width: 1080, textAlign: 'center' }}><T size={118} c="#fff" style={{ letterSpacing: -2 }}>FUNDADORES</T></Abs>
      <Abs x={0} y={700} o={clamp(pr(t, h.nos + 0.6, 0.5, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><Pill size={58} bg={C.bla} style={{ padding: '8px 36px' }}>SERVICIOS TEMPORALES</Pill></Abs>
      {t >= h.man && <Abs x={0} y={900} o={clamp((t - h.man) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.man) / 0.4))} style={{ width: 1080, textAlign: 'center' }}><Pill size={64} bg={C.ver} style={{ padding: '10px 40px' }}>✓ Nómina y seguridad social</Pill></Abs>}
      <Confeti t={t} t0={h.man} x={540} y={420} n={30} />
    </>
  )
}

const SOL = [['🧾', 'Nómina liquidada', 'liq'], ['🏥', 'Seguridad social pagada a tiempo', 'pag'], ['📊', 'Todo claro y al día', 'ent']]
const Solucion = ({ t, s0, h }) => (
  <>
    {SOL.map(([em, tx, k], i) => {
      const ts = h[k] - 0.1, a = pr(t, ts, 0.45, outB), ok = t >= h[k] + 0.55
      if (t < ts) return null
      return (
        <Abs key={i} x={70} y={30 + i * 270} o={clamp(a * 3)} style={{ width: 940, transform: `translateX(${(1 - a) * -520}px) rotate(${i % 2 ? 1 : -1}deg)` }}>
          <Card style={{ height: 235, padding: '0 36px', display: 'flex', alignItems: 'center', gap: 28, background: ok ? '#e6f8ee' : C.bla }}>
            <Emo size={100}>{em}</Emo><T size={54} style={{ lineHeight: 1.12 }}>{tx}</T>
            <div style={{ marginLeft: 'auto', transform: `scale(${ok ? 1 + 0.25 * (1 - clamp((t - h[k] - 0.55) / 0.2)) : 1})` }}><Check ok={ok} size={82} /></div>
          </Card>
        </Abs>
      )
    })}
    <Sello t={t} t0={h.pla} x={110} y={880} r={-5} bg={C.ama} size={92}>0 PLANILLAS 🙌</Sello>
    <Confeti t={t} t0={h.pla} x={540} y={960} />
  </>
)

const Form = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB)
  const CAMPOS = [['NOMBRE', 'María Gómez', s0 + 0.5], ['EMPRESA', 'Mi Empresa S.A.S.', s0 + 1.3], ['WHATSAPP', '+57 300 000 0000', s0 + 2.1]]
  const env = t >= h.min + 0.1
  return (
    <>
      <Abs x={50} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 980, height: 1000, padding: '34px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Emo size={70}>📝</Emo><T size={54}>Sus datos</T></div>
          {CAMPOS.map(([lb, v, t0], i) => (
            <div key={i} style={{ marginTop: 34 }}>
              <T size={28} c={C.gri} w={500} style={{ letterSpacing: 3 }}>{lb}</T>
              <div style={{ marginTop: 10, height: 100, borderRadius: 10, border: `4px solid ${t >= t0 && t < t0 + v.length / 22 ? C.azu : C.ink}`, background: C.sua, padding: '0 26px', display: 'flex', alignItems: 'center' }}><T size={52} w={500}>{tipo(v, t, t0, 22)}</T></div>
            </div>
          ))}
          <div style={{ marginTop: 44, display: 'flex', justifyContent: 'center' }}><div style={{ transform: `scale(${env && t < h.min + 0.3 ? 0.92 : 1})` }}><Pill size={58} bg={env ? C.ver : C.azu} c={env ? C.ink : '#fff'} style={{ padding: '12px 70px' }}>{env ? '✓ Enviado' : 'Enviar'}</Pill></div></div>
        </Card>
      </Abs>
      {t >= h.min - 0.1 && <Abs x={640} y={1010} o={clamp((t - h.min + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.min + 0.1) / 0.4))} r={4}><Pill size={58} bg={C.ama} style={{ padding: '8px 30px' }}>⏱️ SOLO 1 MINUTO</Pill></Abs>}
      <Confeti t={t} t0={h.min + 0.1} x={540} y={900} n={26} />
    </>
  )
}

const Burbuja = ({ t, t0, yo, children, y }) => {
  const a = pr(t, t0, 0.35, outB)
  if (t < t0) return null
  return (
    <Abs x={yo ? 330 : 40} y={y} o={clamp(a * 3)} style={{ width: 700, transform: `translateY(${(1 - a) * 50}px) scale(${0.9 + 0.1 * a})`, transformOrigin: yo ? 'right bottom' : 'left bottom' }}>
      <div style={{ background: yo ? '#d9fdd3' : C.bla, border: BORDE, borderRadius: 24, boxShadow: '7px 7px 0 #061233', padding: '20px 30px' }}><T size={44} w={500} style={{ lineHeight: 1.2 }}>{children}</T></div>
    </Abs>
  )
}
const Chat = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.05, 0.5, outB), puntos = t >= h.des && t < h.ell + 0.1
  return (
    <>
      <Abs x={40} y={20} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 1000, height: 1150, overflow: 'hidden', background: '#efe7dc' }}>
          <div style={{ background: '#0b7a4b', borderBottom: BORDE, padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: C.ama, border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><T size={56}>F</T></div>
            <div><T size={44} c="#fff">Fundadores Temporales</T><T size={28} c="#b8f0d2" w={500}>● en línea</T></div>
            <Emo size={70} style={{ marginLeft: 'auto' }}>💬</Emo>
          </div>
        </Card>
      </Abs>
      <Burbuja t={t} t0={h.des - 0.1} yo y={230}>Hola, quiero información 👋</Burbuja>
      {puntos && <Abs x={60} y={460} o={1}><div style={{ background: C.bla, border: BORDE, borderRadius: 24, padding: '14px 30px', display: 'flex', gap: 12 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: C.gri, transform: `translateY(${Math.sin(t * 10 + i * 0.9) * 8}px)` }} />)}</div></Abs>}
      <Burbuja t={t} t0={h.ell - 0.1} y={460}>¡Hola! Le cuento cómo manejamos su nómina 😊</Burbuja>
      <Burbuja t={t} t0={h.exp + 0.1} y={720}>Le explicamos todo paso a paso</Burbuja>
      <Burbuja t={t} t0={h.dud - 0.1} yo y={920}>Y resolvemos todas sus dudas ✅</Burbuja>
      {t >= h.wha - 0.1 && <Abs x={820} y={1000} o={clamp((t - h.wha + 0.1) / 0.2)} s={0.6 + 0.4 * outB(clamp((t - h.wha + 0.1) / 0.4))} r={8}><div style={{ width: 170, height: 170, borderRadius: 40, background: C.ver, border: `7px solid ${C.ink}`, boxShadow: '8px 8px 0 #061233', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={110}>📞</Emo></div></Abs>}
    </>
  )
}

const Cta = ({ t, s0, h }) => {
  const q = pr(t, h.toq - 0.1, 0.5, outB), pulso = 1 + 0.05 * Math.sin(t * 7), click = t >= h.for - 0.1
  return (
    <>
      <Abs x={0} y={10} o={clamp(q * 3)} s={0.8 + 0.2 * q} style={{ width: 1080, textAlign: 'center' }}><T size={64} c="#fff" w={500}>Llene el formulario</T></Abs>
      <Abs x={0} y={100} o={1} style={{ width: 1080, textAlign: 'center', transform: `translateY(${Math.abs(Math.sin(t * 5)) * 36}px)` }}><Emo size={190}>👇</Emo></Abs>
      <Abs x={90} y={380} o={clamp(q * 3)} s={(0.85 + 0.15 * q) * pulso} style={{ width: 900 }}>
        <div style={{ background: click ? C.ver : C.ama, border: `8px solid ${C.ink}`, borderRadius: 24, boxShadow: '14px 14px 0 #061233', padding: '40px 20px', textAlign: 'center' }}>
          <T size={74}>{click ? '✓ Listo' : 'LLENAR FORMULARIO'}</T>
        </div>
      </Abs>
      {t >= h.hab - 0.1 && (
        <Abs x={90} y={760} o={clamp((t - h.hab + 0.1) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - h.hab + 0.1) / 0.45))} style={{ width: 900 }}>
          <div style={{ background: C.ver, border: `8px solid ${C.ink}`, borderRadius: 24, boxShadow: '14px 14px 0 #061233', padding: '30px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
            <Emo size={120} style={{ transform: `rotate(${Math.sin(t * 9) * 8}deg)` }}>💬</Emo><T size={70}>Hablemos por<br />WhatsApp</T>
          </div>
        </Abs>
      )}
      <Abs x={0} y={1130} o={clamp(pr(t, h.hab + 0.3, 0.4, outB) * 3)} style={{ width: 1080, textAlign: 'center' }}><T size={52} c="#fff" style={{ letterSpacing: 2 }}>FUNDADORES · SERVICIOS TEMPORALES</T></Abs>
      <Confeti t={t} t0={h.for} x={540} y={520} n={30} />
    </>
  )
}

const ESC = { cal: Cal, tareas: Tareas, multa: Multa, marca: Marca, solucion: Solucion, form: Form, chat: Chat, cta: Cta }

/* ───────────── gancho gigante ───────────── */
const Gancho = ({ t, tipo: tp, s0 }) => {
  const L = HOOKS[tp]
  return (
    <div style={{ position: 'absolute', left: 0, top: 318, width: 1080, zIndex: 55 }}>
      {L.map(([txt, bg, col], i) => {
        const ts = s0 + 0.05 + i * 0.18, q = pr(t, ts, 0.45, outB)
        if (t < ts) return null
        return <div key={i} style={{ display: 'flex', justifyContent: 'center', marginBottom: 10, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -120}px) rotate(${(i ? 1.4 : -1.6) + (1 - q) * (i ? 6 : -6)}deg) scale(${0.8 + 0.2 * q})` }}>
          <span style={{ display: 'inline-block', background: bg, color: col, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 #061233`, borderRadius: 12, padding: '4px 32px', fontFamily: SANS, fontWeight: 700, fontSize: 70, lineHeight: 1.15, whiteSpace: 'nowrap' }}>{txt}</span>
        </div>
      })}
    </div>
  )
}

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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1468, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c="#fff" style={{ whiteSpace: 'nowrap', background: C.ink, padding: '8px 22px', borderRadius: 12, boxShadow: `6px 6px 0 ${C.ver}` }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 8, background: p.k ? C.ama : 'transparent', color: p.k ? C.ink : '#fff', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const FLOT = ['💼', '📄', '✅', '💰', '📈', '⏱️']

export const Fundadores = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const cambio = E.findIndex((x, i) => i > 0 && t >= x.s0 && t < x.s0 + 0.14)
  const flash = cambio >= 0 ? 1 - (t - E[cambio].s0) / 0.14 : 0
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.07) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `0 ${(t * 14) % 60}px` }} />
      <div style={{ position: 'absolute', left: -140, top: 1380 + Math.sin(t * 0.8) * 20, width: 340, height: 340, background: C.azu, border: BORDE, transform: `rotate(${-t * 12}deg)` }} />
      <div style={{ position: 'absolute', right: -110, top: 1500 + Math.cos(t * 0.7) * 20, width: 280, height: 280, background: C.ama, border: BORDE, transform: `rotate(${t * 20}deg)` }} />
      {FLOT.map((em, i) => <Abs key={i} x={rnd(i, 7) * 980} y={400 + ((rnd(i, 8) * 1200 - t * (60 + rnd(i, 9) * 50)) % 1200 + 1200) % 1200} o={0.35} s={0.7 + rnd(i, 10) * 0.5} r={t * 30 + i * 40} style={{ zIndex: 1 }}><Emo size={60}>{em}</Emo></Abs>)}
      {E.map((x, i) => {
        const sal = i === E.length - 1 ? 0 : pr(t, x.s1 - 0.2, 0.2, io3)
        return t >= x.s0 && t < x.s1 + 0.05 + (i === E.length - 1 ? 9 : 0) ? <div key={i} style={{ opacity: 1 - sal, transform: `translateY(${sal * -140}px)` }}><Gancho t={t} tipo={x.tipo} s0={x.s0} /></div> : null
      })}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || (t > x.s1 + 0.35 && i < E.length - 1)) return null
        const sal = i === E.length - 1 ? 0 : pr(t, x.s1 - 0.05, 0.3, io3), emp = 0.68 * (1 + 0.025 * clamp((t - x.s0) / (x.s1 - x.s0)))
        return <div key={i} style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 1380, opacity: 1 - sal, transform: `translateY(${sal * 120}px) scale(${emp})`, transformOrigin: 'center top', zIndex: 20 }}><Sc t={t} s0={x.s0} h={x.h} /></div>
      })}
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.5, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
