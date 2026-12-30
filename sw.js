// The Booth — offline cache.
// Bump CACHE whenever this list of files changes, so old caches get cleared.
const CACHE='booth-v59';
const ASSETS=[
  './',
  './index.html',
  './style.css?v=34',
  './vanish.css?v=7',
  './recall.css?v=4',
  './content/bundle.js?v=32',
  './router.js?v=1',
  './voice.js?v=1',
  './vanish.js?v=14',
  './recall.js?v=5',
  './words.js?v=3',
  
  './tips.js?v=7',
  './search.js?v=2',
  './app.js?v=40',
  './rate.js?v=2',
  './hidetabs.js?v=5',
  './i18n.js?v=29',
  './content/modules.json',
  './content/modules-extra.json',
  './content/recall-words.json',
  './content/tr-ar-fr.json',
  './content/tr-fr-ar.json',
  './content/int-fr-ar.json',
  './content/int-ar-fr.json',
  './content/int-beckouche-cours-ar.json',
  './content/int-beckouche-fr-ar.json',
  './content/int-beckouche-ar-fr.json',
  './content/int-en-ar.json',
  './content/int-ar-en.json',
  './content/wr-redaction.json',
  './content/int-beckouche-lessons.json',
  './content/seddiki-translation.json',
  './content/tr-en-ar.json',
  './content/tr-ar-en.json',
  './content/entrepreneuriat.json',
  './content/recherche-lexicologique.json'
];

// One missing file must not block the whole install (addAll is all-or-nothing).
self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(CACHE)
      .then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{}))))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
  );
});

// Network-first (with a 4 s timeout) for the site's own files, cache as fallback.
// Only good (200) answers are cached, so a failed or half-deployed load can never be
// served again later. Fonts and GoatCounter are cross-origin and left alone.
const TIMEOUT=4000;
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  if(req.headers.has('range'))return; // audio seeking: let the browser handle it
  const key=req.mode==='navigate'?'./index.html':req;
  const net=fetch(req,req.mode==='navigate'?{cache:'no-cache'}:undefined).then(r=>{
    if(r&&r.status===200){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c)).catch(()=>{})}
    return r;
  });
  const fallback=()=>caches.match(key).then(r=>r||(req.mode==='navigate'?caches.match('./'):undefined));
  e.respondWith(
    new Promise(res=>{
      const t=setTimeout(()=>fallback().then(r=>{if(r)res(r)}),TIMEOUT);
      net.then(r=>{
        clearTimeout(t);
        if(r.status===200)res(r);
        else fallback().then(c=>res(c||r)); // 404/5xx: prefer the cached good copy
      }).catch(()=>{clearTimeout(t);fallback().then(c=>c?res(c):res(Response.error()))});
    })
  );
});
