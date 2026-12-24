# 技術規範

這份文件只規定技術棧與 Figma MCP 用法。視覺數值不寫在這裡。

設計流程見 `rules/figma-design.md`。

## 技術棧

- 標記：HTML
- 樣式：CSS
- 行為：原生 JavaScript
- 設計來源：Figma，透過 Figma MCP 讀取
- 不使用 jQuery，或其他包住瀏覽器 API 的 DOM 函式庫
- 用 `document.querySelector` / `document.querySelectorAll` 選元素
- 用 `addEventListener` 綁事件
- 用 `const`；只有需要重新賦值時才用 `let`；不用 `var`

## Figma MCP

改 UI 時必須先連上 Figma MCP，並讀取對應畫面。

1. `get_design_context`：讀結構、文案、尺寸、顏色、字體、資產
2. `get_screenshot`：取得對稿用畫面
3. `get_variable_defs`：若設計稿有 Variables，讀取變數名稱與值
4. 需要時再用 `get_metadata` 確認節點結構

第一次讀某個畫面時，必須同時取得截圖。後續實作以 `get_design_context` 的高保真資料為準。

## 資產

- 設計稿中的圖片、圖示下載到 `assets/`
- 程式只引用本機檔案
- 不可留下 Figma 暫存網址
- 截圖只用來對稿，不當頁面內容

## CSS

- 全站樣式放在 `css/styles.css`
- 可以用 CSS custom properties 整理重複出現的值
- token 的名稱與數值以當下 Figma 為準
- 規則檔不保存色票、字級或間距表

## 檔案位置

- 頁面腳本放在 `js/`
- 共用樣式放在 `css/`
- 設計資產放在 `assets/`
