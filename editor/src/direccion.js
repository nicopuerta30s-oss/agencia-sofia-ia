import { spawn } from 'node:child_process'
import { mkdir, rm } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { aOriginal } from './cortes.js'
import { frases, resolver as resolverBase } from './plan.js'
import { TIPOS_SFX } from './sfx.js'
import { conseguirImagen, listarImagenes } from './imagenes.js'
import { FUENTES, IDS_FUENTES } from './fuentes.js'

export const ANIM_SUBS = ['suave', 'karaoke', 'palabra', 'resaltado', 'subrayado', 'maquina', 'deslizar', 'escala', 'mascara', 'bloque']
export const ANIM_TIT = ['mascara', 'escala', 'letras', 'barrido', 'desliza']

const ESTILO = readFileSync(resolve(import.meta.dirname, 'estilo.md'), 'utf8')
const COLS = 4
const FILAS = 3

function correr(cmd, args, { stdin, timeout = 240_000, cwd } = {}) {
  return new Promise((ok, fail) => {
    const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'], cwd })
    let out = ''
    let err = ''
    const timer = setTimeout(() => p.kill(), timeout)
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => {
      clearTimeout(timer)
      c === 0 ? ok(out) : fail(new Error(err.trim().slice(-300) || `${cmd} salió con ${c}`))
    })
    p.stdin.end(stdin ?? '')
  })
}

// Saca fotogramas repartidos por la línea de tiempo YA CORTADA y los junta en hojas de 4×3.
// Devuelve las hojas y el instante de cada cuadro, para que Claude sepa qué ve en cada momento.
export async function hojasDelVideo({ entrada, cortes, duracion, dir }) {
  const carpeta = resolve(dir, 'direccion')
  await rm(carpeta, { recursive: true, force: true })
  await mkdir(carpeta, { recursive: true })
  const n = Math.min(COLS * FILAS * 2, Math.max(6, Math.round(duracion / 2.5)))
  const tiempos = Array.from({ length: n }, (_, i) => Math.round(((i + 0.5) * duracion) / n * 10) / 10)
  for (const [i, t] of tiempos.entries()) {
    const o = cortes ? aOriginal(t, cortes.segmentos) : t
    await correr('ffmpeg', ['-v', 'error', '-y', '-ss', o.toFixed(3), '-i', entrada, '-frames:v', '1', '-vf', 'scale=360:-2', resolve(carpeta, `c${String(i).padStart(3, '0')}.jpg`)])
  }
  const hojas = []
  for (let h = 0; h * COLS * FILAS < n; h++) {
    const salida = `hoja${h + 1}.jpg`
    await correr('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-start_number', String(h * COLS * FILAS), '-t', String(Math.min(COLS * FILAS, n - h * COLS * FILAS)), '-i', resolve(carpeta, 'c%03d.jpg'), '-vf', `tile=${COLS}x${FILAS}`, '-frames:v', '1', resolve(carpeta, salida)])
    hojas.push({ archivo: salida, desde: h * COLS * FILAS, cuadros: tiempos.slice(h * COLS * FILAS, (h + 1) * COLS * FILAS) })
  }
  return { carpeta, hojas, tiempos }
}

export const TIPOS_GRAFICO = ['cifra', 'clave', 'lista', 'tercio', 'frase', 'barras', 'señalar']

