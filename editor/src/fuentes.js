import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

export const DIR_FUENTES = resolve(import.meta.dirname, '..', 'assets', 'fuentes')

// Catálogo de tipografías (todas con licencia libre OFL, instaladas en assets/fuentes).
// escala: ajusta el tamaño para que visualmente pesen igual; mayus: la fuente es de mayúsculas por naturaleza.
export const FUENTES = {
  helvetica: { nombre: 'Helvetica Neue', familia: '"Helvetica Neue", Helvetica, Arial, sans-serif', archivos: [], escala: 1, tracking: -0.01, pesoMin: 300, pesoMax: 700, uso: 'sobria y neutra; la base de tu marca' },
  inter: { nombre: 'Inter', familia: 'Inter', archivos: [{ f: 'Inter.ttf', peso: '100 900' }], escala: 1, tracking: -0.02, pesoMin: 300, pesoMax: 800, uso: 'limpia y moderna, muy legible' },
  montserrat: { nombre: 'Montserrat', familia: 'Montserrat', archivos: [{ f: 'Montserrat.ttf', peso: '100 900' }], escala: 0.94, tracking: -0.015, pesoMin: 400, pesoMax: 800, uso: 'geométrica y cercana, marca personal' },
  poppins: { nombre: 'Poppins', familia: 'Poppins', archivos: [{ f: 'Poppins-Medium.ttf', peso: '400 500' }, { f: 'Poppins-Bold.ttf', peso: '600 900' }], escala: 0.95, tracking: -0.01, pesoMin: 500, pesoMax: 700, uso: 'redondeada y amable' },
  bebas: { nombre: 'Bebas Neue', familia: '"Bebas Neue"', archivos: [{ f: 'BebasNeue.ttf', peso: '400' }], escala: 1.3, tracking: 0.015, pesoMin: 400, pesoMax: 400, mayus: true, uso: 'titulares condensados en mayúsculas, con impacto' },
  anton: { nombre: 'Anton', familia: 'Anton', archivos: [{ f: 'Anton.ttf', peso: '400' }], escala: 1.12, tracking: 0.005, pesoMin: 400, pesoMax: 400, mayus: true, uso: 'ultra negrita condensada, máximo impacto' },
  oswald: { nombre: 'Oswald', familia: 'Oswald', archivos: [{ f: 'Oswald.ttf', peso: '200 700' }], escala: 1.12, tracking: 0.005, pesoMin: 400, pesoMax: 700, uso: 'condensada y directa, energía deportiva' },
  playfair: { nombre: 'Playfair Display', familia: '"Playfair Display"', archivos: [{ f: 'PlayfairDisplay.ttf', peso: '400 900' }], escala: 1.02, tracking: -0.01, pesoMin: 400, pesoMax: 800, uso: 'serif elegante, editorial y lujo' },
  dmserif: { nombre: 'DM Serif Display', familia: '"DM Serif Display"', archivos: [{ f: 'DMSerifDisplay.ttf', peso: '400' }], escala: 1.02, tracking: -0.005, pesoMin: 400, pesoMax: 400, uso: 'serif de titular, cálida y con carácter' },
  grotesk: { nombre: 'Space Grotesk', familia: '"Space Grotesk"', archivos: [{ f: 'SpaceGrotesk.ttf', peso: '300 700' }], escala: 1, tracking: -0.02, pesoMin: 400, pesoMax: 700, uso: 'tecnología e innovación' },
}

export const IDS_FUENTES = Object.keys(FUENTES)

// Info que viaja a Remotion: si falta el archivo de una fuente, se usa Helvetica (nunca se rompe el render).
export function infoFuente(id) {
  const f = FUENTES[id] ?? FUENTES.helvetica
  const ok = f.archivos.every((a) => existsSync(resolve(DIR_FUENTES, a.f)))
  return ok ? { id: FUENTES[id] ? id : 'helvetica', ...f } : { id: 'helvetica', ...FUENTES.helvetica }
}
