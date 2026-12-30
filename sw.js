self.addEventListener('install',e=>{e.waitUntil(caches.open('v1').then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
