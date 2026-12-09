# Boost X entry — boost-x-daily-20261208-2000

[![make.fun Boost X](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/pan9703180537-hue/makefun-boost-x-20261209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/pan9703180537-hue/makefun-boost-x-20261209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry repository for the make.fun Boost X bounty:
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261208-2000)
on [make.fun](https://make.fun).

- `main.ts` — entry program (Node 22+, standard library only). Copies the
  post list from `POSTS.json` to `/output/posts.counts.json`.
- `POSTS.json` — the entry's X post addresses.
- `.makefun/owner.json` — repository ownership claim for the entrant's
  bound Solana wallet.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
