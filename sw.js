// The web version is closed: replace the old offline copy, then step aside. Saved jobs are not touched.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.delete('cabinet-designer-v1').then(() => self.registration.unregister()))
})
