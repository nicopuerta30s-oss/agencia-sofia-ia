"""Dibuja cada subtítulo/título como un PNG transparente.

Uso: render_captions.py <spec.json> <carpeta_salida>
spec: { "ancho": int, "alto": int, "estilo": {...}, "items": [{ "id", "texto", "tipo": "subtitulo|titulo", "enfasis": bool }] }
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

FUENTE = "/System/Library/Fonts/Helvetica.ttc"
INDICE = {"regular": 0, "bold": 1, "light": 4}

spec = json.load(open(sys.argv[1]))
salida = Path(sys.argv[2])
salida.mkdir(parents=True, exist_ok=True)

W, H = spec["ancho"], spec["alto"]
est = spec["estilo"]
base = min(W, H)


def fuente(peso, px):
    return ImageFont.truetype(FUENTE, px, index=INDICE[peso])


for it in spec["items"]:
    titulo = it["tipo"] == "titulo"
    peso = "bold" if (titulo or it.get("enfasis")) else est["peso"]
    px = int(base * (est["tamano_titulo"] if titulo else est["tamano"]))
    f = fuente(peso, px)
    texto = it["texto"].lower() if est.get("minusculas", True) and not titulo else it["texto"]

    lienzo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lienzo)
    caja = d.textbbox((0, 0), texto, font=f)
    tw, th = caja[2] - caja[0], caja[3] - caja[1]
    x = (W - tw) // 2 - caja[0]
    y = int(H * (est["posicion_titulo"] if titulo else est["posicion_y"])) - th // 2 - caja[1]

    # sombra suave para que se lea sobre cualquier fondo
    sombra = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sombra).text((x, y + max(2, px // 22)), texto, font=f, fill=(0, 0, 0, est["sombra"]))
    sombra = sombra.filter(ImageFilter.GaussianBlur(max(3, px // 9)))
    lienzo = Image.alpha_composite(lienzo, sombra)
    lienzo = Image.alpha_composite(lienzo, sombra)
    ImageDraw.Draw(lienzo).text((x, y), texto, font=f, fill=tuple(est["color"]) + (255,))
    lienzo.save(salida / f"{it['id']}.png")
