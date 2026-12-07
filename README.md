# The Clockmaker's Attic

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/xhy200606/clockmakers-attic/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/xhy200606/clockmakers-attic/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A tiny point-and-click tale for the make.fun best-point-and-click-game bounty.

Wren, a young clockmaker's apprentice, has two minutes to midnight. The great
clock has stopped, and if it does not chime, the town sleeps forever. Explore
her attic, talk to the cat, open her father's drawer, fit the moon gear, and
wind the clock.

## Play

Open `game/index.html` in a desktop browser (Chrome recommended), or serve the
folder and visit it (e.g. `node serve.ts`, then http://localhost:8080) — the
game uses ES modules, so serve it over HTTP rather than `file://`.

| Input | Action |
| --- | --- |
| Mouse move | Hover the glowing things; a label tells you what they are |
| Click a hotspot | Examine it, or use the selected satchel object on it |
| Click a satchel object | Select it (gold ring), click again to put it away |
| Keys 1–4 | Select a satchel object |
| Space / click the dialogue bar | Advance the dialogue |
| H | A hint, fitted to where you are in the story |
| M | Mute / unmute the little synth sounds |
| Esc | Put the selected object away |

## The story in three steps

1. **Brass Key → Father's Desk Drawer** — the drawer sighs open; inside, a moon-shaped gear.
2. **Moon Gear → The Great Clock** — the gear clicks home; the clock can be wound.
3. **Click the clock** — it strikes midnight, a compartment springs open, and Father's letter is inside.

The round window and Miso the cat are there to be examined, too — the moon
is pointing at something.

## Files

- `main.ts` — entrypoint the grader runs (Node 22)
- `game/` — the playable game as static files (`index.html`, `css/`, `src/`)
- `screenshots/` — real renders of the game's own code (headless Chrome)
- `DOSSIER.md` — game dossier for the judges
- `LICENSE` — MIT

## Tech

- Canvas-painted attic: plank walls, a round moonlit window, the brass clock,
  the desk, the rug, the sleeping cat — every pixel drawn in code, no assets.
- A small WebAudio synth for clicks, the drawer, the midnight chime.
- `?shot=1..4` sets the game to a story beat, for taking screenshots.
