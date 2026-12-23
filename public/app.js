// Web de CanelaKit: menú, kit que se toca y demo de una venta.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menú (Apps en computadora, Menú en celular)
  const menu = $('#menu');
  const ponerMenu = (abierto) => {
    menu.hidden = !abierto;
    $$('[data-menu]').forEach((b) => b.setAttribute('aria-expanded', String(abierto)));
    $$('.flecha').forEach((f) => (f.style.transform = abierto ? 'rotate(180deg)' : 'none'));
    const cel = $('button.cel[data-menu]');
    if (cel) cel.textContent = abierto ? 'Cerrar' : 'Menú';
  };
  $$('[data-menu]').forEach((b) => b.addEventListener('click', () => ponerMenu(menu.hidden)));
  $$('[data-cerrar]').forEach((a) => a.addEventListener('click', () => ponerMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) ponerMenu(false); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('header')) ponerMenu(false); });

  // Kit: tocar una pieza la levanta y dice qué hace
  const hace = ['', 'Catálogo: tu tienda con pedidos. En construcción', '', 'Clientes y cobros: en construcción'];
  // Lo que dice Cheka: cada toque, una cosa distinta. Voz de Keka armada con sus piezas, como en la app (no se usa la voz Celeste)
  const frases = [
    { txt: '«Juan te yapeó 25 soles»', a: ['/audio/moneda.wav', '/audio/keka-yape.mp3'] },
    { txt: '«Le yapeaste 85 soles a Pedro»', a: ['/audio/moneda-gasto.wav', '/audio/keka-gasto.mp3'] },
    { txt: '«María te plineó 48 soles con 50 céntimos»', a: ['/audio/moneda.wav', '/audio/keka-plin.mp3'] },
    { txt: '«Te sipearon 15 soles»', a: ['/audio/moneda.wav', '/audio/keka-sip.mp3'] },
    { txt: '«Ana te transfirió por Interbank. Falta ver el monto»', a: ['/audio/moneda.wav', '/audio/keka-falta.mp3'] },
    { txt: '«Luis te transfirió 120 soles por BCP»', a: ['/audio/moneda.wav', '/audio/keka-bcp.mp3'] },
    { txt: '«Le transferiste 200 soles a Rosa con BCP»', a: ['/audio/moneda-gasto.wav', '/audio/keka-gasto-banco.mp3'] },
  ];
  const textoDe = {};
  frases.forEach((f) => (textoDe[f.a[f.a.length - 1]] = f.txt));
  let frase = -1;
  let vecesCheka = 0;
  const giros = { 1: -2, 2: 1, 3: 2 };
  let activa = 0;
  const ponerKit = () => {
    $$('[data-t]').forEach((p) => {
      const n = +p.dataset.t;
      p.style.transform = activa === n ? `translateY(-9%) rotate(${giros[n]}deg)` : 'none';
    });
    ['g1', 'g2', 'g3'].forEach((g, i) => {
      const el = $(`[data-si="${g}"]`);
      el.hidden = activa !== i + 1;
      el.textContent = hace[activa];
    });
    $('#globos').style.justifyContent = ['center', 'flex-start', 'center', 'flex-end'][activa];
  };
  let tocado = false;
  const pistaKit = $('[data-si="g0"]');
  $$('[data-ver]').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.ver;
    // Cheka no se apaga al tocarla otra vez: dice la siguiente frase
    activa = n === 2 ? 2 : activa === n ? 0 : n;
    tocado = true;
    pistaKit.hidden = true;
    if (activa === 2) {
      frase = (frase + 1) % frases.length;
      hace[2] = frases[frase].txt;
      $('[data-si="g2"]').hidden = true;
      void $('[data-si="g2"]').offsetWidth; // vuelve a saltar el globo
      vecesCheka += 1;
    }
    ponerKit();
    if (activa === 2) hablar(frases[frase].a, null);
    else if (pista >= 0 && !boton) { audio.pause(); terminar(); }
  }));
  ponerKit();

  // Cheka en el celular (tarjeta de Cheka): canta sola mientras se ve
  const cel = $('.cel-cheka');
  let ultimoCanto = 0;
  function cantar(txt) {
    if (!cel) return;
    $('[data-canta-txt]', cel).textContent = txt;
    cel.classList.remove('suena');
    void cel.offsetWidth;
    cel.classList.add('suena');
    ultimoCanto = Date.now();
  }
  if (cel && 'IntersectionObserver' in window) {
    let n = 0;
    let reloj = 0;
    new IntersectionObserver(([e]) => {
      clearInterval(reloj);
      if (!e.isIntersecting) return;
      const toca = () => { if (Date.now() - ultimoCanto > 3500) cantar(frases[n++ % frases.length].txt); };
      toca();
      reloj = setInterval(toca, 4300);
    }, { threshold: 0.35 }).observe(cel);
  }

  // Escuchar a Cheka: moneda y voz de Keka, tres cobros seguidos
  const todas = ['/audio/moneda.wav', '/audio/keka-yape.mp3', '/audio/moneda.wav', '/audio/keka-plin.mp3', '/audio/moneda.wav', '/audio/keka-bcp.mp3'];
  let cola = todas;
  const audio = new Audio();
  let pista = -1;
  let boton = null;
  const terminar = () => {
    // La primera vez que Cheka habla en la caja, invita a tocarla otra vez
    if (pista >= 0 && !boton && activa === 2 && vecesCheka === 1) {
      pistaKit.textContent = 'Tócala otra vez';
      pistaKit.hidden = false;
      $('[data-si="g2"]').hidden = true;
    }
    pista = -1;
    $$('[data-escuchar]').forEach((b) => {
      b.classList.remove('sonando');
      $('[data-escuchar-txt]', b).textContent = b.dataset.texto;
    });
    boton = null;
  };
  const siguiente = () => {
    pista += 1;
    if (pista >= cola.length) return terminar();
    audio.src = cola[pista];
    if (textoDe[cola[pista]]) cantar(textoDe[cola[pista]]);
    audio.play().catch(terminar);
  };
  audio.addEventListener('ended', siguiente);
  audio.addEventListener('error', terminar);
  function hablar(lista, b) {
    if (pista >= 0) { audio.pause(); terminar(); }
    cola = lista;
    boton = b;
    if (b) {
      b.classList.add('sonando');
      if (b.dataset.texto) $('[data-escuchar-txt]', b).textContent = 'Escuchando…';
    }
    siguiente();
  }
  $$('[data-escuchar]').forEach((b) => b.addEventListener('click', () => {
    if (pista >= 0 && boton === b) { audio.pause(); terminar(); return; }
    hablar(todas, b);
  }));

  // Dudas: abrir y cerrar deslizando
  $$('.k details').forEach((d) => {
    const s = $('summary', d);
    let anim = null;
    s.addEventListener('click', (e) => {
      e.preventDefault();
      if (anim) anim.cancel();
      const cerrado = s.offsetHeight;
      const desde = d.offsetHeight;
      const abrir = !d.open;
      if (abrir) d.open = true;
      const hasta = abrir ? d.scrollHeight : cerrado;
      anim = d.animate({ height: [desde + 'px', hasta + 'px'] }, { duration: abrir ? 340 : 260, easing: 'cubic-bezier(.3,.8,.3,1)' });
      const p = s.nextElementSibling;
      if (abrir && p) p.animate({ opacity: [0, 1], transform: ['translateY(-8px)', 'none'] }, { duration: 340, easing: 'ease-out' });
      anim.onfinish = () => { if (!abrir) d.open = false; anim = null; };
    });
  });

  // Barra fija en celular: aparece cuando el botón del inicio ya no se ve y se va al llegar al cierre
  const barra = $('[data-barra]');
  if (barra && 'IntersectionObserver' in window) {
    let inicioVisible = true;
    let finVisible = false;
    const poner = () => barra.classList.toggle('ver', !inicioVisible && !finVisible);
    new IntersectionObserver(([e]) => { inicioVisible = e.isIntersecting || e.boundingClientRect.top > 0; poner(); })
      .observe($('[data-inicio-cta]'));
    new IntersectionObserver(([e]) => { finVisible = e.isIntersecting; poner(); })
      .observe($('[data-fin]'));
  }

  // Demo: un pedido que pasa por todas las apps
  const total = $$('[data-paso]').length;
  let paso = 1;
  const lugar = (n) => {
    const d = (n - paso + total) % total;
    if (d === 0) return ['none', 1];
    if (d === 1) return ['translate(50%, 40%) scale(.4) rotate(8deg)', 1];
    if (d === total - 1) return ['translate(-50%, 40%) scale(.4) rotate(-8deg)', 1];
    return ['translate(0, 55%) scale(.2)', 0];
  };
  const ponerPaso = () => {
    $$('[data-d]').forEach((im) => {
      const [t, o] = lugar(+im.dataset.d);
      im.style.transform = t;
      im.style.opacity = o;
    });
    $$('[data-si^="v"]').forEach((g) => (g.hidden = g.dataset.si !== `v${paso}`));
    $$('[data-paso]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.paso === paso)));
  };
  // Avanza sola mientras se ve; si la persona toca un paso, se queda donde eligió
  let solo = true;
  let reloj = 0;
  $$('[data-paso]').forEach((b) => b.addEventListener('click', () => {
    solo = false;
    clearInterval(reloj);
    paso = +b.dataset.paso;
    ponerPaso();
  }));
  ponerPaso();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      clearInterval(reloj);
      if (e.isIntersecting && solo) reloj = setInterval(() => { paso = (paso % total) + 1; ponerPaso(); }, 3400);
    }, { threshold: 0.4 }).observe($('#demo'));
  }
})();
