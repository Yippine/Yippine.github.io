---
title: "Concept card: Scheduling and heartbeat (when nobody is talking, the AI is woken by the shell's timer)"
---
# Concept card: Scheduling and heartbeat (when nobody is talking, the AI is woken by the shell's timer)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | January 2025: ChatGPT Tasks launched; then agent software such as OpenClaw also built heartbeats, letting chat AI speak first on schedule | OpenAI Help Center, Tasks in ChatGPT https://help.openai.com/en/articles/10291617-tasks-in-chatgpt; TechCrunch, 2025-01-14 https://techcrunch.com/2025/01/14/chatgpt-now-lets-you-schedule-reminders-and-recurring-tasks |
| Predecessor | Chatbots since ChatGPT in 2022: they answer only when the user sends a message and never speak first | OpenAI, Introducing ChatGPT (2022) https://openai.com/index/chatgpt/ |
| Inventor / definer | No single inventor; in January 2025 OpenAI launched ChatGPT Tasks, and agent software such as OpenClaw built heartbeats | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt; TechCrunch, 2025-01-14 https://techcrunch.com/2025/01/14/chatgpt-now-lets-you-schedule-reminders-and-recurring-tasks; OpenClaw docs https://github.com/openclaw/openclaw/blob/2806f2b8786b104bf96e2cf39309b140b219d591/docs/gateway/heartbeat.md |
| Peak | Rising (as of 2026): ChatGPT Tasks launched in January 2025, and heartbeat scheduling in agent software is still expanding (inference: not yet peaked) | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt; OpenClaw docs (pinned link above) |
| Function | The shell (ordinary software plus a timer) calls the model once when the time comes; the model looks at the to-do list and replies HEARTBEAT_OK if nothing needs doing | OpenClaw docs https://github.com/openclaw/openclaw/blob/db4d0b8e7519c17d9a82052242452c52b2d4d341/docs/gateway/heartbeat.md |
| Purpose | Lets chat AI act first on schedule when nobody is talking: solves "the model is passive and only waits to be asked" | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt |
| Scenario | An update arrives automatically at a fixed time every day (hypothetical); or it knocks every 30 minutes, replies HEARTBEAT_OK if nothing is up, and skips the beat entirely if the to-do file has only blank lines and headings | OpenAI Help Center (pinned link above); OpenClaw docs (pinned link above) |
| Retired | Still in use (2026): ChatGPT Tasks and agent heartbeats continue, with no sign of retirement so far (inference: the need for timed wake-ups is still there; only intervals and judgment methods are evolving) | OpenAI Help Center https://help.openai.com/en/articles/10291617-tasks-in-chatgpt |
| Upper limit | A timer can only wake it, it can't judge what matters; each wake-up is a fresh computation and it won't keep things on its mind | Anthropic Docs, Working with messages https://platform.claude.com/docs/en/build-with-claude/working-with-messages |
| Lower limit | Low barrier: ordinary software plus a timer can do it; but every beat is a computation that costs money, so the interval depends on the job | OpenClaw docs (pinned link above) |
| Boundary | Fits scheduled checks, reminders, summaries; work needing instant reaction or its own judgment of urgency can't rely on a timer alone | Author's notes |
| Strength | Low barrier and predictable behavior; an empty to-do list can skip a beat to save cost (points back to the lower limit) | OpenClaw docs (pinned link above) |
| Weakness | It can't judge; too dense burns money, too sparse reacts slowly (points back to the upper limit) | OpenClaw docs (pinned link above) |
| Open problem | When the alarm rings, who decides whether anything needs doing? | Author's notes |
| Next topic | What the AI knows on waking (memory); what else an agent needs to act (tools and a body) | Author's notes |
| Prerequisites | An AI model computes only when called | Author's notes |
| Full content | Speaking first is a schedule, not a feeling | Author's notes |
