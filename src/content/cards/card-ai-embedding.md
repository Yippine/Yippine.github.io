---
title: "概念卡：embedding（把字或句子放上座標地圖）"
---
# 概念卡：embedding（把字或句子放上座標地圖）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 2013-01 Mikolov 等提出 word2vec（把每個詞學成一串連續數字的向量）；更早的 2003 年 Bengio 等的神經機率語言模型已學出「分散式詞表示」 | Mikolov et al. 2013 https://arxiv.org/abs/1301.3781；Bengio et al. 2003 https://jmlr.org/papers/v3/bengio03a.html |
| 前身 | 一字一個編號的標籤（one-hot／token ID）：號碼之間看不出誰和誰意思近。token 概念見[token 卡](/cards/card-ai-tokens/) | 作者筆記 |
| 發明／定義者 | Tomas Mikolov、Kai Chen、Greg Corrado、Jeffrey Dean（Google）提出 word2vec 兩種架構；NAACL 2013 Mikolov、Yih、Zweig 報告向量差對應語意關係 | https://arxiv.org/abs/1301.3781；https://aclanthology.org/N13-1090/ |
| 鼎盛時間 | 上升中（至 2026）：Anthropic 官方文件把文字 embedding 列為搜尋、推薦、異常偵測的基礎 | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| 功能 | 把文字變成一串數字（向量），意思近的文字向量也近；用距離（餘弦相似度、內積或歐氏距離）比較意思像不像 | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| 用途 | 語意搜尋、推薦、異常偵測、檢索增強（RAG）：把問題與每份文件都轉成向量，找最近者 | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| 場景 | 搜「便宜的地方睡覺」找到寫「平價床位」的頁面：字面一個都不重複，向量卻靠得近（情境假設） | 作者筆記 |
| 上限 | 往上做不到：一個字（靜態詞向量）只有一個位置，多義字（bank）無法分身；近不等於一樣；會學到訓練文字裡的偏見 | Devlin et al. 2018 (BERT) https://arxiv.org/abs/1810.04805；Bolukbasi et al. 2016 https://arxiv.org/abs/1607.06520 |
| 下限 | 入門門檻：呼叫現成 API 即可取得向量（Anthropic 不自有 embedding 模型，文件推薦 Voyage AI）；需向量比對基礎設施才能大規模搜尋 | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| 邊界 | 適用：找意思相近的內容、聚類、推薦；不適用：需要精確字面比對、需要一字多義依上下文區分的場合（改用情境化嵌入或加重排序） | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings；Devlin et al. 2018 https://arxiv.org/abs/1810.04805 |
| 優點 | 對應功能與下限：不靠關鍵字也能找到意思相近的內容，且一次轉換可重複比對 | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| 缺點 | 對應上限：多義、偏見、近不等於一樣；向量維度越高，儲存與比對成本越高（文件提供多種維度與量化選項以降成本） | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| 下線 | 仍在用（2026）；靜態詞向量（一字一位置）已大多被依整句重新定位的情境化模型（BERT，2018 起）取代為主流；embedding 概念本身沒有下線訊號 | Devlin et al. 2018 https://arxiv.org/abs/1810.04805 |
| 待解問題 | 一字多義怎麼辦？百萬頁裡如何快速找最近？地圖會不會複製人類的偏見？ | 作者筆記 |
| 下一演化／突破點 | 一字多義→依句子重新定位的模型（BERT 2018）；百萬頁找最近→近似最近鄰索引（如 HNSW）；偏見→偏見偵測與去偏方法 | Devlin et al. 2018 https://arxiv.org/abs/1810.04805；Malkov and Yashunin 2016 https://arxiv.org/abs/1603.09320；Bolukbasi et al. 2016 https://arxiv.org/abs/1607.06520 |
| 前備 | token（文字切成碎片、每片一個號碼）；見[token 卡](/cards/card-ai-tokens/) | 作者筆記 |
| 完整內容 | AI 不是查字典懂意思，是把每個字放上地圖，意思近的字住得近；近不等於一樣，要檢查它找到什麼 | 作者筆記 |
