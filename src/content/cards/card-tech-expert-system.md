---
title: "概念卡：專家系統"
---
# 概念卡：專家系統

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 1965 年 DENDRAL 在 Stanford 啟動，MYCIN 為 1970 年代於 Stanford 發展的代表作；當時主流是符號 AI | IJCAI 1977 https://ijcai.org/proceedings/1977/231；Wikipedia, MYCIN https://en.wikipedia.org/wiki/Mycin |
| 前身 | 通用問題求解程式（強調通用推理）；專家系統改走「大量領域知識」路線 | IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| 發明／定義者 | Edward Feigenbaum 與 Joshua Lederberg（DENDRAL）；Feigenbaum 倡導知識工程 | IJCAI 1977 https://ijcai.org/proceedings/1977/231；Wikipedia, Dendral https://en.wikipedia.org/wiki/Dendral |
| 鼎盛時間 | 1980 年代；1987 年專用 Lisp 硬體市場崩潰 | Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system；Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter |
| 功能 | 把專家的知識寫成規則，由推論引擎依規則回答問題（如 MYCIN 選抗生素） | Wikipedia, MYCIN https://en.wikipedia.org/wiki/Mycin；IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| 用途 | 讓稀缺的領域專家知識可被複製、重複使用 | IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| 場景 | MYCIN 協助辨識造成嚴重感染（如菌血症、腦膜炎）的細菌，並建議抗生素療法 | Wikipedia, MYCIN https://en.wikipedia.org/wiki/Mycin |
| 上限 | 知識擷取瓶頸：從專家身上取得知識並寫成規則，是最常被提到的缺點；規則庫難更新，規則變多後複雜度上升 | Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| 下限 | 門檻高：領域專家稀缺、難以請益，規則庫的建立困難；今日多已併入一般規則引擎工具 | Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| 邊界 | 適用：範圍窄、輸入在設計預期內的領域；不適用：輸入超出設計範圍的情境（系統會犯離譜錯誤） | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter |
| 優點 | 對應功能：專家知識可複製 | IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| 缺點 | 對應上限：規則庫變大後複雜度與維護成本上升，且遇到設計外的輸入會犯離譜錯誤 | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter；Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| 下線 | 1990 年代起這個詞漸漸淡出；維護成本過高、1987 年專用 Lisp 硬體市場崩潰；其規則引擎成為一般工具 | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter；Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| 待解問題 | 無窮的真實變化如何不靠手寫規則處理？ | 作者筆記 |
| 下一演化／突破點 | 統計與機器學習（從資料學規則，不靠人工擷取）（推論） | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter |
| 前備 | 符號 AI 與知識表示 | 作者筆記 |
| 完整內容 | FOS 明確拒絕的方向：「有限規則無法取代無窮變化」 | 作者筆記 |
