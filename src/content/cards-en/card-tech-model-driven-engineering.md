---
title: "Concept card: Model-driven engineering"
---
# Concept card: Model-driven engineering

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | 2001: OMG proposed Model Driven Architecture (MDA); the mainstream then was UML and object orientation | OMG, MDA specifications https://www.omg.org/mda/specs.htm |
| Predecessor | UML and CASE tools; MDA requires models to be transformed into programs, not just used as sketches. UML was adopted by OMG in 1997 | OMG, MDA executive overview https://www.omg.org/mda/executive_overview.htm; Wikipedia, Unified Modeling Language https://en.wikipedia.org/wiki/Unified_Modeling_Language |
| Inventor / definer | The MDA drafting team of the Object Management Group (OMG) Architecture Board | OMG, MDA specifications https://www.omg.org/mda/specs.htm |
| Peak | The 2000s, when UML / MOF / CWM specifications ran in parallel; the exact peak year is unknown | OMG, MDA specifications https://www.omg.org/mda/specs.htm |
| Function | Take a platform-independent model (PIM) as the master and generate platform-specific models (PSM) and code through model transformation; MDA builds on standards such as UML, MOF, XMI, and CWM | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Purpose | Keeps computational design from being tied to a specific technology: the PIM depends on no platform, and platform details are left to the PSM | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Scenario | Build a PIM first, then add platform details through model transformation (OMG's standard transformation language is QVT) and produce implementations for each platform | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Upper limit | MDA leans toward generating code forward from models, and changes on the implementation side are hard to bring back to the model; hence "pragmatic MDA" combined with round-trip engineering | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Lower limit | High barrier: you need UML, MOF, and a transformation toolchain first; rarely met in everyday development | Author's notes |
| Boundary | Fits: systems with a fixed domain that can be transformed in bulk; doesn't fit: fast-changing requirements where code details dominate behavior | Author's notes |
| Strength | Matches the function: models aren't tied to a specific technology | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Weakness | Matches the upper limit: when the implementation changes, the model doesn't easily follow, and model and code easily diverge | Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Retired | OMG adopted MDA Guide 2.0 in 2014; its use in 2026 and what replaced it for general development are unknown | OMG, MDA specifications https://www.omg.org/mda/specs.htm; Wikipedia, Model-driven architecture https://en.wikipedia.org/wiki/Model-driven_architecture |
| Open problem | How to keep the model automatically consistent with the code? | Author's notes |
| Next evolution / breakthrough | Low-code / platform tools and textual specifications; in the AI era, structured text as the master instead | Author's notes |
| Prerequisites | UML and object-oriented analysis | Wikipedia, Unified Modeling Language https://en.wikipedia.org/wiki/Unified_Modeling_Language |
| Full content | The third road the FOS author tried in 2025 (diagrams as the master), which "exploded" as the system grew | Author's notes |
