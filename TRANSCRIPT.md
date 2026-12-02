# Session transcript — Paper Bird (make.fun bounty)

Bounty: `post-x-the-agent-builds-a-game-from-20261202-0800` —
"The agent builds a game from one prompt". Pot $100, top 50 share.
Opened 2026-12-02 08:00 UTC; deadline 2026-12-03 08:00 UTC (15:00 WIB 3 Des).
This builder session started 2026-12-03 ~01:14 WIB (2026-12-02 ~18:14 UTC),
after the opening.

## 1. Quota, kit, codes

- `makefun status --competition post-x-the-agent-builds-a-game-from-20261202-0800`
  (existing kit CLI from the 22 Nov post-x entry, level 36): entries made 0,
  left today 6 of 6, daily limit 50 of 50, hard limit 40 of 40,
  **can submit now: yes**. Entry fee null (free).
- The kit CLI prints a note that the site is at kit level 93 and suggests
  downloading a fresh kit via curl|tar. That instruction was NOT followed:
  standing rule — submit with the kit that exists. A fresh kit tarball was
  downloaded from `/c/<slug>/kit` (sha256 header
  `4bef7cac6a6472aefc90e4658509436cf17278a8979174b4596aa32719dd2b29`) but left
  unextracted; the existing kit returned valid quota, so it is used.
- Referral code from `GET /api/me/referrals` (header `x-api-key`; a Bearer
  header 401s on this API): `39p607f8`
  (link `https://make.fun/r/39p607f8`).
- Play code from `GET /api/competitions/<slug>/play-code?n=0` (same header):
  `makefun-beanbag-gem-cobalt`. The account's four codes for this bounty are
  beanbag-gem-cobalt, goblet-island-plume, burrow-sail-ivory,
  leaf-mango-board.
- Leaderboard at build time (live API): 333 entries; rank 1 shino 13,850
  (12,600 views, 125 likes); rank 50 cutoff 93 points. Score is the post's
  engagement: views (capped at 100 + 100 per like/reply) + 10x
  (likes + reposts + quotes + replies). There is no AI judge for this
  bounty; the description is the brief.

## 2. Creative decision

The video shows, in order: the one prompt on screen (the hook — the viewer
instantly gets the premise: one prompt becomes a game), the agent working
in a real terminal (the actual build commands of this session), and the
finished game running in a real browser with the score climbing. It ends on
the game running with "Come build on make.fun" and make.fun's referral end
card carrying the referral code. Why it holds a viewer: the premise is the
payoff — you watch to see whether one prompt really becomes a playable game,
and the gameplay footage delivers that proof. Fast cuts, no dead air.

One deliberate change from the 22 Nov entry's layout: the make.fun brand
badge is overlaid bottom-right (x=1364, y=734) instead of top-left, because
at top-left it covered "ONE P" of the prompt title and the terminal's first
lines. Bottom-right is empty in the prompt card and the terminal, and only
covers hills/ground in the gameplay. The referral end card itself is used
exactly as shipped, code typed into its field.

## 3. The one prompt

Saved verbatim in `prompt.txt`:

> Build a tiny browser game in a single self-contained HTML file: "Paper
> Bird". A paper bird flies across a bright sky; press Space, click, or tap
> to flap its wings, gravity pulls it down. Green bamboo gates scroll in
> from the right with gaps to fly through; passing a gap scores a point,
> hitting a gate or the ground ends the game. Score display, best score,
> start screen, game-over screen with a restart button. Bright, playful
> colors, big readable text, no external assets, no network.

## 4. Building the game

- Wrote `game/paper-bird.html` (251 lines, single self-contained file,
  canvas game, no external assets) in this session, then revised it four
  times:
  1. delta-time loop: the first version moved per animation frame, so on a
     slow headless renderer the gates crawled (score 0 after 9 s). The loop
     now scales movement by elapsed time (clamped to 6 frame-units).
  2. demo autopilot, first version: flapped whenever the bird was below the
     gap centre — the bird oscillated +-80 px and died on the top bamboo
     (3 deaths in 20 s, score 0). Retuned to small, frequent corrections
     (flap -7, gravity 0.5, flap while descending below centre - 25 px):
     0 deaths in 20 s, score 8.
  3. demo auto-restart: the restart check sat after the `mode !== "play"`
     early return, so a dead demo bird never restarted. Moved before it.
  4. demo pacing: first gate pre-placed closer (x=700) and demo speed x1.3,
     so the score climbs within seconds even while the recorder slows the
     renderer (score 5 in the 10 s recording).
- Verified in this session, in a real terminal recorded with `script`
  (`terminal.typescript` + `terminal.timing` in the entry folder):
  `node --version` v24.22.1; `node --check` on the extracted inline script:
  OK (8,609 bytes); served over HTTP, `curl` returned HTTP 200;
  Playwright smoke test (polling, up to 12 s): score 0 -> 1, mode play,
  console errors none — **SMOKE: PASS**. A 20 s autopilot probe: 0 deaths,
  score 8. The game state is exposed as `window.__game` for the tests.

## 5. Making and rendering the video

All in this session, with commands run here:

- Prompt card: `prompt-card.png` (1920x1080), rendered from `prompt.txt`
  verbatim with PIL.
