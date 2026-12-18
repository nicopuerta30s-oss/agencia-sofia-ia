#!/bin/zsh
# Mensaje de bienvenida (se muestra al terminar la instalación). Uso: ./bienvenida.sh
V=$'\e[38;5;99m'; C=$'\e[38;5;209m'; B=$'\e[1m'; D=$'\e[2m'; R=$'\e[0m'
cat <<MSG

${V}  ✦ ─────────────────────────────────────────────────────── ✦${R}

${B}     ¡Bienvenida, Sofia! 💜${R}

     Esta herramienta fue hecha a tu medida por
     ${B}${V}Niova${R}${B}, la agencia de IA de Nicolás.${R}

${V}  ✦ ─────────────────────────────────────────────────────── ✦${R}

  ${B}Qué hace por ti${R}

  ${C}🔍 Investiga${R}   a tu competencia en X, Instagram, TikTok, YouTube
                y en las plataformas propias de cada nicho.
  ${C}📈 Encuentra${R}   los videos que rinden 3×, 5× o 10× más que el promedio.
  ${C}🧠 Analiza${R}     por qué funcionaron: gancho, estructura, emoción,
                psicología y llamada a la acción.
  ${C}✍️  Guioniza${R}    ideas y guiones listos para grabar, en el tono
                de cada cliente.
  ${C}🎬 Edita${R}       tus videos: cortes, subtítulos, zooms, sonidos y
                música, o explicativos animados.
  ${C}💡 Aprende${R}     de tus correcciones y referencias: cuanto más la
                usas, mejor trabaja.

  Ya conoce tus nichos: ${B}cripto y finanzas${R} · ${B}dermatología y estética${R}.

  ${B}Para empezar${R}
     cd ~/agencia && claude
  y pídele lo que necesites en español, por ejemplo:
     ${D}"Investiga la competencia de mi cliente en TikTok"${R}
     ${D}"Escríbeme 3 guiones para la dermatóloga"${R}
     ${D}"Edita este video con estilo dinámico"${R}

${V}  ✦ ─────────────────────────────────────────────────────── ✦${R}

MSG
