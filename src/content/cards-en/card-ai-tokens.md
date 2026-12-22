---
title: "Concept card: token (the AI cuts text into numbered pieces)"
---
# Concept card: token (the AI cuts text into numbered pieces)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | 2015-08: Sennrich et al. proposed cutting rare words into subword pieces (BPE), when the mainstream in machine translation was whole-word dictionaries | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| Predecessor | Whole-word dictionaries: only common words were included, and rare words all became "unknown word", which the model couldn't read at all | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| Inventor / definer | Rico Sennrich, Barry Haddow, and Alexandra Birch applied BPE to neural machine translation; today each AI company trains its own tokenizer | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| Peak | Rising (as of 2026): Claude's context window, billing, and counting endpoint are all measured in tokens, and 1 million token windows are already a common spec of current models | Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Function | Cut text into pieces from a fixed list, replace each with a number; the AI reads numbers, predicts the next number, and turns it back into text | Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| Purpose | Lets a model handle any text with a limited list of pieces, and lets users estimate usage and cost and manage rate limits | Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| Scenario | Ask an AI how many r's are in "strawberry" and it gets it wrong because the letters are hidden inside pieces; the token count of the same text depends on the tokenizer and may differ between models (Claude's new tokenizer since Opus 4.7 counts about 30% more for the same input) | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry; Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| Upper limit | What it can't do above: the model can't see the letters inside a piece; token counts are only estimates and change for the same text with a different tokenizer (Claude's new tokenizer since Opus 4.7 gives about 30% more) | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry; Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| Lower limit | Entry barrier: call the counting endpoint for free and see your own token count without training; you meet it every time you use AI, and billing and limits are all counted in it | Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| Boundary | Fits: estimating cost, estimating whether it fits in the window, explaining why letter counting goes wrong; doesn't fit: using it as a word or letter count | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry; Anthropic Context windows https://platform.claude.com/docs/en/build-with-claude/context-windows |
| Strength | Matches the function and lower limit: rare words can be handled, and usage and cost have a common unit for estimates | Sennrich et al. 2015 https://arxiv.org/abs/1508.07909 |
| Weakness | Matches the upper limit: it can't see inside pieces, so counting letters and spelling go wrong easily; changing tokenizers changes counts and cost | TechCrunch 2024 https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry; Anthropic Token counting https://platform.claude.com/docs/en/build-with-claude/token-counting |
| Retired | Still in use (2026); sign of retirement: in 2024-12 Meta and others proposed the Byte Latent Transformer, which uses no fixed tokenization vocabulary and instead groups bytes dynamically into patches, claiming better scaling than token models at the same inference cost; still research, with no mainstream model seen switching | Pagnoni et al. 2024 https://arxiv.org/abs/2412.09871 |
| Open problem | How does a number get meaning? Why do different AIs cut differently? Why does a long conversation not fit? | Author's notes |
| Next evolution / breakthrough | Numbers become meaningful vector representations (see the [embedding card](/en/cards/card-ai-embedding/)), which the model can then compute on | Author's notes |
| Prerequisites | Large language models (only guessing the next word) | Author's notes |
| Full content | What the AI sees isn't words but numbered pieces; before blaming it, ask what it actually sees | Author's notes |
