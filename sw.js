const CACHE='baccalaureate-platform-v5';
const FILES=['intro-01.txt','intro-02.txt','intro-03.txt','intro-04a.txt','intro-04b.txt','intro-04c.txt','intro-04d.txt',...Array.from({length:11},(_,i)=>'bundle-'+String(i+2).padStart(2,'0')+'.txt')];
const ASSETS=['./','./index.html','./manifest.webmanifest','./zezo.webp','./icon-192.png','./icon-512.svg',...FILES];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,copy));}return r}).catch(()=>caches.match('./index.html'))))});