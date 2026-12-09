/**
 * Mc：註冊 SW，並在偵測到 waiting 新版本時顯示「重新啟動」。
 * 相對 Mb：不自動 skipWaiting；安裝仍請用 Ma 選單。
 */
const updateBanner = document.querySelector("#updateBanner");
const reloadBtn = document.querySelector("#reloadBtn");
let waitingWorker = null;

const showUpdateBanner = (worker) => {
  waitingWorker = worker;
  if (updateBanner) {
    updateBanner.hidden = false;
  }
};

const watchWaitingWorker = (worker) => {
  if (!worker) return;

  worker.addEventListener("statechange", () => {
    // 已有舊 SW 控制頁面，且新 SW 安裝完成 → 有新版本在等待
    if (worker.state === "installed" && navigator.serviceWorker.controller) {
      showUpdateBanner(worker);
    }
  });
};

const registerServiceWorker = async () => {
  if (!("serviceWorker" in navigator)) {
    console.warn("此瀏覽器不支援 Service Worker");
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register("./service-worker.js");
    console.log("SW scope:", registration.scope);

    // 重新進入頁面時，可能已有 waiting 的新版本
    if (registration.waiting && navigator.serviceWorker.controller) {
      showUpdateBanner(registration.waiting);
    }

    registration.addEventListener("updatefound", () => {
      watchWaitingWorker(registration.installing);
    });

    // 課堂演示：改完 APP_HASH 後重整即可再檢查更新
    registration.update();
  } catch (error) {
    console.error("SW 註冊失敗:", error);
  }
};

reloadBtn?.addEventListener("click", () => {
  waitingWorker?.postMessage("SKIP_WAITING");
});

// 新 SW 成為 controller 後重整，讓頁面吃到新版本
let isReloading = false;
navigator.serviceWorker?.addEventListener("controllerchange", () => {
  if (isReloading) return;
  isReloading = true;
  window.location.reload();
});

registerServiceWorker();
