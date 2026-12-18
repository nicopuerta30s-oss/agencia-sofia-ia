// Diseño «clipref» (NIOVA · clip crudo de reunión, estilo de la referencia): fondo negro, título rojo de dos líneas («Cómo usar… para…»), la grabación tal cual a todo el ancho,
// subtítulos pequeños bajo el video con las palabras clave en amarillo y la otra persona con un BLUR grande sobre la cara (tramos y posiciones calculados con detección de caras).
import React from 'react'
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion'

const FPS = 30
const IT = "'Inter Tight', 'Helvetica Neue', sans-serif"
const VY = 730, VW = 1080, VH = 608
const clamp = (x) => Math.max(0, Math.min(1, x))
const lerp = (a, b, p) => a + (b - a) * p

function useFuentes() {
  const [h] = React.useState(() => delayRender('fuentes-clipref'))
  React.useEffect(() => {
    new FontFace('Inter Tight', `url(${staticFile('InterTight.ttf')})`, { weight: '100 900' }).load().then((f) => document.fonts.add(f)).catch(() => {}).finally(() => continueRender(h))
  }, [h])
}

const Video = ({ ini, estilo }) => (
  <OffthreadVideo src={staticFile('reunion/original.mp4')} startFrom={Math.round(ini * FPS)} muted style={{ position: 'absolute', left: 0, top: 0, width: VW, height: VH, ...estilo }} />
)

// parche de blur sobre la cara: copia del mismo video, muy desenfocada, recortada en una elipse grande que sigue la cara
const Blur = ({ t, ini, spans }) => {
  const sp = spans.find((s) => t >= s.t0 - 0.01 && t <= s.t1 + 0.01)
  if (!sp) return null
  const { cx: nx, cy: ny, w: nw, h: nh } = sp.caja
  const cx = nx * VW, cy = ny * VH
  const pw = nw * VW * 1.25, ph = nh * VH * 1.25
  return (
    <div style={{ position: 'absolute', left: cx - pw / 2, top: cy - ph / 2, width: pw, height: ph, overflow: 'hidden', borderRadius: '50%', WebkitMaskImage: 'radial-gradient(ellipse at center, #000 72%, transparent 100%)', maskImage: 'radial-gradient(ellipse at center, #000 72%, transparent 100%)', zIndex: 5 }}>
      <div style={{ position: 'absolute', left: -(cx - pw / 2), top: -(cy - ph / 2), width: VW, height: VH }}>
        <Video ini={ini} estilo={{ filter: 'blur(48px)' }} />
      </div>
    </div>
  )
}

const Subs = ({ t, pal }) => {
  const trozos = []
  let cur = []
  pal.forEach((p, j) => {
    cur.push(p)
    const largo = cur.reduce((a, q) => a + q.w.length + 1, 0)
    if (cur.length >= 6 || largo >= 30 || (/[,:.?!»]$/.test(p.w) && cur.length >= 3) || j === pal.length - 1) { trozos.push(cur); cur = [] }
  })
  const idx = trozos.findIndex((z, i) => { const sig = trozos[i + 1]; return t >= z[0].t0 - 0.05 && t < (sig ? sig[0].t0 - 0.05 : z.at(-1).t1 + 0.3) })
  if (idx < 0) return null
  const z = trozos[idx]
  const texto = z.map((p) => p.w).join(' ')
  const fs = Math.min(54, Math.floor(1000 / (texto.length * 0.5)))
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: VY + VH + 36, textAlign: 'center', fontFamily: IT, fontWeight: 800, fontSize: fs, lineHeight: 1.12, letterSpacing: -1, color: '#fff' }}>
      {z.map((p, i) => <span key={i} style={{ color: p.k ? '#ffe34d' : '#fff' }}>{p.w}{i < z.length - 1 ? ' ' : ''}</span>)}
    </div>
  )
}

export const ClipRef = ({ titulo, ini, palabras, blur }) => {
  useFuentes()
  const t = useCurrentFrame() / FPS
  const mx = Math.max(...titulo.map((l) => l.length))
  const ft = Math.max(38, Math.min(66, Math.floor(1010 / (mx * 0.57))))
  return (
    <AbsoluteFill style={{ background: '#0a0a0e' }}>
      <div style={{ position: 'absolute', left: 30, right: 30, top: 505, textAlign: 'center', fontFamily: IT, fontWeight: 900, fontSize: ft, lineHeight: 1.1, letterSpacing: -1, color: '#ff2d2d' }}>
        {titulo.map((l, i) => <div key={i} style={{ whiteSpace: 'nowrap' }}>{l}</div>)}
      </div>
      <div style={{ position: 'absolute', left: 0, top: VY, width: VW, height: VH, overflow: 'hidden', background: '#000' }}>
        <Video ini={ini} />
        <Blur t={t} ini={ini} spans={blur} />
      </div>
      <Subs t={t} pal={palabras} />
    </AbsoluteFill>
  )
}
