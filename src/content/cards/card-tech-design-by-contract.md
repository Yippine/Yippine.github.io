---
title: "概念卡：契約式設計與機器可讀規格"
---
# 概念卡：契約式設計與機器可讀規格

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 約 1986 起（Meyer 設計 Eiffel 時提出）；當時主流是物件導向興起。維基百科載 1986 年有技術報告 TR-EI-12/CO，原件未取得；可查的原典是 1992 年的文章 | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf；Wikipedia, Design by contract https://en.wikipedia.org/wiki/Design_by_contract |
| 前身 | Hoare 1969 的公理化方法（前置／後置條件）；Meyer 把它變成語言內建的契約 | Hoare 1969, An axiomatic basis for computer programming https://dl.acm.org/doi/10.1145/363235.363259；Wikipedia, Hoare logic https://en.wikipedia.org/wiki/Hoare_logic |
| 發明／定義者 | Bertrand Meyer，與 Eiffel 語言一同提出 | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| 鼎盛時間 | 1990 年代至今；機器可讀版以 2015 年 SmartBear 捐出 Swagger 規格、成立 OpenAPI Initiative 為轉折 | Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification |
| 功能 | 在程式中寫前置條件、後置條件與不變式，成為可執行的契約 | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| 用途 | 讓呼叫方與實作方明訂責任，錯誤在邊界就被抓到 | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| 場景 | Eiffel 例程宣告 require／ensure；今日 API 以 OpenAPI 或 JSON Schema 描述請求與回應 | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf；Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification；JSON Schema https://json-schema.org/specification-links |
| 上限 | 契約只能表達可檢查的條件；系統變大時契約數量爆炸、契約間互相矛盾也難自動察覺 | 作者筆記 |
| 下限 | 門檻中：要學會把行為寫成斷言，工具鏈需支援；API 層的 schema 則日常到處可見 | 作者筆記 |
| 邊界 | 適用：介面清楚、行為可條件化的模組與 API；不適用：意圖模糊、靠經驗判斷的規則 | 作者筆記 |
| 優點 | 對應功能：責任明訂、錯誤早抓 | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| 缺點 | 對應上限：契約數量隨系統膨脹，維護成本上升 | 作者筆記 |
| 下線 | 仍在用（2026）；Eiffel 語言本身小眾，但契約概念延續在 OpenAPI 與 JSON Schema | Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification；JSON Schema https://json-schema.org/specification-links |
| 待解問題 | 契約如何隨系統成長仍維持簡短？ | 作者筆記 |
| 下一演化／突破點 | 機器可讀規格：Swagger 規格 2015 年由 SmartBear 捐出、改由 OpenAPI Initiative 發展，JSON Schema 自 2009 年以 IETF 草案發展 | Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification；JSON Schema https://json-schema.org/specification-links |
| 前備 | Hoare 邏輯（前置／後置條件） | Hoare 1969, An axiomatic basis for computer programming https://dl.acm.org/doi/10.1145/363235.363259；Wikipedia, Hoare logic https://en.wikipedia.org/wiki/Hoare_logic |
| 完整內容 | FOS 作者 2025 年試過的第四條路（合約），系統變大時「爆炸」 | 作者筆記 |
