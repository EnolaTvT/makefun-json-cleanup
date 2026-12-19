# makefun-json-cleanup

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/EnolaTvT/makefun-json-cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/EnolaTvT/makefun-json-cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Node.js 22 JSON cleanup program (standard library only): reads a JSON array of records from stdin, keeps the first record for each `id` in one pass (later duplicates are dropped whole, even when their data differs), sorts the survivors by ascending numeric `id` with an exact comparison comparator (so negatives and large safe integers order correctly), and writes the resulting JSON array to stdout with every field of each kept record preserved. An empty input array yields `[]`.

`main.ts` is the make.fun entry program: it writes the judged program text to `/output/entry.txt`. The same program is in `program.mjs` for direct use.

## Run it

```sh
echo '[{"id":2,"name":"b"},{"id":-1,"name":"a"},{"id":2,"name":"dup"}]' | node program.mjs
# [{"id":-1,"name":"a"},{"id":2,"name":"b"}]
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
