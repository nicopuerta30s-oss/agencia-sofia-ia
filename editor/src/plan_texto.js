import { hayMusica, listarMusica } from './musica.js'

const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
const seg = (n) => `${Math.round(n * 10) / 10} s`

// Resumen legible del plan, para que lo apruebes o lo corrijas antes de gastar minutos de render.
export function textoPlan(prep) {
  const { receta, plan, cortes, info, duracion, estilo } = prep
  const ef = receta.efectos
  const sub = receta.subtitulos
  const st = sub.estilo
  const l = []
  l.push(`📋 Plan de edición · estilo «${estilo?.nombre ?? 'base'}»`)
  const en = plan.entendido
  if (en?.resumen) {
    l.push('')
    l.push(`🧠 Lo que entendí: ${en.resumen}`)
    if (en.tono) l.push(`   Tono: ${en.tono}`)
    if (en.encuadre) l.push(`   Encuadre: ${en.encuadre}`)
  }
  l.push('')
  if (cortes) {
    const partes = [cortes.pausas ? `${cortes.pausas} pausas` : null, cortes.quitadas ? `${cortes.quitadas} toma${cortes.quitadas > 1 ? 's' : ''} repetida${cortes.quitadas > 1 ? 's' : ''}` : null].filter(Boolean)
    l.push(`✂️ Cortes: ${seg(info.segundos)} → ${seg(duracion)} (quito ${seg(cortes.ahorro)}${partes.length ? `: ${partes.join(', ')}` : ''})`)
  } else l.push(`✂️ Cortes: ${ef.cortes === false ? 'desactivados' : 'nada que cortar'} · duración ${seg(duracion)}`)
  l.push(sub.activos ? `💬 Subtítulos: ${sub.palabras_por_bloque} palabra${sub.palabras_por_bloque > 1 ? 's' : ''} por bloque, ${st.peso === 'bold' ? 'negrita' : st.peso === 'medium' ? 'peso medio' : 'peso normal'}, ${st.minusculas ? 'minúsculas' : 'con mayúsculas'}, ${info.width > info.height ? 'abajo (video horizontal)' : `a ${Math.round(st.posicion_y * 100)} % de altura`}` : '💬 Subtítulos: no')
  l.push(ef.zooms && plan.zooms.length ? `🔍 Zooms (${plan.zooms.length}): ${plan.zooms.map((z) => `${mmss(z.t)} ×${z.fuerza.toFixed(2)}`).join(' · ')}` : '🔍 Zooms: ninguno')
  l.push(ef.titulos && plan.titulos.length ? `🏷 Títulos${ef.texto_detras ? ' (pasan detrás de ti)' : ''}: ${plan.titulos.map((t) => `${mmss(t.t)} «${t.texto}»`).join(' · ')}` : '🏷 Títulos: ninguno')
  const gr = ef.graficos !== false ? (plan.graficos ?? []) : []
  const NOM = { cifra: 'cifra', clave: 'palabra clave', lista: 'lista', tercio: 'tercio', frase: 'frase', barras: 'barras', 'señalar': 'señalador' }
  l.push(gr.length ? `🎞 Gráficos (${gr.length}): ${gr.map((g) => `${mmss(g.t)} ${NOM[g.tipo]} «${g.tipo === 'lista' ? g.items.join(' / ') : g.tipo === 'barras' ? g.datos.map((d) => `${d.etiqueta} ${d.valor}`).join(' / ') : g.texto || 'aquí'}»`).join(' · ')}` : '🎞 Gráficos: ninguno')
  const im = ef.imagenes !== false ? (plan.imagenes ?? []) : []
  l.push(im.length ? `🖼 Imágenes (${im.length}): ${im.map((i) => `${mmss(i.t)} ${i.modo === 'completa' ? 'pantalla completa' : 'tarjeta'} «${i.archivo || i.consulta}»`).join(' · ')}` : '🖼 Imágenes: ninguna')
  l.push(ef.sonidos && plan.sfx.length ? `🔊 Sonidos (${plan.sfx.length}): ${plan.sfx.map((s) => `${mmss(s.t)} ${s.tipo}`).join(' · ')}` : '🔊 Sonidos: ninguno')
  l.push(ef.transiciones && plan.transiciones.length ? `⚡ Transiciones: ${plan.transiciones.map((t) => mmss(t.t)).join(' · ')}` : '⚡ Transiciones: ninguna')
  if (ef.musica) l.push(hayMusica() ? `🎵 Música: sí (${listarMusica().length} pista${listarMusica().length > 1 ? 's' : ''} en la biblioteca), baja sola cuando hablas` : '🎵 Música: activada, pero no hay pistas. Mándame audios con /musica.')
  else l.push('🎵 Música: no')
  l.push(`🎚 Audio a ${receta.audio.lufs ?? -14} LUFS · ${info.hdr ? 'HDR conservado' : 'color original'} · ${info.width}×${info.height}`)
  if (plan.origen === 'respaldo') l.push('\n⚠️ No pude interpretar el contenido con Claude; usé un plan básico.')
  l.push('')
  l.push('Si algo no te gusta, escríbemelo tal cual (ej. «sube los subtítulos», «quita el zoom del 0:12», «más sonidos», «no cortes tanto»). Si está bien, toca Aprobar.')
  return l.join('\n')
}
