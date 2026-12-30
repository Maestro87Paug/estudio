/* Guarda la web entera en el móvil para leerla sin conexión.
   Si cambias algún archivo, cambia también VERSION: así los móviles bajan la nueva. */
const VERSION = 'is1-f736a944db';
const ARCHIVOS = ["./", "index.html", "styles.css", "app.js", "dibujos.js", "temas-1-3.js", "temas-4-5.js", "tema-6.js", "cuestionario.js", "daypos.js", "probables.js", "manifest.webmanifest", "fonts/GeistMono-Variable.woff2", "fonts/GeistPixel-Circle.woff2", "img/answer.webp", "img/bookapp.webp", "img/ciclovida.webp", "img/contexto.webp", "img/distinto.webp", "img/employee.webp", "img/icono-192.png", "img/icono-512.png", "img/k232.webp", "img/k233.webp", "img/k236.webp", "img/k239.webp", "img/k240.webp", "img/k243.webp", "img/k251.webp", "img/k256.webp", "img/k257.webp", "img/k259.webp", "img/k264.webp", "img/k266.webp", "img/k269.webp", "img/k279.webp", "img/k284.webp", "img/k286.webp", "img/mona.webp", "img/navegabilidad.webp", "img/owns.webp", "img/rectangle.webp", "img/restriccion.webp", "img/roles.webp", "img/rup.webp", "img/scrum.webp", "img/secuencia.webp", "img/xpcodigo.webp", "img/xpdesarrollo.webp", "img/xpiteracion.webp", "img/xppracticas.webp", "img/xpproyecto.webp"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('is1-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
