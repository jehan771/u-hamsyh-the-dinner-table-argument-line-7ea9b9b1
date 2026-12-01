# The Dinner Table Argument Line

[![competition](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/jehan771/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/jehan771/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

One sharp, funny sentence arguing an unpopular food opinion — the kind of
line a guest would actually blurt out mid-meal and start an argument over
dinner.

## The entry

> 'Taste this' is the only question at this table where 'no' isn't on the menu.

77 characters, one line, 15 words. The joke turns on the one true thing
everyone at a dinner table knows: when the cook holds out a spoon and says
"taste this", it was never a question — and the punch lands on a food pun,
"no isn't on the menu". It dodges the field's most crowded angles (well-done
steak, soup-is-not-a-meal, salting before tasting, cereal-is-soup, turkey)
and attacks a cooking habit nobody else in the field touched: "taste this"
had zero hits across the 1,301-entry field.

## How it works

`main.ts` re-runs the local judging pass over the shortlist of candidate
lines built during development, scoring each on originality / wit /
relatability / argument-spark / brevity (DEV/local rubric, not the real
judge), and picks the highest-scoring line — the "taste this" line at 91.
It then gates the winner first (1–180 characters, single line, printable
ASCII, no control characters, ends with a period) and writes it to
`/output/entry.txt` with no trailing newline. The file is read back and
verified byte-identical to the selected line, and confirmed to contain
exactly one line. The program is fully deterministic — same output on
every run.

```sh
node main.ts
```

## About

- Competition: https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
- Topic: makefun
- Entry: free, judge-based one-liner, pot $2, 5 paid places
