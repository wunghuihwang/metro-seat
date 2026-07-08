const CACHE_NAME = 'metro-seat-v1'
const OFFLINE_URL = '/offline.html'
const APP_SHELL = ['/', OFFLINE_URL]

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    )
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((key) => caches.delete(key))
                )
            )
            .then(() => self.clients.claim())
    )
})

self.addEventListener('fetch', (event) => {
    const { request } = event
    const url = new URL(request.url)

    if (url.origin !== self.location.origin) return

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone()
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
                    return response
                })
                .catch(async () => {
                    const cachedPage = await caches.match(request)
                    return cachedPage || caches.match(OFFLINE_URL)
                })
        )
        return
    }

    if (request.method !== 'GET') return

    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) return cached

            return fetch(request).then((response) => {
                if (!response || response.status !== 200) return response

                const copy = response.clone()
                caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
                return response
            })
        })
    )
})

self.addEventListener('push', (event) => {
    if (!event.data) return

    const data = event.data.json()
    const options = {
        body: data.body,
        icon: '/icon',
        badge: '/icon',
        data: {
            url: data.url || '/notifications',
        },
    }

    event.waitUntil(self.registration.showNotification(data.title || 'Metro Seat', options))
})

self.addEventListener('notificationclick', (event) => {
    event.notification.close()

    const targetUrl = event.notification.data?.url || '/notifications'

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
            const client = clients.find((item) => item.url.includes(self.location.origin))

            if (client) {
                client.focus()
                return client.navigate(targetUrl)
            }

            return self.clients.openWindow(targetUrl)
        })
    )
})
