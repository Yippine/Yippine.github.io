---
title: "Concept card: Traffic lights for the GPU (check how much video memory is left before starting, queue and release)"
---
# Concept card: Traffic lights for the GPU (check how much video memory is left before starting, queue and release)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Period | The concept comes from the semaphore of the 1960s; it became an everyday problem only once big AI jobs began sharing one GPU | Dijkstra, Cooperating sequential processes (EWD123) https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html; Wikipedia, Semaphore (programming) https://en.wikipedia.org/wiki/Semaphore_(programming) |
| Predecessor | Several processes grabbing the same resource with no coordination trample each other | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html |
| Inventor / definer | Semaphores were described by Dijkstra (P / V operations); the red-yellow-green light is the setting of the author's own scheduler, not an industry standard | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html; Author's notes |
| Peak | Since semaphores were proposed in the 1960s they have long been a basic operating-system tool; demand for scheduling several AI jobs on one GPU is rising (inference: parallel work on one machine is becoming more common and has not peaked) | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html; Wikipedia, Semaphore (programming) https://en.wikipedia.org/wiki/Semaphore_(programming); Author's notes |
| Function | Check how much video memory is left before starting: green lets it through, yellow queues new jobs, red starts nothing new, so two big jobs don't start together and blow up | Author's notes; PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html |
| Purpose | For people running several big AI jobs on one computer: avoid two jobs filling the video memory at once and freezing the machine | PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html; Author's notes |
| Scenario | An image generator and a transcription tool start at once: 16 GB of video memory can't hold both big jobs, the light turns yellow, the second waits in line, and nothing crashes (hypothetical) | Author's notes |
| Upper limit | There is only one pool of video memory; however powerful the computer, two big jobs that don't fit together will fail, and scheduling can't save a single job that alone exceeds the whole card | PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html |
| Lower limit | Entry barrier: just check "how much video memory is left" and set a threshold; almost anyone running several AI jobs day to day will run into this | PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html; Author's notes |
| Boundary | Applies to one card shared on one machine; other computers, drivers, and operating systems may behave differently, and the thresholds are local settings | Author's notes |
| Strength | Matches the lower limit: the rule is simple and cheaper than buying hardware | Author's notes |
| Weakness | Matches the upper limit: queuing makes urgent jobs wait; the rule only controls admission and doesn't make a single job smaller | Author's notes |
| Retired | Semaphores are still in use (2026); no replacement or sign of retirement so far (inference: no replacement found); scheduling is useless when a single job alone exceeds the whole card | Dijkstra EWD123 https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html; PyTorch FAQ https://docs.pytorch.org/docs/stable/notes/faq.html |
| Open problem | Who decides who stops first? What if the red light never goes off? Can two jobs share one table? | Author's notes |
| Next topic | Priority order, handling a long red light, sharing video memory | Author's notes |
| Prerequisites | Why big models eat video memory (see the [quantization card](/en/cards/card-ai-quantization/)), what the AI does when nobody is talking | Author's notes |
| Full content | Two cooks at one table: somebody has to say "wait a moment" | Author's notes |
