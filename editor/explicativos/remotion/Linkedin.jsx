// Diseño «linkedin» (v2, claro): intro del video de la herramienta de LinkedIn. Fondo crema con puntos, bordes negros gruesos y sombras
// de bloque, un gancho gigante arriba que cambia en cada escena, tu cara sin filtros en una tarjeta a la izquierda (recortada del PiP
// del iPhone), calcomanías a la derecha y abajo el escenario animado. Tipos: perfil, manual, herramienta, subir, todo.
import React from 'react'
import { AbsoluteFill, OffthreadVideo, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-linkedin.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { bg: '#e3e6eb', ink: '#111111', azu: '#0a66c2', cel: '#4da3ff', ama: '#ffc400', ros: '#ff6a00', ver: '#16a34a', nar: '#ff6a00', roj: '#ff3b4e', cla: '#d97757', bla: '#ffffff', gri: '#5b6577' }
const BORDE = `5px solid ${C.ink}`
const SOMBRA = `10px 10px 0 ${C.ink}`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const HOOKS = {
  perfil: [['¿TIENES LINKEDIN', C.ink, C.bla], ['ABANDONADO? 💀', C.nar, C.ink]],
  manual: [['¡LLENARLO A MANO', C.roj, C.bla], ['ES UNA TORTURA! 😩', C.ink, C.ama]],
  herramienta: [['ESTA IA LO HACE', C.ink, C.bla], ['POR TI 🤖', C.azu, C.bla]],
  subir: [['SOLO SUBES', C.ama, C.ink], ['TU HOJA DE VIDA 📄', C.ink, C.bla]],
  todo: [['¡Y HACE TODO', C.ver, C.ink], ['SOLITA! 🚀', C.ink, C.bla]],
}
const SY = 1010 // arriba del escenario inferior
const EK = 0.9 // escala del escenario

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
const Pill = ({ children, bg = C.ama, c = C.ink, size = 34, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '6px 26px', borderRadius: 12, border: BORDE, boxShadow: `5px 5px 0 ${C.ink}`, whiteSpace: 'nowrap', ...style }}>{children}</div>
const Pop = ({ t, t0, dx = 0, dy = 40, children, style }) => {
  const q = pr(t, t0, 0.4, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ opacity: clamp(q * 3), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.85 + 0.15 * q})`, ...style }}>{children}</div>
}
const LI = ({ size = 120, style }) => <div style={{ width: size, height: size, borderRadius: 10, background: C.azu, border: BORDE, boxShadow: `6px 6px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}><T c="#fff" size={size * 0.62} style={{ letterSpacing: -2, paddingBottom: size * 0.04 }}>in</T></div>
const Check = ({ ok, size = 56 }) => <div style={{ width: size, height: size, borderRadius: '50%', background: ok ? C.ver : '#e6e9ef', border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><T size={size * 0.6} c={C.ink}>{ok ? '✓' : ''}</T></div>
const Confeti = ({ t, t0, n = 34, x = 540, y = 380 }) => {
  const d = clamp((t - t0) / 1.3)
  if (t < t0 || d >= 1) return null
  return Array.from({ length: n }, (_, i) => {
    const a = rnd(i, 3) * Math.PI * 2, r = 120 + rnd(i, 4) * 460
    return <Abs key={i} x={x + Math.cos(a) * r * out3(d)} y={y + Math.sin(a) * r * out3(d) * 0.6 + 220 * d * d} o={1 - d} r={d * 540}><div style={{ width: 24, height: 38, borderRadius: 6, border: `3px solid ${C.ink}`, background: [C.cel, C.ver, C.nar, C.ama, C.ros][i % 5] }} /></Abs>
  })
}
const Rayos = ({ t, t0, x, y, size = 900, col = C.ama }) => {
  const q = pr(t, t0, 0.5, outB)
  return <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: `repeating-conic-gradient(${col} 0deg 10deg, transparent 10deg 20deg)`, opacity: 0.55 * clamp(q * 2), transform: `scale(${q}) rotate(${(t - t0) * 25}deg)`, WebkitMaskImage: 'radial-gradient(circle, #000 20%, transparent 70%)', maskImage: 'radial-gradient(circle, #000 20%, transparent 70%)' }} />
}

