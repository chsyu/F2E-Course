# Mc：Service Worker 版本更新（重新啟動）

> 對應範例：`wkD/Mc_PWAFireBlogUpdate`  
> 系列位置：Ma → Mb → **Mc（版本更新）** → Md

本階在 Mb 的透明 SW 之上，只加**更新生命週期**：新版先 waiting，使用者按「重新啟動」才 `skipWaiting` 並重整。

---

## 目標

- 改 `APP_HASH`（如 `v1` → `v2`）觸發瀏覽器認定有新 SW
- 理解 `installed` + 已有 `controller` ≠ 第一次安裝
- 走完：waiting → `postMessage("SKIP_WAITING")` → `controllerchange` → `reload`

## 與上一階（Mb）的 diff

| Mb | Mc |
|----|----|
| `install` 立刻 `skipWaiting` | 故意不 skip，讓新版卡在 waiting |
| 無頁面更新 UI | `#updateBanner` + `#reloadBtn` |
| 無 `APP_HASH`／message | 有版本標記與 `SKIP_WAITING` |

## 關鍵檔案

- `service-worker.js`：`APP_HASH`；`message` 才 `skipWaiting`；仍透明 `fetch`
- `js/pwa.js`：偵測 `waiting`／`updatefound` → 顯示橫幅；按鈕送 `SKIP_WAITING`

## 驗收

1. 先載入一次，確認舊 SW 已控制頁面。
2. 把 `APP_HASH` 改成 `v2` 並儲存，重整頁面。
3. 應出現「發現新版本…重新啟動」；按下後頁面重整，新 SW 接手。

## 刻意不做

- Cache／離線（→ Md；Md 會**保留**本階更新流程）
- 自訂安裝鈕（安裝仍用 Ma 選單）