const PROMPT = (hojas, vertical, biblioteca, tipo) => `Eres el DIRECTOR DE EDICIÓN de un video de marca personal. No aplicas plantillas: miras ESTE video y decides qué necesita.
Tienes dos fuentes: (1) las hojas de fotogramas ${hojas.map((h) => h.archivo).join(', ')} de la carpeta actual (ábrelas TODAS con Read; cada hoja es una cuadrícula ${COLS}×${FILAS} leída de izquierda a derecha y de arriba abajo) y (2) la transcripción por frases con su tiempo. A continuación te doy el instante de cada cuadro:
${hojas.map((h) => `${h.archivo}: ${h.cuadros.map((t, i) => `#${i + 1}=${t}s`).join(' ')}`).join('\n')}
El video es ${vertical ? 'vertical (9:16)' : 'horizontal'}. Las posiciones "y" van de 0 (arriba) a 1 (abajo) y "x" de 0 (izquierda) a 1 (derecha), medidas sobre el fotograma.

PRIMERO entiende el video: de qué trata, qué intención tiene, dónde está la persona (o el producto/pantalla), qué espacio libre hay, cómo cambia la energía (gancho, desarrollo, giro, cierre). DESPUÉS decide la edición para que se vea hecha a mano por un editor profesional, no por una plantilla.

${ESTILO}

Principios:
- Cada decisión debe nacer de lo que se ve o se dice en ESE momento. Si no puedes justificarla con el contenido, no la pongas.
- El ritmo sigue la energía: el gancho (primeros segundos) merece más presencia; el desarrollo respira; el cierre es sereno.
- Los gráficos y títulos van en el espacio LIBRE del encuadre: nunca sobre la cara ni sobre algo importante. Revisa los cuadros cercanos para elegir "y" y "lado".
- Premium y sobrio: pocos elementos, bien colocados y bien elegidos. Nunca inventes datos: una cifra o dato solo aparece como gráfico si se dice en el video.

Devuelve SOLO un JSON (sin markdown):
{
  "entendido": {
    "resumen": "2 frases: de qué trata y qué quiere lograr",
    "tono": "una frase (ej. cercano y reflexivo, enérgico y didáctico)",
    "encuadre": "una frase: dónde está el sujeto y qué zonas quedan libres",
    "estructura": [ { "desde": 1, "hasta": 3, "rol": "gancho|desarrollo|giro|cierre", "energia": 1 } ]
  },
  "tipografia": { "fuente": "${IDS_FUENTES.join('|')}", "fuente_titulo": "…", "animacion": "${ANIM_SUBS.join('|')}", "animacion_titulo": "${ANIM_TIT.join('|')}", "motivo": "una frase" },
  "subtitulos_y": ${vertical ? '0.55-0.8 (altura de los subtítulos; elige la zona que no tape la cara ni lo importante)' : 'null'},
  "zooms": [ { "frase": 2, "fuerza": 1.08, "foco": { "x": 0.5, "y": 0.4 }, "motivo": "breve" } ],
  "transiciones": [ { "frase": 7 } ],
  "sfx": [ { "frase": 2, "tipo": "${TIPOS_SFX.join('|')}", "vol": 0.3 } ],
  "titulos": [ { "frase": 1, "texto": "Arriesgarse", "y": 0.3, "anim": "mascara|escala|letras|barrido|desliza" } ],
  "graficos": [ { "frase": 4, "tipo": "${TIPOS_GRAFICO.join('|')}", "texto": "...", "etiqueta": "...", "items": ["..."], "datos": [ { "etiqueta": "Antes", "valor": 10 } ], "foco": { "x": 0.5, "y": 0.4 }, "y": 0.3, "lado": "izq|centro|der", "dur": 2.5 } ],
  "imagenes": [ { "frase": 5, "modo": "tarjeta|completa", "consulta": "english stock-photo search", "archivo": "nombre de la biblioteca (opcional)", "dur": 3, "y": 0.3, "lado": "izq|centro|der" } ],
  "enfasis": [ { "frase": 3, "palabra": "100.000" } ]
}
Reglas:
- Todo se refiere a frases por su número; los efectos arrancan al inicio de esa frase.
- tipografia: elige la letra y la animación que le queden a ESTE video, por su tono y tema. No repitas siempre lo mismo.${tipo.fija ? ' EN ESTE ESTILO LA TIPOGRAFÍA ESTÁ FIJA: devuelve "tipografia" igual a la actual y no la cambies.' : ` Valores actuales del estilo: fuente=${tipo.fuente}, fuente_titulo=${tipo.fuente_titulo}, animacion=${tipo.animacion}, animacion_titulo=${tipo.animacion_titulo}; cámbialos solo si el video lo pide con claridad.`}
  Fuentes: ${Object.entries(FUENTES).map(([id, f]) => `${id} (${f.uso})`).join('; ')}.
  Animaciones de subtítulo: suave (sube con desenfoque, la más sobria) · karaoke (todas las palabras visibles, la activa se ilumina; ideal para explicar con calma) · palabra (una palabra a la vez, grande; ritmo rápido, ganchos) · resaltado (la palabra activa lleva una marca de fondo; didáctico y enérgico) · subrayado (se subraya la palabra activa; elegante) · maquina (aparece letra a letra; tecnología o suspenso) · deslizar (entra desde un lado con máscara; limpio y editorial) · escala (crece con un pequeño rebote; alegre y juvenil) · mascara (el bloque sube desde un corte; editorial) · bloque (todo el bloque entra junto; lo más discreto).
  Animaciones de título: mascara (sube desde un corte, sobria) · escala (llega grande y se asienta, con impacto) · letras (letra a letra, cálida) · barrido (se descubre de izquierda a derecha con una línea) · desliza (entra desde un lado).
  Combina con criterio (ej. fuente de impacto + título "escala" para un gancho enérgico; serif + "barrido" para algo elegante) y recuerda: sobrio y premium.
- zooms: acercamiento suave sostenido durante TODA la frase. "foco" = el punto del fotograma que debe quedarse fijo mientras se acerca (normalmente la cara o el objeto que se señala; mira el encuadre real, la persona no siempre está centrada). Solo en afirmaciones fuertes, cifras, giros o la idea central; nunca en frases seguidas; "fuerza" 1.05-1.15 según la energía de ese momento.
- transiciones: acercamiento rápido con whoosh al empezar un tema nuevo. Puede no haber ninguna.
- sfx: pocos y discretos, solo donde refuerzan algo. "vol" 0.2-0.5. Guía de sonidos: whoosh/swipe = entradas y transiciones · pop/click/tick = detalles pequeños · hit/impact = golpes de una afirmación fuerte · shimmer/ding = revelaciones suaves · reverse/riser = tensión justo antes de un golpe o una revelación · drop = un giro grande (máximo uno). Los títulos, cifras y fotos ya llevan su sonido automático; no lo repitas.
- titulos: 0 a 2; una palabra o máximo 3 que resuman la idea (mayúscula inicial). "y" 0.15-0.5 en zona libre sobre la cabeza o a un lado.
- graficos (texto animado en pantalla, estilo editorial limpio; 0 a 4, solo si aportan):
  · "cifra": un número o dato que se menciona (texto = el dato tal cual, ej. "100.000" o "+30%"; etiqueta = qué es, 1-4 palabras). Se anima contando.
  · "clave": la palabra o idea central dicha en esa frase (texto, 1-3 palabras) con un subrayado que se dibuja.
  · "lista": una enumeración que se dice en voz alta (items: 2 a 4 elementos cortos que aparecen uno a uno; texto = título opcional corto).
  · "tercio": nombre y cargo o contexto al inicio (texto = línea principal, etiqueta = línea secundaria). Solo si se menciona quién habla.
  · "frase": tipografía cinética: una frase corta y potente del video (3 a 7 palabras, texto) que aparece palabra a palabra en grande; "etiqueta" = la palabra a resaltar con subrayado. Para el gancho o la idea que quieres que se recuerde.
  · "barras": comparación o evolución con 2 a 4 valores que se DICEN en el video (datos: etiqueta y valor numérico; texto = título corto opcional). Las barras crecen animadas.
  · "señalar": un anillo animado que se dibuja alrededor de algo que se ve y se menciona (foco = su posición en el fotograma; texto = rótulo corto opcional). Solo si hay un objeto, prenda o zona concreta a la que apuntar.
  "y" 0.15-0.55 y "lado" según el espacio libre. "dur" 1.5-4 s. Deja aire entre gráficos; no pongas un gráfico donde ya hay título.
- imagenes (fotos que ilustran lo que se dice; 0 a 3, solo si aportan): cuando el hablante nombra un objeto, lugar, producto, persona o concepto visual concreto que el espectador agradecería ver. "consulta" = búsqueda en INGLÉS de foto de stock, concreta y visual (ej. "perfume bottle on table", "empty gym interior"), nada abstracto. Si en la biblioteca propia hay una foto adecuada, usa su "archivo" en lugar de buscar. "tarjeta" = foto flotante con esquinas redondeadas en zona libre (la persona sigue visible; modo por defecto, el más sobrio); "completa" = b-roll a pantalla completa mientras sigue su voz, solo en momentos donde la persona no necesita verse y máximo 1 por video. No repitas imágenes ni las pongas encima de un gráfico o título.${biblioteca.length ? `\nBiblioteca propia de fotos (usa estos nombres exactos en "archivo"): ${biblioteca.map((b) => `${b.archivo} (${b.descripcion})`).join('; ')}.` : ''}
- enfasis: 1 palabra clave de la frase para resaltarla en negrita en el subtítulo (máximo 1 por frase, no en todas).
- Si el video es corto o simple, devuelve listas casi vacías: una buena edición también sabe qué no hacer.`

