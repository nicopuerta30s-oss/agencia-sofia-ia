import React from 'react'
import { AbsoluteFill, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'

const FUENTE = '"Helvetica Neue", Helvetica, Arial, sans-serif'

// Mancha oscura muy suave detrás del texto; solo aparece cuando el fondo del video es claro.
const Scrim = ({ item, alto, ancho, y, alturaRel }) => {
  const a = 0.5 * (item.scrim ?? 0)
  if (a <= 0.01) return null
  return (
    <div
      style={{
        position: 'absolute',
        left: ancho * 0.02,
        width: ancho * 0.96,
        top: alto * y - (alto * alturaRel) / 2,
        height: alto * alturaRel,
        background: `radial-gradient(ellipse at center, rgba(0,0,0,${a}) 0%, rgba(0,0,0,${a * 0.6}) 38%, rgba(0,0,0,0) 72%)`,
      }}
    />
  )
}

const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`
const clampW = (w, info) => Math.min(info.pesoMax ?? 700, Math.max(info.pesoMin ?? 300, w))
const PESO = { regular: 400, medium: 500, bold: 700 }
const lim = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }

// Tipografía que usan los gráficos (se fija en Overlay antes de pintar).
let FAM = { graf: FUENTE, mayus: false, tracking: -0.02 }

// Carga de fuentes propias: el render espera a que estén listas.
function useFuentes(estilo) {
  const [h] = React.useState(() => delayRender('fuentes'))
  React.useEffect(() => {
    const lista = [estilo.fuenteInfo, estilo.tituloInfo].filter(Boolean).flatMap((i) => i.archivos.map((a) => ({ fam: i.familia.replace(/"/g, ''), ...a })))
    const vistos = new Set()
    Promise.all(
      lista.filter((x) => !vistos.has(x.f) && vistos.add(x.f)).map((x) => new FontFace(x.fam, `url(${staticFile(`fuentes/${x.f}`)})`, { weight: x.peso }).load().then((ff) => document.fonts.add(ff))),
    ).catch((e) => console.error('fuente:', e)).finally(() => continueRender(h))
  }, [])
}

// ── Subtítulos: diez animaciones. Cada video (o estilo) elige una; todas siguen la voz palabra por palabra. ──
const Subtitulo = ({ item, estilo, base, t0, dur }) => {
  const frame = useCurrentFrame()
  const { fps, height, width } = useVideoConfig()
  const info = estilo.fuenteInfo ?? { archivos: [], familia: FUENTE, escala: 1, tracking: -0.01 }
  const px = base * estilo.tamano * info.escala
  const anim = estilo.animacion ?? 'suave'
  const acento = estilo.acento ?? estilo.color
  const salida = interpolate(frame, [dur - 5, dur], [1, 0], lim)
  const bloque = spring({ frame, fps, config: { damping: 200, stiffness: 170, mass: 0.7 } })
  const t = frame / fps + t0
  const mayus = item.minusculas === false && info.mayus
  const texto = (w) => (info.mayus && estilo.mayusculas !== false ? w.toUpperCase() : item.minusculas ? w.toLowerCase() : w)
  const idxActivo = (() => { let k = 0; item.palabras.forEach((p, i) => { if (p.t0 <= t + 0.02) k = i }); return k })()

  const palabra = (p, i) => {
    const inicio = Math.max(0, Math.round((p.t0 - t0) * fps) - 1)
    const a = spring({ frame: frame - inicio, fps, config: { damping: 18, stiffness: 220, mass: 0.6 } })
    const fin = item.palabras[i + 1]?.t0 ?? p.t1 + 0.25
    const activa = t >= p.t0 - 0.02 && t < fin
    const peso = clampW(item.enfasis && i === item.enfasisIdx ? 700 : PESO[estilo.peso] ?? 400, info)
    const st = { display: 'inline-block', fontWeight: peso, position: 'relative', whiteSpace: 'pre' }
    let hijos = texto(p.w)
    switch (anim) {
      case 'karaoke': {
        const dicha = spring({ frame: frame - inicio, fps, config: { damping: 30, stiffness: 260 } })
        Object.assign(st, { opacity: 0.42 + 0.58 * dicha, transform: `scale(${1 + (activa ? 0.08 * a : 0)})`, color: activa ? rgb(acento) : undefined })
        break
      }
      case 'palabra':
        if (i !== idxActivo) return null
        Object.assign(st, { opacity: interpolate(a, [0, 1], [0, 1]), transform: `scale(${interpolate(a, [0, 1], [0.8, 1])}) translateY(${interpolate(a, [0, 1], [px * 0.12, 0])}px)`, filter: `blur(${(1 - a) * px * 0.05}px)` })
        break
      case 'resaltado': {
        const alfa = activa ? Math.min(1, a * 1.4) : Math.max(0, 1 - (t - fin) / 0.1) * (t >= fin ? 1 : 0)
        Object.assign(st, { opacity: bloque, padding: `${px * 0.02}px ${px * 0.16}px`, margin: `0 ${-px * 0.1}px`, borderRadius: px * 0.18, background: `rgba(${acento[0]},${acento[1]},${acento[2]},${alfa * 0.95})`, color: alfa > 0.5 ? '#101010' : undefined, textShadow: alfa > 0.5 ? 'none' : undefined })
        break
      }
      case 'subrayado': {
        const l = activa ? a : t >= fin ? 0 : 0
        Object.assign(st, { opacity: bloque })
        hijos = (
          <>
            {texto(p.w)}
            <span style={{ position: 'absolute', left: 0, bottom: -px * 0.04, height: Math.max(2, px * 0.055), width: `${l * 100}%`, background: rgb(acento), borderRadius: 2 }} />
          </>
        )
        break
      }
      case 'maquina': {
        const n = texto(p.w).length
        const prog = interpolate(t, [p.t0, p.t0 + Math.min(0.32, Math.max(0.12, p.t1 - p.t0))], [0, n], lim)
        const vis = Math.floor(prog)
        hijos = (
          <>
            <span>{texto(p.w).slice(0, vis)}</span>
            <span style={{ opacity: 0 }}>{texto(p.w).slice(vis)}</span>
          </>
        )
        Object.assign(st, { opacity: t >= p.t0 - 0.02 ? 1 : 0 })
        break
      }
      case 'deslizar': {
        const s2 = spring({ frame: frame - inicio, fps, config: { damping: 200, stiffness: 200, mass: 0.6 } })
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: px * 0.1, marginBottom: -px * 0.1 }}>
            <span style={{ ...st, transform: `translateX(${(1 - s2) * -105}%)`, opacity: s2 > 0.02 ? 1 : 0 }}>{hijos}</span>
          </span>
        )
      }
      case 'escala': {
        const s2 = spring({ frame: frame - inicio, fps, config: { damping: 15, stiffness: 240, mass: 0.7 } })
        Object.assign(st, { opacity: Math.min(1, s2 * 2), transform: `scale(${interpolate(s2, [0, 1], [0.5, 1])})`, transformOrigin: '50% 80%' })
        break
      }
      case 'mascara':
      case 'bloque':
        Object.assign(st, { opacity: 1 })
        break
      default: // suave
        Object.assign(st, { opacity: interpolate(a, [0, 1], [0, 1]), filter: `blur(${Math.max(0, 1 - a) * px * 0.07}px)`, transform: `translateY(${interpolate(a, [0, 1], [px * 0.3, 0])}px) scale(${interpolate(a, [0, 1], [0.94, 1])})` })
    }
    return <span key={i} style={st}>{hijos}</span>
  }

  // el bloque entero: entrada común según la animación
  const envoltura = (() => {
    if (anim === 'bloque') return { opacity: bloque, transform: `translateY(${(1 - bloque) * px * 0.35}px)` }
    if (anim === 'karaoke' || anim === 'resaltado' || anim === 'subrayado') return { opacity: bloque, transform: `translateY(${(1 - bloque) * px * 0.2}px)` }
    return {}
  })()
  const contenido = (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        columnGap: px * 0.28,
        fontFamily: info.familia,
        fontSize: px,
        lineHeight: 1.18,
        letterSpacing: `${info.tracking ?? -0.01}em`,
        color: rgb(estilo.color),
        textShadow: `0 ${px * 0.04}px ${px * 0.22}px rgba(0,0,0,${estilo.sombra / 255}), 0 0 ${px * 0.5}px rgba(0,0,0,${(estilo.sombra / 255) * 0.5})`,
        ...envoltura,
      }}
    >
      {item.palabras.map(palabra)}
    </div>
  )
  return (
    <AbsoluteFill style={{ opacity: salida }}>
      <Scrim item={item} alto={height} ancho={width} y={estilo.posicion_y} px={px} alturaRel={0.2} />
      <div style={{ position: 'absolute', left: width * 0.08, width: width * 0.84, top: height * estilo.posicion_y, transform: 'translateY(-50%)' }}>
        {anim === 'mascara' ? <div style={{ overflow: 'hidden', paddingBottom: px * 0.15 }}><div style={{ transform: `translateY(${(1 - bloque) * 110}%)` }}>{contenido}</div></div> : contenido}
      </div>
    </AbsoluteFill>
  )
}

// ── Títulos: cinco animaciones de entrada y salida ──
const Titulo = ({ item, estilo, base, dur }) => {
  const frame = useCurrentFrame()
  const { fps, height, width } = useVideoConfig()
  const info = estilo.tituloInfo ?? estilo.fuenteInfo ?? { archivos: [], familia: FUENTE, escala: 1, tracking: -0.025 }
  const px = base * estilo.tamano_titulo * info.escala
  const anim = item.anim ?? estilo.animacion_titulo ?? 'mascara'
  const texto = info.mayus || estilo.titulo_mayusculas ? item.texto.toUpperCase() : item.texto
  const lineas = texto.split(/\s+/).length > 2 ? [texto] : texto.split(/\s+/)
  const entra = spring({ frame, fps, config: { damping: 200, stiffness: 150, mass: 0.7 } })
  const sale = spring({ frame: frame - (dur - 9), fps, config: { damping: 200, stiffness: 180 } })
  const v = Math.max(0, entra - sale)
  const caja = {
    position: 'absolute', left: width * 0.06, width: width * 0.88, top: height * (item.y ?? estilo.posicion_titulo), transform: 'translateY(-50%)', textAlign: 'center',
    fontFamily: info.familia, fontWeight: clampW(700, info), fontSize: px, lineHeight: 1.05, letterSpacing: `${info.tracking ?? -0.025}em`, color: rgb(estilo.color),
    textShadow: `0 ${px * 0.03}px ${px * 0.2}px rgba(0,0,0,${(estilo.sombra / 255) * 0.7})`,
  }
  let cuerpo
  if (anim === 'escala') {
    const s2 = spring({ frame, fps, config: { damping: 22, stiffness: 120, mass: 0.9 } })
    cuerpo = <div style={{ opacity: v, transform: `scale(${interpolate(s2, [0, 1], [1.28, 1]) + sale * 0.06})`, filter: `blur(${((1 - s2) * 0.07 + sale * 0.03) * px}px)` }}>{lineas.join(' ')}</div>
  } else if (anim === 'letras') {
    const chars = [...texto]
    cuerpo = (
      <div>
        {chars.map((c, i) => {
          const a = spring({ frame: frame - i * 1.4, fps, config: { damping: 22, stiffness: 190, mass: 0.6 } })
          const sl = spring({ frame: frame - (dur - 9) - i * 0.8, fps, config: { damping: 200, stiffness: 190 } })
          return <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', opacity: Math.max(0, a - sl), transform: `translateY(${(1 - a) * px * 0.45 - sl * px * 0.25}px)`, filter: `blur(${((1 - a) + sl) * px * 0.05}px)` }}>{c}</span>
        })}
      </div>
    )
  } else if (anim === 'barrido') {
    const w = spring({ frame, fps, config: { damping: 200, stiffness: 90 } })
    const ws = spring({ frame: frame - (dur - 11), fps, config: { damping: 200, stiffness: 110 } })
    const l = (1 - w) * 100
    const r = ws * 100
    cuerpo = (
      <div style={{ display: 'inline-block', position: 'relative' }}>
        <div style={{ clipPath: `inset(0 ${l}% 0 ${r}%)` }}>{lineas.join(' ')}</div>
        <div style={{ position: 'absolute', left: `${r}%`, width: `${Math.max(0, w * 100 - r)}%`, bottom: -px * 0.08, height: Math.max(3, px * 0.04), background: '#fff', borderRadius: 2 }} />
      </div>
    )
  } else if (anim === 'desliza') {
    cuerpo = lineas.map((l, i) => {
      const a = spring({ frame: frame - i * 4, fps, config: { damping: 200, stiffness: 150, mass: 0.7 } })
      const sl = spring({ frame: frame - (dur - 9) - i * 2, fps, config: { damping: 200, stiffness: 180 } })
      return <div key={i} style={{ opacity: Math.max(0, a - sl), transform: `translateX(${(1 - a) * -px * 0.9 + sl * px * 0.9}px)`, filter: `blur(${((1 - a) + sl) * px * 0.05}px)` }}>{l}</div>
    })
  } else {
    cuerpo = lineas.map((l, i) => {
      const a = spring({ frame: frame - i * 3, fps, config: { damping: 200, stiffness: 160, mass: 0.7 } })
      const sl = spring({ frame: frame - (dur - 9) - i * 2, fps, config: { damping: 200, stiffness: 180 } })
      const y = interpolate(a, [0, 1], [105, 0]) + interpolate(sl, [0, 1], [0, -105])
      return (
        <div key={i} style={{ overflow: 'hidden', paddingBottom: px * 0.12, marginBottom: -px * 0.12 }}>
          <div style={{ transform: `translateY(${y}%)`, filter: `blur(${(Math.min(1, Math.abs(1 - a)) + Math.min(1, Math.abs(sl))) * px * 0.06}px)` }}>{l}</div>
        </div>
      )
    })
  }
  return (
    <AbsoluteFill>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? estilo.posicion_titulo} px={px} alturaRel={0.24} entra />
      <div style={caja}>{cuerpo}</div>
    </AbsoluteFill>
  )
}

// ── Gráficos editoriales (se eligen según lo que dice y muestra cada video) ──

const sombra = (estilo, px, f = 1) => `0 ${px * 0.03}px ${px * 0.2}px rgba(0,0,0,${(estilo.sombra / 255) * 0.7 * f})`
const suave = { damping: 200, stiffness: 150, mass: 0.8 }

// Entrada y salida comunes: sube con desenfoque y se va hacia arriba.
function useAparicion(dur, retraso = 0) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const entra = spring({ frame: frame - retraso, fps, config: suave })
  const sale = spring({ frame: frame - (dur - 9), fps, config: { damping: 200, stiffness: 180 } })
  return { entra, sale, frame, fps, v: Math.max(0, entra - sale) }
}

// Caja posicionada: y como fracción del alto, lado izquierda/centro/derecha.
const Zona = ({ item, ancho, alto, children, ancla = 'center' }) => {
  const lado = item.lado ?? 'centro'
  const margen = ancho * 0.08
  return (
    <div
      style={{
        position: 'absolute',
        top: alto * (item.y ?? 0.3),
        transform: 'translateY(-50%)',
        left: lado === 'der' ? undefined : margen,
        right: lado === 'izq' ? undefined : margen,
        width: lado === 'centro' ? ancho - margen * 2 : ancho * 0.5,
        marginLeft: lado === 'der' ? 'auto' : undefined,
        display: 'flex',
        flexDirection: 'column',
        alignItems: lado === 'izq' ? 'flex-start' : lado === 'der' ? 'flex-end' : 'center',
        textAlign: lado === 'izq' ? 'left' : lado === 'der' ? 'right' : 'center',
        fontFamily: FAM.graf,
        textTransform: FAM.mayus ? 'uppercase' : 'none',
        color: '#fff',
      }}
    >
      {children}
    </div>
  )
}

// Cifra: el número cuenta hasta su valor, con una línea fina que se dibuja debajo y la etiqueta.
const Cifra = ({ item, estilo, base, dur }) => {
  const { entra, sale, frame, fps, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const px = base * 0.17
  const m = item.texto.match(/\d{1,3}(?:[.\s]\d{3})+|\d+/)
  let texto = item.texto
  if (m && !/[.,]\d{1,2}(?!\d)/.test(item.texto.replace(m[0], ''))) {
    const objetivo = Number(m[0].replace(/[.\s]/g, ''))
    const avance = interpolate(frame, [2, Math.min(dur - 12, fps * 1.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3) })
    const actual = Math.round(objetivo * avance)
    const f = m[0].includes('.') || objetivo >= 10000 ? actual.toLocaleString('de-DE') : String(actual)
    texto = item.texto.replace(m[0], f)
  }
  const linea = spring({ frame: frame - 6, fps, config: { damping: 200, stiffness: 120 } })
  const lineaSale = spring({ frame: frame - (dur - 12), fps, config: { damping: 200, stiffness: 130 } })
  const etiq = spring({ frame: frame - 10, fps, config: suave })
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? 0.3} px={px} alturaRel={0.3} />
      <Zona item={item} ancho={width} alto={height}>
        <div style={{ fontWeight: 700, fontSize: px, lineHeight: 1, letterSpacing: '-0.035em', fontVariantNumeric: 'tabular-nums', textShadow: sombra(estilo, px), opacity: v, transform: `translateY(${(1 - entra) * px * 0.35 - (sale > 0 ? sale * px * 0.3 : 0)}px) scale(${0.96 + 0.04 * entra})`, filter: `blur(${((1 - entra) + sale) * px * 0.05}px)` }}>{texto}</div>
        <div style={{ height: Math.max(2, px * 0.025), width: px * 2.2, maxWidth: '100%', margin: `${px * 0.1}px 0`, position: 'relative' }}><div style={{ position: 'absolute', top: 0, bottom: 0, left: `${lineaSale * 100}%`, width: `${Math.max(0, linea - lineaSale) * 100}%`, background: '#fff', opacity: 0.9 }} /></div>
        {item.etiqueta ? <div style={{ fontWeight: 400, fontSize: px * 0.3, letterSpacing: '0.01em', opacity: etiq * v * 0.92, transform: `translateY(${(1 - etiq) * px * 0.15}px)`, textShadow: sombra(estilo, px * 0.3) }}>{item.etiqueta}</div> : null}
      </Zona>
    </AbsoluteFill>
  )
}

// Palabra clave: la idea central en grande, con un subrayado que se dibuja de izquierda a derecha.
const Clave = ({ item, estilo, base, dur }) => {
  const { entra, sale, frame, fps, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const px = base * 0.105
  const raya = spring({ frame: frame - 7, fps, config: { damping: 200, stiffness: 110 } })
  const rayaSale = spring({ frame: frame - (dur - 12), fps, config: { damping: 200, stiffness: 130 } }) // el borde trasero alcanza al delantero: la línea se borra barriendo
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? 0.3} px={px} alturaRel={0.2} />
      <Zona item={item} ancho={width} alto={height}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <div style={{ fontWeight: 700, fontSize: px, lineHeight: 1.05, letterSpacing: '-0.03em', textShadow: sombra(estilo, px), opacity: v, transform: `translateY(${(1 - entra) * px * 0.4 - sale * px * 0.3}px)`, filter: `blur(${((1 - entra) + sale) * px * 0.06}px)` }}>{item.texto}</div>
          <div style={{ position: 'absolute', left: `${rayaSale * 100}%`, bottom: -px * 0.14, height: Math.max(3, px * 0.05), width: `${Math.max(0, raya - rayaSale) * 100}%`, background: '#fff', opacity: 0.92, borderRadius: 2 }} />
        </div>
      </Zona>
    </AbsoluteFill>
  )
}

// Lista: los elementos aparecen uno a uno con su número, a medida que se enumeran.
const Lista = ({ item, estilo, base, dur }) => {
  const { fps, frame, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const px = base * 0.07
  const paso = Math.max(8, Math.min(Math.round(fps * 0.55), Math.floor((dur - 20) / Math.max(1, item.items.length))))
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? 0.3} px={px} alturaRel={0.34} />
      <Zona item={item} ancho={width} alto={height}>
        {item.texto ? <div style={{ fontWeight: 400, fontSize: px * 0.62, opacity: 0.8 * v, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: px * 0.5, textShadow: sombra(estilo, px) }}>{item.texto}</div> : null}
        {item.items.map((t, i) => {
          const a = spring({ frame: frame - 4 - i * paso, fps, config: suave })
          const sale = spring({ frame: frame - (dur - 9) - i * 2, fps, config: { damping: 200, stiffness: 180 } })
          const o = Math.max(0, a - sale)
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: px * 0.45, marginBottom: px * 0.3, opacity: o, transform: `translateX(${(1 - a) * px * 0.7 * (item.lado === 'der' ? 1 : -1)}px)`, filter: `blur(${(1 - a) * px * 0.06}px)`, textShadow: sombra(estilo, px) }}>
              <span style={{ fontSize: px * 0.55, fontWeight: 400, opacity: 0.7, fontVariantNumeric: 'tabular-nums' }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: px, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{t}</span>
            </div>
          )
        })}
      </Zona>
    </AbsoluteFill>
  )
}

// Tercio inferior editorial: línea vertical fina + nombre y contexto.
const Tercio = ({ item, estilo, base, dur }) => {
  const { entra, sale, frame, fps, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const px = base * 0.062
  const barra = spring({ frame, fps, config: { damping: 200, stiffness: 120 } })
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? 0.3} px={px} alturaRel={0.2} />
      <div style={{ position: 'absolute', left: width * 0.08, top: height * (item.y ?? 0.3), transform: 'translateY(-50%)', display: 'flex', gap: px * 0.5, alignItems: 'stretch', fontFamily: FAM.graf, textTransform: FAM.mayus ? 'uppercase' : 'none', color: '#fff', opacity: v }}>
        <div style={{ width: Math.max(3, px * 0.07), background: '#fff', transform: `scaleY(${barra})`, transformOrigin: 'top', borderRadius: 2 }} />
        <div style={{ transform: `translateX(${(1 - entra) * -px * 0.5 - sale * px * 0.3}px)`, filter: `blur(${((1 - entra) + sale) * px * 0.05}px)`, textShadow: sombra(estilo, px) }}>
          <div style={{ fontWeight: 700, fontSize: px, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{item.texto}</div>
          {item.etiqueta ? <div style={{ fontWeight: 400, fontSize: px * 0.66, opacity: 0.85, marginTop: px * 0.15 }}>{item.etiqueta}</div> : null}
        </div>
      </div>
    </AbsoluteFill>
  )
}

// Frase cinética: palabra a palabra en grande, con una palabra subrayada.
const Frase = ({ item, estilo, base, dur }) => {
  const { fps, frame, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const px = base * 0.11
  const palabras = item.texto.split(/\s+/)
  const clave = (item.etiqueta || '').toLowerCase()
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? 0.3} px={px} alturaRel={0.34} />
      <Zona item={item} ancho={width} alto={height}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: item.lado === 'izq' ? 'flex-start' : item.lado === 'der' ? 'flex-end' : 'center', columnGap: px * 0.26, rowGap: px * 0.02 }}>
          {palabras.map((w, i) => {
            const a = spring({ frame: frame - 3 - i * 4, fps, config: { damping: 18, stiffness: 200, mass: 0.6 } })
            const sale = spring({ frame: frame - (dur - 9) - i * 1.5, fps, config: { damping: 200, stiffness: 180 } })
            const esClave = clave && w.toLowerCase().replace(/[.,;:!?¡¿]/g, '') === clave.replace(/[.,;:!?¡¿]/g, '')
            const raya = spring({ frame: frame - 3 - i * 4 - 8, fps, config: { damping: 200, stiffness: 110 } })
            return (
              <span key={i} style={{ position: 'relative', display: 'inline-block', fontWeight: 700, fontSize: px, lineHeight: 1.08, letterSpacing: '-0.03em', opacity: Math.max(0, a - sale), transform: `translateY(${(1 - a) * px * 0.4 - sale * px * 0.25}px) scale(${0.94 + 0.06 * a})`, filter: `blur(${((1 - a) + sale) * px * 0.06}px)`, textShadow: sombra(estilo, px) }}>
                {w}
                {esClave ? <span style={{ position: 'absolute', left: 0, bottom: -px * 0.04, height: Math.max(3, px * 0.05), width: `${raya * 100}%`, background: '#fff', borderRadius: 2 }} /> : null}
              </span>
            )
          })}
        </div>
      </Zona>
    </AbsoluteFill>
  )
}

// Barras: los valores que se dicen en el video crecen con resorte, con su número contando.
const Barras = ({ item, estilo, base, dur }) => {
  const { fps, frame, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const px = base * 0.05
  const max = Math.max(...item.datos.map((d) => d.valor), 1)
  const alto = base * 0.3
  const ancho = Math.min(base * 0.14, (width * 0.8) / (item.datos.length * 1.6))
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <Scrim item={item} alto={height} ancho={width} y={item.y ?? 0.35} px={px} alturaRel={0.42} />
      <Zona item={item} ancho={width} alto={height}>
        {item.texto ? <div style={{ fontWeight: 400, fontSize: px * 0.9, opacity: 0.85 * v, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: px * 0.6, textShadow: sombra(estilo, px) }}>{item.texto}</div> : null}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: ancho * 0.45, height: alto, opacity: v }}>
          {item.datos.map((d, i) => {
            const a = spring({ frame: frame - 4 - i * 5, fps, config: { damping: 22, stiffness: 90, mass: 0.9 } })
            const h = Math.max(4, (d.valor / max) * alto * 0.82 * a)
            const ultimo = i === item.datos.length - 1
            return (
              <div key={i} style={{ width: ancho, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                <div style={{ fontWeight: 700, fontSize: px * 1.15, fontVariantNumeric: 'tabular-nums', marginBottom: px * 0.25, opacity: a, textShadow: sombra(estilo, px) }}>{Math.round(d.valor * a).toLocaleString('de-DE')}</div>
                <div style={{ width: '100%', height: h, background: ultimo ? '#fff' : 'rgba(255,255,255,0.55)', borderRadius: ancho * 0.12, boxShadow: '0 6px 20px rgba(0,0,0,0.25)' }} />
                <div style={{ fontWeight: 400, fontSize: px * 0.8, marginTop: px * 0.35, opacity: a * 0.9, textShadow: sombra(estilo, px) }}>{d.etiqueta}</div>
              </div>
            )
          })}
        </div>
      </Zona>
    </AbsoluteFill>
  )
}

// Señalar: un anillo que se dibuja alrededor de lo que se menciona, con un rótulo corto.
const Senalar = ({ item, estilo, base, dur }) => {
  const { entra, sale, frame, fps, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const r = base * 0.09
  const cx = width * (item.foco?.x ?? 0.5)
  const cy = height * (item.foco?.y ?? 0.4)
  const trazo = spring({ frame: frame - 2, fps, config: { damping: 200, stiffness: 70 } })
  const perim = 2 * Math.PI * r
  const latido = 1 + Math.sin(frame / 8) * 0.012
  const arriba = cy > height * 0.35
  const etiq = spring({ frame: frame - 12, fps, config: suave })
  const px = base * 0.045
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: v, transform: `scale(${latido})`, transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={Math.max(4, base * 0.0075)} strokeDasharray={perim} strokeDashoffset={perim * (1 - trazo)} transform={`rotate(-90 ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeWidth={Math.max(3, base * 0.005)} strokeLinecap="round" strokeDasharray={perim} strokeDashoffset={perim * (1 - trazo)} transform={`rotate(-90 ${cx} ${cy})`} />
      </svg>
      {item.texto ? (
        <div style={{ position: 'absolute', left: cx, top: arriba ? cy - r - px * 1.6 : cy + r + px * 0.6, transform: `translate(-50%, 0) translateY(${(1 - etiq) * px * 0.5}px)`, opacity: etiq * v, fontFamily: FAM.graf, fontWeight: 700, fontSize: px, letterSpacing: '-0.01em', color: '#fff', textShadow: sombra(estilo, px), whiteSpace: 'nowrap' }}>{item.texto}</div>
      ) : null}
    </AbsoluteFill>
  )
}

