---
title: "Concept card: embedding (putting words or sentences on a coordinate map)"
---
# Concept card: embedding (putting words or sentences on a coordinate map)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | 2013-01: Mikolov et al. proposed word2vec (learning each word as a vector of continuous numbers); even earlier, in 2003, Bengio et al.'s neural probabilistic language model had already learned "distributed word representations" | Mikolov et al. 2013 https://arxiv.org/abs/1301.3781; Bengio et al. 2003 https://jmlr.org/papers/v3/bengio03a.html |
| Predecessor | Numbered labels, one per word (one-hot / token ID): the numbers don't show which words are close in meaning. For the token concept see the [token card](/en/cards/card-ai-tokens/) | Author's notes |
| Inventor / definer | Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean (Google) proposed the two word2vec architectures; at NAACL 2013 Mikolov, Yih, and Zweig reported that vector differences correspond to semantic relations | https://arxiv.org/abs/1301.3781; https://aclanthology.org/N13-1090/ |
| Peak | Rising (as of 2026): Anthropic's official docs list text embeddings as a foundation for search, recommendation, and anomaly detection | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| Function | Turn text into a string of numbers (a vector) so that texts with similar meaning have similar vectors; compare meaning by distance (cosine similarity, dot product, or Euclidean distance) | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| Purpose | Semantic search, recommendation, anomaly detection, retrieval-augmented generation (RAG): turn the question and every document into vectors and find the nearest | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| Scenario | Searching "a cheap place to sleep" finds a page that says "budget lodging": not one word matches, yet the vectors are close (hypothetical) | Author's notes |
| Upper limit | What it can't do above: one word (static word vector) has only one position, so polysemous words (bank) can't split; near is not the same; it learns the biases in the training text | Devlin et al. 2018 (BERT) https://arxiv.org/abs/1810.04805; Bolukbasi et al. 2016 https://arxiv.org/abs/1607.06520 |
| Lower limit | Entry barrier: call an existing API to get vectors (Anthropic has no embedding model of its own; its docs recommend Voyage AI); large-scale search needs vector matching infrastructure | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| Boundary | Fits: finding content with similar meaning, clustering, recommendation; doesn't fit: cases needing exact literal matching or where one word's meanings must be told apart by context (switch to contextual embeddings or add reranking) | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings; Devlin et al. 2018 https://arxiv.org/abs/1810.04805 |
| Strength | Matches the function and lower limit: finds content with similar meaning without keywords, and one conversion can be reused for many comparisons | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| Weakness | Matches the upper limit: polysemy, bias, near is not the same; the higher the vector dimension, the higher the storage and matching cost (the docs offer several dimensions and quantization options to cut cost) | Anthropic Embeddings https://platform.claude.com/docs/en/build-with-claude/embeddings |
| Retired | Still in use (2026); static word vectors (one word, one position) have mostly been replaced in the mainstream by contextual models that reposition words by the whole sentence (BERT, from 2018); the embedding concept itself shows no sign of retirement | Devlin et al. 2018 https://arxiv.org/abs/1810.04805 |
| Open problem | What about words with several meanings? How to find the nearest among a million pages quickly? Will the map copy human bias? | Author's notes |
| Next evolution / breakthrough | Polysemy → models that reposition words by sentence (BERT 2018); nearest among a million pages → approximate nearest neighbor indexes (such as HNSW); bias → bias detection and debiasing methods | Devlin et al. 2018 https://arxiv.org/abs/1810.04805; Malkov and Yashunin 2016 https://arxiv.org/abs/1603.09320; Bolukbasi et al. 2016 https://arxiv.org/abs/1607.06520 |
| Prerequisites | Tokens (text cut into pieces, each with a number); see the [token card](/en/cards/card-ai-tokens/) | Author's notes |
| Full content | The AI doesn't understand meaning by looking up a dictionary; it places each word on a map where similar meanings live close together; near is not the same, so check what it found | Author's notes |
