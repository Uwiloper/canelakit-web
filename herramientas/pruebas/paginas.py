"""Prueba todas las páginas en computadora, 720p y celular.
Uso: python herramientas/pruebas/paginas.py http://localhost:4370 [carpeta-de-fotos]"""
import sys, json, re, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
B = sys.argv[1].rstrip('/'); F = Path(sys.argv[2]) if len(sys.argv) > 2 else None
R = ['/', '/apps', '/empezar', '/nosotros', '/noticias', '/noticias/cheka-gratis-en-pruebas', '/noticias/tesoro-catalogo-almacen-reparto', '/ayuda', '/no-existe']
mal = []; ok = 0
def ve(c, t):
    global ok
    if c: ok += 1
    else: mal.append(t); print('  FALLA', t)
if F: F.mkdir(parents=True, exist_ok=True)
with sync_playwright() as w:
    b = w.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for W, H, M in ((1280, 900, 0), (1280, 720, 0), (390, 844, 1), (320, 640, 1)):
        titulos = set()
        for r in R:
            c = b.new_context(viewport={'width': W, 'height': H}, has_touch=bool(M), is_mobile=bool(M)); p = c.new_page(); er = []
            p.on('pageerror', lambda e: er.append(str(e))); p.on('response', lambda x: er.append(f'{x.status} {x.url}') if x.status >= 400 and not x.url.endswith('/no-existe') else None)
            p.goto(B + r, wait_until='networkidle'); p.wait_for_timeout(500); n = f'{W}x{H} {r}'
            d = p.evaluate('''()=>({t:document.title,h1:document.querySelectorAll('h1').length,d:document.querySelector('meta[name=description]')?.content.length,x:document.documentElement.scrollWidth-innerWidth,
              i:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),a:[...document.images].filter(i=>!i.hasAttribute('alt')).length,
              k:/canela\\s?kit|brava/i.test(document.documentElement.outerHTML.replace(/canelakit-(web|tesoro)\\.wilmeran/g,'')),l:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')),v:/\\{\\{|undefined|\\[object/.test(document.body.innerText),
              j:[...document.querySelectorAll('script[type*=ld]')].every(s=>JSON.parse(s.textContent))})''')
            ve(not er, f'{n}: errores {er[:3]}'); ve(d['h1'] == 1, f'{n}: {d["h1"]} títulos principales'); ve(d['x'] <= 0, f'{n}: se desborda {d["x"]}px'); ve(not d['i'] and not d['a'], f'{n}: imágenes {d["i"]} {d["a"]}')
            ve(not d['k'], f'{n}: nombra CanelaKit o usa «brava»'); ve(not d['v'], f'{n}: texto sin llenar'); ve(d['t'] not in titulos and d['d'] and d['d'] <= 160, f'{n}: título repetido o descripción'); titulos.add(d['t'])
            if W == 1280 and H == 900:
                for l in {x.split('#')[0] for x in d['l'] if x.startswith('/')}:
                    try: s = urllib.request.urlopen(B + l).status
                    except Exception as e: s = str(e)
                    ve(s == 200, f'{n}: enlace {l} → {s}')
                for l in {x for x in d['l'] if '#' in x}:
                    a, _, h = l.partition('#')
                    if h and (a in ('', r)): ve(p.locator(f'[id="{h}"]').count() == 1, f'{n}: ancla {l}')
            if F: p.screenshot(path=str(F / f'{W}x{H}{r.replace("/", "_")}.png'))
            c.close()
        # Recorridos
        c = b.new_context(viewport={'width': W, 'height': H}, has_touch=bool(M), is_mobile=bool(M)); p = c.new_page(); er = []; p.on('pageerror', lambda e: er.append(str(e))); t = f'{W}x{H}'
        p.goto(B + '/', wait_until='networkidle'); ve('abre' in p.locator('#nela').get_attribute('class'), f'{t}: la primera vez se ve la apertura'); p.wait_for_timeout(4500)
        p.reload(wait_until='networkidle'); ve('abre' not in p.locator('#nela').get_attribute('class').split(), f'{t}: la segunda vez no se repite')
        if M:
            m = p.locator('[data-on*="alternarMenu"]'); m.click(); p.wait_for_timeout(700); ve(m.get_attribute('aria-expanded') == 'true', f'{t}: abre el menú')
            if F: p.screenshot(path=str(F / f'{t}_menu.png'))
            m.click(); p.wait_for_timeout(500); ve(m.get_attribute('aria-expanded') == 'false', f'{t}: cierra el menú')
        else:
            m = p.locator('[data-on*="capps"]').first; m.click(); p.wait_for_timeout(600); ve(m.get_attribute('aria-expanded') == 'true', f'{t}: abre Apps')
            if F: p.screenshot(path=str(F / f'{t}_menu.png'))
            p.keyboard.press('Escape'); p.wait_for_timeout(500); ve(m.get_attribute('aria-expanded') == 'false', f'{t}: Escape cierra')
        for k in range(1, 6):
            x = p.locator(f'[data-on*="click:ir{k}"]'); x.scroll_into_view_if_needed(); x.click(); p.wait_for_timeout(500)
        for k in (2, 3, 1): p.locator(f'[data-on*="click:ver{k}"]').click(); p.wait_for_timeout(300)
        e = p.locator('[data-on*="escuchar"]').first; a = p.locator('#nela').inner_html(); e.scroll_into_view_if_needed(); e.click(); p.wait_for_timeout(700); ve(p.locator('#nela').inner_html() != a, f'{t}: Escuchar responde')
        p.goto(B + '/noticias', wait_until='networkidle'); f = lambda: p.locator('.fila-n:not([hidden])').count(); n0 = f(); ve(n0 == 8, f'{t}: noticias al inicio {n0}')
        p.locator('[data-on*="verMas"]').click(); p.wait_for_timeout(500); tot = f(); ve(tot > 8, f'{t}: ver más {tot}')
        for x in p.locator('[data-tema]').all()[1:]:
            x.click(); p.wait_for_timeout(450); ve(f() == int(x.locator('span').inner_text()), f'{t}: tema {x.inner_text()} muestra {f()}')
        ve(not er, f'{t}: errores en los recorridos {er[:3]}'); c.close(); print(t, 'listo')
    # Pantallas bajas (720p con la barra del navegador): cada bloque entra entero debajo del menú, con 60 px de margen por el aire de arriba y abajo
    for W, H in ((1280, 585), (1366, 633)):
        c = b.new_context(viewport={'width': W, 'height': H}); p = c.new_page()
        for r in R[:5] + ['/ayuda']:
            p.goto(B + r, wait_until='networkidle'); p.wait_for_timeout(300)
            for q, a in p.evaluate('''()=>[...document.querySelectorAll('.cheka,.cambio,.demo,.fin,.portada,.lado,.app-g,.pie-2')].map(e=>[e.className.toString().split(' ')[0],Math.round(e.getBoundingClientRect().height)])'''):
                ve(a <= H - 78 + 60 + (78 if q == 'lado' else 0), f'{W}x{H} {r}: {q} mide {a} y no entra')
        c.close()
    # Sin JavaScript y con movimiento reducido
    c = b.new_context(java_script_enabled=False); p = c.new_page(); p.goto(B + '/noticias'); ve('IGV' in p.inner_text('body') and p.locator('.fila-n').count() >= 20, 'sin JavaScript se leen las noticias'); p.goto(B + '/'); ve(p.locator('h1').is_visible(), 'sin JavaScript se ve el inicio'); c.close()
    b.close()
print(f'{ok} comprobaciones correctas, {len(mal)} fallas'); sys.exit(bool(mal))
