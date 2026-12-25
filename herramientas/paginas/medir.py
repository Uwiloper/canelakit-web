"""Mide a qué tamaño se ve cada imagen, saca versiones chicas y lo anota en tamanos.json.
Uso, con la web prendida en local: python herramientas/paginas/medir.py http://localhost:4370  (y luego armar.mjs)."""
import sys, json
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
B = sys.argv[1].rstrip('/'); R = Path(__file__).resolve().parents[2]; I = R / 'public/img'; T = {}; U = {}
RUTAS = [l.split("ruta: '")[1].split("'")[0] for l in (R / 'herramientas/paginas/datos.mjs').read_text(encoding='utf-8').splitlines() if "ruta: '" in l]
with sync_playwright() as w:
    b = w.chromium.launch()
    for c, W in (('cel', 430), ('pc', 1440)):
        p = b.new_page(viewport={'width': W, 'height': 900}, reduced_motion='reduce')
        for r in RUTAS:
            p.goto(B + r, wait_until='networkidle')
            if c == 'cel': p.locator('[data-on*="alternarMenu"]').first.click(); p.wait_for_timeout(400)
            for k, (n, x) in enumerate(p.evaluate("()=>[...document.images].map(i=>[new URL(i.src).pathname,i.offsetWidth])")):
                if n.endswith('.webp'): T.setdefault(n, {}); T[n][c] = max(T[n].get(c, 0), x); U.setdefault(r, {}).setdefault(k, {})[c] = x
    b.close()
for f in I.glob('*-w[0-9]*.webp'): f.unlink()
S = {}
for n, t in sorted(T.items()):
    f = R / 'public' / n.lstrip('/'); im = Image.open(f); a = []
    for q in (160, 320, 540, 800, 1080):
        if q < im.width * .8 and q <= max(t.values()) * 2.2 + 160:
            g = f.with_name(f'{f.stem}-w{q}.webp'); im.resize((q, round(im.height * q / im.width)), Image.LANCZOS).save(g, quality=82, method=6)
            if g.stat().st_size < f.stat().st_size * .85: a.append(q)
            else: g.unlink()
    S[n] = {'w': im.width, 'chicas': a}
(R / 'herramientas/paginas/tamanos.json').write_text(json.dumps({'imagenes': S, 'usos': U}, indent=1), encoding='utf-8'); print(len(S), 'imágenes')
