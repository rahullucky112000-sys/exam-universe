const CACHE="exam-universe-v16";
const FILES=["./index.html","./exams.html","./practice.html","./mock-test.html","./grammar.html","./library.html","./features.html","./profile.html","./community.html","./reviews.html","./books.html","./question-bank.html","./guess-papers.html","./model-papers.html","./previous-papers.html","./gk-gs.html","./current-affairs.html","./exam-preparation.html","./premium.html","./game.html","./all-pages.html","./dashboard.html","./study-planner.html","./achievements.html","./help.html","./about.html","./styles.css","./app.js","./manifest.webmanifest","./assets/exam-universe-icon.svg","./learning.js","./profile.js","./social.js","./assets/learning-starter-hi-en.txt"];

self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}
        return response;
      }catch(error){
        return (await caches.match(request))||(await caches.match("./index.html"))||new Response("ऑफलाइन हैं। इंटरनेट से जुड़कर दोबारा प्रयास करें।",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
    })());
    return;
  }
  event.respondWith((async()=>{
    const cached=await caches.match(request);
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}
      return response;
    }catch(error){
      return new Response("यह सामग्री अभी ऑफलाइन उपलब्ध नहीं है।",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    }
  })());
});
