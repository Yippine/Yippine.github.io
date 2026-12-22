---
title: "Concept card: Quantization (how a big model fits into an ordinary computer)"
---
# Concept card: Quantization (how a big model fits into an ordinary computer)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | Neural network compression from 2015; 8-bit and 4-bit quantization of large language models matured in 2022 to 2023 | Han et al. 2015 https://arxiv.org/abs/1510.00149; Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| Predecessor | The standard practice of storing each parameter as a 32-bit floating-point number; 2015 Deep Compression chained pruning, trained quantization, and Huffman coding | Han et al. 2015 https://arxiv.org/abs/1510.00149 |
| Inventor / definer | No single inventor; in 2017 Jacob et al. proposed an inference flow using only integer arithmetic (published at CVPR 2018), and in 2022 and 2023 Dettmers et al. brought it to large language models | Jacob et al. 2017 https://arxiv.org/abs/1712.05877; CVPR 2018 https://openaccess.thecvf.com/content_cvpr_2018/html/Jacob_Quantization_and_Training_CVPR_2018_paper.html; Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| Peak | Rising (as of 2026): in 2023 4-bit quantization let a 65-billion-parameter model be fine-tuned on a single 48 GB GPU, after which local inference tools such as llama.cpp offered several 4-bit formats (inference: 4-bit is already common practice for running models locally) | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314; llama.cpp quantize https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md |
| Function | Store each parameter in fewer bits; memory shrinks roughly in proportion to the bits (32-bit to 4-bit is about eight times smaller) | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| Purpose | For people who want to run big models on laptops, phones, or a single GPU: the problem of models too large to fit in memory | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| Scenario | A laptop with 16 GB of memory wants to run a 7-billion-parameter model: at 32 bits it needs about 28 GB and won't fit; compressed to 4 bits it is about 3.5 GB and fits (with room still needed to run) | Arithmetic from the parameter count and bit width; see Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| Upper limit | 4-bit quantization lets a 65-billion-parameter model be fine-tuned on a single 48 GB GPU with quality matching 16-bit | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| Lower limit | Low barrier: converting a trained model to 8 bits roughly halves memory without losing accuracy | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| Boundary | Too few levels lose detail; a few very large outliers must be kept in high precision; beyond the weights, working space is needed; a unified lower bound across models is unknown | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| Strength | Matches the function: the same computer can hold a bigger model | Dettmers et al. 2023 https://arxiv.org/abs/2305.14314 |
| Weakness | Matches the boundary: compress too far and quality drops; you have to decide which parameters stay precise | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| Retired | Still in use (2026); no replacement or sign of retirement so far (inference: no replacement found); doesn't apply where it's compressed too far and quality is unacceptable | Dettmers et al. 2022 https://arxiv.org/abs/2208.07339 |
| Open problem | How low can it be compressed? Which parameters stay precise? What is the quality cost? | Author's notes |
| Next topic | The lower bound of quantization and the quality cost | Author's notes |
| Prerequisites | Large language models (next-word prediction), model parameters | Author's notes |
| Full content | Smaller isn't necessarily dumber; each parameter just keeps a few fewer decimals; people only remember roughly 3.1 too | Author's notes |
