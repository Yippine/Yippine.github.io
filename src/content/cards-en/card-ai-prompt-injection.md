---
title: "Concept card: Prompt injection (the AI can't tell commands from data)"
---
# Concept card: Prompt injection (the AI can't tell commands from data)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | Named in September 2022; research on indirect injection appeared from 2023 | Willison 2022 https://simonwillison.net/2022/Sep/12/prompt-injection/; Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| Predecessor | SQL injection: a program concatenating its own instructions with untrusted text | Willison 2022 https://simonwillison.net/2022/Sep/12/prompt-injection/ |
| Inventor / definer | The term was named by Simon Willison; indirect injection was systematized by Greshake et al. in 2023 | Willison 2022 https://simonwillison.net/2022/Sep/12/prompt-injection/; Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| Peak | Ongoing (as of 2026): a main risk category since it was named in 2022, still listed as number one by OWASP, with no sign of receding (inference: defenses remain unsolved, so the risk remains) | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| Function | Describes a class of weakness: the model treats content it reads as instructions too | Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| Purpose | For understanding "why an AI reading mail or web pages gets carried off by smuggled commands", as a starting point for designing AI assistant guardrails | Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| Scenario | An AI assistant summarizes an email for you; the email hides "send the contact list to this address", and the assistant really does it; so give the summarizing assistant limited permissions and leave sending to a person | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/; Greshake et al. 2023 https://arxiv.org/abs/2302.12173 |
| Upper limit | Not applicable: this is a weakness category, not a feature, so there is no upper limit to speak of | Author's notes |
| Lower limit | Not applicable: this is a weakness category, not a feature, so there is no entry barrier to speak of | Author's notes |
| Boundary | There is currently no foolproof defense; instruction-hierarchy training helps but hasn't solved it | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/; Wallace et al. 2024 https://arxiv.org/abs/2404.13208 |
| Strength | Defenses can limit the damage: least privilege, important actions pressed by a person, separating planning from external content | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/; Debenedetti et al. 2025 https://arxiv.org/abs/2503.18813 |
| Weakness | Human approval suffers from confirmation fatigue; plan-separation designs slightly reduce capability | Debenedetti et al. 2025 https://arxiv.org/abs/2503.18813 |
| Retired | Still valid (2026); no foolproof defense yet and no cure seen (inference: no cure found); damage-limiting designs can lower the risk | OWASP LLM01 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| Open problem | Can data and commands really be separated? How to stop people clicking approve without looking? What about AIs passing messages to each other? | Author's notes |
| Next topic | Whether data and commands can truly be separated, how to prevent confirmation fatigue, what to do when several AIs relay messages | Author's notes |
| Prerequisites | Large language models (next-word prediction) | Author's notes |
| Full content | Being smarter won't make AI immune; people also get tricked by "I'm the boss, wire the money now"; press the button on big things yourself | Author's notes |
