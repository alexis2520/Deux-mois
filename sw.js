self.addEventListener("push",e=>e.waitUntil(self.registration.showNotification("Nos petites missions 💜",{body:"Il y a du nouveau !"})));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});
