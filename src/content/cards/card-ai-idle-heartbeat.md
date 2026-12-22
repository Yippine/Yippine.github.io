---
title: "概念卡：排程與心跳（沒人講話時，AI 靠外殼的計時器被叫醒）"
---
# 概念卡：排程與心跳（沒人講話時，AI 靠外殼的計時器被叫醒）

## 卡片
| 欄 | 內容（一兩句） | 出處 |
|---|---|---|
| 時期 | 2025 年 1 月 ChatGPT 任務上線，之後 OpenClaw 等代理軟體也做出心跳，讓聊天 AI 能定時先開口 | OpenAI Help Center, Tasks in ChatGPT https://help.openai.com/en/articles/10291617-tasks-in-chatgpt；TechCrunch, 2025-01-14 https://techcrunch.com/2025/01/14/chatgpt-now-lets-you-schedule-reminders-and-recurring-tasks |
| 前身 | 2022 年 ChatGPT 起的聊天機器人：使用者送訊息才回答，不會先開口 | OpenAI, Introducing ChatGPT (2022) https://openai.com/index/chatgpt/ |
| 發明／定義者 | 無單一發明者；2025 年 1 月 OpenAI 推出 ChatGPT 任務，OpenClaw 等代理軟體做出心跳 | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt；TechCrunch, 2025-01-14 https://techcrunch.com/2025/01/14/chatgpt-now-lets-you-schedule-reminders-and-recurring-tasks；OpenClaw docs https://github.com/openclaw/openclaw/blob/2806f2b8786b104bf96e2cf39309b140b219d591/docs/gateway/heartbeat.md |
| 鼎盛時間 | 上升中（至 2026）：2025 年 1 月 ChatGPT 任務上線，代理軟體的心跳排程仍在擴張（推論：尚未見頂） | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt；OpenClaw docs (pinned link above) |
| 功能 | 外殼（普通軟體加計時器）到點呼叫模型跑一次；模型看待辦，沒事就回 HEARTBEAT_OK | OpenClaw docs https://github.com/openclaw/openclaw/blob/db4d0b8e7519c17d9a82052242452c52b2d4d341/docs/gateway/heartbeat.md |
| 用途 | 讓聊天 AI 在沒人開口時也能定時先動：解決「模型被動、只會等人問」的問題 | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt |
| 場景 | 每天固定時間自動送來一則更新（情境假設）；或每 30 分鐘敲一次門，沒事回 HEARTBEAT_OK，待辦檔只剩空行與標題就直接跳過這一拍 | OpenAI Help Center (pinned link above)；OpenClaw docs (pinned link above) |
| 下線 | 仍在用（2026）：ChatGPT 任務與代理心跳持續使用，目前未見退場訊號（推論：定時叫醒的需求仍在，只是間隔與判斷方式在演進） | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt |
| 上限 | 計時器只能叫醒，不會判斷什麼重要；每次醒來都是新的一次運算，不會自己惦記 | Anthropic Docs, Working with messages https://platform.claude.com/docs/en/build-with-claude/working-with-messages |
| 下限 | 門檻低：一個普通軟體加計時器就做得到；但每拍都是一次運算要花錢，間隔要看工作選 | OpenClaw docs (pinned link above) |
| 邊界 | 適合定時檢查、提醒、摘要；要即時反應、或要自己判斷輕重的工作，不能只靠計時器 | 作者筆記 |
| 優點 | 門檻低、行為可預期；待辦為空時可略過一拍省費用（回指下限） | OpenClaw docs (pinned link above) |
| 缺點 | 不會判斷；太密燒錢、太疏反應慢（回指上限） | OpenClaw docs (pinned link above) |
| 待解問題 | 鬧鐘響了以後，誰來判斷有沒有事？ | 作者筆記 |
| 下一知識點 | 醒來時 AI 知道什麼（記憶）；代理要動手還需要什麼（工具與身體） | 作者筆記 |
| 前備 | AI 模型被呼叫才運算 | 作者筆記 |
| 完整內容 | 先開口是一份排程，不是一種感覺 | 作者筆記 |
