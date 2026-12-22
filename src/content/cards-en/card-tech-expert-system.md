---
title: "Concept card: Expert systems"
---
# Concept card: Expert systems

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | In 1965 DENDRAL started at Stanford, and MYCIN was the representative work developed at Stanford in the 1970s; the mainstream then was symbolic AI | IJCAI 1977 https://ijcai.org/proceedings/1977/231; Wikipedia, MYCIN https://en.wikipedia.org/wiki/Mycin |
| Predecessor | General problem solvers (emphasizing general reasoning); expert systems took the "large amounts of domain knowledge" route | IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| Inventor / definer | Edward Feigenbaum and Joshua Lederberg (DENDRAL); Feigenbaum championed knowledge engineering | IJCAI 1977 https://ijcai.org/proceedings/1977/231; Wikipedia, Dendral https://en.wikipedia.org/wiki/Dendral |
| Peak | The 1980s; in 1987 the market for specialized Lisp hardware collapsed | Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system; Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter |
| Function | Write experts' knowledge as rules, and an inference engine answers questions by the rules (such as MYCIN choosing antibiotics) | Wikipedia, MYCIN https://en.wikipedia.org/wiki/Mycin; IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| Purpose | Lets scarce domain expert knowledge be copied and reused | IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| Scenario | MYCIN helps identify bacteria causing serious infections (such as bacteremia and meningitis) and suggests antibiotic treatment | Wikipedia, MYCIN https://en.wikipedia.org/wiki/Mycin |
| Upper limit | The knowledge acquisition bottleneck: getting knowledge from experts and writing it as rules is the most often cited weakness; rule bases are hard to update, and complexity rises as rules multiply | Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| Lower limit | High barrier: domain experts are scarce and hard to consult, and building rule bases is difficult; today mostly absorbed into general rule-engine tools | Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| Boundary | Fits: narrow domains with inputs within design expectations; doesn't fit: inputs outside the design range (the system makes absurd errors) | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter |
| Strength | Matches the function: expert knowledge can be copied | IJCAI 1977 https://ijcai.org/proceedings/1977/231 |
| Weakness | Matches the upper limit: complexity and maintenance cost rise as the rule base grows, and inputs outside the design cause absurd errors | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter; Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| Retired | The term faded from the 1990s; maintenance cost was too high and the specialized Lisp hardware market collapsed in 1987; its rule engines became general tools | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter; Wikipedia, Expert system https://en.wikipedia.org/wiki/Expert_system |
| Open problem | How to handle endless real-world variation without hand-written rules? | Author's notes |
| Next evolution / breakthrough | Statistics and machine learning (learning rules from data without manual acquisition) (inference) | Wikipedia, AI winter https://en.wikipedia.org/wiki/AI_winter |
| Prerequisites | Symbolic AI and knowledge representation | Author's notes |
| Full content | A direction FOS explicitly rejects: "a finite set of rules cannot replace endless variation" | Author's notes |
