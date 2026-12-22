---
title: "概念卡：AI 代理（Agent）"
---
# 概念卡：AI 代理（Agent）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2024-12 Anthropic 提出「工作流 vs 代理」的區分，成為常被引用的定義 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 前身 | 固定步驟的 LLM 工作流（單次呼叫、chain、router） | LangChain, What is an agent? https://www.langchain.com/blog/what-is-an-agent |
| 發明／定義者 | 無單一定義者；Anthropic：模型在迴圈裡依環境回饋使用工具；LangChain：由模型決定應用程式控制流程的系統 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents；LangChain, What is an agent? https://www.langchain.com/blog/what-is-an-agent |
| 鼎盛時間 | 上升中（至 2026）：2025-12-09 Anthropic 把 MCP 捐給 Linux Foundation 旗下的 Agentic AI Foundation，工具接法走向中立標準（推論：代理生態仍在擴張，尚未見頂） | Anthropic, Donating the Model Context Protocol (2025-12-09) https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| 功能 | 把一個目標做到完成：自己決定下一步、呼叫工具、看結果再調整、決定何時停 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 用途 | 讓人交一個目標而不是每一步：解決「聊天機器人只回答、做事要人一步步指揮」的問題 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 場景 | 目標是「訂一趟旅行」：先查日期，再查價格，太貴就回頭改日期，直到訂好才停 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 上限 | 錯誤會累積、成本較高；任務越開放，越需要護欄與停止條件，資源加滿也難以保證每步都對 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 下限 | 入門門檻低：一個會呼叫工具的模型加一個迴圈就能跑；觸及廣，從單次呼叫到完全自主是一條光譜 | LangChain, What is an agent? https://www.langchain.com/blog/what-is-an-agent |
| 邊界 | 步驟固定、答案可預測的事，用工作流或單次呼叫更簡單可靠；代理留給步驟事先寫不死的任務 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 優點 | 對應功能：能把事情做完，不必每步由人指揮（下限低、可從小處開始） | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 缺點 | 對應上限：出錯會累積、花費高，需要人檢查成果 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 下線 | 仍在用（2026）；代理沒有取代工作流，步驟固定的事仍用工作流；目前未見退場訊號（推論，未查到取代者） | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 待解問題 | 怎麼被叫醒？迴圈怎麼停？怎麼規劃？錯誤怎麼不累積？多個代理誰管誰？ | 作者筆記 |
| 下一知識點 | AI 怎麼被叫醒：人傳訊息、事件觸發、排程觸發 | 作者筆記 |
| 前備 | 大型語言模型（文字接龍）、工具呼叫、記憶 | 作者筆記 |
| 完整內容 | 我認為代理至少要有四樣：記憶、工具、計畫、迴圈（綜合各家說法；以後也許更多） | 作者筆記 |
