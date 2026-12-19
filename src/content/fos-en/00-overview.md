---
title: "Skills Grew from 226 to 513, Yet the Words the AI Has to Read Dropped 15%: How I Used Math Formulas to Grow a Skills Ecosystem That Doesn't Collapse"
order: 0
author: Yippine
description: "Skills grew from 226 to 513, and the AI now reads 15% fewer words each time it starts work. Formula OS manages AI rules and Skills with math-formula notation; this post goes from the explosion loop to an AI brain."
image: /img/en/00-overview-fig1-v.png
---
# Skills Grew from 226 to 513, Yet the Words the AI Has to Read Dropped 15%: How I Used Math Formulas to Grow a Skills Ecosystem That Doesn't Collapse


> **Prologue**: The first version of this approach was born in September 2025.
>
> By the end of 2026, top closed-source models can take a single sentence, run for half an hour, and hand back a website, a game, or a video that exceeds expectations.
>
> But the better a model understands what you want, the more it matters how much it has to read and which rules it follows to get things right.
>
> That layer is what this article is about.

Hi everyone, I'm Yippine.

If you've been building AI agents for a while, you've probably hit this moment: your rules file keeps getting longer, then one day the AI starts missing the key points, and every time you fix one spot, another breaks.

I hit that wall too, for most of a year.

Then I rewrote my rules as math formulas and had every Skill follow a fixed naming grammar.

The result: Skills grew from 226 to 513, more than double, while the Skills descriptions the AI reads at the start of each job dropped from 25,388 characters to 21,468, a 15% reduction.

This system is called **Formula OS (FOS)**.

I won't start from definitions.

Instead I'll walk you through how it grew, following the order of the pitfalls I stepped in.

Each section links to a deeper article, and the full list is at the end, so pick whichever you want.

---

## 1　The More Rules I Wrote, the Dumber the AI Got

My starting goal was simple: say one sentence, and the AI finishes the job.

The problem is that the AI doesn't know what you didn't say, and the shorter the request, the more it guesses.

So I did what everyone does: I wrote the requirements out clearly.

I went through four styles, and each switch happened because the previous one couldn't hold up:

| Stage | How it's written | Why I moved to it | Where it eventually broke |
|---|---|---|---|
| ① Prompt | Give instructions directly in plain conversation | Fastest; adjust as you talk | Definitions live only in the chat and vanish when the window closes; once the request gets long, the AI starts dropping things |
| ② Spec | Write a Spec (Specification document), mostly in Markdown at the time | Turn definitions from the chat into documents that humans review first and the AI follows | Code and Spec are two things to maintain; 10 features means thousands of pages, and the two sides never line up |
| ③ Diagrams | Draw flowcharts and architecture diagrams in Mermaid | Easier to grasp than text; one diagram replaces a page of Spec | More detail means more diagrams, and the diagrams themselves become a system to manage |
| ④ Contract | Write a Contract: a requirements agreement for machines, with preconditions and postconditions | Machines can verify it automatically; the most precise | You have to track which code maps to which contract, and the tracking system becomes a huge project of its own |

The thinking flowed like this: Prompts are too scattered, so collect them into a Spec; Specs get too long, so switch to diagrams; too many diagrams, so just write something machines can verify.

Each step is more precise, and each step is heavier.

Many people think the Spec is the destination, but in my experience it's only the second stop on this road.

Figure 1 shows the loop:

![The explosion loop: Prompt, Spec, diagrams, and contracts circle back to combinatorial explosion](/img/en/00-overview-fig1-v.png)

Figure 1: Each of the four styles pushed things one step forward, but once the system grew, they all came back to the same problem.

Every road ends the same way: once the system gets big, the way of writing explodes.

The explosion here isn't the cartoon kind, with mushroom clouds popping up across a plain; it's a **combinatorial explosion**: features, scenarios, and exceptions multiply with one another, and the number of combinations you have to spell out grows faster than the system itself.

Earlier models needed you to describe requirements in great detail before they'd produce the right thing, so writing documents became a chore.

Whether it's a Spec, a diagram, or a contract, the question is the same: how detailed must a definition be for one simple sentence to yield a complete, polished result?

