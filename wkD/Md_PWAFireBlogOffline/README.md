# Md：離線快取（繼承 Mc 更新）

> 對應範例：`wkD/Md_PWAFireBlogOffline`  
> 系列位置：Ma → Mb → Mc → **Md（離線 + 更新）**

本階 = **Mc 的更新流程 + Cache／App Shell**。離線與重新啟動是同一支 SW 的兩種能力，不是互斥範例。

---

## 目標

- 預快取殼頁（`SHELL_ASSETS`），斷網仍能開已快取頁
- 導航 network-first（失敗回殼或 `offline.html`）；靜態／圖片 cache-first
- 改 `APP_HASH` 仍可演示「重新啟動」（與 Mc 相同）
- 以 `#offlineBanner` 反映 online／offline

## 與上一階（Mc）的 diff

| Mc | Md |
|----|----|
| 透明 `fetch` | Cache 策略 + `offline.html` |
| 僅更新橫幅 | 更新橫幅 + 離線橫幅 |
| 無預快取 | `install` 時 `cache.addAll`（仍不自動 `skipWaiting`） |

## 關鍵檔案

- `service-worker.js`：`APP_HASH` 綁 `SHELL_CACHE`；waiting／`SKIP_WAITING`；快取策略
- `js/pwa.js`：Mc 更新邏輯 + `online`／`offline` 橫幅
- `offline.html`：未快取導航的後備頁

## 驗收

1. **更新**：改 `APP_HASH`（如 `v1` → `v2`）→ 出現重新啟動 → 按下後新版接手並清舊 cache。
2. **離線**：DevTools → Network → Offline；已造訪／已預快取的頁仍可開；否則落到 `offline.html`。
3. 斷網時應看到「目前離線：顯示已快取內容」橫幅。

## 刻意不做

- 自訂安裝鈕（安裝仍用 Ma 選單）
- Background Sync／Push 等進階主題（可當期末加分）
