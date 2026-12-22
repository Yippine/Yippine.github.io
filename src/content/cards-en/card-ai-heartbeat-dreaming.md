---
title: "Concept card: Heartbeat and dreaming (the AI tidies itself up without being asked)"
---
# Concept card: Heartbeat and dreaming (the AI tidies itself up without being asked)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | 1967: the first human heart transplant (the claim that a denervated heart keeps beating: unknown, the source page was not verified); April 2025: the "sleep-time compute" paper formalized preparing ahead while idle | Cooper 2018 https://pmc.ncbi.nlm.nih.gov/articles/PMC6062759; Lin et al. 2025 https://arxiv.org/abs/2504.13171 |
| Peak | Rising (as of 2026): after the sleep-time compute paper, preparing ahead while idle became a research and product direction, and heartbeat scheduling in agent software is still expanding (inference: not yet peaked) | Lin et al. 2025 https://arxiv.org/abs/2504.13171 |
| Predecessor | 1967: the first human heart transplant (Barnard, 1967-12-03); a denervated heart keeps beating with a rhythm that needs no brain: unknown (source page not verified); the AI heartbeat borrows the analogy of the heart's built-in timer | Cooper 2018 https://pmc.ncbi.nlm.nih.gov/articles/PMC6062759 |
| Inventor / definer | No single definer; "sleep-time compute" was proposed in a 2025 paper by Lin et al., and heartbeat borrows the analogy of the heart's pacemaker | Lin et al. 2025 https://arxiv.org/abs/2504.13171 |
| Function | Heartbeat = a timer that wakes the system at intervals; dreaming = tidying memory while idle (consolidating, pruning, sweeping, reflecting), so the next conversation benefits directly | Author's notes; Lin et al. 2025 https://arxiv.org/abs/2504.13171%EF%BC%88%E5%83%85%E6%94%AF%E6%8C%81%E3%80%8C%E9%96%92%E7%BD%AE%E6%99%82%E5%85%88%E5%82%99%E5%A5%BD%E3%80%8D%EF%BC%89 |
| Purpose | Lets a long-running AI check and tidy its memory on schedule without being asked: solves "notes pile up, duplicate, and go stale" | Author's notes; Lin et al. 2025 https://arxiv.org/abs/2504.13171%EF%BC%88%E5%83%85%E6%94%AF%E6%8C%81%E3%80%8C%E9%96%92%E7%BD%AE%E6%99%82%E5%85%88%E5%82%99%E5%A5%BD%E3%80%8D%EF%BC%89 |
| Scenario | A small program checks the number of notes every hour and wakes the AI only when too many pile up; at night the AI merges duplicate notes, marks fading ones, writes a short diary, and the next day reads the tidied notes first | Author's notes |
| Retired | Still in use (2026): heartbeats and background tidying continue, with no sign of retirement so far (inference: the need behind piling notes is still there; only the design of who decides when to tidy is evolving) | Lin et al. 2025 https://arxiv.org/abs/2504.13171 |
| Upper limit | Preparing ahead works only when later questions actually come from what was prepared; a smart heartbeat pays for a model call on every beat, and most of the money goes on beats where nothing happens | Lin et al. 2025 https://arxiv.org/abs/2504.13171; OpenClaw docs https://github.com/openclaw/openclaw/blob/2806f2b8786b104bf96e2cf39309b140b219d591/docs/gateway/heartbeat.md |
| Lower limit | Low barrier: a timer plus a small program that only looks at numbers makes a dumb heartbeat; everyone who uses AI long-term runs into piling notes | Author's notes |
| Boundary | Dreams only add, don't act outward, and don't rewrite old memory on their own; whether the tidying is right must be checked separately | Author's notes |
| Strength | Matches the lower limit and function: a dumb heartbeat costs almost nothing, so the AI can keep tidying without waking often | Author's notes |
| Weakness | Matches the upper limit: a dumb heartbeat sees only the numbers written in advance; tidying that prepares the wrong direction is wasted | Author's notes |
| Open problem | How to check whether a dream tidied correctly? Can AI improve itself? What does a too-fast heartbeat cost? | Author's notes |
| Next topic | Checking dreams, AI self-improvement, heartbeat cost | Author's notes |
| Prerequisites | The agent loop, long-term memory files, the three ways an AI is woken | Author's notes |
| Full content | Long survival = a dumb heartbeat that doesn't stop plus regular tidying; people need rest too | Author's notes |