/* ───────────── escenario inferior (coordenadas locales 1080×760) ───────────── */
const Perfil = ({ t, h }) => {
  const q = pr(t, 0.15, 0.5, outB), lg = pr(t, h.lin - 0.1, 0.45, outB), on = t >= h.lin - 0.1
  const ondas = [0, 0.35, 0.7].map((d) => clamp((((t - h.lin) * 1.3 + d) % 1.1) / 1.1))
  const NOTIS = [[h.per, '👀', 'Un reclutador vio tu perfil', 215], [h.per + 0.7, '💼', 'Nueva oferta de empleo', 310], [h.per + 1.3, '🔔', '3 empresas te buscan', 405]]
  return (
    <>
      <Abs x={50} y={40} o={clamp(q * 3)} s={0.85 + 0.15 * q} origen="center top">
        <Card style={{ width: 980, height: 680, padding: 0, overflow: 'hidden' }}>
          <div style={{ height: 180, background: 'linear-gradient(120deg, #0a66c2, #4da3ff 60%, #9fd0ff)', borderBottom: BORDE }} />
          <div style={{ padding: '0 46px' }}>
            <div style={{ marginTop: -86, width: 176, height: 176, borderRadius: '50%', background: '#dbe5f1', border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={104}>🧑‍💻</Emo></div>
            <T size={54} style={{ marginTop: 16 }}>Nicolás Puerta</T>
            <T size={34} c={C.gri} w={500} style={{ marginTop: 8 }}>Aquí va tu titular profesional…</T>
            <T size={30} c={C.azu} style={{ marginTop: 12 }}>0 publicaciones · 0 aptitudes 😬</T>
            <div style={{ display: 'flex', gap: 16, marginTop: 24 }}><Pill size={30} bg={C.azu} c="#fff">+ Conectar</Pill><Pill size={30} bg="#fff">Mensaje</Pill></div>
          </div>
        </Card>
      </Abs>
      {NOTIS.map(([ts, em, tx, y], i) => {
        const a = pr(t, ts, 0.4, outB)
        return t >= ts ? <Abs key={i} x={540} y={y} o={clamp(a * 3)} s={0.7 + 0.3 * a} origen="right center" style={{ zIndex: 4, transform: `translateX(${(1 - a) * 300}px) rotate(${i % 2 ? 2 : -2}deg)` }}><div style={{ background: '#fff', border: BORDE, boxShadow: `6px 6px 0 ${C.ink}`, borderRadius: 12, padding: '10px 26px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={42}>{em}</Emo><T size={30}>{tx}</T></div></Abs> : null
      })}
      {on && <Abs x={800} y={-20} o={clamp(lg * 3)} s={0.3 + 0.7 * lg} r={(1 - lg) * -25} style={{ zIndex: 6 }}>
        {ondas.map((d, i) => <div key={i} style={{ position: 'absolute', left: -d * 60, top: -d * 60, width: 170 + d * 120, height: 170 + d * 120, borderRadius: 12 + d * 40, border: `6px solid ${C.azu}`, opacity: (1 - d) * 0.7 }} />)}
        <LI size={170} />
      </Abs>}
    </>
  )
}

const CAMPOS = [['Titular', 'Fundador de…'], ['Acerca de', 'Hola, soy…'], ['Experiencia', 'Gerente de…'], ['Aptitudes', 'Excel, Ven…']]
const Manual = ({ t, s0, h }) => {
  const horas = Math.min(3, Math.max(0, (t - h.dat) / (h.man - h.dat) * 3))
  const cur = Math.floor((t * 2.4) % 2) === 0
  return (
    <>
      <Pop t={t} t0={s0 + 0.1} dx={-160} style={{ position: 'absolute', left: 40, top: 20 }}>
        <Card style={{ width: 690, height: 690, padding: '26px 34px' }}>
          <T size={30} c={C.gri} w={500} style={{ letterSpacing: 3 }}>EDITAR PERFIL</T>
          {CAMPOS.map(([n, v], i) => {
            const ini = s0 + 0.3 + i * 0.85, k = clamp((t - ini) / 0.8), txt = v.slice(0, Math.round(v.length * k)), activo = t >= ini && t < ini + 0.9
            return (
              <div key={i} style={{ marginTop: 18 }}>
                <T size={26} c={C.azu}>{n}</T>
                <div style={{ marginTop: 6, height: 88, borderRadius: 12, background: '#f1f5fb', border: `4px solid ${activo ? C.azu : C.ink}`, padding: '0 24px', display: 'flex', alignItems: 'center' }}>
                  <T size={36} w={500}>{txt}</T>{activo && cur && <div style={{ width: 4, height: 44, background: C.azu, marginLeft: 4 }} />}
                </div>
              </div>
            )
          })}
        </Card>
      </Pop>
      <Pop t={t} t0={h.dat} dx={200} style={{ position: 'absolute', left: 770, top: 30 }}>
        <Card style={{ width: 270, height: 330, padding: '24px 20px', textAlign: 'center', background: C.ama }}>
          <Emo size={90} style={{ transform: `rotate(${(t * 90) % 360}deg)` }}>⏳</Emo>
          <T size={92} style={{ marginTop: 8 }}>{horas.toFixed(1)}</T><T size={34} w={500}>horas</T>
        </Card>
      </Pop>
      {[0, 1, 2].map((i) => { const d = ((t - h.dat) * 0.55 + i / 3) % 1; return t >= h.dat ? <Abs key={i} x={760 + i * 70} y={440 - d * 260} o={1 - d} s={0.7 + 0.7 * d}><T size={80} c={C.azu}>Z</T></Abs> : null })}
      {t >= h.man - 0.1 && <Abs x={150} y={300} o={clamp((t - h.man + 0.1) / 0.12)} s={2.4 - 1.4 * outB(clamp((t - h.man + 0.1) / 0.3))} r={-7}><span style={{ display: 'inline-block', border: `9px solid ${C.roj}`, background: '#fff', borderRadius: 12, padding: '4px 34px', boxShadow: SOMBRA }}><T size={92} c={C.roj} style={{ letterSpacing: 4 }}>TODO MANUAL 😩</T></span></Abs>}
    </>
  )
}

const Herramienta = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.15, 0.5, outB), ia = pr(t, h.ia - 0.1, 0.4, outB)
  const sp = [[40, 60], [940, 90], [60, 600], [950, 560], [520, -10]]
  return (
    <>
      <Rayos t={t} t0={s0 + 0.1} x={540} y={300} size={1000} />
      <Abs x={90} y={40} o={clamp(q * 3)} s={0.8 + 0.2 * q}>
        <Card style={{ width: 900, height: 550, padding: '32px 44px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <div style={{ width: 150, height: 150, borderRadius: 12, background: C.azu, border: BORDE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={92} style={{ transform: `scale(${1 + 0.06 * Math.sin(t * 5)})` }}>🤖</Emo></div>
            <div><T size={62}>Perfil LinkedIn IA</T><T size={32} c={C.gri} w={500} style={{ marginTop: 8 }}>La herramienta que arma tu perfil</T></div>
          </div>
          <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {[['Titular', C.ama], ['Descripción', C.ros], ['Experiencia', C.cel], ['Aptitudes', C.ver], ['Ofertas', C.nar], ['Posts', C.ama]].map(([n, col], i) => { const a = pr(t, s0 + 0.5 + i * 0.12, 0.3, outB); return <div key={n} style={{ opacity: clamp(a * 3), transform: `scale(${0.7 + 0.3 * a})` }}><Pill size={30} bg={col}>{n}</Pill></div> })}
          </div>
          <div style={{ marginTop: 40, height: 26, borderRadius: 12, background: '#e6e9ef', border: `4px solid ${C.ink}`, overflow: 'hidden' }}><div style={{ width: `${clamp((t - s0 - 0.5) / (h.ia - s0 + 0.5)) * 100}%`, height: '100%', background: C.azu }} /></div>
        </Card>
      </Abs>
      {sp.map(([x, y], i) => t >= s0 + 0.3 + i * 0.1 && <Abs key={i} x={x} y={y + Math.sin(t * 3 + i) * 10} o={0.6 + 0.4 * Math.sin(t * 6 + i * 2)} s={0.9 + 0.5 * rnd(i, 2)} r={t * 40}><Emo size={60}>⚡</Emo></Abs>)}
      {t >= h.ia - 0.1 && <Abs x={260} y={590} o={clamp(ia * 3)} s={0.6 + 0.4 * ia} r={-3}><Pill size={50} bg={C.cla} c="#fff">✦ HECHA CON CLAUDE</Pill></Abs>}
    </>
  )
}

const Subir = ({ t, s0, h }) => {
  const q = pr(t, s0 + 0.1, 0.5, outB), vuela = pr(t, h.hoj - 0.5, 0.5, io3), cae = t >= h.hoj - 0.05
  const prog = clamp((t - h.hoj) / 0.7), ok = prog >= 1
  const fx = 700 - 280 * vuela, fy = -80 + 260 * vuela
  const sacude = cae && t < h.hoj + 0.3 ? Math.sin((t - h.hoj) * 60) * 8 * (1 - (t - h.hoj) / 0.3) : 0
  return (
    <>
      <Abs x={90} y={40} o={clamp(q * 3)} s={0.85 + 0.15 * q} style={{ transform: `translateX(${sacude}px)` }}>
        <Card style={{ width: 900, height: 600, padding: '30px 40px' }}>
          <T size={34} c={C.gri} w={500} style={{ letterSpacing: 3 }}>PERFIL LINKEDIN IA</T>
          <div style={{ marginTop: 22, height: 330, borderRadius: 12, border: `6px dashed ${ok ? C.ver : C.azu}`, background: ok ? '#dcfce7' : '#e8f2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <T size={120} c={C.azu} style={{ opacity: cae ? 0 : 1, transform: `translateY(${Math.sin(t * 6) * 10}px)` }}>⬆</T>
            <T size={42} c={C.gri} w={500} style={{ opacity: cae ? 0 : 1, marginTop: -20 }}>Suelta tu hoja de vida aquí</T>
          </div>
          <div style={{ marginTop: 28, height: 28, borderRadius: 12, background: '#e6e9ef', border: `4px solid ${C.ink}`, overflow: 'hidden' }}><div style={{ width: `${prog * 100}%`, height: '100%', background: ok ? C.ver : C.azu }} /></div>
          {ok && <Abs x={190} y={430} o={clamp((t - h.hoj - 0.7) / 0.15)} s={0.6 + 0.4 * outB(clamp((t - h.hoj - 0.7) / 0.35))}><Pill size={36} bg={C.ver}>✓ HOJA DE VIDA CARGADA</Pill></Abs>}
        </Card>
      </Abs>
      <Abs x={fx} y={fy + (cae ? 150 : 0)} o={clamp(vuela * 4)} s={cae ? 1 : 1 + (1 - vuela) * 0.4} r={(1 - vuela) * 14} style={{ zIndex: 5 }}>
        <div style={{ width: 460, height: 190, borderRadius: 12, background: '#fff', border: BORDE, display: 'flex', alignItems: 'center', gap: 16, padding: '0 28px', boxShadow: SOMBRA }}>
          <Emo size={90}>📄</Emo><div><T size={36} style={{ whiteSpace: 'nowrap' }}>Hoja_de_vida</T><T size={28} c={C.roj}>.pdf</T></div>
        </div>
      </Abs>
    </>
  )
}

const LISTA = [['Titular', 14.6], ['Descripción', 14.9], ['Experiencia', 15.2], ['Aptitudes +90', 15.5], ['Ofertas', 15.8], ['Posts', 16.1]]
const Todo = ({ t, s0, h }) => {
  const cn = pr(t, h.con - 0.1, 0.4, outB), fl = clamp((t - h.con) / 1.6)
  const pf = pr(t, h.fun - 0.1, 0.45, outB)
  return (
    <>
      <div style={{ position: 'absolute', left: 40, top: 20, display: 'flex', alignItems: 'center', gap: 20, width: 1000, opacity: clamp(pr(t, s0 + 0.1, 0.4, outB) * 3) }}>
        <div style={{ width: 130, height: 130, borderRadius: 12, background: C.ama, border: BORDE, boxShadow: `6px 6px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={80}>🤖</Emo></div>
        <div style={{ flex: 1, height: 18, borderRadius: 9, background: '#fff', border: `4px solid ${C.ink}`, position: 'relative' }}>
          {t >= h.con - 0.1 && Array.from({ length: 5 }, (_, i) => { const d = ((t * 1.1 + i / 5) % 1); return <div key={i} style={{ position: 'absolute', top: -12, left: `${d * 96}%`, width: 32, height: 32, borderRadius: '50%', background: C.azu, border: `4px solid ${C.ink}`, opacity: cn }} /> })}
          <Abs x={380} y={-80} o={clamp(cn * 3)} s={0.6 + 0.4 * cn}><Pill size={30} bg={C.ver}>● CONECTADO</Pill></Abs>
        </div>
        <div style={{ position: 'relative' }}><LI size={130} />{t >= h.lin && <div style={{ position: 'absolute', left: -16, top: -16, right: -16, bottom: -16, borderRadius: 12, border: `6px solid ${C.ver}`, opacity: 1 - fl }} />}</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 200, width: 1000, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {LISTA.map(([n, ts], i) => {
          const a = pr(t, ts - 0.35, 0.3, outB), ok = t >= ts
          return (
            <div key={i} style={{ height: 112, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', background: ok ? '#bbf7d0' : '#fff', border: BORDE, boxShadow: `6px 6px 0 ${C.ink}`, opacity: clamp(a * 3 + 0.3), transform: `translateX(${(1 - a) * (i % 2 ? 100 : -100)}px) scale(${ok && t < ts + 0.25 ? 1.05 : 1})` }}>
              <Check ok={ok} size={62} /><T size={42}>{n}</T>
            </div>
          )
        })}
      </div>
      {t >= h.tod - 0.05 && t < h.fun - 0.05 && <Abs x={230} y={590} o={clamp((t - h.tod + 0.05) / 0.12) * (1 - pr(t, h.fun - 0.3, 0.25, io3))} s={2.6 - 1.6 * outB(clamp((t - h.tod + 0.05) / 0.3))} r={-6}><span style={{ display: 'inline-block', border: `10px solid ${C.ink}`, background: C.ver, borderRadius: 12, padding: '4px 44px', boxShadow: SOMBRA }}><T size={110} style={{ letterSpacing: 6 }}>¡TODO!</T></span></Abs>}
      <Confeti t={t} t0={h.tod} />
      {t >= h.fun - 0.1 && <Abs x={90} y={600} o={clamp(pf * 3)} s={(0.6 + 0.4 * pf) * (1 + 0.04 * Math.sin(t * 8))}><Pill size={54} bg={C.ama} style={{ boxShadow: SOMBRA }}>MIRE CÓMO FUNCIONA 👇</Pill></Abs>}
    </>
  )
}

/* ───────────── calcomanías de la columna derecha (404×680) ───────────── */
const Lado = ({ t, tipo, s0, h }) => {
  const bob = Math.sin(t * 3) * 8
  const cell = (emo, size, ts, lbl, y, col, tc = C.ink) => {
    const q = pr(t, ts, 0.45, outB)
    if (t < ts - 0.02) return null
    return <Abs x={0} y={y + bob} o={clamp(q * 3)} s={0.5 + 0.5 * q} r={(1 - q) * 25} style={{ width: 404, textAlign: 'center' }}><Emo size={size} style={{ filter: 'drop-shadow(5px 5px 0 rgba(17,17,17,.9))' }}>{emo}</Emo>{lbl && <div style={{ marginTop: 6 }}><Pill size={32} bg={col} c={tc}>{lbl}</Pill></div>}</Abs>
  }
  if (tipo === 'perfil') return <>{cell('🧑‍💼', 110, h.per, 'Reclutadores', 10, C.ama)}{cell('🏢', 110, h.per + 0.35, 'Empresas', 220, C.ros)}{cell('🤝', 110, h.per + 0.7, 'Clientes', 430, C.cel)}</>
  if (tipo === 'manual') return <>{cell('😩', 250, s0 + 0.2, null, 20, null)}{cell('🐢', 170, h.dat, 'Lentísimo', 420, C.nar)}</>
  if (tipo === 'herramienta') return <>{cell('🤖', 240, s0 + 0.2, null, 10, null)}{cell('🧠', 150, h.ia - 0.1, 'Con IA', 400, C.ama)}</>
  if (tipo === 'subir') return <>{cell('📄', 230, s0 + 0.2, null, 10, null)}{cell('☝️', 150, h.hoj, '¡Solo eso!', 400, C.ver)}</>
  return <>{cell('🔗', 190, h.con - 0.1, 'Se conecta', 10, C.cel)}{cell('🚀', 210, h.tod, '¡Hace todo!', 370, C.ver)}</>
}

const ESC = { perfil: Perfil, manual: Manual, herramienta: Herramienta, subir: Subir, todo: Todo }

/* ───────────── gancho gigante ───────────── */
const Gancho = ({ t, tipo, s0 }) => {
  const L = HOOKS[tipo]
  return (
    <div style={{ position: 'absolute', left: 0, top: 50, width: 1080, zIndex: 55 }}>
      {L.map(([txt, bg, col], i) => {
        const ts = s0 + 0.05 + i * 0.18, q = pr(t, ts, 0.45, outB)
        if (t < ts) return null
        return <div key={i} style={{ display: 'flex', justifyContent: 'center', marginBottom: 10, opacity: clamp(q * 3), transform: `translateY(${(1 - q) * -120}px) rotate(${(i ? 1.4 : -1.6) + (1 - q) * (i ? 6 : -6)}deg) scale(${0.8 + 0.2 * q})` }}>
          <span style={{ display: 'inline-block', background: bg, color: col, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 ${C.ink}`, borderRadius: 12, padding: '4px 32px', fontFamily: SANS, fontWeight: 700, fontSize: 72, lineHeight: 1.15, whiteSpace: 'nowrap' }}>{txt}</span>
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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1730, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={58} c="#fff" style={{ whiteSpace: 'nowrap', background: C.ink, padding: '8px 22px', borderRadius: 12, boxShadow: `6px 6px 0 ${C.azu}` }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 10, background: p.k ? C.ama : 'transparent', color: p.k ? C.ink : '#fff', opacity: t >= p.t0 - 0.03 ? 1 : 0.45 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

const ZOOMF = [1.0, 1.06, 1.0, 1.08, 1.04]
const FLOT = ['⚡', '⚙️', '💥', '📈', '🔩', '🔥']

export const Linkedin = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const gi = E.reduce((a, e, i) => (t >= e.s0 - 0.001 ? i : a), 0)
  const e = E[gi]
  const prev = gi > 0 ? ZOOMF[gi - 1] : 1.0, z = prev + (ZOOMF[gi] - prev) * io3(clamp((t - e.s0) / 0.3)) + 0.004 * Math.sin(t * 1.5)
  const cambio = E.findIndex((x, i) => i > 0 && t >= x.s0 && t < x.s0 + 0.14)
  const flash = cambio >= 0 ? 1 - (t - E[cambio].s0) / 0.14 : 0
  const bloques = [C.ama, C.nar, C.cel, C.ver, C.ama]
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(17,17,17,.09) 2px, transparent 2px), linear-gradient(90deg, rgba(17,17,17,.09) 2px, transparent 2px)', backgroundSize: '60px 60px' }} />
      {/* formas de fondo */}
      <div style={{ position: 'absolute', left: -120, top: 1020 + Math.sin(t * 0.8) * 20, width: 340, height: 340, background: C.cel, transform: `rotate(${-t * 12}deg)`, border: BORDE, opacity: 0.9 }} />
      <div style={{ position: 'absolute', right: -90, top: 1380 + Math.cos(t * 0.7) * 20, width: 280, height: 280, background: C.ros, border: BORDE, transform: `rotate(${t * 20}deg)`, opacity: 0.9 }} />
      {FLOT.map((em, i) => <Abs key={i} x={rnd(i, 7) * 980} y={300 + ((rnd(i, 8) * 1400 - t * (60 + rnd(i, 9) * 50)) % 1400 + 1400) % 1400} o={0.5} s={0.7 + rnd(i, 10) * 0.5} r={t * 30 + i * 40} style={{ zIndex: 1 }}><Emo size={60}>{em}</Emo></Abs>)}
      {/* tu cara (sin filtros) */}
      <div style={{ position: 'absolute', left: 52, top: 306, width: 560, height: 680, borderRadius: 12, background: bloques[gi % 5], border: BORDE, zIndex: 9 }} />
      <div style={{ position: 'absolute', left: 36, top: 290, width: 560, height: 680, borderRadius: 12, overflow: 'hidden', border: `7px solid ${C.ink}`, zIndex: 10, background: '#000' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 78%' }}>
          <OffthreadVideo src={staticFile('linkedin-cara.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 100%' }} />
        </div>
      </div>
      {/* barra de progreso */}
      <div style={{ position: 'absolute', left: 40, right: 40, top: 22, display: 'flex', gap: 8, zIndex: 50 }}>
        {E.map((x, i) => <div key={i} style={{ flex: 1, height: 12, borderRadius: 6, background: '#fff', border: `3px solid ${C.ink}`, overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: C.azu }} /></div>)}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1716, width: 1080, height: 0 }} />
      {/* ganchos */}
      {E.map((x, i) => {
        const sal = pr(t, x.s1 - 0.2, 0.2, io3)
        return t >= x.s0 && t < x.s1 + 0.05 ? <div key={i} style={{ opacity: 1 - sal, transform: `translateY(${sal * -140}px)` }}><Gancho t={t} tipo={x.tipo} s0={x.s0} /></div> : null
      })}
      {/* columna de calcomanías */}
      {E.map((x, i) => {
        if (t < x.s0 - 0.02 || t > x.s1 + 0.3) return null
        const sal = pr(t, x.s1 - 0.05, 0.3, io3)
        return <div key={i} style={{ position: 'absolute', left: 650, top: 290, width: 404, height: 680, opacity: 1 - sal, transform: `translateX(${sal * 160}px)`, zIndex: 20 }}><Lado t={t} tipo={x.tipo} s0={x.s0} h={x.h} /></div>
      })}
      {/* escenas del escenario inferior */}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.35) return null
        const sal = pr(t, x.s1 - 0.05, 0.3, io3)
        return <div key={i} style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 760, opacity: 1 - sal, transform: `translateY(${sal * 120}px) scale(${EK})`, transformOrigin: 'center top', zIndex: 20 }}><Sc t={t} s0={x.s0} h={x.h} /></div>
      })}
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.5, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
      <div style={{ position: 'absolute', right: 36, bottom: 22, zIndex: 40 }}><T size={24} c={C.ink} w={500} style={{ letterSpacing: 3 }}>@NICOPUERTA_30</T></div>
    </AbsoluteFill>
  )
}
