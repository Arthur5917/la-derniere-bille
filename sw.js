// garde le jeu sur le téléphone pour y jouer sans réseau
const C='bille-df4c2ca6',L=['./','manifest.webmanifest?v=22bd31','icone-192.png?v=22bd31','icone-512.png?v=22bd31'];
// seuls le jeu, sa police et ses outils sont gardés : jamais les records ni la liaison entre téléphones
const garde=u=>u.origin===self.location.origin||/(^|\.)(jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/sw.js')||!garde(new URL(e.request.url)))return;const page=e.request.mode==='navigate';
  const reseau=()=>(page?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(page?'./':e.request,k)))}return r});
  e.respondWith(page?reseau().catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||reseau()))});
