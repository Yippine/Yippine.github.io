---
title: "Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding"
order: 2
author: Yippine
description: "I tried four ways of spelling out requirements for AI (Prompt, Spec, diagrams, and contracts), and each one beat the last yet still exploded, so this post walks through the explosion loop to show how all four roads hit the same problem."
image: /img/en/02-e1-fig1-v.png
cards:
  - card-fos-c01-one-sentence-delivery
  - card-fos-c02-conversational-dev
  - card-fos-c03-spec-driven-dev
  - card-fos-c04-diagrams
  - card-fos-c05-contracts
  - card-fos-c06-other-attempts
  - card-fos-c07-dilemma
  - card-fos-c08-diagnosis
---

# Specs, Diagrams, and Contracts All Exploded: The Explosion Loop of Vibe Coding

← Previous (in progress) | [Series overview](/en/fos/00-overview/) | [Next →](/en/fos/03-e2-units-and-operators/)

> **Prologue**: I stepped into every pitfall in this article, one by one, between early 2025 and September 2025.
>
> By the end of 2026, top models can deliver a complete website or game from a single sentence, and many people feel that "writing requirements clearly" no longer matters.
>
> But as long as a system keeps growing, the situations you have to spell out multiply.
>
> This article is about how they grow, and where they explode.

Hi, I'm Yippine.

In the second half of 2025, a lot of people were saying the same thing: write a good Spec (Specification, a requirements document) first, and the AI will get it right.

I believed it too.

Then I started to doubt it.

I went through four ways of writing requirements down: Prompt, Spec, diagrams, and contracts.

Each one was genuinely better than the one before, and each one exploded; at the worst point, I estimated that 10 features would need more than 10,000 pages of Spec.

So this isn't a tour of four writing styles.

Instead, I'll walk you through my thinking at the time: why I moved from one stop to the next, what each did well, exactly where it broke, and why all four roads ended up hitting the same problem.

By the end, you can judge for yourself: is writing a good Spec really enough?

---

## 1　All I Wanted Was to Say One Sentence and Have the AI Build It

My goal from start to finish was a single one: say "I want an e-commerce site," and the AI breaks down the requirements, writes the code, tests it, and ships it, while I just look at the result.

The problem is that the AI doesn't know what you didn't say.

The shorter the request, the more it guesses, so I kept looking for a way of writing that could spell requirements out clearly.

To keep the comparison fair, this article uses one example throughout: adding a "refund" feature to a store.

Figure 1 shows the same thing written four ways:

![Four ways to write the same refund feature: the Prompt is one sentence, the Spec is a list of rules, the diagram is a flowchart, and the contract is a set of before and after conditions a machine can check](/img/en/02-e1-fig1-v.png)

Figure 1: The same refund feature, from one sentence to conditions a machine can check; the further down, the more precise. (Refunds are an illustrative example, not one of my real projects.)

## 2　Prompts Are the Fastest, but My Definitions Had Nowhere to Live

No figure in this section: this stop is the simplest one, Stop 1 in Figure 1.

