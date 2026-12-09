/**
 * Md：Mc 的更新提示 + 離線橫幅。
 * 安裝仍請用 Ma 選單；快取策略在 service-worker.js。
 */
const updateBanner = document.querySelector("#updateBanner");
const reloadBtn = document.querySelector("#reloadBtn");
const offlineBanner = document.querySelector("#offlineBanner");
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
    if (worker.state === "installed" && navigator.serviceWorker.controller) {
      showUpdateBanner(worker);
    }
  });
};

const syncOfflineBanner = () => {
  if (!offlineBanner) return;
  offlineBanner.hidden = navigator.onLine;
};

const registerServiceWorker = async () => {
  if (!("serviceWorker" in navigator)) {
    console.warn("此瀏覽器不支援 Service Worker");
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register("./service-worker.js");
    console.log("SW scope:", registration.scope);

    if (registration.waiting && navigator.serviceWorker.controller) {
      showUpdateBanner(registration.waiting);
    }

    registration.addEventListener("updatefound", () => {
      watchWaitingWorker(registration.installing);
    });

    registration.update();
  } catch (error) {
    console.error("SW 註冊失敗:", error);
  }
};

reloadBtn?.addEventListener("click", () => {
  waitingWorker?.postMessage("SKIP_WAITING");
});

let isReloading = false;
navigator.serviceWorker?.addEventListener("controllerchange", () => {
  if (isReloading) return;
  isReloading = true;
  window.location.reload();
});

window.addEventListener("online", syncOfflineBanner);
window.addEventListener("offline", syncOfflineBanner);

registerServiceWorker();
syncOfflineBanner();
