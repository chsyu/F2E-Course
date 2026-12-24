# Cursor + Figma MCP 對稿範例

這個資料夾示範如何讓 Cursor 透過 Figma MCP 讀取設計稿，並完全依設計稿實作 UI。

請用 Cursor 打開 **這個資料夾**，不要只打開上層 `NTUE-F2E`。否則會讀到上層的 `AGENTS.md`，而不是這裡的規範。

## 設計稿

- 檔名：Portfoloio (Community)
- 連結：https://www.figma.com/design/3JYM6YUzO7ixtrnYqTjORV/Portfoloio--Community-?node-id=0-1
- 檔案金鑰：`3JYM6YUzO7ixtrnYqTjORV`
- 畫面：
  - Home：`7:14`
  - Skills：`56:20`
  - Projects：`79:287`

這些是設計稿住址。顏色、字級、間距、文案、資產一律回到 Figma 讀取，不要把規則檔或舊 CSS 當成設計來源。

## 實作前必讀

1. `tech/stack.md`：技術棧與 Figma MCP 用法
2. `rules/figma-design.md`：設計來源、對稿流程、token 原則

Cursor 會套用 `.cursor/rules/`。Antigravity 會套用 `.agents/rules/`。

## 專案結構

- `index.html`：Home
- `skills.html`：Skills
- `projects.html`：Projects
- `css/styles.css`：全站樣式
- `js/main.js`：導覽與互動
- `assets/`：從設計稿取出的圖片
- `tech/stack.md`：技術規範
- `rules/figma-design.md`：設計流程規範
