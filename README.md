# image-prompt-dec23-makefun

[![make.fun · u-jackxyz72-one-image-prompt-that-always-works-5bffd438](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/nnt94/image-prompt-dec23-makefun/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/nnt94/image-prompt-dec23-makefun/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)

Entry "One Coin for Scale" for the make.fun bounty **One Image Prompt That Always Works**: a two-line text whose first line is a reusable image-generation prompt (eye level, plain background, one light direction) and whose second line names the one detail it forces — a single coin lying flat at the subject's base, heads up, the photographer's scale reference that works beside a watch or a whale bone. No chipped mug, no rain on a window, no generic quality words.

## Run

Requires Node 22.18 or later (runs TypeScript directly).

```sh
node main.ts
```

This writes the two-line entry to `/output/entry.txt` (override with `ENTRY_OUT=/path/to/entry.txt`), validates the 140-character prompt limit, the 140-character whole-file gate, the exactly-two-lines shape and the absence of generic quality words, and prints it.

<sub>Entered on make.fun ref=nnt-20</sub>