// Imagen: foto flotante (tarjeta) o b-roll a pantalla completa, siempre con Ken Burns suave.
const Imagen = ({ item, estilo, base, dur }) => {
  const { entra, sale, frame, fps, v } = useAparicion(dur)
  const { width, height } = useVideoConfig()
  const kb = interpolate(frame, [0, dur], [1, 1.09], { extrapolateRight: 'clamp' })
  const bright = item.hdr ? 'brightness(0.82)' : 'none'
  const src = staticFile(item.archivo)
  if (item.modo === 'completa') {
    const a = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' }) * interpolate(frame, [dur - 8, dur], [1, 0], { extrapolateLeft: 'clamp' })
    return (
      <AbsoluteFill style={{ opacity: a, background: '#000' }}>
        <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${kb})`, filter: bright }} />
        <AbsoluteFill style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.38), rgba(0,0,0,0) 42%)' }} />
      </AbsoluteFill>
    )
  }
  const lado = item.lado ?? 'centro'
  const w = Math.min(width * 0.5, base * 0.62)
  const margen = width * 0.08
  const flota = Math.sin(frame / 30) * base * 0.003
  return (
    <AbsoluteFill style={{ opacity: v > 0.001 ? 1 : 0 }}>
      <div
        style={{
          position: 'absolute',
          top: height * (item.y ?? 0.3),
          left: lado === 'izq' ? margen : lado === 'der' ? width - margen - w : (width - w) / 2,
          width: w,
          aspectRatio: '4 / 3',
          transform: `translateY(calc(-50% + ${(1 - entra) * base * 0.05 - sale * base * 0.03 + flota}px)) scale(${0.94 + 0.06 * entra})`,
          opacity: v,
          filter: `blur(${((1 - entra) + sale) * base * 0.006}px)`,
          borderRadius: base * 0.03,
          overflow: 'hidden',
          boxShadow: '0 18px 50px rgba(0,0,0,0.38), 0 4px 14px rgba(0,0,0,0.25)',
          background: '#222',
        }}
      >
        <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${kb})`, filter: bright }} />
      </div>
    </AbsoluteFill>
  )
}

