// Diseño «cuadro»: para el video con tu cara en cuadrado (iPhone 17 Pro). Tu cara arriba en un cuadrado de 1080×1080 y abajo, un escenario
// animado. Cuando enseñas la landing, tu cara se encoge a un círculo y el celular con la página real toma el centro, con dedo y ondas
// en cada toque. Colores de niova.ia: negro, naranja-rojo, blanco. Tipos: pauta, auto, agente, web, creativos, landing, agenda, proxima, seguir.
import React from 'react'
import { AbsoluteFill, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-cuadro.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'
import TAPS from './pauta-taps.json'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { bg: '#08080a', car: '#15151b', car2: '#1d1d26', ora: '#ff5a2c', roj: '#ff2e4a', bla: '#ffffff', gri: '#9a9aa8', ver: '#2fd27a', amb: '#ffb02e', azu: '#3b82f6' }
const GRAD = `linear-gradient(135deg, ${C.ora}, ${C.roj})`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const ETIQ = { pauta: 'LA PAUTA', auto: 'AUTOMATIZACIÓN', agente: 'AGENTES DE IA', web: 'PÁGINAS WEB Y CONSULTORÍA', creativos: 'LOS CREATIVOS', landing: 'LA LANDING', agenda: 'AGENDAMIENTO', proxima: 'PRÓXIMA SEMANA', seguir: 'SIGUE LA SERIE' }
const K = 560 / 432 // css px de la grabación → px de pantalla del celular
const SW = 560, SH = 996, PX = 260, PY = 170 // pantalla del celular
const SY = 1090 // arriba del escenario inferior

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const caras = [new FontFace('Poppins', `url(${staticFile('Poppins-Bold.ttf')})`, { weight: '700' }), new FontFace('Poppins', `url(${staticFile('Poppins-Medium.ttf')})`, { weight: '500' })]
    Promise.all(caras.map((c) => c.load())).then((l) => l.forEach((c) => document.fonts.add(c))).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const T = ({ c = C.bla, size = 40, w = 700, children, style }) => <div style={{ fontFamily: SANS, fontWeight: w, fontSize: size, color: c, lineHeight: 1.1, ...style }}>{children}</div>
const Emo = ({ children, size = 60, style }) => <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, display: 'inline-block', ...style }}>{children}</span>
const Abs = ({ x, y, o = 1, s = 1, r = 0, origen = 'center', children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: origen, ...style }}>{children}</div>
)
const Card = ({ children, style }) => <div style={{ background: `linear-gradient(160deg, ${C.car2}, ${C.car})`, border: '3px solid rgba(255,255,255,.14)', borderRadius: 36, boxShadow: '0 24px 60px rgba(0,0,0,.6)', color: C.bla, ...style }}>{children}</div>
const Pill = ({ children, bg = GRAD, c = '#fff', size = 34, style }) => <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '8px 28px', borderRadius: 50, whiteSpace: 'nowrap', ...style }}>{children}</div>
const Av = ({ n, size = 90, col = GRAD, style }) => <div style={{ width: size, height: size, borderRadius: '50%', background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid rgba(255,255,255,.85)', flexShrink: 0, ...style }}><T size={size * 0.46}>{n}</T></div>
const Pop = ({ t, t0, dx = 0, dy = 40, children, style }) => {
  const q = pr(t, t0, 0.4, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ opacity: clamp(q * 3), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.85 + 0.15 * q})`, ...style }}>{children}</div>
}
const fmt = (v) => '$ ' + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

/* ───────────── escenas del escenario inferior (coordenadas locales 1080×560) ───────────── */
const Pauta = ({ t, h }) => {
  const q = pr(t, 0.25, 0.5, outB), v = 1000000 * out3(clamp((t - h.mil) / 0.5)), cuenta = t >= h.mil
  const ondas = [0, 0.4, 0.8].map((d) => clamp((((t - h.pau) * 1.4 + d) % 1.2) / 1.2))
  return (
    <>
      <Abs x={40} y={50} o={clamp(q * 3)} s={0.5 + 0.5 * q}>
        {t >= h.pau && ondas.map((d, i) => <div key={i} style={{ position: 'absolute', left: 36 - d * 60, top: 36 - d * 60, width: 80 + d * 120, height: 80 + d * 120, borderRadius: '50%', border: `6px solid ${C.ora}`, opacity: 1 - d }} />)}
        <Emo size={150} style={{ transform: `rotate(${Math.sin(t * 6) * 6 - 10}deg)` }}>📣</Emo>
      </Abs>
      <Pop t={t} t0={0.4} dx={200} style={{ position: 'absolute', left: 250, top: 20 }}>
        <Card style={{ width: 780, height: 330, padding: '30px 40px' }}>
          <T size={32} c={C.gri} w={500} style={{ letterSpacing: 3 }}>PRESUPUESTO DE PAUTA</T>
          <T size={104} style={{ marginTop: 22, whiteSpace: 'nowrap', background: cuenta ? GRAD : 'none', WebkitBackgroundClip: cuenta ? 'text' : undefined, color: cuenta ? 'transparent' : '#555' }}>{fmt(v)}</T>
          <div style={{ marginTop: 22, height: 26, borderRadius: 13, background: 'rgba(255,255,255,.12)', overflow: 'hidden' }}><div style={{ width: `${v / 10000}%`, height: '100%', background: GRAD, borderRadius: 13 }} /></div>
        </Card>
      </Pop>
      {t >= h.cli - 0.1 && <T size={30} c={C.gri} w={500} style={{ position: 'absolute', left: 40, top: 400, letterSpacing: 3, opacity: clamp((t - h.cli) / 0.2) }}>NUEVOS CLIENTES</T>}
      {['L', 'M', 'S', 'C', 'V'].map((n, i) => {
        const t0 = h.cli + i * 0.12, q2 = pr(t, t0, 0.35, outB)
        return t >= t0 ? <div key={i} style={{ position: 'absolute', left: 40 + i * 130, top: 440, opacity: clamp(q2 * 3), transform: `scale(${0.4 + 0.6 * q2})` }}><Av n={n} size={100} col={['#e0457b', '#f5a623', '#7b61ff', '#14b8a6', '#ef6c3e'][i]} /><T size={34} c={C.ver} style={{ position: 'absolute', right: -14, top: -16 }}>+1</T></div> : null
      })}
      {t >= h.pes && Array.from({ length: 14 }, (_, i) => {
        const d = clamp((t - h.pes) / 1.0), a2 = rnd(i, 3) * Math.PI * 2, r = 80 + rnd(i, 4) * 320
        return d < 1 ? <Abs key={i} x={640 + Math.cos(a2) * r * out3(d)} y={290 + Math.sin(a2) * r * out3(d) * 0.5 + 120 * d * d} o={1 - d} r={d * 360}><Emo size={52 + rnd(i, 5) * 30}>🪙</Emo></Abs> : null
      })}
    </>
  )
}

const FILAS = [[5.55, '💬', 'Responder mensajes'], [5.88, '📅', 'Agendar citas'], [6.21, '💳', 'Cobrar'], [6.54, '🧾', 'Cotizar']]
const Auto = ({ t, h }) => (
  <>
    <Abs x={20} y={90} o={clamp(pr(t, 5.5, 0.4, outB) * 3)} s={0.5 + 0.5 * pr(t, 5.5, 0.4, outB)}><Emo size={210} style={{ transform: `rotate(${(t - 5.5) * 120}deg)` }}>⚙️</Emo></Abs>
    <Abs x={300} y={20} style={{ width: 740 }}>
      <Card style={{ width: 740, height: 480, padding: '26px 34px' }}>
        <T size={32} c={C.gri} w={500} style={{ letterSpacing: 3, marginBottom: 14 }}>LO QUE HOY HACES A MANO</T>
        {FILAS.map(([ts, ic, n], i) => {
          const a = pr(t, ts, 0.3, outB), ok = clamp((t - ts - 0.35) / 0.2)
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 92, margin: '10px 0', padding: '0 24px', borderRadius: 24, background: ok > 0 ? 'rgba(47,210,122,.18)' : 'rgba(255,255,255,.07)', border: ok > 0 ? `3px solid ${C.ver}` : '3px solid transparent', opacity: clamp(a * 3), transform: `translateX(${(1 - a) * 120}px)` }}>
              <Emo size={48}>{ic}</Emo><T size={40} style={{ flex: 1 }}>{n}</T>
              <div style={{ width: 70, height: 40, borderRadius: 20, background: ok > 0 ? C.ver : 'rgba(255,255,255,.2)', position: 'relative' }}><div style={{ position: 'absolute', top: 4, left: 4 + 30 * ok, width: 32, height: 32, borderRadius: '50%', background: '#fff' }} /></div>
            </div>
          )
        })}
      </Card>
    </Abs>
    {t >= h.pro && <Abs x={560} y={-4} o={clamp((t - h.pro) / 0.15)} s={2.4 - 1.4 * outB(clamp((t - h.pro) / 0.3))} r={-6}><span style={{ display: 'inline-block', border: `7px solid ${C.ver}`, background: 'rgba(8,8,10,.94)', borderRadius: 16, padding: '2px 26px' }}><T size={54} c={C.ver} style={{ letterSpacing: 4 }}>PASA SOLO</T></span></Abs>}
  </>
)

const MENS = [[8.0, 'cli', 'Hola, ¿me ayudan con una cotización?'], [9.4, 'ia', '¡Claro! Ya te la preparo 👌'], [10.2, 'cli', '¿Y puedo agendar una cita?'], [10.9, 'ia', 'Listo, te agendé para mañana ✅']]
const Agente = ({ t, h }) => {
  const esc = (t > 8.7 && t < 9.4) || (t > 10.55 && t < 10.9)
  return (
    <Abs x={40} y={10} style={{ width: 1000 }}>
      <Card style={{ width: 1000, height: 510, padding: 0, overflow: 'hidden' }}>
        <div style={{ background: GRAD, padding: '18px 30px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <Emo size={64}>🤖</Emo><div><T size={40}>Agente de IA</T><T size={26} c="rgba(255,255,255,.85)" w={500}>● en línea · responde las 24 horas</T></div>
          <div style={{ flex: 1 }} /><div style={{ background: 'rgba(0,0,0,.35)', borderRadius: 30, padding: '4px 24px', transform: `scale(${1 + 0.06 * Math.sin(t * 5)})` }}><T size={40}>24/7</T></div>
        </div>
        <div style={{ padding: '18px 30px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {MENS.map(([ts, q, txt], i) => {
            const a = pr(t, ts, 0.3, outB)
            return t >= ts ? <div key={i} style={{ alignSelf: q === 'ia' ? 'flex-end' : 'flex-start', background: q === 'ia' ? GRAD : '#2b2b36', borderRadius: 28, padding: '12px 28px', maxWidth: 760, opacity: clamp(a * 3), transform: `scale(${0.8 + 0.2 * a})`, transformOrigin: q === 'ia' ? 'right' : 'left' }}><T size={34} w={500}>{txt}</T></div> : null
          })}
          {esc && <div style={{ alignSelf: 'flex-end', background: C.ora, borderRadius: 28, padding: '10px 28px', display: 'flex', gap: 8 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 14, height: 14, borderRadius: '50%', background: '#fff', opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 8 + i)) }} />)}</div>}
        </div>
        {t >= h.pro && <Abs x={470} y={405} o={clamp((t - h.pro) / 0.15)} s={2.2 - 1.2 * outB(clamp((t - h.pro) / 0.3))} r={-4}><span style={{ display: 'inline-block', border: `8px solid ${C.ver}`, background: 'rgba(8,8,10,.94)', borderRadius: 18, padding: '2px 26px' }}><T size={56} c={C.ver}>✓ PROBLEMA RESUELTO</T></span></Abs>}
      </Card>
    </Abs>
  )
}

const Web = ({ t, h }) => {
  const f1 = t < 14.9, f2 = t >= 14.9 && t < 16.9, f3 = t >= 16.9
  const sal = (a, b) => pr(t, a, 0.3, io3) * 0 + (1 - pr(t, b - 0.2, 0.25, io3))
  const contactos = [13.77, 14.0, 14.24, 14.5].filter((x) => t >= x).length
  return (
    <>
      {f1 && <div style={{ opacity: sal(12.9, 14.9) }}>
        <Pop t={t} t0={13.0} dx={-200} style={{ position: 'absolute', left: 40, top: 20 }}>
          <Card style={{ width: 640, height: 480, padding: 0, overflow: 'hidden' }}>
            <div style={{ background: '#101016', padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 12 }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: '50%', background: c }} />)}<div style={{ flex: 1, background: '#26262f', borderRadius: 20, padding: '4px 20px', marginLeft: 14 }}><T size={24} c={C.gri} w={500}>🔒 tunegocio.com</T></div></div>
            <div style={{ padding: 30 }}>
              <div style={{ width: '70%', height: 26, borderRadius: 13, background: 'rgba(255,255,255,.7)' }} /><div style={{ width: '50%', height: 18, borderRadius: 9, background: 'rgba(255,255,255,.3)', marginTop: 16 }} />
              <div style={{ marginTop: 34, width: 330, background: GRAD, borderRadius: 40, padding: '18px 0', textAlign: 'center', transform: `scale(${1 + 0.05 * Math.sin(t * 7)})` }}><T size={36}>Cotizar ahora →</T></div>
              <div style={{ display: 'flex', gap: 16, marginTop: 30 }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 100, borderRadius: 20, background: 'rgba(255,255,255,.1)' }} />)}</div>
            </div>
          </Card>
        </Pop>
        <Pop t={t} t0={13.4} dx={200} style={{ position: 'absolute', left: 710, top: 40 }}>
          <Card style={{ width: 320, height: 300, padding: '26px 28px', textAlign: 'center' }}><T size={28} c={C.gri} w={500} style={{ letterSpacing: 2 }}>CONTACTOS</T><T size={150} c={C.ver}>{contactos}</T><T size={28} c={C.gri} w={500}>nuevos hoy</T></Card>
        </Pop>
        {[13.77, 14.0, 14.24, 14.5].map((ts, i) => { const d = clamp((t - ts) / 0.7); return d > 0 && d < 1 ? <Abs key={i} x={300 + (780 - 300) * out3(d)} y={320 - 200 * out3(d) - Math.sin(d * Math.PI) * 60} o={1 - d * 0.5} s={0.8 + 0.3 * (1 - d)}><Pill bg={C.ver} c="#04210f" size={34}>+1 contacto</Pill></Abs> : null })}
      </div>}
      {f2 && <div style={{ opacity: sal(14.9, 16.9) }}>
        <Pop t={t} t0={14.95} dy={80} style={{ position: 'absolute', left: 90, top: 30 }}>
          <Card style={{ width: 900, height: 470, padding: 30, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50, marginTop: 20 }}>
              <Av n="N" size={190} /><div style={{ width: 150, height: 8, background: `repeating-linear-gradient(90deg, ${C.ora} 0 16px, transparent 16px 30px)`, transform: `translateX(${(t * 60) % 30}px)` }} /><Av n="TÚ" size={190} col="#2b2b36" />
            </div>
            <Pop t={t} t0={h.uno - 0.05} style={{ marginTop: 26 }}><T size={86}>CONSULTORÍA 1 A 1</T></Pop>
            <Pop t={t} t0={16.2} style={{ marginTop: 10 }}><Pill size={36} bg="#fff" c="#111">💡 sales con un plan claro</Pill></Pop>
          </Card>
        </Pop>
      </div>}
      {f3 && <div style={{ opacity: pr(t, 16.9, 0.2) }}>
        {[[h.neg, 'TU NEGOCIO', '📈', 40], [h.age, 'TU AGENCIA DE IA', '🚀', 550]].map(([ts, lab, ic, x], k) => {
          const q = pr(t, ts - 0.1, 0.4, outB)
          return (
            <Abs key={k} x={x} y={20} o={clamp(q * 3)} s={0.85 + 0.15 * q} style={{ width: 490 }}>
              <Card style={{ width: 490, height: 480, padding: '26px 30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><T size={34} style={{ letterSpacing: 2 }}>{lab}</T><Emo size={56}>{ic}</Emo></div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 300, marginTop: 24 }}>{[0.25, 0.4, 0.35, 0.6, 0.75, 1].map((v, i) => <div key={i} style={{ flex: 1, height: `${v * clamp((t - ts - i * 0.12) / 0.5) * 100}%`, borderRadius: 12, background: i === 5 ? GRAD : 'rgba(255,255,255,.25)' }} />)}</div>
              </Card>
            </Abs>
          )
        })}
      </div>}
    </>
  )
}

const ADS = [[20.2, 'AUTOMATIZA', 'tu negocio', '#ff5a2c', '#ff2e4a', -6], [20.55, 'TU PÁGINA WEB', 'que vende', '#7b61ff', '#3b82f6', 3], [20.9, 'AGENDA GRATIS', '15 minutos', '#14b8a6', '#2fd27a', -3]]
const Creativos = ({ t, h }) => {
  const cons = pr(t, h.con, 0.3, outB)
  const bloques = [[22.1, 0, 0, 270, 40], [22.35, 0, 56, 270, 110], [22.6, 60, 186, 150, 50], [22.85, 0, 252, 270, 130]]
  return (
    <>
      {ADS.map(([ts, a, b, c1, c2, r], i) => {
        const q = pr(t, ts, 0.45, outB)
        return t >= ts ? (
          <Abs key={i} x={30 + i * 222} y={30 + (i % 2) * 30} o={clamp(q * 3)} s={0.6 + 0.4 * q} r={r * q}>
            <div style={{ width: 210, height: 440, borderRadius: 28, background: `linear-gradient(160deg, ${c1}, ${c2})`, boxShadow: '0 20px 40px rgba(0,0,0,.6)', border: '4px solid rgba(255,255,255,.85)', padding: 16, position: 'relative' }}>
              <T size={20} c="rgba(255,255,255,.9)" w={500}>Patrocinado</T>
              <div style={{ position: 'absolute', left: 16, right: 16, top: 130 }}><T size={25}>{a}</T><T size={24} w={500} style={{ marginTop: 6 }}>{b}</T></div>
              <div style={{ position: 'absolute', left: 16, bottom: 18, display: 'flex', gap: 14 }}><Emo size={34}>❤️</Emo><Emo size={34}>💬</Emo></div>
              <div style={{ position: 'absolute', right: 16, bottom: 14, background: '#fff', borderRadius: 20, padding: '2px 14px' }}><T size={22} c="#111">Más info</T></div>
            </div>
          </Abs>
        ) : null
      })}
      {t >= h.cre && <Abs x={540} y={0} o={clamp(1 - (t - h.cre) / 1.2)} s={0.6 + 0.8 * clamp((t - h.cre) / 0.6)}><Emo size={96}>✨</Emo></Abs>}
      <Pop t={t} t0={21.6} dx={-60} dy={0} style={{ position: 'absolute', left: 690, top: 200 }}><Emo size={100} style={{ transform: `translateX(${Math.sin(t * 6) * 10}px)` }}>➡️</Emo></Pop>
      <div style={{ position: 'absolute', left: 770, top: 40, width: 270, height: 470, borderRadius: 26, border: `5px dashed ${C.gri}`, background: 'rgba(255,255,255,.04)', opacity: clamp((t - 21.9) / 0.3) }}>
        {bloques.map(([ts, x, y, w, hh], i) => {
          const d = pr(t, ts, 0.4, outB)
          return t >= ts ? <div key={i} style={{ position: 'absolute', left: 8 + x, top: 8 + y + (1 - d) * -80, width: w - 16, height: hh, borderRadius: 16, background: i === 2 ? GRAD : 'rgba(255,255,255,.22)', opacity: clamp(d * 3), border: i === 3 ? `3px solid ${C.ora}` : 'none' }} /> : null
        })}
      </div>
      {t >= h.con - 0.1 && <Abs x={560} y={430} o={cons} s={0.5 + 0.5 * cons} r={-6}><Pill bg={C.amb} c="#2b1a00" size={32}><Emo size={36} style={{ transform: `rotate(${Math.sin(t * 10) * 20}deg)` }}>🔨</Emo> EN CONSTRUCCIÓN</Pill></Abs>}
    </>
  )
}

const Proxima = ({ t, h }) => {
  const dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
  const llenos = dias.filter((_, i) => t >= h.pro + 0.1 + i * 0.28).length
  const rev = pr(t, h.res, 0.4, outB)
  return (
    <>
      <Pop t={t} t0={h.pro} dx={-200} style={{ position: 'absolute', left: 40, top: 20 }}>
        <Card style={{ width: 480, height: 480, padding: '26px 30px' }}>
          <T size={34} c={C.gri} w={500} style={{ letterSpacing: 2 }}>EN 7 DÍAS</T>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 22 }}>
            {dias.map((d, i) => {
              const on = i < llenos, ult = i === 6
              return <div key={i} style={{ height: 96, borderRadius: 22, background: on ? (ult ? GRAD : 'rgba(255,255,255,.25)') : 'rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on && i === llenos - 1 ? 1.12 : 1})` }}><T size={44}>{on && ult ? '🎯' : d}</T></div>
            })}
          </div>
          <Pop t={t} t0={h.sem + 0.2} style={{ marginTop: 26 }}><Pill size={40} bg="#fff" c="#111">⏳ PRÓXIMA SEMANA</Pill></Pop>
        </Card>
      </Pop>
      <Pop t={t} t0={h.cam - 0.3} dx={200} style={{ position: 'absolute', left: 560, top: 20 }}>
        <Card style={{ width: 480, height: 480, padding: '26px 30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><T size={30} style={{ letterSpacing: 2 }}>CAMPAÑA #1</T><Pill size={18} bg={C.ver} c="#04210f" style={{ padding: '4px 16px' }}>● EN PREPARACIÓN</Pill></div>
          {[['ALCANCE', '👀'], ['CLICS', '👆'], ['AGENDAS', '📅']].map(([n, ic], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 100, marginTop: 20, padding: '0 22px', borderRadius: 24, background: 'rgba(255,255,255,.07)' }}>
              <Emo size={50}>{ic}</Emo><T size={32} c={C.gri} w={500} style={{ flex: 1 }}>{n}</T>
              <T size={54} style={{ filter: rev > 0.5 ? 'none' : 'blur(9px)', transform: `scale(${1 + 0.1 * rev * Math.sin(rev * 6)})` }}>¿?</T>
            </div>
          ))}
        </Card>
      </Pop>
      {t >= h.res && <Abs x={0} y={410} o={clamp(rev * 3)} s={0.7 + 0.3 * rev} style={{ width: 1080, textAlign: 'center' }}><Pill size={44} style={{ padding: '10px 50px' }}>🔎 EL RESULTADO, LA PRÓXIMA SEMANA</Pill></Abs>}
    </>
  )
}

