---
title: "Concept card: Tool calls (how AI takes action)"
---
# Concept card: Tool calls (how AI takes action)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | 2022: ReAct proposed; 2023-06-13: OpenAI launched native function calling; 2024-11: the MCP open standard | Yao et al. 2022 https://arxiv.org/abs/2210.03629; OpenAI 2023 https://openai.com/index/function-calling-and-other-api-updates; Anthropic 2024 https://www.anthropic.com/news/model-context-protocol |
| Predecessor | Agreeing on an action format in the prompt and having a program fish it out of the answer and run it; nothing guaranteed the model would keep the format | Yao et al. 2022 https://arxiv.org/abs/2210.03629 |
| Inventor / definer | No single inventor; ReAct proposed the approach, OpenAI made it an API, and Anthropic pushed MCP in 2024 to unify connections | https://arxiv.org/abs/2210.03629; https://www.anthropic.com/news/model-context-protocol |
| Peak | Rising (as of 2026): on 2025-12-09 Anthropic donated MCP to a foundation under the Linux Foundation, and officially said ChatGPT, Gemini, Copilot, VS Code, and others already support it | Anthropic 2025-12-09 https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| Purpose | Lets a model that can only write look things up, calculate, edit files, and book tickets through outside programs, solving "the model itself can't touch the live world" | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Scenario | Ask "what's the weather in Taipei now": the model writes the order "weather. city: Taipei", a program looks it up, pastes back "22 degrees, light rain", and the model answers "remember an umbrella" | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Function | The model only writes a request in the required format; an outside program actually executes it and pastes the result back into the window, and one sentence can be split into several steps | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Upper limit | What it can't do above: tool results and instructions share one window, so the model can't tell which to trust, and prompt injection still has no cure | UK NCSC 2025 https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection |
| Lower limit | Entry barrier: developers declare tool names and parameters and write the execution code; common in everyday chat products | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Boundary | Fits: actions with a clear format such as lookups, calculation, and file edits; doesn't fit: irreversible actions without asking a person first | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| Strength | Matches the function and lower limit: one sentence becomes multi-step actions, with a standard way to connect | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Weakness | Matches the upper limit: each turn rereads the whole window, slow and costly; it may write a wrong order and the program runs it anyway | Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Retired | Still in use (2026); the 2022 style of "agree a format in the prompt and fish out text with code" has been replaced by native function calling since 2023, and mainstream APIs now all build in tool calls | OpenAI 2023 https://openai.com/index/function-calling-and-other-api-updates; Claude Docs, Tool use overview https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| Open problem | How to handle a window that keeps filling up? How to remember? Who guards dangerous actions? | Author's notes |
| Next topic | The window filling up (see the [long conversation card](/en/cards/card-ai-long-context/)), AI memory (see the [memory card](/en/cards/card-ai-memory/)), guarding actions | Author's notes |
| Prerequisites | Large language models (only guessing the next word) | Author's notes |
| Full content | The AI never touched the world itself; it only writes requests, and the ordinary program beside it does the work | Author's notes |
