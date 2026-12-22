---
title: "Concept card index: how each approach was born, where its limits are, and why the next one replaced it"
---
# Concept card index

This is the site-wide concept card library: each time I write an article, the concept cards it uses are merged in, so the collection keeps growing.

The main articles tell the story, and the cards hold the details: each card records how one approach was born, what it was for, its upper and lower limits, its boundary, and why the next card replaced it.

The Source column lists only public sources that readers can look up; "Author's account / Author's notes / Author's own measurement" are the author's own records, which have no public version for now, and the figures can be checked against the [series overview](/en/fos/00-overview/).

## FOS evolution: from one-sentence delivery to formulas (13 cards)

Read in order, these cards trace the route FOS took from "one-sentence delivery" to "formula is DNA".

The full story of this route is told in [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/).

The step from classification to math (C9, C10) is told in [From Classification to Math: Formulas as the Ultimate Bridge Between Humans and AI](/en/fos/03-e2-units-and-operators/).

| Order | Concept card | In one sentence | Why it led to the next card |
|---|---|---|---|
| 1 | [C1 One-sentence delivery](/en/cards/card-fos-c01-one-sentence-delivery/) | Goal: state a requirement and the AI delivers it completely | The AI doesn't know what you didn't say |
| 2 | [C2 Conversational development](/en/cards/card-fos-c02-conversational-dev/) | Just talk to it directly | No definition accumulates |
| 3 | [C3 Spec-driven development](/en/cards/card-fos-c03-spec-driven-dev/) | Write a Spec first | The volume multiplies with the requirements, and people can't keep up with maintaining it |
| 4 | [C4 Diagrams](/en/cards/card-fos-c04-diagrams/) | Replace text with diagrams | With more detail, the diagrams become a system of their own |
| 5 | [C5 Contracts](/en/cards/card-fos-c05-contracts/) | Write contracts for machines to read | Tracking cost grows with the amount of code |
| 6 | [C6 Other attempts](/en/cards/card-fos-c06-other-attempts/) | Gene pool, single minimal Spec, quantum leap | Each brings a new explosion |
| 7 | [C7 Dilemma](/en/cards/card-fos-c07-dilemma/) | Understand everything and it explodes; understand half and it breaks | Not a solution, only the shape of the problem |
| 8 | [C8 Diagnosis](/en/cards/card-fos-c08-diagnosis/) | Describe a system rather than generate one | It names only the cause |
| 9 | [C9 Five classification labels](/en/cards/card-fos-c09-five-labels/) | Who / what / to what / how / when | A classification table still lists cases |
| 10 | [C10 Basic units and operators](/en/cards/card-fos-c10-units-and-operators/) | Construct like mathematics | Still relies on the AI's understanding, which can misread |
| 11 | [C11 Gear context](/en/cards/card-fos-c11-gear-context/) | Split the rules into eight pieces and load them in stages | Once split you can't see the whole picture, and testing showed it was worse |
| 12 | [C12 Formula is DNA](/en/cards/card-fos-c12-formula-is-dna/) | Keep only the minimal generating rules | When it drifts, another line of defense is needed |
| 13 | [C13 Model-neutral compression interface](/en/cards/card-fos-c13-model-neutral-interface/) | As models get stronger, formulas solve for scale and reviewability | Missing a plain-language vs. formula comparison experiment |

## AI basics (16 cards)

How AI works, acts, remembers, and gets woken: each card records one concept's origin, upper and lower limits, and boundary.

