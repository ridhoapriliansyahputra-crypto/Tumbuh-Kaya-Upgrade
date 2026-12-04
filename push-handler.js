/* push-handler.js — taruh di folder yang sama dengan index.html & sw.js
   Butuh juga gambar di folder yang sama: icon-192.png, icon-infaq.png, icon-hutang.png, icon-piutang.png, badge-96.png */
self.addEventListener('push', function(e){
  var d = {};
  try{ d = e.data ? e.data.json() : {}; }catch(x){ try{ d = { body: e.data.text() }; }catch(y){} }
  var opsi = {
    body: d.body || 'Ketuk untuk mencatat infaq hari ini.',
    tag: d.tag || 'infaq-push',
    icon: d.icon || 'icon-192.png',
    badge: 'badge-96.png',
    vibrate: [120, 60, 120],
    timestamp: Date.now(),
    renotify: true,
    requireInteraction: !!d.tetap,
    data: { goto: d.goto || '' },
    actions: [{ action: 'buka', title: d.aksi || 'Buka aplikasi' }]
  };
  e.waitUntil(self.registration.showNotification(d.title || '\uD83D\uDC9D Waktunya berinfaq / donasi', opsi));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var tujuan = (e.notification.data && e.notification.data.goto) || '';
  e.waitUntil(self.clients.matchAll({ type:'window', includeUncontrolled:true }).then(function(list){
    for(var i=0;i<list.length;i++){
      if('focus' in list[i]){
        if(tujuan){ try{ list[i].postMessage({ tkGoto: tujuan }); }catch(x){} }
        return list[i].focus();
      }
    }
    return self.clients.openWindow(tujuan ? './?goto=' + encodeURIComponent(tujuan) : './');
  }));
});
