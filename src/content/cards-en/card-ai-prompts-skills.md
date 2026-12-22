---
title: "Concept card: Prompts and Skills (change the manual, not the brain)"
---
# Concept card: Prompts and Skills (change the manual, not the brain)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | 2020-05: GPT-3 switched tasks with text plus examples; 2022-03: InstructGPT; 2025-10-16: Agent Skills | Brown et al. 2020 https://arxiv.org/abs/2005.14165; Ouyang et al. 2022 https://arxiv.org/abs/2203.02155; Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| Predecessor | Changing the brain: collect thousands of examples for each task and fine-tune a separate model | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| Inventor / definer | No single inventor; the GPT-3 paper demonstrated text instructions plus examples, and InstructGPT made models understand instructions | Ouyang et al. 2022 https://arxiv.org/abs/2203.02155 |
| Function | Without retraining, writing the task and examples in text switches tasks; Skills store the manual and read it only when needed | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| Upper limit | What it can't do above: it can only call out abilities the model has learned; new abilities require changing the brain | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| Lower limit | Entry barrier: anyone who can write can start, with no dataset or training needed; almost every everyday use involves it | Ouyang et al. 2022 https://arxiv.org/abs/2203.02155 |
| Boundary | Fits: changing tone, format, role, and steps; doesn't fit: new facts need data supplied, new abilities need a changed brain, and vague labels can't be extracted | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| Strength | Matches the function and lower limit: switching tasks is cheap, fast, and open to everyone | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| Weakness | Matches the upper limit: the ceiling is in the model itself, and a manual however well written can't fill it | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| Open problem | How does a manual make the AI actually act? | Author's notes |
| Next topic | Tool calls (see the [tool call card](/en/cards/card-ai-tool-calls/)) | Author's notes |
| Peak | Rising (as of 2026): Agent Skills was released on 2025-10-16 and opened as a cross-platform standard on 2025-12-18, and Skills became a common manual format | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| Purpose | Lets ordinary users and developers who can't train models turn a general AI into an expert at their own task with text | Brown et al. 2020 https://arxiv.org/abs/2005.14165 |
| Scenario | Write the AI an instruction sheet with a role plus a format; or save a fixed process as a Skill file that the AI reads only when needed | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| Retired | Still in use (2026); sign of retirement: models learn to understand intent without explanation, or people switch to direct fine-tuning | Anthropic 2025, Equipping agents with Agent Skills https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills |
| Prerequisites | Large language models (only guessing the next word) | Author's notes |
| Full content | Same AI: a blank window gets only the average answer, a good window gets a tailored one | Author's notes |
