---
title: "Concept card: Domain-specific language (DSL)"
---
# Concept card: Domain-specific language (DSL)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | Fowler and Parsons published "Domain-Specific Languages" in 2010; the concept is older | Fowler and Parsons, Domain-Specific Languages (book, 2010) https://www.martinfowler.com/books/dsl.html |
| Predecessor | Bentley's 1986 "little languages" idea; the special-purpose small tool languages of the Unix era | Bentley 1986, Little languages, CACM https://dl.acm.org/doi/10.1145/6424.315691 |
| Inventor / definer | Systematically organized by Martin Fowler and Rebecca Parsons; no single inventor | Fowler and Parsons, Domain-Specific Languages (book, 2010) https://www.martinfowler.com/books/dsl.html |
| Peak | The exact peak is unknown; Fowler points out DSLs are very common in computing (such as CSS, regular expressions, SQL) | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| Function | A small language with limited expressiveness focused on one domain, so things in that domain can be written short and clear | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html; Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| Purpose | For one class of problems, describe the need in a language close to that problem, then interpret it or generate code | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| Scenario | Regular expressions and CSS are common DSL examples; an internal DSL is written inside a host language with the feel of its own language (fluent interface), while an external DSL has custom syntax and its own parser | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| Upper limit | Expressiveness is deliberately limited: it can't solve problems outside its domain; each DSL also needs its own design, maintenance, and tooling cost, and users must learn a new language | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| Lower limit | The barrier depends on the DSL: an internal DSL only needs the host language; an external DSL requires learning new syntax; regex and CSS turn up every day | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| Boundary | Fits: a clearly bounded problem domain focused on one class of problems; doesn't fit: solving problems outside the domain | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| Strength | Matches the function: short and clear | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| Weakness | Matches the upper limit: things outside the domain can't be written, and design, maintenance, and tooling cost are on you | Wikipedia, Domain-specific language https://en.wikipedia.org/wiki/Domain-specific_language |
| Retired | Still in use (2026); no sign of being replaced | Martin Fowler, Domain-Specific Languages https://www.martinfowler.com/dsl.html |
| Open problem | With too many DSLs, how do they interoperate and evolve? | Author's notes |
| Next evolution / breakthrough | Natural language or structured text as a DSL, with AI as the interpreter | Author's notes |
| Prerequisites | Grammars and parsers (see the [generative grammar card](/en/cards/card-tech-generative-grammar/)) | Author's notes |
| Full content | The FOS formula style can be seen as a specification DSL written for AI to read | Author's notes |
