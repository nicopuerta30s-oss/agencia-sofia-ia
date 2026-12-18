// Prueba local sin Telegram: node src/probar.js <video> <salida.mp4>
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { procesar } from './procesar.js'

const [entrada, salida] = process.argv.slice(2).map((p) => resolve(p))
const dir = resolve(import.meta.dirname, '..', 'work', `prueba-${Date.now()}`)
mkdirSync(dir, { recursive: true })
const r = await procesar({ entrada, salida, dir, estiloId: process.env.ESTILO, avisar: (m) => console.log('·', m) })
console.log(JSON.stringify({ resumen: r.resumen, origen: r.plan.origen, palabras: r.palabras, crf: r.crf }, null, 2))
console.log(JSON.stringify(r.plan, null, 1))
