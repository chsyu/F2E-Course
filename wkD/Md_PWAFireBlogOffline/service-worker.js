/**
 * Md：Mc 的更新生命週期 + App Shell 預快取與執行期策略。
 * 課堂演示：改 APP_HASH（例如 v1→v2）會觸發「重新啟動」；離線走 cache／offline.html。
 */
const APP_HASH = "v1"; // 課堂演示：改成 v2、v3… 就會觸發更新提示
const SHELL_CACHE = `fireblog-shell-${APP_HASH}`;
const IMAGE_CACHE = "fireblog-images-v1";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./blog.html",
  "./upload.html",
  "./offline.html",
  "./css/style.css",
  "./js/firebaseConfig.js",
  "./js/index.js",
  "./js/blog.js",
  "./js/upload.js",
  "./js/pwa.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  console.log("[SW] install", APP_HASH);
  // 刻意不呼叫 skipWaiting()，與 Mc 相同：等頁面按「重新啟動」
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await cache.addAll(SHELL_ASSETS);
    })()
  );
});

self.addEventListener("activate", (event) => {
  console.log("[SW] activate", APP_HASH);
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== SHELL_CACHE && key !== IMAGE_CACHE)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

const isNavigationRequest = (request) =>
  request.mode === "navigate" ||
  (request.method === "GET" &&
    request.headers.get("accept")?.includes("text/html"));

const isStaticAsset = (url) =>
  /\.(?:css|js|webmanifest)$/i.test(url.pathname) ||
  url.pathname.includes("/icons/");

const isImageRequest = (url) =>
  /\.(?:png|jpe?g|gif|webp|svg)$/i.test(url.pathname);

const networkFirstNavigation = async (request) => {
  try {
    const networkResponse = await fetch(request);
    const cache = await caches.open(SHELL_CACHE);
    // 為何忽略 query：blog.html?id=… 共用同一文件殼，避免為每個 id 各存一份 HTML
    const shellUrl = request.url.split("?")[0];
    cache.put(shellUrl, networkResponse.clone());
    return networkResponse;
  } catch {
    const cached =
      (await caches.match(request)) ||
      (await caches.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    return (await caches.match("./offline.html")) || Response.error();
  }
};

const cacheFirst = async (request, cacheName) => {
  const cached = await caches.match(request);
  if (cached) return cached;

  const networkResponse = await fetch(request);
  if (networkResponse.ok) {
    const cache = await caches.open(cacheName);
    cache.put(request, networkResponse.clone());
  }
  return networkResponse;
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // 同源以外（Firebase CDN、Unsplash 等）不進 shell 策略
  if (url.origin !== self.location.origin) {
    if (isImageRequest(url)) {
      event.respondWith(
        cacheFirst(request, IMAGE_CACHE).catch(() => caches.match(request))
      );
    }
    return;
  }

  if (isNavigationRequest(request)) {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      cacheFirst(request, SHELL_CACHE).catch(() => caches.match(request))
    );
    return;
  }

  if (isImageRequest(url)) {
    event.respondWith(
      cacheFirst(request, IMAGE_CACHE).catch(() => caches.match(request))
    );
  }
});
