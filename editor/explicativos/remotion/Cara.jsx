// Diseño «cara»: tu video a pantalla completa (tu cara siempre visible, con zooms de énfasis) y en la mitad de abajo, tomas animadas
// que explican lo que dices, en la palabra exacta. Tarjetas azul marino con acentos índigo/cian, etiqueta de sección arriba,
// barra de progreso y subtítulos con palabras clave. Tipos: problema, crm, ficha, alerta, etapas, resultado, cta.
import React from 'react'
import { AbsoluteFill, OffthreadVideo, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { hitos } from '../tiempos-cara.js'
import { clamp, io3, out3, outB, pr } from './Pro.jsx'

const FPS = 30
const SANS = "'Poppins', 'Helvetica Neue', sans-serif"
const EMOJI = "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif"
const C = { navy: '#0b1030', navy2: '#18205a', ind: '#5b5bf0', cia: '#22d3ee', ver: '#25d366', roj: '#ff4d5e', amb: '#ffb02e', bla: '#ffffff', gri: '#9aa4d6' }
const GRAD = `linear-gradient(135deg, ${C.ind}, ${C.cia})`
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }
const tipea = (txt, t, t0, cps = 22) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((t - t0) * cps))))
const ETIQ = { problema: 'EL PROBLEMA', crm: 'QUÉ ES UN CRM', ficha: 'LA FICHA DEL CLIENTE', alerta: 'SEGUIMIENTO', etapas: 'ETAPAS DE VENTA', resultado: 'TUS NÚMEROS', cta: 'COMENTA' }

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
const Card = ({ children, style }) => <div style={{ background: `linear-gradient(160deg, ${C.navy2}, ${C.navy})`, border: '3px solid rgba(255,255,255,.2)', borderRadius: 38, boxShadow: '0 30px 70px rgba(11,16,48,.55)', color: C.bla, ...style }}>{children}</div>
const Avatar = ({ n, size = 90, col, style }) => <div style={{ width: size, height: size, borderRadius: '50%', background: col ?? GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid rgba(255,255,255,.85)', flexShrink: 0, ...style }}><T size={size * 0.48}>{n}</T></div>
// aparece desde t0 con un rebote; opcional desplazamiento de entrada
const Pop = ({ t, t0, dx = 0, dy = 40, children, style }) => {
  const q = pr(t, t0, 0.4, outB)
  if (t < t0 - 0.02) return null
  return <div style={{ opacity: clamp(q * 3), transform: `translate(${(1 - q) * dx}px, ${(1 - q) * dy}px) scale(${0.85 + 0.15 * q})`, ...style }}>{children}</div>
}

/* ───────────── escenas ───────────── */
const Problema = ({ t, h }) => {
  const mov = clamp((t - h.esc) / 1.1), caer = pr(t, h.ven, 0.25, outB)
  const sac = t > h.ven && t < h.ven + 0.4 ? Math.sin(t * 90) * 8 * (1 - (t - h.ven) / 0.4) : 0
  const bubbles = ['hola, ¿precio?', 'me interesa', '¿sigue disponible?', 'ya te escribí ayer']
  return (
    <>
      <Pop t={t} t0={h.wa - 0.1} dx={-200} style={{ position: 'absolute', left: 40 + sac, top: 1010 }}>
        <Card style={{ width: 470, height: 570, overflow: 'hidden', padding: 0 }}>
          <div style={{ background: '#128c7e', padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={44}>💬</Emo><T size={36}>WhatsApp</T></div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {bubbles.map((b, i) => <div key={i} style={{ alignSelf: i % 2 ? 'flex-end' : 'flex-start', background: i % 2 ? '#dcf8c6' : '#fff', color: '#111', fontFamily: SANS, fontWeight: 500, fontSize: 30, padding: '12px 22px', borderRadius: 22, opacity: clamp((t - h.wa - 0.15 - i * 0.2) / 0.2), transform: `scale(${0.7 + 0.3 * outB(clamp((t - h.wa - 0.15 - i * 0.2) / 0.3))})` }}>{b}</div>)}
          </div>
          <div style={{ position: 'absolute', right: 22, bottom: 22, width: 86, height: 86, borderRadius: '50%', background: C.roj, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.08 * Math.sin(t * 8)})` }}><T size={40}>23</T></div>
        </Card>
      </Pop>
      <Pop t={t} t0={h.ex - 0.1} dx={200} style={{ position: 'absolute', left: 570 - sac, top: 1010 }}>
        <Card style={{ width: 470, height: 570, overflow: 'hidden', padding: 0 }}>
          <div style={{ background: '#1d6f42', padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 14 }}><Emo size={44}>📊</Emo><T size={28}>clientes_final_v7.xlsx</T></div>
          <div style={{ padding: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {Array.from({ length: 36 }, (_, i) => {
              const mala = i === 14 || i === 25
              return <div key={i} style={{ height: 54, borderRadius: 6, background: mala ? C.roj : 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp((t - h.ex - 0.1 - i * 0.018) / 0.15) }}>{mala ? <T size={22}>#N/A</T> : <div style={{ width: `${40 + rnd(i) * 45}%`, height: 10, borderRadius: 5, background: 'rgba(255,255,255,.45)' }} />}</div>
            })}
          </div>
        </Card>
      </Pop>
      {mov > 0 && Array.from({ length: 8 }, (_, i) => {
        const x0 = 150 + i * 110, y = 1200 - 330 * out3(mov) - rnd(i, 3) * 90 * mov
        return <Abs key={i} x={x0 + Math.sin(mov * 5 + i) * 40} y={y} o={1 - mov * 0.9} s={0.8 + rnd(i, 4) * 0.5} r={mov * 120 * (i % 2 ? 1 : -1)}><Emo size={96}>💸</Emo></Abs>
      })}
      {t >= h.ven && <>
        <div style={{ position: 'absolute', left: 40, top: 1010, width: 1000, height: 570, opacity: clamp(caer * 2) }}>
          <svg width="1000" height="570" viewBox="0 0 1000 570"><line x1="80" y1="60" x2={80 + 840 * clamp(caer * 2)} y2={60 + 450 * clamp(caer * 2)} stroke={C.roj} strokeWidth="26" strokeLinecap="round" /><line x1="920" y1="60" x2={920 - 840 * clamp(caer * 2 - 0.4)} y2={60 + 450 * clamp(caer * 2 - 0.4)} stroke={C.roj} strokeWidth="26" strokeLinecap="round" /></svg>
        </div>
        <Abs x={0} y={1260} o={clamp(caer * 3)} s={2.2 - 1.2 * caer} r={-6} style={{ width: 1080, textAlign: 'center' }}><span style={{ display: 'inline-block', border: `9px solid ${C.roj}`, background: 'rgba(11,16,48,.92)', borderRadius: 20, padding: '8px 38px' }}><T size={84} c={C.roj} style={{ letterSpacing: 4 }}>VENTAS PERDIDAS</T></span></Abs>
      </>}
    </>
  )
}

const CLIENTES = [['L', '#e0457b'], ['M', '#f5a623'], ['S', '#7b61ff'], ['C', '#14b8a6'], ['V', '#ef6c3e']]
const Crm = ({ t, h }) => {
  const q = pr(t, h.crm, 0.5, outB), lleno = clamp((t - h.lug) / 0.3)
  const entran = CLIENTES.filter((_, i) => t >= h.gua + 0.1 + i * 0.28).length
  return (
    <>
      <Abs x={0} y={990} o={clamp(q * 3)} s={0.6 + 0.4 * q} style={{ width: 1080, textAlign: 'center' }}>
        <div style={{ display: 'inline-block', padding: '0 70px', borderRadius: 40, background: GRAD, boxShadow: '0 24px 60px rgba(91,91,240,.5)' }}><T size={190} style={{ letterSpacing: 8, lineHeight: 1.15 }}>CRM</T></div>
        <T size={32} c={C.neg ?? C.navy} w={700} style={{ marginTop: 14, background: 'rgba(255,255,255,.92)', display: 'inline-block', padding: '6px 24px', borderRadius: 30, color: C.navy }}>Customer Relationship Management</T>
      </Abs>
      {t >= h.gua - 0.2 && <>
        <Pop t={t} t0={h.gua - 0.2} dy={80} style={{ position: 'absolute', left: 250, top: 1330 }}>
          <Card style={{ width: 580, height: 270, padding: 0, border: `4px solid ${lleno > 0 ? C.ver : 'rgba(255,255,255,.3)'}`, boxShadow: lleno > 0 ? `0 0 60px rgba(37,211,102,.5)` : undefined }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 32px' }}>
              <T size={38} style={{ letterSpacing: 2 }}>🗂 TUS CLIENTES</T>
              <div style={{ background: GRAD, borderRadius: 30, padding: '2px 26px' }}><T size={44}>{entran}</T></div>
            </div>
            <div style={{ display: 'flex', gap: 14, padding: '0 32px' }}>{CLIENTES.map(([n, col], i) => <div key={i} style={{ opacity: i < entran ? 1 : 0.15, transform: `scale(${i < entran ? 1 : 0.7})` }}><Avatar n={n} col={col} size={86} /></div>)}</div>
            {lleno > 0 && <Abs x={420} y={196} o={lleno} s={0.6 + 0.4 * outB(lleno)}><Pill>✓ TODO EN UN LUGAR</Pill></Abs>}
          </Card>
        </Pop>
        {CLIENTES.map(([n, col], i) => {
          const t0 = h.gua + 0.1 + i * 0.28, d = clamp((t - t0) / 0.5)
          if (d <= 0 || d >= 1) return null
          const sx = i % 2 ? 1180 : -120, sy = 1060 + i * 25
          const tx = 270 + i * 100 + 43, ty = 1440
          return <Abs key={i} x={sx + (tx - sx) * io3(d) - 43} y={sy + (ty - sy) * io3(d) - Math.sin(d * Math.PI) * 140 - 43} s={1.2 - 0.2 * d}><Avatar n={n} col={col} size={86} /></Abs>
        })}
      </>}
    </>
  )
}
const Pill = ({ children, bg = C.ver, c = '#04210f', size = 34 }) => <div style={{ display: 'inline-block', background: bg, color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: '6px 24px', borderRadius: 40, whiteSpace: 'nowrap' }}>{children}</div>

const Ficha = ({ t, h }) => {
  const filas = [[h.qui, '👤', '¿Quién es?', 'Laura Gómez · Pereira'], [h.com, '🛍️', '¿Qué compró?', 'Asad Bourbon × 2'], [h.esc, '💬', 'Último mensaje', 'hace 3 días'], [h.toc, '⏰', 'Próximo contacto', 'mañana · 10:00 a. m.']]
  const q = pr(t, h.qui - 0.35, 0.45, outB)
  return (
    <Abs x={40} y={1000} o={clamp(q * 3)} s={0.9 + 0.1 * q} style={{ width: 1000 }}>
      <Card style={{ width: 1000, height: 630, padding: '28px 36px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginBottom: 20 }}>
          <Avatar n="L" col="#e0457b" size={110} />
          <div style={{ flex: 1 }}><T size={50}>Laura Gómez</T><T size={28} c={C.gri} w={500} style={{ marginTop: 6 }}>cliente desde octubre</T></div>
          <Pill bg={C.amb} c="#3a2500" size={26}>EJEMPLO</Pill>
        </div>
        {filas.map(([ts, ic, lab, val], i) => {
          const a = pr(t, ts - 0.1, 0.35, outB), act = t >= ts - 0.1 && (i === 3 || t < filas[i + 1][0] - 0.1)
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22, height: 104, borderRadius: 24, margin: '8px 0', padding: '0 24px', background: act ? 'rgba(91,91,240,.35)' : 'rgba(255,255,255,.07)', border: act ? `3px solid ${C.cia}` : '3px solid transparent', opacity: clamp(a * 3), transform: `translateX(${(1 - a) * 120}px)` }}>
              <Emo size={50}>{ic}</Emo>
              <div style={{ flex: 1 }}><T size={26} c={C.gri} w={500}>{lab}</T><T size={38}>{tipea(val, t, ts + 0.1, 30)}</T></div>
              {t > ts + 0.1 + val.length / 30 && <T size={44} c={C.ver}>✓</T>}
            </div>
          )
        })}
      </Card>
    </Abs>
  )
}

const Alerta = ({ t, h }) => {
  const ban = pr(t, h.avi - 0.1, 0.5, outB), campana = t > h.avi && t < h.avi + 1.1 ? Math.sin((t - h.avi) * 40) * 14 * (1 - (t - h.avi) / 1.1) : 0
  const esc = pr(t, h.nin - 0.2, 0.4, outB), lluvia = t >= h.nin
  return (
    <>
      <Abs x={40} y={1000 - (1 - ban) * 280} o={clamp(ban * 3)} s={1} style={{ width: 1000 }}>
        <Card style={{ width: 1000, height: 220, padding: '0 36px', display: 'flex', alignItems: 'center', gap: 28, border: `4px solid ${C.amb}` }}>
          <Emo size={100} style={{ transform: `rotate(${campana}deg)`, transformOrigin: '50% 10%' }}>🔔</Emo>
          <div style={{ flex: 1 }}><T size={44}>Hoy toca seguimiento</T><T size={30} c={C.gri} w={500} style={{ marginTop: 8 }}>Laura Gómez · último mensaje hace 3 días</T></div>
          <div style={{ background: GRAD, borderRadius: 40, padding: '16px 34px' }}><T size={34}>ESCRIBIR</T></div>
        </Card>
      </Abs>
      <Pop t={t} t0={h.seg + 0.1} dy={60} style={{ position: 'absolute', left: 40, top: 1260 }}>
        <Card style={{ width: 1000, height: 350, padding: '24px 36px', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><T size={34} c={C.gri} w={500}>Temperatura del cliente</T><T size={36} c={C.roj}>🔥 CALIENTE</T></div>
          <div style={{ marginTop: 28, height: 56, borderRadius: 28, background: 'linear-gradient(90deg, #3b82f6, #a78bfa 45%, #ff4d5e)', position: 'relative' }}>
            <div style={{ position: 'absolute', left: `${(lluvia ? 0.9 : 0.62) * 100}%`, top: -14, width: 18, height: 84, borderRadius: 9, background: '#fff', boxShadow: '0 0 20px #fff', transition: 'none' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}><T size={24} c="#7fb0ff" w={500}>frío ❄️</T><T size={24} c="#ff8a96" w={500}>listo para comprar</T></div>
          {lluvia && Array.from({ length: 7 }, (_, i) => {
            const d = clamp((t - h.nin - 0.1 - i * 0.12) / 0.7), x = 120 + i * 130
            return d > 0 ? <Abs key={i} x={x} y={90 + 90 * out3(d) - (d > 0.7 ? 0 : 0)} o={1 - d * 0.8} s={1 - 0.3 * d} r={d * 200}><Emo size={64}>❄️</Emo></Abs> : null
          })}
          <Abs x={420} y={170} o={clamp(esc * 3)} s={0.5 + 0.5 * esc}><Emo size={130}>🛡️</Emo></Abs>
          {t >= h.enf && <Abs x={600} y={190} o={clamp((t - h.enf) / 0.2)} s={0.8 + 0.2 * outB(clamp((t - h.enf) / 0.3))}><Pill size={36}>✓ SIGUE CALIENTE</Pill></Abs>}
        </Card>
      </Pop>
    </>
  )
}

const COLS = [['INTERESADO', '#3b82f6'], ['COTIZADO', C.amb], ['CERRADO', C.ver]]
const Etapas = ({ t, h }) => {
  const col = t < h.cot ? 0 : t < h.cer ? 1 : 2
  const posX = (c) => 40 + c * 340 + 18
  const a = col === 1 ? io3(clamp((t - h.cot) / 0.5)) : col === 2 ? 1 + io3(clamp((t - h.cer) / 0.5)) : 0
  const x = posX(0) + (posX(1) - posX(0)) * Math.min(1, a) + (posX(2) - posX(1)) * Math.max(0, a - 1)
  const alz = Math.sin(clamp((col === 1 ? (t - h.cot) / 0.5 : col === 2 ? (t - h.cer) / 0.5 : 0)) * Math.PI) * 40
  const q = pr(t, h.eta - 0.2, 0.45, outB), cerr = t >= h.cer + 0.45
  const fantasma = [['M', '#f5a623'], ['S', '#7b61ff']]
  return (
    <Abs x={0} y={1000} o={clamp(q * 3)} s={0.92 + 0.08 * q} style={{ width: 1080 }}>
      {COLS.map(([n, col2], i) => (
        <div key={n} style={{ position: 'absolute', left: 40 + i * 340, top: 0, width: 320, height: 620, borderRadius: 32, background: 'linear-gradient(170deg, rgba(24,32,90,.97), rgba(11,16,48,.97))', border: `3px solid ${col2}`, boxShadow: i === col ? `0 0 50px ${col2}88` : 'none', padding: 18 }}>
          <div style={{ background: col2, borderRadius: 18, padding: '8px 0', textAlign: 'center' }}><T size={30} c={i === 1 ? '#3a2500' : i === 2 ? '#04210f' : '#fff'}>{n}</T></div>
          {i === 0 && fantasma.map(([nn, cc], k) => <div key={k} style={{ marginTop: 18 + (k ? 110 : 128), height: 92, borderRadius: 22, background: 'rgba(255,255,255,.09)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', opacity: 0.8 }}><Avatar n={nn} col={cc} size={60} /><div style={{ width: 110, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.4)' }} /></div>)}
          {i === 1 && <div style={{ marginTop: 128, height: 92, borderRadius: 22, background: 'rgba(255,255,255,.09)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', opacity: 0.8 }}><Avatar n="C" col="#14b8a6" size={60} /><div style={{ width: 110, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.4)' }} /></div>}
          {i === 2 && <div style={{ marginTop: 128, height: 92, borderRadius: 22, background: 'rgba(255,255,255,.09)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', opacity: 0.8 }}><Avatar n="V" col="#ef6c3e" size={60} /><div style={{ width: 110, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.4)' }} /></div>}
        </div>
      ))}
      <div style={{ position: 'absolute', left: x, top: 90 - alz, width: 284, height: 112, borderRadius: 26, background: '#fff', display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxShadow: `0 20px 40px rgba(0,0,0,.45), 0 0 0 5px ${cerr ? C.ver : C.ind}`, transform: `scale(${1 + 0.05 * Math.sin(t * 6)})` }}>
        <Avatar n="L" col="#e0457b" size={74} />
        <div><T size={30} c={C.navy}>Laura</T><T size={22} c="#555" w={500}>{cerr ? '$ 480.000' : 'cotización'}</T></div>
      </div>
      {cerr && <Abs x={770} y={40} o={clamp((t - h.cer - 0.45) / 0.2)} s={0.4 + 0.6 * outB(clamp((t - h.cer - 0.45) / 0.35))}><T size={90} c={C.ver}>✓</T></Abs>}
      {t >= h.cer + 0.45 && Array.from({ length: 16 }, (_, i) => {
        const d = clamp((t - h.cer - 0.45) / 1.0), a2 = rnd(i, 5) * Math.PI * 2, r = 80 + rnd(i, 6) * 260
        return d < 1 ? <div key={i} style={{ position: 'absolute', left: 860 + Math.cos(a2) * r * out3(d), top: 150 + Math.sin(a2) * r * out3(d) + 90 * d * d, width: 18, height: 26, borderRadius: 4, background: [C.ver, C.amb, C.cia, '#fff'][i % 4], opacity: 1 - d, transform: `rotate(${d * 600}deg)` }} /> : null
      })}
    </Abs>
  )
}

const Resultado = ({ t, h }) => {
  const q = pr(t, h.ven - 0.2, 0.45, outB), n = Math.round(12480000 * out3(clamp((t - h.ven) / 1.4)))
  const fmt = (v) => '$ ' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  const pts = [8, 22, 16, 34, 30, 52, 70, 64, 92], dib = clamp((t - h.ven) / 1.4)
  const lista = [['Laura G.', 'hoy 10:00'], ['Mateo R.', 'hoy 11:30'], ['Sofía L.', 'hoy 3:00 p. m.']]
  return (
    <>
      <Abs x={40} y={1010} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 500, height: 520, padding: 28 }}>
          <T size={28} c={C.gri} w={500}>VENDIDO ESTE MES</T>
          <T size={58} c={C.ver} style={{ marginTop: 8 }}>{fmt(n)}</T>
          <svg width="440" height="250" viewBox="0 0 440 250" style={{ marginTop: 18 }}>
            <polyline fill="none" stroke={C.cia} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" points={pts.map((p, i) => `${(i / 8) * 430 + 5},${240 - p * 2.3}`).slice(0, Math.max(2, Math.ceil(dib * 9))).join(' ')} />
            {dib > 0.95 && <circle cx="435" cy={240 - 92 * 2.3} r="12" fill={C.ver} />}
          </svg>
        </Card>
      </Abs>
      <Abs x={560} y={1010} o={clamp(pr(t, h.qui - 0.1, 0.45, outB) * 3)} s={0.9 + 0.1 * pr(t, h.qui - 0.1, 0.45, outB)}>
        <Card style={{ width: 480, height: 520, padding: 28 }}>
          <T size={28} c={C.gri} w={500}>ESCRÍBELES HOY</T>
          {lista.map(([nn, hh], i) => {
            const a = pr(t, h.qui + 0.1 + i * 0.25, 0.35, outB)
            return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 22, opacity: clamp(a * 3), transform: `translateX(${(1 - a) * 90}px)` }}><Avatar n={nn[0]} size={72} col={['#e0457b', '#f5a623', '#7b61ff'][i]} /><div style={{ flex: 1 }}><T size={34}>{nn}</T><T size={24} c={C.gri} w={500}>{hh}</T></div><div style={{ width: 62, height: 62, borderRadius: '50%', background: C.ver, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={34}>💬</Emo></div></div>
          })}
          {t >= h.hoy && <Abs x={96} y={430} o={clamp((t - h.hoy) / 0.2)} s={0.8 + 0.2 * outB(clamp((t - h.hoy) / 0.3))}><Pill bg={C.amb} c="#3a2500" size={30}>HOY · 3 CLIENTES</Pill></Abs>}
        </Card>
      </Abs>
      <Abs x={0} y={1560} o={clamp(q * 2)} style={{ width: 1080, textAlign: 'center' }}><T size={24} c="rgba(255,255,255,.9)" w={500} style={{ display: 'inline-block', background: 'rgba(11,16,48,.8)', padding: '4px 22px', borderRadius: 20 }}>datos de ejemplo</T></Abs>
    </>
  )
}

const Cta = ({ t, h }) => {
  const q = pr(t, h.com - 0.2, 0.5, outB), env = t >= h.crm + 0.35
  const txt = tipea('CRM', t, h.com + 0.2, 7)
  const rojo = clamp((t - h.crm - 0.5) / 0.3)
  return (
    <>
      <Abs x={40} y={1010} o={clamp(q * 3)} s={0.9 + 0.1 * q}>
        <Card style={{ width: 1000, height: 300, padding: '30px 36px' }}>
          <T size={30} c={C.gri} w={500}>Comentarios</T>
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 20, background: 'rgba(255,255,255,.1)', borderRadius: 60, padding: '16px 28px', border: `3px solid ${C.cia}` }}>
            <Avatar n="T" size={72} />
            <T size={56} style={{ flex: 1 }}>{env ? 'CRM' : txt}{!env && <span style={{ opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: C.cia }}>|</span>}</T>
            <div style={{ width: 84, height: 84, borderRadius: '50%', background: env ? C.ver : GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${env && t < h.crm + 0.6 ? 1.2 : 1})` }}><T size={44}>{env ? '✓' : '➤'}</T></div>
          </div>
          {env && <T size={30} c={C.ver} style={{ marginTop: 14 }}>✓ comentario enviado</T>}
        </Card>
      </Abs>
      {env && Array.from({ length: 6 }, (_, i) => {
        const d = clamp((t - h.crm - 0.45 - i * 0.07) / 1.1)
        return d > 0 && d < 1 ? <Abs key={i} x={860 + Math.sin(d * 8 + i) * 50 + i * 12} y={1230 - 200 * out3(d)} o={1 - d} s={0.8 + 0.5 * rnd(i, 3)}><Emo size={80}>❤️</Emo></Abs> : null
      })}
      <Pop t={t} t0={h.cue} dy={70} style={{ position: 'absolute', left: 40, top: 1360 }}>
        <Card style={{ width: 1000, height: 220, padding: '0 36px', display: 'flex', alignItems: 'center', gap: 26, border: `4px solid ${C.cia}` }}>
          <div style={{ width: 120, height: 120, borderRadius: 30, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emo size={74}>📩</Emo></div>
          <div><T size={40}>Te lo cuento por mensaje</T><T size={28} c={C.gri} w={500} style={{ marginTop: 8 }}>cómo armar el CRM de tu negocio</T></div>
        </Card>
      </Pop>
    </>
  )
}

const ESC = { problema: Problema, crm: Crm, ficha: Ficha, alerta: Alerta, etapas: Etapas, resultado: Resultado, cta: Cta }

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
    <div style={{ position: 'absolute', left: 30, right: 30, top: 1672, display: 'flex', justifyContent: 'center', zIndex: 60, transform: `translateY(${(1 - q) * 22}px) scale(${0.94 + 0.06 * q})` }}>
      <T size={60} style={{ whiteSpace: 'nowrap', background: 'rgba(11,16,48,.78)', padding: '8px 22px', borderRadius: 26 }}>
        {z.p.map((p, i) => <span key={i} style={{ display: 'inline-block', marginRight: 14, padding: '0 12px', borderRadius: 10, background: p.k ? GRAD : 'transparent', color: C.bla, opacity: t >= p.t0 - 0.03 ? 1 : 0.4 }}>{p.w}</span>)}
      </T>
    </div>
  )
}

// zoom de énfasis sobre tu cara: cada frase empuja o suelta el plano
const ZOOMF = [1.04, 1.0, 1.06, 1.02, 1.05, 1.0, 1.06]

export const Cara = ({ frases, grupos }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const E = hitos(frases, grupos)
  const gi = E.reduce((a, e, i) => (t >= e.s0 - 0.001 ? i : a), 0)
  const e = E[gi]
  // zoom del video: transición suave entre el valor de la frase anterior y el de esta
  const prev = gi > 0 ? ZOOMF[gi - 1] : 1.0, z = prev + (ZOOMF[gi] - prev) * io3(clamp((t - e.s0) / 0.3)) + 0.004 * Math.sin(t * 1.5)
  const cambio = E.findIndex((x, i) => i > 0 && t >= x.s0 && t < x.s0 + 0.14)
  const flash = cambio >= 0 ? 1 - (t - E[cambio].s0) / 0.14 : 0
  const total = E.at(-1).s1
  return (
    <AbsoluteFill style={{ background: '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 30%' }}>
        <OffthreadVideo src={staticFile('crm-cara.mp4')} muted style={{ width: 1080, height: 1920 }} />
      </div>
      {/* barra de progreso y etiqueta de sección */}
      <div style={{ position: 'absolute', left: 40, right: 40, top: 46, display: 'flex', gap: 8, zIndex: 50 }}>
        {E.map((x, i) => <div key={i} style={{ flex: 1, height: 10, borderRadius: 5, background: 'rgba(11,16,48,.25)', overflow: 'hidden' }}><div style={{ width: `${clamp((t - x.s0) / (x.s1 - x.s0)) * 100}%`, height: '100%', background: GRAD }} /></div>)}
      </div>
      {E.map((x, i) => {
        const a = pr(t, x.s0 + 0.05, 0.35, outB), sal = pr(t, x.s1 - 0.25, 0.25, io3)
        return t >= x.s0 && t < x.s1 + 0.1 ? <Abs key={i} x={40 - sal * 300} y={96} o={clamp(a * 3) * (1 - sal)} s={0.8 + 0.2 * a} origen="left center"><div style={{ background: GRAD, borderRadius: 40, padding: '10px 30px', boxShadow: '0 10px 30px rgba(11,16,48,.4)' }}><T size={32} style={{ letterSpacing: 3 }}>{ETIQ[x.tipo]}</T></div></Abs> : null
      })}
      {E.map((x, i) => {
        const Sc = ESC[x.tipo]
        if (!Sc || t < x.s0 - 0.02 || t > x.s1 + 0.35) return null
        const sal = pr(t, x.s1 - 0.05, 0.3, io3)
        return <div key={i} style={{ position: 'absolute', inset: 0, opacity: 1 - sal, transform: `translateY(${sal * 140}px)`, zIndex: 20 }}><div style={{ position: 'absolute', inset: 0, transform: 'scale(0.7)', transformOrigin: '540px 1640px' }}><Sc t={t} h={x.h} /></div></div>
      })}
      {flash > 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.28, zIndex: 70 }} />}
      <Subs t={t} fr={frases} />
    </AbsoluteFill>
  )
}
