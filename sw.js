const V="pdfchat-v2",SHELL=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
const CDN=["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js","https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/+esm"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(SHELL);await Promise.allSettled(CDN.map(u=>c.add(new Request(u,{mode:"cors"}))));self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("pdfchat")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),cdn=u.hostname==="cdn.jsdelivr.net"||u.hostname==="cdnjs.cloudflare.com";
  if(u.origin!==location.origin&&!cdn)return; /* model weights are cached by WebLLM itself */
  e.respondWith((async()=>{
    const c=await caches.open(V);
    if(cdn){const h=await c.match(r);if(h)return h;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}
    try{const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}
    catch{return(await c.match(r))||(await c.match("index.html"))}
  })());
});
