import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

export const DIR_MUSICA = resolve(import.meta.dirname, '..', 'assets', 'musica')
const EXT = /\.(mp3|m4a|wav|aac|flac|ogg)$/i

export function listarMusica() {
  mkdirSync(DIR_MUSICA, { recursive: true })
  return readdirSync(DIR_MUSICA).filter((f) => EXT.test(f) && !f.startsWith('.')).sort()
}

// Pista a usar: la que pida la receta o, si no, una según el largo del video (varía entre videos).
export function elegirMusica(receta, duracion) {
  const pistas = listarMusica()
  if (!pistas.length) return null
  const pedida = receta.musica?.archivo
  const f = pedida && pistas.includes(pedida) ? pedida : pistas[Math.floor(duracion) % pistas.length]
  return resolve(DIR_MUSICA, f)
}
export const hayMusica = () => existsSync(DIR_MUSICA) && listarMusica().length > 0
