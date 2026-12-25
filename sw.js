const prefix = 'czolem:' + self.registration.scope
const version = prefix + '7b4b6b48246b'
const assets = ["index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"]

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  const path = event.request.url.split('?')[0]
  const file = path === self.registration.scope ? 'index.html' :
    assets.find(name => path === self.registration.scope + name)
  if (file) event.respondWith(caches.open(version).then(async cache => await cache.match(file) || fetch(event.request)))
})
