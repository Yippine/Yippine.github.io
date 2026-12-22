---
title: "Concept card: C5 Contracts"
image: /img/en/cards/card-fos-c05-contracts-v.png
---
# Concept card: C5 Contracts

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | Industry convention (Design by Contract by Bertrand Meyer, 1986; Swagger, the predecessor of OpenAPI, 2011); the author tried it in early 2025 | [Wikipedia: Design by contract](https://en.wikipedia.org/wiki/Design_by_contract); [OpenAPI Specification](https://spec.openapis.org/oas/latest.html); Author's notes (2025-09) |
| Predecessor | C4 Diagrams: diagrams exploded too, so rewrite for machines | Author's notes (2025-09) |
| Inventor / definer | No single definer (engineering convention); the conclusions from trying it are the author's own | Author's account |
| Peak | The author's trial period, early 2025 to 2025-09 (exact dates unknown) | Author's account |
| Function | Humans don't read it, machines do; every function has a contract | Author's notes (2025-09) |
| Purpose | Let machines check precisely whether each piece of code meets the agreement | Author's FOS evolution log (2025-09) |
| Scenario | YAML contracts, OpenAPI parameter schemas | Author's notes (2025-09) |
| Upper limit | Contracts can be refined without end; tracking which code maps to which contract requires building a tracking system wired into CI/CD, which becomes an engineering explosion | Author's FOS evolution log (2025-09) |
| Lower limit | You need to understand schemas and CI/CD, so the barrier is high | Author's notes (2025-09) |
| Boundary | Fits API interfaces; does not fit the behavior rules of a whole system | Author's account |
| Strength | Precise and verifiable (points back to the function) | Author's account |
| Weakness | Tracking cost grows with the amount of code (points back to the upper limit) | Author's FOS evolution log (2025-09) |
| Retired | Before 2025-09 (exact date unknown), all four main paths were abandoned because contracts exploded; still used for API interfaces (2026) | Author's FOS evolution log (2025-09) |
| Open problem | All four main paths exploded; is there another direction? | Author's account |
| Next evolution / breakthrough | C6 Other attempts: gene pool, single minimal Spec, quantum leap | Author's FOS evolution log (2025-09) |
| Prerequisites | C4: knowing diagrams are for humans; the precondition and postcondition concepts of Design by Contract. At the time I called contracts "agreements". | Other fields of this card; Author's FOS evolution log (2025-09); series part 2: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) |
| Full content | **Problem**: The AI is the reader, and what it needs is not prettiness but precision. **What I tried**: Write contracts: what must hold before each piece of code runs and what must hold after, written in YAML so a machine can check them one by one; "within how many days" and "how much to refund" no longer need to be guessed. **Why it wasn't enough**: The explosion comes after writing: which contracts to recheck when code changes, which code breaks when a contract changes, whom to obey when two contracts conflict, and which contract version this code version satisfies all have to be tracked; so you need a tracking system wired into CI/CD, and the system that manages contracts must itself be built, tested, and updated, which turns into systems engineering. **Next step**: All four main paths exploded; is there another direction? → C6 Other attempts. | Other fields of this card; Author's FOS evolution log (2025-09); series part 2: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) |
