---
title: "概念卡：大型語言模型的文字接龍（AI 為什麼看起來會思考）"
---
# 概念卡：大型語言模型的文字接龍（AI 為什麼看起來會思考）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2003 神經語言模型；2017-06 Transformer；2022 起對話式助手普及 | Bengio et al. 2003 https://www.jmlr.org/papers/v3/bengio03a.html；Vaswani et al. 2017 https://arxiv.org/abs/1706.03762 |
| 前身 | 輸入法式小預測器只看最後幾個字，看不到整段上下文 | Bengio et al. 2003 https://www.jmlr.org/papers/v3/bengio03a.html |
| 發明／定義者 | 無單一發明者；Bengio 等提出神經網路語言模型，Vaswani 等提出 Transformer | Vaswani et al. 2017 https://arxiv.org/abs/1706.03762 |
| 鼎盛時間 | 上升中（至 2026）：2022-11 ChatGPT 推出後對話式助手快速普及，之後各家持續推出更大、更會用工具的模型，未見頂 | OpenAI 2022 https://openai.com/index/chatgpt/ |
| 功能 | 一次讀完整段文字，每個字打分數、擲加權骰子猜下一個字，接成回答 | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| 用途 | 讓不懂技術的一般人用說話的方式請電腦寫、改、查、答：解決「要會寫程式或下精確指令才能用電腦」的問題 | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| 場景 | 手機輸入法打「今天」自動跳出「天氣」是同一種猜下一個字；請 AI 寫請假信，它一個字一個字接出整封信 | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| 上限 | 往上做不到：只有視窗沒有記憶；「我不知道」很少是高機率字所以會亂編 | Kalai et al. 2025 https://arxiv.org/abs/2509.04664 |
| 下限 | 入門門檻：不需懂技術，聊天即可使用；日常幾乎所有 AI 產品背後都是它 | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| 邊界 | 適用：寫作、改寫、問答；不適用：需要確定事實卻無資料可查時 | Kalai et al. 2025 https://arxiv.org/abs/2509.04664 |
| 優點 | 對應功能與下限：一個機制涵蓋寫作、翻譯、問答多種任務 | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| 缺點 | 對應上限：沒有記憶、視窗太長開頭掉出去、會一本正經亂編 | Kalai et al. 2025 https://arxiv.org/abs/2509.04664 |
| 下線 | 仍在用（2026）：仍是所有主流 AI 助手的核心機制；退場訊號：外加記憶、工具、檢查步驟補它的上限，而不是取代猜下一個字 | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| 待解問題 | 為什麼換說明書就能換行為？怎麼讓它動手？對話越長為何越笨？ | 作者筆記 |
| 下一知識點 | 提示詞與技能、工具呼叫、長對話越笨（見[提示詞與技能卡](/cards/card-ai-prompts-skills/)、[工具呼叫卡](/cards/card-ai-tool-calls/)、[長對話卡](/cards/card-ai-long-context/)） | 作者筆記 |
| 前備 | 無（這是系列入口） | 作者筆記 |
| 完整內容 | AI 只是在猜下一個字，視窗決定它怎麼猜 | 作者筆記 |
