---
title: "Concept card: AI agent"
---
# Concept card: AI agent

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | 2024-12: Anthropic drew the "workflow vs. agent" distinction, which became a widely cited definition | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Predecessor | Fixed-step LLM workflows (single call, chain, router) | LangChain, What is an agent? https://www.langchain.com/blog/what-is-an-agent |
| Inventor / definer | No single definer; Anthropic: a model using tools in a loop based on environmental feedback; LangChain: a system where the model decides the application's control flow | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents; LangChain, What is an agent? https://www.langchain.com/blog/what-is-an-agent |
| Peak | Rising (as of 2026): on 2025-12-09 Anthropic donated MCP to the Agentic AI Foundation under the Linux Foundation, moving tool connections toward a neutral standard (inference: the agent ecosystem is still expanding and has not peaked) | Anthropic, Donating the Model Context Protocol (2025-12-09) https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| Function | Get a goal done: decide the next step, call tools, look at the results and adjust, decide when to stop | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Purpose | Lets a person hand over a goal instead of every step: solves "a chatbot only answers, and getting things done requires a human to direct each step" | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Scenario | The goal is "book a trip": check dates, then prices; if too expensive, go back and change the dates, until it's booked | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Upper limit | Errors accumulate and cost is high; the more open the task, the more guardrails and stopping conditions it needs, and even unlimited resources can't guarantee every step is right | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Lower limit | Low entry barrier: a model that can call tools plus a loop is enough to run; wide reach, a spectrum from single calls to full autonomy | LangChain, What is an agent? https://www.langchain.com/blog/what-is-an-agent |
| Boundary | For fixed steps with predictable answers, a workflow or single call is simpler and more reliable; agents are for tasks whose steps can't be fixed in advance | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Strength | Matches the function: it can finish the job without a human directing each step (low floor, start small) | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Weakness | Matches the upper limit: errors accumulate, spending is high, and someone needs to check the results | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Retired | Still in use (2026); agents have not replaced workflows, and fixed-step jobs still use workflows; no sign of retirement so far (inference: no replacement found) | Anthropic, Building effective agents (2024-12-19) https://www.anthropic.com/engineering/building-effective-agents |
| Open problem | How is it woken up? How does the loop stop? How does it plan? How to keep errors from piling up? With several agents, who is in charge of whom? | Author's notes |
| Next topic | How an AI is woken: a person sends a message, an event triggers it, a schedule triggers it | Author's notes |
| Prerequisites | Large language models (next-word prediction), tool calls, memory | Author's notes |
| Full content | I believe an agent needs at least four things: memory, tools, a plan, and a loop (combining various views; there may be more later) | Author's notes |