const num = (v, min, max, def) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : def)
const texto = (v, max = 40) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// Convierte la dirección de Claude en un plan ejecutable (tiempos exactos, límites y aire entre efectos).
export function resolverDireccion(raw, fr, duracion, estiloHorizontal = false, tipo = { fija: false }) {
  const base = resolverBase(raw, fr, duracion)
  const porId = new Map(fr.map((f) => [f.i, f]))

  // gráficos: no se pisan entre sí ni con un título, y llevan aire entre ellos
  const ocupado = base.titulos.map((t) => [t.t - 0.4, t.t + t.dur + 0.4])
  const graficos = []
  for (const g of [...(raw.graficos ?? [])].sort((a, b) => a.frase - b.frase)) {
    const f = porId.get(g.frase)
    if (!f || !TIPOS_GRAFICO.includes(g.tipo) || graficos.length >= 4) continue
    const items = Array.isArray(g.items) ? g.items.map((x) => texto(x, 28)).filter(Boolean).slice(0, 4) : []
    const principal = texto(g.texto, g.tipo === 'cifra' ? 16 : g.tipo === 'frase' ? 60 : 30)
    if ((g.tipo === 'lista' && items.length < 2) || (!['lista', 'barras', 'señalar'].includes(g.tipo) && !principal)) continue
    const dur = num(g.dur, 1.5, 4, 2.5)
    const t = f.t0
    if (ocupado.some(([a, b]) => t < b && t + dur > a)) continue
    ocupado.push([t - 0.4, t + dur + 0.4])
    const datos = (Array.isArray(g.datos) ? g.datos : []).map((d) => ({ etiqueta: texto(d.etiqueta, 16), valor: Number(d.valor) })).filter((d) => d.etiqueta && Number.isFinite(d.valor) && d.valor >= 0).slice(0, 4)
    if ((g.tipo === 'barras' && datos.length < 2) || (g.tipo === 'señalar' && !g.foco)) continue
    graficos.push({ tipo: g.tipo, t, dur, texto: principal, etiqueta: texto(g.etiqueta, 30), items, datos, foco: g.foco ? { x: num(g.foco.x, 0.1, 0.9, 0.5), y: num(g.foco.y, 0.1, 0.9, 0.4) } : undefined, y: num(g.y, 0.15, 0.55, 0.32), lado: ['izq', 'der', 'centro'].includes(g.lado) ? g.lado : 'centro' })
  }

  const imagenes = []
  for (const im of [...(raw.imagenes ?? [])].sort((a, b) => a.frase - b.frase)) {
    const f = porId.get(im.frase)
    if (!f || imagenes.length >= 3 || (!im.consulta && !im.archivo)) continue
    const modo = im.modo === 'completa' && !imagenes.some((x) => x.modo === 'completa') ? 'completa' : 'tarjeta'
    const dur = num(im.dur, 1.8, 4.5, 3)
    const t = f.t0
    if (ocupado.some(([a, b]) => t < b && t + dur > a)) continue
    ocupado.push([t - 0.4, t + dur + 0.4])
    imagenes.push({ modo, t, dur, consulta: texto(im.consulta, 80), archivo: texto(im.archivo, 80), y: num(im.y, 0.15, 0.55, 0.3), lado: ['izq', 'der', 'centro'].includes(im.lado) ? im.lado : 'centro' })
  }

  // sonido sincronizado con lo que aparece (llega 2-3 cuadros antes de que el elemento aterrice)
  const hayAire = (t) => base.sfx.every((q) => Math.abs(q.t - t) > 1.2)
  for (const g of graficos) if (['cifra', 'clave', 'frase'].includes(g.tipo) && hayAire(g.t)) base.sfx.push({ t: Math.max(0, g.t - 0.08), tipo: 'pop', vol: 0.22 })
  const SON_TIT = { escala: ['impact', 0.32], mascara: ['swipe', 0.22], barrido: ['swipe', 0.22], desliza: ['swipe', 0.22], letras: ['click', 0.2] }
  for (const t of base.titulos) {
    const [tipo, vol] = SON_TIT[t.anim ?? 'mascara']
    if (hayAire(t.t)) base.sfx.push({ t: Math.max(0, t.t - 0.06), tipo, vol })
  }
  for (const g of graficos) if (g.tipo === 'cifra') for (let k = 0; k < 7; k++) base.sfx.push({ t: g.t + 0.1 + k * (0.1 + k * 0.012), tipo: 'tick', vol: 0.1 + k * 0.01 }) // el número "cuenta" con tics que se espacian al llegar
  for (const im of imagenes) if (hayAire(im.t)) base.sfx.push({ t: Math.max(0, im.t - 0.08), tipo: im.modo === 'completa' ? 'whoosh' : 'pop', vol: im.modo === 'completa' ? 0.3 : 0.2 })
  base.sfx.sort((a, b) => a.t - b.t)

  const tg = raw.tipografia ?? {}
  const elige = (v, lista) => (lista.includes(v) ? v : undefined)
  const tipografia = tipo.fija ? null : Object.fromEntries(Object.entries({ fuente: elige(tg.fuente, IDS_FUENTES), fuente_titulo: elige(tg.fuente_titulo, IDS_FUENTES), animacion: elige(tg.animacion, ANIM_SUBS), animacion_titulo: elige(tg.animacion_titulo, ANIM_TIT) }).filter(([, v]) => v))
  const animTit = new Map((raw.titulos ?? []).map((t) => [t.frase, t.anim]))
  for (const t of base.titulos) {
    const f = fr.find((q) => Math.abs(q.t0 - t.t) < 0.02)
    const a = f ? elige(animTit.get(f.i), ANIM_TIT) : undefined
    if (a) t.anim = a
  }

  const e = raw.entendido ?? {}
  const entendido = {
    resumen: texto(e.resumen, 400),
    tono: texto(e.tono, 160),
    encuadre: texto(e.encuadre, 220),
    estructura: (Array.isArray(e.estructura) ? e.estructura : []).slice(0, 8).map((s) => ({ desde: num(s.desde, 1, fr.length, 1), hasta: num(s.hasta, 1, fr.length, fr.length), rol: texto(s.rol, 20), energia: num(s.energia, 1, 5, 3) })),
  }
  return { ...base, graficos, imagenes, tipografia, tipografiaMotivo: texto(tg.motivo, 140), entendido, subtitulos_y: estiloHorizontal || raw.subtitulos_y == null ? null : num(raw.subtitulos_y, 0.5, 0.82, 0.68) }
}

