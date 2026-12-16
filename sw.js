/* Madness MIDI Touch Pad — Service Worker
 *
 * Caches the app shell (page, manifest, icons) so the installed app can
 * start offline. The cache name carries a version: bump CACHE_VERSION on
 * every release and activate() deletes every older cache, so a stale
 * build never lingers.
 *
 * This file must live next to index.html so its scope covers the page
 * itself (that is what makes offline start work). A copy also ships in
 * assets/ as a fallback for partial self-host copies; the paths below
 * are resolved relative to wherever this file actually sits, so both
 * placements work, but only the copy beside index.html controls it.
 */
"use strict";

var CACHE_VERSION = "v1-2026-12-16-windows-install";
var CACHE_NAME = "madness-midi-touch-pad-" + CACHE_VERSION;
var CACHE_PREFIX = "madness-midi-touch-pad-";

/* App root = one level up when this file is in assets/, else its folder. */
var ROOT = /\/assets\/[^/]*$/.test(self.location.pathname)
  ? new URL("../", self.location.href)
  : new URL("./", self.location.href);

function url(path) {
  return new URL(path, ROOT).href;
}

var PRECACHE = [
  url("index.html"),
  url("assets/manifest.webmanifest"),
  url("assets/icon-192.png"),
  url("assets/icon-512.png"),
  url("assets/icon-maskable-512.png"),
  url("assets/apple-touch-icon.png"),
  url("assets/favicon-32.png")
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      /* Cache each file independently: one missing file (e.g. a partial
         self-host copy) must not fail the whole install. */
      return Promise.all(
        PRECACHE.map(function (href) {
          return cache.add(href).catch(function () { /* optional */ });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names
          .filter(function (name) {
            return name.indexOf(CACHE_PREFIX) === 0 && name !== CACHE_NAME;
          })
          .map(function (name) { return caches.delete(name); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var requestUrl;
  try {
    requestUrl = new URL(request.url);
  } catch (e) {
    return;
  }
  /* Only same-origin requests are handled; web fonts etc. go to network. */
  if (requestUrl.origin !== self.location.origin) return;

  /* Page loads: network first so a new release is picked up immediately,
     falling back to the cached shell when offline. */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(url("index.html"), copy);
          });
          return response;
        })
        .catch(function () {
          return caches.match(url("index.html"), { ignoreSearch: true });
        })
    );
    return;
  }

  /* Everything else same-origin (manifest, icons): cache first, and
     refresh the cached copy in the background. */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(request, copy);
            });
          }
          return response;
        })
        .catch(function () { return cached; });
      return cached || network;
    })
  );
});
