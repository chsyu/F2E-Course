# 前端技術規範

這份檔案是本專案的技術規範。它不是視覺設計 skill。

設計規則寫在 `rules/frontend-design.md`。

## 技術棧

- UI：React 19、函式元件、JSX
- 建置：Vite
- 樣式：Tailwind CSS v4，由 `@tailwindcss/vite` 載入
- 語言：JavaScript（`.js` / `.jsx`）。除非被要求，否則不要加入 TypeScript
- 除非被要求，否則不要加入 React Router、全域 store、元件庫或 class-name 套件

用元件與狀態描述頁面。渲染 UI 時，不要讀取或更新 DOM。

## React

- 一個檔案一個元件。使用 default export。檔名與元件名稱相同。
- 資料以 props 傳入。事件以 callback props 傳出，例如 `onToggleRecord` 與 `onMarkDone`。
- 共享狀態放在同時會讀取與寫入它的最近父層。
- 會變動的值使用 `useState`。其他值都在渲染時計算。
- 不要把 props 複製進 state。
- 不要直接改動 state。陣列用 `map` 與 `filter` 產生新值。
- 清單用穩定的 `id` 當作 `key`。項目可能被新增或刪除時，不要用陣列索引。
- 輸入框使用受控元件：`value` 與 `onChange`。
- 事件用 React props 綁定：`onClick`、`onSubmit`、`onChange`。
- hooks 只在函式元件的最上層呼叫。
- 顯示與隱藏 UI 靠渲染：`{isOpen ? <RecordPanel /> : null}`。
- 只有元件必須碰到真實節點時才用 `useRef`，例如聚焦某個欄位。不要用 ref 讀取表單值或移除節點。
- 應用程式只在 `src/main.jsx` 掛載一次。元件不要去查找元素。

```jsx
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

function handleMarkDone(todoId) {
  setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== todoId));
}
```

## React 裡的 Tailwind CSS

元件用 `className` prop 設定樣式。不要加入 CSS Modules、styled-components，或為每個元件另開樣式表。

- 設計 token 寫在 `src/index.css` 的 `@theme` 裡。使用這些 token 產生的 utility：`bg-leaf`、`text-mist`、`border-line`。
- 不要把 token 再寫成任意值：用 `bg-leaf`，不要用 `bg-[#2f6a4a]`。
- 每個 class 都寫成完整字串。Tailwind 看不到執行時才組出來的名稱：用 `bg-leaf`，不要用 `` bg-${color} ``。
- 條件 class 留在元件裡。把完整字串接起來。除非被要求，否則不要安裝 class-name 套件。

```jsx
const buttonClass = isOpen ? "bg-leaf text-white" : "bg-paper text-moss";
```

- utility 的順序要方便掃讀：版面、間距、字體、色彩、互動。
- 先寫窄螢幕版面。較寬螢幕再用 `min-[28rem]:`、`md:` 這類前綴加上。
- 互動使用 variant 前綴：`hover:`、`focus-visible:`、`disabled:`。
- 內文使用 `text-base` 或更大的字級。
- 文件層級的 CSS 留在 `src/index.css`：字體、焦點外框、減少動態。不要用 `@apply` 把 utility 藏進 CSS。
- 版面、色彩或字體若能用 utility 表達，就不要用 `style` prop。
- 同一段很長的 `className` 出現在多處時，抽出成元件。不要另創第二套 class 系統。

## JavaScript 風格

來源：https://google.github.io/styleguide/jsguide.html

只採用下列部分。除非被要求，否則不要引入 Closure、`goog.module`，或該指南的其餘內容。

- 原始檔存成 UTF-8
- 預設使用 `const`；只有綁定必須改變時才用 `let`；不要使用 `var`
- 變數、函式與 props 使用 camelCase
- 元件使用 PascalCase
- 陳述式結尾加上分號
- 所有控制結構都使用大括號
- 一行只寫一個陳述式
- 名稱要清楚，不要為了短而縮寫

## 檔案位置

- 應用程式入口：`src/main.jsx` 與 `src/App.jsx`
- 元件：`src/components/`
- 頁面資料：`src/data/`
- Tailwind 入口與 token：`src/index.css`
- 靜態檔案：`public/`
