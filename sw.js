// Guarda la app en el teléfono para usarla sin conexión. Cambiá el número al actualizar archivos.
// Comparte dominio con otras apps: solo toca sus propias copias.
const PRE="guia-tc-rm-", V=PRE+"2", A=["./","index.html","datos.js","planos.js","app.js","manifest.webmanifest","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Responde con lo guardado y, si hay señal, actualiza la copia para la próxima vez.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const red=caches.open(V).then(async c=>{const n=await fetch(e.request);if(n.ok||n.type==="opaque")await c.put(e.request,n.clone());return n});
  e.waitUntil(red.catch(()=>{}));
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||red))});