const FOLLOW_T = 36.95
const Seguir = ({ t, h }) => {
  const q = pr(t, h.sig - 0.1, 0.5, outB), sig = t >= FOLLOW_T, camp = t >= FOLLOW_T + 0.25
  const dedo = clamp((t - (FOLLOW_T - 0.5)) / 0.15) * (1 - clamp((t - FOLLOW_T - 0.55) / 0.25)), e = out3(clamp((t - (FOLLOW_T - 0.5)) / 0.5))
  const onda = clamp((t - FOLLOW_T) / 0.6)
  return (
    <>
      <Abs x={70} y={20} o={clamp(q * 3)} s={0.85 + 0.15 * q}>
        <Card style={{ width: 940, height: 340, padding: '34px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            <Av n="N" size={150} />
            <div style={{ flex: 1 }}><T size={50}>nicopuerta_30</T><T size={30} c={C.gri} w={500} style={{ marginTop: 6 }}>Agencia de IA · niova.ia</T></div>
          </div>
          <div style={{ marginTop: 34, position: 'relative' }}>
            <div style={{ background: sig ? '#2b2b36' : GRAD, borderRadius: 26, padding: '18px 0', textAlign: 'center', transform: `scale(${sig && t < FOLLOW_T + 0.15 ? 0.95 : 1})` }}><T size={50}>{sig ? 'Siguiendo ✓' : 'Seguir'}</T></div>
            {t > FOLLOW_T && t < FOLLOW_T + 0.6 && <div style={{ position: 'absolute', left: 670 - 30 - 150 * out3(onda), top: 40 - 30 - 150 * out3(onda), width: 60 + 300 * out3(onda), height: 60 + 300 * out3(onda), borderRadius: '50%', border: `7px solid ${C.ora}`, opacity: 1 - onda }} />}
            {dedo > 0.01 && <div style={{ position: 'absolute', left: 640 + 80 * (1 - e), top: 30 + 150 * (1 - e), opacity: dedo, filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.5))' }}><Emo size={120}>👆</Emo></div>}
          </div>
        </Card>
      </Abs>
      {camp && <Abs x={0} y={390} o={clamp((t - FOLLOW_T - 0.25) / 0.2)} s={0.7 + 0.3 * outB(clamp((t - FOLLOW_T - 0.25) / 0.35))} style={{ width: 1080, textAlign: 'center' }}>
        <Pill size={42} bg="#fff" c="#111" style={{ padding: '10px 40px' }}><Emo size={50} style={{ transform: `rotate(${Math.sin(t * 25) * 18 * (1 - clamp((t - FOLLOW_T - 0.25) / 1.2))}deg)` }}>🔔</Emo> ACTIVA LA CAMPANA</Pill>
      </Abs>}
      {sig && Array.from({ length: 8 }, (_, i) => { const d = clamp((t - FOLLOW_T - 0.1 - i * 0.08) / 1.1); return d > 0 && d < 1 ? <Abs key={i} x={560 + i * 62 + Math.sin(d * 7 + i) * 30} y={260 - 250 * out3(d)} o={1 - d} s={0.8 + 0.5 * rnd(i, 3)}><Emo size={70}>❤️</Emo></Abs> : null })}
    </>
  )
}

const ESC = { pauta: Pauta, auto: Auto, agente: Agente, web: Web, creativos: Creativos, proxima: Proxima, seguir: Seguir }

/* ───────────── celular con la landing real (escenas landing y agenda) ───────────── */
const Celular = ({ t, vis }) => {
  const taps = TAPS.taps
  const q = pr(t, 23.9, 0.7, outB), sal = pr(t, 30.55, 0.4, io3)
  const ct = t - TAPS.t0
  if (t < 23.8 || t > 31.1) return null
  return (
    <div style={{ position: 'absolute', left: PX - 40, top: PY - 40 + (1 - q) * 500 + sal * 520 + Math.sin(t * 1.3) * 5, opacity: clamp(q * 2) * (1 - sal), transform: `scale(${0.85 + 0.15 * q})`, transformOrigin: '50% 60%', zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: -16, borderRadius: 100, background: 'rgba(255,90,44,.3)', filter: 'blur(50px)' }} />
      <div style={{ position: 'relative', width: SW + 80, height: SH + 80, borderRadius: 88, background: 'linear-gradient(150deg, #5a5a66, #2c2c34 40%, #6c6c78 65%, #2c2c34)', padding: 8, boxShadow: '0 40px 90px rgba(0,0,0,.8)' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 80, background: '#050507', padding: 32, position: 'relative' }}>
          <div style={{ position: 'relative', width: SW, height: SH, borderRadius: 58, overflow: 'hidden', background: '#000' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${SW / 1080})`, transformOrigin: '0 0' }}>
              <Sequence from={Math.round(TAPS.t0 * FPS)}><OffthreadVideo src={staticFile('pauta-landing.mp4')} muted style={{ width: 1080, height: 1920 }} /></Sequence>
            </div>
            {taps.map((tp, i) => {
              const x = tp.x * K, y = tp.y * K, d = t - tp.t
              const dedo = clamp((d + 0.55) / 0.15) * (1 - clamp((d - 0.45) / 0.25)), e = out3(clamp((d + 0.5) / 0.5)), pres = d > -0.02 && d < 0.14 ? 0.88 : 1
              const onda = clamp(d / 0.6), flash = clamp(1 - Math.abs(d) / 0.14)
              return (
                <React.Fragment key={i}>
                  {d > 0 && d < 0.6 && <div style={{ position: 'absolute', left: x - 26 - 90 * out3(onda), top: y - 26 - 90 * out3(onda), width: 52 + 180 * out3(onda), height: 52 + 180 * out3(onda), borderRadius: '50%', border: `7px solid ${C.ora}`, opacity: 1 - onda }} />}
                  {dedo > 0.01 && <div style={{ position: 'absolute', left: x - 34 + 80 * (1 - e), top: y - 14 + 150 * (1 - e), opacity: dedo, transform: `scale(${pres}) rotate(${-12 * (1 - e)}deg)`, transformOrigin: '40% 10%', filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.5))' }}><Emo size={112}>👆</Emo></div>}
                  {flash > 0 && <div style={{ position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: '50%', background: '#fff', opacity: flash * 0.9 }} />}
                </React.Fragment>
              )
            })}
            <div style={{ position: 'absolute', left: SW / 2 - 56, top: 12, width: 112, height: 30, borderRadius: 18, background: '#000', zIndex: 5 }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── tarjetas junto al círculo (escenas landing y agenda) ───────────── */
const Notas = ({ t, E }) => {
  const g = E[5], a = E[6]
  const taps = TAPS.taps, tp = (k) => taps.find((x) => x.k === k)?.t ?? 99
  const q1 = pr(t, g.s0 + 0.4, 0.45, outB), sal1 = pr(t, a.s0 - 0.05, 0.3, io3)
  const q2 = pr(t, a.s0 + 0.1, 0.45, outB), sal2 = pr(t, a.s1 - 0.1, 0.3, io3)
  const pasos = [['Elige el día', tp('dia')], ['Elige la hora', tp('hora')], ['Cuéntanos tu proyecto', tp('interes')]]
  return (
    <>
      {t >= g.s0 + 0.4 && t < a.s0 + 0.4 && <Abs x={410} y={1320} o={clamp(q1 * 3) * (1 - sal1)} s={0.85 + 0.15 * q1}>
        <Card style={{ width: 610, height: 250, padding: '26px 34px', border: `4px solid ${C.ora}` }}>
          <Pill size={28} bg={C.ver} c="#04210f">● ASÍ VA QUEDANDO</Pill>
          <T size={58} style={{ marginTop: 20 }}>La landing de</T><T size={58} style={{ background: GRAD, WebkitBackgroundClip: 'text', color: 'transparent' }}>niova.ia</T>
        </Card>
      </Abs>}
      {t >= a.s0 + 0.1 && t < a.s1 + 0.4 && <Abs x={410} y={1290} o={clamp(q2 * 3) * (1 - sal2)} s={0.85 + 0.15 * q2}>
        <Card style={{ width: 610, height: 330, padding: '22px 30px' }}>
          <T size={30} c={C.gri} w={500} style={{ letterSpacing: 2 }}>AGENDA GRATIS · 15 MIN</T>
          {pasos.map(([n, ts], i) => {
            const ok = t >= ts + 0.15, cur = !ok && (i === 0 || t >= pasos[i - 1][1] + 0.15)
            return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 14 }}>
              <div style={{ width: 54, height: 54, borderRadius: '50%', background: ok ? C.ver : cur ? GRAD : 'rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok && t < ts + 0.5 ? 1.2 : 1})` }}><T size={30}>{ok ? '✓' : i + 1}</T></div>
              <T size={36} c={ok || cur ? '#fff' : C.gri}>{n}</T>
            </div>
          })}
          {t >= a.h.aco - 0.2 && <Abs x={-8} y={-60} o={clamp((t - a.h.aco + 0.2) / 0.25) * (1 - pr(t, a.s1 - 0.2, 0.3, io3))} s={0.8 + 0.2 * outB(clamp((t - a.h.aco + 0.2) / 0.35))}><Pill size={30} bg="#fff" c="#111">🤝 TE ACOMPAÑAMOS EN TODO EL PROCESO</Pill></Abs>}
        </Card>
      </Abs>}
    </>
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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1722, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={60} style={{ whiteSpace: 'nowrap', background: 'rgba(8,8,10,.8)', padding: '8px 22px', borderRadius: 26 }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 10, background: p.k ? GRAD : 'transparent', opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

// zoom de énfasis sobre tu cara
const ZOOMF = [1.1, 1.02, 1.12, 1.04, 1.1, 1.0, 1.0, 1.1, 1.06]
const STICKERS = [['pauta', 'mil', '💸'], ['agente', 'age', '🤖'], ['web', 'web', '🌐'], ['creativos', 'cre', '🎯'], ['proxima', 'cam', '🚀']]

export const Cuadro = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const gi = E.reduce((a, e, i) => (t >= e.s0 - 0.001 ? i : a), 0)
  const e = E[gi]
  // modo cara: 0 = cuadro arriba, 1 = círculo pequeño (escenas de la landing)
  const m = Math.max(io3(clamp((t - E[5].s0 + 0.05) / 0.55)) * (1 - io3(clamp((t - E[7].s0 + 0.1) / 0.55))), 0)
  const prev = gi > 0 ? ZOOMF[gi - 1] : 1.0, zb = prev + (ZOOMF[gi] - prev) * io3(clamp((t - e.s0) / 0.3)) + 0.004 * Math.sin(t * 1.5)
  const z = zb * (1 - m) + (1.55) * m
  const cambio = E.findIndex((x, i) => i > 0 && t >= x.s0 && t < x.s0 + 0.14)
  const flash = cambio >= 0 ? 1 - (t - E[cambio].s0) / 0.14 : 0
  const fx = m * 60, fy = m * 1300, fw = 1080 - m * 760
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: 'hidden' }}>
      {/* fondo del escenario */}
      <div style={{ position: 'absolute', left: -200, top: 900 + Math.sin(t * 0.4) * 60, width: 1000, height: 1000, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,90,44,.28), transparent 65%)' }} />
      <div style={{ position: 'absolute', left: 500, top: 1200 + Math.cos(t * 0.35) * 60, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,46,74,.2), transparent 65%)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.04) 2px, transparent 2px)', backgroundSize: '60px 60px' }} />
      {/* tu cara: cuadrado arriba o círculo */}
      <div style={{ position: 'absolute', left: fx, top: fy, width: fw, height: fw, borderRadius: m * 200, overflow: 'hidden', border: `${m * 9}px solid ${C.ora}`, boxShadow: m > 0.3 ? `0 0 ${m * 50}px rgba(255,90,44,.6)` : 'none', zIndex: m > 0.1 ? 40 : 10, background: '#000' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '49% 40%' }}>
          <OffthreadVideo src={staticFile('pauta-cara.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '47% 50%' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1078, width: 1080, height: 10, background: GRAD, opacity: 1 - m, zIndex: 11 }} />
      {/* barra de progreso y etiqueta */}
      <div style={{ position: 'absolute', left: 40, right: 40, top: 40, display: 'flex', gap: 8, zIndex: 50 }}>
        {E.map((x, i) => <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: 'rgba(255,255,255,.25)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: GRAD }} /></div>)}
      </div>
      {E.map((x, i) => {
        const a = pr(t, x.s0 + 0.05, 0.35, outB), sal = pr(t, x.s1 - 0.25, 0.25, io3)
        return t >= x.s0 && t < x.s1 + 0.1 ? <Abs key={i} x={40 - sal * 400} y={84} o={clamp(a * 3) * (1 - sal)} s={0.8 + 0.2 * a} origen="left center" style={{ zIndex: 50 }}><Pill size={30} style={{ letterSpacing: 2, boxShadow: '0 10px 30px rgba(0,0,0,.5)' }}>{ETIQ[x.tipo]}</Pill></Abs> : null
      })}
      {/* calcomanías que salen de tu cara */}
      {STICKERS.map(([tipo, k, em], i) => {
        const x = E.find((s) => s.tipo === tipo), ts = x.h[k], q = pr(t, ts, 0.45, outB), sal = pr(t, ts + 1.6, 0.3, io3)
        return t >= ts && t < ts + 2.0 && m < 0.5 ? <Abs key={i} x={870} y={150 + Math.sin(t * 4) * 8} o={clamp(q * 3) * (1 - sal)} s={q * (1 - sal * 0.5)} r={(1 - q) * 40} style={{ zIndex: 45 }}><Emo size={130} style={{ filter: 'drop-shadow(0 12px 14px rgba(0,0,0,.45))' }}>{em}</Emo></Abs> : null
      })}
      {/* escenas del escenario inferior */}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.35) return null
        const sal = pr(t, x.s1 - 0.05, 0.3, io3)
        return <div key={i} style={{ position: 'absolute', left: 0, top: SY, width: 1080, height: 560, opacity: 1 - sal, transform: `translateY(${sal * 120}px)`, zIndex: 20 }}><Sc t={t} h={x.h} /></div>
      })}
      <Celular t={t} />
      <Notas t={t} E={E} />
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.25, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
      <div style={{ position: 'absolute', right: 36, bottom: 24, zIndex: 40 }}><T size={22} c="rgba(255,255,255,.5)" w={500} style={{ letterSpacing: 3 }}>@NICOPUERTA_30</T></div>
    </AbsoluteFill>
  )
}
