"""Mide cada página como en un celular lento con 4G y falla si se pasa del tope. Uso: python herramientas/pruebas/velocidad.py http://localhost:4370"""
import sys, re
from pathlib import Path
from playwright.sync_api import sync_playwright
TOPE = {'visto': 2500, 'salto': 0.1, 'peso': 450, 'pedidos': 35}  # milisegundos, desplazamiento, KB y archivos al entrar
B = sys.argv[1].rstrip('/'); R = [x for x in re.findall(r"ruta: '([^']+)'", (Path(__file__).parents[1] / 'paginas/datos.mjs').read_text(encoding='utf-8')) if x != '/404']; mal = 0
JS = "window.q={l:0,c:0};new PerformanceObserver(x=>x.getEntries().forEach(e=>q.l=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(x=>x.getEntries().forEach(e=>{if(!e.hadRecentInput)q.c+=e.value})).observe({type:'layout-shift',buffered:true})"
def mide(b, r):
    c = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2); p = c.new_page(); s = c.new_cdp_session(p); t = [0, 0]
    s.send('Network.enable'); s.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 150, 'downloadThroughput': 2e5, 'uploadThroughput': 9e4}); s.send('Emulation.setCPUThrottlingRate', {'rate': 4})
    s.on('Network.loadingFinished', lambda e: (t.__setitem__(0, t[0] + e['encodedDataLength']), t.__setitem__(1, t[1] + 1))); p.add_init_script(JS); p.goto(B + r, wait_until='load'); p.wait_for_timeout(4000); q = p.evaluate('q'); c.close()
    return {'visto': round(q['l']), 'salto': round(q['c'], 3), 'peso': round(t[0] / 1024), 'pedidos': t[1]}
with sync_playwright() as w:
    b = w.chromium.launch()
    for r in R:
        v = sorted((mide(b, r) for _ in range(3)), key=lambda x: x['visto'])[1]; x = [k for k in TOPE if v[k] > TOPE[k]]; mal += bool(x); print('FALLA' if x else 'ok   ', r.ljust(46), v)
    b.close()
sys.exit(bool(mal))
