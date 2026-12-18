import { spawn } from 'node:child_process'

// Llama a Claude (CLI) con un prompt y devuelve el JSON de su respuesta.
export function claudeJSON(prompt, entrada = '', { timeout = 120_000, modelo = 'sonnet' } = {}) {
  return new Promise((ok, fail) => {
    const p = spawn('claude', ['-p', prompt, '--model', modelo, '--output-format', 'text'], { stdio: ['pipe', 'pipe', 'pipe'] })
    let out = ''
    let err = ''
    const timer = setTimeout(() => p.kill(), timeout)
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (c) => {
      clearTimeout(timer)
      if (c !== 0) return fail(new Error(err.trim().slice(-200) || `claude salió con ${c}`))
      try {
        ok(JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1)))
      } catch {
        fail(new Error('Claude no devolvió un JSON válido'))
      }
    })
    p.stdin.end(entrada)
  })
}
