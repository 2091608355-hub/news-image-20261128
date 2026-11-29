[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/2091608355-hub/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/2091608355-hub/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

# World News — Saturday 28 November 2026

One image summing up 28 November 2026, made for the make.fun bounty
[Sum up 28 November's world news in one image](https://make.fun/bounty/news-image-20261128).

## The six stories

1. **US–Iran, Gulf** — US forces disable the Palau-flagged Pacific Archer as it tries to breach the Iran blockade; two tankers burn near the Strait of Hormuz.
2. **Ukraine** — 162 drones overnight hit Dnipro, Bila Tserkva and Kremenchuk; 7 dead in Nizhyn; Zelensky presses Washington over Putin.
3. **Israel** — Netanyahu offers a rotation unity government, with rival Eisenkot serving first.
4. **Taiwan** — Local elections held as China flies warplanes near the island.
5. **Afghanistan** — A school blast in Kunar kills 7 and injures 97.
6. **Markets & tech** — Black Friday online sales hit a record $13.1bn (+11%); OpenAI sues Apple over trade secrets.

Sources: Reuters, AP, The Hindu, Dawn, Straits Times. All events are from 28 November 2026.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` — the 1024×1024 picture in this repo — to the output folder, after checking it is a real PNG under 1 MiB and within 1024×1024.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The output is `out/entry.png`, byte-identical to `entry.png`.
