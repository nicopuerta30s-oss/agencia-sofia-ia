// Diseño «pauta3» (NIOVA · «jamás vas a poder tener controlado tu negocio al 100%», 9:16 = 1080×1920 para Reels/Historias/feed vertical de Facebook).
// Tu cara va a PANTALLA COMPLETA (recorte vertical de tu video horizontal, con cortes de énfasis duros). El texto vive en la escena: arriba de tu cabeza el titular
// (serif itálica gigante + palabras diminutas), en el pecho el subtítulo grande. Dos cortes a pantalla completa tipo «producto»: Windows 95 con error (lo antiguo) y
// una interfaz de IA que escribe el prompt y arma el sistema (lo nuevo). Zona segura de Meta: nada importante antes de y=270 ni después de y=1250.
// Tipografía: Instrument Serif (itálica) + Bricolage Grotesque + DM Mono. Color: amarillo neón sobre negro violáceo.
import React from 'react'
import { AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender } from 'remotion'
import { hitos } from '../tiempos-pauta3.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import { Abs, tipea, rnd } from './Tomas.jsx'

const Z = { ink: '#08060d', vio: '#150f24', vio2: '#241a3d', amb: '#ffd23f', nar: '#ff9d00', roj: '#ff3d3d', bla: '#ffffff', ver: '#43e08a', gri: '#9a93b3', cre: '#f6f1e7' }
const B = "'Bricolage Grotesque', 'Helvetica Neue', sans-serif"
const S = "'Instrument Serif', 'Times New Roman', serif"
const D = "'DM Mono', 'Menlo', monospace"
const EMO = "'Apple Color Emoji', sans-serif"
const SUBY = 1170 // subtítulo: en el pecho, dentro de la zona segura

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-pauta3'))
  React.useEffect(() => {
    const caras = [
      new FontFace('Bricolage Grotesque', `url(${staticFile('Bricolage.ttf')})`, { weight: '200 800' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif.ttf')})`, { style: 'normal' }),
      new FontFace('Instrument Serif', `url(${staticFile('InstrumentSerif-Italic.ttf')})`, { style: 'italic' }),
      new FontFace('DM Mono', `url(${staticFile('DMMono.ttf')})`, { weight: '500' }),
    ]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}
const Tx = ({ f = B, size = 40, c = Z.bla, w = 700, it = false, style, children }) => <div style={{ fontFamily: f, fontWeight: w, fontStyle: it ? 'italic' : 'normal', fontSize: size, color: c, lineHeight: 1.02, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMO, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const glow = (c, k = 1) => `0 0 ${24 * k}px ${c}, 0 0 ${70 * k}px ${c}88`

// oscurece la pared clara para que el titular brille (como un etalonaje de cine)
const Scrim = () => (
  <>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 660, background: 'linear-gradient(180deg, rgba(8,6,13,.97) 0, rgba(8,6,13,.92) 300px, rgba(8,6,13,.5) 520px, rgba(8,6,13,0) 660px)', zIndex: 5 }} />
    <div style={{ position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,210,63,.22), rgba(255,157,0,.06) 45%, transparent 72%)', zIndex: 6 }} />
    <Tx f={D} size={26} c="#fff" w={500} style={{ position: 'absolute', left: 0, width: 1080, top: 1700, textAlign: 'center', letterSpacing: 10, opacity: 0.32, zIndex: 6 }}>NIOVA.IA · SISTEMAS A LA MEDIDA</Tx>
    <div style={{ position: 'absolute', left: 0, top: 960, width: 1080, height: 960, background: 'linear-gradient(180deg, rgba(8,6,13,0) 0, rgba(8,6,13,.5) 150px, rgba(8,6,13,.9) 300px, rgba(8,6,13,1) 460px)', zIndex: 5 }} />
  </>
)
// corte a pantalla completa con barrido de luz; la fila de arriba (1 px) queda transparente para conservar el alfa del PNG
const Corte = ({ t, a, b, bg, children }) => {
  if (t < a - 0.02 || t > b + 0.3) return null
  const p = clamp((t - a) / 0.16), sal = clamp((t - (b - 0.1)) / 0.2)
  return <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 1, background: bg, zIndex: 50, opacity: (1 - sal) * clamp(p * 3), overflow: 'hidden' }}>{children(t - a)}</div>
}
const Luz = ({ t, a }) => {
  const p = clamp((t - (a - 0.12)) / 0.42)
  if (p <= 0 || p >= 1) return null
  const x = -700 + p * 2500
  return <div style={{ position: 'absolute', left: x, top: 1, width: 560, height: 1919, background: 'linear-gradient(90deg, transparent, rgba(255,210,63,.55), rgba(255,255,255,.95), rgba(255,157,0,.55), transparent)', transform: 'skewX(-14deg)', filter: 'blur(14px)', zIndex: 70, mixBlendMode: 'screen' }} />
}

/* ───── 0 · «100%»: el número sube y se rompe ───── */
const Cien = ({ t, W }) => {
  const q0 = pr(t, W.jam - 0.05, 0.4, outB), up = pr(t, W.ctl - 0.1, W.cien - W.ctl + 0.4, io3)
  const post = t > W.cien + 0.15, v = post ? 99 : Math.round(99 * up)
  const strike = pr(t, W.cien + 0.08, 0.22, io3), jam = pr(t, W.cien + 0.18, 0.3, outB)
  const tr = post ? Math.exp(-(t - W.cien) * 5) : 0
  const lab = pr(t, W.ctl - 0.1, 0.35, outB)
  return (
    <>
      <Abs x={0} y={268} o={clamp(q0 * 3)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={B} size={34} c="#fff" w={500} style={{ letterSpacing: 8, opacity: 0.85 }}>TU NEGOCIO</Tx></Abs>
      <Abs x={0} y={284} o={clamp(q0 * 3)} s={0.7 + 0.3 * q0} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}>
        <div style={{ display: 'inline-block', position: 'relative' }}>
          <Tx f={S} it size={212} c={Z.amb} w={400} style={{ textShadow: glow(Z.amb, 1 + tr), letterSpacing: -6, transform: `translateX(${Math.sin(t * 120) * 10 * tr}px)` }}>{v}%</Tx>
          <div style={{ position: 'absolute', left: -20, right: -20, top: '58%', height: 14, background: Z.roj, borderRadius: 8, transform: `scaleX(${strike}) rotate(-5deg)`, transformOrigin: '0 50%', boxShadow: `0 0 30px ${Z.roj}` }} />
        </div>
      </Abs>
      <Abs x={0} y={462} o={clamp(lab * 3)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={S} it size={48} c="#fff" w={400}>controlado</Tx></Abs>
      {jam > 0 && <Abs x={680} y={400} o={clamp(jam * 4)} s={2.2 - 1.2 * jam} r={-9 * jam} origen="50% 50%" style={{ zIndex: 25 }}><div style={{ background: Z.roj, borderRadius: 16, padding: '6px 28px 10px', boxShadow: '8px 10px 0 #000' }}><Tx f={B} size={60} c="#fff" w={800} style={{ letterSpacing: 2 }}>JAMÁS</Tx></div></Abs>}
    </>
  )
}

/* ───── 1 · lo antiguo: escritorio de Windows 95 con error ───── */
const Win = ({ t, a, x, y, w, h, titulo, children, rot = 0, shake = 0 }) => {
  if (t < a) return null
  const q = pr(t, a, 0.28, outB)
  return (
    <div style={{ position: 'absolute', left: x + Math.sin(t * 90) * 7 * shake, top: y, width: w, height: h, background: '#c0c0c0', border: '4px solid', borderColor: '#fff #404040 #404040 #fff', boxShadow: '14px 16px 0 rgba(0,0,0,.45)', transform: `scale(${0.6 + 0.4 * q}) rotate(${rot}deg)`, opacity: clamp(q * 4), transformOrigin: '50% 0' }}>
      <div style={{ height: 50, background: 'linear-gradient(90deg, #000080, #1084d0)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px' }}>
        <Tx f={B} size={28} c="#fff" w={700} style={{ whiteSpace: 'nowrap' }}>{titulo}</Tx>
        <div style={{ width: 34, height: 32, background: '#c0c0c0', border: '3px solid', borderColor: '#fff #404040 #404040 #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={B} size={24} c="#000" w={800}>×</Tx></div>
      </div>
      {children}
    </div>
  )
}
const Antiguo = ({ t, W, a }) => {
  const lt = t - a
  const err = pr(t, W.ant - 0.05, 0.3, outB), caos = t > W.ant - 0.05 ? Math.exp(-(t - W.ant) * 7) : 0
  const filas = [['Cliente', 'Monto', 'Estado'], ['Pedro', '150.000', 'pend'], ['Luz', '#N/A', '???'], ['Carlos', '#¡REF!', '--'], ['Ana', '90.000', 'pend'], ['Jorge', '#¡REF!', '???']]
  const cursorQ = pr(t, W.ant + 0.35, 0.5, io3)
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#008080' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 2px, transparent 2px 5px)', zIndex: 30, pointerEvents: 'none' }} />
      <Tx f={D} size={30} c="#bff" style={{ position: 'absolute', left: 50, top: 262, opacity: pr(lt, 0.1, 0.3) }}>C:\NEGOCIO\&gt;_</Tx>
      <Win t={t} a={W.pas - 0.1} x={50} y={310} w={800} h={470} titulo="Libro_cuentas_FINAL_v7.xls" rot={-1}>
        <div style={{ background: '#fff', margin: 8, height: 392, border: '3px solid #808080' }}>
          {filas.map((f, i) => <div key={i} style={{ display: 'flex', height: 63, borderBottom: '2px solid #bbb', background: i === 0 ? '#e0e0e0' : '#fff' }}>{f.map((c, j) => { const mal = /#|\?|--/.test(c); return <div key={j} style={{ flex: 1, borderRight: '2px solid #bbb', display: 'flex', alignItems: 'center', padding: '0 12px', background: mal && Math.sin(t * 14 + i) > 0 ? '#ffd0d0' : 'transparent' }}><Tx f={D} size={28} c={mal ? '#c00' : '#111'} w={500}>{c}</Tx></div> })}</div>)}
        </div>
      </Win>
      <Win t={t} a={W.man - 0.1} x={230} y={560} w={800} h={380} titulo="cuentas pendientes.txt" rot={1.5}>
        <div style={{ background: '#fff', margin: 8, height: 302, border: '3px solid #808080', padding: '14px 18px' }}>
          {[['Pedro debe ...... 150.000', 0], ['Doña Luz ........ ¿?', 0.35], ['Carlos?? no sé', 0.7], ['(preguntar a Ana)', 1.0]].map(([x, d], i) => <Tx key={i} f={D} size={32} c={i > 1 ? '#c00' : '#111'} w={500} style={{ height: 64, whiteSpace: 'nowrap' }}>{tipea(x, t, W.man + d, 24)}</Tx>)}
        </div>
      </Win>
      {err > 0 && <>
        <div style={{ position: 'absolute', inset: 0, background: Z.roj, opacity: 0.28 * caos, zIndex: 35 }} />
        <Win t={t} a={W.ant - 0.05} x={110} y={650} w={860} h={330} titulo="Error" shake={caos}>
          <div style={{ display: 'flex', gap: 26, padding: '26px 26px 0' }}><Tx size={92} c={Z.roj} w={800} style={{ border: `8px solid ${Z.roj}`, width: 110, height: 110, borderRadius: '50%', textAlign: 'center', lineHeight: '96px', flexShrink: 0 }}>×</Tx><Tx f={B} size={40} c="#000" w={600} style={{ lineHeight: 1.12 }}>Tu negocio sigue<br />funcionando como<br />en <b>1995</b>.</Tx></div>
          <div style={{ position: 'absolute', right: 34, bottom: 22, padding: '4px 44px', background: '#c0c0c0', border: '4px solid', borderColor: '#fff #404040 #404040 #fff' }}><Tx f={B} size={32} c="#000" w={600}>Aceptar</Tx></div>
        </Win>
        <div style={{ position: 'absolute', left: 520 + (1 - cursorQ) * 300, top: 760 + (1 - cursorQ) * 300 + cursorQ * 150, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderBottom: '46px solid #000', transform: 'rotate(-28deg)', zIndex: 60 }} />
      </>}
    </div>
  )
}

/* ───── 2 · presentación ───── */
const SEC = ['🩺 Clínicas', '🏫 Colegios', '🔧 Ferreterías', '⚖️ Abogados', '💇 Salones', '🏋️ Gimnasios', '🍽️ Restaurantes', '🦷 Odontólogos']
const Nombre = ({ t, W, a }) => {
  const qM = pr(t, a + 0.05, 0.35, outB), qN = pr(t, W.nom - 0.1, 0.45, outB), qC = pr(t, W.sol - 0.1, 0.4, outB), qS = pr(t, W.ser - 0.15, 0.4, outB)
  return (
    <>
      <Abs x={0} y={266} o={clamp(qM * 3) * (1 - qS)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={S} it size={48} c="#fff" w={400}>mi nombre es</Tx></Abs>
      <Abs x={0} y={296} o={clamp(qN * 3) * (1 - qS)} s={0.5 + 0.5 * qN} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={S} it size={168} c={Z.amb} w={400} style={{ textShadow: glow(Z.amb), letterSpacing: -4 }}>Nicolás</Tx></Abs>
      <Abs x={0} y={458} o={clamp(qC * 3) * (1 - qS)} s={0.7 + 0.3 * qC} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, background: 'rgba(255,210,63,.16)', border: `3px solid ${Z.amb}`, borderRadius: 50, padding: '8px 30px', backdropFilter: 'blur(6px)' }}><Emo size={38} style={{ transform: `rotate(${t * 140}deg)` }}>⚙️</Emo><Tx f={B} size={36} c="#fff" w={700}>soluciones automatizadas</Tx></div>
      </Abs>
      {[0, 1].map((r) => <div key={r} style={{ position: 'absolute', left: 0, top: 300 + r * 96, width: 4000, display: 'flex', gap: 14, opacity: clamp(qS * 3), transform: `translateX(${(r ? 1 : -1) * (t - W.ser) * 150 + (r ? -500 : -100)}px)`, zIndex: 20 }}>
        {Array.from({ length: 20 }, (_, i) => <div key={i} style={{ background: r ? Z.amb : 'rgba(255,255,255,.14)', borderRadius: 40, padding: '8px 26px', flexShrink: 0, border: r ? 'none' : '2px solid rgba(255,255,255,.4)' }}><Tx f={B} size={34} c={r ? Z.ink : '#fff'} w={700} style={{ whiteSpace: 'nowrap' }}>{SEC[(i + r * 3) % SEC.length]}</Tx></div>)}
      </div>)}
    </>
  )
}

/* ───── 3 · lo nuevo: un prompt escribe y se arma el sistema ───── */
const MODS = [['📅', 'Agenda', 'citas al día'], ['💰', 'Cobros', 'pagos al día'], ['💬', 'Mensajes', 'envío solo'], ['📊', 'Reportes', 'en vivo']]
const Sistema = ({ t, W, a }) => {
  const lt = t - a
  const txt = 'Automatiza la agenda, los cobros y los mensajes de mi negocio'
  const typed = tipea(txt, t, a + 0.15, 24)
  const send = t > a + 0.15 + txt.length / 24 + 0.05
  const p = pr(t, W.mig - 0.05, W.aut - W.mig + 0.45, io3), full = t >= W.aut + 0.4
  const orb = pr(t, W.mig - 0.2, 0.5, outB)
  const burst = full ? clamp((t - (W.aut + 0.4)) / 1.0) : 0
  const parts = full ? Array.from({ length: 26 }, (_, i) => { const ang = rnd(i, 3) * Math.PI * 2, d = (60 + rnd(i, 5) * 380) * out3(burst); return { x: 540 + Math.cos(ang) * d, y: 560 + Math.sin(ang) * d * 0.8 + burst * burst * 80, o: 1 - burst, c: [Z.amb, Z.ver, '#fff', Z.nar][i % 4], r: rnd(i, 7) * 360 } }) : []
  const col = full ? Z.ver : Z.amb
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 38%, ${Z.vio2}, ${Z.ink} 70%)` }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.06) 2px, transparent 2px)', backgroundSize: '54px 54px' }} />
      <div style={{ position: 'absolute', left: 50, top: 270, width: 980, height: 150, borderRadius: 34, background: 'rgba(255,255,255,.08)', border: '2px solid rgba(255,255,255,.22)', backdropFilter: 'blur(8px)', padding: '22px 30px', opacity: pr(lt, 0.0, 0.3), transform: `translateY(${(1 - pr(lt, 0, 0.4, outB)) * -60}px)` }}>
        <Tx f={D} size={32} c="#fff" w={500} style={{ lineHeight: 1.25 }}>{typed}<span style={{ opacity: Math.sin(t * 12) > 0 ? 1 : 0, color: Z.amb }}>▍</span></Tx>
        <div style={{ position: 'absolute', right: 20, bottom: 16, width: 54, height: 54, borderRadius: '50%', background: send ? Z.amb : 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${send ? 1 + 0.2 * Math.exp(-(t - (a + 0.2 + txt.length / 24)) * 10) : 1})` }}><Tx f={B} size={34} c={Z.ink} w={800}>↑</Tx></div>
      </div>
      <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        {MODS.map((m, i) => { const cx = i % 2 ? 790 : 290, cy = i < 2 ? 690 + 90 : 890 + 90, on = clamp((t - (W.mig + 0.15 + i * 0.28)) / 0.3); return <path key={i} d={`M 540 600 C 540 ${(600 + cy) / 2}, ${cx} ${(600 + cy) / 2 - 40}, ${cx} ${cy - 90}`} fill="none" stroke={Z.amb} strokeWidth="5" strokeDasharray="1200" strokeDashoffset={1200 * (1 - on)} opacity={0.75} style={{ filter: `drop-shadow(0 0 8px ${Z.amb})` }} /> })}
      </svg>
      <div style={{ position: 'absolute', left: 540 - 130, top: 600 - 130, width: 260, height: 260, borderRadius: '50%', background: `radial-gradient(circle, ${col}, ${col}00 70%)`, opacity: 0.55 * orb, transform: `scale(${0.6 + 0.4 * orb + 0.06 * Math.sin(t * 6)})` }} />
      <div style={{ position: 'absolute', left: 540 - 100, top: 600 - 100, width: 200, height: 200, borderRadius: '50%', background: Z.ink, border: `6px solid ${col}`, boxShadow: glow(col, 0.8), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(orb * 3), transform: `scale(${0.5 + 0.5 * orb})` }}>
        <Tx f={S} it size={84} c="#fff" w={400} style={{ lineHeight: 1 }}>{Math.round(p * 100)}%</Tx><Tx f={D} size={20} c={col} w={500} style={{ letterSpacing: 3 }}>{full ? 'LISTO' : 'MIGRANDO'}</Tx>
      </div>
      {MODS.map(([e, n, s], i) => {
        const x = i % 2 ? 560 : 60, y = i < 2 ? 690 : 890, t0 = W.mig + 0.15 + i * 0.28, q = pr(t, t0, 0.45, outB), on = t > t0 + 0.35
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 460, height: 160, borderRadius: 30, background: 'rgba(255,255,255,.1)', border: `3px solid ${on ? Z.amb : 'rgba(255,255,255,.25)'}`, boxShadow: on ? glow(Z.amb, 0.4) : 'none', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', opacity: clamp(q * 3), transform: `scale(${0.6 + 0.4 * q}) translateY(${(1 - q) * -120}px)` }}>
          <Emo size={70}>{e}</Emo><div><Tx f={B} size={44} c="#fff" w={800}>{n}</Tx><Tx f={D} size={24} c={Z.gri} w={500}>{s}</Tx></div>
          {on && <div style={{ marginLeft: 'auto', width: 46, height: 46, borderRadius: '50%', background: Z.ver, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Tx f={B} size={30} c={Z.ink} w={800}>✓</Tx></div>}
        </div>
      })}
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)` }} />)}
    </div>
  )
}

/* ───── 4 · llamada de diagnóstico GRATUITA ───── */
const Llamada = ({ t, W, a }) => {
  const qL = pr(t, W.lla - 0.1, 0.4, outB), qD = pr(t, W.dia - 0.1, 0.5, outB), g = pr(t, W.gra - 0.05, 0.3, outB), qB = pr(t, W.cli - 0.35, 0.45, outB)
  const tap = clamp((t - W.cli) / 0.3), bote = Math.abs(Math.sin((t - W.aba) * 6)) * 12
  const parts = t >= W.gra ? Array.from({ length: 26 }, (_, i) => { const p = clamp((t - W.gra) / 1.3), ang = rnd(i, 3) * Math.PI * 2, d = (80 + rnd(i, 5) * 400) * out3(p); return { x: 540 + Math.cos(ang) * d, y: 500 + Math.sin(ang) * d * 0.7 + p * p * 140, o: 1 - p, c: [Z.amb, Z.nar, '#fff', Z.ver][i % 4], r: rnd(i, 7) * 360 } }) : []
  return (
    <>
      <Abs x={0} y={266} o={clamp(qL * 3)} s={1} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={S} it size={48} c="#fff" w={400}>llamada de</Tx></Abs>
      <Abs x={0} y={292} o={clamp(qD * 3)} s={0.6 + 0.4 * qD} style={{ width: 1080, textAlign: 'center', zIndex: 20 }}><Tx f={S} it size={118} c="#fff" w={400} style={{ textShadow: glow(Z.amb, 0.6), letterSpacing: -3 }}>diagnóstico</Tx></Abs>
      {g > 0 && <Abs x={0} y={396} o={clamp(g * 4)} s={2.4 - 1.4 * g} r={-6 * g} style={{ width: 1080, textAlign: 'center', zIndex: 25 }}><div style={{ display: 'inline-block', background: Z.amb, borderRadius: 18, padding: '6px 48px 10px', boxShadow: `10px 12px 0 #000, ${glow(Z.amb, 0.7)}` }}><Tx f={B} size={72} c={Z.ink} w={800} style={{ letterSpacing: 2 }}>GRATUITA</Tx></div></Abs>}
      {parts.map((q, i) => <div key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: 16, height: 26, background: q.c, opacity: q.o, transform: `rotate(${q.r + t * 300}deg)`, zIndex: 26 }} />)}
      {qB > 0 && <Abs x={0} y={1272 + bote * 0.3} o={clamp(qB * 3)} s={0.6 + 0.4 * qB} style={{ width: 1080, textAlign: 'center', zIndex: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 18, background: Z.amb, borderRadius: 60, padding: '8px 44px', boxShadow: `0 8px 0 #a66a00, ${glow(Z.amb, 0.5)}`, transform: `scale(${1 - 0.06 * Math.sin(tap * Math.PI)})` }}><Tx f={B} size={42} c={Z.ink} w={800}>Agendar llamada</Tx><Tx f={B} size={42} c={Z.ink} w={800} style={{ transform: `translateY(${bote}px)` }}>↓</Tx></div>
        <Emo size={76} style={{ position: 'absolute', left: 700, top: 34 - 16 * Math.sin(tap * Math.PI) + (1 - qB) * 80 }}>👆</Emo>
      </Abs>}
    </>
  )
}

/* ───── subtítulos grandes en el pecho: Bricolage 800, contorno grueso, palabra activa en pastilla amarilla ───── */
const Subs = ({ t, fr }) => {
  const trozos = []
  fr.forEach((f, fi) => {
    let cur = []
    f.palabras.forEach((p, j) => {
      cur.push(p)
      const largo = cur.reduce((s, q) => s + q.w.length + 1, 0)
      if (cur.length >= 3 || largo >= 17 || (/[,:.?!]$/.test(p.w) && cur.length >= 2) || j === f.palabras.length - 1) { trozos.push({ p: cur, fi }); cur = [] }
    })
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z.p[0].t0 - 0.04 && t < (sig && sig.fi === z.fi ? sig.p[0].t0 - 0.04 : fr[z.fi].fin + 0.25) })
  if (idx < 0) return null
  const z = trozos[idx], q = pr(t, z.p[0].t0 - 0.04, 0.14, outB)
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: SUBY, display: 'flex', justifyContent: 'center', zIndex: 90, transform: `translateY(${(1 - q) * 18}px) scale(${0.92 + 0.08 * q})`, opacity: clamp(q * 3) }}>
      <div style={{ fontFamily: B, fontWeight: 800, fontSize: 74, lineHeight: 1.1, whiteSpace: 'nowrap', WebkitTextStroke: '14px #08060d', paintOrder: 'stroke fill', textShadow: '0 8px 0 #08060d', letterSpacing: -1 }}>
        {z.p.map((p, i) => { const on = t >= p.t0 - 0.03, act = on && (!z.p[i + 1] || t < z.p[i + 1].t0 - 0.03); return <span key={i} style={{ display: 'inline-block', margin: '0 7px', padding: '0 14px', borderRadius: 16, background: act ? Z.amb : 'transparent', WebkitTextStroke: act ? '0px' : undefined, textShadow: act ? 'none' : undefined, color: act ? Z.ink : '#fff', opacity: on ? 1 : 0.4, transform: `scale(${act ? 1.06 : 1})` }}>{p.w}</span> })}
      </div>
    </div>
  )
}

