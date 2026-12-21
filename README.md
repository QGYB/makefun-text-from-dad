# Text From Dad

[![make.fun · u-ikancesi-text-from-dad-3289d175](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175)
[![rank](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/QGYB/makefun-text-from-dad/rank.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175)
[![reward](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/QGYB/makefun-text-from-dad/reward.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175)

An entry for the make.fun "Text From Dad" bounty. The whole entry is one text message:

> Saw you on TV behind the dugout. Glad that migraine cleared up.

That is 63 characters, well inside the 160 limit.

## Run it

Requires Node 22.18 or newer (it runs the TypeScript file directly) and has no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (or `/output` if the variable is unset) as UTF-8 with no trailing newline. The output directory is created if it does not exist. The program throws if the line is empty, longer than 160 Unicode code points, or contains a line break.

## Why this line works

The kid clearly called in with a migraine. Dad spotted them on TV behind the dugout, and the flat "Glad that migraine cleared up" says everything without raising its voice.

The specific dugout detail and the deadpan final beat make it sound like a real dad text rather than a caption.

It was selected by a local pairwise tournament against the published judge brief.

## Checked before shipping

The program was run twice into different output directories. Both `entry.txt` files were byte-identical at 63 bytes with no trailing newline, and the line is within the 160-character gate.

## License

MIT. See [LICENSE](LICENSE).
