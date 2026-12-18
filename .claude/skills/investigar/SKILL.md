---
name: investigar
description: Investiga competidores o un nicho completo en redes sociales y plataformas del nicho (X, Instagram, TikTok, YouTube, foros, anuncios). Úsalo cuando Sofia pida investigar competencia, un nicho, una cuenta o tendencias.
---

# Investigar competencia / nicho

## 1. Encuadre (pregunta solo lo que falte)
- Cliente (si aplica) → lee `clientes/<cliente>/marca.md` y `competidores.md`.
- Objetivo: ¿ideas de contenido, pauta, posicionamiento, oferta?
- Alcance: cuentas concretas o descubrir las del nicho; país/idioma.

## 2. Elegir plataformas
Lee `conocimiento/nichos/<nicho>.md`. Si el nicho es nuevo, primero investiga dónde vive su audiencia y crea ese archivo.

## 3. Descubrir cuentas (si no las dieron)
Busca 8–15 cuentas mezclando: grandes (referentes), medianas en crecimiento y pequeñas con outliers. Incluye competidores directos del cliente y referentes internacionales del nicho.

## 4. Recolectar datos (por cuenta, últimas 30–50 publicaciones)
- TikTok / YouTube / X: `yt-dlp --flat-playlist -J <perfil>` y `yt-dlp -j --skip-download <url>` → vistas, likes, comentarios, duración, fecha, descripción.
- Instagram: `yt-dlp` cuando funcione; si no, WebFetch/WebSearch del perfil o pedir a Sofia links/capturas.
- Anuncios: Biblioteca de anuncios de Meta (anuncios activos, desde cuándo corren: un anuncio activo hace >30 días = ganador probable).
- Guarda los datos crudos en `.../investigaciones/AAAA-MM-DD-<tema>/datos.json`.

## 5. Detectar outliers
- Rendimiento relativo = vistas del post ÷ mediana de vistas de esa cuenta. **Outlier ≥ 3×.**
- Engagement = (likes + comentarios×3 + compartidos×5) ÷ vistas.
- Ordena outliers; para los top 5–10 descarga el video (`yt-dlp`) y transcribe (`whisper-cli`) para analizarlos con `/analizar`.

## 6. Entregable
Usa `plantillas/informe-competencia.md`. Debe incluir: tabla de cuentas, top outliers con link, disección de cada uno, patrones del nicho, huecos/oportunidades que nadie está cubriendo, y 10 ideas accionables para el cliente.

## 7. Aprender
Agrega los patrones nuevos a `conocimiento/nichos/<nicho>.md` (con fecha y evidencia).
