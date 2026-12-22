const C="iching-v3",F=["./","index.html","app.css","data.js","app.js","manifest.webmanifest","icon-192.png","icon-512.png","privacy.html"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>{if(e.request.method==="GET")e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
