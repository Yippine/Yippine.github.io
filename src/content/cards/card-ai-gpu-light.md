---
title: "概念卡：顯卡的紅綠燈（開工前看顯存剩多少，排隊放行）"
---
# 概念卡：顯卡的紅綠燈（開工前看顯存剩多少，排隊放行）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 概念源自 1960 年代的號誌（semaphore）；AI 時代的大工作共用一張顯卡後才變成日常問題 | Dijkstra, Cooperating sequential processes (EWD123) https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html；Wikipedia, Semaphore (programming) https://en.wikipedia.org/wiki/Semaphore_(programming) |
| 前身 | 多個程序搶同一份資源時沒人協調，就互相踩踏 | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html |
| 發明／定義者 | 號誌由 Dijkstra 描述（P／V 操作）；紅黃綠燈是作者自家排程器的設定，不是業界標準 | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html；作者筆記 |
| 鼎盛時間 | 號誌 1960 年代提出後長期是作業系統的基本工具；多個 AI 工作共用一張顯卡的排程需求上升中（推論：同機並行越來越常見，尚未見頂） | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html；Wikipedia, Semaphore (programming) https://en.wikipedia.org/wiki/Semaphore_(programming)；作者筆記 |
| 功能 | 開工前先看顯存剩多少：綠放行、黃新工作排隊、紅不開新的，避免兩個大工作同時開而爆掉 | 作者筆記；PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html |
| 用途 | 一台電腦同時開好幾個大 AI 工作的人：避免兩個工作同時開把顯存塞爆、整機當掉 | PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html；作者筆記 |
| 場景 | 生圖工具與轉字幕工具同時開：顯存 16 GB 放不下兩個大工作，燈號轉黃，第二個排隊等，不當機（情境假設） | 作者筆記 |
| 上限 | 顯存只有一份，電腦再強、兩個大工作的總和放不下就會失敗，排程也救不了單一工作自己就超過整張卡 | PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html |
| 下限 | 入門門檻：只要會看「還剩多少顯存」並設一條門檻；日常多開幾個 AI 工作的人幾乎都會碰到 | PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html；作者筆記 |
| 邊界 | 適用同一台機器共用一張卡；別的電腦、驅動、作業系統行為可能不同，門檻是本機設定值 | 作者筆記 |
| 優點 | 對應下限：規則簡單，比加買硬體便宜 | 作者筆記 |
| 缺點 | 對應上限：排隊會讓急的工作等；規則只管放行，不會讓單一工作變小 | 作者筆記 |
| 下線 | 號誌仍在用（2026）；目前未見取代者與退場訊號（推論，未查到取代者）；單一工作自己就超過整張卡時排程無用 | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html；PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html |
| 待解問題 | 誰決定誰先停？紅燈一直不滅怎麼辦？兩個工作能不能共用一張桌子？ | 作者筆記 |
| 下一知識點 | 優先順序、久紅的處置、共用顯存 | 作者筆記 |
| 前備 | 大模型為什麼吃顯存（見[量化卡](/cards/card-ai-quantization/)）、沒人說話時 AI 在做什麼 | 作者筆記 |
| 完整內容 | 一張桌子兩個廚師，總得有人說「等一下」 | 作者筆記 |
