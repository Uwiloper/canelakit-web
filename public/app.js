// Comportamiento de la web de Nela Apps: menú, caja, voz, pedido, noticias y animaciones.
// El HTML ya trae todo el contenido; esto solo lo mueve. Las páginas se arman con herramientas/paginas/armar.mjs.
class Nela {
  constructor(raiz) {
    this.raiz = { current: raiz }; this.ruta = raiz.dataset.ruta;
    this.state = { abierto: false, activa: 0, paso: 1, frase: 0, sonando: false, recorriendo: false, menu: null, grupo: 'a', tema: 'Todas', todas: false, copiado: false };
    this.state.llegada = this.comoLlega();
    this.medidas = {};
    this.frases = [
      ['«Juan te yapeó 25 soles»', '/audio/keka-yape.mp3'],
      ['«María te plineó 48 soles con 50»', '/audio/keka-plin.mp3'],
      ['«Luis te transfirió 120 soles por BCP»', '/audio/keka-bcp.mp3']
    ];
    this.puntos = [...raiz.querySelectorAll('[data-b]')].map((el) => [el, Object.entries(JSON.parse(el.dataset.b))]);
    this.textos = [...raiz.querySelectorAll('[data-t]')]; this.filas = [...raiz.querySelectorAll('[data-nota]')];
    if (raiz.matches('[data-b]')) this.puntos.push([raiz, Object.entries(JSON.parse(raiz.dataset.b))]);
    // Un solo lugar atiende cada botón; la función sale siempre del último estado
    raiz.querySelectorAll('[data-on]').forEach((el) => el.dataset.on.split(' ').forEach((x) => { const [ev, f] = x.split(':'); el.addEventListener(ev, (e) => this.v[f](e)); }));
    raiz.querySelectorAll('[data-tema]').forEach((b) => b.addEventListener('click', () => this.setState({ tema: b.dataset.tema })));
    this.pinta(); this.componentDidMount();
  }
  setState(x, luego) { const antes = this.state; this.state = { ...antes, ...x }; this.pinta(); this.componentDidUpdate(null, antes); if (luego) luego(); }
  // Escribe solo lo que cambió
  pinta() {
    const v = this.v = this.renderVals();
    this.puntos.forEach(([el, l]) => l.forEach(([a, t]) => { const x = t.replace(/\{(\w+)\}/g, (_, k) => v[k]); if (el.getAttribute(a) !== x) el.setAttribute(a, x); }));
    this.textos.forEach((el) => { const x = v[el.dataset.t]; if (x != null && el.textContent !== x) el.textContent = x; });
    if (this.filas.length) this.filtra(v);
  }
  // Noticias: todas están en la página; aquí se decide cuáles se ven
  filtra(v) {
    const { tema, todas } = this.state; let n = 0;
    this.filas.forEach((f) => { const va = tema === 'Todas' ? !('arriba' in f.dataset) : f.dataset.nota === tema; if (va) n++; f.hidden = !va || (tema === 'Todas' && !todas && n > 8); });
    this.raiz.current.querySelectorAll('[data-tema]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tema === tema));
    const si = { todoTema: tema === 'Todas', hayMas: tema === 'Todas' && !todas && n > 8 };
    this.raiz.current.querySelectorAll('[data-si]').forEach((d) => { d.hidden = !si[d.dataset.si]; });
    const mas = this.raiz.current.querySelector('[data-t="textoMas"]'); if (mas) mas.textContent = 'Ver ' + (n - 8) + ' noticias más';
  }
  componentDidMount() {
    this.morph();
    this.marcar(true);
    this.marcarTema(true);
    this.guia(null, true);
    this.aparecer();
    this.anota();
    this.fuera = (e) => {
      if (!this.state.abierto && !this.state.menu) return;
      const nav = this.raiz.current && this.raiz.current.querySelector('header nav');
      if (e.key ? e.key === 'Escape' : nav && !nav.contains(e.target)) { const m = this.state.menu; this.setState({ abierto: false, menu: null }); if (e.key && m) nav.querySelector('[data-g="' + m + '"]').focus(); }
    };
    document.addEventListener('pointerdown', this.fuera);
    document.addEventListener('keydown', this.fuera);
    this.medir = () => {
      const alta = window.innerHeight > 2000;
      if (alta !== (this.state.llegada === 'quieta')) this.setState({ llegada: this.comoLlega() }, () => { this.aparecer(); this.anota(); });
       this.medidas = {}; this.morph(); this.marcar(true); this.marcarTema(true); this.guia(this.state.menu, true); this.cajon(); };
    window.addEventListener('resize', this.medir);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(this.medir);
  }
  componentDidUpdate(antes, estado) {
    this.morph();
    if (!estado || estado.paso !== this.state.paso) this.marcar(false);
    const va = this.state.tema + this.state.todas, venia = this.vista || 'Todasfalse';
    this.vista = va;
    if (this.menuVisto !== this.state.menu) this.cajon();
    if (va !== venia) { this.marcarTema(false); this.entrar(va === 'Todastrue' && venia === 'Todasfalse' ? 8 : 0); }
  }
  quieto() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  // Cuando cambia el texto de un botón o globo, su tamaño pasa de uno a otro sin saltar
  morph() {
    if (!this.raiz.current) return;
    this.raiz.current.querySelectorAll('[data-morph]').forEach((el) => {
      const id = el.dataset.morph, txt = el.querySelector('[data-texto]'), a = this.medidas[id];
      if (a && a.t === txt.textContent) return;
      if (a && a.anim) a.anim.cancel();
      const w = el.offsetWidth, nuevo = { t: txt.textContent, w };
      if (a && a.w && w && !this.quieto()) {
        nuevo.anim = el.animate([{ width: a.w + 'px' }, { width: w + 'px' }], { duration: 480, easing: 'cubic-bezier(.3,1.25,.4,1)' });
        txt.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 70, fill: 'backwards', easing: 'ease-out' });
      }
      this.medidas[id] = nuevo;
    });
  }
  // La marca amarilla viaja al paso elegido y toma su alto final
  marcar(directo) {
    const r = this.raiz.current, m = r && r.querySelector('.marca');
    if (!m) return;
    let y = 0, alto = 0;
    [...r.querySelectorAll('.paso')].forEach((b, i) => {
      const d = b.querySelector('.det'), base = b.offsetHeight - d.offsetHeight;
      if (i + 1 < this.state.paso) y += base + 8;
      if (i + 1 === this.state.paso) alto = base + d.firstElementChild.firstElementChild.offsetHeight;
    });
    if (directo) m.style.transition = 'none';
    m.style.transform = 'translateY(' + y + 'px)';
    m.style.height = alto + 'px';
    if (directo) { void m.offsetWidth; m.style.transition = ''; }
  }
  // La pastilla oscura viaja al tema elegido y toma su ancho
  marcarTema(directo) {
    const r = this.raiz.current, m = r && r.querySelector('.tema-m'), b = r && r.querySelector('.temas [aria-pressed="true"]');
    if (!m || !b) return;
    if (directo) m.style.transition = 'none';
    m.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
    m.style.width = b.offsetWidth + 'px'; m.style.height = b.offsetHeight + 'px';
    if (directo) { void m.offsetWidth; m.style.transition = ''; }
  }
  entrar(desde) {
    if (this.quieto()) return;
    [...this.raiz.current.querySelectorAll('.fila-n:not([hidden])')].slice(desde, desde + 8).forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 35, fill: 'backwards', easing: 'cubic-bezier(.2,.9,.3,1)' }));
  }
  // El fondo crema sigue al mouse y descansa en la página actual
  guia(g, directo) {
    const r = this.raiz.current, m = r && r.querySelector('.guia-m');
    if (!m) return;
    const b = (g && r.querySelector('.guia [data-g="' + g + '"]')) || r.querySelector('.guia [aria-current="page"]');
    if (!b || !b.offsetWidth) { m.style.opacity = 0; return; }
    if (directo || m.style.opacity !== '1') m.style.transition = 'opacity .2s';
    m.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
    m.style.width = b.offsetWidth + 'px'; void m.offsetWidth; m.style.transition = ''; m.style.opacity = '1';
  }
  // Un solo cajón cambia de alto y de contenido, según el menú
  cajon() {
    const r = this.raiz.current, c = r && r.querySelector('.cajon'), orden = ['apps', 'noticias', 'ayuda'];
    if (!c) return;
    const n = this.state.menu, a = this.menuVisto;
    c.querySelectorAll('.hoja').forEach((h) => {
      const k = h.dataset.hoja, dif = n && a ? Math.sign(orden.indexOf(k) - orden.indexOf(k === n ? a : n)) : 0;
      h.style.setProperty('--d', dif * 60 + 'px');
      if (k === n) { h.style.transition = 'none'; void h.offsetWidth; h.style.transition = ''; }
      if (n) h.classList.toggle('on', k === n);
    });
    const h = n && c.querySelector('.h-' + n);
    c.style.height = h ? h.offsetHeight + 'px' : '0px';
    this.menuVisto = n;
    this.guia(n);
  }
  menu(n, espera) { clearTimeout(this.espera); this.espera = setTimeout(() => { if (this.state.menu !== n) { this.desde = Date.now(); this.setState({ menu: n }); } }, espera); }
  // Cada bloque entra una vez al aparecer y sale por el lado contrario
  aparecer() {
    const r = this.raiz.current;
    if (this.ojo) this.ojo.disconnect();
    if (!r || this.quieto() || this.state.llegada === 'quieta' || !window.IntersectionObserver) { if (r) r.querySelectorAll('[data-v]').forEach((e) => delete e.dataset.v); return; }
    const lados = (els) => els.forEach((e, i) => { e.dataset.m = i % 2 ? 'der' : 'izq'; });
    const q = (s) => [...r.querySelectorAll(s)];
    q('.cheka, .cambio, .foto, article .im').forEach((e) => { e.dataset.m = 'crece'; });
    q('main .mini4, main .dos, .demo, .lado, .fin, .portada, .portada-n, .lazo, .dudas, .arti, .pie-2').forEach((g) => lados([...g.children].filter((e) => !e.dataset.m)));
    q('main h1:not(.inicio-t), main h1 + p, main h2, main section h2 + p, main .fila, main .hacer, .cabeza-n, .temas, .firma, #nosotros p').forEach((e) => { const p = e.parentElement.closest('[data-m]'); if (!e.dataset.m && (!p || getComputedStyle(p).display === 'contents') && !e.closest('.texto, .cheka, .lista-n')) e.dataset.m = 'sube'; });
    q('[data-cae]').forEach((e) => { e.dataset.m = 'cae'; });
    const todos = q('[data-m]');
    todos.forEach((e) => { e.dataset.v = 'abajo'; });
    this.ojo = new IntersectionObserver((es) => es.forEach((x) => {
      const figuras = x.target.classList.contains('marca-pie');
      if (figuras) { if (x.isIntersecting) x.target.querySelectorAll('[data-cae]').forEach((e) => { e.dataset.v = 'dentro'; }); return; }
      x.target.dataset.v = x.isIntersecting ? 'dentro' : x.boundingClientRect.top < window.innerHeight / 2 ? 'arriba' : 'abajo';
    }), { rootMargin: '-7% 0px -9% 0px' });
    todos.forEach((e) => { if (e.dataset.m !== 'cae') this.ojo.observe(e); });
    q('.marca-pie').forEach((e) => this.ojo.observe(e));
  }
  // Decide qué animación toca al llegar a una página
  comoLlega() {
    if (window.innerHeight > 2000) return 'quieta';
    let vista = false;
    try { vista = !!sessionStorage.getItem('nela-apertura'); } catch (e) {}
    return this.ruta === '/' && !vista ? 'abre' : 'breve';
  }
  anota() { if (this.state.llegada === 'abre') { try { sessionStorage.setItem('nela-apertura', '1'); } catch (e) {} } }
  copiar() {
    const listo = () => { this.setState({ copiado: true }); clearTimeout(this.aviso); this.aviso = setTimeout(() => this.setState({ copiado: false }), 2200); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.origin + this.ruta).then(listo, () => {});
  }
  callar() { if (this.audio) { this.audio.onended = this.audio.onerror = null; this.audio.pause(); this.audio = null; } this.setState({ sonando: false }); }
  hablar(n, hasta) {
    if (this.audio) { this.audio.onended = this.audio.onerror = null; this.audio.pause(); }
    this.setState({ frase: n, sonando: true });
    const a = this.audio = new Audio(this.frases[n][1]);
    const sigue = () => { if (this.audio !== a) return; if (n < hasta) this.hablar(n + 1, hasta); else this.callar(); };
    a.onended = sigue;
    const p = a.play();
    // Si el navegador no puede sonar, las frases igual pasan escritas
    if (p && p.catch) p.catch(() => { if (this.audio === a) setTimeout(sigue, 2200); });
  }
  tocar(n) {
    if (n === 2) {
      const f = this.state.activa === 2 ? (this.state.frase + 1) % 3 : 0;
      this.setState({ activa: 2 });
      this.hablar(f, f);
    } else { this.callar(); this.setState({ activa: this.state.activa === n ? 0 : n }); }
  }
  ir(n) { clearTimeout(this.reloj); this.setState({ paso: n, recorriendo: false }); }
  recorrer() {
    clearTimeout(this.reloj);
    if (this.state.recorriendo) { this.setState({ recorriendo: false }); return; }
    const va = (n) => {
      this.setState({ paso: n, recorriendo: true });
      this.reloj = setTimeout(() => n < 5 ? va(n + 1) : this.setState({ recorriendo: false }), 2400);
    };
    va(1);
  }
  renderVals() {
    const { abierto, activa, paso, frase, sonando, recorriendo } = this.state;
    const sube = (n, g) => activa === n ? 'translateY(-9%) rotate(' + g + 'deg)' : 'none';
    const dicho = this.frases[frase][0], v = {};
    [1, 2, 3, 4, 5].forEach((n) => {
      const d = (n - paso + 5) % 5;
      v['d' + n] = ['none', 'translate(50%, 40%) scale(.4) rotate(8deg)', 'translate(0, 55%) scale(.2)', 'translate(0, 55%) scale(.2)', 'translate(-50%, 40%) scale(.4) rotate(-8deg)'][d];
      v['o' + n] = d === 2 || d === 3 ? 0 : 1;
      v['a' + n] = paso === n;
      v['ir' + n] = () => this.ir(n);
    });
        return {
      ...v,
      xapps: this.state.menu === 'apps', eapps: (e) => { if (e.pointerType === 'mouse') { this.guia('apps'); this.menu('apps', this.state.menu ? 60 : 130); } }, capps: () => { clearTimeout(this.espera); const ya = this.state.menu === 'apps'; if (ya && Date.now() - this.desde < 400) return; this.desde = Date.now(); this.setState({ menu: ya ? null : 'apps' }); },
      xnoticias: this.state.menu === 'noticias', enoticias: (e) => { if (e.pointerType === 'mouse') { this.guia('noticias'); this.menu('noticias', this.state.menu ? 60 : 130); } }, cnoticias: () => { clearTimeout(this.espera); const ya = this.state.menu === 'noticias'; if (ya && Date.now() - this.desde < 400) return; this.desde = Date.now(); this.setState({ menu: ya ? null : 'noticias' }); },
      xayuda: this.state.menu === 'ayuda', eayuda: (e) => { if (e.pointerType === 'mouse') { this.guia('ayuda'); this.menu('ayuda', this.state.menu ? 60 : 130); } }, cayuda: () => { clearTimeout(this.espera); const ya = this.state.menu === 'ayuda'; if (ya && Date.now() - this.desde < 400) return; this.desde = Date.now(); this.setState({ menu: ya ? null : 'ayuda' }); },
      ya: this.state.grupo === 'a', wa: this.state.grupo === 'a' ? 'doblez on' : 'doblez', za: () => this.setState({ grupo: 'a' }),
      yb: this.state.grupo === 'b', wb: this.state.grupo === 'b' ? 'doblez on' : 'doblez', zb: () => this.setState({ grupo: 'b' }),
      yc: this.state.grupo === 'c', wc: this.state.grupo === 'c' ? 'doblez on' : 'doblez', zc: () => this.setState({ grupo: 'c' }),
      enada: (e) => { if (e.pointerType === 'mouse') { this.guia(e.currentTarget.dataset.g); this.menu(null, 160); } },
      quedar: () => { if (!this.state.menu) clearTimeout(this.espera); }, salir: (e) => { if (e.pointerType === 'mouse') { this.guia(null); this.menu(null, 240); } },
      perder: (e) => { if (this.state.menu && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) this.setState({ menu: null }); },
      arriba: () => window.scrollTo({ top: 0, behavior: this.quieto() ? 'auto' : 'smooth' }),
      tituloLista: this.state.tema === 'Todas' ? 'Lo último' : this.state.tema, verMas: () => this.setState({ todas: true }),
      copiar: () => this.copiar(), textoCopiar: this.state.copiado ? 'Enlace copiado' : 'Copiar enlace',
      abierto, claseNav: abierto || this.state.menu ? 'nav abierta' : 'nav', claseCajon: this.state.menu ? 'cajon on' : 'cajon', textoMenu: abierto ? 'Cerrar' : 'Menú',
      claseRaiz: 'k ' + this.state.llegada, cerrar: () => { clearTimeout(this.espera); this.setState({ abierto: false, menu: null }); },
      alternarMenu: () => this.setState({ abierto: !abierto }),
      t1: sube(1, -2), t2: sube(2, 1), t3: sube(3, 2),
      ver1: () => this.tocar(1), ver2: () => this.tocar(2), ver3: () => this.tocar(3),
      claseAviso: 'aviso a' + activa,
      texto: ['Toca una pieza', 'Catálogo, en construcción', dicho, 'Tesoro, en construcción'][activa],
      claseEscuchar: sonando ? 'escuchar bt suena' : 'escuchar bt',
      claseCel: sonando ? 'cel-cheka suena' : 'cel-cheka',
      textoEscuchar: sonando ? 'Detener' : 'Escuchar a Cheka', frase: dicho,
      escuchar: () => sonando ? this.callar() : this.hablar(0, 2),
      globo: ['Rosa pidió 3 polos', '«Rosa te yapeó 45 soles»', 'Pedido de Rosa, pagado', 'Quedan 9 polos', '«Tu pedido va en camino»'][paso - 1],
      textoRecorrido: recorriendo ? 'Paso ' + paso + ' de 5' : 'Ver el recorrido completo',
      recorrer: () => this.recorrer()
    };
  }
}
const nela = document.getElementById('nela');
if (nela) new Nela(nela);
