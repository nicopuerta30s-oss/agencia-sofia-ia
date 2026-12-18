# Motor de edición de video

Basado en el editor con IA de Nicolás. Dos modos:

## Videos hablados
`ESTILO=dinamico npm run editar -- video.mov ../entregas/salida.mp4`
Corta silencios y errores, subtitula (Whisper), hace zooms, sonidos y música según el estilo de `estilos/`.
Interfaz visual: `npm run estudio` → http://localhost:3989
Entrenar estilo desde referencias: `npm run entrenar -- <carpeta-de-videos> "Nombre"`

## Explicativos animados (Remotion)
`npm run video -- <carpeta>` donde `explicativos/<carpeta>/guion.json` tiene frases, grupos y diseño.
Diseños en `explicativos/remotion/*.jsx` (uno por archivo), sonidos sincronizados en `explicativos/tiempos-*.js`.
Revisar cuadros sin render completo: `--cuadro 60,300` · Solo tiempos: `--solo-props`.

Requiere: node, ffmpeg, whisper-cli + `models/ggml-small.bin` (lo instala `../instalar.sh`).
