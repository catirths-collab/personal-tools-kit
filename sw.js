/* Static toolkit assets only. No client files, inputs or results are cached. */
const CACHE='ptk-static-v19-audit';
const BASE=new URL('assets/base-9cb07313.html',self.registration.scope).href;
const ENTRY=new URL('index.html',self.registration.scope).href;
const ROOT=self.registration.scope;
const EXPECTED='94e69ca7949dc00411a61baebd863124523d1c19ce4d2748bda733a649430b37';
async function verifiedBase(response){
 if(!response.ok)throw new Error('Toolkit base unavailable');
 const buffer=await response.clone().arrayBuffer();
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),b=>b.toString(16).padStart(2,'0')).join('');
 if(hash!==EXPECTED)throw new Error('Toolkit base integrity check failed');
 return response;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const base=await verifiedBase(await fetch(BASE,{cache:'force-cache'}));
 await cache.put(BASE,base);
 const entry=await fetch(ENTRY,{cache:'reload'});
 if(!entry.ok)throw new Error('Toolkit entry unavailable');
 await cache.put(ENTRY,entry);await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin)return;
 if(u.href===BASE){
  event.respondWith((async()=>{const cache=await caches.open(CACHE),saved=await cache.match(BASE);if(saved)return saved;const response=await verifiedBase(await fetch(req));await cache.put(BASE,response.clone());return response})());return;
 }
 if(req.mode==='navigate'&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL(ENTRY).pathname)){
  // Online: always try the newest entry point. Offline: use the last saved entry.
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){await cache.put(ENTRY,response.clone());return response}return response}catch(error){const saved=await cache.match(ENTRY);if(saved)return saved;throw error}})());
 }
});
