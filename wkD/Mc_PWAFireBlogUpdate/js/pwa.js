/**
 * Mc：註冊 Service Worker；偵測到 waiting 的新版本時顯示「重新啟動」。
 * （安裝按鈕邏輯與 Mb 相同）
 */
const installBtn = document.querySelector("#installBtn");
const installHint = document.querySelector("#installHint");
const updateBanner = document.querySelector("#updateBanner");
const reloadBtn = document.querySelector("#reloadBtn");
let deferredPrompt = null;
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
    console.log("Service Worker 註冊成功，scope:", registration.scope);

    // 重新進入頁面時，可能已有 waiting 的新版本
    if (registration.waiting && navigator.serviceWorker.controller) {
      showUpdateBanner(registration.waiting);
    }

    registration.addEventListener("updatefound", () => {
      watchWaitingWorker(registration.installing);
    });

    // 課堂演示：每次載入再檢查一次（改完 APP_HASH 後重整即可看到提示）
    registration.update();
  } catch (error) {
    console.error("Service Worker 註冊失敗:", error);
  }
};

const hideInstallUi = () => {
  if (installBtn) {
    installBtn.hidden = true;
  }
};

const showInstallFallbackHint = () => {
  if (!installHint || deferredPrompt) return;
  installHint.hidden = false;
};

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (installBtn) {
    installBtn.hidden = false;
  }
  if (installHint) {
    installHint.hidden = true;
  }
});

window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  hideInstallUi();
  if (installHint) {
    installHint.hidden = true;
  }
  console.log("FireBlog 已安裝");
});

installBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) {
    showInstallFallbackHint();
    return;
  }

  try {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log("安裝結果:", outcome);
  } catch (error) {
    console.error("安裝提示失敗:", error);
  } finally {
    deferredPrompt = null;
    hideInstallUi();
  }
});

reloadBtn?.addEventListener("click", () => {
  // 請 waiting 中的新 SW 立刻接手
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
window.setTimeout(showInstallFallbackHint, 8000);
