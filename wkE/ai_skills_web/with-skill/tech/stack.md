# 前端技術規範

這份檔案是本專案的技術規範。它不是視覺設計 skill。

設計規則寫在 `rules/frontend-design.md`。

## 技術棧

- 標記：HTML
- 樣式：Tailwind CSS v4
- 行為：原生 JavaScript
- 不要使用 jQuery，或其他包住瀏覽器 API 的 DOM 函式庫
- 用 `document.querySelector` 與 `document.querySelectorAll` 選取元素
- 不要使用 `document.getElementById`、`document.getElementsByClassName`、`document.getElementsByName` 或 `document.getElementsByTagName`
- 用 `querySelector` 取代 `getElementById` 與那些較舊的選取方法
- 用 `addEventListener` 綁定事件
- CSS token 放在頁面裡或 `css/base.css`；不要另創第二套樣式系統

## 從 Google JavaScript Style Guide 選用的規則

來源：https://google.github.io/styleguide/jsguide.html

只採用下列部分。除非被要求，否則不要引入 Closure、`goog.module`，或該指南的其餘內容。

- 原始檔存成 UTF-8
- 預設使用 `const`；只有綁定必須改變時才用 `let`；不要使用 `var`
- 變數與函式使用 camelCase
- 陳述式結尾加上分號
- 所有控制結構都使用大括號
- 一行只寫一個陳述式
- 名稱要清楚，不要為了短而縮寫
- 使用 DOM 節點前，先檢查它是否存在

## 檔案位置

- 頁面腳本放在 `js/`
- 共用頁面 CSS 放在 `css/`
