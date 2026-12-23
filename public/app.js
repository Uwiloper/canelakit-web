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
  const hace = ['', 'Catálogo muestra lo que vendes', 'Cheka te avisa cuando te pagan', 'Clientes: quién te pagó y quién te debe'];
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
  $$('[data-ver]').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.ver;
    activa = activa === n ? 0 : n;
    ponerKit();
  }));
  ponerKit();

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
  $$('[data-paso]').forEach((b) => b.addEventListener('click', () => { paso = +b.dataset.paso; ponerPaso(); }));
  ponerPaso();
})();