| Order | Concept card | In one sentence |
|---|---|---|
| 1 | [Three multi-agent architectures](/en/cards/card-ai-agent-architectures/) | Where the decision power sits (a human-written flow, a lead AI, or each agent) decides how stable it is |
| 2 | [AI agent](/en/cards/card-ai-agent/) | Decides the next step, calls tools, looks at results and adjusts, until the goal is done |
| 3 | [embedding](/en/cards/card-ai-embedding/) | Turns text into numbers; texts with close meaning get close numbers |
| 4 | [Traffic lights for the GPU](/en/cards/card-ai-gpu-light/) | When sharing one GPU, check the free video memory before starting, then let through or queue |
| 5 | [Heartbeat and dreaming](/en/cards/card-ai-heartbeat-dreaming/) | A timer wakes the AI on schedule, and it tidies memory while idle |
| 6 | [Scheduling and heartbeat](/en/cards/card-ai-idle-heartbeat/) | A shell plus a timer calls the model when due, so the AI can act first when nobody speaks |
| 7 | [Long conversations make AI dumber](/en/cards/card-ai-long-context/) | The context window is all the text an AI can read at once; the longer the chat, the fuller and less accurate |
| 8 | [AI memory](/en/cards/card-ai-memory/) | Short term relies on the context window; long term is written to files and read back next time |
| 9 | [Prompt caching](/en/cards/card-ai-prompt-cache/) | The identical start of a prompt is computed once and kept, so it isn't recomputed next time |
| 10 | [Prompt injection](/en/cards/card-ai-prompt-injection/) | The AI treats what it reads as instructions too, so one sentence hidden in an email can command it |
| 11 | [Prompts and Skills](/en/cards/card-ai-prompts-skills/) | Without retraining, text instructions, examples, and Skill files change the AI's task |
| 12 | [Quantization](/en/cards/card-ai-quantization/) | Keep fewer digits per parameter and the model shrinks enough to fit an ordinary computer |
| 13 | [Subagents](/en/cards/card-ai-subagent/) | A clone that works in its own clean context and hands back only a summary |
| 14 | [token](/en/cards/card-ai-tokens/) | The AI sees not words but numbered pieces |
| 15 | [Tool calls](/en/cards/card-ai-tool-calls/) | The model only writes requests; an ordinary program beside it does the work |
| 16 | [The word-chain game of large language models](/en/cards/card-ai-word-game/) | The AI is just guessing the next word, stringing words one by one into a whole answer |

## Technical concepts (11 cards)

Engineering and language concepts met along the FOS route: each card records its history, use, limits, and why it was later replaced or carried on.

| Order | Concept card | In one sentence |
|---|---|---|
| 1 | [Design by contract and machine-readable specifications](/en/cards/card-tech-design-by-contract/) | Write pre and post conditions as executable contracts so errors are caught at the boundary |
| 2 | [Domain-specific language (DSL)](/en/cards/card-tech-domain-specific-language/) | A small language, limited and focused on one domain, that keeps that domain's work short and clear |
| 3 | [Expert systems](/en/cards/card-tech-expert-system/) | Write experts' knowledge as rules and let an inference engine answer by them |
| 4 | [Generative grammar](/en/cards/card-tech-generative-grammar/) | A finite set of formal rules generating all and only the grammatical sentences of a language |
| 5 | [Minimum description length and Kolmogorov complexity](/en/cards/card-tech-minimum-description-length/) | The complexity of data equals the shortest program that generates it |
| 6 | [MCP (Model Context Protocol)](/en/cards/card-tech-model-context-protocol/) | A standard protocol connecting AI applications to tools and data, written once per source |
| 7 | [Model-driven engineering](/en/cards/card-tech-model-driven-engineering/) | A platform-independent model is the master, mapped into each platform's implementation |
| 8 | [Spec-driven development](/en/cards/card-tech-spec-driven-development/) | Write three specs (requirements, design, tasks), then let an AI agent implement them one by one |
| 9 | [Conversational development (vibe coding)](/en/cards/card-tech-vibe-coding/) | Let AI produce programs through natural-language chat, without reviewing code line by line |
| 10 | [The twenty-four solar terms](/en/cards/card-tech-solar-terms/) | One trip of the sun cut into twenty-four segments, a mark every 15 degrees |
| 11 | [The leap month](/en/cards/card-tech-leap-month/) | Twelve synodic months are about 11 days short of a solar year; an extra month is added once the gap reaches one |
