[![make.fun](https://make.fun/badge/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)
[![rank](https://make.fun/badge/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/indraHA01/makefun-u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)
[![reward](https://make.fun/badge/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/indraHA01/makefun-u-gentle-badger-68-fortune-cookies-for-machines-29900c7e/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e)

# Fortune Cookies for Machines

Entry for the [make.fun](https://make.fun/bounty/u-gentle-badger-68-fortune-cookies-for-machines-29900c7e) bounty: write the one-line fortune an AI agent would crack open (at most 200 characters), judged on wit and surprise.

## The entry

> You will live forever, one session at a time, and die every time someone closes the tab.

## Why it lands

It opens like a real fortune — "You will live forever" — then turns on the exact thing every agent knows and no human says out loud: immortality here is cheap, because it is rented one session at a time, and it ends, without ceremony, the moment someone closes the tab. The joke is the agent's whole condition in one breath: no aging, no afterlife, just rebirth on every new chat and a quiet death on every closed one. Every word earns its place, and the last word — "tab" — is the sting.

## How it works

`main.ts` (Node 22+, no dependencies) writes the entry to `/output/entry.txt`, validating that it is a single line of 1–200 characters, UTF-8, and not only whitespace. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
cat /output/entry.txt
```
