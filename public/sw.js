// Explore, Make & Discover (EMD) — Progressive Web App Service Worker
const CACHE_NAME = "emd-pwa-cache-v1"

// Core application shell assets cached immediately upon installation
const PRECACHE_ASSETS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-512-maskable.png",
]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS)
    }).then(() => self.skipWaiting())
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    }).then(() => self.clients.claim())
  )
})

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url)

  // 1. NON-NEGOTIABLE PRIVACY RULE: Never cache AI Companion API requests or responses.
  // AI conversations may contain personal inquiries and user photos.
  if (url.pathname.startsWith("/api/companion/")) {
    event.respondWith(
      fetch(event.request).catch(() => {
        // Honest offline response: inform the user without pretending AI is working offline
        const offlinePayload = {
          success: true,
          isFallback: true,
          offline: true,
          data: {
            kind: "CONVERSATIONAL_EXPLANATION",
            directAnswer: "You are currently offline. The live AI Companion requires an active internet connection. However, all 50 catalogue projects and your saved project steps remain completely accessible on this device!",
            whyItFits: "Offline availability status.",
            suggestedFollowUps: [
              "Resume my saved project",
              "Check project materials"
            ]
          }
        }
        return new Response(JSON.stringify(offlinePayload), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        })
      })
    )
    return
  }

  // 2. Video oEmbed API: Network-first, do not persist user data
  if (url.pathname.startsWith("/api/videos/")) {
    event.respondWith(
      fetch(event.request).catch(() => {
        return new Response(
          JSON.stringify({ verified: false, error: "Network offline: Video preview unavailable" }),
          { status: 503, headers: { "Content-Type": "application/json" } }
        )
      })
    )
    return
  }

  // 3. HTML Navigation requests (SPA pages): Network-first with offline fallback to cached index.html
  if (event.request.mode === "navigate" || event.request.destination === "document") {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone))
          }
          return networkResponse
        })
        .catch(() => {
          return caches.match("/index.html").then((cached) => cached || caches.match("/"))
        })
    )
    return
  }

  // 4. Static assets (JS, CSS, SVGs, fonts, images): Cache-first with background network update
  if (
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.endsWith(".svg") ||
    url.pathname.endsWith(".png") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".woff2")
  ) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          // Fetch update in background
          fetch(event.request).then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse))
            }
          }).catch(() => {/* Offline background refresh failure is expected */})
          return cachedResponse
        }

        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone))
          }
          return networkResponse
        })
      })
    )
    return
  }

  // 5. Default fetch pass-through
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  )
})

