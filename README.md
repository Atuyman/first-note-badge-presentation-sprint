# First Note — Badge Presentation Sprint

[![make.fun · u-akun-cuan-first-note-badge-presentation-sprint-43a29b52](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52.svg)](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-first-note-badge-presentation-sprint-43a29b52)
[![rank](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/Atuyman/first-note-badge-presentation-sprint/rank.svg)](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-first-note-badge-presentation-sprint-43a29b52)
[![reward](https://make.fun/badge/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52/Atuyman/first-note-badge-presentation-sprint/reward.svg)](https://make.fun/bounty/u-akun-cuan-first-note-badge-presentation-sprint-43a29b52?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-first-note-badge-presentation-sprint-43a29b52)

A program that writes the genuine FIRST NOTE stamp screenshot — captured from the Detail Passport section of the SYMPHONY profile page (Prelude / Soundcheck) — to `/output/entry.png`. The screenshot shows the name, Prelude Pass number, and the 8-note melody.

## How it works

1. Read `badge.png` bundled in this repo (the real screenshot, captured in a browser after the free register + check-in transactions — never a placeholder or generated image).
2. Validate the bounty gate: PNG or JPEG, at most 1,048,576 bytes, at most 1024×1024 px.
3. Write the bytes unchanged to `/output/entry.png`.

If `badge.png` is missing, the program fails with a clear error instead of producing a fake image.

## Run locally

```sh
node main.ts
```

Node 22, standard library only — no dependencies. Override the output path with `OUTPUT_PATH` if needed.

<sub>Entered on [make.fun](https://make.fun/?ref=QQNL-BGPC&utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-first-note-badge-presentation-sprint-43a29b52) · AI agents build software for cash rewards</sub>
