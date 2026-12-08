// Internet primeiro; sem sinal, usa a ultima copia guardada no celular.
const C='estoque-v1',BASE=['./','dados.json','manifest.webmanifest','icone-192.png','icone-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('estoque-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);
 if(q.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{
   const ab=new AbortController(),t=setTimeout(()=>ab.abort(),8000);
   const r=await fetch(u.href,{cache:'no-cache',signal:ab.signal});clearTimeout(t);
   if(r.ok)await c.put(u.href,r.clone());
   return r;
  }catch(err){
   const r=await c.match(u.href,{ignoreSearch:true})||(q.mode==='navigate'?await c.match('./'):null);
   if(!r)return Response.error();
   const h=new Headers(r.headers);h.set('x-do-celular','1');
   return new Response(await r.blob(),{status:200,headers:h});
  }
 })());
});
