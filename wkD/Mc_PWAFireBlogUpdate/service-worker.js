/**
 * Mc：用 APP_HASH 標記版本。
 * 瀏覽器會比對 service-worker.js 內容；改 hash 後檔案不同 → 視為有新版本。
 * 新版本先進入 waiting，等頁面按下「重新啟動」再 skipWaiting。
 */
const APP_HASH = "v1"; // 課堂演示：改成 v2、v3… 就會觸發更新提示

self.addEventListener("install", () => {
  console.log("[SW] install", APP_HASH);
  // 刻意不呼叫 skipWaiting()，讓舊頁面可以先顯示「重新啟動」按鈕
});

self.addEventListener("activate", (event) => {
  console.log("[SW] activate", APP_HASH);
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// 與 Mb 相同：先透明轉發，離線快取留到 Md
self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});
