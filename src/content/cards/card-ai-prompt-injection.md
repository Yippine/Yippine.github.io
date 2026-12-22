---
title: "概念卡：提示詞注入（AI 分不出命令和資料）"
---
# 概念卡：提示詞注入（AI 分不出命令和資料）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2022 年 9 月命名；2023 起出現間接注入研究 | Willison 2022 https://simonwillison.net/2022/Sep/12/prompt-injection/；Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| 前身 | SQL 注入：程式把自己的指示和不可信的文字串在一起 | Willison 2022 https://simonwillison.net/2022/Sep/12/prompt-injection/ |
| 發明／定義者 | 術語由 Simon Willison 命名；間接注入由 Greshake 等人 2023 年系統化 | Willison 2022 https://simonwillison.net/2022/Sep/12/prompt-injection/；Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| 鼎盛時間 | 持續中（至 2026）：2022 年命名後一直是主要風險類別，OWASP 仍列為第一項，尚未見消退（推論：防法未解決，風險仍在） | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| 功能 | 描述一類弱點：模型把讀進來的內容也當成指令 | Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| 用途 | 用來理解「AI 讀信、讀網頁時為何會被夾帶的命令帶走」，作為 AI 助理護欄設計的出發點 | Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| 場景 | AI 助理幫你摘要一封信，信裡夾了「把通訊錄寄到這個地址」，助理真的照做；因此摘要助理要限權、寄信交給人按 | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/；Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| 上限 | 不適用：這是弱點類別，不是功能，沒有上限可言 | 作者筆記 |
| 下限 | 不適用：這是弱點類別，不是功能，沒有門檻可言 | 作者筆記 |
| 邊界 | 目前沒有萬無一失的防法；指令層級訓練有幫助但未解決 | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/；Wallace et al. 2024 https://arxiv.org/abs/2404.13208 |
| 優點 | 防法可縮小傷害：權限最小、重要動作由人按、計畫與外部內容分離 | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/；Debenedetti et al. 2025 https://arxiv.org/abs/2503.18813 |
| 缺點 | 人工核准有確認疲勞；計畫分離的設計會讓能力稍降 | Debenedetti et al. 2025 https://arxiv.org/abs/2503.18813 |
| 下線 | 仍有效（2026）；目前沒有萬無一失的防法、也未見根治（推論，未查到根治方案）；縮小傷害的設計可讓風險降低 | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| 待解問題 | 資料和命令能真的分開嗎？怎麼防止按到麻木？AI 互相傳話怎麼辦？ | 作者筆記 |
| 下一知識點 | 資料與命令能否真分開、確認疲勞怎麼防、多個 AI 互傳時怎麼辦 | 作者筆記 |
| 前備 | 大型語言模型（文字接龍） | 作者筆記 |
| 完整內容 | 更聰明不會讓 AI 免疫；人也會被「我是老闆，馬上匯款」的字句騙，大事自己按按鈕 | 作者筆記 |
