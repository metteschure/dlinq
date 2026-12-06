// dLinQ offline: eigen bestanden en lettertypes uit de cache, op de achtergrond bijwerken.
// Bij een nieuwe versie: VERSIE ophogen, dan wordt de oude cache opgeruimd.
const VERSIE='dlinq-1.0';
const EIGEN=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(EIGEN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSIE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.open(VERSIE).then(async c=>{
    const oud=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const nieuw=fetch(r).then(a=>{if(a&&(a.ok||a.type==='opaque'))c.put(r,a.clone());return a}).catch(()=>oud);
    if(oud){e.waitUntil(nieuw);return oud}
    return nieuw.then(a=>a||(r.mode==='navigate'?c.match('index.html'):Response.error()));
  }));
});
