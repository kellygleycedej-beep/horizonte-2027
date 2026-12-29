
const name='hz:'+self.registration.scope+':1'
const urls=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./planner.js','./firebase-config.js'].map(s=>new URL(s,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(urls)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!urls.includes(event.request.url))return
 event.respondWith(fetch(event.request).catch(async()=>await caches.match(event.request)||Response.error()))
})

