# 晨間日常紀錄 · React 基本 template

這個資料夾是學生開發 React 的基本 template。畫面內容對照原本的 `with-skill` 日常紀錄頁，改用 React 與 Tailwind CSS v4 實作。

技術規範與設計規範都放在這個專案裡，複製出去就能當新專案的起點。

## 先跑起來

需要 Node.js 20 或更新版本。

```bash
npm install
npm run dev
```

瀏覽器打開終端機顯示的本機網址，預設是 [http://127.0.0.1:5173](http://127.0.0.1:5173)。

其他指令：

```bash
npm run build
npm run preview
npm run lint
```

## 這個 template 示範什麼

- 用 function component 拆頁面
- 用 `useState` 開關「新增今日紀錄」與更新待辦
- 用 `src/data/week.js` 放本週資料
- 用 Tailwind CSS v4 的 `@theme` 色票：自然綠、低彩度中性色
- 內文不小於 16px，區塊有清楚內距，主行動只有一個

## 資料夾分工

| 位置 | 用途 |
| --- | --- |
| `src/App.jsx` | 頁面組合與共用狀態 |
| `src/components/` | 畫面元件 |
| `src/data/` | 本週資料 |
| `src/index.css` | Tailwind 與色票 |
| `tech/stack.md` | 技術規範 |
| `rules/frontend-design.md` | 設計規範 |
| `AGENTS.md` | AI 入口 |
| `.cursor/rules/` | Cursor 會自動套用的規則 |
| `.cursor/skills/frontend-design/` | Cursor 的設計 skill |
| `.agents/rules/` | Antigravity 會自動套用的規則，必須有 YAML frontmatter |
| `.agents/skills/frontend-design/` | Antigravity 的設計 skill |

`rules/` 與 `tech/` 的 markdown 要靠 `AGENTS.md` 指向後才會被讀取。

## 用 Cursor 開發

1. 用 Cursor 打開這個資料夾。
2. Cursor 會讀取 `AGENTS.md` 與 `.cursor/rules/`。
3. 設計或改版頁面時會用到 `.cursor/skills/frontend-design/SKILL.md`。
4. `AGENTS.md` 會要求先讀 `tech/stack.md`；設計頁面時再讀 `rules/frontend-design.md`。

複製新專案時，直接複製整個資料夾，再執行 `npm install`。

## 用 Antigravity 開發

Antigravity 會讀 `AGENTS.md`、`.agents/rules/` 與 `.agents/skills/`，但不會自動發現 `.cursor/rules/` 或 `.cursor/skills/`。`.agents/rules/` 內的 `.md` 必須有 YAML frontmatter 與合法的 `trigger`，否則會被靜默忽略。這個 template 已放好對應檔案。用 Antigravity 時，打開這個資料夾即可。

## 規範放在哪裡

技術規範：

- `tech/stack.md`
- `.cursor/rules/project.mdc`
- `.cursor/rules/react.mdc`
- `.cursor/rules/tailwind.mdc`

設計規範：

- `AGENTS.md`
- `rules/frontend-design.md`
- `.cursor/skills/frontend-design/SKILL.md`
- `.cursor/rules/frontend-design.mdc`
