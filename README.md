# pillow-midnight-text

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/cy3329520/pillow-midnight-text/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/cy3329520/pillow-midnight-text/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

Entry for the make.fun bounty **Your Pillow Texts You at Midnight**: one short funny line: the midnight text your pillow sends the person sleeping on it, ending with a period,
written by `main.ts` (Node 22, standard library only) to `entry.txt` in
the output directory. The text is a fixed constant, so every run is
byte-identical:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

MIT licensed.