export const Pauta3 = ({ frases, grupos, capas = false }) => {
  useFuentes()
  const t = useCurrentFrame() / 30
  const E = hitos(frases, grupos), h = E[0].h, W = h.w, Sx = h.s
  const c1 = Sx[1] - 0.05, c2 = Sx[2] - 0.05, c3 = Sx[3] - 0.05, c4 = Sx[4] - 0.05
  const choques = [W[0].jam, W[0].cien + 0.05, W[1].ant, W[2].nom, W[3].aut + 0.4, W[4].gra]
  const sh = choques.reduce((s, k) => (t >= k ? s + Math.exp(-(t - k) * 9) : s), 0)
  const caraEscena = (t < c1) || (t >= c2 && t < c3) || t >= c4
  return (
    <AbsoluteFill style={{ background: capas ? 'transparent' : '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(t * 90) * 7 * sh}px, ${Math.cos(t * 77) * 7 * sh}px)` }}>
        <Scrim />
        {t < c1 + 0.2 && <Cien t={t} W={W[0]} />}
        <Corte t={t} a={c1} b={c2} bg="#008080">{() => <Antiguo t={t} W={W[1]} a={c1} />}</Corte>
        {t >= c2 && t < c3 + 0.2 && <Nombre t={t} W={W[2]} a={c2} />}
        <Corte t={t} a={c3} b={c4} bg={Z.ink}>{() => <Sistema t={t} W={W[3]} a={c3} />}</Corte>
        {t >= c4 && <Llamada t={t} W={W[4]} a={c4} />}
        <Luz t={t} a={c1} /><Luz t={t} a={c2} /><Luz t={t} a={c3} /><Luz t={t} a={c4} />
      </div>
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
