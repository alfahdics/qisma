const V='qisma-v3';
const FILES=['./','index.html','app.js','i18n.js','config.js','fb.js','manifest.json','omr.png','apple-touch-icon.png','icon-192.png','icon-512.png',
'fonts/readex-pro-arabic-400-normal.woff2','fonts/readex-pro-arabic-500-normal.woff2','fonts/readex-pro-arabic-600-normal.woff2','fonts/readex-pro-arabic-700-normal.woff2',
'fonts/readex-pro-latin-400-normal.woff2','fonts/readex-pro-latin-500-normal.woff2','fonts/readex-pro-latin-600-normal.woff2','fonts/readex-pro-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Same-origin files: network first (so updates arrive), cache as offline fallback.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined))));
});
