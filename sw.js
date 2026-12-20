// DocMotion Service Worker – Network-First für Seiten, Cache-First für gehashte Assets

const CACHE_NAME = 'docmotion-v2'
const BASE_URL = '/DocMotion'

// Dateien die beim Install gecacht werden (App-Shell)
const PRECACHE_URLS = [
  `${BASE_URL}/`,
  `${BASE_URL}/index.html`,
]

// ─── Install: App-Shell vorcachen ──────────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS)
    })
  )
  self.skipWaiting()
})

// ─── Activate: Alte Caches löschen ────────────────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  )
  self.clients.claim()
})

// ─── Fetch ─────────────────────────────────────────────────────────────────
// Seiten (HTML): Network-First, damit neue Versionen sofort ankommen; Cache nur offline.
// Assets: Cache-First – Vite hängt einen Inhalts-Hash an den Dateinamen, sie ändern sich nie.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  // Keine Cross-Origin-Anfragen (Google Fonts etc. werden live geladen)
  if (!event.request.url.startsWith(self.location.origin)) return

  const putInCache = (response) => {
    if (response && response.status === 200 && response.type === 'basic') {
      const clone = response.clone()
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone))
    }
    return response
  }

  const isHashedAsset = new URL(event.request.url).pathname.startsWith(`${BASE_URL}/assets/`)

  if (isHashedAsset) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request).then(putInCache))
    )
    return
  }

  event.respondWith(
    fetch(event.request)
      .then(putInCache)
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached
          if (event.request.mode === 'navigate') return caches.match(`${BASE_URL}/`)
          return Response.error()
        })
      )
  )
})
