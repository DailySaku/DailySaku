// DailySaku service worker — cache aplikasi agar bisa dipasang & dipakai offline.
var CACHE = "dailysaku-v3-20261228";
var ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "favicon.png", "favicon.ico"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    // Halaman: jaringan dulu agar versi terbaru menang, cache sebagai cadangan offline.
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { // jangan cache halaman error (404/500)
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put("index.html", copy); });
      }
      return res;
    }).catch(function () { return caches.match("index.html"); }));
    return;
  }
  // Aset: stale-while-revalidate agar tidak basi setelah rilis.
  e.respondWith(caches.match(req).then(function (hit) {
    var segar = fetch(req).then(function (res) {
      if (!res.ok) return hit || res; // respons error tidak masuk cache
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return hit; });
    return hit || segar;
  }));
});
