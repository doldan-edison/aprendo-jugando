# Genera los íconos de la app: python herramientas/iconos.py
from PIL import Image, ImageDraw, ImageFont
import os
D = os.path.join(os.path.dirname(__file__), '..', 'iconos')
F = 'C:/Windows/Fonts/arialbd.ttf'
def icono(tam, maskable=False):
    S = tam * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if maskable:
        d.rectangle([0, 0, S, S], fill='#ffd23f')
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=S * 0.22, fill='#ffd23f')
    k = 0.8 if maskable else 1.0
    c = S / 2
    def p(x): return c + (x - 0.5) * S * k
    # tres burbujas de color
    for (x, y, r, col) in [(0.30, 0.33, 0.17, '#ff595e'), (0.70, 0.33, 0.17, '#1982c4'), (0.50, 0.68, 0.19, '#6ab023')]:
        d.ellipse([p(x - r), p(y - r), p(x + r), p(y + r)], fill=col)
    for (x, y, t, s) in [(0.30, 0.33, '1', 0.22), (0.70, 0.33, 'A', 0.22), (0.50, 0.68, '2', 0.24)]:
        f = ImageFont.truetype(F, int(S * k * s))
        d.text((p(x), p(y)), t, font=f, fill='white', anchor='mm')
    return im.resize((tam, tam), Image.LANCZOS)
icono(192).save(os.path.join(D, 'icono-192.png'))
icono(512).save(os.path.join(D, 'icono-512.png'))
icono(512, True).save(os.path.join(D, 'icono-maskable.png'))
icono(180, True).save(os.path.join(D, 'apple-touch.png'))
print('ok')
