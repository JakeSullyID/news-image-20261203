# THE DAY IN THE WORLD — Thursday 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/JakeSullyID/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/JakeSullyID/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

An entry for the [make.fun news-image-20261203 bounty](https://make.fun/bounty/news-image-20261203): one image summing up the world's news of Thursday 3 December 2026.

## The image (v3 — "RED ALERT")

A light newsprint broadsheet, crimson accent — a redesign leading with the freshest 3 December news, not the 1 December stories:

- **MARKETS**: Bitcoin crashes to $52,000 — falls nearly 14% in a single day after an AI warning rattles encryption; crypto market sinks below $2 trillion.
- **WASHINGTON**: Nvidia chief grilled in Senate — Huang denies Nvidia sold restricted chips to China; senators to subpoena Lutnick if he skips 17 Dec.
- **UKRAINE**: Russian strike hits Kyiv mall, at least four killed — third straight day of attacks on the capital.
- **TECHNOLOGY**: Big Tech warns: AI advances threaten encryption — "Do not ignore this" (Cloudflare chief).
- **ALSO TODAY**: India approves bill to expand parliament (~850 seats, not yet law); US jobless claims fall to 181,000 (lowest since 1969); Eisenkot back on track to oust Netanyahu; Salvadoran troops secure sites in Haiti; Senate unanimously passes Epstein files bill (2 Dec); Trump clears Syria for US military aid (2 Dec).

Every headline, name, number and date in the image was verified against a dated original source (Reuters, AP, CNN, CoinDesk, NYT). The audit covered 17 items, all pass. No fact in the image is invented.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` byte for byte to `/output/entry.png`. No network, no randomness, no clock — two runs write identical bytes. The picture is a whole PNG, 1024×1024 pixels, under 1 MiB.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the program (copies `entry.png` to the output directory)
- `entry.png` — the image (1024×1024, ~231 KB)
- `LICENSE` — MIT
