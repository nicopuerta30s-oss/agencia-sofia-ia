import { writeFileSync } from 'node:fs'

// música de fondo sintetizada (bajo + pizzicato + hi-hat), 104 BPM en la menor
export function musica(seg, ruta, opc = {}) {
  const SR = 44100, n = Math.floor(seg * SR), buf = new Float32Array(n), bpm = opc.bpm ?? 104, beat = 60 / bpm
  const prog = [[57, 'm'], [53, 'M'], [48, 'M'], [55, 'M']]
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)
  const nota = (t0, f, dur, amp, tipo) => {
    for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + dur) * SR)); i++) {
      const tt = i / SR - t0, env = Math.exp(-tt * (tipo === 'bajo' ? 5 : 9)) * Math.min(1, tt * 400)
      const ph = 2 * Math.PI * f * tt
      buf[i] += amp * env * (tipo === 'bajo' ? Math.sin(ph) + 0.3 * Math.sin(2 * ph) : Math.sin(ph) + 0.4 * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph))
    }
  }
  for (let b = 0; b * beat / 2 < seg; b++) {
    const t0 = b * beat / 2, bar = Math.floor(b / 8) % 4, [raiz, modo] = prog[bar], paso = b % 8
    if (paso % 4 === 0) nota(t0, hz(raiz - 24), beat * 0.9, 0.5, 'bajo')
    if (paso === 6) nota(t0, hz(raiz - 24 + 7), beat * 0.5, 0.35, 'bajo')
    const acorde = [0, modo === 'm' ? 3 : 4, 7, 12]
    nota(t0, hz(raiz + 12 + acorde[[0, 1, 2, 3, 2, 1, 2, 3][paso]]), beat * 0.45, 0.22, 'pluck')
    if (paso % 2 === 1) for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 0.05) * SR)); i++) buf[i] += (Math.random() * 2 - 1) * 0.12 * Math.exp(-(i / SR - t0) * 70)
    if (paso % 4 === 0) for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 0.12) * SR)); i++) { const tt = i / SR - t0; buf[i] += 0.5 * Math.sin(2 * Math.PI * (110 - 700 * tt) * tt) * Math.exp(-tt * 28) }
  }
  const out = Buffer.alloc(44 + n * 2)
  out.write('RIFF', 0); out.writeUInt32LE(36 + n * 2, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22)
  out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(n * 2, 40)
  for (let i = 0; i < n; i++) out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(buf[i] * 0.55 * 32767))), 44 + i * 2)
  writeFileSync(ruta, out)
}


// música navideña sintetizada: arpegio de campanitas, colchón suave, bajo y cascabeles (88 BPM, Do mayor: C – Am – F – G)
export function musicaNavidad(seg, ruta) {
  const SR = 44100, n = Math.floor(seg * SR), buf = new Float32Array(n), bpm = 88, beat = 60 / bpm
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)
  const prog = [[60, 'M'], [57, 'm'], [53, 'M'], [55, 'M']]
  const add = (t0, dur, f, amp, fn) => { for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + dur) * SR)); i++) buf[i] += amp * fn(i / SR - t0, f) }
  const campana = (tt, f) => (Math.sin(2 * Math.PI * f * tt) + 0.45 * Math.sin(2 * Math.PI * f * 2.76 * tt) * Math.exp(-tt * 6) + 0.25 * Math.sin(2 * Math.PI * f * 5.4 * tt) * Math.exp(-tt * 10)) * Math.exp(-tt * 3.2) * Math.min(1, tt * 600)
  const pad = (tt, f, dur) => Math.sin(2 * Math.PI * f * tt) * Math.min(1, tt * 2) * Math.min(1, (dur - tt) * 2) * 0.5
  const bajo = (tt, f) => Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt * 2.2) * Math.min(1, tt * 300)
  const total = Math.ceil(seg / (beat * 4))
  for (let c = 0; c < total; c++) {
    const [raiz, modo] = prog[c % 4], t0 = c * beat * 4, ter = modo === 'm' ? 3 : 4
    const acorde = [0, ter, 7]
    acorde.forEach((a) => add(t0, beat * 4.1, hz(raiz + a - 12), 0.07, (tt, f) => pad(tt, f, beat * 4.1)))
    add(t0, beat * 2, hz(raiz - 24), 0.22, bajo); add(t0 + beat * 2, beat * 2, hz(raiz - 24 + 7), 0.16, bajo)
    const arp = [0, ter, 7, 12, 7, ter, 12, 16 - (modo === 'm' ? 1 : 0)]
    arp.forEach((a, k) => add(t0 + k * beat / 2, beat * 1.6, hz(raiz + 12 + a), 0.13, campana))
    ;[0.5, 1.5, 2.5, 3.5].forEach((b) => { const t1 = t0 + b * beat; for (let i = Math.floor(t1 * SR); i < Math.min(n, Math.floor((t1 + 0.09) * SR)); i++) buf[i] += (Math.random() * 2 - 1) * 0.05 * Math.exp(-(i / SR - t1) * 45) })
  }
  const out = Buffer.alloc(44 + n * 2)
  out.write('RIFF', 0); out.writeUInt32LE(36 + n * 2, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22)
  out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(n * 2, 40)
  for (let i = 0; i < n; i++) out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(buf[i] * 0.8 * 32767))), 44 + i * 2)
  writeFileSync(ruta, out)
}
