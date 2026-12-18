// Diseño «cuadro» (video con tu cara en formato cuadrado del iPhone 17 Pro): tu cara arriba en cuadrado y abajo el escenario animado.
// En las escenas de la landing tu cara se vuelve un círculo y el celular con la página toma el centro.
// `hitos` da, por escena, los segundos de cada palabra clave (los usan Remotion y los sonidos). Tiempos absolutos del video final.
import { inicios } from './tiempos-pro.js'

export const pal = (fr, fi, re, n = 0) => {
  const ws = fr[fi].palabras.filter((p) => re.test(p.w))
  return (ws[n] ?? ws[0])?.t0 ?? fr[fi].ini
}

export function hitos(fr, grupos) {
  const gs = inicios(fr, grupos, [])
  const total = fr.at(-1).fin + 0.1
  const esc = grupos.map((g, i) => ({ tipo: g.escena?.tipo, s0: gs[i], s1: gs[i + 1] ?? total, h: {} }))
  const f = (i, h) => { esc[i].h = h }
  f(0, { pau: pal(fr, 0, /^pautar/i), cli: pal(fr, 0, /^clientes/i), mil: pal(fr, 0, /^millón/i), pes: pal(fr, 0, /^pesos/i) })
  f(1, { aut: pal(fr, 1, /^automatización/i), pro: pal(fr, 1, /^procesos/i) })
  f(2, { age: pal(fr, 2, /^agente/i), ia: pal(fr, 2, /^inteligencia/i), sol: pal(fr, 2, /^solucione/i), pro: pal(fr, 2, /^problema/i), emp: pal(fr, 2, /^empresa/i) })
  f(3, { web: pal(fr, 3, /^web/i), cap: pal(fr, 3, /^captan/i), cli: pal(fr, 3, /^clientes/i), con: pal(fr, 3, /^consultorías/i), uno: pal(fr, 3, /^uno/i), cre: pal(fr, 3, /^crecer/i), neg: pal(fr, 3, /^negocio/i), age: pal(fr, 3, /^agencia/i) })
  f(4, { bue: pal(fr, 4, /^buenos/i), cre: pal(fr, 4, /^creativos/i), lan: pal(fr, 4, /^landing/i), con: pal(fr, 4, /^construyendo/i) })
  f(5, { mue: pal(fr, 5, /^muestro/i), que: pal(fr, 5, /^quedando/i) })
  f(6, { age: pal(fr, 6, /^agendan/i), lla: pal(fr, 6, /^llamada/i), nos: pal(fr, 6, /^nosotros/i), aco: pal(fr, 6, /^acompañamos/i), pro: pal(fr, 6, /^proceso/i) })
  f(7, { pro: pal(fr, 7, /^próxima/i), sem: pal(fr, 7, /^semana/i), cam: pal(fr, 7, /^campaña/i), res: pal(fr, 7, /^resultado/i) })
  f(8, { sig: pal(fr, 8, /^Sígueme/i), res: pal(fr, 8, /^resultado/i) })
  return esc
}

