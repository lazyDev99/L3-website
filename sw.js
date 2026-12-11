// The Booth — offline cache.
// Bump CACHE whenever this list of files changes, so old caches get cleared.
const CACHE='booth-v1';
const ASSETS=[
  './',
  './index.html',
  './style.css?v=11',
  './vanish.css?v=5',
  './content/bundle.js?v=11',
  './voice.js?v=1',
  './vanish.js?v=9',
  './app.js?v=13',
  './i18n.js?v=10'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
  );
});

// Cache-first for the site's own files (so the lesson content works offline).
// Everything else (fonts, GoatCounter) just goes to the network and is ignored if it fails.
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  e.respondWith(
    caches.match(e.request).then(cached=>{
      const fetchPromise=fetch(e.request).then(resp=>{
        if(resp&&resp.ok){
          const copy=resp.clone();
          caches.open(CACHE).then(c=>c.put(e.request,copy));
        }
        return resp;
      }).catch(()=>cached);
      return cached||fetchPromise;
    })
  );
});
