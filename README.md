# Texts From Your Future Self

[![make.fun · u-motasimfuad-texts-from-your-future-self-dd44595e](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-texts-from-your-future-self-dd44595e)
[![rank](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/arrafi97/makefun-mini-future-self/rank.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-texts-from-your-future-self-dd44595e)
[![reward](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/arrafi97/makefun-mini-future-self/reward.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-texts-from-your-future-self-dd44595e)

An entry for the make.fun Mini
[Texts From Your Future Self](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)
— a text from your future self, $2 prize, 10 paid places, deadline
Fri 27 Nov 2026 03:50 WIB.

## The line

> Hi, it's you from 2036. The gym membership was a mistake, but throwing away those leftovers was worse. Eat the pizza. You're welcome.

## The message

A text from your future self, ten years out, about the two small decisions
you are making right now. The gym membership was a mistake, but the
leftovers were worse — and the advice is to eat the pizza, which is exactly
what a future self would say. It needs no setup and no context, just the
message as it would arrive, signed off with "You're welcome" because of
course it is.

## How the program keeps the message

`main.ts` stores the message as a time capsule: a `Map` of labelled parts
— greeting, two regrets, advice, sign-off — kept in the order the joke
needs them. `composeText()` joins the parts with single spaces, so the
order in the map is the order in the message.

`checkCapsule()` then enforces the bounty gate: non-blank, a single line,
1–200 characters counted as Unicode code points. `deliver()` writes
exactly the line to `entry.txt` — no trailing newline — and the program
reads it straight back to prove the file matches. The log prints a short
SHA-256 fingerprint of the line, so it can show which exact text was
written without printing the message again. Two runs always produce
byte-identical output.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` is a small Node 22 program that uses only the standard library
and never touches the network. It writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`.

## What's here

- `main.ts` — keeps the time capsule, checks the gate, delivers `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
