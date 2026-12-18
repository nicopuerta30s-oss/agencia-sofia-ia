import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, extname, resolve } from 'node:path'

const DIR = resolve(import.meta.dirname, '..', 'assets', 'imagenes')
const INDICE = resolve(DIR, 'indice.json')
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp'])
mkdirSync(DIR, { recursive: true })

const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'imagen'

const leerIndice = () => (existsSync(INDICE) ? JSON.parse(readFileSync(INDICE, 'utf8')) : {})

// Biblioteca propia: fotos que Nicolás manda al bot (la descripción es el pie de foto o el nombre del archivo).
export function listarImagenes() {
  const idx = leerIndice()
  return readdirSync(DIR)
    .filter((f) => EXT.has(extname(f).toLowerCase()) && !f.startsWith('.'))
    .map((f) => ({ archivo: f, descripcion: idx[f] ?? basename(f, extname(f)).replace(/[-_]+/g, ' ') }))
}

export function guardarImagen(buffer, { descripcion = '', ext = '.jpg' } = {}) {
  const nombre = `${slug(descripcion || 'foto')}-${Date.now().toString(36)}${ext}`
  writeFileSync(resolve(DIR, nombre), buffer)
  if (descripcion) writeFileSync(INDICE, JSON.stringify({ ...leerIndice(), [nombre]: descripcion }, null, 1))
  return nombre
}

const UA = { 'User-Agent': 'Edicion30Bot/1.0 (video editing assistant; contact: owner)' }

async function bajar(url, destino) {
  const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(45_000) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  writeFileSync(destino, Buffer.from(await r.arrayBuffer()))
}

// Pexels (licencia libre, requiere PEXELS_API_KEY gratuita en .env)
async function pexels(consulta, vertical) {
  const key = process.env.PEXELS_API_KEY
  if (!key) return null
  const r = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(consulta)}&per_page=8&orientation=${vertical ? 'portrait' : 'landscape'}&size=large`, { headers: { Authorization: key }, signal: AbortSignal.timeout(20_000) })
  if (!r.ok) return null
  const f = (await r.json()).photos?.[0]
  return f ? { url: f.src.large2x ?? f.src.large, credito: `Pexels · ${f.photographer}` } : null
}

// Wikimedia Commons (sin llave): solo dominio público y CC0, para no arrastrar obligaciones de atribución.
async function commons(consulta) {
  const u = new URL('https://commons.wikimedia.org/w/api.php')
  for (const [k, v] of Object.entries({ action: 'query', generator: 'search', gsrnamespace: 6, gsrsearch: `${consulta} filetype:bitmap`, gsrlimit: 25, prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: 1600, format: 'json' })) u.searchParams.set(k, v)
  const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(20_000) })
  if (!r.ok) return null
  const paginas = Object.values((await r.json()).query?.pages ?? {}).sort((a, b) => a.index - b.index)
  for (const p of paginas) {
    const i = p.imageinfo?.[0]
    const lic = (i?.extmetadata?.LicenseShortName?.value ?? '').toLowerCase()
    if (!i || !/^(cc0|public domain|pd)/.test(lic) || !/jpeg|png|webp/.test(i.mime) || i.width < 1000 || i.height < 700) continue
    return { url: i.thumburl ?? i.url, credito: `Wikimedia Commons · ${p.title.replace(/^File:/, '')}` }
  }
  return null
}

function ajustar(origen, destino, maxLado) {
  return new Promise((ok, fail) => {
    const p = spawn('ffmpeg', ['-y', '-v', 'error', '-i', origen, '-vf', `scale='min(${maxLado},iw)':'min(${maxLado},ih)':force_original_aspect_ratio=decrease`, '-q:v', '3', destino])
    p.on('close', (c) => (c === 0 ? ok() : fail(new Error('no pude preparar la imagen'))))
  })
}

// Devuelve { ruta, credito } de una imagen lista para usar, o null si no hay ninguna buena.
export async function conseguirImagen({ archivo, consulta, vertical, dir, id }) {
  mkdirSync(dir, { recursive: true })
  const salida = resolve(dir, `img-${id}.jpg`)
  try {
    if (archivo && listarImagenes().some((i) => i.archivo === archivo)) {
      await ajustar(resolve(DIR, archivo), salida, 1800)
      return { ruta: salida, credito: 'biblioteca propia' }
    }
    if (!consulta) return null
    const f = (await pexels(consulta, vertical).catch(() => null)) ?? (await commons(consulta).catch(() => null))
    if (!f) return null
    const crudo = resolve(dir, `crudo-${id}`)
    await bajar(f.url, crudo)
    await ajustar(crudo, salida, 1800)
    return { ruta: salida, credito: f.credito }
  } catch (e) {
    console.error('imagen: no pude conseguirla →', e.message)
    return null
  }
}
