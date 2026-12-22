---
title: "概念卡：領域特定語言 DSL"
---
# 概念卡：領域特定語言 DSL

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | Fowler 與 Parsons《Domain-Specific Languages》2010 年出版；概念更早 | Fowler and Parsons, Domain-Specific Languages (book, 2010) https://www.martinfowler.com/books/dsl.html |
| 前身 | Bentley 1986 的「小語言」（little languages）思路；Unix 時代的專用小工具語言 | Bentley 1986, Little languages, CACM https://dl.acm.org/doi/10.1145/6424.315691 |
| 發明／定義者 | Martin Fowler 與 Rebecca Parsons 系統化整理；無單一發明者 | Fowler and Parsons, Domain-Specific Languages (book, 2010) https://www.martinfowler.com/books/dsl.html |
| 鼎盛時間 | 確切高峰不詳；Fowler 指出 DSL 在運算領域非常常見（如 CSS、正則表達式、SQL） | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| 功能 | 以表達力受限、專注單一領域的小語言，讓該領域的事寫得短而清楚 | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html；Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| 用途 | 針對特定一類問題，用貼近該問題的語言描述需求，再由解譯執行或產生程式碼 | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| 場景 | 正則表達式與 CSS 是常見的 DSL 例子；內部 DSL 是借宿主語言寫出、有特定語言手感的寫法（流暢介面），外部 DSL 則有自訂語法與專屬解析器 | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| 上限 | 表達力刻意受限：出了領域就解不了問題；每個 DSL 還要自備設計、維護與工具成本，使用者也要學新語言 | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| 下限 | 門檻視 DSL 而定：內部 DSL 只需會宿主語言；外部 DSL 要另學語法；正則與 CSS 日常常碰到 | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| 邊界 | 適用：問題領域界定清楚、專注單一類問題；不適用：要解領域以外的問題 | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| 優點 | 對應功能：短而清楚 | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| 缺點 | 對應上限：領域外寫不出、設計維護與工具成本要自備 | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| 下線 | 仍在用（2026）；尚無被取代跡象 | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| 待解問題 | DSL 太多時，彼此如何互通與演進？ | 作者筆記 |
| 下一演化／突破點 | 以自然語言或結構化文字作 DSL，由 AI 當解譯器 | 作者筆記 |
| 前備 | 文法與解析器（見[生成文法卡](/cards/card-tech-generative-grammar/)） | 作者筆記 |
| 完整內容 | FOS 公式寫法可視為一種給 AI 讀的規格 DSL | 作者筆記 |
