// garde le jeu sur le téléphone pour y jouer sans réseau
const C='bille-3d94bc4f',L=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/sw.js'))return;const page=e.request.mode==='navigate';
  const reseau=()=>(page?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(page?'./':e.request,k)))}return r});
  e.respondWith(page?reseau().catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||reseau()))});
