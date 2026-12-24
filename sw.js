// Rede primeiro (para receber atualizações), cache quando estiver offline
const CACHE='zenect-v2',FILES=['./', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/192.png', 'icons/512.png', 'js/audio.js', 'js/board.js', 'js/config.js', 'js/cutscenes.js', 'js/effects.js', 'js/extras.js', 'js/finale.js', 'js/game.js', 'js/main.js', 'js/map.js', 'js/puzzle.js', 'js/pwa.js', 'js/rules.js', 'js/scenery.js', 'js/shapes.js', 'js/weather.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
