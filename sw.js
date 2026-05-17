const CACHE_NAME = 'bank-guide-v1';
const ASSETS = [
  './index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png',
  'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Quicksand:wght@500;600;700&display=swap'
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS).catch(()=>c.addAll(ASSETS.filter(a=>!a.startsWith('https://'))))))
  self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))))
  self.clients.claim();
});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(cached=>{
    if(cached) return cached;
    return fetch(e.request).then(r=>{
      if(r&&r.status===200&&r.type!=='opaque'){const cl=r.clone();caches.open(CACHE_NAME).then(c=>c.put(e.request,cl));}
      return r;
    }).catch(()=>caches.match('./index.html'));
  }));
});
