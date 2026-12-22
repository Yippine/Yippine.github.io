---
title: "From Classification to Math: Formulas as the Ultimate Bridge Between Humans and AI"
order: 3
author: Yippine
description: "Five classification labels looked like a formula, and within a day I overturned them myself. This post covers how classification differs from math, and why formulas can bridge humans and AI."
image: /img/en/03-e2-fig1-v.png
cards:
  - card-fos-c09-five-labels
  - card-fos-c10-units-and-operators
---
# From Classification to Math: Formulas as the Ultimate Bridge Between Humans and AI

[← Previous](/en/fos/02-e1-explosion-loop/) | [Series overview](/en/fos/00-overview/) | Next → (in progress)

> **Prologue**: The turning point in this article happened on September 18 and 19, 2025, in less than a day.
>
> By the end of 2026, models are strong enough to deliver from a single sentence, and many people feel that "how to write rules" no longer matters.
>
> But once rules pile up, what the AI has to read still multiplies; this article is about how I found a way of writing that doesn't require listing rules one by one.

Hi, I'm Yippine.

At the end of [Specs, Diagrams, and Contracts All Exploded](/en/fos/02-e1-explosion-loop/), I left a question: Prompt, Spec, diagrams, and contracts are all ways of **describing** a system piece by piece; what if, instead of describing it, we defined it with formulas?

But what does a software "formula" actually look like?

My first answer was **classification**: five labels that looked too good to be true.

Within a day, one question I asked myself overturned it.

This article walks through that turn: why classification looked right, where it was wrong, what math has that it didn't, and why I say formulas are a bridge between humans and AI.

---

## 1　Descriptions Grow with the Situations, Formulas Don't

[Specs, Diagrams, and Contracts All Exploded](/en/fos/02-e1-explosion-loop/) did the math: 10 features, 4 roles, and 5 states make 200 situations.

Written as descriptions, 200 situations need 200 passages; double the situations and you double the text.

Math goes the opposite way.

The multiplication table has only 81 cells, but once you have the rule called "multiplication", you can work out the product of any two numbers.

**A few rules generate a huge number of cases**, and that is exactly what description can't do:

$$\underbrace{\text{Description}}_{\text{Spec, diagrams, contracts}}:\ \text{amount to write} \propto \text{number of situations} \qquad\qquad \underbrace{\text{Formula}}_{\text{what we want}}:\ \text{amount to write} \ll \text{number of situations}$$

So in the early hours of September 18, 2025, I started a new project, and the first line of its manifesto said: find the **E=mc² of code**.

The same commit also held a competition report: I had several AIs each propose a plan to see who could break out of the explosion loop, and we ended up with four ideas: a super-detailed Spec, a gene pool, a single minimal Spec, and borrowing concepts from quantum computing.

None of the four was built, but the direction "as compact as a math formula" stayed.

The question was: where should the "math" of software begin?

## 2　The First Answer Was Classification: Five Labels That Looked Too Good to Be True

My first idea was to make a **periodic table of elements** for code.

Chemistry builds all matter from a little over a hundred elements; could everything in software also be built from a few basic labels?

That afternoon, I settled on five labels:

| Label | Asks | Applied to a refund |
|---|---|---|
| I (Identity) | Who | Customer |
| O (Operation) | Does what | Refund |
| R (Resource) | To what | Order |
| C (Constraint) | How, under what limits | Within 7 days |
| S (State) | When, in what state | After payment |

Table 1: The five labels applied to the refund example from [Specs, Diagrams, and Contracts All Exploded](/en/fos/02-e1-explosion-loop/) (illustrative, not a real project).

A feature is expressed by multiplying labels, for example $\text{Login} = I \times O \times R$.

It looks a lot like a formula, doesn't it?

The documents at the time said: the definition was only 15 lines, it covered all 20 common scenarios, and the AI understood all 12 combinations correctly.

That same night, the AI and I turned the five labels into code: five program files totaling 2,760 lines.

