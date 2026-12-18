import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { guardar, listar } from './estilos.js'

// Modos de edición incluidos: sirven sin necesidad de ninguna referencia.
const MODOS = [
  {
    modo: 'sobrio',
    nombre: 'Sobrio',
    descripcion: 'Limpio y elegante: subtítulos finos en minúsculas, zooms suaves muy espaciados, casi sin sonido.',
    estilo: { peso: 'regular', minusculas: true, color: [255, 255, 255], tamano: 0.064, posicion_y: 0.68, tamano_titulo: 0.12, posicion_titulo: 0.3, sombra: 200, fuente: 'helvetica', fuente_titulo: 'helvetica', animacion: 'suave', animacion_titulo: 'mascara', tipografia_fija: true },
    palabras: 3,
    efectos: { zooms: true, sonidos: true, transiciones: false, titulos: true, graficos: true, cortes: true, musica: false },
    ritmo: { zooms: 'pocos', fuerza_zoom: 1.08, sonidos: 'pocos', transiciones: 'ninguna' },
    guia: 'Sobrio y con intención. Zooms suaves solo en las ideas centrales, pocos sonidos discretos, sin transiciones. Títulos de una palabra solo si aportan. Gráficos (cifra, palabra clave) muy pocos y solo cuando el contenido los pide.',
  },
  {
    modo: 'dinamico',
    nombre: 'Dinámico',
    descripcion: 'Más ritmo: subtítulos en negrita de 2 palabras, zooms frecuentes, sonidos y transiciones suaves.',
    estilo: { peso: 'bold', minusculas: true, color: [255, 255, 255], tamano: 0.07, posicion_y: 0.62, tamano_titulo: 0.13, posicion_titulo: 0.28, sombra: 220, fuente: 'montserrat', fuente_titulo: 'montserrat', animacion: 'karaoke', animacion_titulo: 'escala' },
    palabras: 3,
    efectos: { zooms: true, sonidos: true, transiciones: true, titulos: true, graficos: true, cortes: true, musica: true },
    ritmo: { zooms: 'muchos', fuerza_zoom: 1.12, sonidos: 'medios', transiciones: 'medias' },
    guia: 'Ritmo marcado y energético. Un zoom en cada afirmación fuerte, sonidos que refuercen cifras y giros, transiciones rápidas al cambiar de tema. Siempre respetando el aire entre efectos; nada agresivo.',
  },
  {
    modo: 'impacto',
    nombre: 'Impacto',
    descripcion: 'Estilo redes: palabras grandes en negrita y mayúsculas, 1-2 por bloque, zoom fuerte y sonidos marcados.',
    estilo: { peso: 'bold', minusculas: false, color: [255, 255, 255], tamano: 0.092, posicion_y: 0.58, tamano_titulo: 0.15, posicion_titulo: 0.26, sombra: 240, fuente: 'anton', fuente_titulo: 'anton', animacion: 'palabra', animacion_titulo: 'escala' },
    palabras: 1,
    efectos: { zooms: true, sonidos: true, transiciones: true, titulos: true, graficos: true, cortes: true, musica: true, texto_detras: true },
    ritmo: { zooms: 'muchos', fuerza_zoom: 1.15, sonidos: 'muchos', transiciones: 'medias' },
    guia: 'Máximo impacto sin perder limpieza. Una palabra por bloque, énfasis en las palabras clave, zoom fuerte en cada idea importante, sonidos hit/pop en cifras y afirmaciones, transiciones con whoosh en cada cambio de tema.',
  },
  {
    modo: 'solo',
    nombre: 'Solo subtítulos',
    descripcion: 'Sin efectos: únicamente subtítulos limpios sincronizados. El video queda tal cual.',
    estilo: { peso: 'regular', minusculas: true, color: [255, 255, 255], tamano: 0.064, posicion_y: 0.7, tamano_titulo: 0.12, posicion_titulo: 0.3, sombra: 200, fuente: 'helvetica', fuente_titulo: 'helvetica', animacion: 'suave', animacion_titulo: 'mascara', tipografia_fija: true },
    palabras: 3,
    efectos: { zooms: false, sonidos: false, transiciones: false, titulos: false, graficos: false, imagenes: false, cortes: false, musica: false },
    ritmo: { zooms: 'ninguno', fuerza_zoom: 1.05, sonidos: 'ninguno', transiciones: 'ninguna' },
    guia: 'Solo subtítulos. Sin zooms, sonidos, transiciones ni títulos.',
  },
  {
    modo: 'editorial',
    nombre: 'Editorial',
    descripcion: 'Elegante y con aire: letra Inter, títulos en serif Playfair que se descubren con un barrido, subtítulos que suben desde un corte.',
    estilo: { peso: 'medium', minusculas: false, color: [255, 255, 255], tamano: 0.058, posicion_y: 0.7, tamano_titulo: 0.11, posicion_titulo: 0.3, sombra: 190, fuente: 'inter', fuente_titulo: 'playfair', animacion: 'mascara', animacion_titulo: 'barrido' },
    palabras: 4,
    efectos: { zooms: true, sonidos: true, transiciones: false, titulos: true, graficos: true, cortes: true, musica: false },
    ritmo: { zooms: 'pocos', fuerza_zoom: 1.07, sonidos: 'pocos', transiciones: 'ninguna' },
    guia: 'Editorial, sereno y sofisticado. Mucho aire entre elementos, zooms lentos y escasos, sonidos muy suaves (swipe, shimmer). Títulos cortos y elegantes; gráficos limpios, solo si aportan.',
  },
  {
    modo: 'tecnologico',
    nombre: 'Tecnológico',
    descripcion: 'Aire de producto y tecnología: Space Grotesk, subtítulos que se escriben letra a letra, gráficos de cifras y barras.',
    estilo: { peso: 'medium', minusculas: true, color: [255, 255, 255], tamano: 0.062, posicion_y: 0.68, tamano_titulo: 0.115, posicion_titulo: 0.3, sombra: 200, fuente: 'grotesk', fuente_titulo: 'grotesk', animacion: 'maquina', animacion_titulo: 'desliza' },
    palabras: 3,
    efectos: { zooms: true, sonidos: true, transiciones: true, titulos: true, graficos: true, cortes: true, musica: false },
    ritmo: { zooms: 'medios', fuerza_zoom: 1.09, sonidos: 'medios', transiciones: 'pocas' },
    guia: 'Preciso y limpio, estilo presentación de producto. Usa cifras, barras y listas cuando el contenido tenga datos; sonidos click/tick/swipe; zooms medidos; transiciones solo en cambios de tema.',
  },
  {
    modo: 'didactico',
    nombre: 'Didáctico',
    descripcion: 'Para explicar: Poppins con la palabra activa resaltada, listas y palabras clave en pantalla para que se entienda y se recuerde.',
    estilo: { peso: 'bold', minusculas: true, color: [255, 255, 255], tamano: 0.066, posicion_y: 0.64, tamano_titulo: 0.12, posicion_titulo: 0.28, sombra: 210, fuente: 'poppins', fuente_titulo: 'poppins', animacion: 'resaltado', animacion_titulo: 'escala' },
    palabras: 3,
    efectos: { zooms: true, sonidos: true, transiciones: true, titulos: true, graficos: true, cortes: true, musica: false },
    ritmo: { zooms: 'medios', fuerza_zoom: 1.1, sonidos: 'medios', transiciones: 'pocas' },
    guia: 'Claro y didáctico. Refuerza cada idea con una palabra clave, una lista o una cifra en pantalla; zooms en cada concepto importante; sonidos pop/swipe discretos. Que se entienda de un vistazo.',
  },
]

// Crea los modos que falten y pone al día los incluidos (conserva el nombre que les hayas puesto).
export function asegurarModos() {
  const DIR = resolve(import.meta.dirname, '..', 'estilos')
  for (const m of MODOS) {
    const receta = { subtitulos: { activos: true, palabras_por_bloque: m.palabras, estilo: m.estilo }, efectos: m.efectos }
    const existente = listar().find((e) => e.modo === m.modo) ?? listar().find((e) => e.fuente === 'incluido' && e.nombre === m.nombre)
    if (existente) {
      const ruta = resolve(DIR, `${existente.id}.json`)
      if (existsSync(ruta)) writeFileSync(ruta, JSON.stringify({ ...existente, modo: m.modo, descripcion: m.descripcion, receta, ritmo: m.ritmo, guia: m.guia }, null, 2))
      continue
    }
    guardar({ modo: m.modo, nombre: m.nombre, descripcion: m.descripcion, receta, ritmo: m.ritmo, guia: m.guia, fuente: 'incluido' })
  }
}
