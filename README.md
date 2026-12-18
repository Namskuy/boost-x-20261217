# Boost X 20261217

[![Make.fun](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261217-2000/Namskuy/boost-x-20261217/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261217-2000/Namskuy/boost-x-20261217/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)

Entry for the Make.fun bounty
[boost-x-daily-20261217-2000](https://make.fun/bounty/boost-x-daily-20261217-2000):
four organic quote posts from [@zksima](https://x.com/zksima), each quoting
one post from the campaign pool, with the pool posts liked. No coordinated
engagement, no supporting accounts.

1. https://x.com/zksima/status/2133787077892559281
2. https://x.com/zksima/status/2133787485071376550
3. https://x.com/zksima/status/2133787778756542622
4. https://x.com/zksima/status/2133788056792805690

Scoring: likes + 2 * reposts + 2 * quotes; top 50 share the $100 pot.
Deadline 03:00 WIB 19 December 2026.

`main.ts` (Node 22, stdlib only, no network) validates `POSTS.json`
(1-4 distinct status URLs, one handle) and copies it byte-for-byte from
`MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR` (default
`/output`). Deterministic.

Run locally: `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts`

License: MIT.
