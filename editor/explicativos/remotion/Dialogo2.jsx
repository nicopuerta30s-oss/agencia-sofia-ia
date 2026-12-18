// Diseño «dialogo2» (NIOVA · sketch animado, montaje ágil): planos que cambian cada 1–3 s (general, primer plano, detalle de pantalla), reacciones,
// personajes exagerados (vapor de enojo, sudor, signos de asombro, corazones), cortes con zoom de golpe, cámara que respira y música de fondo.
import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { planos, hitos } from '../tiempos-dialogo2.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { T, Emo, Abs, useFuentes, rnd } from './Tomas.jsx'
import { Chispas } from './Hawas.jsx'
import { Subs, Personaje, Oficina, Escritorio, Excel, Plataforma, Informe, Cierre, P, GRAD, POS } from './Dialogo.jsx'

const FPS = 30
const lerp = (a, b, k) => a + (b - a) * k

// Efectos alrededor de la cabeza según la emoción
const Aura = ({ emo, t, cx, cy, s }) => {
  const el = []
  if (emo === 'molesto') {
    for (let i = 0; i < 5; i++) {
      const d = (t * 1.5 + i * 0.2) % 1
      ;[-1, 1].forEach((lado) => el.push(<div key={`${i}${lado}`} style={{ position: 'absolute', left: cx + lado * 112 * s - 22 * s * (0.5 + d) + Math.sin(d * 7 + i) * 8 * s, top: cy - 20 * s - d * 190 * s, width: 44 * s * (0.5 + d), height: 44 * s * (0.5 + d), borderRadius: '50%', background: '#fff', opacity: (1 - d) * 0.8, filter: 'blur(2px)' }} />))
    }
    el.push(<Abs key="v" x={cx + 70 * s} y={cy - 150 * s} s={s * (0.9 + 0.25 * Math.abs(Math.sin(t * 9)))} r={Math.sin(t * 7) * 6}><Emo size={80}>💢</Emo></Abs>)
  } else if (emo === 'asombro') {
    const q = pr(t % 99, 0, 0.3, outB)
    el.push(<Abs key="a" x={cx + 60 * s} y={cy - 190 * s} s={s * (0.8 + 0.3 * Math.abs(Math.sin(t * 12)))}><Emo size={90}>❗</Emo></Abs>)
    el.push(<Abs key="b" x={cx - 130 * s} y={cy - 160 * s} s={s * 0.8} r={-12}><Emo size={70}>💥</Emo></Abs>)
  } else if (emo === 'feliz' || emo === 'esperanza') {
    for (let i = 0; i < 6; i++) {
      const d = (t * 0.8 + i / 6) % 1
      el.push(<Abs key={i} x={cx + (rnd(i) - 0.5) * 300 * s} y={cy - 40 * s - d * 280 * s} o={1 - d} s={s * (0.5 + rnd(i, 3) * 0.5)} r={Math.sin(d * 6 + i) * 20}><Emo size={60}>{['💖', '✨', '⭐', '💙', '✨', '🎉'][i]}</Emo></Abs>)
    }
  } else if (emo === 'triste') {
    el.push(<Abs key="n" x={cx - 60 * s} y={cy - 210 * s} s={s * 0.9}><Emo size={100}>🌧️</Emo></Abs>)
  } else if (emo === 'nervioso') {
    for (let i = 0; i < 3; i++) { const d = (t * 1.6 + i / 3) % 1; el.push(<Abs key={i} x={cx + (i - 1) * 120 * s} y={cy - 130 * s + d * 90 * s} o={1 - d} s={s * 0.8}><Emo size={50}>💧</Emo></Abs>) }
  }
  return <>{el}</>
}

const Confeti = ({ t, t0 }) => {
  const d0 = t - t0
  if (d0 < 0 || d0 > 2.4) return null
  return <>{Array.from({ length: 26 }, (_, i) => {
    const d = d0 - rnd(i) * 0.3, x = 540 + (rnd(i, 2) - 0.5) * 1000, y = -60 + d * (700 + rnd(i, 3) * 500)
    return d > 0 ? <Abs key={i} x={x + Math.sin(d * 5 + i) * 40} y={y} r={d * 300 * (rnd(i, 4) - 0.5)}><div style={{ width: 22, height: 36, background: [P.cia, P.amb, P.ros, P.ind, '#fff'][i % 5], borderRadius: 4 }} /></Abs> : null
  })}</>
}

const SubCard = ({ t, a, children, x = 60, y = 130, w = 960, h = 640, sc = 1.08, rot = 0 }) => {
  const q = pr(t, a, 0.32, outB)
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, transform: `scale(${sc})`, transformOrigin: `540px ${y}px` }}>
      <Abs x={x} y={y} o={clamp(q * 4)} s={0.7 + 0.3 * q} r={rot + (1 - q) * 6}>
        <div style={{ position: 'relative', width: w, height: h, borderRadius: 34, overflow: 'hidden', background: '#fff', border: '6px solid #fff', boxShadow: '0 32px 70px rgba(11,16,48,.5)' }}>{children(t - a)}</div>
      </Abs>
    </div>
  )
}

