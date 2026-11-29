const CACHE_NAME = 'zakki-dev-v3'

self.addEventListener('install', (event) => {
  if (self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1') {
    self.skipWaiting()
    return
  }
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  // Never intercept requests in local development
  if (self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1') return
  if (event.request.method !== 'GET') return
  if (!event.request.url.startsWith('http')) return
  if (event.request.url.includes('/api/')) return

  // Network-first for HTML/navigation so new Vercel deploys never serve stale index.html
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone()
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone))
          }
          return response
        })
        .catch(() => caches.match(event.request).then(c => c || caches.match('/')))
    )
    return
  }

  // Cache-first for immutable hashed assets & images
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200) return response
        const responseClone = response.clone()
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone))
        return response
      })
    })
  )
})
