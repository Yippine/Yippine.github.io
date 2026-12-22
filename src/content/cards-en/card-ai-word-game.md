---
title: "Concept card: The word-chain game of large language models (why AI seems to think)"
---
# Concept card: The word-chain game of large language models (why AI seems to think)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | 2003: neural language models; 2017-06: the Transformer; from 2022 conversational assistants spread | Bengio et al. 2003 https://www.jmlr.org/papers/v3/bengio03a.html; Vaswani et al. 2017 https://arxiv.org/abs/1706.03762 |
| Predecessor | Input-method-style small predictors that look only at the last few words and not the whole context | Bengio et al. 2003 https://www.jmlr.org/papers/v3/bengio03a.html |
| Inventor / definer | No single inventor; Bengio et al. proposed neural network language models, and Vaswani et al. proposed the Transformer | Vaswani et al. 2017 https://arxiv.org/abs/1706.03762 |
| Peak | Rising (as of 2026): after ChatGPT launched in 2022-11 conversational assistants spread fast, and vendors keep releasing bigger models that use tools better; no peak yet | OpenAI 2022 https://openai.com/index/chatgpt/ |
| Function | Read a whole passage at once, score every word, roll weighted dice to guess the next word, and string them into an answer | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| Purpose | Lets non-technical people ask a computer to write, edit, look up, and answer just by talking: solves "you need to program or give precise commands to use a computer" | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| Scenario | A phone keyboard suggesting "weather" after you type "today" is the same next-word guessing; ask AI to write a leave request and it produces the whole letter one word at a time | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| Upper limit | What it can't do above: it has only a window, no memory; "I don't know" is rarely a high-probability word, so it makes things up | Kalai et al. 2025 https://arxiv.org/abs/2509.04664 |
| Lower limit | Entry barrier: no technical knowledge needed, just chat; almost every everyday AI product runs on it | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| Boundary | Fits: writing, rewriting, Q&A; doesn't fit: needing certain facts with no material to check | Kalai et al. 2025 https://arxiv.org/abs/2509.04664 |
| Strength | Matches the function and lower limit: one mechanism covers many tasks such as writing, translation, and Q&A | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| Weakness | Matches the upper limit: no memory, a long window drops the beginning, and it invents things with a straight face | Kalai et al. 2025 https://arxiv.org/abs/2509.04664 |
| Retired | Still in use (2026): still the core mechanism of all mainstream AI assistants; sign of retirement: adding memory, tools, and checking steps to make up for its limits, rather than replacing next-word guessing | Claude Docs Glossary https://platform.claude.com/docs/en/about-claude/glossary |
| Open problem | Why does changing the manual change behavior? How to make it act? Why does it get dumber in long conversations? | Author's notes |
| Next topic | Prompts and Skills, tool calls, long conversations making it dumber (see the [prompts and Skills card](/en/cards/card-ai-prompts-skills/), [tool call card](/en/cards/card-ai-tool-calls/), and [long conversation card](/en/cards/card-ai-long-context/)) | Author's notes |
| Prerequisites | None (this is the entry point of the series) | Author's notes |
| Full content | The AI is just guessing the next word, and the window decides how it guesses | Author's notes |
