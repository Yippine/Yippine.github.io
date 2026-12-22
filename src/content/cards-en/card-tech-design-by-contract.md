---
title: "Concept card: Design by contract and machine-readable specifications"
---
# Concept card: Design by contract and machine-readable specifications

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | From about 1986 (proposed when Meyer designed Eiffel); the mainstream then was the rise of object orientation. Wikipedia records a 1986 technical report TR-EI-12/CO, whose original was not obtained; the original source that can be consulted is a 1992 article | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf; Wikipedia, Design by contract https://en.wikipedia.org/wiki/Design_by_contract |
| Predecessor | Hoare's 1969 axiomatic method (pre / post conditions); Meyer turned it into contracts built into a language | Hoare 1969, An axiomatic basis for computer programming https://dl.acm.org/doi/10.1145/363235.363259; Wikipedia, Hoare logic https://en.wikipedia.org/wiki/Hoare_logic |
| Inventor / definer | Bertrand Meyer, proposed together with the Eiffel language | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| Peak | 1990s to today; the machine-readable version turned in 2015 when SmartBear donated the Swagger specification and the OpenAPI Initiative was founded | Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification |
| Function | Write preconditions, postconditions, and invariants in a program as executable contracts | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| Purpose | Makes caller and implementer state their responsibilities clearly so errors are caught at the boundary | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| Scenario | Eiffel routines declare require / ensure; today APIs describe requests and responses with OpenAPI or JSON Schema | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf; Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification; JSON Schema https://json-schema.org/specification-links |
| Upper limit | Contracts can only express checkable conditions; as systems grow the number of contracts explodes and contradictions between them are hard to detect automatically | Author's notes |
| Lower limit | Medium barrier: you must learn to write behavior as assertions and need toolchain support; schemas at the API layer are everywhere in daily work | Author's notes |
| Boundary | Fits: modules and APIs with clear interfaces and conditionable behavior; doesn't fit: vague intent and experience-based judgment rules | Author's notes |
| Strength | Matches the function: clear responsibilities and early error catching | Meyer 1992, Applying Design by Contract https://www.kth.se/social/files/59526bfb56be5b4f17000807/meyer-92-contracts.pdf |
| Weakness | Matches the upper limit: the number of contracts swells with the system and maintenance cost rises | Author's notes |
| Retired | Still in use (2026); the Eiffel language itself is niche, but the contract concept lives on in OpenAPI and JSON Schema | Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification; JSON Schema https://json-schema.org/specification-links |
| Open problem | How can contracts stay short as a system grows? | Author's notes |
| Next evolution / breakthrough | Machine-readable specifications: the Swagger specification was donated by SmartBear in 2015 and developed by the OpenAPI Initiative; JSON Schema has developed as IETF drafts since 2009 | Wikipedia, OpenAPI Specification https://en.wikipedia.org/wiki/OpenAPI_Specification; JSON Schema https://json-schema.org/specification-links |
| Prerequisites | Hoare logic (pre / post conditions) | Hoare 1969, An axiomatic basis for computer programming https://dl.acm.org/doi/10.1145/363235.363259; Wikipedia, Hoare logic https://en.wikipedia.org/wiki/Hoare_logic |
| Full content | The fourth road the FOS author tried in 2025 (contracts), which "exploded" as the system grew | Author's notes |