// Mira el video (fotogramas) + lee lo que dice, y devuelve el plan completo.
export async function dirigir({ palabras, duracion, estilo, entrada, cortes, dir, info, cache = {}, tipo = { fija: false } }) {
  const fr = frases(palabras)
  const lista = fr.map((f) => `[${f.i}] ${f.t0.toFixed(1)}s-${f.t1.toFixed(1)}s: ${f.texto}`).join('\n')
  // las hojas de fotogramas se sacan una sola vez por línea de tiempo y se comparten entre estilos
  const clave = cortes ? cortes.segmentos.map((g) => `${g.a.toFixed(2)}-${g.b.toFixed(2)}`).join(',') : 'sin-cortes'
  cache[clave] ??= hojasDelVideo({ entrada, cortes, duracion, dir })
  const { carpeta, hojas } = await cache[clave]
  const vertical = info.height >= info.width
  const extra = estilo
    ? `\n\nESTILO ELEGIDO POR EL CLIENTE: "${estilo.nombre}". Es una GUÍA DE GUSTO, no una plantilla: respeta su espíritu y su intensidad (zooms ${estilo.ritmo?.zooms}, sonidos ${estilo.ritmo?.sonidos}, transiciones ${estilo.ritmo?.transiciones}, zoom máx. ${estilo.ritmo?.fuerza_zoom}) pero decide el detalle viendo ESTE video.\n${estilo.guia}\n"pocos" = lo mínimo con intención; "medios" = uno cada pocas frases; "muchos" = ritmo marcado, siempre con aire entre efectos.`
    : ''
  const salida = await correr('claude', ['-p', PROMPT(hojas, vertical, listarImagenes(), tipo) + extra, '--model', 'opus', '--allowedTools', 'Read', '--add-dir', carpeta, '--output-format', 'text'], {
    stdin: `Duración: ${duracion.toFixed(1)} s\n\nFrases:\n${lista}`,
    cwd: carpeta,
    timeout: 300_000,
  })
  const json = JSON.parse(salida.slice(salida.indexOf('{'), salida.lastIndexOf('}') + 1))
  const plan = resolverDireccion(json, fr, duracion, !vertical, tipo)
  // las fotos se consiguen aquí; las que no aparecen se descartan (el plan sigue sin ellas)
  const listas = await Promise.all(plan.imagenes.map(async (im, i) => {
    const r = await conseguirImagen({ archivo: im.archivo, consulta: im.consulta, vertical, dir: resolve(dir, 'imagenes'), id: i })
    return r ? { ...im, ruta: r.ruta, credito: r.credito } : null
  }))
  plan.imagenes = listas.filter(Boolean)
  return { ...plan, origen: 'direccion' }
}
