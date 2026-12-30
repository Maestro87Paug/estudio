# regenera sw.js: ejecutar tras cambiar cualquier archivo de la web
import glob, hashlib, json
F = ['index.html', 'styles.css', 'app.js', 'dibujos.js', 'temas-1-3.js', 'temas-4-5.js', 'tema-6.js', 'cuestionario.js', 'daypos.js', 'probables.js', 'manifest.webmanifest']
F += sorted(f.replace('\\', '/') for f in glob.glob('fonts/*.woff2') + glob.glob('img/*'))
v = hashlib.sha256(b''.join(open(f, 'rb').read() for f in F)).hexdigest()[:10]
T = '''/* Guarda la web entera en el móvil para leerla sin conexión.
   Si cambias algún archivo, cambia también VERSION: así los móviles bajan la nueva. */
const VERSION = 'is1-@V';
const ARCHIVOS = @F;
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('is1-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
'''
open('sw.js', 'w', encoding='utf-8', newline='').write(T.replace('@V', v).replace('@F', json.dumps(['./'] + F)))
print(v, len(F))
