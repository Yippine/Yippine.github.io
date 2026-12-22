---
title: "概念卡：多代理三種架構（主管編排、彼此傳訊、流程寫死）"
---
# 概念卡：多代理三種架構（主管編排、彼此傳訊、流程寫死）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2024 年 12 月 Anthropic 區分「工作流程」與「代理人」；2025 年 6 月公開多代理研究系統的做法 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents；Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 前身 | 單一代理加工具的迴圈；以及把步驟預先寫死的提示串接（prompt chaining） | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 發明／定義者 | 無單一定義者；Anthropic 的分法是「預定義程式碼路徑的工作流程」對「自己主導流程的代理人」 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 鼎盛時間 | 上升中（至 2026）：2025-12-09 Anthropic 把 MCP 捐給 Linux Foundation 旗下的 Agentic AI Foundation，代理生態走向中立標準（推論：多代理做法仍在擴張，尚未見頂） | Anthropic, Donating the Model Context Protocol (2025-12-09) https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| 功能 | 把一件大任務拆給多個代理，每個代理拿乾淨的上下文，做完交回濃縮結果 | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 用途 | 讓大任務不必由一個 AI 從頭做到尾：解決「單一代理的上下文被塞滿、一個人忙不過來」的問題 | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 場景 | 請 AI 規劃一趟旅行：主管把訂機票、訂旅館、算預算分給三個工人，各自回報結論，主管再檢查整合（情境假設） | 作者筆記 |
| 上限 | 自由度越高越不穩（每個決定都可能錯，錯誤會累積）；主管上下文被塞滿；token 用量約為一般聊天的 15 倍 | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 下限 | 最簡單的做法就是把流程寫死；不需要多代理也能完成多數固定步驟的任務 | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 邊界 | 步驟事先不可知才用主管；共享同一上下文、依賴密集的任務不適合多代理 | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 優點 | 對應功能：分工、平行、各自乾淨的上下文；研究類任務表現優於單代理（該文自測） | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 缺點 | 對應上限：成本高、協調複雜、出錯難追 | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| 下線 | 仍在用（2026）；多代理沒有取代寫死的流程，簡單任務仍用工作流；目前未見退場訊號（推論，未查到取代者） | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| 待解問題 | 大任務怎麼拆？代理何時該互相傳訊？迴圈與動態流程的上下限在哪？ | 作者筆記 |
| 下一知識點 | 主管少做決定、專心拆派驗收；agent teams 與 dynamic workflow | 作者筆記 |
| 前備 | 代理迴圈、錯誤累積（連乘）、上下文視窗 | 作者筆記 |
| 完整內容 | 決定權放在哪，決定它穩不穩；團隊也一樣 | 作者筆記 |
