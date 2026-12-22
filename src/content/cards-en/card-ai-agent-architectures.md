---
title: "Concept card: Three multi-agent architectures (lead orchestration, agents messaging each other, hard-coded flow)"
---
# Concept card: Three multi-agent architectures (lead orchestration, agents messaging each other, hard-coded flow)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | In December 2024 Anthropic distinguished "workflows" from "agents"; in June 2025 it published how its multi-agent research system works | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents; Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Predecessor | A single agent looping with tools; and prompt chaining, where the steps are hard-coded in advance | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Inventor / definer | No single definer; Anthropic's split is "workflows with predefined code paths" versus "agents that direct their own process" | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Peak | Rising (as of 2026): on 2025-12-09 Anthropic donated MCP to the Agentic AI Foundation under the Linux Foundation, moving the agent ecosystem toward a neutral standard (inference: multi-agent practice is still expanding and has not peaked) | Anthropic, Donating the Model Context Protocol (2025-12-09) https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| Function | Split one big task among several agents, each with a clean context, each handing back a condensed result | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Purpose | Lets a big task avoid being done by one AI from start to finish: solves "a single agent's context fills up and one worker can't keep up" | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Scenario | Ask the AI to plan a trip: a lead assigns flights, hotels, and budget to three workers, each reports its conclusion, and the lead checks and merges them (hypothetical) | Author's notes |
| Upper limit | The more freedom, the less stable (every decision can be wrong and errors accumulate); the lead's context fills up; token use is about 15 times that of ordinary chat | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Lower limit | The simplest approach is to hard-code the flow; most fixed-step tasks can be done without multiple agents | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Boundary | Use a lead only when the steps can't be known in advance; tasks sharing one context with dense dependencies don't suit multiple agents | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Strength | Matches the function: division of labor, parallelism, a clean context each; on research tasks it beat a single agent (the article's own tests) | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Weakness | Matches the upper limit: high cost, complex coordination, hard-to-trace errors | Anthropic, How we built our multi-agent research system https://www.anthropic.com/engineering/multi-agent-research-system |
| Retired | Still in use (2026); multiple agents have not replaced hard-coded flows, and simple tasks still use workflows; no sign of retirement so far (inference: no replacement found) | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Open problem | How to split big tasks? When should agents message each other? Where are the limits of loops and dynamic flows? | Author's notes |
| Next topic | The lead decides less and focuses on assigning and checking; agent teams and dynamic workflows | Author's notes |
| Prerequisites | The agent loop, error accumulation (multiplication), the context window | Author's notes |
| Full content | Where the decision power sits decides how stable it is; teams are the same | Author's notes |
