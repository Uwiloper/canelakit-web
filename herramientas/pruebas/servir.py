"""Prende la web en local con las direcciones reales y comprimida, como la entrega Cloudflare. Uso: python herramientas/pruebas/servir.py [puerto]"""
import gzip, http.server, sys, mimetypes
from pathlib import Path
D = Path(__file__).resolve().parents[2] / 'public'; mimetypes.add_type('font/woff2', '.woff2'); mimetypes.add_type('image/webp', '.webp')
class H(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def do_GET(s):
        r = s.path.split('?')[0].split('#')[0]; f = (D / r.lstrip('/')).resolve(); ok = 200
        if r == '/': f = D / 'index.html'
        elif not f.is_file(): f = Path(f'{f}.html')
        if D not in f.parents or not f.is_file(): f, ok = D / '404.html', 404
        t = mimetypes.guess_type(f.name)[0] or 'text/plain'; b = f.read_bytes(); s.send_response(ok)
        if (t.startswith('text') or 'javascript' in t or 'svg' in t) and 'gzip' in s.headers.get('Accept-Encoding', ''): b = gzip.compress(b); s.send_header('Content-Encoding', 'gzip')
        s.send_header('Content-Type', t); s.send_header('Content-Length', str(len(b))); s.end_headers(); s.wfile.write(b)
    def log_message(s, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 4370), H).serve_forever()
