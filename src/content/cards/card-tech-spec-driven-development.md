---
title: "概念卡：規範驅動開發"
---
# 概念卡：規範驅動開發

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 誕生時間 | 無單一年份；AI 代理版在 2025 成形：Kiro 預覽 2025-07-14、GitHub Spec Kit 2025-09 發表 | Kiro, Introducing Kiro https://kiro.dev/blog/introducing-kiro/；GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ |
| 前身 | 先以提示詞即興產碼（vibe coding），模型的假設與需求沒有留下紀錄；規格驅動改由代理照規格產碼 | Kiro, Introducing Kiro https://kiro.dev/blog/introducing-kiro/；GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ |
| 發明／定義者 | 無單一定義者；GitHub（Spec Kit）與 AWS（Kiro）在 2025 年各自推出工具並採用此名 | GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/；SiliconANGLE, AWS launches Kiro general availability https://siliconangle.com/2025/11/17/aws-launches-kiro-general-availability-team-features-cli-support/ |
| 鼎盛時間 | 上升中（至 2026）：Kiro 於 2025-11-17 正式推出（GA），Spec Kit 官網列 14.7 萬以上 GitHub 星 | SiliconANGLE, AWS launches Kiro general availability https://siliconangle.com/2025/11/17/aws-launches-kiro-general-availability-team-features-cli-support/；GitHub, Spec Kit https://github.github.com/spec-kit/ |
| 功能 | 先產出需求、設計、任務三份 md 規格，再由代理逐項實作 | Kiro, Specs https://kiro.dev/docs/specs/ |
| 用途 | 讓開發者在 AI 寫碼前先把意圖寫清楚、可審核，取代即興對話 | Kiro, Introducing Kiro https://kiro.dev/blog/introducing-kiro/ |
| 場景 | 在 Kiro 建 feature spec（requirements／design／tasks）後交代理逐 task 執行 | Kiro, Specs https://kiro.dev/docs/specs/ |
| 上限 | 規格是自然語言文件，系統變大時文件本身也膨脹、難與程式同步 | 作者筆記 |
| 下限 | 門檻低到中：會寫需求文件即可，工具內建三階段流程；但每個功能都要先寫三份文件。Spec Kit 為開源，可接 GitHub Copilot、Claude Code、Gemini CLI 等多種代理 | Kiro, Specs https://kiro.dev/docs/specs/；GitHub, Spec Kit https://github.github.com/spec-kit/；GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ |
| 邊界 | 適用：目標明確、需審核的功能開發；不適用：快速試探、規格尚未成形的探索 | 作者筆記 |
| 優點 | 對應下限與功能：意圖先寫下、可審核、可重跑 | 作者筆記 |
| 缺點 | 對應上限：規格文件隨系統變大而爆炸、與程式脫節 | 作者筆記 |
| 下線 | 仍在用（2026）；尚未見退場訊號 | GitHub, Spec Kit https://github.github.com/spec-kit/ |
| 待解問題 | 規格要寫到多細才夠？規格與程式如何持續同步？ | 作者筆記 |
| 下一演化／突破點 | 把規格改寫成更短、可機器核對的形式（如公式、契約、結構化規格） | 作者筆記 |
| 前備 | 對話式開發（見[vibe coding 卡](/cards/card-tech-vibe-coding/)） | 作者筆記 |
| 完整內容 | FOS 作者 2025 年試過的第二條路（規範），系統變大時「爆炸」 | 作者筆記 |
