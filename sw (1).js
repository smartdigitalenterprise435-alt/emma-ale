/* TownRun: open instantly from the phone's saved copy, then update quietly; also handles notifications */
const CACHE='townrun-v1',LIBS=['cdn.jsdelivr.net','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),own=u.origin==self.location.origin;
/* Only the app's own files and code libraries are saved. Orders, logins and payments always come from the server. */
if(q.method!='GET'||q.headers.has('range')||!(own||LIBS.includes(u.hostname)))return;
const page=q.mode=='navigate',key=page?u.origin+u.pathname:q;
const fresh=caches.open(CACHE).then(c=>fetch(q).then(r=>{if(r.status==200||r.type=='opaque')c.put(key,r.clone()).catch(()=>{});return r}));
e.waitUntil(fresh.catch(()=>{}));
e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(hit=>hit||fresh))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});
