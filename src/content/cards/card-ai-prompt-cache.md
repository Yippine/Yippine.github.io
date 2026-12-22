---
title: "概念卡：提示詞快取（同一份說明書，第二次為什麼便宜）"
---
# 概念卡：提示詞快取（同一份說明書，第二次為什麼便宜）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2023 論文提出；2024 年 Anthropic（8 月）與 OpenAI（10 月）陸續把它做成 API 功能 | Gim et al. 2023 https://arxiv.org/abs/2311.04934；Willison 2024 https://simonwillison.net/2024/Aug/14/prompt-caching-with-claude/ |
| 前身 | 2023 年 Prompt Cache 論文：重複文字的注意力計算可預先算好再重用；此前對話每輪都重送整份提示詞，模型每次從頭處理 | Gim et al. 2023 https://arxiv.org/abs/2311.04934 |
| 發明／定義者 | 無單一發明者；2023 Gim 等人提出 Prompt Cache（模組化注意力重用），2024 Anthropic、OpenAI 做成 API 功能 | Gim et al. 2023 https://arxiv.org/abs/2311.04934；OpenAI 2024 https://openai.com/index/api-prompt-caching |
| 鼎盛時間 | 上升中（至 2026）：2024 年起兩家主要 API 業者提供，目前未見退場訊號（推論：用法仍在擴張，尚未見頂） | Willison 2024 https://simonwillison.net/2024/Aug/14/prompt-caching-with-claude/；OpenAI 2024 https://openai.com/index/api-prompt-caching |
| 功能 | 開頭與上次逐字相同的部分沿用已算好的結果；命中時輸入價多數模型約為一般的十分之一（較新模型更低），回應也更早開始 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| 用途 | 長提示詞每輪重送時省錢又省等待：解決「同一份說明書每輪都重讀重付」的問題 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| 場景 | 客服機器人每輪都帶同一份十頁說明書：把說明書固定放最前面，第二輪起命中快取，價格約一成、回應更早開始 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| 上限 | 論文：首字延遲 GPU 最多快 8 倍、CPU 最多 60 倍 | Gim et al. 2023 https://arxiv.org/abs/2311.04934 |
| 下限 | 入門門檻：提示詞要夠長才會快取（Anthropic 依模型 512 至 4,096 token，OpenAI 1,024 token） | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching；OpenAI Prompt caching https://developers.openai.com/api/docs/guides/prompt-caching |
| 邊界 | 須完全相同的開頭，中間改一字則其後全部重算；預設存活分鐘級；價格依業者與模型而異 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching；OpenAI Prompt caching https://developers.openai.com/api/docs/guides/prompt-caching |
| 優點 | 對應功能：便宜、更早開始回應 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| 缺點 | 對應邊界：擺法要講究，會變的內容放前面就永遠接不上 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| 下線 | 仍在用（2026）；目前未見取代者與退場訊號（推論，未查到取代者）；提示詞太短或每次開頭都變時不適用 | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching；OpenAI Prompt caching https://developers.openai.com/api/docs/guides/prompt-caching |
| 待解問題 | 能留多久？什麼會讓它失效？到底能省多少？ | 作者筆記 |
| 下一知識點 | 能留多久、什麼會讓它失效、到底能省多少 | 作者筆記 |
| 前備 | 大型語言模型（文字接龍）、token、每輪重送對話 | 作者筆記 |
| 完整內容 | AI 不是每次從頭讀，開頭一樣的算過就留著；人填表也不重學自己的地址 | 作者筆記 |
