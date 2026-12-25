// Prima la rete, poi la cache: gli aggiornamenti arrivano subito, offline funziona lo stesso.
const CACHE='s33m-rd4-v2';
const FILES=['./','index.html','manifest.webmanifest','fonts/familjen-grotesk.woff2','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('s33m-rd4-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),old=await c.match(r,{ignoreSearch:true});
  const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});
  if(!old)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})())});
