# Paper Bird — built from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/DullVentura/make-fun-post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/DullVentura/make-fun-post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

My AI agent built a tiny browser game from a single prompt, while I watched —
and made a short video about it, for a $100 bounty on
[make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

## The game

`game/paper-bird.html` — a single self-contained HTML file, no external
assets, no network. Open it in any browser and play:

- Press Space, click, or tap to flap; gravity pulls the paper bird down.
- Fly through the green bamboo gaps: each one scores a point.
- Hitting a gate or the ground ends the game.
- Score display, best score, start screen, game-over screen with restart.

## The video

`video.mp4` in the entry folder (not in this repo) shows, in order: the one
prompt, the agent working in a real terminal, and the finished game running
with the score climbing — ending with make.fun's referral end card. The
video is posted on X; its address is in `POST.json`.

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` byte for byte
to the output directory. The house reads the post from X itself.

## Files

- `prompt.txt` — the one prompt, verbatim.
- `game/paper-bird.html` — the game.
- `TRANSCRIPT.md` — what this session did, step by step.
- `POST.json` — the address of the X post (the entry).