const GRAFICOS = { cifra: Cifra, clave: Clave, lista: Lista, tercio: Tercio, frase: Frase, barras: Barras, 'señalar': Senalar, imagen: Imagen }

export const Overlay = ({ items, estilo, ancho, alto, fps }) => {
  useFuentes(estilo)
  const gi = estilo.tituloInfo ?? estilo.fuenteInfo
  FAM = { graf: gi?.familia ?? FUENTE, mayus: Boolean(gi?.mayus), tracking: gi?.tracking ?? -0.02 }
  const base = Math.min(ancho, alto)
  return (
    <AbsoluteFill>
      {items.map((it) => {
        const f0 = Math.round(it.t0 * fps)
        const dur = Math.max(6, Math.round(it.t1 * fps) - f0)
        return (
          <Sequence key={it.id} from={f0} durationInFrames={dur} layout="none">
            {it.tipo === 'titulo' ? <Titulo item={it} estilo={estilo} base={base} dur={dur} /> : GRAFICOS[it.tipo] ? React.createElement(GRAFICOS[it.tipo], { item: it, estilo, base, dur }) : <Subtitulo item={it} estilo={estilo} base={base} t0={it.t0} dur={dur} />}
          </Sequence>
        )
      })}
    </AbsoluteFill>
  )
}
