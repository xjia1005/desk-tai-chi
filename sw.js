// Pages: newest first, cached copy when offline. Model files: cached after first use.
const CACHE='desk-tai-chi-v4';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const keep=r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c))}return r};
  e.respondWith(/\/(vendor|icons|sounds|voice)\//.test(q.url)?caches.match(q).then(h=>h||fetch(q).then(keep)):fetch(q).then(keep).catch(()=>caches.match(q,{ignoreSearch:true})))});
