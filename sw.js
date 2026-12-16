const CACHE = 'mine-hunter-4814e3da69e7af37';
const scoped=CACHE+'@'+self.registration.scope;
const files = ['js/expeditions.js','js/vault.js','assets/regions.webp','index.html','style.css','js/config.js','js/game.js','js/storage.js','js/logic.js','js/puzzles.js','js/reserve.js','js/generator.js','js/hints.js','js/tutorial.js','js/app.js','js/chapters.js','js/stages.js','js/campaign.js','js/stage-store.js','js/menus.js','assets/chapters.webp',
  'js/effects.js','js/gestures.js','assets/icon-192.png','assets/icon-512.png',
  'assets/night.webp','assets/nunito.woff2','manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(scoped).then(c => c.addAll(files.map(path => new Request(path, {cache:'reload'})))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (!key.startsWith('mine-hunter-') || key===scoped) continue;
    const old=await caches.open(key);
    if (await old.match(new URL('index.html', self.registration.scope))) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const url = new URL(e.request.url);
  const index = new URL('index.html',self.registration.scope);
  if (url.pathname === new URL(self.registration.scope).pathname) url.pathname = index.pathname;
  e.respondWith(caches.open(scoped).then(async c =>
    (await c.match(url.href, {ignoreSearch:true})) || fetch(e.request)));
});
