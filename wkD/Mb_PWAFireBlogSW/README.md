# Mb：Service Worker 註冊（透明攔截）

> 對應範例：`wkD/Mb_PWAFireBlogSW`  
> 系列位置：Ma（可安裝）→ **Mb（SW 註冊）** → Mc（版本更新）→ Md（離線快取）

本階只做一件事：讓頁面**註冊並被 Service Worker 控制**。透明 `fetch` 證明有攔截，但尚未改回應、不快取、不提示更新。

---

## 目標

- 理解 `navigator.serviceWorker.register()`
- 在 DevTools → Application → Service Workers 看到 activated／controlling
- 明白：Mb 的 SW **幾乎沒有產品功能**，是為 Mc／Md 鋪路——**不是為了安裝**

## 與上一階（Ma）的 diff

| Ma | Mb |
|----|----|
| 只有 Manifest | 加上 `service-worker.js` + `js/pwa.js` 註冊 |
| 可選單安裝 | 安裝方式不變（仍用 Ma／瀏覽器選單） |

## 關鍵檔案

- `js/pwa.js`：只呼叫 `register("./service-worker.js")`
- `service-worker.js`：`skipWaiting` + `clients.claim` + 透明 `fetch(event.request)`

## 驗收

1. Live Server 開啟本資料夾任一頁。
2. Application → Service Workers：狀態為 activated，且控制此頁。
3. 本階**不需**出現「安裝 App」按鈕；安裝請回 Ma 或用瀏覽器選單。

## 刻意不做

- `beforeinstallprompt` 自訂安裝鈕
- Cache／離線（→ Md）
- waiting／重新啟動（→ Mc）
