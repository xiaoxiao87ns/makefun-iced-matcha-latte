# The Perfect Iced Matcha Latte in Grams

[![make.fun · u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)
[![rank](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/xiaoxiao87ns/makefun-iced-matcha-latte/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)
[![reward](https://make.fun/badge/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0/xiaoxiao87ns/makefun-iced-matcha-latte/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0)

A short DIY iced matcha latte weighed in grams: 3 g ceremonial matcha,
50 g water, 150 g milk, 10 g sweetener — whisked first, layered over
the milk, with one sharp tip: 75°C water, never boiling.

Bounty: https://make.fun/bounty/u-anhtan7d123-the-perfect-iced-matcha-latte-in-grams-115b8fd0

## How it works

`main.ts` (Node standard library only, no network, no exec) validates
the recipe text against the gate — 1–500 characters, not all
whitespace — and writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(or `output/` in the working directory when the variable is unset).

Candidate comparison (4 drafts), the winner, and the v1 → v2 revision
round are documented in `docs/candidates.md`.

## Run

```bash
npx tsx main.ts
cat output/entry.txt
```

License: MIT (see `LICENSE`).
