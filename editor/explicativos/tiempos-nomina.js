// Diseños «nom1…nom5» (cliente que terceriza nómina y aportes · solo voz + animación, 9:16). Cada uno tiene su claves por frase; las palabras vienen de la voz (Whisper) casadas con el guion.
import { pal } from './tiempos-cara.js'

const K = {
  nom1: [
    { emp: /empresa/i, pri: /prima/i, dic: /diciembre/i },
    { pre: /preocuparte/i, pri: /prima/i, vac: /vacaciones/i, ces: /cesant[ií]as/i },
    { cau: /causan/i, din: /dinero/i, lis: /listo/i, bus: /buscarlo/i, ley: /ley/i },
    { exp: /expertos/i, adm: /administrativo/i, afi: /afiliaci[oó]n/i, seg: /seguridad/i },
    { tre: /^tres/i, esc: /escr[ií]benos/i, sol: /^solo/i },
  ],
  nom2: [
    { cua: /cu[aá]ntas/i, hor: /horas/i, nom: /n[oó]mina/i },
    { con: /contratar/i, liq: /liquidar/i, pre: /prestaciones/i, seg: /seguridad/i, dic: /diciembre/i, pri: /prima/i, dot: /dotaci/i, lqs: /liquidaciones/i },
    { exp: /expertos/i, adm: /administrativos/i, con: /contrataci/i, liq: /liquidaci/i, pre: /prestaciones/i, seg: /seguridad/i },
    { neg: /negocio/i, pap: /papeleo/i, esc: /escr[ií]benos/i, dev: /devolvemos/i, sol: /^solo/i },
  ],
  nom3: [
    { pov: /^pov/i, req: /requerimiento/i, seg: /seguridad/i },
    { apo: /aporte/i, mes: /meses/i, int: /intereses/i, san: /sanci[oó]n/i, tie: /tiempo/i },
    { pas: /pasa/i, evi: /evita/i, esc: /escr[ií]benos/i, rev: /revisamos/i, sol: /^solo/i },
  ],
  nom4: [
    { cuan: /cu[aá]nto/i, cos: /costar/i, err: /error/i },
    { mul: /multa/i, int: /intereses/i, tie: /tiempo/i, mas: /^cuesta$/i, bien: /bien/i },
    { opt: /optimizamos/i, tie: /tiempo/i, err: /errores/i },
    { pro: /producir/i, nom: /n[oó]mina/i, con: /contrataci[oó]n/i, seg: /seguridad/i },
    { dia: /diagn[oó]stico/i, gra: /gratis/i, tre: /^tres/i },
  ],
  nom5: [{ pla: /planilla/i }, { mul: /multa/i }, { int: /intereses/i }, { tie: /tiempo/i }, { evi: /evítalo/i }, { esc: /escr[ií]benos/i, sol: /^solo/i, emp: /empresas/i }],
}

export function hitosN(dis, cola = 1.0) {
  return (fr, grupos) => {
    const w = K[dis].map((c, i) => Object.fromEntries(Object.entries(c).map(([k, re]) => [k, pal(fr, i, re)])))
    const h = { w, s: fr.map((f) => f.ini), e: fr.map((f) => f.fin), fin: fr.at(-1).fin + cola }
    return grupos.map((g) => ({ tipo: g.escena?.tipo, s0: fr[g.ids[0]].ini, s1: fr[g.ids.at(-1)].fin, h }))
  }
}

const mk = (dis, f) => (fr, grupos) => {
  const s = []
  const h = hitosN(dis)(fr, grupos)[0].h
  const p = (t, k, v) => s.push([Math.max(0, t), k, v])
  p(0, 'swipe', 0.3); p(0.05, 'impact', 0.35)
  h.s.slice(1).forEach((t) => p(t - 0.1, 'swipe', 0.32))
  f(p, h.w, h.s, h.e)
  return s
}

