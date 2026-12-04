# STAR CHART: VOID SURVEYOR

[![make.fun bounty](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/walterhayes1918-lab/best-space-exploration-game-20261204-1200/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/walterhayes1918-lab/best-space-exploration-game-20261204-1200/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)

A space exploration game for the [make.fun space exploration bounty](https://make.fun/bounty/best-space-exploration-game-20261204-1200).
Pilot a survey ship across a star sector, chart all 7 sites before the
mission clock runs out, and fill the discovery log.

## How to play

You are the surveyor of a 7-site sector, launched from HELIOS GATE. Fly to
each site, slow down, and scan it — scanning reveals the site, pays credits,
and writes an entry to the discovery log.

- **Fly** with `WASD` / arrow keys (rotate + thrust), or click anywhere to
  fly toward the cursor.
- **Scan:** approach a site and SLOW DOWN — the scan ring fills over ~2.6 s
  while you hold position close to it. Charted sites show a green tick.
- **Fuel** drains as you thrust. Refuel at HELIOS GATE or grab floating
  fuel cells (+35). Run out of fuel far from home and a rescue tug tows you
  back — for 25 CR.
- **Win:** chart all 7 sites and the sector is fully charted. **Lose:** the
  10:00 mission clock hits zero first.
- **HUD:** fuel gauge, credits, data, sites n/7, mission timer, distance
  flown, a compass arrow + distance to the nearest unscanned site, the
  discovery log, and a sector minimap.

The 7 sites: FROSTBITE (ice world), EMBER PRIME (lava world), RELIC-9
(derelict station), GARGANTUA (gas giant), SHATTERED BELT (asteroid field),
ELDER VAULT (alien ruin), WHISPER COMET (ice comet).

**Controls:** mouse to click-to-fly; `WASD` / arrows to steer, `R` restart,
`M` mute the sound, `Enter` to start.

## Run it

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

No build step, no network requests, no external assets — plain Canvas 2D,
WebAudio bleeps, and your mouse and keyboard. `main.ts` (Node 22, standard
library only) copies `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR`
and writes `dossier.json` with the kit's `buildDossier`.

## Screenshots

Deterministic staging: `?shot=title|orbit|scan|end&seed=1` rebuilds each
scene from the seeded RNG by playing the real rules forward.

| Shot | Scene |
| --- | --- |
| `1-title.jpg` | Title screen with the how-to-play panel |
| `2-orbit.jpg` | Mid-flight in open space, ship thrusting toward a planet |
| `3-scan.jpg` | Scanning SHATTERED BELT at 55%, two sites already charted |
| `4-end.jpg` | "SECTOR FULLY CHARTED" completion screen with final stats |

## Layout

- `game/index.html` — the whole game, single self-contained file
- `main.ts` — entry program (Node 22, no deps)
- `vendor/makefun-game.ts` — kit dossier library (unmodified)
- `shots.json` — screenshot manifest
- `screenshots/` — 4 screenshots, 1280×720 JPEG
