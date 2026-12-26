self.options = {
    "domain": "3nbf4.com",
    "zoneId": 12441437
}
self.lary = ""
try { importScripts('https://3nbf4.com/act/files/service-worker.min.js?r=sw'); } catch (e) { /* Monetag unavailable: OurShop push below must still work. */ }

/* OurShop push notifications: large product photo (image) + product photo icon. */ self.addEventListener('install', function () { self.skipWaiting(); }); self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch (e) { try { data = { body: event.data ? event.data.text() : '' }; } catch (_) {} }
  var n = data.notification || data.data || data;
  var photo = n.icon || n.image || n.image_url || n.photo || n.photo_url || data.icon || data.image || data.image_url || '';
  var big = n.image || n.image_url || n.photo || n.photo_url || n.icon || data.image || data.image_url || photo;
  var url = n.url || n.link || n.click_action || data.url || '/';
  var opts = {
    body: n.body || n.message || data.body || '',
    icon: photo || '/assets/favicon.png',
    badge: '/assets/favicon.png',
    data: { url: url }
  };
  if (big) opts.image = big;
  event.waitUntil(self.registration.showNotification(n.title || data.title || 'OurShop', opts));
});
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if ('focus' in list[i]) { if (list[i].navigate) list[i].navigate(url); return list[i].focus(); }
    }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
