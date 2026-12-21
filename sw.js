// Dijital İş Etüdü V2.1 — only static app shell, never API responses or videos.
const CACHE='etudu-shell-v21-20261221-plan-ui-capacity-3';
const SHELL=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);const r=await fetch(SHELL,{cache:'reload'});if(!r.ok)throw Error('Uygulama kopyası indirilemedi');await c.put(SHELL,r);await self.skipWaiting()})())});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('etudu-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),scope=new URL(self.registration.scope);if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==scope.origin||!(u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html'))return;
event.respondWith((async()=>{const c=await caches.open(CACHE);try{const fresh=await fetch(r);if(fresh.ok){await c.put(SHELL,fresh.clone());return fresh}throw Error('HTTP '+fresh.status)}catch{const cached=await c.match(SHELL);return cached||new Response('İlk kullanım için internet bağlantısı gerekli.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}})())});
