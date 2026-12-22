---
title: "概念卡：工具呼叫（AI 怎麼動手）"
---
# 概念卡：工具呼叫（AI 怎麼動手）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2022 ReAct 提出；2023-06-13 OpenAI 推出原生函式呼叫；2024-11 MCP 開放標準 | Yao et al. 2022 https://arxiv.org/abs/2210.03629；OpenAI 2023 https://openai.com/index/function-calling-and-other-api-updates；Anthropic 2024 https://www.anthropic.com/news/model-context-protocol |
| 前身 | 在提示詞裡約定動作格式，再由程式從回答撈出來執行；沒有東西保證模型守格式 | Yao et al. 2022 https://arxiv.org/abs/2210.03629 |
| 發明／定義者 | 無單一發明者；ReAct 提出做法，OpenAI 做成 API，Anthropic 2024 推 MCP 統一接法 | https://arxiv.org/abs/2210.03629；https://www.anthropic.com/news/model-context-protocol |
| 鼎盛時間 | 上升中（至 2026）：2025-12-09 Anthropic 把 MCP 捐給 Linux Foundation 旗下基金會，官方稱 ChatGPT、Gemini、Copilot、VS Code 等已支援 | Anthropic 2025-12-09 https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| 用途 | 讓只會寫字的模型，透過外面的程式查資料、算數、改檔、訂票，解決「模型自己碰不到即時世界」的問題 | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 場景 | 問「台北現在天氣」：模型寫出「天氣．城市：台北」的點單，程式去查，回「22 度，小雨」貼回視窗，模型再回答「記得帶傘」 | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 功能 | 模型只寫出符合格式的請求，由外面的程式真正執行並把結果貼回視窗，一句話可拆成多步 | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 上限 | 往上做不到：工具結果與指令同在一個視窗，模型分不清誰可信，提示詞注入至今沒有根治 | UK NCSC 2025 https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection |
| 下限 | 入門門檻：開發者宣告工具名稱與參數、寫好執行程式即可；日常聊天產品常見 | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 邊界 | 適用：查資料、算數、改檔等有明確格式的動作；不適用：收不回的動作不先問人 | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| 優點 | 對應功能與下限：一句話變多步動作、接法有標準 | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 缺點 | 對應上限：每輪要重讀整個視窗，慢且貴；可能寫錯單而程式照跑 | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 下線 | 仍在用（2026）；2022 式「提示詞約定格式加程式撈字」已被 2023 原生函式呼叫取代，現在主流 API 皆內建工具呼叫 | OpenAI 2023 https://openai.com/index/function-calling-and-other-api-updates；Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| 待解問題 | 怎麼處理視窗越塞越滿？怎麼記住？誰來守危險動作？ | 作者筆記 |
| 下一知識點 | 視窗塞滿（見[長對話卡](/cards/card-ai-long-context/)）、AI 的記憶（見[記憶卡](/cards/card-ai-memory/)）、動作守門 | 作者筆記 |
| 前備 | 大型語言模型（只會猜下一個字） | 作者筆記 |
| 完整內容 | AI 自己沒碰過世界，只寫請求，動手的是旁邊的普通程式 | 作者筆記 |
