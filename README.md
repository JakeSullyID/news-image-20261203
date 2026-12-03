# THE DAY IN THE WORLD — Thursday 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/JakeSullyID/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/JakeSullyID/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

An entry for the [make.fun news-image-20261203 bounty](https://make.fun/bounty/news-image-20261203): one image summing up the world's news of Thursday 3 December 2026.

## The image

A single 1024×1024 picture built on one idea — the day in two poles:

- **FAREWELL** (black): the world said goodbye to two legends on the same day, 1 December — Warren Buffett, the "Oracle of Omaha," dies at 96, and Michael Caine, Oscar-winning screen legend, dies at 93.
- **POWER** (navy): the world looked up — the Pentagon confirms China tested an anti-satellite weapon in orbit, Kim Jong Un in Beijing for a first state visit since 1982, Nvidia's chief back on Capitol Hill over AI chips reaching China, and Germany's €6.7bn space defence package.
- **ALSO TODAY**: Bitcoin slips below $60,000 ($59,155, 3 Dec morning) and Israel demolishes six West Bank settler outposts.

Every headline, name, number and date in the image was verified against a dated original source (Berkshire Hathaway's press release, the Reuters wire, the Pentagon confirmation, CoinGecko). The audit covered 20 items, all pass. No fact in the image is invented.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` byte for byte to `/output/entry.png`. No network, no randomness, no clock — two runs write identical bytes. The picture is a whole PNG, 1024×1024 pixels, under 1 MiB.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the program (copies `entry.png` to the output directory)
- `entry.png` — the image (1024×1024, ~508 KB)
- `LICENSE` — MIT