The first stop is Vibe Coding: you don't read the code, you just tell the AI in plain language what you want; it writes, you try it, and if it's wrong you say so again (the term was [coined by Andrej Karpathy in February 2025](https://x.com/karpathy/status/1886192184808149383)).

I said "Add a refund feature to my store," and it actually built it, like magic.

But how many days do customers have to ask for a refund?

Can they return something they've already opened?

Does the money go back to the card, or come back as store points?

I hadn't said, so the AI guessed.

I corrected it one sentence at a time, it fixed things one sentence at a time, and in the end it was finally right.

Then I closed the chat, and every correction was gone.

The next time I wanted to change refunds, I had to explain everything again from scratch.

The problem wasn't that the AI was dumb; it was that **my definitions had nowhere to live**.

They lived only in the chat, and once the chat closed, they were gone.

So the next step was obvious: write them down.

## 3　A Spec Really Is Better Than a Prompt, but the Cases Multiply

Writing them down is what a Spec is.

To be fair, it really is better than a Prompt, in two ways:

- **It sticks around**: close the chat and the definitions are still there, ready to reuse next time.

- **It can be reviewed first**: before a single line of code is written, I can see whether what the AI has in mind matches what I have in mind.

So it made sense that in the second half of 2025, tools like [GitHub Spec Kit](https://github.com/github/spec-kit) and [AWS Kiro](https://kiro.dev/docs/specs/) made "Spec-driven development" popular.

So where does it break?

### One Rule Splits into Many

Take the most ordinary line in a Spec: "Refunds are allowed within 7 days."

Members only, or guests too?

Has the order shipped yet?

Was it paid by card, or with points?

These questions don't add up; they **multiply**:

$$\text{situations to think through} = \text{features} \times \text{user roles} \times \text{states} \times \cdots$$

With numbers that are easy to do in your head: 10 features, 4 roles, and 5 states make 200 situations; split mobile and desktop, and it's 400.

That is **combinatorial explosion**: the combinations you have to spell out grow faster than the system itself.

Of course, not every situation needs its own rule.

But someone has to look at each one to know which ones need writing.

Skip them, and the AI starts guessing again, which puts you back at Stop 1; write them all down, and you fall into the next pit.

### The Spec Becomes a Second System to Maintain

When the code changes, the Spec has to change; when the Spec changes, the code has to change too.

I was effectively maintaining two systems, one of them made of words.

Figure 2 shows the two drifting apart:

![Spec and code maintained as two systems: the code changes every week, the Spec falls behind, and they match less and less](/img/en/02-e1-fig2-v.png)

Figure 2: Once the Spec falls one version behind, the next time the AI reads it, it gets an out-of-date definition.

Worst of all, the AI doesn't know which page is out of date.

A person looking at an old document gets suspicious; the AI may follow the old page and diligently build the wrong thing.

In my September 2025 notes, I estimated an order of magnitude: for 10 features, the Spec would run to more than 10,000 pages.

That was an estimate at the time, not a page-by-page count, and it wasn't derived from the 200 situations above.

### It Wasn't Just Me

After I wrote those notes, other people publicly described something similar:

- In a [November 2025 article](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back.html), François Zaninotto used Spec Kit to build a small feature that "shows today's date," and it produced 8 files and 1,300 lines of text.

  The article's conclusion: it works well for brand-new projects, but the bigger the codebase grows, the more often the Spec misses the point.

- In an [October 2025 article](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), Birgitta Böckeler wrote plainly that reviewing code beats reviewing piles of Markdown; the article also notes that the AI often didn't end up following all the instructions.

The other side has a point too.

For example, [Kiro's official advice](https://kiro.dev/docs/specs/best-practices/) is not to write one big Spec covering the whole system, but one Spec per feature.

That does make each one shorter, but it raises a new problem: the AI working on refunds only read the refund Spec, so how would it know what the order, inventory, and points Specs say?

Keep that question in mind; Section 7 comes back to it.

My own reaction at the time was more blunt: too many words.

Could I stop using words altogether?

## 4　Diagrams Win by Showing Relationships, and Lose When the Omitted Details Come Back

So I stopped writing and started drawing.

There's one thing diagrams genuinely do better than text: **relationships**.

Which steps does a refund go through?

Who approves it?

Which system has to be notified afterward?

In a Spec, you have to read a whole page to piece it together; on a diagram, you see it at a glance.

And different relationships call for different diagrams:

| What you want to see | Which diagram | The question it answers for refunds |
|---|---|---|
| Order and branches | Flowchart | Where does a request go next? Which path if it doesn't qualify? |
| What connects to what | Architecture diagram | Which parts does a refund touch: orders, payments, inventory? |
| Conditions and decisions | Logic diagram | Which conditions must all hold before a refund is approved? |
| Time and dependencies | Gantt chart | What has to be finished before refunds go live? |

Table 1: Each of the four diagrams shows one kind of relationship. A diagram is worth pages of text precisely because it keeps one relationship and leaves everything else out.

That is exactly where it breaks.

**A good map is useful because it leaves out details, yet those omitted details are exactly what the AI needs to get things right**.

A box on a flowchart that says "check eligibility" makes rough sense to a person, but the AI has to guess again: what counts as eligible?

So I had to add the details back: one diagram for this feature, another for each branch, and another for each exception.

Figure 3 shows how they multiply:

![From one big-picture architecture diagram, to one flowchart per feature, to one diagram per detail](/img/en/02-e1-fig3-v.png)

Figure 3: The big picture needs just one diagram, but whatever it leaves out comes back as more diagrams, and every one of them has to match the code.

Not one of the 200 situations from Section 3 went away; they just turned from "200 paragraphs" into "a whole wall of diagrams."

I didn't stop the explosion; I just drew it.

Standing in front of that wall, I finally asked a question I should have asked earlier: who am I drawing all this for?

## 5　Contracts, Written for Machines to Check, Are the Most Precise, Yet They Explode in Systems Engineering

Specs and diagrams are both written for people.

But the one reading them page after page is the AI.

The AI doesn't need pretty formatting; it needs precision.

So why not write directly for the machine?

That's the fourth stop: the **contract**, which spells out what must be true before each piece of code runs and what must be true after it runs.

The industry has had this idea for a long time under the name Design by Contract; I wrote mine in YAML, a configuration file format.

Written as a contract, a refund looks roughly like this:

```yaml
refund:
  before:
    - order status is paid
    - days since payment is at most 7
  after:
    - refunded amount equals amount paid
    - stock goes back up by the returned quantity
```

Compared with Stop 1, the difference is obvious: no guessing "how many days," no guessing "how much," and a machine can check every line and catch mistakes on the spot.

Of the four styles, it's the most precise.

### It Doesn't Explode When You Write It, but After

A contract makes one function very clear, but a system isn't one function.

The refund code touches orders, payments, and inventory, and each of those has its own contracts.

At that point, changing anything raises questions you never had to answer before:

1. **After changing the refund code, which contracts need rechecking?**

   First you have to know which code maps to which contract.

2. **After changing one contract, which code just broke?**

   For example, change "7 days" to "14 days," and the refund code isn't the only place with 7 days hard-coded.

3. **When two contracts conflict, which one wins?**

   The refund contract says stock goes back up; the warehouse contract says opened items can't go back into stock.

4. **Which version of the contract does the current code match?**

   Both sides keep changing, so their versions have to be tracked together.

With just a few functions, ordinary tests are enough.

But to apply this to every function in the whole system, while the system changes every day, you need something that links each piece of code to its contracts, remembers every version, and reruns the checks automatically on every change (that is, plugs into CI/CD, the automated testing and deployment pipeline).

Figure 4 shows this tracking web:

![Code modules and contracts cross-linked, all feeding into a tracking system and CI/CD](/img/en/02-e1-fig4-v.png)

Figure 4: Touch one point and a whole patch moves along the lines; to know what moved, you have to build a separate tracking system.

And the thing that manages the contracts is itself a system, which someone has to build, test, and keep updated.

When it goes wrong, who checks it?

I only wanted to build a store, and now I needed a factory just to watch over it.

That's where contracts explode: **not in the documents, but in systems engineering**.

## 6　Every Stop Was Better, So Why Did Every Stop Still Explode?

At this point, I had walked all four main roads.

Figure 5 shows the whole route, and Table 2 puts "what got better" next to "where it exploded":

![The four-stop route of Prompt, Spec, diagrams, and contracts: each stop is more precise and heavier, and each explodes somewhere different](/img/en/02-e1-fig5-v.png)

Figure 5: Each stop further down is more precise, and also has more to maintain.

| Style | What it did better than the previous stop | Where it explodes | Why it explodes |
|---|---|---|---|
| Prompt | Turns ideas into code the fastest | Chat length | Definitions live only in the chat, so you re-explain every time and the chat keeps getting longer |
| Spec | Definitions stick around and can be reviewed before coding | Page count | Situations multiply, and the Spec has to stay in sync with the code as a second system |
| Diagrams | Relationships are clear at a glance, with no full page to read | Diagram count | The omitted details have to come back, and they come back as more diagrams |
| Contract | No guessing, and machines check it automatically | Tracking links | Every piece of code has to be traced to its contracts, and the tracking system becomes a project of its own |

Table 2: Each stop solved a real problem of the one before it, so these aren't four failed choices but four reasonable steps forward.

This is what puzzled me most.

If every step had been wrong, I could simply take another road; but **every step was right, and it still exploded**.

That means the problem isn't which style you use, but some question that none of the four styles answers.

## 7　They All Hit the Same Dilemma: How Much Does the AI Need to Know?

That question is: **once the system has grown, how much does the AI need to know before it starts working?**

Whether you use words, diagrams, or contracts, whatever you write eventually has to be read by the AI.

There are only two answers, and both break.

**Tell it everything.**

Today's models can read far more than they could in 2025.

But being able to take it all in isn't the same as still catching the key points: in a [July 2025 study](https://www.trychroma.com/research/context-rot), Chroma tested 18 models and found that the longer the input, the less reliable the performance.

And the system keeps growing.

By the day it can all be read, there's more to read again.

**Tell it only the relevant parts.**

It sounds reasonable, and it's what "one small Spec per feature" from Section 3 does.

But what counts as relevant?

**To pick correctly, you first have to understand the whole system, and that is exactly the job you wanted to hand to the AI**.

If something gets left out, the AI can't see what it's missing, so it won't come and ask you.

What usually follows is one of two failures:

- **Stacking**: it doesn't know a refund feature already exists, so it builds another one right next to it.

  Two refund features, two sets of rules.

- **Overwriting**: it sees an old piece of code it doesn't understand and simply rewrites it.

  The lines that used to handle "refunds to points" are just gone.

What do you do after something breaks?

You add explanations.

You write one more rule, draw one more diagram, add one more contract, to remind it not to forget next time.

Keep patching, and once again there's too much to read, so you go back to trimming and giving it only the relevant parts, and around it goes.

Figure 6 shows this loop:

![The explosion loop: give it everything and it can't finish reading; give it only the relevant parts and it stacks or overwrites; patch with explanations after things break, and you're back to too much to read](/img/en/02-e1-fig6-v.png)

Figure 6: Give it too much, and it gets lost; give it too little, and it breaks things. Fix one side, and you get pushed to the other.

I call this loop the **explosion loop**.

It isn't a flaw of any one style, so switching styles won't get you out; Prompt, Spec, diagrams, and contracts are just four entrances into the same loop.

This is also my answer to "just write a good Spec": a good Spec lets you enter this loop a little later, but it doesn't make the loop go away.

My notes at the time recorded a dividing line: under 1,000 lines of code, the AI can mostly understand the whole project; past 10,000 lines, the stacking and overwriting begin.

That's a line I drew from everyday development, not from a controlled experiment.

## 8　Stronger Models Pushed the Line Further Out, but the Line Is Still There

By the end of 2026, models are much stronger.

What one sentence can deliver has grown a lot, and tools like Claude Code (wrapped around the model to feed it data, read in chunks, and check the work afterward) keep getting better.

Many of the pain points from 2025 are already solved for you by today's models.

Figure 7 shows how I see this dividing line:

![Comparing how much 2025 and 2026 models can fully understand; the red segment is still there](/img/en/02-e1-fig7-v.png)

Figure 7: Stronger models push the point where "stacking and overwriting begin" to the right; as long as the system keeps growing, sooner or later it still reaches the red segment.

The 2026 row in Figure 7 is illustrative; I haven't measured where the new line is.

What I'm sure of is the direction: what stronger models mainly solve is "the AI doesn't understand what you want"; what they can't solve is the question from Section 7: to get things right, how much it has to read first, and which rules it has to follow.

As the rules multiply, this layer multiplies and explodes just the same, and someone has to design it.

So what kept me trapped in this loop?

Looking back at the four stops, one thing they share is glaring: whether it was a Prompt, a Spec, a diagram, or a contract, I was **describing** the system piece by piece.

The bigger the system, the more there is to describe, and the more the AI has to read.

What if I stopped describing?

The next article covers how I moved from "describing" to "formulas": first I tried classification, then mathematics.

## Numbers and Sources: Where Every Number in This Article Comes From

| Number | What it measures | Where it comes from |
|---|---|---|
| 10 features, 10,000+ pages | How much Spec there is to maintain | My estimate in my September 2025 notes, not a page-by-page count |
| 1,000 lines, 10,000 lines | The line between the AI mostly understanding everything and starting to stack and overwrite | A rule of thumb from my 2025 notes, not a controlled experiment |
| 200, 400 situations | How combinatorial explosion multiplies | A hypothetical example picked for easy mental math, not a measurement |
| 8 files, 1,300 lines | What Spec Kit produced for one small feature | François Zaninotto's article, November 12, 2025 |
| 18 models | Whether performance stays reliable as the input gets longer | Chroma's "Context Rot" study, July 14, 2025 |
| 4 stops plus 4 ideas | The routes I tried | My 2025 notes; none of the four ideas made it into practice (see the next section) |

## Bonus: Four More Ideas I Tried for Breaking Out of the Loop

After all four main roads exploded, I wasn't ready to give up, so I ran a thought experiment: I had several AIs each act as a team and compete to see who could propose a better architecture and process.

In the end they came up with four ideas, none of which made it into practice:

| Idea | The thinking | Where it got stuck |
|---|---|---|
| Ultra-detailed Spec | Write it in enough detail and you control everything | Exactly the multiplication from Section 3 |
| Gene pool | Open two sandboxes, let me pick the one I prefer, and record my choices | Feasible in principle, but building it is a big project in itself |
| Single minimal Spec | Keep only one very short Spec for the whole system | Keep its history and the history explodes; drop the history and taking over old projects gets hard |
| Borrowing from quantum | Rethink the development process with concepts from quantum computing | A beautiful idea, but in reality there's no quantum computer to use |

Table 3: Each of the four ideas either brought a new explosion of its own or couldn't be built at all.

## Honest Limits: What's Not Yet Done

- Most numbers in this article come from my 2025 notes and estimates, not rigorous measurement; it hasn't reached paper-grade experiments.

- I haven't remeasured where the 1,000-line and 10,000-line boundary sits for 2026 models.

- My notes don't fully record the exact start and end dates of the four stops; all I can say for sure is that they fall between early 2025 and September 2025.

- The two articles and one study I cite weren't testing my claims; each of them just ran into one part of the loop.

- "Switching styles only moves where it explodes" is my experience on my own projects.

  Spec-driven development still works well for new projects with stable requirements and modest scale; this article isn't saying it's useless, only that it can't hold back a system that keeps growing.

Conclusion: from Prompt to Spec, to diagrams, and then to contracts, every step was progress, but all four styles describe the system, and the system keeps growing.

So give the AI everything, and it can't finish reading; give it only half, and it breaks things.

Writing a good Spec lets you hit this dilemma a little later, but it doesn't make the dilemma go away.

If you're also using Specs to guide AI coding, leave a comment and tell me: at what page did your Spec stop matching your code?

**Next**: [From Classification to Math: Formulas as the Ultimate Bridge Between Humans and AI](/en/fos/03-e2-units-and-operators/), on how I moved from "describing" to "formulas."

---

← Previous (in progress) | [Series overview](/en/fos/00-overview/) | [Next →](/en/fos/03-e2-units-and-operators/)
