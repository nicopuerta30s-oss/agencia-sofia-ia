// Pega los gráficos (capas PNG con transparencia) sobre TU video original SIN tocarlo: misma imagen HDR (HLG 10 bits), sin filtros de color ni limpieza.
// Lo único que cambia en tu video son los zooms de énfasis (recorte suave de la propia imagen); el resto de los píxeles son los de la grabación.
// Uso desde generar.js (guion.capas = true, guion.base_hdr = ruta del original) o suelto: node componer-hdr.mjs <carpeta> [inicio,fin]
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync, copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const correr = (cmd, args) => new Promise((ok, fail) => {
  const p = spawn(cmd, args)
  let err = ''
  p.stderr.on('data', (d) => (err += d))
  p.on('close', (c) => (c === 0 ? ok() : fail(new Error(`${cmd}: ${err.slice(-600)}`))))
})

const cortesVideo = (cortes) => {
  const keep = []
  let a = 0
  for (const [c0, c1] of cortes) { keep.push([a, c0]); a = c1 }
  keep.push([a, 9999])
  return `${keep.map(([x, y], i) => `[0:v]trim=start=${x}:end=${y},setpts=PTS-STARTPTS[t${i}]`).join(';')};${keep.map((_, i) => `[t${i}]`).join('')}concat=n=${keep.length}:v=1:a=0[cc]`
}

const FACTOR = 0.75 // los zooms se suavizan: 1.14 → 1.105; así se pierde menos nitidez al recortar
const ease = (P) => `if(lt(${P},0.5),4*${P}*${P}*${P},1-pow(2-2*${P},3)/2)`

