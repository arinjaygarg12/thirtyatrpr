// Minimal service worker — required for the "installable PWA" criteria on Android/Chrome/Windows.
// Network-first (not cache-first): this app changes often, so a signed-in student should always
// get the latest schedule/exam data when online. The cache is purely a fallback for opening the
// app while offline, not a way to speed up normal loads.
// v2 (2026-10-15): only this site's own files go through here. v1 also intercepted and cached every
// cross-origin request, Firestore's long-lived listen stream included, which could stall live BR edits.
// v6 (2026-11-06): full-bleed Clay app icons and cache flush
// v8 (2026-12-25): the @ icons and the waiting page; old cached dashboards go
const CACHE_NAME = 'thirtyatrpr-v8';
const OFFLINE_URLS = [
  '/',
  '/teaser.webp',
  '/manifest.webmanifest',
  '/icons/v5/icon-192.png',
  '/icons/v5/icon-512.png',
  '/icons/v5/icon-maskable-192.png',
  '/icons/v5/icon-maskable-512.png',
  '/icons/v2/icon-192.png',
  '/icons/v2/icon-512.png',
];

self.addEventListener('install', function(event){
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){ return cache.addAll(OFFLINE_URLS); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE_NAME; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  if(event.request.method !== 'GET') return;
  // Firestore, Google sign-in, the Firebase SDK on gstatic, the Kaizen app on 127.0.0.1: straight to the network.
  if(new URL(event.request.url).origin !== self.location.origin) return;
  // A file with its fingerprint in the address (?v=) never changes, so a kept copy is used without asking.
  var stays = new URL(event.request.url).searchParams.has('v'), kept = stays ? caches.match(event.request) : Promise.resolve();
  event.respondWith(kept.then(function(hit){ return hit ||
    fetch(event.request).then(function(response){
      if(stays && !response.ok) return response;   // an error must never be kept in a file's place
      var copy = response.clone();
      caches.open(CACHE_NAME).then(function(cache){ cache.put(event.request, copy); var u = new URL(event.request.url); if(u.searchParams.has('v')) cache.keys().then(function(l){ l.forEach(function(r){ var o = new URL(r.url); if(o.origin === u.origin && o.pathname === u.pathname && o.search !== u.search) cache.delete(r); }); }); });   // a new version of a file takes the old one's place
      return response;
    }).catch(function(){
      return caches.match(event.request).then(function(cached){
        return cached || (stays ? Response.error() : caches.match('/'));
      });
    });
  }));
});
