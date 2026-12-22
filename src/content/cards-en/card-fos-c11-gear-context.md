---
title: "Concept card: C11 Gear context"
image: /img/en/cards/card-fos-c11-gear-context-v.png
---
# Concept card: C11 Gear context

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | 2025-09: the formula rules were built as an MCP server (exact start date unknown; archived on 2025-09-22) | Author's FOS evolution log (2025-09); Author's own measurement (2026-12, figures in the series overview) |
| Predecessor | C10 Basic units and operators: the way of writing exists, but how to load it still had to be decided | Author's FOS evolution log (2025-09) |
| Inventor / definer | The author (Yippine) | Author's FOS evolution log (2025-09) |
| Peak | Before the 2025-09 archiving (how many days it lasted is unknown) | Author's FOS evolution log (2025-09) |
| Function | Split the rules into 8 contexts, with the four tools analyze / interpret / transform / validate each loading 4 to 5 of them | [Model Context Protocol](https://modelcontextprotocol.io/); Author's FOS evolution log (2025-09) |
| Purpose | Avoid context explosion; each tool loads only what it needs | Author's FOS evolution log (2025-09) |
| Scenario | The analyze tool loads only 1.1 + 2.1 + 2.2 + 3.1 to turn code into formulas | Author's FOS evolution log (2025-09) |
| Upper limit | In testing the combinations were still too long, and loading the full context directly worked better; once split, you can't see the whole picture | Author's FOS evolution log (2025-09) |
| Lower limit | You need to set up and maintain an MCP server, so the barrier is high | Author's own measurement (2026-12, figures in the series overview) |
| Boundary | Fits mutually independent data; does not fit rules that reference each other | Author's account |
| Strength | Saves context (points back to the function) | Author's FOS evolution log (2025-09) |
| Weakness | Breaks the coherence between rules (points back to the upper limit) | Author's FOS evolution log (2025-09) |
| Retired | Archived on 2025-09-22 and replaced by pure prompts: two Sub-Agents, AutoPlanning and AutoExecution | Author's FOS evolution log (2025-09); Author's own measurement (2026-12, figures in the series overview) |
| Open problem | Rules keep multiplying; how can this last to tens of thousands of Skills? | Author's account |
| Next evolution / breakthrough | C12 Formula is DNA: the Spec holds only the minimal generating rules | Author's notes (2026-04) |
| Prerequisites | C10: knowing the formula way of writing; MCP (Model Context Protocol) is a general protocol that lets an AI call external tools. | Other fields of this card; Author's FOS evolution log (2025-09); Author's own measurement (2026-12, figures in the series overview) |
| Full content | **Problem**: Once there are many formula rules, loading them all into the context explodes again. **What I tried**: Build an MCP server and split the rules into 8 contexts, with the four tools analyze / interpret / transform / validate each loading 4 to 5; for example, analyze loads only 1.1 + 2.1 + 2.2 + 3.1 to turn code into formulas. **Why it wasn't enough**: In testing the combinations were still too long, and loading the full context directly worked better; once split you can't see the whole picture, and you also have to run and maintain a server. It was archived on 2025-09-22 and replaced by two pure-prompt Sub-Agents, AutoPlanning and AutoExecution, establishing the rule "don't build what tools like Claude Code can already do". **Next step**: Rules keep multiplying; how can this last to tens of thousands of Skills? → C12 Formula is DNA. | Other fields of this card; Author's FOS evolution log (2025-09); Author's own measurement (2026-12, figures in the series overview) |
