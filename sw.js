// guarda la app para usarla sin internet; con internet siempre trae la version nueva
const C='pandora';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icono-180.png','icono-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;if(/pc\.html|\.zip$/.test(u.pathname))return;const k=e.request.mode=='navigate'?'./':e.request;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(q=>q.put(k,c)))}return r}).catch(()=>caches.match(k)))});
