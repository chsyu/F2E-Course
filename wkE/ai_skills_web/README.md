# 日常紀錄對照課

這是前端課用的對照教材。同一份日常紀錄需求，比較直接請 AI 生成的頁面，以及套用 frontend-design 規範後的頁面。

## 先看網站

在專案根目錄啟動本機預覽：

```bash
python3 -m http.server 8765
```

瀏覽器打開 [http://127.0.0.1:8765](http://127.0.0.1:8765)。

- `index.html`：課程首頁
- `compare.html`：並排對照
- `principles.html`：觀察重點
- `rules.html`：可複製的提示與規範摘要

## 資料夾分工

| 位置 | 用途 |
| --- | --- |
| 根目錄 | 對照網站與教學文件 |
| `no-skill/` | 無設計規範的練習。只有技術規範 |
| `with-skill/` | 完整規範專案。有技術規範與設計規範，可複製成新專案 |
| `teaching/` | 給老師與學生看的上課說明與提示 |

請不要在根目錄做生成練習。無規則練習打開 `no-skill/`，有規則練習打開 `with-skill/`。

## 規範放在哪裡

技術規範：

- `no-skill/tech/stack.md`
- `with-skill/tech/stack.md`

設計規範只在 `with-skill/`：

- `with-skill/AGENTS.md`
- `with-skill/rules/frontend-design.md`
- `with-skill/.cursor/skills/frontend-design/SKILL.md`

`rules/` 與 `tech/` 裡的 markdown 不會因為放在資料夾裡就自動生效。AI 工具會先讀入口檔，再依入口檔去讀這些規範。

## 用 Cursor 開發

1. 用 Cursor 打開 `no-skill/` 或 `with-skill/`，不要只打開上層根目錄來做練習。
2. Cursor 會自動讀取該資料夾的 `AGENTS.md`。
3. 在 `with-skill/` 裡，設計或改版頁面時會用到 `.cursor/skills/frontend-design/SKILL.md`。
4. `AGENTS.md` 會要求先讀 `tech/stack.md`；設計頁面時再讀 `rules/frontend-design.md`。

複製新專案時，直接複製整個 `with-skill/`。

## 用 Antigravity 開發

Antigravity 會自動讀取工作區根目錄的 `AGENTS.md`，也會尋找 `.agents/rules/` 與 `.agents/skills/`。它不會把 `.cursor/skills/` 當成 skill 目錄。`.agents/rules/` 內的 `.md` 必須有 YAML frontmatter 與合法的 `trigger`，否則會被靜默忽略。

若要用 Antigravity 開發完整規範專案：

1. 複製 `with-skill/` 成新資料夾。
2. 確認新資料夾根目錄有 `AGENTS.md`、`tech/`、`rules/`、`.agents/rules/`、`.agents/skills/`。
3. 用 Antigravity 打開這個新資料夾，不要打開上層根目錄。

Antigravity 不會往下搜尋子資料夾。打開整個 `ai_skills_web` 時，它不會自動讀 `with-skill/AGENTS.md`。

## 上課文件

- 課堂流程：`teaching/上課說明.md`
- 可複製提示：`teaching/prompts.md`
