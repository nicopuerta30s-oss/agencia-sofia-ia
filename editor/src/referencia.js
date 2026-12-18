import { spawn } from 'node:child_process'
import { mkdir, readdir } from 'node:fs/promises'
import { extname } from 'node:path'
import { resolve } from 'node:path'
import { medir } from './edit.js'
import { guardar } from './estilos.js'

const MAX_ANALISIS = 60 // segundos de la referencia que se estudian
const FOTOS = 10

function correr(cmd, args, { stdin, timeout = 180_000, cwd } = {}) {
  return new Promise((ok, fail) => {
    const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'], cwd })
    let out = ''
    let err = ''
    const timer = setTimeout(() => p.kill(), timeout)
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => {
      clearTimeout(timer)
      c === 0 ? ok({ out, err }) : fail(new Error(err.trim().slice(-300) || `${cmd} salió con ${c}`))
    })
    p.stdin.end(stdin ?? '')
  })
}

// Cortes por minuto: cuenta los cambios de plano reales con la detección de escena de FFmpeg.
async function contarCortes(video, segundos) {
  const { err } = await correr('ffmpeg', ['-hide_banner', '-t', String(segundos), '-i', video, '-an', '-vf', "scale=320:-2,select='gt(scene,0.35)',showinfo", '-f', 'null', '-'])
  const cortes = (err.match(/pts_time:/g) ?? []).length
  return { cortes, porMinuto: Math.round((cortes / segundos) * 60 * 10) / 10 }
}

async function fotogramas(video, dir, segundos) {
  await mkdir(dir, { recursive: true })
  await correr('ffmpeg', ['-v', 'error', '-y', '-t', String(segundos), '-i', video, '-vf', `fps=${FOTOS / segundos},scale=720:-2`, '-frames:v', String(FOTOS), resolve(dir, 'f%02d.jpg')])
  // tira de movimiento: 24 fotogramas seguidos (3 por segundo) para ver zooms y cambios de plano
  await correr('ffmpeg', ['-v', 'error', '-y', '-t', '8', '-i', video, '-vf', 'fps=3,scale=240:-2,tile=6x4', '-frames:v', '1', resolve(dir, 'movimiento.png')]).catch(() => {})
  return (await readdir(dir)).filter((f) => /\.(jpg|png)$/.test(f)).sort()
}

const PROMPT = (fotos, medidas) => `Eres analista de estilo de edición de video. Las imágenes ${fotos.join(', ')} de la carpeta actual son fotogramas equidistantes de un video de REFERENCIA (usa Read para verlas todas).
Ojo: movimiento.png es una cuadrícula de 24 fotogramas CONSECUTIVOS (3 por segundo, de izquierda a derecha y de arriba abajo). Si el sujeto crece o se achica entre cuadros seguidos hay ZOOM; si cambia el encuadre o el fondo hay CORTE; si aparecen imágenes, tarjetas o textos grandes anótalo. Los zooms y cambios de plano solo se ven ahí, no en los fotogramas sueltos.
Medidas reales del video: ${JSON.stringify(medidas)}.

Describe CÓMO está editado (subtítulos, títulos, ritmo, zoom, tipo de efectos) para que otro editor pueda replicarlo con otro video. Sé fiel a lo que ves; si algo no se ve, usa el valor más sobrio. NO digas 'ninguno' en zooms o transiciones sin haber comparado los cuadros de movimiento.png.

Devuelve SOLO un JSON (sin markdown):
{
  "nombre": "2-3 palabras, ej. Minimal Helvetica",
  "descripcion": "una frase sobre el look general",
  "receta": {
    "subtitulos": {
      "activos": true,
      "palabras_por_bloque": 1-5,
      "estilo": { "peso": "regular|medium|bold", "minusculas": true|false, "color": [r,g,b], "tamano": 0.04-0.11 (alto del texto como fracción del lado corto del video), "posicion_y": 0.25-0.9 (0 arriba, 1 abajo), "tamano_titulo": 0.08-0.16, "posicion_titulo": 0.2-0.6, "sombra": 0-255, "fuente": "helvetica|inter|montserrat|poppins|bebas|anton|oswald|playfair|dmserif|grotesk (la más parecida a la letra que ves)", "fuente_titulo": "igual, para los títulos", "animacion": "suave|karaoke|palabra|resaltado|subrayado|maquina|deslizar|escala|mascara|bloque (cómo se mueven los subtítulos: mira la tira de movimiento)", "animacion_titulo": "mascara|escala|letras|barrido|desliza" }
    },
    "efectos": { "zooms": true|false, "sonidos": true|false, "transiciones": true|false, "titulos": true|false, "graficos": true|false (cifras, palabras clave, listas o textos animados en pantalla) }
  },
  "ritmo": { "zooms": "ninguno|pocos|medios|muchos", "fuerza_zoom": 1.05-1.2, "sonidos": "ninguno|pocos|medios|muchos", "transiciones": "ninguna|pocas|medias|muchas" },
  "guia": "3 a 6 líneas, en imperativo, para el editor: qué hacer y qué NO hacer para parecerse a esta referencia (animación de los subtítulos, uso de títulos, intensidad, tono)"
}`

const en = (v, min, max, def) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : def)
const nivel = (v, ops, def) => (ops.includes(v) ? v : def)