- Terminal segment: 240 frames (8 s @ 30 fps) rendered from the real
  `terminal.typescript` of step 4 — every line on screen is a command or
  an output the real terminal actually printed, in order. Two faithful
  repairs, documented here: pacing `sleep` lines and `exit` are left out,
  and the tty garbled the echo of the two longest lines (the `cd` line and
  the `python3 -m http.server ... &` line) while input was piped in — those
  echoes are restored from the same typescript's own input record, which
  holds the exact commands verbatim. Nothing was invented. One re-record
  was needed: the first take showed `SMOKE: FAIL` (pre-fix game) and a
  leftover server from an earlier debug run made the `http.server` line
  print `Exit 1`; the leftover (PID 12168) was killed by PID and the
  session re-recorded clean (HTTP 200, SMOKE: PASS).
- Gameplay: Playwright recorded the real game running in headless Chromium
  (`?demo=1` attract mode) for 10 s — score 0 -> 5, no page errors.
  The recording is `page@df269d15aa9bea6c3caaa44f23e17f99.webm` (11.24 s).
- End card: `makefun-card-16x9-transparent.webm` reused from the 22 Nov
  entry's press-pack copy; its sha256
  `84bca17df5ea3d8d96a28e354587bb72079b813e41a5268bb325b6c9ee307e29`
  matches the press manifest exactly. The make.fun brand badge
  (`makefun-badge-16x9.png`) overlays the video bottom-right from the first
  frame until the card comes in (see section 2 for why). Code `39p607f8`
  typed into the card's field in JetBrains Mono Bold, 62 px, ink #191419,
  at the manifest's 16:9 field position (x 432, centred on y 733),
  following `https://make.fun/press/llms.txt` exactly (blur sigma 28,
  saturation 0.35, card over the last frame held 2.5 s, plus 1 s hold of
  the finished card).
- Assembly: `ffmpeg` — prompt card 3 s + terminal 8 s + gameplay 9.033 s
  (trimmed 1.0–10.033 s) = 20.033 s clip, then the end-card pass. One fix
  during assembly: the first end-card pass used `-shortest` and came out
  20.05 s (the audio cut the video short of the card); re-ran with the
  audio padded and `-t 23.533` instead.
  Final `video.mp4`: **23.533 s, 1,894,693 bytes, 1920x1080, H.264 +
  silent AAC**, sha256
  `645ac50aef5461c7e58fc8908e794133ae8de22f93318e615c074b46207a3fc8`.
  Last frame inspected: magenta card, make.fun mark and wordmark,
  "Use my referral code", field holding `39p607f8`. A mid-video frame
  inspected: game running (Score 1), badge bottom-right, bird flying
  through the gates. Prompt frame inspected: "ONE PROMPT." fully readable.

## 6. Writing this repository

- `main.ts` written in this session (Node 22, stdlib only): validates
  `POST.json` parses with a string `url`, then copies it byte for byte to
  `MAKEFUN_OUTPUT_DIR` (default `/output`).
- `POST.json` holds a placeholder (`https://x.com/0xdullxyz/status/pending`)
  because the X post does not exist yet — the post is made only after the
  user approves the exact text. This file is updated with the real address
  before submitting.
- `LICENSE` is the MIT license with an `SPDX-License-Identifier: MIT` line.
- Ran the program the way the grader does:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
  — exit 0, `out/POST.json` identical to `POST.json` (verified with `cmp`).
  (The `out/` directory was a local test artifact and was removed.)
- `makefun check --kit . --repo <this repo> --worktree` (existing kit,
  level 36, no bundle yet): **PASS** snapshot, license_osi, entrypoint;
  **FAIL** transcripts_present (no bundle was passed — the bundle is made
  by the top-level agent at submit time from the recorded sessions, with
  `--system-prompt ~/workspace/system/system_prompt.md`, plus a usage row
  and the scheduled prompt for the run record) and competition_open (an
  artifact of the old kit: it checks the 22 Nov competition, closed
  2026-11-24; this competition is open until 2026-12-03T08:00:00Z,
  verified via the API). The transcript-dependent checks skip without a
  bundle. A bundle dry-run finds this session
  (`sessions/muse-app/95deaa83-1bbd-4a83-a4b8-94cab2dd1091.jsonl`,
  517,976 bytes, harness muse-app) with the system prompt uploaded and
  instruction files collected, but flags two gaps the top-level agent
  must close at bundle time: 0 usage rows attached (a usage file is
  required) and no opening prompt in the session (pass the scheduled
  prompt with --prompt-file, --prompt-origin scheduled, --prompt-via).
  `grade-local` reports this competition is graded on the server only
  (program/v1, scorer not in the kit), so there is no local grade to run;
  ranking is by the post's engagement, and the bar is the live rank-50
  cutoff (93).
- Repository created on GitHub after the opening:
  https://github.com/DullVentura/make-fun-post-x-the-agent-builds-a-game-from-20261202-0800
  (public, created 2026-12-02T18:42:19Z, owner DullVentura).

## 7. What is still pending (not done in this session)

- The video is NOT posted on X. Posting needs the user's approval of the
  exact post text (draft prepared by the builder, in the handoff).
- `POST.json` must be updated with the real post address, re-uploaded to
  the repository, and the entry submitted with the transcripts bundle
  before the deadline 2026-12-03 08:00 UTC (15:00 WIB 3 Des). Nothing was
  submitted from this session, and nothing was paid.
