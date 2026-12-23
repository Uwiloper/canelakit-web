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
  const hace = ['', 'Catálogo: tu tienda con pedidos. En construcción', 'Cheka te avisa cuando te pagan', 'Clientes y cobros: en construcción'];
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
  $$('[data-ver]').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.ver;
    activa = activa === n ? 0 : n;
    if (!tocado) { tocado = true; $('[data-si="g0"]').hidden = true; }
    ponerKit();
  }));
  ponerKit();

  // Escuchar a Cheka: moneda y voz, tres cobros seguidos (los audios son los de la web de Cheka)
  const cola = ['/audio/moneda.wav', '/audio/voz-yape.mp3', '/audio/moneda.wav', '/audio/voz-plin.mp3', '/audio/moneda.wav', '/audio/voz-bcp.mp3'];
  const audio = new Audio();
  let pista = -1;
  let boton = null;
  const terminar = () => {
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
    audio.play().catch(terminar);
  };
  audio.addEventListener('ended', siguiente);
  audio.addEventListener('error', terminar);
  $$('[data-escuchar]').forEach((b) => b.addEventListener('click', () => {
    if (pista >= 0) {
      const mismo = boton === b;
      audio.pause();
      terminar();
      if (mismo) return;
    }
    boton = b;
    b.classList.add('sonando');
    if (b.dataset.texto) $('[data-escuchar-txt]', b).textContent = 'Escuchando…';
    siguiente();
  }));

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

  // Demo: una venta en tres pasos
  let paso = 1;
  const lugar = (n) => n === paso ? 'none'
    : (n - paso + 3) % 3 === 1 ? 'translate(50%, 40%) scale(.4) rotate(8deg)'
    : 'translate(-50%, 40%) scale(.4) rotate(-8deg)';
  const ponerPaso = () => {
    $$('[data-d]').forEach((im) => (im.style.transform = lugar(+im.dataset.d)));
    ['v1', 'v2', 'v3'].forEach((v, i) => ($(`[data-si="${v}"]`).hidden = paso !== i + 1));
    $$('[data-paso]').forEach((b) => {
      const on = +b.dataset.paso === paso;
      b.setAttribute('aria-pressed', String(on));
      b.style.background = on ? '#FFC52E' : '#7A2B0F';
      b.style.color = on ? '#35160A' : '#FFFFFF';
    });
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
      if (e.isIntersecting && solo) reloj = setInterval(() => { paso = (paso % 3) + 1; ponerPaso(); }, 3200);
    }, { threshold: 0.4 }).observe($('#demo'));
  }
})();
