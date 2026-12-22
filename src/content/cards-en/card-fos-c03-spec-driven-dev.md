---
title: "Concept card: C3 Spec-driven development"
image: /img/en/cards/card-fos-c03-spec-driven-dev-v.png
---
# Concept card: C3 Spec-driven development

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | A long-standing software engineering practice (PRDs, requirements specifications; the IEEE 830 standard first appeared in 1984); the author adopted it for AI development in early 2025 | [Wikipedia: Software requirements specification](https://en.wikipedia.org/wiki/Software_requirements_specification); Author's notes (2025-09) |
| Predecessor | C2 Conversational development: it lacked a complete definition, so the author switched to writing a Spec first | Author's notes (2025-09) |
| Inventor / definer | No single definer (engineering convention); the conclusions from trying it are the author's own | Author's account |
| Peak | The author's trial period, early 2025 to 2025-09 (exact dates unknown) | Author's account |
| Function | A human reviews the Spec to confirm it matches what they imagined, then asks the AI to develop according to the Spec | Author's notes (2025-09) |
| Purpose | Make requirements reviewable and cumulative, and reduce AI drift | Author's account |
| Scenario | Write the description, Spec, definitions, and constraint documents first, then ask the AI to implement | Author's notes (2025-09) |
| Upper limit | A sparse Spec is still unstable; a detailed one eats all your energy to maintain, and the Spec and the code never match (10 features = 10,000 pages) | Author's FOS evolution log (2025-09); Author's notes (2025-09) |
| Lower limit | You need to be able to write a Spec (a specification document), which most engineers have run into; wide reach | Author's account |
| Boundary | Fits projects with stable requirements; does not fit systems that change every day | Author's account |
| Strength | Reviewable and cumulative (points back to the function) | Author's account |
| Weakness | The volume multiplies with the requirements (points back to the upper limit) | Author's account |
| Retired | Before 2025-09 (exact date unknown), replaced by the diagram attempt because the Spec exploded; still used in general engineering (2026) | Author's FOS evolution log (2025-09) |
| Open problem | How to keep the Spec volume from multiplying with the number of features | Author's account |
| Next evolution / breakthrough | C4 Diagrams: the text is too long, so replace text with diagrams | Author's notes (2025-09) |
| Prerequisites | C2: knowing that the gap in conversational development is that definitions don't persist; and knowing that a Spec is a Specification document. | Other fields of this card; Author's FOS evolution log (2025-09); series part 2: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) |
| Full content | **Problem**: The definition lives only in the conversation; once it is closed the definition is gone, and the AI has nothing to follow. **What I tried**: Write the definition as a Spec, review it first, then ask the AI to develop; it persists, and before a single line of code is written you can see whether the AI's idea matches mine. **Why it wasn't enough**: One rule splits apart: 10 features x 4 roles x 5 states = 200 cases, and splitting by mobile and desktop makes 400, so the Spec has to multiply along with them; the Spec and the code also become two systems to maintain, and I estimated that 10 features would need tens of thousands of pages (an estimate, not a page-by-page count). **Next step**: There are too many words; can we stop using words? → C4 Diagrams. | Other fields of this card; Author's FOS evolution log (2025-09); series part 2: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) |
