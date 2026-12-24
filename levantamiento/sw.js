// Guarda la aplicación en el dispositivo para que abra sin internet.
// La página se busca primero en la red; lo demás sale de la copia y se renueva por detrás.
const C='levantamiento-1',F=['./','three.min.js','OrbitControls.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-180.png',...[500,600,700].map(w=>`fonts/barlow-latin-${w}-normal.woff2`)];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('levantamiento-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
 const nav=r.mode==='navigate',key=nav?'./':r;
 const net=fetch(r).then(async s=>{if(s.ok)await(await caches.open(C)).put(key,s.clone());return s});
 if(nav)e.respondWith(net.catch(()=>caches.match('./')));
 else{e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(r).then(h=>h||net))}});
