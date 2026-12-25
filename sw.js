/* بيحفظ نسخة من الموقع عشان يفتح من غير نت */
const CACHE = 'khorogetna-1';
const FILES = ['./', 'index.html', 'icon45.png', 'icon180.png',
  ...['app', 'auth', 'database'].map(n => `https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f))))); self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if(e.request.method !== 'GET' || (url.origin !== location.origin && url.host !== 'www.gstatic.com')) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); if(r.ok) caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch:true})));
});
