---
title: "概念卡：長對話變笨（上下文視窗）"
---
# 概念卡：長對話變笨（上下文視窗）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2020 GPT-3 約 2048 token；2023-05 Claude 100K；現今 100 萬 token 級 | Brown et al. 2020 https://arxiv.org/abs/2005.14165；Anthropic 2023 https://www.anthropic.com/news/100k-context-windows |
| 前身 | 小稿紙時代：視窗小（Claude 曾為 9K token），滿了舊內容就被擠掉，各家改拚命加大稿紙 | Anthropic 2023 https://www.anthropic.com/news/100k-context-windows；Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| 發明／定義者 | 無單一定義者；2023 Liu 等量測中間漏看，2025 Chroma 量測越長越不可靠 | Liu et al. 2023 https://arxiv.org/abs/2307.03172；Chroma 2025 https://www.trychroma.com/research/context-rot |
| 功能 | 上下文（context）是模型一次能讀的全部文字，對話越長塞越滿 | Claude Code Docs https://code.claude.com/docs/en/context-window |
| 上限 | 往上做不到：視窗再大，中間仍常漏看，18 個模型都隨輸入變長而退步 | Liu et al. 2023 https://arxiv.org/abs/2307.03172；Chroma 2025 https://www.trychroma.com/research/context-rot |
| 下限 | 入門門檻：任何多輪對話都會碰到，不需設定；長工作時日常常遇到 | Claude Code Docs https://code.claude.com/docs/en/context-window |
| 邊界 | 適用：短而聚焦的任務；不適用：把整段長工作全塞同一個視窗 | Anthropic 2025, Effective context engineering for AI agents https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| 優點 | 對應功能與下限：可一次讀很多資料、不用另外設定 | Claude Code Docs https://code.claude.com/docs/en/context-window |
| 缺點 | 對應上限：越長越不準，每則訊息都要帶著整段舊內容、花更多 token | Liu et al. 2023 https://arxiv.org/abs/2307.03172；Chroma 2025 https://www.trychroma.com/research/context-rot；Claude Code Docs https://code.claude.com/docs/en/context-window |
| 待解問題 | 怎麼挑對的筆記拿回來？記憶怎麼整理與找對？ | 作者筆記 |
| 下一知識點 | 摘要重開、提早壓縮、記憶搬到視窗外、小幫手乾淨視窗 | Claude Code Docs https://code.claude.com/docs/en/memory |
| 鼎盛時間 | 上升中（至 2026）：2025-08 Sonnet 4 首度開放 100 萬 token；2026-03-13 Opus 4.6 與 Sonnet 4.6 以標準價全面提供 100 萬 token 視窗，視窗越拉越大 | Anthropic 2025 https://claude.com/blog/1m-context；Anthropic 2026 https://claude.com/blog/1m-context-ga |
| 用途 | 讓需要一次處理整份文件、程式碼庫或長對話的使用者，不必先切片再分次餵 | Anthropic 2026 https://claude.com/blog/1m-context-ga |
| 場景 | 把整份合約或一整套程式碼丟給 AI 問問題；跟 AI 連聊一整天後，開頭的事開始被忽略 | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| 下線 | 仍在用（2026）；退場訊號：改由壓縮與記憶檔管理，不再靠單純加大視窗 | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| 前備 | 大型語言模型（只會猜下一個字） | 作者筆記 |
| 完整內容 | 對話越長不是它累了，是視窗塞滿、中間常漏看 | 作者筆記 |