// Asegura que lo que devolvió Claude cabe en lo que el motor sabe hacer.
function sanear(j) {
  const s = j.receta?.subtitulos ?? {}
  const e = s.estilo ?? {}
  const ef = j.receta?.efectos ?? {}
  const color = Array.isArray(e.color) && e.color.length === 3 ? e.color.map((c) => Math.round(en(c, 0, 255, 255))) : [255, 255, 255]
  const ritmo = j.ritmo ?? {}
  const out = {
    nombre: String(j.nombre ?? 'Referencia').slice(0, 40),
    descripcion: String(j.descripcion ?? '').slice(0, 300),
    receta: {
      subtitulos: {
        activos: s.activos !== false,
        palabras_por_bloque: Math.round(en(s.palabras_por_bloque, 1, 5, 3)),
        estilo: {
          peso: nivel(e.peso, ['regular', 'medium', 'bold'], 'regular'),
          minusculas: e.minusculas === true,
          color,
          tamano: en(e.tamano, 0.04, 0.11, 0.068),
          posicion_y: en(e.posicion_y, 0.25, 0.9, 0.68),
          tamano_titulo: en(e.tamano_titulo, 0.08, 0.16, 0.12),
          posicion_titulo: en(e.posicion_titulo, 0.2, 0.6, 0.3),
          sombra: Math.round(en(e.sombra, 0, 255, 200)),
          fuente: nivel(e.fuente, ['helvetica', 'inter', 'montserrat', 'poppins', 'bebas', 'anton', 'oswald', 'playfair', 'dmserif', 'grotesk'], 'helvetica'),
          fuente_titulo: nivel(e.fuente_titulo, ['helvetica', 'inter', 'montserrat', 'poppins', 'bebas', 'anton', 'oswald', 'playfair', 'dmserif', 'grotesk'], 'helvetica'),
          animacion: nivel(e.animacion, ['suave', 'karaoke', 'palabra', 'resaltado', 'subrayado', 'maquina', 'deslizar', 'escala', 'mascara', 'bloque'], 'suave'),
          animacion_titulo: nivel(e.animacion_titulo, ['mascara', 'escala', 'letras', 'barrido', 'desliza'], 'mascara'),
        },
      },
      efectos: { zooms: ef.zooms !== false, sonidos: ef.sonidos !== false, transiciones: ef.transiciones !== false, titulos: ef.titulos !== false, graficos: ef.graficos === true },
    },
    ritmo: {
      zooms: nivel(ritmo.zooms, ['ninguno', 'pocos', 'medios', 'muchos'], 'pocos'),
      fuerza_zoom: en(ritmo.fuerza_zoom, 1.05, 1.2, 1.1),
      sonidos: nivel(ritmo.sonidos, ['ninguno', 'pocos', 'medios', 'muchos'], 'pocos'),
      transiciones: nivel(ritmo.transiciones, ['ninguna', 'pocas', 'medias', 'muchas'], 'pocas'),
    },
    guia: String(j.guia ?? '').slice(0, 1200),
  }
  // si la referencia no usa un efecto, el estilo lo apaga
  if (out.ritmo.zooms === 'ninguno') out.receta.efectos.zooms = false
  if (out.ritmo.sonidos === 'ninguno') out.receta.efectos.sonidos = false
  if (out.ritmo.transiciones === 'ninguna') out.receta.efectos.transiciones = false
  return out
}

// Estudia un video de referencia (Instagram, YouTube o archivo) y guarda un estilo reutilizable.
async function medirEstilo({ video, dir }) {
  const info = await medir(video)
  const segundos = Math.min(MAX_ANALISIS, Math.max(3, info.segundos))
  const cortes = await contarCortes(video, segundos)
  const carpeta = resolve(dir, 'fotos')
  const fotos = await fotogramas(video, carpeta, segundos)
  if (!fotos.length) throw new Error('no pude sacar fotogramas de la referencia')

  const medidas = { duracion_analizada_s: Math.round(segundos), formato: `${info.width}x${info.height}`, cortes_por_minuto: cortes.porMinuto, cortes: cortes.cortes }
  const { out } = await correr('claude', ['-p', PROMPT(fotos, medidas), '--model', 'sonnet', '--allowedTools', 'Read', '--add-dir', carpeta, '--output-format', 'text'], { timeout: 240_000, cwd: carpeta })
  const json = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1))
  return { ...sanear(json), medidas }
}

export async function analizarReferencia({ video, dir, fuente = '', nombre = null }) {
  const e = await medirEstilo({ video, dir })
  if (nombre) e.nombre = nombre
  return guardar({ ...e, fuente })
}

const EXT = new Set(['.mp4', '.mov', '.m4v', '.webm'])
// Entrena con una carpeta: guarda UN estilo por cada video, con el nombre del archivo,
// para elegir después con cuál editar.
export async function entrenarCarpeta({ carpeta, prefijo = '', dir, avisar = () => {}, max = 10 }) {
  const videos = (await readdir(carpeta)).filter((f) => EXT.has(extname(f).toLowerCase()) && !f.startsWith('.')).sort().slice(0, max)
  if (!videos.length) throw new Error(`no hay videos (mp4, mov, m4v, webm) en ${carpeta}`)
  const creados = []
  for (const [i, f] of videos.entries()) {
    await avisar(`Estudiando ${i + 1}/${videos.length}: ${f}`)
    try {
      const e = await medirEstilo({ video: resolve(carpeta, f), dir: resolve(dir, `v${i}`) })
      const base = f.slice(0, f.length - extname(f).length).replace(/[_-]+/g, ' ').trim()
      e.nombre = [prefijo, base].filter(Boolean).join(' · ').slice(0, 40)
      creados.push(guardar({ ...e, fuente: resolve(carpeta, f) }))
    } catch (err) {
      await avisar(`Salté ${f}: ${err.message.slice(0, 120)}`)
    }
  }
  if (!creados.length) throw new Error('no pude analizar ninguno de los videos')
  return creados
}
