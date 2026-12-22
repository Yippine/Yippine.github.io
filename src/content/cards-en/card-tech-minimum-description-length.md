---
title: "Concept card: Minimum description length and Kolmogorov complexity"
---
# Concept card: Minimum description length and Kolmogorov complexity

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | Kolmogorov 1965 (Problems of Information Transmission); Rissanen 1978 (Automatica); the mainstream then was probabilistic information theory | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68; Rissanen 1978 https://doi.org/10.1016/0005-1098(78)90005-5 |
| Predecessor | Shannon's probabilistic measure of information; Kolmogorov instead measured a single object by the "length of its shortest program" | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68 |
| Inventor / definer | Andrey Kolmogorov (1965, algorithmic information; Solomonoff 1960 and Chaitin 1966–69 independently proposed similar concepts); Jorma Rissanen (1978, the MDL principle) | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68; Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity; Rissanen 1978 https://doi.org/10.1016/0005-1098(78)90005-5 |
| Peak | It has kept developing since 1978; the 2019 review by Grünwald and Roos covers the main advances since 2007; the exact peak year is unknown | Grunwald and Roos 2019, Minimum description length revisited https://arxiv.org/abs/1908.08484 |
| Function | The complexity of a piece of data = the shortest program that generates it; MDL takes the model with the smallest "model length plus encoded data length" as the best | Kolmogorov 1965 https://www.mathnet.ru/eng/ppi68; Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity; Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| Purpose | Prefer simpler models in model selection: extra complexity must buy enough compression to be worth it | Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| Scenario | Comparing polynomial degrees: encode each degree and choose the one with the shortest total description length | Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| Upper limit | Kolmogorov complexity is uncomputable and can only be approximated; MDL results vary with the chosen description language and encoding, especially for short sequences | Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity; Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| Lower limit | High barrier: requires information theory and coding; but anyone can grasp the intuition that "shorter rules are better", and meets it daily in the form of compression | Author's notes |
| Boundary | Fits: data with regularities where a model must be chosen; doesn't fit: needing the exact shortest program (uncomputable) or pure random data (inference) | Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity; Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| Strength | Matches the function: quantifies "having learned the regularity" as compression | Wikipedia, Minimum description length https://en.wikipedia.org/wiki/Minimum_description_length |
| Weakness | Matches the upper limit: the shortest program is uncomputable, so practice must settle for less | Wikipedia, Kolmogorov complexity https://en.wikipedia.org/wiki/Kolmogorov_complexity |
| Retired | A full review still appeared in 2019; its use in 2026 and whether it has been replaced are unknown | Grunwald and Roos 2019, Minimum description length revisited https://arxiv.org/abs/1908.08484 |
| Open problem | How to approximate the "shortest generating rules" while humans and AI can still read them? | Author's notes |
| Next evolution / breakthrough | Practical compressed representations (formulas, grammars, program-like specifications) as approximations of the shortest generating rules | Author's notes |
| Prerequisites | Probability and information theory (Shannon) | Shannon 1948, A mathematical theory of communication, Bell System Technical Journal 27 https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication |
| Full content | The theoretical counterpart of FOS formula compression: keep only the minimal generating rules | Author's notes |
