[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1) [![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/syarifuddin14okt-svg/make-fun-phone-battery-01/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard) [![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/syarifuddin14okt-svg/make-fun-phone-battery-01/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

# What Your Phone Battery Really Thinks of You

> 3% left. You've refreshed the delivery map 31 times. The rider isn't powered by optimism.

## Why

One ordinary, recognisable habit does all the work: compulsively refreshing a delivery map. The first draft used a semicolon and an extra "your"; the revision cuts that word and splits the line into three deadpan beats, so the verdict lands harder. At 15 words and 89 characters, it stays well inside the limit.

## Run

Requires Node 22 or later.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-battery node main.ts
cat /tmp/out-battery/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`. It validates that the entry is a single line of 1–200 characters and at most 25 words before writing, then logs the line with its word and character counts.

## License

MIT — see [LICENSE](LICENSE).
