import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const DIR = resolve(import.meta.dirname, '..', 'estilos')
const ACTIVO = resolve(DIR, 'activo.txt')
mkdirSync(DIR, { recursive: true })

const slug = (s) =>
  String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'estilo'

export function listar() {
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(resolve(DIR, f), 'utf8')))
    .sort((a, b) => a.creado.localeCompare(b.creado))
}

// Acepta el id o el nombre (sin importar mayúsculas ni tildes).
export function leer(id) {
  const ruta = resolve(DIR, `${slug(id)}.json`)
  if (existsSync(ruta)) return JSON.parse(readFileSync(ruta, 'utf8'))
  return listar().find((e) => slug(e.nombre) === slug(id)) ?? null
}

export function guardar(estilo) {
  let id = slug(estilo.nombre)
  for (let n = 2; leer(id); n++) id = `${slug(estilo.nombre)}-${n}`
  const completo = { ...estilo, id, creado: new Date().toISOString() }
  writeFileSync(resolve(DIR, `${id}.json`), JSON.stringify(completo, null, 2))
  return completo
}

export function renombrar(id, nombre) {
  const e = leer(id)
  if (!e) throw new Error(`no existe el estilo "${id}"`)
  const eraActivo = activo()?.id === e.id
  unlinkSync(resolve(DIR, `${e.id}.json`))
  const nuevo = guardar({ ...e, nombre: nombre.trim().slice(0, 40), creado: undefined })
  writeFileSync(resolve(DIR, `${nuevo.id}.json`), JSON.stringify({ ...nuevo, creado: e.creado }, null, 2))
  if (eraActivo) writeFileSync(ACTIVO, nuevo.id)
  return { ...nuevo, creado: e.creado }
}

export function borrar(id) {
  const e = leer(id)
  if (!e) throw new Error(`no existe el estilo "${id}"`)
  unlinkSync(resolve(DIR, `${e.id}.json`))
  if (activo()?.id === e.id) writeFileSync(ACTIVO, '')
  return e
}

export function activo() {
  const id = existsSync(ACTIVO) ? readFileSync(ACTIVO, 'utf8').trim() : ''
  return id ? leer(id) : null
}

export function elegir(id) {
  if (!id || id === 'base') return writeFileSync(ACTIVO, ''), null
  const e = leer(id)
  if (!e) throw new Error(`no existe el estilo "${id}"`)
  writeFileSync(ACTIVO, e.id)
  return e
}

const mezclar = (a, b) => {
  const out = { ...a }
  for (const [k, v] of Object.entries(b ?? {})) out[k] = v && typeof v === 'object' && !Array.isArray(v) ? mezclar(a?.[k] ?? {}, v) : v
  return out
}

// Receta base + lo que cambia el estilo. La calidad, el formato y el color NO los toca ningún estilo.
export function aplicar(receta, estilo) {
  if (!estilo) return receta
  const { subtitulos, efectos } = estilo.receta ?? {}
  return mezclar(receta, { subtitulos, efectos })
}

export const resumen = (e) => {
  const s = e.receta?.subtitulos
  const st = s?.estilo
  const ef = e.receta?.efectos ?? {}
  const on = Object.entries(ef).filter(([, v]) => v).map(([k]) => k)
  return [
    `${e.nombre} (id: ${e.id})`,
    e.descripcion,
    s?.activos === false ? 'Subtítulos: no' : `Subtítulos: ${s?.palabras_por_bloque ?? '?'} palabras, ${st?.minusculas ? 'minúsculas' : 'normal'}, peso ${st?.peso ?? 'regular'}, tamaño ${st?.tamano ?? '?'}, altura ${st?.posicion_y ?? '?'}`,
    `Efectos: ${on.join(', ') || 'ninguno'}`,
    e.ritmo ? `Ritmo: zooms ${e.ritmo.zooms}, sonidos ${e.ritmo.sonidos}, transiciones ${e.ritmo.transiciones}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}
