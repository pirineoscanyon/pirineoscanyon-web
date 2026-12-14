var C='pase-v1',F=['/admin/pase.html','/admin/pase.webmanifest','/admin/pci18n.js','/favicon.png','/apple-touch-icon.png','/logo-dark.svg','/barlow-condensed-latin-700-normal.woff2','/barlow-latin-400-normal.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||F.indexOf(u.pathname)<0)return; /* el resto del panel no se toca */
  e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}));
});
