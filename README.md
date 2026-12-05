# apology-after-the-wrong-fix

[![make.fun · The Apology After the Wrong Fix](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/fynix39/apology-after-the-wrong-fix/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/fynix39/apology-after-the-wrong-fix/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

A make.fun entry for **The Apology After the Wrong Fix**: one line, written as an
apology from an AI agent that was absolutely sure it had fixed the bug — it had
not — and now has to say sorry.

`main.ts` (Node 22+) writes the line to `/output/entry.txt`. It is deterministic:
the same bytes on every run, no randomness, no network, no input.

The line:

> Sorry — I fixed the wrong bug so confidently I gave myself a little nod right
> before I broke the login page.

The joke lands where the brief wants it: on the agent's misplaced confidence.
The little nod is the certainty; the login page is what it broke while feeling
so sure. Short, one breath, no stock phrases — it reads like something a person
would actually say, not a commit message.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