I call this loop of "the more detailed I write, the more it explodes" the **explosion loop**.

By the fourth hit, I realized the problem could be boiled down to a dilemma:

- **Make the AI understand everything**: stuff all the rules into it, and the amount it has to read grows without bound while the key points get diluted.

- **Make the AI understand half**: give it only part of the Spec, and for whatever it can't see, it guesses.

  The result is that it writes a duplicate copy of code on the side and stacks it on top, or rewrites and overwrites old code it doesn't understand.

Today's models are much stronger, and the Harness (the tooling wrapped around a model that feeds it data and manages the flow) keeps getting better, so this line has been pushed upward.

But if all you have is a powerful model and you haven't understood the underlying logic, then as the system keeps growing, one day you'll still hit it.

→ Deep dive: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) (in progress)

## 2　There's Only One Cause: I Kept "Describing" Instead of "Generating"

Put the four styles side by side and what they share is glaring: whether I was writing a Prompt or a Spec, I was **describing** situations one by one.

There are ten thousand situations, so the Prompt has to cover ten thousand sentences and the Spec ten thousand clauses.

I first tried classifying every scenario with five labels (who, what, to what, how, when).

Fifteen lines of definitions covered all 20 scenarios.

But I soon asked myself: how is this different from 5W or SWOT?

Classification is still listing situations; it isn't a formula.

The real turning point was switching to mathematics.

Newton's three laws of motion plus the law of universal gravitation can derive the motion of planets and falling objects; you don't need to list how every single apple falls.

Software can likewise be broken into **basic units** plus **operators**, written as expressions you can expand line by line.

For example, the Skill "create a concept card" has just one line at the top level:

$$\text{create concept card} = \text{find its place} \to \text{create} \to \text{fill in fields} \to \text{check} \to (\text{refill if any are missing}) \to \text{link} \to \text{report}$$

To change the behavior, change that one line; no need to rewrite the whole Spec.

→ Deep dive: [From Classification to Math: Formulas as the Ultimate Bridge Between Humans and AI](/en/fos/03-e2-units-and-operators/) (in progress)

## 3　A Formula Should Be Like DNA: Record How to Grow, Not What It Grows Into

Formulas can get fat too.

Once I designed a multi-agent Spec following an industry framework, and the enumerated values shot past 25, twice as many as my previous three Specs combined.

That reminded me of the old lesson from expert systems: a finite set of rules can't replace a world of endless variation.

So a FOS Spec may contain only three kinds of things: **what must exist, what must never be done, and where the boundaries are**.

Other good design goes into reference notes, letting the AI grow behavior on its own at execution time, just as DNA doesn't record what each cell looks like, only how to grow.

The measured results are in Table 1:

| Measurement (22 documents on the same topic) | Plain-language version | Formula version |
|---|---|---|
| Average length | 1× | **0.40×** |
| Most-compressed document | 1× | **0.16×** |

Table 1: The same content rewritten as formulas shrinks to just 40% of the length on average.

I also tried splitting the rules into small pieces and loading them in segments per tool.

It turned out worse than loading the whole thing, because once split, nothing shows the big picture.

From then on I settled on a principle: don't split down to the finest grain; keep only the minimal rules.

And whatever tools like Claude Code can already do, don't build separately.

So, if today's models are strong enough to deliver from a single sentence, are formulas still necessary?

My answer: stronger models solve "can't understand," but not "how much to read."

In other words, the AI can finally understand what you want, but how much material it must read first and which rules it follows to get things right still has to be designed by someone.

That's what's now commonly called Context Engineering and Harness engineering.

As rules multiply, this layer explodes just the same.

One set of formulas can serve different vendors' models, be reviewed by humans, and be shared across tens of thousands of Skills, all at 40% of the length; the faster the system grows, the more that matters.

→ Deep dive:

- [Formulas Are DNA, Not an Encyclopedia](/en/fos/07-e6-formula-as-dna/) (in progress)

