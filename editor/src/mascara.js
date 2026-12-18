import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const FUENTE = resolve(import.meta.dirname, 'mascara.swift')
const BIN = resolve(ROOT, '.cache', 'mascara')

function run(cmd, args) {
  return new Promise((ok, fail) => {
    const p = spawn(cmd, args)
    let out = ''
    let err = ''
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => (c === 0 ? ok(out) : fail(new Error(err.split('\n').slice(-6).join('\n') || `${cmd} salió con ${c}`))))
  })
}

// Compila (una sola vez) el programa que usa el recorte de personas de macOS.
async function asegurarBinario() {
  if (process.platform !== 'darwin') throw new Error('el recorte de personas solo existe en macOS')
  if (existsSync(BIN) && statSync(BIN).mtimeMs >= statSync(FUENTE).mtimeMs) return
  mkdirSync(resolve(ROOT, '.cache'), { recursive: true })
  await run('swiftc', ['-O', FUENTE, '-o', BIN])
}

// Texto «detrás» de la persona: el texto se pinta y se le borra la zona donde está la persona.
// Devuelve { patron } (secuencia PNG con alpha, desde t0) o null si no se puede o no hay persona clara.
export async function capaDetras({ entrada, prefijo, cadena, t0, t1, W, H, fps, dir, i, renderTexto }) {
  try {
    await asegurarBinario()
    const base = resolve(dir, `mask${i}`)
    const dEntrada = resolve(base, 'in')
    const dMascara = resolve(base, 'mask')
    const dFinal = resolve(base, 'final')
    for (const d of [dEntrada, dMascara, dFinal]) mkdirSync(d, { recursive: true })
    const n = Math.max(2, Math.ceil((t1 - t0) * fps))

    // 1) cuadros del video ya cortado y con zoom, solo de la ventana del título
    const ancho = W >= H ? 960 : 720
    await run('ffmpeg', ['-v', 'error', '-y', '-i', entrada, '-filter_complex', `${prefijo}${cadena},trim=start=${t0.toFixed(3)}:end=${(t1 + 0.1).toFixed(3)},setpts=PTS-STARTPTS,fps=${fps},scale=${ancho}:-2:flags=area,format=rgb24,tpad=stop_mode=clone:stop_duration=0.3[o]`, '-map', '[o]', '-frames:v', String(n), resolve(dEntrada, '%04d.png')])
    // 2) máscara de persona por cuadro
    const stats = JSON.parse(await run(BIN, [dEntrada, dMascara]))
    if (stats.frames < 2 || stats.cobertura < 0.05 || stats.cobertura > 0.92) return null // no hay una persona clara

    // 3) capa de texto de la ventana (Remotion) y recorte: alpha del texto × (1 − persona)
    const patronTexto = await renderTexto(resolve(base, 'texto'))
    await run('ffmpeg', [
      '-v', 'error', '-y',
      '-framerate', String(fps), '-i', patronTexto,
      '-framerate', String(fps), '-i', resolve(dMascara, '%04d.png'),
      '-filter_complex', `[0:v]format=rgba,split[t1][t2];[t1]format=rgb24[tc];[t2]alphaextract,format=gray[ta];[1:v]scale=${W}:${H}:flags=bicubic,gblur=sigma=1.6,format=gray,negate[inv];[ta][inv]blend=all_mode=multiply[na];[tc][na]alphamerge,format=rgba[o]`,
      '-map', '[o]', '-frames:v', String(n), resolve(dFinal, '%04d.png'),
    ])
    return { patron: resolve(dFinal, '%04d.png'), t0, cobertura: stats.cobertura }
  } catch (e) {
    console.error('texto detrás: usando título normal →', e.message.slice(0, 200))
    return null
  }
}
