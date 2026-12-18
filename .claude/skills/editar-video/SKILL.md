---
name: editar-video
description: Edita videos con IA usando el motor de editor/ — videos hablados (cortes, subtítulos, zooms, sonidos, música según un estilo) o explicativos animados con Remotion sobre una voz. Úsalo cuando Sofia pase un video o audio para editar o pida un video animado.
---

# Edición de video

Todo el motor está en `editor/` (lee `editor/README.md`). Ejecuta los comandos desde `editor/`.

## A. Video hablado (ella o el cliente grabados)
1. Pide el archivo (o link) y el estilo. Estilos disponibles: `ls editor/estilos` (didáctico, dinámico, editorial, impacto, minimal-helvetica, sobrio, solo-subtítulos, tecnológico…).
2. `ESTILO=<id> npm run editar -- "<video>" "../entregas/<nombre>.mp4"`
3. Revisa cuadros clave (`ffmpeg -ss <t> -i salida.mp4 -frames:v 1 cuadro.png`) y dile a Sofia honestamente qué verificaste.
4. Para ajustar a mano con interfaz visual: `npm run estudio` → http://localhost:3989

## B. Explicativo animado (voz + animaciones)
1. Escribe el guion primero (`/guionizar`), muéstraselo y guárdalo en `editor/explicativos/<video>/guion.json` (mira `analisis-competencia/guion.json` de ejemplo).
2. Voz: la grabación de Sofia en `editor/explicativos/audios/<video>.m4a` (`"voz_propia"`, `"voz_natural": true`). Sin grabación: voz neuronal con `edge-tts` (`editor/tts-venv/bin/edge-tts --voice es-CO-SalomeNeural`).
3. Diseño: **cada video con un diseño distinto** (fondo, tipografía, animaciones). Crea el componente en `editor/explicativos/remotion/`, regístralo en `Root.jsx`, su mapa de sonidos en `editor/explicativos/tiempos-<nombre>.js` y conéctalo en `generar.js`.
4. `npm run video -- <carpeta> --cuadro 60,300` para revisar cuadros; luego `npm run video -- <carpeta>`.
5. El MP4 queda en `entregas/<carpeta>/`.

## C. Entrenar un estilo nuevo
Ver `/entrenar`: `npm run entrenar -- <carpeta-con-videos-de-referencia> "Nombre"`.

Zonas seguras de Reels/TikTok: nada importante en los 250 px de arriba ni en los 400 px de abajo.
