---
title: "Concept card: Spec-driven development"
---
# Concept card: Spec-driven development

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | No single year; the AI-agent version took shape in 2025: Kiro preview 2025-07-14, GitHub Spec Kit released 2025-09 | Kiro, Introducing Kiro https://kiro.dev/blog/introducing-kiro/; GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ |
| Predecessor | First generating code by improvising with prompts (vibe coding), leaving no record of the model's assumptions or the requirements; spec-driven development has agents generate code from specs instead | Kiro, Introducing Kiro https://kiro.dev/blog/introducing-kiro/; GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ |
| Inventor / definer | No single definer; GitHub (Spec Kit) and AWS (Kiro) each released tools in 2025 and adopted the name | GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/; SiliconANGLE, AWS launches Kiro general availability https://siliconangle.com/2025/11/17/aws-launches-kiro-general-availability-team-features-cli-support/ |
| Peak | Rising (as of 2026): Kiro reached general availability (GA) on 2025-11-17, and the Spec Kit site lists over 147,000 GitHub stars | SiliconANGLE, AWS launches Kiro general availability https://siliconangle.com/2025/11/17/aws-launches-kiro-general-availability-team-features-cli-support/; GitHub, Spec Kit https://github.github.com/spec-kit/ |
| Function | First produce three md specs for requirements, design, and tasks, then have the agent implement them one by one | Kiro, Specs https://kiro.dev/docs/specs/ |
| Purpose | Lets developers write intent down clearly and reviewably before the AI writes code, replacing improvised conversation | Kiro, Introducing Kiro https://kiro.dev/blog/introducing-kiro/ |
| Scenario | Build a feature spec (requirements / design / tasks) in Kiro, then hand it to the agent to execute task by task | Kiro, Specs https://kiro.dev/docs/specs/ |
| Upper limit | Specs are natural-language documents; as systems grow the documents swell too and are hard to keep in sync with the code | Author's notes |
| Lower limit | Low to medium barrier: being able to write requirement documents is enough, with a built-in three-stage flow; but every feature needs three documents first. Spec Kit is open source and works with GitHub Copilot, Claude Code, Gemini CLI, and other agents | Kiro, Specs https://kiro.dev/docs/specs/; GitHub, Spec Kit https://github.github.com/spec-kit/; GitHub Blog, Spec-driven development with AI https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ |
| Boundary | Fits: feature development with clear goals needing review; doesn't fit: quick probing and exploration where the spec hasn't formed yet | Author's notes |
| Strength | Matches the lower limit and function: intent written first, reviewable, and rerunnable | Author's notes |
| Weakness | Matches the upper limit: spec documents explode as the system grows and drift from the code | Author's notes |
| Retired | Still in use (2026); no sign of retirement yet | GitHub, Spec Kit https://github.github.com/spec-kit/ |
| Open problem | How detailed must a spec be? How to keep spec and code continuously in sync? | Author's notes |
| Next evolution / breakthrough | Rewrite specs into shorter, machine-checkable forms (such as formulas, contracts, structured specs) | Author's notes |
| Prerequisites | Conversational development (see the [vibe coding card](/en/cards/card-tech-vibe-coding/)) | Author's notes |
| Full content | The second road the FOS author tried in 2025 (specifications), which "exploded" as the system grew | Author's notes |
