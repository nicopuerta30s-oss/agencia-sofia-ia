---
name: analizar
description: Disección profunda de un video, post, anuncio o cuenta para explicar exactamente por qué funcionó (o no). Úsalo cuando Sofia pase un link o archivo y pregunte por qué funciona, o desde /investigar para los outliers.
---

# Análisis profundo de contenido

Sigue `conocimiento/metodologia-analisis.md` capa por capa. Nunca te quedes en lo superficial.

## Pasos
1. Obtén el material: `yt-dlp` (video + metadatos), transcribe con `whisper-cli`, y si hace falta extrae cuadros clave con `ffmpeg -vf fps=1` para ver texto en pantalla y planos.
2. Contexto: métricas vs. mediana de la cuenta (¿es outlier?), fecha, duración, tamaño de la cuenta.
3. Disecciona las 8 capas de la metodología (gancho, retención, estructura, mensaje/ángulo, psicología, formato/producción, CTA/conversión, distribución/comunidad).
4. Lee los comentarios más votados: ¿qué dice la audiencia? ¿qué objeciones/deseos aparecen?
5. Conclusión: **la razón #1 por la que funcionó**, qué es replicable y qué no (p. ej. fama del creador).
6. Adaptación: 3 formas de llevarlo a la marca del cliente sin copiar.

Guarda el análisis en la carpeta del cliente o de la investigación (`analisis-<cuenta>-<fecha>.md`).
