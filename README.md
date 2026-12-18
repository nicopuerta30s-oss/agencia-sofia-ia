# Agencia de Sofia — herramienta de IA

> Hecha a la medida de Sofia por **Niova**, la agencia de IA de Nicolás.

Investiga la competencia, explica por qué funciona su contenido, genera ideas y guiones, y edita videos. Todo conversando con Claude.

## Instalar (una sola vez)
1. Abre la app **Terminal**.
2. `git clone https://github.com/nicopuerta30s-oss/agencia-sofia-ia.git ~/agencia && cd ~/agencia`
3. `./instalar.sh`
4. `claude` (inicia sesión con tu cuenta de Claude la primera vez).

## Usar
Abre Terminal → `cd ~/agencia && claude` y pide en español:

- "Investiga la competencia de mi cliente X en TikTok y X"
- "Analiza por qué funcionó este video: <link>"
- "Dame 10 ideas y 3 guiones para la dermatóloga"
- "Edita este video con estilo dinámico: <archivo>"
- "Aprende esto: no me gustan los guiones con emojis"
- "Tengo un cliente nuevo"

## Retomar donde quedaste
- `claude --continue` abre la última conversación tal como la dejaste.
- `claude --resume` muestra la lista de conversaciones anteriores para elegir una.
- Aunque abras un chat nuevo, Claude lee `bitacora.md` y sabe en qué iban.

Los videos terminados quedan en `entregas/`. Todo lo que la herramienta aprende queda en `conocimiento/`.