export const sonidosNom = {
  nom1: mk('nom1', (p, W, S) => {
    p(W[0].pri, 'ding', 0.34); p(W[0].dic, 'impact', 0.4)
    p(W[1].pre, 'click', 0.3); ;[W[1].pri, W[1].vac, W[1].ces].forEach((t) => { p(t, 'riser', 0.24); p(t + 0.9, 'ding', 0.3) })
    p(W[2].lis - 0.2, 'riser', 0.28); p(W[2].lis, 'impact', 0.5); p(W[2].lis + 0.05, 'shimmer', 0.36); p(W[2].bus, 'click', 0.3); p(W[2].ley, 'ding', 0.34)
    p(W[3].exp, 'impact', 0.42); ;[W[3].adm, W[3].afi, W[3].seg].forEach((t) => { p(t, 'click', 0.3); p(t + 0.15, 'ding', 0.26) })
    p(W[4].tre - 0.1, 'riser', 0.26); p(W[4].tre, 'ding', 0.34); p(W[4].esc, 'click', 0.32); p(W[4].sol, 'impact', 0.5); p(W[4].sol + 0.05, 'shimmer', 0.34)
  }),
  nom2: mk('nom2', (p, W, S) => {
    for (let i = 0; i < 8; i++) p(S[0] + 0.3 + i * 0.12, 'tick', 0.14)
    p(W[0].hor, 'ding', 0.34)
    ;[W[1].con, W[1].liq, W[1].pre, W[1].seg].forEach((t) => { p(t, 'click', 0.3); for (let i = 0; i < 4; i++) p(t + 0.1 + i * 0.07, 'tick', 0.14) })
    p(W[1].dic - 0.1, 'riser', 0.3); p(W[1].dic, 'impact', 0.45); p(W[1].pri, 'drop', 0.3); p(W[1].dot, 'drop', 0.3); p(W[1].lqs, 'drop', 0.34)
    p(W[2].exp, 'impact', 0.42); ;[W[2].con, W[2].liq, W[2].pre, W[2].seg].forEach((t) => { p(t, 'click', 0.3); p(t + 0.15, 'ding', 0.26) })
    p(W[3].neg - 0.2, 'reverse', 0.26); p(W[3].neg, 'ding', 0.4); p(W[3].neg + 0.1, 'shimmer', 0.34); p(W[3].dev, 'ding', 0.34); p(W[3].sol, 'impact', 0.5)
  }),
  nom3: mk('nom3', (p, W, S) => {
    p(0.1, 'impact', 0.4); p(W[0].pov, 'hit', 0.36); p(W[0].req - 0.3, 'riser', 0.3); p(W[0].req, 'impact', 0.5); p(W[0].req + 0.05, 'drop', 0.34)
    p(W[1].apo, 'click', 0.3); p(W[1].mes, 'tick', 0.2); p(W[1].int, 'drop', 0.34); p(W[1].san, 'drop', 0.38); p(W[1].tie, 'impact', 0.42)
    p(W[2].pas - 0.1, 'reverse', 0.26); p(W[2].evi, 'ding', 0.4); p(W[2].evi + 0.1, 'shimmer', 0.34); p(W[2].rev, 'click', 0.3); p(W[2].sol, 'impact', 0.5)
  }),
  nom4: mk('nom4', (p, W, S) => {
    for (let i = 0; i < 12; i++) p(0.3 + i * 0.12, 'tick', 0.16)
    p(W[0].err, 'impact', 0.5)
    ;[W[1].mul, W[1].int, W[1].tie].forEach((t) => { p(t, 'click', 0.32); p(t + 0.12, 'drop', 0.3) }); p(W[1].mas, 'riser', 0.28); p(W[1].bien, 'impact', 0.42)
    ;[W[2].opt, W[2].tie, W[2].err].forEach((t) => { p(t, 'click', 0.3); p(t + 0.15, 'ding', 0.28) })
    p(W[3].pro - 0.1, 'riser', 0.26); p(W[3].pro, 'impact', 0.45); ;[W[3].nom, W[3].con, W[3].seg].forEach((t) => { p(t, 'click', 0.3); p(t + 0.1, 'impact', 0.3) })
    p(W[4].dia, 'click', 0.3); p(W[4].gra - 0.1, 'riser', 0.26); p(W[4].gra, 'impact', 0.5); p(W[4].gra + 0.05, 'shimmer', 0.36); p(W[4].tre, 'ding', 0.34)
  }),
  nom5: mk('nom5', (p, W, S) => {
    p(S[0], 'hit', 0.3); p(W[1].mul - 0.05, 'impact', 0.55); p(W[1].mul, 'drop', 0.4)
    p(W[2].int - 0.05, 'impact', 0.5); for (let i = 0; i < 5; i++) p(W[2].int + 0.05 + i * 0.08, 'tick', 0.18)
    p(W[3].tie - 0.05, 'impact', 0.5); p(W[3].tie + 0.4, 'reverse', 0.24)
    p(W[4].evi - 0.1, 'riser', 0.28); p(W[4].evi, 'impact', 0.55); p(W[4].evi + 0.05, 'shimmer', 0.4)
    p(W[5].esc, 'click', 0.34); p(W[5].sol, 'impact', 0.5); p(W[5].sol + 0.05, 'shimmer', 0.36)
  }),
}
