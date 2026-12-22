---
title: "Concept card: Prompt caching (why the same manual is cheaper the second time)"
---
# Concept card: Prompt caching (why the same manual is cheaper the second time)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | Proposed in a 2023 paper; in 2024 Anthropic (August) and OpenAI (October) turned it into API features | Gim et al. 2023 https://arxiv.org/abs/2311.04934; Willison 2024 https://simonwillison.net/2024/Aug/14/prompt-caching-with-claude/ |
| Predecessor | The 2023 Prompt Cache paper: attention computations for repeated text can be precomputed and reused; before that, each turn resent the whole prompt and the model processed it from scratch | Gim et al. 2023 https://arxiv.org/abs/2311.04934 |
| Inventor / definer | No single inventor; in 2023 Gim et al. proposed Prompt Cache (reusing modular attention), and in 2024 Anthropic and OpenAI made it an API feature | Gim et al. 2023 https://arxiv.org/abs/2311.04934; OpenAI 2024 https://openai.com/index/api-prompt-caching |
| Peak | Rising (as of 2026): offered by the two main API vendors since 2024, with no sign of retirement so far (inference: usage is still expanding and has not peaked) | Willison 2024 https://simonwillison.net/2024/Aug/14/prompt-caching-with-claude/; OpenAI 2024 https://openai.com/index/api-prompt-caching |
| Function | The part at the start that matches the last call word for word reuses the computed result; on a hit the input price is about a tenth of normal for most models (lower for newer ones), and responses also start sooner | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| Purpose | Saves money and waiting when a long prompt is resent every turn: solves "the same manual is reread and repaid every turn" | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| Scenario | A customer service bot carries the same ten-page manual every turn: keep the manual fixed at the very front, hit the cache from the second turn, pay about a tenth, and the reply starts sooner | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| Upper limit | The paper: first-token latency up to 8 times faster on GPU and 60 times on CPU | Gim et al. 2023 https://arxiv.org/abs/2311.04934 |
| Lower limit | Entry barrier: the prompt must be long enough to be cached (Anthropic 512 to 4,096 tokens depending on the model, OpenAI 1,024 tokens) | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching; OpenAI Prompt caching https://developers.openai.com/api/docs/guides/prompt-caching |
| Boundary | The start must be exactly the same; change one character in the middle and everything after it is recomputed; default lifetime is in minutes; prices vary by vendor and model | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching; OpenAI Prompt caching https://developers.openai.com/api/docs/guides/prompt-caching |
| Strength | Matches the function: cheaper, and replies start sooner | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| Weakness | Matches the boundary: placement matters; content that changes put at the front means it never hits | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| Retired | Still in use (2026); no replacement or sign of retirement so far (inference: no replacement found); doesn't apply when the prompt is too short or the start changes every time | Anthropic Prompt caching https://platform.claude.com/docs/en/build-with-claude/prompt-caching; OpenAI Prompt caching https://developers.openai.com/api/docs/guides/prompt-caching |
| Open problem | How long can it be kept? What invalidates it? How much does it really save? | Author's notes |
| Next topic | How long it lasts, what invalidates it, how much it really saves | Author's notes |
| Prerequisites | Large language models (next-word prediction), tokens, resending the conversation every turn | Author's notes |
| Full content | The AI doesn't reread from scratch every time; the identical beginning is computed once and kept; people filling in forms don't relearn their own address either | Author's notes |
