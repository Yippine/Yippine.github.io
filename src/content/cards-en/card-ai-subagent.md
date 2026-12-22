---
title: "Concept card: Subagents (send a clone to look things up and bring back only the conclusion)"
---
# Concept card: Subagents (send a clone to look things up and bring back only the conclusion)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | In 2025 Anthropic's Claude Code made subagents a built-in feature (reports as of 2025-08 said it was officially available) | InfoQ 2025 https://www.infoq.com/news/2025/08/claude-code-subagents |
| Predecessor | Doing everything in one conversation: research results fill the context, and the longer it gets the less accurate the memory | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Inventor / definer | No single inventor; in 2025 Anthropic offered subagents in Claude Code | InfoQ 2025 https://www.infoq.com/news/2025/08/claude-code-subagents |
| Peak | Rising (as of 2026): since 2025 subagents have been a built-in Claude Code feature, with no sign of retirement so far (inference: usage is still expanding) | InfoQ 2025 https://www.infoq.com/news/2025/08/claude-code-subagents; Anthropic 2026 https://claude.com/blog/subagents-in-claude-code |
| Function | Each subagent works in its own context window and returns only a summary to the main conversation | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Purpose | Keeps the main conversation from filling with search results and logs from side tasks: solves "the longer the research, the less accurate the AI's memory" | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Scenario | To write a video script: don't write it in the main conversation; send a clone with a task sheet to write it and save it to a file, bringing back only a one-line conclusion and the report location | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents; Author's notes |
| Upper limit | Search results, logs, and files from side work stay with the subagent, and the main conversation stays clean | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Lower limit | Don't delegate very small tasks (a quick fix, a single question): the overhead of delegating outweighs the benefit | Anthropic, How and when to use subagents https://claude.com/blog/how-and-when-to-use-subagents-in-claude-code |
| Boundary | A subagent can't see the main conversation and gets only the task sheet; work needing repeated back-and-forth stays in the main conversation | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Strength | A clean main window, and details don't disturb thinking | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Weakness | The main conversation gets only the summary and the details stay with the subagent; returned results still take up main-conversation context, piling up with too many subagents or overly detailed reports | Anthropic Docs, Subagents https://code.claude.com/docs/en/sub-agents |
| Retired | Still in use (2026); no replacement or sign of retirement so far (inference: no replacement found); very small tasks still don't need it | Anthropic, How and when to use subagents https://claude.com/blog/how-and-when-to-use-subagents-in-claude-code |
| Open problem | How to write the task sheet? What should come back? How to check it? | Author's notes |
| Next topic | Task sheet design, the hand-back format, acceptance | Author's notes |
| Prerequisites | Why AI gets dumber the longer the conversation (see the [long conversation card](/en/cards/card-ai-long-context/)), the lead architecture (see the [multi-agent architecture card](/en/cards/card-ai-agent-architectures/)) | Author's notes |
| Full content | A good lead wants conclusions and doesn't read every letter; keep the window for thinking and send clones to dig | Author's notes |
