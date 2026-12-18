import { claudeJSON } from './claude.js'
import { cortar } from './procesar.js'
import { TIPOS_SFX } from './sfx.js'
import { ANIM_SUBS, ANIM_TIT } from './direccion.js'
import { IDS_FUENTES } from './fuentes.js'

const PROMPT = `Eres editor de video. El cliente ve el plan de edición de su video y pide un cambio en español. Traduce su pedido a cambios concretos sobre el estado actual.
Los tiempos son segundos de la línea de tiempo YA CORTADA. Devuelve SOLO un JSON con las claves que cambian (omite las que no):
{
  "mensaje": "una línea: qué cambié, o por qué no pude",
  "subtitulos": { "palabras_por_bloque": 1-5, "peso": "regular|medium|bold", "minusculas": bool, "tamano": 0.04-0.12, "posicion_y": 0.15-0.92 (0 arriba, 1 abajo), "tamano_titulo": 0.08-0.18, "posicion_titulo": 0.15-0.6, "sombra": 0-255, "color": [r,g,b], "activos": bool, "fuente": "helvetica|inter|montserrat|poppins|bebas|anton|oswald|playfair|dmserif|grotesk", "fuente_titulo": "…igual", "animacion": "suave|karaoke|palabra|resaltado|subrayado|maquina|deslizar|escala|mascara|bloque", "animacion_titulo": "mascara|escala|letras|barrido|desliza" },
  "efectos": { "zooms": bool, "sonidos": bool, "transiciones": bool, "titulos": bool, "cortes": bool, "musica": bool, "texto_detras": bool (los títulos pasan DETRÁS de la persona), "graficos": bool, "imagenes": bool },
  "cortes": { "umbral_pausa": 0.2-2 (más alto = corta menos), "repetidos": bool },
  "musica": { "volumen": 0.05-0.4 },
  "zooms": [ { "t": s, "dur": 0.5-6, "fuerza": 1.03-1.2, "foco": { "x": 0-1, "y": 0-1 } (opcional: punto que queda fijo; si no lo cambias se conserva) } ],
  "sfx": [ { "t": s, "tipo": "${TIPOS_SFX.join('|')}", "vol": 0.1-0.6 } ],
  "transiciones": [ { "t": s } ],
  "titulos": [ { "t": s, "dur": 1-3.5, "texto": "máx. 3 palabras", "y": 0.12-0.55 (opcional) } ],
  "imagenes": [ { "t": s, "dur": 1.8-4.5, "modo": "tarjeta|completa", "y": 0.12-0.55, "lado": "izq|centro|der" } ] (solo para MOVER o QUITAR las fotos que ya hay, identificadas por su "t"; no puedes agregar fotos nuevas),
  "graficos": [ { "t": s, "dur": 1.5-4, "tipo": "cifra|clave|lista|tercio|frase|barras|señalar", "texto": "...", "etiqueta": "...", "items": ["..."], "datos": [ { "etiqueta": "...", "valor": 0 } ] (barras), "foco": { "x": 0-1, "y": 0-1 } (señalar), "y": 0.15-0.55, "lado": "izq|centro|der" } ]
}
Las listas (zooms, sfx, transiciones, titulos, graficos) son la lista COMPLETA nueva: si pide quitar uno, devuélvela sin él; si pide agregar, inclúyelo con los demás. "más sonidos/zooms" = agrega con criterio y espacio entre ellos. Si el pedido es ambiguo o imposible, no cambies nada y explica en "mensaje".`

const n = (v, min, max, d) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : d)
const bool = (v, d) => (typeof v === 'boolean' ? v : d)

function estadoActual(prep) {
  const { receta, plan, duracion } = prep
  return {
    duracion: Math.round(duracion * 10) / 10,
    subtitulos: { activos: receta.subtitulos.activos, palabras_por_bloque: receta.subtitulos.palabras_por_bloque, ...receta.subtitulos.estilo },
    efectos: receta.efectos,
    cortes: receta.cortes,
    musica: receta.musica,
    zooms: plan.zooms.map((z) => ({ t: +z.t.toFixed(2), dur: +z.dur.toFixed(2), fuerza: z.fuerza })),
    sfx: plan.sfx.map((s) => ({ t: +s.t.toFixed(2), tipo: s.tipo, vol: s.vol })),
    transiciones: plan.transiciones.map((t) => ({ t: +t.t.toFixed(2) })),
    titulos: plan.titulos.map((t) => ({ t: +t.t.toFixed(2), dur: +t.dur.toFixed(2), texto: t.texto, y: t.y })),
    graficos: (plan.graficos ?? []).map((g) => ({ ...g, t: +g.t.toFixed(2), dur: +g.dur.toFixed(2) })),
    imagenes: (plan.imagenes ?? []).map((i) => ({ t: +i.t.toFixed(2), dur: +i.dur.toFixed(2), modo: i.modo, y: i.y, lado: i.lado, que: i.archivo || i.consulta })),
    entendido: plan.entendido?.resumen,
  }
}

