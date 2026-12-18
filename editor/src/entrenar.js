// Entrena un estilo con una carpeta de videos de referencia:
//   npm run entrenar -- <carpeta> "Nombre del estilo"
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { resumen } from './estilos.js'
import { entrenarCarpeta } from './referencia.js'

const [carpeta, prefijo = ''] = process.argv.slice(2)
if (!carpeta) {
  console.error('Uso: npm run entrenar -- <carpeta> ["Prefijo"]')
  process.exit(1)
}
const dir = resolve(import.meta.dirname, '..', 'work', `entreno-${Date.now()}`)
mkdirSync(dir, { recursive: true })
const es = await entrenarCarpeta({ carpeta: resolve(carpeta.replace(/^~/, process.env.HOME)), prefijo, dir, avisar: (m) => console.log('·', m) })
console.log(`\n${es.length} estilos guardados:\n\n${es.map(resumen).join('\n\n')}`)
