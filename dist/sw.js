/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: sw.js (Offline Service Worker)
 * Property: https://valdaura.raggiesoft.com/learn/lexicon
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Caches the 9-language Lexicòn Valdauràn Web App, hashed stylesheet, client
 *   engine, and /api/lexicon.json so visitors can look up all 459 headwords,
 *   conjugate verbs, and run the 6-rule Latin compiler completely offline.
 * ============================================================================
 */
var CACHE_NAME = "rs-valdaura-lexicon-v2-0b7e79-54936a";
var PRECACHE_URLS = [
  "/assets/styles.0b7e79dfdb.css",
  "/assets/client.54936ac8b6.js",
  "/assets/lexicon-emblem.svg",
  "/assets/lexicon-icon-192.png",
  "/assets/lexicon-icon-512.png",
  "/assets/lexicon-apple-touch-icon.png",
  "/api/lexicon.json",
  "/learn/lexicon",
  "/x-valdauran/learn/lexicon",
  "/en-gb/learn/lexicon",
  "/de/learn/lexicon",
  "/fr/learn/lexicon",
  "/en-us/learn/lexicon",
  "/en-ca/learn/lexicon",
  "/fr-ca/learn/lexicon",
  "/la/learn/lexicon"
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== CACHE_NAME && k.indexOf('rs-valdaura-lexicon-') === 0) {
            return caches.delete(k);
          }
          return Promise.resolve();
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.indexOf('/assets/') === 0) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        return cached || fetch(req).then(function (resp) {
          var clone = resp.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, clone); });
          return resp;
        });
      })
    );
    return;
  }

  if (url.pathname.indexOf('/learn') !== -1 || url.pathname === '/api/lexicon.json') {
    event.respondWith(
      fetch(req).then(function (resp) {
        var clone = resp.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(req, clone); });
        return resp;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match('/learn/lexicon');
        });
      })
    );
  }
});
