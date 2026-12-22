---
title: "概念卡：token（AI 把文字切成編號碎片）"
---
# 概念卡：token（AI 把文字切成編號碎片）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 2015-08 Sennrich 等提出把罕見詞切成子詞碎片（BPE），機器翻譯當時主流是整詞字典 | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| 前身 | 整詞字典：只收常見詞，罕見詞一律變成「未知詞」，模型完全讀不懂 | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| 發明／定義者 | Rico Sennrich、Barry Haddow、Alexandra Birch 把 BPE 用到神經網路翻譯；現今各家 AI 公司各自訓練自己的切詞器 | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| 鼎盛時間 | 上升中（至 2026）：Claude 的上下文視窗、計費與計數端點全以 token 為單位，100 萬 token 視窗已是現行模型常見規格 | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| 功能 | 把文字切成固定清單裡的碎片、各換成一個號碼，AI 讀號碼、預測下一個號碼再換回文字 | Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| 用途 | 讓模型用有限的碎片清單處理任何文字，也讓使用者能預估用量與費用、控管速率限制 | Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| 場景 | 問 AI「strawberry」有幾個 r 會答錯，因為字母藏在碎片裡；同一段文字的 token 數取決於切詞器，換模型可能不同（Claude Opus 4.7 起的新切詞器對同一輸入約多算 30%） | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry；Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| 上限 | 往上做不到：模型看不到碎片內部的字母；token 數只是估計值，換切詞器後同一段文字的 token 數會變（Claude Opus 4.7 起的新切詞器約多 30%） | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry；Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| 下限 | 入門門檻：免費呼叫計數端點、不需訓練就能看到自己的 token 數；只要用 AI 每次都碰到，計費與上限都以它計 | Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| 邊界 | 適用：估成本、估視窗是否塞得下、解釋為何數字母會錯；不適用：當成字數或字母數來用 | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry；Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| 優點 | 對應功能與下限：罕見詞也能處理，用量與費用有共通單位可預估 | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| 缺點 | 對應上限：看不到碎片內部，數字母、拼字易錯；換切詞器後計數與花費都會變 | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry；Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| 下線 | 仍在用（2026）；退場訊號：2024-12 Meta 等人提出 Byte Latent Transformer，不用固定切詞表、改把位元組動態分組成補丁，稱同推論成本下擴展優於切詞模型；仍屬研究，尚未見主流模型改用 | Pagnoni et al. 2024 https://arxiv.org/abs/2412.09871 |
| 待解問題 | 號碼怎麼得到意思？不同 AI 為何切法不同？長對話為何塞不下？ | 作者筆記 |
| 下一演化／突破點 | 號碼變成有意思的向量表示（見[embedding 卡](/cards/card-ai-embedding/)），接著才能被模型運算 | 作者筆記 |
| 前備 | 大型語言模型（只會猜下一個字） | 作者筆記 |
| 完整內容 | AI 看到的不是字，是編了號的碎片；責怪它之前先問它實際看到什麼 | 作者筆記 |