export const Dialogo2 = ({ lineas: L }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const PL = planos(L), h = hitos(L)
  const pl = PL.find((p) => t >= p.a && t < p.b) ?? PL.at(-1)
  const lt = t - pl.a
  const act = L.reduce((a, l, i) => (t >= l.ini - 0.05 && t <= l.fin + 0.1 ? i : a), -1)
  const emoDe = (q) => { let e = 'neutro'; for (const l of L) { if (l.ini <= t + 0.05 && l.emo?.[q]) e = l.emo[q] } return e }
  const estado = (q) => {
    let boca = 0, ges = 0, pul = 0
    L.forEach((l) => {
      if (l.quien !== q) return
      ges = Math.max(ges, pr(t, l.ini, 0.2) * (1 - pr(t, l.fin - 0.05, 0.25)))
      if (t >= l.ini && t <= l.fin) {
        boca = l.env[Math.min(l.env.length - 1, Math.floor((t - l.ini) * FPS))] ?? 0
        l.palabras.forEach((p) => { if (p.k && t >= p.t0) pul += 0.075 * Math.exp(-(t - p.t0) * 9) })
      }
    })
    return { boca, gesto: ges, pulso: Math.min(0.11, pul) }
  }
  const E = { carlos: { ...estado('carlos'), emo: emoDe('carlos') }, laura: { ...estado('laura'), emo: emoDe('laura') }, nico: { ...estado('nico'), emo: emoDe('nico') } }
  const foco = L[Math.max(0, act)].quien
  const mirar = (q, x) => (foco === q ? 0 : Math.sign(POS[foco] - x))
  const nervios = (q) => (E[q].emo === 'nervioso' ? Math.sin(t * 38) * 3 : 0)
  const ira = (q) => (E[q].emo === 'molesto' ? 0.5 + 0.5 * Math.abs(Math.sin(t * 5)) : 0)

  // cámara: golpe de zoom al cortar + respiración
  const punch = (pl.fuerte ? 0.3 : 0.14) * Math.exp(-lt * 10)
  const push = pl.tipo === 'close' ? 0.045 * lt : pl.zoom ? 0.12 * lt : 0.02 * lt
  const zoom = 1 + punch + push
  const sacude = pl.fuerte ? Math.exp(-lt * 8) * Math.sin(t * 90) * 14 : 0
  const fest = t > L[8].ini
  const brinco = (k) => (fest ? Math.abs(Math.sin(t * 7 + k)) * -16 : 0)

  // Nico entra de golpe por la izquierda con rebote
  const eq = clamp((t - h.entra0) / (h.entra1 - h.entra0 + 0.15))
  const nicoX = lerp(-300, POS.nico, outB(eq))
  const nicoSq = t >= h.entra1 ? 1 - 0.18 * Math.exp(-(t - h.entra1) * 9) * Math.cos((t - h.entra1) * 22) : 1
  const nicoVisible = t >= h.entra0 - 0.05
  const camina = t >= h.entra0 && t < h.entra1 + 0.1

  const wide = (
    <>
      <Oficina t={t} />
      {pl.cta && <SubCard t={t} a={h.ctaIn} y={250} h={620} sc={1} rot={-1}>{(l) => <Cierre lt={l} />}</SubCard>}
      <Personaje q="laura" t={t} x={POS.laura + nervios('laura')} boca={E.laura.boca} gesto={E.laura.gesto} emo={E.laura.emo} mira={mirar('laura', POS.laura)} pulso={E.laura.pulso} extra={brinco(0)} rojo={ira('laura')} />
      <Personaje q="carlos" t={t} x={POS.carlos + nervios('carlos')} boca={E.carlos.boca} gesto={E.carlos.gesto} emo={E.carlos.emo} mira={mirar('carlos', POS.carlos)} pulso={E.carlos.pulso} extra={brinco(1)} rojo={ira('carlos')} />
      {nicoVisible && <Personaje q="nico" t={t} x={nicoX} y={900 + (camina ? Math.abs(Math.sin(t * 11)) * -26 : 0)} boca={E.nico.boca} gesto={E.nico.gesto} emo={E.nico.emo} pulso={E.nico.pulso} extra={brinco(2)} sy={nicoSq} sx={2 - nicoSq} />}
      <Escritorio t={t} />
      {[['laura', POS.laura], ['carlos', POS.carlos], ...(nicoVisible ? [['nico', nicoX]] : [])].map(([q, x]) => <Aura key={q} emo={E[q].emo === 'neutro' ? '' : E[q].emo} t={t} cx={x} cy={1090} s={0.95} />)}
      {t >= h.entra1 && t < h.entra1 + 0.7 && <Abs x={430} y={420} o={1 - pr(t, h.entra1 + 0.35, 0.3)} s={0.5 + 1.1 * outB(clamp((t - h.entra1) / 0.2))} r={-8}><T size={150} c={P.amb} style={{ WebkitTextStroke: '6px #0b1030', textShadow: '0 10px 0 #0b1030' }}>¡PUM!</T></Abs>}
      {nicoVisible && t < h.entra1 + 0.6 && Array.from({ length: 8 }, (_, i) => { const d = clamp((t - h.entra1 + 0.1) / 0.6); return d > 0 ? <Abs key={i} x={nicoX - 120 + i * 30 + Math.cos(i * 2) * 40 * d} y={1290 - d * 60 - Math.sin(i) * 20} o={(1 - d) * 0.7} s={0.5 + d}><div style={{ width: 60, height: 60, borderRadius: '50%', background: '#fff' }} /></Abs> : null })}
      <Confeti t={t} t0={h.ctaIn + 0.1} />
    </>
  )
  const q = pl.q
  const cx = 540 + (q === 'laura' ? -34 : q === 'carlos' ? 34 : 0), S = 2.15, top = 330
  const close = (
    <>
      <div style={{ position: 'absolute', inset: -120, transform: 'scale(1.45)', filter: 'blur(7px)' }}><Oficina t={t} /></div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, transparent 35%, rgba(11,16,48,.45))' }} />
      <Personaje q={q} t={t} x={cx + nervios(q) * 2} y={top} s={S} boca={E[q].boca} gesto={E[q].gesto} emo={E[q].emo} mira={pl.escucha ? 1 : 0} pulso={E[q].pulso} rojo={ira(q)} extra={brinco(q.length)} />
      <Aura emo={E[q].emo === 'neutro' ? '' : E[q].emo} t={t} cx={cx} cy={top + 190 * S} s={S * 0.8} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, bottom: 0, background: 'linear-gradient(#c58a52, #8a5a30)', boxShadow: '0 -14px 30px rgba(11,16,48,.3)' }} />
      <Confeti t={t} t0={L[8].ini + 0.05} />
    </>
  )
  const ins = (
    <>
      <Oficina t={t} />
      {pl.cual === 'excel' && <SubCard t={t} a={pl.a} y={130} rot={-1.5}>{(l) => <Excel lt={l * 1.35} cinco={pr(t, h.cinco - 0.1, 0.35, outB)} quien={0} />}</SubCard>}
      {pl.cual === 'plat' && <SubCard t={t} a={pl.a} y={130} rot={1}>{(l) => <Plataforma lt={l * 1.4} uno={(h.uno - pl.a) * 1.4} />}</SubCard>}
      {pl.cual === 'inf' && <SubCard t={t} a={pl.a} y={130} rot={-1}>{(l) => <Informe lt={l * 1.3} />}</SubCard>}
      <Personaje q={q} t={t} x={540 + nervios(q)} y={880} s={1.25} boca={E[q].boca} gesto={E[q].gesto} emo={E[q].emo} pulso={E[q].pulso} extra={0} />
      <Aura emo={E[q].emo === 'neutro' ? '' : E[q].emo} t={t} cx={540} cy={880 + 190 * 1.25} s={1.0} />
      <Escritorio t={t} />
      {pl.cual === 'plat' && t > h.uno - 0.1 && t < h.uno + 0.9 && <Abs x={140} y={500} o={1 - pr(t, h.uno + 0.6, 0.3)} s={0.5 + 0.9 * outB(clamp((t - h.uno) / 0.25))} r={-5}><div style={{ background: P.ver, border: '8px solid #fff', borderRadius: 36, padding: '4px 50px', boxShadow: '0 20px 50px rgba(0,0,0,.5)' }}><T size={170}>5:00 → 1:00</T></div></Abs>}
    </>
  )
  const escena = pl.tipo === 'wide' ? wide : pl.tipo === 'close' ? close : ins
  const ox = pl.tipo === 'wide' ? POS[pl.q] : 540
  const hookIn = pr(t, 0.05, 0.4, outB), hookOut = pr(t, 2.4, 0.3, io3)
  return (
    <AbsoluteFill style={{ background: P.navy, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: `${ox}px 1000px`, transform: `translate(${sacude}px, ${sacude * 0.4}px) scale(${zoom})` }}>{escena}</div>
      {lt < 0.07 && PL.indexOf(pl) > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: 0.35, zIndex: 70 }} />}
      <Abs x={0} y={110 - (1 - hookIn) * 90 - hookOut * 130} o={clamp(hookIn * 3) * (1 - hookOut)} style={{ width: 1080, textAlign: 'center', zIndex: 55 }}>
        <div style={{ display: 'inline-block', background: P.navy, border: `5px solid ${P.cia}`, borderRadius: 30, padding: '12px 34px', boxShadow: '0 18px 40px rgba(11,16,48,.5)', transform: `rotate(${-2 + (1 - hookIn) * 5}deg)` }}>
          <T size={30} c={P.cia} w={500} style={{ letterSpacing: 4 }}>EL DUEÑO PREGUNTA…</T>
          <T size={62} c="#fff">¿QUIÉN SACA MÁS PERMISOS?</T>
        </div>
      </Abs>
      <div style={{ position: 'absolute', right: 34, top: 58, zIndex: 55, background: GRAD, borderRadius: 20, padding: '4px 20px', opacity: clamp((t - 2.8) / 0.4) }}><T size={28}>NIOVA.IA</T></div>
      <Subs t={t} L={L} />
    </AbsoluteFill>
  )
}
