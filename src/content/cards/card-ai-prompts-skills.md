---
title: "概念卡：提示詞與技能（改說明書不改大腦）"
---
# 概念卡：提示詞與技能（改說明書不改大腦）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2020-05 GPT-3 以文字加範例換任務；2022-03 InstructGPT；2025-10-16 Agent Skills | Brown et al. 2020 https://arxiv.org/abs/2005.14165；Ouyang et al. 2022 https://arxiv.org/abs/2203.02155；Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| 前身 | 改大腦：每個任務收集數千筆範例、各自微調一個模型 | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| 發明／定義者 | 無單一發明者；GPT-3 論文示範文字指示加範例，InstructGPT 讓模型聽懂指示 | Ouyang et al. 2022 https://arxiv.org/abs/2203.02155 |
| 功能 | 不重新訓練，把任務與範例寫在文字裡就換任務；技能把說明書存檔、需要才讀 | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| 上限 | 往上做不到：只能叫出模型學過的本事；新本事得改大腦 | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| 下限 | 入門門檻：會寫文字就能上手，不需資料集與訓練；日常幾乎每次使用都碰到 | Ouyang et al. 2022 https://arxiv.org/abs/2203.02155 |
| 邊界 | 適用：換語氣、格式、角色與步驟；不適用：新事實要給資料、新本事要改大腦、標籤含糊抽不出來 | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| 優點 | 對應功能與下限：換任務便宜快速、人人可用 | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| 缺點 | 對應上限：能力天花板在模型本身，說明書寫再好也補不了 | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| 待解問題 | 說明書怎麼讓 AI 真的動手？ | 作者筆記 |
| 下一知識點 | 工具呼叫（見[工具呼叫卡](/cards/card-ai-tool-calls/)） | 作者筆記 |
| 鼎盛時間 | 上升中（至 2026）：2025-10-16 Agent Skills 發表，2025-12-18 再公開為跨平台開放標準，技能成為常見的說明書格式 | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| 用途 | 讓不會訓練模型的一般使用者與開發者，用文字就把通用 AI 調成自己的任務專家 | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| 場景 | 對 AI 寫一份角色加格式的指示稿；或把固定流程存成技能檔，需要時才讓 AI 讀進來 | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| 下線 | 仍在用（2026）；退場訊號：模型自己學會不用說明就懂意圖，或改成直接微調 | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| 前備 | 大型語言模型（只會猜下一個字） | 作者筆記 |
| 完整內容 | 同一個 AI，空白視窗只得平均答案，好的視窗得專屬答案 | 作者筆記 |
