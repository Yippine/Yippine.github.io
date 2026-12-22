---
title: "概念卡：量化（大模型怎麼塞進一般電腦）"
---
# 概念卡：量化（大模型怎麼塞進一般電腦）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2015 起神經網路壓縮；2022–2023 大型語言模型的 8 位元與 4 位元量化成熟 | Han et al. 2015 https://arxiv.org/abs/1510.00149；Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| 前身 | 以 32 位元浮點數存每個參數的標準做法；2015 Deep Compression 把剪枝、訓練式量化、霍夫曼編碼串成三招 | Han et al. 2015 https://arxiv.org/abs/1510.00149 |
| 發明／定義者 | 無單一發明者；2017 年 Jacob 等人提出只用整數運算的推論流程（CVPR 2018 發表），2022、2023 年 Dettmers 等人把它帶進大型語言模型 | Jacob et al. 2017 https://arxiv.org/abs/1712.05877；CVPR 2018 https://openaccess.thecvf.com/content_cvpr_2018/html/Jacob_Quantization_and_Training_CVPR_2018_paper.html；Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| 鼎盛時間 | 上升中（至 2026）：2023 年 4 位元量化讓 650 億參數模型能在單張 48 GB 顯卡微調，其後 llama.cpp 等本機推論工具提供多種 4 位元格式（推論：4 位元已是本機執行模型的常見做法） | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314；llama.cpp quantize https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md |
| 功能 | 把每個參數用更少位元存，記憶體約隨位元數等比下降（32 位元到 4 位元約小八倍） | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| 用途 | 想在筆電、手機、單張顯卡上跑大模型的人：模型太大裝不進記憶體的問題 | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| 場景 | 一台 16 GB 記憶體的筆電想跑 70 億參數模型：以 32 位元存要約 28 GB 放不下，壓成 4 位元約 3.5 GB 就裝得進（還要留運作空間） | Arithmetic from the parameter count and bit width; see Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| 上限 | 4 位元量化可讓 650 億參數模型在單張 48 GB 顯卡微調，品質持平 16 位元 | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| 下限 | 入門門檻低：把已訓練好的模型轉成 8 位元就能約減半記憶體且準確度不掉 | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| 邊界 | 格子太少會損失細節；少數特大離群值需保留高精度；權重之外還需運作空間；跨模型統一下限不詳 | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| 優點 | 對應功能：同一台電腦裝得下更大的模型 | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| 缺點 | 對應邊界：壓太低品質下滑，需要判斷哪些參數留精細 | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| 下線 | 仍在用（2026）；目前未見取代者與退場訊號（推論，未查到取代者）；壓得太低、品質不可接受的場合不適用 | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| 待解問題 | 能壓多低？哪些參數留精細？品質代價多少？ | 作者筆記 |
| 下一知識點 | 量化的下限與品質代價 | 作者筆記 |
| 前備 | 大型語言模型（文字接龍）、模型參數 | 作者筆記 |
| 完整內容 | 變小不一定變笨，只是每個參數少記幾位小數；人也只記大概三點一 | 作者筆記 |
