import { copyFileSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { calcularCortes, detectarSilencios, frasesARemover, remapear } from './cortes.js'
import { editarConPlan, medir } from './edit.js'
import { activo, aplicar, leer } from './estilos.js'
import { dirigir } from './direccion.js'
import { planear } from './plan.js'
import { tieneAudio, transcribir } from './transcribe.js'

const RECETA = resolve(import.meta.dirname, 'recipe.json')
const SALIDAS = resolve(import.meta.dirname, '..', 'salidas')

const tipoActual = (prep) => {
  const st = prep.receta.subtitulos.estilo
  return { fija: Boolean(st.tipografia_fija), fuente: st.fuente ?? 'helvetica', fuente_titulo: st.fuente_titulo ?? st.fuente ?? 'helvetica', animacion: st.animacion ?? 'suave', animacion_titulo: st.animacion_titulo ?? 'mascara' }
}

// Recalcula los cortes y la línea de tiempo (se usa al preparar y cuando pides cambiarlos).
export async function cortar(prep, avisar = () => {}) {
  const { receta, palabrasOrig, info } = prep
  prep.cortes = null
  prep.palabras = palabrasOrig
  prep.duracion = info.segundos
  const activos = receta.efectos.cortes !== false && palabrasOrig.length
  if (activos) {
    if (receta.cortes?.repetidos !== false && !prep.quitar) {
      await avisar('Buscando tomas repetidas y silencios…')
      prep.quitar = await frasesARemover(palabrasOrig, info.segundos).catch(() => [])
    }
    const quitar = receta.cortes?.repetidos !== false ? (prep.quitar ?? []) : []
    prep.silencios ??= await detectarSilencios(prep.entrada, info.segundos).catch(() => [])
    const c = calcularCortes(palabrasOrig, info.segundos, { umbral: receta.cortes?.umbral_pausa ?? 0.5, quitar, silencios: prep.silencios })
    if (c) {
      prep.cortes = c
      prep.palabras = remapear(palabrasOrig, c.segmentos)
      prep.duracion = c.duracion
    }
  }
  await avisar('Mirando el video y leyendo lo que dices para dirigir la edición…')
  prep.plan = await dirigir({ palabras: prep.palabras, duracion: prep.duracion, estilo: prep.estilo, entrada: prep.entrada, cortes: prep.cortes, dir: prep.dir, info, cache: prep.hojas, tipo: tipoActual(prep) })
    .catch(async (e) => {
      console.error('dirección visual falló, uso solo la transcripción →', e.message)
      await avisar('No pude ver el video con detalle; planeo solo con lo que dices.')
      return planear(prep.palabras, prep.duracion, prep.estilo)
    })
  // lo que el director eligió de tipografía/animación pasa a la receta (salvo que el estilo o tú la hayan fijado)
  const st = prep.receta.subtitulos.estilo
  if (prep.plan.tipografia && !st.tipografia_fija) Object.assign(st, prep.plan.tipografia)
  return prep
}

// Fase 1: transcribe, corta y planea. NO renderiza (para poder mostrarte el plan y que lo apruebes).
export async function preparar({ entrada, dir, avisar = () => {}, estiloId, base = null }) {
  const estilo = estiloId === undefined ? activo() : estiloId ? leer(estiloId) : null
  const receta = aplicar(JSON.parse(readFileSync(RECETA, 'utf8')), estilo)
  // `base` = otra preparación del MISMO video: se reutiliza la transcripción, los silencios y las hojas de fotogramas
  const info = base?.info ?? (await medir(entrada))
  let palabrasOrig = base?.palabrasOrig ?? []
  if (!base && (await tieneAudio(entrada))) {
    await avisar('Transcribiendo el audio…')
    palabrasOrig = await transcribir(entrada, dir)
  }
  const prep = { entrada, dir, receta, estilo, info, palabrasOrig, quitar: base?.quitar ?? null, silencios: base?.silencios, hojas: base?.hojas ?? {} }
  return cortar(prep, avisar)
}

// Fase 2: renderiza con la mejor calidad. Si no cabe en los 50 MB de Telegram, guarda la completa en salidas/
// y prepara además una versión que sí cabe.
export async function renderizar(prep, { salida, avisar = () => {}, nombre = 'editado', sinLimite = false }) {
  const { entrada, dir, receta, palabras, plan, cortes } = prep
  const max = sinLimite ? Infinity : receta.calidad.max_mb
  let crf = receta.calidad.crf
  const revision = {}
  const hacer = () => editarConPlan({ entrada, salida, dir, receta, palabras, plan, cortes, crf, revision, avisar })
  await avisar('Renderizando en calidad completa…')
  let r = await hacer()
  let completa = null
  if (statSync(salida).size > max * 1048576) {
    completa = resolve(SALIDAS, `${nombre}-${Date.now()}.mp4`)
    copyFileSync(salida, completa)
    await avisar('Pesa más de 50 MB: guardé la versión completa y preparo una más liviana para Telegram…')
    while (statSync(salida).size > max * 1048576 && crf < 34) {
      crf += 3
      r = await hacer()
    }
  }
  return { ...r, revision: revision.cambios ?? [], plan, estilo: prep.estilo?.nombre ?? null, palabras: palabras.length, crf, enviarComo: receta.calidad.enviar_como, completa }
}

// Flujo de un solo paso (pruebas locales).
export async function procesar({ entrada, salida, dir, avisar = () => {}, estiloId }) {
  const prep = await preparar({ entrada, dir, avisar, estiloId })
  return renderizar(prep, { salida, avisar })
}
