// Dirección, título, descripción y datos para Google de cada página. Salen de la página «Mapa» de la maqueta.
export const BASE = 'https://nelaapps.com';
export const PAGINAS = {
  Inicio: { ruta: '/', archivo: 'index.html', t: 'Nela Apps: apps para negocios en Perú', d: 'Apps sencillas para negocios peruanos. Empieza con Cheka, que avisa en voz alta cuando te pagan por Yape, Plin o tu banco. Gratis en pruebas.', carga: ['caja-frente-nela'] },
  Apps: { ruta: '/apps', archivo: 'apps.html', miga: 'Apps', t: 'Apps para tu negocio: Cheka, Tesoro y más | Nela Apps', d: 'Cheka ya avisa tus cobros en voz alta y Tesoro está en prueba abierta para sus usuarios. Mira para qué sirve cada app y cuáles vienen.' },
  Empezar: { ruta: '/empezar', archivo: 'empezar.html', miga: 'Empezar', t: 'Empieza gratis con Cheka en tres pasos | Nela Apps', d: 'Te inscribes, te escribimos por WhatsApp y escuchas tu primer cobro. Sin contratos ni tarjeta. Mira qué ve Cheka y qué nunca toca.' },
  Nosotros: { ruta: '/nosotros', archivo: 'nosotros.html', miga: 'Nosotros', tipo: 'AboutPage', t: 'Nosotros: el equipo peruano de Cheka | Nela Apps', d: 'Nela viene de Canela, una pitbull rescatada que cuidaba a los suyos. Conoce por qué hacemos apps claras y tranquilas para tu negocio.' },
  // Las noticias son el periódico nela noticias: lo construye cheka-web y se lee aquí mismo, en /noticias (fuera: no se arma aquí)
  Noticias: { ruta: '/noticias', fuera: true },
  NotaCheka: { ruta: '/noticias/cheka-gratis-en-pruebas', fuera: true },
  NotaProximas: { ruta: '/noticias/tesoro-catalogo-almacen-reparto', fuera: true },
  Ayuda: { ruta: '/ayuda', archivo: 'ayuda.html', miga: 'Ayuda', t: 'Ayuda y preguntas frecuentes | Nela Apps', d: 'Cuánto cuesta Cheka, qué necesitas para usarla y si puede mover tu plata. Respuestas claras y ayuda de una persona por WhatsApp.' },
  NoEncontrada: { ruta: '/404', fuera: true },
};
