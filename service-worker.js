/* LemonCoords v15.28.0
   Saves the app itself so it opens with no signal. That's all it saves: map
   tiles, imagery, trails, parcels, search and short links always go straight to
   the network, so nothing here can make the map slow or stale. */

const SHELL = "lemoncoords-shell-15.28.0";
const PAGE = "./";
const CORE = [
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/favicon-32.png",
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"
];
/* pinned to exact versions, so a saved copy can never be out of date */
const LIBRARY = /^https:\/\/(cdnjs\.cloudflare\.com\/ajax\/libs\/(leaflet\/1\.9\.4|qrcodejs\/1\.0\.0|jspdf\/2\.5\.1)\/|unpkg\.com\/(maplibre-gl@5\.24\.2|@maplibre\/maplibre-gl-leaflet@0\.1\.3|leaflet\.vectorgrid@1\.3\.0)\/|fonts\.googleapis\.com\/css2|fonts\.gstatic\.com\/)/;

self.addEventListener("install", event =>{
  event.waitUntil((async()=>{
    const cache = await caches.open(SHELL);
    await cache.add(new Request(PAGE, { cache:"reload" }));
    /* one slow CDN shouldn't stop the page itself from being saved */
    await Promise.allSettled(CORE.map(url => cache.add(new Request(url, { mode:"cors", credentials:"omit" }))));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event =>{
  event.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("lemoncoords-") && k !== SHELL).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* The page: newest version first. The saved copy only steps in when there's no
   signal, or when the network has had 3 seconds and still hasn't answered. */
async function page(event){
  const cache = await caches.open(SHELL);
  const fresh = fetch(event.request).then(res =>{
    if(res.ok && !res.redirected) event.waitUntil(cache.put(PAGE, res.clone()));
    return res;
  });
  const saved = await cache.match(PAGE);
  if(!saved) return fresh;
  return Promise.race([
    fresh.catch(()=> saved),
    new Promise(resolve => setTimeout(()=> resolve(saved), 3000))
  ]);
}

async function library(request){
  const cache = await caches.open(SHELL);
  const saved = await cache.match(request.url);
  if(saved) return saved;
  const res = await fetch(request);
  if(res.ok) cache.put(request.url, res.clone()).catch(()=>{});
  return res;
}

self.addEventListener("fetch", event =>{
  const { request } = event;
  if(request.method !== "GET") return;
  const url = new URL(request.url);
  if(request.mode === "navigate"){
    if(url.origin === self.location.origin && (url.pathname === "/" || url.pathname === "/index.html")) event.respondWith(page(event));
    return;
  }
  if(url.origin === self.location.origin && (url.pathname.startsWith("/icons/") || url.pathname === "/manifest.webmanifest")){ event.respondWith(library(request)); return; }
  if(LIBRARY.test(url.href)) event.respondWith(library(request));
  /* anything else: not ours to touch */
});
