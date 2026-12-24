# Portfolio 教學專案

這是一份以 Figma 設計稿為唯一視覺依據的作品集網站。任何頁面、元件、文案、顏色、字級、間距、圖片與互動，都必須對齊設計稿，不可自行發揮。

## 設計稿

- 檔名：Portfoloio (Community)
- 連結：https://www.figma.com/design/3JYM6YUzO7ixtrnYqTjORV/Portfoloio--Community-?node-id=0-1
- File key：`3JYM6YUzO7ixtrnYqTjORV`
- 畫面：
  - Home：`7:14`
  - Skills：`56:20`
  - Projects：`79:287`

## 實作前必做

1. 先讀 Figma 設計稿（優先使用 Figma MCP 的 `get_design_context` / `get_screenshot`）。
2. 對照目前要改的畫面，確認文案、結構、資產與間距。
3. 只實作設計稿裡出現的內容。

## 禁止事項

- 不可新增設計稿沒有的區塊、頁面、按鈕、文案或裝飾。
- 不可自行改顏色、字體、圓角、陰影、間距或版面比例。
- 不可用「比較好看」「比較現代」「比較像常見作品集」當理由偏離設計稿。
- 截圖只用來對稿。作品縮圖使用從設計稿取出、放在 `assets/projects/` 的圖片。
- 不可留下 Figma 暫存網址。

## 專案結構

- `index.html`：Home
- `skills.html`：Skills
- `projects.html`：Projects
- `css/styles.css`：全站樣式
- `js/main.js`：導覽與互動
- `assets/`：設計稿對應圖片
- `assets/hero/hero-full.png`：Home 英雄區畫面
- `assets/projects/`：四張作品縮圖

## 對稿標準

完成後必須在瀏覽器打開對應頁面，逐段核對設計稿。只要文案、層級、資產或版面與設計稿不一致，就還沒完成。
