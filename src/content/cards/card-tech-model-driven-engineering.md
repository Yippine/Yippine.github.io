---
title: "概念卡：模型驅動工程"
---
# 概念卡：模型驅動工程

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 2001：OMG 提出 Model Driven Architecture（MDA）；當時主流是 UML 與物件導向 | OMG, MDA specifications https://www.omg.org/mda/specs.htm |
| 前身 | UML 與 CASE 工具；MDA 要求模型經轉換產出程式，不只當草圖。UML 由 OMG 在 1997 年採納 | OMG, MDA executive overview https://www.omg.org/mda/executive_overview.htm；Wikipedia, Unified Modeling Language https://en.wikipedia.org/wiki/Unified_Modeling_Language |
| 發明／定義者 | Object Management Group（OMG）Architecture Board 的 MDA 起草小組 | OMG, MDA specifications https://www.omg.org/mda/specs.htm |
| 鼎盛時間 | 2000 年代 UML／MOF／CWM 規格並行期；確切高峰年份不詳 | OMG, MDA specifications https://www.omg.org/mda/specs.htm |
| 功能 | 以平台無關模型（PIM）為正本，經模型轉換產生平台專屬模型（PSM）與程式；MDA 以 UML、MOF、XMI、CWM 等標準為基礎 | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 用途 | 讓計算面的設計不綁特定技術：PIM 不依附任何平台，平台細節留給 PSM | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 場景 | 先建 PIM，再經模型轉換（OMG 的標準轉換語言是 QVT）加上平台細節，產出各平台的實作 | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 上限 | MDA 偏重由模型正向產生程式，實作端的修改難以回到模型；為此才有結合往返工程的「務實 MDA」 | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 下限 | 門檻高：要先懂 UML、MOF 與轉換工具鏈；日常一般開發少碰到 | 作者筆記 |
| 邊界 | 適用：領域固定、可大量轉換的系統；不適用：需求快速變動、程式細節主導行為的系統 | 作者筆記 |
| 優點 | 對應功能：模型不綁特定技術 | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 缺點 | 對應上限：實作端改了，模型不易跟著改，模型與程式容易分岔 | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 下線 | OMG 2014 年採納 MDA Guide 2.0；2026 年的使用現況與通用開發的取代者不詳 | OMG, MDA specifications https://www.omg.org/mda/specs.htm；Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| 待解問題 | 模型如何與程式碼自動保持一致？ | 作者筆記 |
| 下一演化／突破點 | 低程式碼／平台工具與文字化的規格；AI 時代改以結構化文字當正本 | 作者筆記 |
| 前備 | UML 與物件導向分析 | Wikipedia, Unified Modeling Language https://en.wikipedia.org/wiki/Unified_Modeling_Language |
| 完整內容 | FOS 作者 2025 年試過的第三條路（圖表當正本），系統變大時「爆炸」 | 作者筆記 |
