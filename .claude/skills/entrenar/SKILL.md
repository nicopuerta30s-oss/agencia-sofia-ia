---
name: entrenar
description: Hace que la herramienta aprenda - guarda correcciones, preferencias, referencias de contenido o de edición en la base de conocimiento. Úsalo cuando Sofia diga "aprende esto", "guarda esta referencia", "así no", "así sí", o pase videos de referencia de edición.
---

# Entrenar la herramienta

Decide qué tipo de aprendizaje es y guárdalo donde corresponde, siempre con fecha y el porqué:

| Qué enseña Sofia | Dónde se guarda |
|---|---|
| Corrección o preferencia general ("no uses emojis en guiones") | `conocimiento/aprendizajes.md` |
| Algo de un cliente (tono, palabras, oferta) | `clientes/<cliente>/marca.md` |
| Patrón de un nicho | `conocimiento/nichos/<nicho>.md` |
| Gancho o formato que funcionó | `conocimiento/ganchos.md` / `formatos.md` (con link de evidencia) |
| Videos de referencia de **edición** | `editor/estilos/` vía `cd editor && npm run entrenar -- <carpeta> "Nombre"` |
| Resultado de una publicación propia (métricas) | `clientes/<cliente>/resultados.md` y, si confirma un patrón, `conocimiento/` |

Reglas:
- No dupliques: si ya existe una regla parecida, actualízala.
- Si un aprendizaje contradice uno anterior, reemplázalo y anota el cambio.
- Confirma a Sofia en una línea qué aprendiste y dónde quedó.
