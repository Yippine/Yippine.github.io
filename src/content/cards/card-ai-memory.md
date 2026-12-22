---
title: "概念卡：AI 的記憶（上下文視窗與記憶檔）"
---
# 概念卡：AI 的記憶（上下文視窗與記憶檔）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2023 年起長上下文的「中間遺失」現象被系統研究；跨對話記憶檔機制隨後進入官方文件（記憶工具 2025-09-29 公開測試） | Liu et al. 2023 https://arxiv.org/abs/2307.03172；Anthropic Memory tool https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool；Anthropic 2025 https://claude.com/blog/context-management |
| 前身 | 一切都放在視窗裡：越長越不準（2023，Lost in the Middle） | Liu et al. 2023 https://arxiv.org/abs/2307.03172 |
| 發明／定義者 | 無單一定義者；Anthropic 文件把上下文視窗稱為模型的「工作記憶」，並把跨對話記憶檔列為獨立工具 | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows；Anthropic Memory tool https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool |
| 功能 | 短期靠上下文視窗承載本次對話；長期靠把重要事寫進檔案、下次開場先讀回 | Claude Code Docs, How Claude remembers your project https://code.claude.com/docs/en/memory |
| 上限 | 視窗有上限，塞滿會被擠掉或壓成摘要；還沒滿就會因上下文腐化與中間遺失而回想變差 | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows；Liu et al. 2023 https://arxiv.org/abs/2307.03172 |
| 下限 | 入門門檻低：開一個記憶檔、開場先讀即可；每個長期使用 AI 的人都會碰到「新對話忘了我」 | Claude Code Docs https://code.claude.com/docs/en/memory |
| 邊界 | 短期、單次的事靠視窗就夠；要跨對話延續的偏好與事實才值得寫檔；檔案過長只載入前段 | Claude Code Docs https://code.claude.com/docs/en/memory |
| 優點 | 對應功能與下限：換新對話也能延續，成本是幾行文字 | Claude Code Docs https://code.claude.com/docs/en/memory |
| 缺點 | 對應上限：檔案越長越像視窗被塞滿，需要定期整理，否則腐化回來 | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| 待解問題 | 該存什麼？怎麼找對那份筆記？筆記寫錯了怎麼辦？ | 作者筆記 |
| 下一知識點 | 記憶的選擇與檢索：存什麼、怎麼找、怎麼更正 | 作者筆記 |
| 鼎盛時間 | 上升中（至 2026）：2025-09-29 Anthropic 以公開測試版推出記憶工具（檔案式、跨對話），之後成為長期代理的常見做法 | Anthropic 2025 https://claude.com/blog/context-management |
| 用途 | 讓長期使用 AI 的人與代理程式，不必每次重講背景，新對話開場就能接上上次進度 | Claude Code Docs https://code.claude.com/docs/en/memory |
| 場景 | 新對話一開場先讀回記憶檔，知道你的名字與咖啡口味；寫程式的代理每次續做前先讀進度筆記 | Claude Code Docs https://code.claude.com/docs/en/memory |
| 下線 | 仍在用（2026）；退場訊號：模型原生長期記憶普及，不再靠使用者手動維護檔案 | Anthropic 2025 https://claude.com/blog/context-management |
| 前備 | 大型語言模型（文字接龍）、上下文視窗與 token | 作者筆記 |
| 完整內容 | AI 不是記得你，是每天重讀你留下的筆記；人也一樣 | 作者筆記 |
