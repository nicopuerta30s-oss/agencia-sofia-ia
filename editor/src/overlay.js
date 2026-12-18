import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { DIR_FUENTES } from './fuentes.js'
import { bundle } from '@remotion/bundler'
import { renderFrames, selectComposition } from '@remotion/renderer'

const ROOT = resolve(import.meta.dirname, '..')
const PUERTO = 3987 // propio de este bot: el 3000 lo suelen ocupar otras apps
let paquete // el bundle se arma una sola vez y se reutiliza entre videos

function servidor() {
  paquete ??= bundle({ entryPoint: resolve(ROOT, 'remotion/index.jsx'), outDir: resolve(ROOT, '.cache/remotion-bundle') })
  return paquete
}

// Renderiza la capa de motion graphics como secuencia PNG con transparencia.
// Devuelve el patrón de archivos para FFmpeg (ej. ".../element-%04d.png").
export async function renderOverlay({ items, estilo, ancho, alto, fps, segundos, dir, cuadro = null, carpeta = 'overlay' }) {
  const serveUrl = await servidor()
  // las fotos se sirven desde la carpeta public del bundle (staticFile)
  const pub = resolve(serveUrl, 'public')
  mkdirSync(pub, { recursive: true })
  const fu = resolve(pub, 'fuentes')
  mkdirSync(fu, { recursive: true })
  for (const f of readdirSync(DIR_FUENTES).filter((n) => n.endsWith('.ttf'))) {
    const dest = resolve(fu, f)
    if (!existsSync(dest) || statSync(dest).size !== statSync(resolve(DIR_FUENTES, f)).size) copyFileSync(resolve(DIR_FUENTES, f), dest)
  }
  items = items.map((it) => {
    if (!it.ruta) return it
    const nombre = `${Date.now().toString(36)}-${basename(it.ruta)}`
    copyFileSync(it.ruta, resolve(pub, nombre))
    return { ...it, archivo: nombre }
  })
  const inputProps = { items, estilo, ancho, alto, fps, frames: Math.ceil(segundos * fps) }
  const composition = await selectComposition({ serveUrl, id: 'Overlay', inputProps, port: PUERTO })
  const salida = resolve(dir, carpeta)
  await renderFrames({
    composition,
    serveUrl,
    inputProps,
    outputDir: salida,
    imageFormat: 'png',
    ...(cuadro === null ? {} : { frameRange: [cuadro, cuadro] }),
    port: PUERTO,
    logLevel: 'error',
    onStart: () => {},
    onFrameUpdate: () => {},
  })
  const primero = readdirSync(salida).filter((f) => f.endsWith('.png')).sort()[0]
  const dig = primero.match(/(\d+)\.png$/)[1].length
  return resolve(salida, `${primero.replace(/\d+\.png$/, '')}%0${dig}d.png`)
}
