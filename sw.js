const V="ss-v2",CORE=["./","index.html","manifest.webmanifest","icon.svg","vendor/tf.min.js","vendor/coco-ssd.min.js","model/model.json"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(V);
 await Promise.all(CORE.map(u=>c.add(u).catch(()=>{})));
 try{const m=await (await fetch("model/model.json")).json();
  await Promise.all(m.weightsManifest.flatMap(g=>g.paths).map(p=>c.add("model/"+p).catch(()=>{})))}catch(e){}
 self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match("index.html"))))});
