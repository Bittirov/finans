// Uygulama kabuğunu önbelleğe alır: internet yokken de açılır.
// Sayfa önce ağdan istenir (3 sn içinde gelmezse önbellekten), yalnızca başarılı yanıtlar saklanır.
const SURUM='finans-6531d83bd6';
const KABUK=["./", "./index.html", "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./fonts/onest-latin-400-normal.woff2", "./fonts/onest-latin-500-normal.woff2", "./fonts/onest-latin-600-normal.woff2", "./fonts/onest-latin-700-normal.woff2", "./fonts/onest-latin-ext-400-normal.woff2", "./fonts/onest-latin-ext-500-normal.woff2", "./fonts/onest-latin-ext-600-normal.woff2", "./fonts/onest-latin-ext-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SURUM).then(c=>c.addAll(KABUK)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SURUM).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const sureli=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('zaman aşımı')),ms);p.then(x=>{clearTimeout(t);res(x)},e=>{clearTimeout(t);rej(e)})});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  const ag=fetch(r).then(x=>{if(x.ok&&x.type==='basic'){const k=x.clone();caches.open(SURUM).then(c=>c.put('./index.html',k))}return x});
  e.respondWith(sureli(ag,3000).then(x=>x.ok?x:caches.match('./index.html').then(c=>c||x)).catch(()=>caches.match('./index.html').then(c=>c||ag)));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
