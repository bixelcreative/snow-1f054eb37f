const C='trip-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith((async()=>{const c=await caches.open(C);
const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});
const old=await c.match('./');if(!old)return net;
return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),6000))])})())});
