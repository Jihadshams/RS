const V='ridaa-355507262c',F=['./','index.html','store.js','manifest.webmanifest','icon-180.png','icon-192.png','fonts/amiri-arabic-400-normal.woff2','fonts/amiri-arabic-700-normal.woff2','fonts/amiri-latin-400-normal.woff2','fonts/amiri-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ridaa-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const hit=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r});
  const fresh=e.request.mode==='navigate';
  e.respondWith(fresh?Promise.race([net(),new Promise((_,n)=>setTimeout(n,2500))]).catch(()=>hit().then(r=>r||net())):hit().then(r=>r||net()))});