- [Don't Reinvent the Wheel: From an MCP Server to a Pure-Prompt Subagent](/en/fos/04-e3-prompt-subagent/) (in progress)

## 4　The Name Is the Manual: Twice as Many Skills, Fewer Words

With many Skills, the AI has to read the entire Skills list before it knows which one to use; the longer the list, the more it costs and the easier it is to pick wrong.

FOS's answer is a **naming grammar**: every Skill's name is "entity + action."

An entity is a kind of record the AI keeps in its own folders, such as tasks, notes, and memories; every entity gets the same six actions: create, read, update, archive, link, and sort.

Figure 2 shows how names are put together:

![Entity plus action forms a Skill name](/img/en/00-overview-fig2-v.png)

Figure 2: Entity plus action is the name, and the name itself tells you what it's for.

I ran an experiment to verify this: I deleted the entire description of 88 of the then-226 Skills and gave the AI 50 questions on choosing a Skill.

With descriptions, it got all 50 right (100%); with the descriptions removed, it still got all 50 right (100%).

So between June 2026 and December 2026, my FOS went from this to that:

| Measurement | June 2026 | December 2026 |
|---|---|---|
| Total Skills | 226 | 513 (**+127%**) |
| Skills descriptions the AI reads at the start of each job | 25,388 characters (all 226 listed to the AI) | 21,468 characters (425 listed to the AI, **−15%**) |
| Skills needing no description at all | — | 134 |

A note on how these are counted: of the 513 Skills in December 2026, 88 are only called internally by other Skills and aren't included in the list the AI chooses from, so what the AI actually reads is the descriptions of the other 425.

→ Deep dive:

- [Should 201 Skills Be Managed by Category?](/en/fos/09-e8-flat-skills/) (in progress)

- [I Deleted the Descriptions of 88 Skills, and the AI Still Chose Correctly](/en/fos/10-e9-no-description/) (in progress)

## 5　Fill Gaps on Its Own, and Rules Only Get Shorter

Once Skills multiply, someone has to decide what to grow and what to cut.

FOS lets the grammar do that itself: if the AI wants to use some capability but can't derive a matching Skill, that's a **gap**, and it proposes creating one; if a Skill goes unused for too long, it proposes archiving it.

In the end, the developer decides whether to change anything.

The rules themselves aren't allowed to get fatter either.

Every Skill, Hook, and setting has to be written in the same four-layer table (definition, rules, architecture, flow), and every commit is measured for rule volume.

A commit that increases the amount of rules gets blocked, and new rules can only be merged into old ones.

In addition, two forces pull against each other inside FOS (Figure 3).

**Refine** makes the system leaner: merging duplicates, cutting filler words, compressing plain language into formulas.

**Complete** makes the system expand: finding missing scenarios, adding missing Skills.

With only Refine, the system gets so lean that things go missing; with only Complete, it gets so fat that it can't be read in full.

![Refine and Complete pulling against each other](/img/en/00-overview-fig3-v.png)

Figure 3: The two sides oppose each other like the generator and discriminator in a GAN (generative adversarial network); the system evolves through the tension without expanding forever.

→ Deep dive:

- [Who Manages Skills Once There Are Many: The Recommendation Engine and Self-Management](/en/fos/11-e10-recommend-engine/) (in progress)

- [Refine and Complete: Rules Only Shrink, Never Grow](/en/fos/20-e16-refine-complete/) (in progress)

- [Just Four Layers: Every Skill Understood Through the Same Table](/en/fos/21-e18-drap/) (in progress)

## 6　The AI Slips, So High-Risk Things Are Blocked by Code

Formulas depend on the AI understanding them, and understanding sometimes fails.

So for high-risk things I don't rely on understanding alone; I rely on code too: writing a secret key into a file, merging without passing tests, dispatching work without specifying a model.

All of these are blocked by a Hook **before** the action happens, rather than cleaned up afterward.

A Hook is a rule gate: before every action, the AI first runs a small program that checks it, and anything that breaks the rules is blocked.

The flow is in Figure 4:

![A Hook checks before commit](/img/en/00-overview-fig4-v.png)

Figure 4: The check happens before the action, so bad changes never make it into the codebase.

Math formulas let the system grow big; rule gates keep it from going wrong.

The order can't be reversed: Hooks are a line of defense, not the core.

→ Deep dive: [The AI Slips, Code Doesn't: Hooks as Rule Gates](/en/fos/08-e7-hooks/) (in progress)

## 7　One Person Directing Over a Hundred AI Windows a Day

I ran an experiment where, for a stretch of time, I talked to only one AI: the **hub**.

It takes my single sentence, breaks it apart, and opens 5 to 10 windows on its own to do the work; the architecture is in Figure 5.

The "discussion" window that talks things through with me uses a cheap model, while the "development" window that does the real work uses the strongest model; when done, it rings a doorbell, and the results are written to files for me to look at.

The hub itself writes no code; it only researches, dispatches, and decides.

![The hub dispatches to each task's discussion and development windows](/img/en/00-overview-fig5-v.png)

Figure 5: The hub only dispatches and writes no code; each task has its own discussion and development windows.

Every "which model to use" and "what I prefer" gets recorded in a ledger, and the ledger directly determines the next behavior.

A ledger is a structured record the AI must check before every action: scattered decisions and preferences are noted one entry at a time.

Unlike notes, which are just kept for reference, and unlike a Skill, which writes down how to do something, it records the data that makes the how-to run as intended.

So on December 8, 2026, I had 102 AI working windows open on one machine: 55 were independent main conversations, and 47 were the subagents they dispatched.

The other number is how many were open at once: on the morning of October 30, 2026, my original development machine had 118 AI working windows open at the same time (not counting subagents). 106 of them were finished but never closed, which is why I later added a schedule that clears idle windows every day.

> **How is this different from just launching a bunch of subagents?** Multi-agent features like Claude Code's Subagents and Dynamic Workflows are helpers that one conversation temporarily sends off to run errands and takes back when done.
>
> Here, every main conversation is a full AI window: each is bound to its own task, its entire conversation is archived and can be flipped through at any time, the discussion window uses a cheap model and the development window uses the strongest one, and I only need to talk to the hub.

This is the ultimate form of the system, but to be honest, the hub layer isn't stable enough yet, and I've gone back to talking directly to the individual discussion windows.

The whole system is huge and complicated, and I'll fill it in bit by bit.

→ Deep dive:

- [One Person Directing a Hundred AI Windows: Discussion and Development Windows](/en/fos/13-e12-session-bus/) (in progress)

- [Talking to Just One Hub: One Sentence Dispatches Ten AI Windows](/en/fos/16-e14-hub/) (in progress)

- [Ledgers Decide Behavior: Decisions, Models, and Preferences](/en/fos/18-e15-ledgers/) (in progress)

## 8　All This Is to Build an AI Brain

Why let Skills grow into the thousands and tens of thousands?

Because my goal is to build an AI brain with consciousness and emotion.

The human brain runs on billions of neurons; this brain replaces every prompt that would have been hand-written with a Skill or a formula.

So FOS isn't just a development tool.

Its foundation is an "observe → think → act" loop (Figure 6), with experimental layers of memory, emotion, and heartbeat stacked on top, and it can already drive a car in a simulator through that same loop.

A humanoid robot is still far off, but this is the first step.

![The observe, think, act loop](/img/en/00-overview-fig6-v.png)

Figure 6: The same loop keeps turning, with memory, emotion, and heartbeat stacked on top.

→ Deep dive:

- [I Want an AI Brain That Grows Itself](/en/fos/01-e0-ai-core-vision/) (in progress)

- [Giving AI Memory, Emotion, and a Heartbeat](/en/fos/12-e11-memory-emotion-heartbeat/) (in progress)

---

## What FOS Has Achieved So Far

| Capability | Current status |
|---|---|
| Formula writing | 22 documents compressed to 0.40× on average |
| Skills ecosystem | 513 Skills, one naming grammar, 134 needing no description |
| Self-management | Gaps trigger proposals to create, idle Skills trigger proposals to archive, rule volume only shrinks |
| Defenses | High-risk actions are blocked by Hooks before execution |
| Multi-window collaboration | Experimented with one-sentence dispatch from the hub and over a hundred working windows a day; currently back to talking to each discussion window |
| Installation | Planned as a one-line install via Claude Code Plugins; the same package can be converted for Gemini-family tools and Codex; the repo is still being tidied and will go public once it is |

## What's Not Done Yet (Honestly)

- "Tens of thousands of Skills without collapse" is a design goal; what I've actually measured so far is 513.

- I've compared plain-language rules against formula rules many times, but it hasn't progressed to paper-grade experiments.

- The hub once ran end to end, but it's still not stable.

- Consciousness and emotion are a vision; right now there are only experimental layers for memory, emotion, and heartbeat.

- FOS's repo is still being tidied and isn't public yet.

## My Full List of Articles

Arranged in the order FOS evolved; ones not yet written keep a placeholder link, and content will appear once they're written.

1. [I Want an AI Brain That Grows Itself](/en/fos/01-e0-ai-core-vision/) (in progress)

2. [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) (in progress)

3. [From Classification to Math: Formulas as the Ultimate Bridge Between Humans and AI](/en/fos/03-e2-units-and-operators/) (in progress)

4. [Don't Reinvent the Wheel: From an MCP Server to a Pure-Prompt Subagent](/en/fos/04-e3-prompt-subagent/) (in progress)

5. [From npm to One-Line Install: Claude Code Plugins](/en/fos/05-e4-claude-code-plugin/) (in progress)

6. [From Passive Framework to Active Brain: Merging Back into Your AI Brain](/en/fos/06-e5-back-to-ai-core/) (in progress)

7. [Formulas Are DNA, Not an Encyclopedia](/en/fos/07-e6-formula-as-dna/) (in progress)

8. [The AI Slips, Code Doesn't: Hooks as Rule Gates](/en/fos/08-e7-hooks/) (in progress)

9. [Should 201 Skills Be Managed by Category?](/en/fos/09-e8-flat-skills/) (in progress)

10. [I Deleted the Descriptions of 88 Skills, and the AI Still Chose Correctly](/en/fos/10-e9-no-description/) (in progress)

11. [Who Manages Skills Once There Are Many: The Recommendation Engine and Self-Management](/en/fos/11-e10-recommend-engine/) (in progress)

12. [Giving AI Memory, Emotion, and a Heartbeat](/en/fos/12-e11-memory-emotion-heartbeat/) (in progress)

13. [One Person Directing a Hundred AI Windows: Discussion and Development Windows](/en/fos/13-e12-session-bus/) (in progress)

14. [The Same Rules, Different Strictness for Production and Development Machines](/en/fos/14-e19-prod-mode/) (in progress)

15. [Moving Personal Data Out of Notes So FOS Can Be Open-Sourced](/en/fos/15-e13-separate-data/) (in progress)

16. [Talking to Just One Hub: One Sentence Dispatches Ten AI Windows](/en/fos/16-e14-hub/) (in progress)

17. [The Hub Doesn't Write Code: Three Stages of Takeover](/en/fos/17-e20-hub-takeover/) (in progress)

18. [Ledgers Decide Behavior: Decisions, Models, and Preferences](/en/fos/18-e15-ledgers/) (in progress)

19. [When an AI Hub Starts Having Its Own Persona and Ledgers](/en/fos/19-e21-hub-persona/) (in progress)

20. [Refine and Complete: Rules Only Shrink, Never Grow](/en/fos/20-e16-refine-complete/) (in progress)

21. [Just Four Layers: Every Skill Understood Through the Same Table](/en/fos/21-e18-drap/) (in progress)

22. [When Quota Is Tight, One Package for Three AI Vendors](/en/fos/22-e17-multi-host/) (in progress)

The concept cards behind every post live in the [concept card index](/cards/) (Chinese for now): how each approach was born, its limits, its boundaries, and why the next one replaced it.

The collection keeps growing with every post.

Conclusion: FOS doesn't manage the AI more tightly; it makes the rules few enough for the AI to finish reading, yet enough for Skills to keep growing.

If you're also growing your own Skills, leave a comment and tell me which step you're stuck on.

**Next**: [Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding](/en/fos/02-e1-explosion-loop/) (in progress), which starts from the beginning and tells how I stepped into the first pitfall.
