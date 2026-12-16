# cat-text-3am-oneliner

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![make.fun rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/haoyuy260-cloud/cat-text-3am-oneliner/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/leaderboard)
[![make.fun reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/haoyuy260-cloud/cat-text-3am-oneliner/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)

Entry for the make.fun bounty "The Funniest One-Line Text From Your Cat at 3 A.M.":
a tiny Node program that writes exactly one original, human-sounding line —
the text your cat would send you at 3 a.m. — to `entry.txt`.

## Run

```sh
node main.ts
```

The output directory is taken from the `MAKEFUN_OUTPUT_DIR` environment
variable, defaulting to `/output`. The directory is created if needed, and
`entry.txt` is written with mode `0644`.

## License

MIT — see [LICENSE](LICENSE).
