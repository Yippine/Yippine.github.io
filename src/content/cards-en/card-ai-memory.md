---
title: "Concept card: AI memory (the context window and memory files)"
---
# Concept card: AI memory (the context window and memory files)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | From 2023 the "lost in the middle" phenomenon of long context was studied systematically; cross-conversation memory files then entered official docs (memory tool public beta 2025-09-29) | Liu et al. 2023 https://arxiv.org/abs/2307.03172; Anthropic Memory tool https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool; Anthropic 2025 https://claude.com/blog/context-management |
| Predecessor | Everything kept in the window: the longer, the less accurate (2023, Lost in the Middle) | Liu et al. 2023 https://arxiv.org/abs/2307.03172 |
| Inventor / definer | No single definer; Anthropic's docs call the context window the model's "working memory" and list cross-conversation memory files as a separate tool | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows; Anthropic Memory tool https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool |
| Function | Short term, the context window carries the current conversation; long term, important things are written to files and read back at the next start | Claude Code Docs, How Claude remembers your project https://code.claude.com/docs/en/memory |
| Upper limit | The window has a ceiling; when full, content is pushed out or compressed into summaries; even before it's full, recall degrades from context rot and being lost in the middle | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows; Liu et al. 2023 https://arxiv.org/abs/2307.03172 |
| Lower limit | Low barrier: open one memory file and read it at the start; everyone who uses AI long-term has met "a new chat forgot me" | Claude Code Docs https://code.claude.com/docs/en/memory |
| Boundary | The window is enough for short, one-off matters; preferences and facts that must carry across conversations are worth writing to a file; a file too long loads only its first part | Claude Code Docs https://code.claude.com/docs/en/memory |
| Strength | Matches the function and lower limit: it carries over to a new conversation at the cost of a few lines of text | Claude Code Docs https://code.claude.com/docs/en/memory |
| Weakness | Matches the upper limit: the longer the file, the more it resembles a full window; it needs regular tidying or the rot comes back | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Open problem | What should be stored? How to find the right note? What if a note is wrong? | Author's notes |
| Next topic | Choosing and retrieving memory: what to store, how to find it, how to correct it | Author's notes |
| Peak | Rising (as of 2026): on 2025-09-29 Anthropic released the memory tool in public beta (file-based, cross-conversation), and it then became common practice for long-running agents | Anthropic 2025 https://claude.com/blog/context-management |
| Purpose | Lets long-term AI users and agents avoid re-explaining the background every time and resume where they left off at the start of a new conversation | Claude Code Docs https://code.claude.com/docs/en/memory |
| Scenario | A new conversation reads the memory file first and knows your name and coffee preference; a coding agent reads its progress notes before each resumption | Claude Code Docs https://code.claude.com/docs/en/memory |
| Retired | Still in use (2026); sign of retirement: native long-term memory in models becomes common and users no longer maintain files by hand | Anthropic 2025 https://claude.com/blog/context-management |
| Prerequisites | Large language models (next-word prediction), the context window and tokens | Author's notes |
| Full content | The AI doesn't remember you; it rereads the notes you left every day; people are the same | Author's notes |
