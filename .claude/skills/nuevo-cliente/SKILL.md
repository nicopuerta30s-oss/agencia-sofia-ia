---
name: nuevo-cliente
description: Crea la ficha de un cliente nuevo de la agencia (marca, tono, público, oferta, competidores). Úsalo cuando Sofia diga que tiene un cliente nuevo.
---

# Nuevo cliente

1. Pregunta (en un solo mensaje): nombre, nicho, redes del cliente, qué vende y a qué precio, público ideal, tono (3 adjetivos), qué NO quiere decir/mostrar, 3–5 competidores que conozca, objetivo de los próximos 90 días.
2. Revisa sus redes (`yt-dlp`, WebFetch) para completar lo que falte y detectar su tono real.
3. Crea `clientes/<slug>/` copiando `clientes/_plantilla/`, llena `marca.md` y `competidores.md`.
4. Propón arrancar con `/investigar` sobre sus competidores.
