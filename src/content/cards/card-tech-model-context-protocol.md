---
title: "概念卡：MCP（Model Context Protocol）"
---
# 概念卡：MCP（Model Context Protocol）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 2024-11-25，Anthropic 發布 MCP；當時各應用各自寫專屬資料整合 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 前身 | 各應用為每個資料源自寫專屬整合；MCP 統一為開放協定 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 發明／定義者 | Anthropic（David Soria Parra、Justin Spahr-Summers 創建） | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 鼎盛時間 | 上升中（至 2026）：2025-12-09 Anthropic 把 MCP 捐給 Linux Foundation 旗下的 Agentic AI Foundation；該公告稱公開的 MCP 伺服器逾 1 萬個、Python 與 TypeScript SDK 每月下載逾 9,700 萬次 | Anthropic 2025-12-09 https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| 功能 | 以標準協定讓 AI 應用連接外部工具與資料源；發布時含規格、SDK 與預建伺服器 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 用途 | 讓每個資料源只寫一次伺服器，各 AI 應用都能接 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 場景 | Claude Desktop 連接本機的 Google Drive、Slack、GitHub、Postgres 等伺服器 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 上限 | 工具定義預載進上下文，工具一多就吃掉大量 token，增加回應時間與成本 | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| 下限 | 門檻中：照 SDK 寫伺服器即可，用戶端只需設定連線；日常 AI 應用多數已內建 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 邊界 | 適用：工具數量有限、定義精簡；不適用：成百上千工具一次全載入 | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| 優點 | 對應功能與下限：一次寫好處處可接 | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| 缺點 | 對應上限：工具愈多上下文愈肥 | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| 下線 | 仍在用（2026）；沒有退場訊號，但 Anthropic 已推 tool search 避免預載定義 | Anthropic Docs, Manage tool context https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context |
| 待解問題 | 如何在工具極多時仍不佔滿上下文？ | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| 下一演化／突破點 | tool search 與程式化工具呼叫：定義按需載入；Anthropic 工程文以程式碼執行示範把用量從 15 萬 token 降到 2 千 | Anthropic Docs, Manage tool context https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context；Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| 前備 | 函式呼叫（function calling）與 JSON 結構化輸出（見[工具呼叫卡](/cards/card-ai-tool-calls/)） | 作者筆記 |
| 完整內容 | FOS 2025-09「齒輪上下文」實驗用 MCP 伺服器分段載入規則，實測更差而封存 | 作者筆記 |
