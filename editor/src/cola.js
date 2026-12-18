// Un solo trabajo pesado a la vez (el render usa todo el procesador), compartido por el bot de Telegram y el Estudio web.
let cola = Promise.resolve()
let esperando = 0

export function encolar(tarea) {
  esperando++
  const turno = cola.then(tarea).finally(() => esperando--)
  cola = turno.catch(() => {})
  return turno
}

export const trabajosEnCola = () => esperando