export async function componerHdr({ guion, carpeta, props, capas, audio, final, total, run = correr, rango = null }) {
  const base = resolve(carpeta, guion.base_hdr)
  const { hitos, zooms } = await import(`./tiempos-${guion.escenas}.js`)
  const h = hitos(props.frases, props.grupos)[0].h
  const pts = zooms(h, guion).map(([t, z, d]) => [t, 1 + (z - 1) * (guion.zoom_factor ?? FACTOR), d ?? 0.22])
  let z = `${pts[0][1].toFixed(4)}`
  for (let i = 1; i < pts.length; i++) {
    const d = pts[i][1] - pts[i - 1][1]
    if (Math.abs(d) < 1e-6) continue
    const P = `clip((it-${pts[i][0].toFixed(3)})/${pts[i][2].toFixed(3)},0,1)`
    z += `${d >= 0 ? '+' : '-'}${Math.abs(d).toFixed(4)}*(${ease(P)})`
  }
  const dur = rango ? rango[1] - rango[0] : total
  const graf = guion.brillo_graficos ?? 0.78
  const cortes = guion.cortes ?? []
  const hay = cortes.length > 0
  const pl = guion.plano // { tipo: 'cuadro', x0, y, lado, fade: [arriba, abajo], oscurece } → video horizontal: recorte cuadrado a tamaño real (sin escalar) sobre fondo del mismo video desenfocado
  const base0 = pl?.tipo === 'bloque'
    ? (() => {
        // 9:16 con la cara en un bloque (recorte x0,w × alto completo → escala a ancho 1080) puesto a `offY` sobre un fondo oscuro; los gráficos oscurecen las costuras
        const Wc = pl.w ?? 864, Hc = pl.h ?? 1080, cy = pl.cy ?? 0.4, W9 = guion.ancho ?? 1080, H9 = guion.alto ?? 1920, Hb = Math.round(Hc * W9 / Wc)
        return [
          `[0:v]tpad=stop_mode=clone:stop_duration=2,crop=${Wc}:${Hc}:${pl.x0}:${pl.y0 ?? 0},scale=${W9}:${Hb}:flags=lanczos,unsharp=5:5:0.5:5:5:0,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih*${cy}-(ih/zoom*${cy})':d=1:s=${W9}x${Hb}:fps=30,format=yuv420p10le[sq]`,
          `color=c=0x08060d:s=${W9}x${H9}:r=30,format=yuv420p10le[bgf]`,
          `[bgf][sq]overlay=0:${pl.offY ?? 0}:format=yuv420p10:shortest=1,format=yuv420p10le[base]`,
        ].join(';')
      })()
    : pl?.tipo === 'telefono'
    ? (() => {
        // tu cara en una ventana vertical (celular) de pw×ph puesta en (offX, offY) sobre fondo del mismo color que el papel de los gráficos
        const Wc = pl.w ?? 675, Hc = pl.h ?? 1080, cy = pl.cy ?? 0.4, pw = pl.pw ?? 480, ph = pl.ph ?? 768, W9 = guion.ancho ?? 1080, H9 = guion.alto ?? 1920
        return [
          `[0:v]tpad=stop_mode=clone:stop_duration=2,crop=${Wc}:${Hc}:${pl.x0}:${pl.y0 ?? 0},scale=${pw}:${ph}:flags=lanczos,unsharp=5:5:0.4:5:5:0,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih*${cy}-(ih/zoom*${cy})':d=1:s=${pw}x${ph}:fps=30,format=yuv420p10le[sq]`,
          `color=c=${pl.bg ?? '0xe9e2d2'}:s=${W9}x${H9}:r=30,format=yuv420p10le[bgf]`,
          `[bgf][sq]overlay=${pl.offX ?? 300}:${pl.offY ?? 470}:format=yuv420p10:shortest=1,format=yuv420p10le[base]`,
        ].join(';')
      })()
    : pl?.tipo === 'vertical'
    ? (() => {
        // 9:16 a pantalla completa: recorte vertical de tu video horizontal (alto completo), escalado con lanczos y un poco de nitidez; zoom de énfasis sobre ese recorte
        const Wc = pl.w ?? 608, Hc = pl.h ?? 1080, cy = pl.cy ?? 0.4, W9 = guion.ancho ?? 1080, H9 = guion.alto ?? 1920
        return `[0:v]tpad=stop_mode=clone:stop_duration=2,crop=${Wc}:${Hc}:${pl.x0}:${pl.y0 ?? 0},scale=${W9}:${H9}:flags=lanczos,unsharp=5:5:0.55:5:5:0,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih*${cy}-(ih/zoom*${cy})':d=1:s=${W9}x${H9}:fps=30,format=yuv420p10le[base]`
      })()
    : pl?.tipo === 'franja'
    ? (() => {
        const Wf = pl.w ?? 1080, Hf = pl.h ?? 760, cy = pl.cy ?? 0.42
        return [
          `[0:v]tpad=stop_mode=clone:stop_duration=${Math.ceil(total) + 2},crop=${Wf}:${Hf}:${pl.x0}:${pl.y0},zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih*${cy}-(ih/zoom*${cy})':d=1:s=${Wf}x${Hf}:fps=30,format=yuv420p10le[sq]`,
          `color=c=0x0a0a0f:s=${guion.ancho ?? 1080}x${guion.alto ?? 1920}:r=30,format=yuv420p10le[bgf]`,
          `[bgf][sq]overlay=0:0:format=yuv420p10:shortest=1,format=yuv420p10le[base]`,
        ].join(';')
      })()
    : pl?.tipo === 'cuadro'
    ? (() => {
        const L = pl.lado ?? 1080, [fa, fb] = pl.fade ?? [150, 100], osc = pl.oscurece ?? 0.88, cy = pl.cy ?? 0.58
        return [
          ...(cortes.length ? [cortesVideo(cortes), `[cc]tpad=stop_mode=clone:stop_duration=2,split=2[b0][c0]`] : [`[0:v]tpad=stop_mode=clone:stop_duration=2,split=2[b0][c0]`]),
          `[b0]scale=-2:1920:flags=bicubic,crop=1080:1920:${pl.bgx ?? 1006}:0,gblur=sigma=46:steps=3,lutyuv=y='val*${osc}'[bg]`,
          `[c0]crop=${L}:${L}:${pl.x0}:0,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih*${cy}-(ih/zoom*${cy})':d=1:s=${L}x${L}:fps=30,format=yuv420p10le[sq]`,
          `color=c=white:s=${L}x${L},format=gray,geq=lum='clip(min(Y/${fa},(${L}-Y)/${fb})*255,0,255)',loop=loop=-1:size=1,fps=30[mk]`,
          `[sq]format=yuva420p10le[sqa];[sqa][mk]alphamerge[sqm]`,
          `[bg]fps=30,format=yuv420p10le[bgf];[bgf][sqm]overlay=0:${pl.y}:format=yuv420p10:shortest=1,format=yuv420p10le[base]`,
        ].join(';')
      })()
    : pl?.tipo === 'horizontal'
      ? (() => {
          // video horizontal a pantalla completa y a tamaño real; los saltos de edición (cortes) se hacen sobre la propia grabación
          const keep = []
          let a = 0
          for (const [c0, c1] of cortes) { keep.push([a, c0]); a = c1 }
          keep.push([a, 9999])
          const trozos = keep.map(([x, y], i) => `[0:v]trim=start=${x}:end=${y},setpts=PTS-STARTPTS[t${i}]`).join(';')
          const cat = `${keep.map((_, i) => `[t${i}]`).join('')}concat=n=${keep.length}:v=1:a=0,tpad=stop_mode=clone:stop_duration=2[cc]`
          const W = pl.w ?? 1920, Hh = pl.h ?? 1080, fx = pl.fx ?? 0.45, fy = pl.fy ?? 0.5
          return `${trozos};${cat};[cc]zoompan=z='${z}':x='iw*${fx}-(iw/zoom*${fx})':y='ih*${fy}-(ih/zoom*${fy})':d=1:s=${W}x${Hh}:fps=30,format=yuv420p10le[base]`
        })()
      : `[0:v]tpad=stop_mode=clone:stop_duration=2,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='(ih-ih/zoom)*0.68':d=1:s=1080x1920:fps=30,format=yuv420p10le[base]`
  const filtro = [
    base0,
    `[1:v]format=rgba,lutrgb=r='val*${graf}':g='val*${graf}':b='val*${graf}',scale=out_color_matrix=bt2020nc:out_range=tv:flags=bicubic+accurate_rnd,format=yuva444p10le[ov]`,
    `[base][ov]overlay=format=yuv420p10:eof_action=pass,format=yuv420p10le,trim=duration=${dur.toFixed(3)},setpts=PTS-STARTPTS[v]`,
  ].join(';')
  const guionFiltro = resolve(carpeta, 'build', 'filtro-hdr.txt')
  writeFileSync(guionFiltro, filtro)
  const ini = rango ? ['-ss', String(rango[0])] : []
  const args = ['-y', '-v', 'error', ...ini, '-i', base, ...ini, '-framerate', '30', '-start_number', '0', '-i', resolve(capas, `element-%0${(readdirSync(capas).find((f) => /^element-\d+\.png$/.test(f)) ?? 'element-0000.png').match(/\d+/)[0].length}d.png`), ...ini, '-i', audio,
    '-/filter_complex', guionFiltro, '-map', '[v]', '-map', '2:a', '-t', String(dur),
    '-c:v', 'libx265', '-preset', 'medium', '-crf', String(guion.crf_hdr ?? 12), '-pix_fmt', 'yuv420p10le', '-tag:v', 'hvc1',
    '-x265-params', 'colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited:log-level=error',
    '-color_primaries', 'bt2020', '-color_trc', 'arib-std-b67', '-colorspace', 'bt2020nc', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', final]
  await run('ffmpeg', args)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const carpeta = resolve(process.argv[2])
  const guion = JSON.parse(readFileSync(resolve(carpeta, 'guion.json'), 'utf8'))
  const props = JSON.parse(readFileSync(resolve(carpeta, 'build', 'props.json'), 'utf8'))
  const rango = process.argv[3] ? process.argv[3].split(',').map(Number) : null
  const salida = resolve(carpeta, rango ? 'prueba-hdr.mp4' : 'final-hdr.mp4')
  await componerHdr({ guion, carpeta, props, capas: resolve(carpeta, 'build', 'capas'), audio: resolve(carpeta, 'build', 'audio.wav'), final: salida, total: props.frames / props.fps, rango })
  console.log('LISTO →', salida)
}
