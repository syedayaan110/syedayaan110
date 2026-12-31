const cache='daybook-public-05'
const assets=['./','index.html','app.css','app.js','edition.js','catalog.js','practice.js','life.js','studio.js','studio.css','engine.js','exams.js','models.js','syllabus.js','builder.js','ridge.svg','DMSans_400Regular.ttf','DMSans_700Bold.ttf','mark.svg','app.webmanifest']
self.addEventListener('install',ev=>ev.waitUntil(caches.open(cache).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{for(let c of await caches.keys())if(c.startsWith('daybook-public-')&&c!==cache)await caches.delete(c);await self.clients.claim()})()))
self.addEventListener('fetch',ev=>{const r=ev.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
if(new URL(r.url).pathname.includes('/readers/')){ev.respondWith(fetch(r).then(async res=>{if(res.ok)await (await caches.open(cache)).put(r,res.clone());return res}).catch(()=>caches.match(r)));return}
ev.respondWith(fetch(r).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await caches.match('./'))||Response.error()))})
