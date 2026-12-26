// Keeps the app and its messages available offline. Newest version first, saved copy if there is no connection.
const C='tdf-1',SHELL=['./','posts.json','art.jpg','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tdf-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&!font))return;
 const save=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r};
 if(font)e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(save)));
 else e.respondWith(fetch(e.request).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
