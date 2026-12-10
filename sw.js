// sw.js — يخزن ملفات التطبيق عشان يشتغل بدون إنترنت
const CACHE = 'abaad-v26';
const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './vendor/tailwind.js',
  './vendor/lucide.min.js',
  './vendor/fonts.css',
  './vendor/fonts/f1.ttf',
  './vendor/fonts/f2.ttf',
  './vendor/fonts/f3.ttf',
  './vendor/fonts/f4.ttf',
  './vendor/fonts/f5.ttf',
  './vendor/fonts/f6.ttf',
  './vendor/fonts/f7.ttf',
  './vendor/fonts/f8.ttf',
  './vendor/fonts/f9.ttf',
  './vendor/fonts/f10.ttf',
  './vendor/fonts/f11.ttf',
  './vendor/fonts/f12.ttf',
  './vendor/fonts/f13.ttf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
