/**
 * Mb：只負責註冊 Service Worker。
 * 安裝請用 Ma 的瀏覽器選單；更新見 Mc；離線快取見 Md。
 */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("./service-worker.js")
    .then((reg) => console.log("SW scope:", reg.scope))
    .catch((err) => console.error("SW 註冊失敗:", err));
}
