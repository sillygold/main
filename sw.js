const CACHE = 'mine-hunter-flat-b65d277edabeac41';
const scoped=CACHE+'@'+self.registration.scope;
const files = ["index.html", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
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
