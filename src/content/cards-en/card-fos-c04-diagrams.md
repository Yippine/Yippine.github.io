---
title: "Concept card: C4 Diagrams"
image: /img/en/cards/card-fos-c04-diagrams-v.png
---
# Concept card: C4 Diagrams

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | Industry convention (architecture diagrams, flowcharts; UML was adopted as a standard by the OMG in 1997); the author tried it in early 2025 | [OMG: UML](https://www.omg.org/spec/UML/); Author's notes (2025-09) |
| Predecessor | C3 Spec-driven development: the Spec text was too long, so switch to diagrams | Author's notes (2025-09) |
| Inventor / definer | No single definer (engineering convention); the conclusions from trying it are the author's own | Author's account |
| Peak | The author's trial period, early 2025 to 2025-09 (exact dates unknown) | Author's account |
| Function | Present architecture and flows as diagrams, which are easier to read than documents | Author's notes (2025-09) |
| Purpose | Let people and the AI grasp the whole system with fewer words | Author's FOS evolution log (2025-09) |
| Scenario | An architecture diagram of the whole project, and flowcharts of each feature | Author's notes (2025-09) |
| Upper limit | When every detailed feature needs its own diagram, the diagrams become a new complex system and fall into the management trap | Author's notes (2025-09); Author's FOS evolution log (2025-09) |
| Lower limit | You need to know a diagramming tool; the reading barrier is lower than for text | Author's account |
| Boundary | Fits the big picture; not suitable as the source of truth for each feature | Author's account |
| Strength | Easy to read (points back to the function) | Author's account |
| Weakness | With more detail, the same combinatorial explosion appears (points back to the upper limit) | Author's FOS evolution log (2025-09) |
| Retired | Before 2025-09 (exact date unknown), replaced by the contract attempt because the diagrams exploded; big-picture diagrams are still used (2026) | Author's FOS evolution log (2025-09) |
| Open problem | Keeping diagrams and code versions in sync still requires manual maintenance | Author's FOS evolution log (2025-09) |
| Next evolution / breakthrough | C5 Contracts: since the AI is the reader, rewrite it as a contract for machines | Author's notes (2025-09) |
| Prerequisites | C3: knowing that the Spec volume multiplies with the cases; being able to tell "global relationships" from "detailed rules". | Other fields of this card; Author's FOS evolution log (2025-09); series part 2: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) |
| Full content | **Problem**: The Spec has too many words; you have to read a whole page to piece together one relationship. **What I tried**: Switch to diagrams: flowcharts for order and branches, architecture diagrams for what connects to what, logic diagrams for conditions, Gantt charts for time dependencies; relationships are visible at a glance. **Why it wasn't enough**: Diagrams are useful because they omit detail, and the omitted detail is exactly what the AI needs to get things right; put it back and you need one diagram per feature, per branch, per exception, so the 200 cases just turn from a pile of words into a wall, and every diagram still has to match the code. **Next step**: Who are all these diagrams for? The one actually reading is the AI. → C5 Contracts. | Other fields of this card; Author's FOS evolution log (2025-09); series part 2: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) |
