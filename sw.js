/* sw.js minimal — memuat push-handler.js (angka ?v=4 dinaikkan tiap push-handler.js diganti supaya HP langsung memakai versi terbaru) */
importScripts('push-handler.js?v=4');
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
