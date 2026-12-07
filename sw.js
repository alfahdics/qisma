const V='qisma-v1';
const FILES=[
  './','index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png',
  "fonts/readex-pro-arabic-400-normal.woff2",
  "fonts/readex-pro-arabic-500-normal.woff2",
  "fonts/readex-pro-arabic-600-normal.woff2",
  "fonts/readex-pro-arabic-700-normal.woff2",
  "fonts/readex-pro-latin-400-normal.woff2",
  "fonts/readex-pro-latin-500-normal.woff2",
  "fonts/readex-pro-latin-600-normal.woff2",
  "fonts/readex-pro-latin-700-normal.woff2",
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  // network-first for the page so updates arrive, cache fallback offline
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
