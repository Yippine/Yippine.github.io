---
title: "概念卡：最小描述長度與 Kolmogorov 複雜度"
---
# 概念卡：最小描述長度與 Kolmogorov 複雜度

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | Kolmogorov 1965（Problems of Information Transmission）；Rissanen 1978（Automatica）；當時主流是機率資訊論 | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68；Rissanen 1978 https://doi.org/10.1016/0005-1098(78)90005-5 |
| 前身 | Shannon 資訊論的機率式資訊量；Kolmogorov 改以「最短程式長度」衡量單一物件 | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68 |
| 發明／定義者 | Andrey Kolmogorov（1965，演算法資訊量；Solomonoff 1960 與 Chaitin 1966–69 獨立提出類似概念）；Jorma Rissanen（1978，MDL 原則） | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68；Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity；Rissanen 1978 https://doi.org/10.1016/0005-1098(78)90005-5 |
| 鼎盛時間 | 1978 年提出後持續發展；Grünwald 與 Roos 2019 年的綜述涵蓋 2007 年以來的主要進展；確切高峰年份不詳 | Grunwald and Roos 2019, Minimum description length revisited https://arxiv.org/abs/1908.08484 |
| 功能 | 一份資料的複雜度＝能生成它的最短程式；MDL 以「模型長度加資料編碼長度」最小者為最佳模型 | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68；Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity；Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| 用途 | 在模型選擇時偏好較簡單的模型：多出來的複雜度必須換到足夠的壓縮才划算 | Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| 場景 | 比較多項式階數：每個階數各自編碼，選總描述長度最短者 | Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| 上限 | Kolmogorov 複雜度不可計算，只能近似；MDL 的結果依選定的描述語言與編碼方式而變，短序列尤其明顯 | Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity；Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| 下限 | 門檻高：需懂資訊論與編碼；但「規則越短越好」的直覺任何人都能體會，日常常以壓縮形式碰到 | 作者筆記 |
| 邊界 | 適用：資料有規律、需選模型時；不適用：要求精確最短程式（不可計算）或純隨機資料（推論） | Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity；Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| 優點 | 對應功能：把「學到規律」量化成壓縮 | Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| 缺點 | 對應上限：最短程式不可算，實務只能退而求其次 | Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity |
| 下線 | 2019 年仍有完整綜述；2026 年的使用現況與是否被取代不詳 | Grunwald and Roos 2019, Minimum description length revisited https://arxiv.org/abs/1908.08484 |
| 待解問題 | 如何近似「最短生成規則」並仍可由人與 AI 讀懂？ | 作者筆記 |
| 下一演化／突破點 | 實用的壓縮式表示（公式、語法、程式式規格）作為最短生成規則的近似 | 作者筆記 |
| 前備 | 機率與資訊論（Shannon） | Shannon 1948, A mathematical theory of communication, Bell System Technical Journal 27 https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication |
| 完整內容 | FOS 公式壓縮的理論對應：只留最小生成規則 | 作者筆記 |
