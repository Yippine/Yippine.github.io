---
title: "Concept card: Long conversations make AI dumber (the context window)"
---
# Concept card: Long conversations make AI dumber (the context window)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | 2020: GPT-3 about 2048 tokens; 2023-05: Claude 100K; today around 1 million tokens | Brown et al. 2020 https://arxiv.org/abs/2005.14165; Anthropic 2023 https://www.anthropic.com/news/100k-context-windows |
| Predecessor | The small-scratchpad era: windows were small (Claude once had 9K tokens), old content was pushed out when full, and vendors raced to enlarge the scratchpad | Anthropic 2023 https://www.anthropic.com/news/100k-context-windows; Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Inventor / definer | No single definer; in 2023 Liu et al. measured the middle being missed, and in 2025 Chroma measured that the longer the input, the less reliable | Liu et al. 2023 https://arxiv.org/abs/2307.03172; Chroma 2025 https://www.trychroma.com/research/context-rot |
| Function | The context is all the text a model can read at once; the longer the conversation, the fuller it gets | Claude Code Docs https://code.claude.com/docs/en/context-window |
| Upper limit | What it can't do above: however large the window, the middle is often still missed, and all 18 models degraded as input grew longer | Liu et al. 2023 https://arxiv.org/abs/2307.03172; Chroma 2025 https://www.trychroma.com/research/context-rot |
| Lower limit | Entry barrier: any multi-turn conversation runs into it, no setup needed; it happens often during long work | Claude Code Docs https://code.claude.com/docs/en/context-window |
| Boundary | Fits: short, focused tasks; doesn't fit: stuffing a whole long job into one window | Anthropic 2025, Effective context engineering for AI agents https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| Strength | Matches the function and lower limit: can read a lot of material at once with no extra setup | Claude Code Docs https://code.claude.com/docs/en/context-window |
| Weakness | Matches the upper limit: the longer, the less accurate, and every message has to carry all the old content and costs more tokens | Liu et al. 2023 https://arxiv.org/abs/2307.03172; Chroma 2025 https://www.trychroma.com/research/context-rot; Claude Code Docs https://code.claude.com/docs/en/context-window |
| Open problem | How to pick the right notes to bring back? How to organize memory and find the right one? | Author's notes |
| Next topic | Summarize and restart, compact early, move memory outside the window, helpers with clean windows | Claude Code Docs https://code.claude.com/docs/en/memory |
| Peak | Rising (as of 2026): 2025-08 Sonnet 4 first opened 1 million tokens; on 2026-03-13 Opus 4.6 and Sonnet 4.6 offered the 1 million token window in full at standard price, and windows keep growing | Anthropic 2025 https://claude.com/blog/1m-context; Anthropic 2026 https://claude.com/blog/1m-context-ga |
| Purpose | Lets users who need to process a whole document, codebase, or long conversation at once avoid slicing it and feeding it in batches | Anthropic 2026 https://claude.com/blog/1m-context-ga |
| Scenario | Throw a whole contract or a whole codebase at the AI and ask questions; after chatting with it all day, things from the beginning start being ignored | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Retired | Still in use (2026); sign of retirement: managing with compaction and memory files instead of simply enlarging the window | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Prerequisites | Large language models (only guessing the next word) | Author's notes |
| Full content | A longer conversation isn't the AI getting tired; the window is full and the middle is often missed | Author's notes |