However, the test records from back then can no longer be found, so treat these numbers as reference only.

## 3　The First Crack: With Only Letters the AI Can't Understand; Add Definitions and You're Back to a Spec

The first problem showed up quickly.

With $\text{Login} = I \times O \times R$, how would the AI know that multiplying these three letters means login?

A physicist sees $F = ma$ and understands it because they've learned it; an AI sees a string of letters and can only guess.

So add definitions.

But once you write many definitions, you have a Spec, and the multiplication comes back:

$$\text{Letters only} \Rightarrow \text{the AI can't understand} \qquad\qquad \text{Add definitions} \Rightarrow \text{another Spec that will explode}$$

My fix at the time was "one letter, one word": I means "who", O means "does what".

Short enough that it shouldn't explode, right?

The real problem was further upstream.

## 4　I Asked Myself One Question: Is Classification a Formula?

The next day, I stared at those five labels and typed this to the AI: 

> "So I, O, R, C, S are just a breakdown like 5W or 3W, or SWOT, PARA, MECE, and the urgent-important matrix. Those are all ways of sorting things. Is a way of sorting a formula? Not really; it's more like a way of breaking down a thought or an evaluation."

5W, SWOT, MECE, and the urgent-important matrix are all common **classification frameworks**: they sort things into a few boxes to help you think thoroughly.

What they do is "divide", not "compute".

Try it once on the refund: the five labels tell you "within 7 days" goes in box C, but they don't tell you anything you didn't already know.

Put 200 situations into five labels and you still have 200 rows, each just with five more columns.

Figure 1 shows the difference between the two approaches:

![On the left is classification: 200 situations laid out as 200 rows with five columns each; on the right is construction: one top-level formula expanding downward into a few lines](/img/en/03-e2-fig1-v.png)

Figure 1: Classification only lines the situations up neatly, without removing a single one; construction computes the situations from a few lines of rules.

I hadn't stopped describing; I had just made a nicer-looking table.

The letters couldn't be understood and the definitions would explode because these five labels were never a formula in the first place.

They are tags stuck onto situations, and every situation still has to be written out by someone.

So what exactly does math have that this didn't?

## 5　Math Wins by Construction: A Few Units Plus Operators Build Situations Nobody Listed

Math has only two kinds of things:

- **Basic units**: the digits 0 to 9, the letters x, y, z.

  Very few, and they can't be split further.

- **Operators**: add, subtract, multiply, divide, and parentheses.

  They say how units combine.

With these two, you can write everything from grocery change to planetary orbits.

Math doesn't list answers; it **constructs** them.

So that same day, I switched to looking for the basic units of software, and four remained:

| Unit | What it is | Example in the refund |
|---|---|---|
| C (Code) | Logic that runs | The code that calculates the refund amount |
| F (Files) | Config files, templates, database schemas | The "how many days a refund is allowed" setting |
| D (Data) | Content stored in the system | Orders, payment records |
| S (State) | Where things currently stand | This order is currently "paid" |

Table 2: The four basic units of software. The five labels split "one thing" into columns; these four units ask "what materials the system is made of".

Then add a set of operators that stand for what you do to these materials during development:

| Operator | Meaning | Example |
|---|---|---|
| $+$ | Add in, each independent | $\text{Store} + \text{Refund}$ (remove Refund and the store still sells) |
| $-$ | Remove | $\text{Full version} - \text{paid features} = \text{free version}$ |
| $\times$ | Depend on each other; without one side it doesn't hold | $\text{Refund permission} = \text{Role} \times \text{State}$ (4 roles with 5 states: one line covers 20 combinations) |
| $\mid$ | Either one | $\text{Back to original card} \mid \text{Convert to points}$ |
| $\to$ | Then do | $\text{Check eligibility} \to \text{Return money}$ |

Table 3: The five most used operators; see the appendix at the end for all of them.

Formulas can also be **expanded layer by layer**: one line at the top for the whole system, features in the middle, details at the bottom; expand as deep as you need to see.

A classification table has only one layer and can't do this.

## 6　Rewriting the Refund as a Formula: One Change Is One Term, and You Read Only the Line You're Changing

Now rewrite the refund as a formula.

First the top-level line for the whole store, then expand the refund branch:

$$\text{Store} = \text{Products} + \text{Cart} + \text{Checkout} + \text{Refund}$$

$$\text{Refund} = \text{Check eligibility} \to \text{Return money} \to \text{Restock}$$

$$\text{Check eligibility} = [\text{paid},\ \text{days since payment} \le 7] \qquad \text{Return money} = \text{to original card} \mid \text{as points}$$

The square brackets are a list; every item in it must pass.

Remember the explosion loop?

Give the AI only part of the picture and it will **stack on top** (not knowing refunds already exist, it builds another one beside them) or **overwrite** (not understanding the old code, it rewrites "points refunds" along the way).

Written as formulas, these two cases look like this: **A change is just one term.** Changing the refund window from 7 days to 14 means removing one term and adding one:

$$\text{Refund}_{v2} = \text{Refund}_{v1} - (\text{days since payment} \le 7) + (\text{days since payment} \le 14)$$

The AI knows that this one term is what gets swapped, so it won't build a second refund; "convert to points" is written on the same line, visible, so it won't get overwritten by accident.

**Only one path to read.** The dilemma of the explosion loop is this: give it everything and it can't finish reading; give it only the relevant parts and it must first understand the whole system to choose correctly.

The formula separates the two: the top line is the whole system, and it's short enough to read in full; to change "return money", expand down that branch and leave the others closed.

Figure 2 shows this path:

![The store's formula tree, with only the branch Store → Refund → Return money lit up and expanded, and the other branches collapsed](/img/en/03-e2-fig2-v.png)

Figure 2: Read one line to see the whole picture, then expand only the branch you want to change.

In plain words: **changing one thing is changing one term, and you only read the line you're changing.**

## 7　Why It's a Bridge: Short Enough for a Human to Review, Precise Enough That the AI Doesn't Guess

A few days later, I wrote this in my notes: 

> "Between the spec and the code there must be an ultimate medium that carries the most information in the most concise text. Math formulas always present every law of the universe, and explain every phenomenon, with the most concise numbers, letters, and symbols."

Looking back at the four stops of the explosion loop, the formula happens to keep the real strength of each:

| Stop of the explosion loop | Its real strength | How the formula keeps it |
|---|---|---|
| Prompt | Start with one sentence | You still say just one sentence, and the AI translates it into a formula |
| Spec | Review before writing code | One top-level formula line; a human can tell in seconds whether it's right |
| Diagrams | See relationships at a glance | The operators are the relationships: $\to$ is order, $\times$ is mutual dependence, $\mid$ is either one |
| Contracts | Precise, machine-checkable | Every term is a clear unit, with no tone of voice to misread |

Table 4: The formula isn't a fifth style; it presses the strengths of the four into one line.

That's why I call it a **bridge**.

One end is the human: the formula is short, so I can finish reviewing it and see whether the AI misunderstood.

The other end is the AI: the formula is precise, so it doesn't have to guess what I didn't say.

Each of the four styles served only one end: Specs and diagrams are written for people, and the AI still has to guess when it reads them; contracts are written for machines, and people need to build a factory to maintain them.

Figure 3 draws this bridge:

![On the left is one sentence from a person, on the right the code written by the AI, and in the middle one line of formula; the strengths of the four stops flow into that middle line from above](/img/en/03-e2-fig3-v.png)

Figure 3: A person says one sentence → the AI turns it into a formula → the person reviews that line → the AI writes code from the formula. The line in the middle can be read from both ends.

## 8　I Was Too Excited Back Then: What Stayed and What Changed

To be honest, I was too excited that week.

The documents from then said "paradigm revolution", and that it "solves all explosion problems".

Those words came too early.

What happened over those three days is all still in the git history:

| Time | What happened |
|---|---|
| 2025-09-18 00:27 | Started a new project; the manifesto said "find the E=mc² of code" |
| 2025-09-18 16:35 | Settled on five labels, then called the "periodic table of code" |
| 2025-09-19 00:07 | Turned the five labels into code (five program files, 2,760 lines), with the "one letter, one word" fix |
| 2025-09-19 15:03 | Moved the five labels into a "history" folder and rewrote them as basic units plus operators |
| 2025-09-20 12:22 | Deleted all the code for the five labels and replaced it with new formula tools |

Table 5: Every row matches a commit record from the time.

What stayed is more than I expected.

The four basic units and that set of operators are still written in this system's core rules today, more than a year later: "any system = f(C, F, D, S)".

What changed is the human end.

The formulas the AI writes got shorter and shorter with more and more omissions, so dense that even I rarely read them directly; what I read now is the plain language the AI translates back from the formula.

The formula is still what the AI works from, and the plain language is just another way of reading it; both ends are still looking at the same thing.

The bridge wasn't torn down; only the human end is now carried by plain language.

## Numbers and Sources: Where Every Number in This Article Came From

| Number | What it measures | Where it came from |
|---|---|---|
| 15 lines, 20 scenarios, 12 combinations | The results written down for the five labels at the time | A document from 2025-09-19; the test records can no longer be found |
| 2,760 lines | The amount of code for the five labels | The commit at 2025-09-19 00:07, all deleted at 2025-09-20 12:22 |
| 4 units, 12 operators | Basic units and operators | The theory document of 2025-09-19; the system still uses them today |
| 200 situations | The multiplication example carried over from [Specs, Diagrams, and Contracts All Exploded](/en/fos/02-e1-explosion-loop/) | A hypothetical example for easy mental math, not a measurement |
| More than a year | How long the units and operators have stayed in the system | 2025-09 to 2026-12; the current core rules still say "any system = f(C, F, D, S)" |

## Honest Limits: What's Not Yet Done

- "Changing one thing is one term, and you read one line" is a theory written down on September 19, 2025.

  Whether it holds up in real projects only shows in later articles; in some places it held, in some it didn't.

- Formulas still depend on the AI understanding them.

  The AI's understanding is probabilistic, and it can miss or misread; formulas can reduce misreading but can't eliminate it.

  Later I added program checks as well, which article 7 covers.

- You may ask: aren't formulas and code also two things to keep in sync?

  That's the old problem of the Spec.

  My answer then was "generate the formula on the spot, throw it away after use, and keep no history"; how that was done and how it changed later comes after the next article.

Conclusion: from classification to math, the difference isn't the symbols, it's the direction.

Classification lines the situations up neatly without removing a single one; math uses a few basic units plus operators to construct them.

Changing one thing is one term, and you read only the line you're changing, which answers both ends of the explosion loop.

That's how formulas became a bridge between humans and AI: short enough for a human to review, precise enough that the AI doesn't have to guess.

If you also have a set of rules that keeps getting longer, leave a comment and tell me: does it look more like a classification table, or a set of formulas that can compute answers?

**Next**: [From npm to one-line install with Claude Code Plugins](/en/fos/04-e4-claude-code-plugin/) (in progress).

The way of writing exists; how do we get other people's AI to follow it too, installed with a single command?

## Appendix: All Operators

The version of September 19, 2025 defined 12 operators; the system today uses the 17 below (with today's meanings), and the last column shows whether that version had each one.

| Operator | Meaning | Example | 2025-09 version |
|---|---|---|---|
| $+$ | Add in, each independent | $\text{Store} + \text{Refund}$ | Yes |
| $-$ | Remove | $\text{Full version} - \text{paid features}$ | Yes |
| $\times$ | Depend on each other; without one side it doesn't hold; however many options each side has, multiplying gives all combinations | $\text{Refund permission} = \text{Role} \times \text{State}$ | Yes (called "compose") |
| $\div$ | Split by some criterion; the reverse of multiplication | $\text{Refund permission} \div \text{Role}$ | Yes |
| $=$ | Both sides are the same thing and can be swapped | $\text{Refund} = \text{Check eligibility} \to \text{Return money} \to \text{Restock}$ | Yes |
| $(\,)$ | Compute first, or state a condition | $(\text{paid}) \to \text{Return money}$ | No |
| $\to$ | Then do | $\text{Check eligibility} \to \text{Return money}$ | No |
| $\Rightarrow$ | If the former exists, the latter must exist | $\text{Refund} \Rightarrow \text{Payment record}$ | Yes (written as $>$) |
| $\leftrightarrow$ | Two-way association | $\text{Order} \leftrightarrow \text{Refund slip}$ | No |
| $\mid$ | Either one | $\text{To original card} \mid \text{As points}$ | Yes |
| $\&$ | At the same time | $\text{Return money} \;\&\; \text{Send notice}$ | Yes |
| $\sim$ | Negation, or "all other cases" | $\sim(\text{paid}) \to \text{Reject}$ | No |
| $\Sigma$ | Go through each one | $\Sigma(\text{Refund slips})$ | No |
| $\partial$ | How much changes when one item changes | $\partial\,\text{Refund} / \partial\,\text{Window}$ | Yes |
| $\circ$ | Do the right side first, then hand its result to the left | $\text{Convert to TWD} \circ \text{Calculate refund amount}$ (calculate the amount first, then convert to TWD) | No |
| $\surd$ | Extract the common part | $\surd(\text{Refund}, \text{Exchange})$ | Yes |
| $\int$ | Integrate into one system | $\int(\text{Products}, \text{Cart}, \text{Checkout})$ | Yes |

Table 6: That version also had $A^{n}$ (levels, abstraction), which has since been removed.

The ones most easily misread, compared side by side:

- <strong>$+$ and $\times$</strong>: $+$ adds one more feature; without it, the others still work. $\times$ means both sides must be considered together: knowing only "customer service" and not that the order is "paid", you can't decide whether a refund is allowed.

  4 roles times 5 states is 20 combinations.

- <strong>$\times$ and lists</strong>: "paid" and "within 7 days" are just two conditions that must both pass, with nothing to expand into combinations, so they're written as a list $[\text{paid},\ \text{days since payment} \le 7]$, without $\times$.

- <strong>$\div$ and $\to$</strong>: splitting 20 refund permissions by role gives 4 groups, each with 5 states, the same as $20 \div 4 = 5$.

  The steps of a refund don't use division; you just write $\text{Check eligibility} \to \text{Return money} \to \text{Restock}$.

- <strong>The direction of $\Rightarrow$</strong>: this is the "if … then …" of math.

  If there's a refund, there must be a payment record; the reverse doesn't hold, since having a payment record doesn't mean there's a refund.

  So the arrow points to the thing being depended on.

- <strong>$\circ$ and $\to$</strong>: $\to$ only states order; $\circ$ also says that the previous step's result is the next step's material.

- <strong>$\circ$ reads from the right</strong>: $A \circ B$ means do $B$ first, hand $B$'s result to $A$, then do $A$.

  So $\text{Convert to TWD} \circ \text{Calculate refund amount}$ means first calculate a refund of 10 US dollars, then convert those 10 US dollars to TWD.

- **Why the right side goes first**: this is an old rule of math. $A \circ B$ is shorthand for $A(B(x))$, parentheses are computed from the innermost, and the innermost $B$ happens to be written on the right.

  Write the same thing with an arrow and the direction flips: $\text{Calculate refund amount} \to \text{Convert to TWD}$.

---

[← Previous](/en/fos/02-e1-explosion-loop/) | [Series overview](/en/fos/00-overview/) | Next → (in progress)
