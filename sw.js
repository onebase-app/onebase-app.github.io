/* ONEBASE launcher v6 service worker.
   Chrome on Android shows its install prompt only when the page has a service worker that handles requests.
   This one only steps in for opening the launcher page itself: it always asks the network first, and shows
   a short "you're offline" page if there is no connection. ONEBASE's own data is never cached here. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>ONEBASE</title>' +
      '<body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#0e4f5c;color:#fff;font-family:system-ui,sans-serif;text-align:center">' +
      '<div><h1 style="font-size:22px">You’re offline</h1><p style="opacity:.85">ONEBASE needs the internet. Connect and try again.</p>' +
      '<button onclick="location.reload()" style="font:inherit;font-weight:600;padding:10px 18px;border-radius:10px;border:0">Try again</button></div>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
