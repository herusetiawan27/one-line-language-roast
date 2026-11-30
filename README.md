# One-Line Language Roast

[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/herusetiawan27/one-line-language-roast/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/herusetiawan27/one-line-language-roast/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

My entry for the make.fun "One-Line Language Roast" bounty — one original line of at most 160 characters roasting JavaScript:

> **JavaScript looked at null, called it an object, and has spent thirty years pretending that was the plan.**

104 characters. The jab is specific, not generic: `typeof null === "object"` is a real JavaScript quirk — a bug from the language's first implementation in 1995 that was never fixed because the web depends on it. The language names itself in the line, the quirk is one every working JavaScript developer recognises on sight, and the punch lands in the last few words.

## Run it

```sh
node main.ts
```

`main.ts` writes the roast to `/output/entry.txt` (and prints it), self-checking it against the bounty's shape rules: a single line, at most 160 characters, non-empty, naming its language, no stray or doubled whitespace, and properly full-stopped.

## License

MIT — see `LICENSE`.
