import { spawn } from 'node:child_process'
import { mkdir, readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { renderOverlay } from './overlay.js'

const MAX_CELDAS = 6
const ANCHO_CELDA = 400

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

const par = (n) => Math.max(2, Math.round(n / 2) * 2)
const PRIORIDAD = { imagen: 0, cifra: 1, barras: 1, 'señalar': 1, frase: 1, lista: 1, clave: 2, tercio: 2, titulo: 3 }

// Autorrevisión: compone cada gráfico/foto sobre su fotograma real (en pequeño) y deja que Claude detecte
// lo que tapa una cara, se corta, no se lee o no tiene relación con lo que se dice. Corrige sobre los mismos items.
export async function revisarVisual({ items, estilo, W, H, fps, duracion, entrada, orig, dir, dicho, avisar = () => {} }) {
  const objetivos = items
    .filter((it) => it.tipo !== 'subtitulo')
    .sort((a, b) => (PRIORIDAD[a.tipo] ?? 4) - (PRIORIDAD[b.tipo] ?? 4) || a.t0 - b.t0)
    .slice(0, MAX_CELDAS)
    .sort((a, b) => a.t0 - b.t0)
  if (!objetivos.length) return []
  await avisar('Revisando cómo quedan los gráficos sobre tu imagen…')

  const carpeta = resolve(dir, 'revision')
  await rm(carpeta, { recursive: true, force: true })
  await mkdir(carpeta, { recursive: true })
  const k = ANCHO_CELDA / W
  const pW = par(W * k)
  const pH = par(H * k)
  const celdas = []
  for (const [i, it] of objetivos.entries()) {
    const tm = Math.min(duracion - 0.05, it.t0 + Math.min(1.2, (it.t1 - it.t0) * 0.6))
    const base = resolve(carpeta, `base${i}.png`)
    await correr('ffmpeg', ['-v', 'error', '-y', '-ss', orig(tm).toFixed(3), '-i', entrada, '-frames:v', '1', '-vf', `scale=${pW}:${pH}`, base])
    // la capa se renderiza en pequeño y solo en ese cuadro, con todos los elementos que coinciden en ese instante
    const activos = items.filter((q) => q.t0 <= tm && q.t1 > tm)
    const sub = `ov${i}`
    await renderOverlay({ items: activos, estilo, ancho: pW, alto: pH, fps, segundos: duracion, dir: carpeta, cuadro: Math.round(tm * fps), carpeta: sub })
    const png = (await readdir(resolve(carpeta, sub))).find((f) => f.endsWith('.png'))
    const hoja = resolve(carpeta, `celda${i}.png`)
    await correr('ffmpeg', ['-v', 'error', '-y', '-i', base, '-i', resolve(carpeta, sub, png), '-filter_complex', '[0:v][1:v]overlay=format=auto', '-frames:v', '1', hoja])
    celdas.push({ n: i + 1, it, tm })
  }
  const cols = Math.min(3, celdas.length)
  await correr('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', resolve(carpeta, 'celda%d.png'), '-vf', `tile=${cols}x${Math.ceil(celdas.length / cols)}`, '-frames:v', '1', resolve(carpeta, 'revision.png')])

  const descr = celdas.map((c) => `Celda ${c.n} (t=${c.tm.toFixed(1)} s): ${c.it.tipo}${c.it.modo ? ' ' + c.it.modo : ''} «${c.it.texto ?? (c.it.items ?? []).join(' / ') ?? ''}» y=${c.it.y ?? '-'} lado=${c.it.lado ?? '-'}. Se dice en ese momento: «${dicho(c.tm)}»`).join('\n')
  const prompt = `Eres el control de calidad de una edición de video. Abre revision.png (Read): es una cuadrícula de ${cols} columnas, de izquierda a derecha y de arriba abajo; cada celda es un fotograma real con su gráfico, foto o título ya puestos. Las celdas:
${descr}

Revisa CADA celda y marca un problema SOLO si es real:
- el gráfico, foto o título tapa la cara, las manos o el objeto que se está mostrando;
- el texto no se lee (poco contraste con el fondo) o se sale/corta en los bordes;
- se superpone con los subtítulos u otro elemento de forma fea;
- la foto no tiene relación con lo que se dice en ese momento, o se ve de baja calidad o rara.
Para cada problema propón la corrección: mover ("y" 0.12-0.6 = altura, "lado" izq|centro|der) o quitar el elemento. Prefiere mover antes que quitar; quita una foto solo si no tiene relación o se ve mal.
Devuelve SOLO un JSON: {"revision":[{"celda":1,"problema":"…","accion":{"y":0.2,"lado":"izq"}}, {"celda":3,"problema":"…","accion":{"quitar":true}}]}. Si todo está bien: {"revision":[]}.`
  const salida = await correr('claude', ['-p', prompt, '--model', 'opus', '--allowedTools', 'Read', '--add-dir', carpeta, '--output-format', 'text'], { cwd: carpeta, timeout: 240_000 })
  const json = JSON.parse(salida.slice(salida.indexOf('{'), salida.lastIndexOf('}') + 1))
  const cambios = []
  for (const r of json.revision ?? []) {
    const c = celdas[Number(r.celda) - 1]
    if (!c || !r.accion) continue
    if (r.accion.quitar) {
      items.splice(items.indexOf(c.it), 1)
      cambios.push(`quité ${c.it.tipo}: ${String(r.problema ?? '').slice(0, 90)}`)
      continue
    }
    const y = Number(r.accion.y)
    if (Number.isFinite(y)) c.it.y = Math.min(0.6, Math.max(0.12, y))
    if (['izq', 'der', 'centro'].includes(r.accion.lado)) c.it.lado = r.accion.lado
    cambios.push(`moví ${c.it.tipo}: ${String(r.problema ?? '').slice(0, 90)}`)
  }
  return cambios
}
