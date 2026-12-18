import { createWriteStream, existsSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { spawn } from 'node:child_process'
import { basename, dirname, resolve } from 'node:path'

function ytdlp(args) {
  return new Promise((ok, fail) => {
    const p = spawn('yt-dlp', args)
    let err = ''
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => (c === 0 ? ok() : fail(new Error(err.trim().split('\n').filter(Boolean).pop() ?? `yt-dlp salió con ${c}`))))
  })
}

// Baja un video de un link (Google Drive, Dropbox, YouTube, Instagram, enlace directo) al archivo `destino` (.mp4),
// en la mejor calidad disponible (sin recortar la resolución).
export async function bajarVideo(url, destino) {
  const base = destino.replace(/\.mp4$/, '')
  const carpeta = dirname(destino)
  const limpiar = () => readdirSync(carpeta).filter((f) => f.startsWith(`${basename(base)}.`)).forEach((f) => rmSync(resolve(carpeta, f), { force: true }))
  const cookies = process.env.YTDLP_COOKIES_BROWSER ? ['--cookies-from-browser', process.env.YTDLP_COOKIES_BROWSER] : []
  let motivo
  try {
    await ytdlp([...cookies, '-f', 'bv*+ba/b', '--merge-output-format', 'mp4', '--no-playlist', '--no-part', '-o', `${base}.%(ext)s`, url])
    const f = readdirSync(carpeta).find((x) => x.startsWith(`${basename(base)}.`) && !x.endsWith('.part'))
    if (f) {
      if (resolve(carpeta, f) !== destino) renameSync(resolve(carpeta, f), destino)
      return destino
    }
  } catch (e) {
    motivo = e.message
    limpiar()
  }

  // enlace directo (o Dropbox con ?dl=1)
  const directa = url.replace(/(dropbox\.com\/.*)[?&]dl=0/, '$1?dl=1')
  const r = await fetch(directa, { redirect: 'follow' }).catch(() => null)
  const tipo = r?.headers.get('content-type') ?? ''
  if (r?.ok && !tipo.includes('text/html')) {
    await pipeline(Readable.fromWeb(r.body), createWriteStream(destino))
    return destino
  }
  const drive = /drive\.google\.com|docs\.google\.com/.test(url)
  throw new Error(
    drive
      ? 'No pude bajar ese video de Drive. Revisa que esté compartido como «Cualquier persona con el enlace» (Compartir → Acceso general).'
      : /instagram/i.test(url)
        ? 'Instagram no me dejó bajar ese video (pide sesión o es privado).'
        : `No pude bajar el link${motivo ? `: ${motivo.slice(0, 160)}` : ''}. Si es un video tuyo, súbelo a Google Drive o Dropbox con enlace público y pégamelo.`,
  )
}

export const existe = (ruta) => existsSync(ruta)
