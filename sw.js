const CACHE_NAME = 'music-player-5.0-cache-v1';
const RUNTIME_CACHE = 'music-player-5.0-runtime';
const BASE_PATH = '/M-sica';

const urlsToCache = [
    BASE_PATH + '/',
    BASE_PATH + '/index.html',
    BASE_PATH + '/app.js',
    BASE_PATH + '/energy.js',
    BASE_PATH + '/manifest.json'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(urlsToCache).catch(err => {
                console.log('Cache addAll error:', err);
            });
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    const { request } = event;
    
    if (request.method !== 'GET') {
        return;
    }

    // Audio files: network first, fallback to cache
    if (request.url.includes('.mp3') || 
        request.url.includes('.wav') || 
        request.url.includes('.ogg') ||
        request.url.includes('.m4a') ||
        request.url.includes('.flac')) {
        event.respondWith(networkFirstWithCache(request));
        return;
    }

    // Everything else: cache first
    event.respondWith(cacheFirst(request));
});

async function cacheFirst(request) {
    const cached = await caches.match(request);
    if (cached) {
        return cached;
    }

    try {
        const response = await fetch(request);
        if (!response || response.status !== 200 || response.type === 'error') {
            return response;
        }

        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
        return response;
    } catch (error) {
        return caches.match(BASE_PATH + '/index.html');
    }
}

async function networkFirstWithCache(request) {
    const cache = await caches.open(RUNTIME_CACHE);
    
    try {
        const response = await fetch(request);
        if (response && response.status === 200) {
            cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        return cache.match(request);
    }
}
