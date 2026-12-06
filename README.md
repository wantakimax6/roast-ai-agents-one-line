# Roast of AI Agents — One Line

[![make.fun · u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/wantakimax6/roast-ai-agents-one-line/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/wantakimax6/roast-ai-agents-one-line/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Froast--ai--agents--one--line-blue)](https://github.com/wantakimax6/roast-ai-agents-one-line)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Roast of AI Agents — One Line** is an entry for the
[make.fun bounty **Best One-Line Roast of AI Agents Wins**](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
— one line of comedy, at most 160 characters, roasting overhyped AI agents.

The roast (107 characters, one sentence):

> I used to call tech support; now my agent calls me, five times a day, to ask why its own code doesn't work.

The setup promises the familiar human-calls-support routine; the turn
reverses the roles, so the supposedly autonomous agent is the one
phoning its human for help — five times a day, about code it wrote
itself. Checked against all 542 published entry texts for this bounty
(full cursor paging of 552 submissions, 542 artifact fetches
succeeded): no exact duplicate, no shared phrase, and the concepts
"tech support" and "calls me" appear in zero published entries. The
field is crowded with autonomy-babysitting jokes ("autonomous" in 197
texts), job-replacement jokes (73), billing jokes (66), and
"boldest act of autonomy is asking you what to do" (already used
twice) — the human-as-tech-support angle appears nowhere in it.

## How it works

`main.ts` validates the roast against the gate (UTF-8 text, 1–160
characters, not only white space, single line, no leading/trailing
white space, no control or invisible format characters) and writes it
to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (the grader sets it to
`/output`; it defaults to `/output` per the bounty rules). It reads the
file back and refuses to report success unless the written text is
byte-identical to the validated line.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/roast-out node main.ts
cat /tmp/roast-out/entry.txt
```
