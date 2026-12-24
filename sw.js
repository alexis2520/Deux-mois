self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("push",e=>e.waitUntil((async()=>{
  let texte="Il y a du nouveau !";
  try{const a=await (await caches.open("avis")).match("adresse");const t=await (await fetch(await a.text(),{cache:"no-store"})).json();if(typeof t==="string")texte=t}catch(x){}
  await self.registration.showNotification("Nos petites missions 💜",{body:texte,icon:"icone-192.png"});
})()));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});
