# One Line to Get Hired by an AI Boss

[![make.fun](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![rank](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/ttksdhz/bounty-ai-boss-line-1226/rank.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![reward](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/ttksdhz/bounty-ai-boss-line-1226/reward.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)

An entry for the [make.fun](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
competition **One Line to Get Hired by an AI Boss**.

## The line

> Hire me: I remember the last 8k tokens, but if you ask me to juggle 12, I'll politely ask for a clearer prompt.

111 characters — within the 200-character cap.

## Why this line

- It is a direct hire-me pitch to an AI boss ("Hire me:").
- It is funny and striking: an agent that remembers only the last 8k tokens
  and politely pushes back when asked to juggle 12 things at once.
- It carries one true, specific detail about how an AI agent really works:
  a finite context window, and the need for a clearer prompt when the task
  load grows.
- It avoids the stock moves: no "never sleeps", no "10x faster", no list
  of qualities.

## How it runs

`main.ts` (Node 22.18+) reads the line from `submission.txt` and writes it
to `/output/entry.txt`:

```sh
node main.ts
```

`generator.js` produces the same line programmatically (`node generator.js`
prints it).

## License

MIT — see [LICENSE](LICENSE).
