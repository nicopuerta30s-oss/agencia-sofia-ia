import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { networkInterfaces } from 'node:os'
import { basename, resolve } from 'node:path'
import { randomBytes } from 'node:crypto'

const DIR = resolve(import.meta.dirname, '..', 'salidas')
const PUERTO = 3988 // propio de este bot (el 3000 y el 3987 ya tienen dueño)
mkdirSync(DIR, { recursive: true })
const rutaToken = resolve(DIR, '.token')
if (!existsSync(rutaToken)) writeFileSync(rutaToken, randomBytes(18).toString('hex'))
const TOKEN = readFileSync(rutaToken, 'utf8').trim()

// Sirve solo la carpeta salidas/, dentro de tu red Wi-Fi y con una clave larga en la dirección.
export function iniciarServidorSalidas() {
  const srv = createServer((req, res) => {
    const partes = decodeURIComponent((req.url ?? '').split('?')[0]).split('/').filter(Boolean)
    if (partes.length !== 2 || partes[0] !== TOKEN) return res.writeHead(404).end()
    const ruta = resolve(DIR, basename(partes[1]))
    if (!existsSync(ruta) || !statSync(ruta).isFile()) return res.writeHead(404).end()
    const total = statSync(ruta).size
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '')
    const ini = m?.[1] ? Number(m[1]) : 0
    const fin = m?.[2] ? Math.min(Number(m[2]), total - 1) : total - 1
    res.writeHead(m ? 206 : 200, {
      'content-type': 'video/mp4',
      'accept-ranges': 'bytes',
      'content-length': fin - ini + 1,
      ...(m ? { 'content-range': `bytes ${ini}-${fin}/${total}` } : {}),
    })
    createReadStream(ruta, { start: ini, end: fin }).pipe(res)
  })
  srv.on('error', (e) => console.error('servidor de salidas:', e.message))
  srv.listen(PUERTO, '0.0.0.0')
}

export function linkSalida(archivo) {
  const ip = Object.values(networkInterfaces()).flat().find((i) => i && i.family === 'IPv4' && !i.internal)?.address ?? 'localhost'
  return `http://${ip}:${PUERTO}/${TOKEN}/${encodeURIComponent(basename(archivo))}`
}