// Aplica un pedido en lenguaje natural al plan pendiente. Devuelve el mensaje con lo que se cambió.
export async function ajustar(prep, instruccion, avisar = () => {}) {
  const j = await claudeJSON(PROMPT, `ESTADO ACTUAL:\n${JSON.stringify(estadoActual(prep))}\n\nPEDIDO DEL CLIENTE: ${instruccion}`)
  const { receta, plan } = prep
  const D = prep.duracion
  const s = j.subtitulos ?? {}
  const st = receta.subtitulos.estilo
  if ('activos' in s) receta.subtitulos.activos = bool(s.activos, receta.subtitulos.activos)
  if ('palabras_por_bloque' in s) receta.subtitulos.palabras_por_bloque = Math.round(n(s.palabras_por_bloque, 1, 5, 3))
  if (['regular', 'medium', 'bold'].includes(s.peso)) st.peso = s.peso
  if ('minusculas' in s) st.minusculas = bool(s.minusculas, st.minusculas)
  if ('tamano' in s) st.tamano = n(s.tamano, 0.04, 0.12, st.tamano)
  if ('posicion_y' in s) st.posicion_y = n(s.posicion_y, 0.15, 0.92, st.posicion_y)
  if ('tamano_titulo' in s) st.tamano_titulo = n(s.tamano_titulo, 0.08, 0.18, st.tamano_titulo)
  if ('posicion_titulo' in s) st.posicion_titulo = n(s.posicion_titulo, 0.15, 0.6, st.posicion_titulo)
  if ('sombra' in s) st.sombra = Math.round(n(s.sombra, 0, 255, st.sombra))
  for (const [k, ops] of Object.entries({ fuente: IDS_FUENTES, fuente_titulo: IDS_FUENTES, animacion: ANIM_SUBS, animacion_titulo: ANIM_TIT })) {
    if (ops.includes(s[k])) {
      st[k] = s[k]
      st.tipografia_fija = true // lo pediste tú: el director ya no lo cambia
    }
  }
  if (Array.isArray(s.color) && s.color.length === 3) st.color = s.color.map((c) => Math.round(n(c, 0, 255, 255)))

  const antesCortes = JSON.stringify([receta.efectos.cortes, receta.cortes])
  for (const k of ['zooms', 'sonidos', 'transiciones', 'titulos', 'cortes', 'musica', 'texto_detras', 'graficos', 'imagenes']) if (k in (j.efectos ?? {})) receta.efectos[k] = bool(j.efectos[k], receta.efectos[k])
  if (j.cortes) {
    receta.cortes = { ...receta.cortes }
    if ('umbral_pausa' in j.cortes) receta.cortes.umbral_pausa = n(j.cortes.umbral_pausa, 0.2, 2, 0.5)
    if ('repetidos' in j.cortes) receta.cortes.repetidos = bool(j.cortes.repetidos, true)
  }
  if (j.musica && 'volumen' in j.musica) receta.musica = { ...receta.musica, volumen: n(j.musica.volumen, 0.05, 0.4, 0.16) }

  if (JSON.stringify([receta.efectos.cortes, receta.cortes]) !== antesCortes) {
    // cambió el corte: la línea de tiempo es otra, así que se vuelve a planear sobre ella
    await cortar(prep, avisar)
    return `${j.mensaje ?? 'Listo.'} (Como cambió el corte, rehice el plan sobre el video nuevo.)`
  }

  const t = (x) => n(x, 0, Math.max(0, D - 0.3), 0)
  if (Array.isArray(j.zooms)) plan.zooms = j.zooms.map((z) => ({ t: t(z.t), dur: n(z.dur, 0.4, 6, 3), fuerza: n(z.fuerza, 1.03, 1.2, 1.08), foco: plan.zooms.find((q) => Math.abs(q.t - n(z.t, 0, 1e9, 0)) < 0.3)?.foco ?? { x: n(z.foco?.x, 0.15, 0.85, 0.5), y: n(z.foco?.y, 0.15, 0.85, 0.5) } })).sort((a, b) => a.t - b.t)
  if (Array.isArray(j.sfx)) plan.sfx = j.sfx.filter((x) => TIPOS_SFX.includes(x.tipo)).map((x) => ({ t: t(x.t), tipo: x.tipo, vol: n(x.vol, 0.1, 0.6, 0.3) })).sort((a, b) => a.t - b.t)
  if (Array.isArray(j.titulos)) plan.titulos = j.titulos.filter((x) => typeof x.texto === 'string' && x.texto.trim()).slice(0, 4).map((x) => ({ t: t(x.t), dur: n(x.dur, 1, 3.5, 2), texto: x.texto.trim().slice(0, 40), ...(Number.isFinite(Number(x.y)) ? { y: n(x.y, 0.12, 0.55, 0.3) } : {}) }))
  if (Array.isArray(j.imagenes)) {
    const previas = plan.imagenes ?? []
    plan.imagenes = j.imagenes.map((x) => {
      const q = previas.find((i) => Math.abs(i.t - n(x.t, 0, 1e9, -99)) < 0.35)
      return q ? { ...q, t: t(x.t), dur: n(x.dur, 1.8, 4.5, q.dur), modo: ['tarjeta', 'completa'].includes(x.modo) ? x.modo : q.modo, y: n(x.y, 0.12, 0.55, q.y), lado: ['izq', 'der', 'centro'].includes(x.lado) ? x.lado : q.lado } : null
    }).filter(Boolean)
  }
  if (Array.isArray(j.graficos)) {
    plan.graficos = j.graficos.filter((g) => ['cifra', 'clave', 'lista', 'tercio', 'frase', 'barras', 'señalar'].includes(g.tipo)).slice(0, 6).map((g) => ({
      tipo: g.tipo, t: t(g.t), dur: n(g.dur, 1.5, 4, 2.5), texto: String(g.texto ?? '').trim().slice(0, 30), etiqueta: String(g.etiqueta ?? '').trim().slice(0, 30),
      items: Array.isArray(g.items) ? g.items.map((x) => String(x).trim().slice(0, 28)).filter(Boolean).slice(0, 4) : [], datos: (Array.isArray(g.datos) ? g.datos : []).map((d) => ({ etiqueta: String(d.etiqueta ?? '').slice(0, 16), valor: Number(d.valor) })).filter((d) => d.etiqueta && Number.isFinite(d.valor) && d.valor >= 0).slice(0, 4), foco: g.foco ? { x: n(g.foco.x, 0.1, 0.9, 0.5), y: n(g.foco.y, 0.1, 0.9, 0.4) } : undefined,
      y: n(g.y, 0.15, 0.55, 0.32), lado: ['izq', 'der', 'centro'].includes(g.lado) ? g.lado : 'centro',
    })).filter((g) => (g.tipo === 'lista' ? g.items.length >= 2 : g.tipo === 'barras' ? g.datos.length >= 2 : g.tipo === 'señalar' ? g.foco : g.texto)).sort((a, b) => a.t - b.t)
  }
  if (Array.isArray(j.transiciones)) {
    plan.transiciones = j.transiciones.map((x) => ({ t: t(x.t), tipo: 'punch' }))
    // cada transición lleva su acercamiento rápido y su whoosh, como las que decide el planeador
    for (const x of plan.transiciones) {
      if (!plan.zooms.some((z) => Math.abs(z.t - (x.t - 0.05)) < 0.2)) plan.zooms.push({ t: Math.max(0, x.t - 0.05), dur: 0.5, fuerza: 1.1 })
      if (!plan.sfx.some((q) => Math.abs(q.t - x.t) < 0.6)) plan.sfx.push({ t: Math.max(0, x.t - 0.15), tipo: 'whoosh', vol: 0.35 })
    }
    plan.zooms.sort((a, b) => a.t - b.t)
    plan.sfx.sort((a, b) => a.t - b.t)
  }
  return j.mensaje ?? 'Listo.'
}
