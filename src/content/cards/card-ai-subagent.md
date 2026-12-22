---
title: "概念卡：子代理（派分身去查，只帶結論回來）"
---
# 概念卡：子代理（派分身去查，只帶結論回來）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2025 年 Anthropic 的 Claude Code 把子代理做成內建功能（2025-08 已有報導稱其正式提供） | InfoQ 2025 https://www.infoq.com/news/2025/08/claude-code-subagents |
| 前身 | 單一對話裡什麼都做：查資料的結果塞滿上下文，越長越記不準 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 發明／定義者 | 無單一發明者；2025 年 Anthropic 在 Claude Code 提供子代理 | InfoQ 2025 https://www.infoq.com/news/2025/08/claude-code-subagents |
| 鼎盛時間 | 上升中（至 2026）：2025 年起子代理成為 Claude Code 的內建功能，目前未見退場訊號（推論：用法仍在擴張） | InfoQ 2025 https://www.infoq.com/news/2025/08/claude-code-subagents；Anthropic 2026 https://claude.com/blog/subagents-in-claude-code |
| 功能 | 每個子代理用自己的上下文視窗工作，只把摘要回傳主對話 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 用途 | 讓主對話不被支線工作的搜尋結果與紀錄塞滿：解決「查資料越久、AI 越記不準」的問題 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 場景 | 要寫一份影片腳本：不在主對話裡寫，派一個分身拿任務單去寫、存成檔案，只帶回一行結論和報告位置 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents；作者筆記 |
| 上限 | 支線工作的搜尋結果、紀錄、檔案都留在子代理那邊，主對話保持乾淨 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 下限 | 任務很小（快速修正、單一問題）就不必派：委派的額外負擔大於好處 | Anthropic, How and when to use subagents https://claude.com/blog/how-and-when-to-use-subagents-in-claude-code |
| 邊界 | 子代理看不到主對話，只拿到任務單；需要反覆往返的工作留在主對話 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 優點 | 主視窗乾淨、細節不干擾思考 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 缺點 | 主對話只拿到摘要，細節留在子代理那邊；回傳的結果仍占用主對話上下文，子代理太多或回報太詳細時會累積 | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| 下線 | 仍在用（2026）；目前未見取代者與退場訊號（推論，未查到取代者）；任務很小時仍不必用 | Anthropic, How and when to use subagents https://claude.com/blog/how-and-when-to-use-subagents-in-claude-code |
| 待解問題 | 任務單怎麼寫？該交回什麼？怎麼檢查？ | 作者筆記 |
| 下一知識點 | 任務單設計、交回格式、驗收 | 作者筆記 |
| 前備 | 為什麼對話越長 AI 越笨（見[長對話卡](/cards/card-ai-long-context/)）、主管架構（見[多代理架構卡](/cards/card-ai-agent-architectures/)） | 作者筆記 |
| 完整內容 | 好主管要結論、不看每一封信；視窗留給思考，挖東西派分身 | 作者筆記 |
