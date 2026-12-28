"""Saca los íconos y la imagen para compartir. Uso, desde la raíz: python herramientas/paginas/iconos.py (necesita playwright y pillow)."""
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
R = Path(__file__).resolve().parents[2]; P = R / 'public'
svg = (P / 'img/nela-icono.svg').read_text(encoding='utf-8')
with sync_playwright() as w:
    b = w.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630})
    g.goto((R / 'herramientas/compartir.html').as_uri()); g.evaluate('document.fonts.ready'); g.wait_for_timeout(400)
    g.screenshot(path=str(P / 'compartir.jpg'), type='jpeg', quality=88)
    for n, t, fondo in (('favicon-32', 32, None), ('apple-touch-icon', 180, '#FFFFFF'), ('icono-192', 192, '#FFFFFF'), ('icono-512', 512, '#FFFFFF')):
        g.set_viewport_size({'width': t, 'height': t}); m = 0 if fondo is None else 12
        g.set_content(f'<style>html,body{{margin:0;height:100%;background:{fondo or "transparent"}}}svg{{position:absolute;inset:{m}%;width:{100-2*m}%;height:{100-2*m}%}}</style>{svg}')
        g.screenshot(path=str(P / f'{n}.png'), omit_background=fondo is None)
    # favicon.ico: varios buscadores y apps lo piden en la raíz sin leer la página
    g.set_viewport_size({'width': 256, 'height': 256})
    g.set_content(f'<style>html,body{{margin:0;background:transparent}}svg{{position:absolute;inset:0;width:100%;height:100%}}</style>{svg}')
    g.screenshot(path=str(P / 'favicon-256.tmp.png'), omit_background=True)
    b.close()
t = P / 'favicon-256.tmp.png'
with Image.open(t) as im: im.convert('RGBA').save(P / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
t.unlink()
