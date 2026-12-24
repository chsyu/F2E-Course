# 完整規範專案

這個資料夾同時有技術規範與設計規範，可以直接複製出去，當作新專案的基礎。

- 技術規範：`tech/stack.md`
- 設計規範：`rules/frontend-design.md`
- 入口：`AGENTS.md`
- Cursor skill：`.cursor/skills/frontend-design/SKILL.md`

`rules/` 與 `tech/` 的 markdown 要靠 `AGENTS.md` 指向後才會被讀取。

用 Cursor 時，打開這個資料夾即可。用 Antigravity 時，Antigravity 會讀 `AGENTS.md`、`.agents/rules/` 與 `.agents/skills/`，但不會自動發現 `.cursor/skills/`。`.agents/rules/` 內的 `.md` 必須有 YAML frontmatter 與合法的 `trigger`。這個資料夾已放好對應檔案，打開即可。

`index.html` 是對照用樣本。課堂樣本列只在單獨開啟時出現，做成新專案時可以刪掉。
