# Boost X entry — boost-x-daily-20261208-2000

Entry repository for the make.fun Boost X bounty
(https://make.fun/bounty/boost-x-daily-20261208-2000).

- `main.ts` — entry program (Node 22+, standard library only). Copies the
  post list from `POSTS.json` to `/output/posts.counts.json`.
- `POSTS.json` — the entry's X post addresses.
- `.makefun/owner.json` — repository ownership claim for the entrant's
  bound Solana wallet.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
