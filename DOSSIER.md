# Dossier — The Clockmaker's Attic

## What it is

An original point-and-click adventure that runs offline in a desktop browser
from static files. You are Wren, a clockmaker's apprentice, in her attic two
minutes before midnight. The great clock has stopped; if it does not chime,
the town sleeps forever.

## What's in the screenshots

- **1-cover** — the attic at dusk: Wren beside the great clock, the round
  moonlit window, the desk drawer, Miso the cat asleep on the rug. Three
  hotspots glint gold, the dialogue line is open, and the satchel holds the
  Brass Key and the Pocket Watch.
- **2-drawer** — the desk drawer open, the Moon Gear found and in the satchel.
- **3-midnight** — the clock wound: hands at midnight, golden light flooding
  the room, the hidden compartment sprung open.
- **4-ending** — the letter read, the lantern lit, "The End".

Every screenshot shows the required elements: a painted scene with a
character, three hotspots that look usable, a dialogue line, and an inventory
strip with two objects in it.

## Systems

- **Explore** — hover anything that glints; a label names it. Click to examine.
- **Inventory** — click an object to select it, then click where to use it.
  Wrong combinations get a wry line, never a dead end.
- **Puzzles** — a three-step chain: Brass Key opens the drawer, the Moon Gear
  fits the clock, winding the clock opens the compartment with Father's letter.
- **Dialogue** — Wren and a narrator, typed out letter by letter, advancing on
  click or Space. H gives a hint fitted to the current story beat.
- **Sound** — a tiny WebAudio synth: clicks, the drawer, the midnight chime
  (M mutes).

## Tech

- `game/index.html` + `game/css/style.css` + `game/src/*.js` — no
  dependencies, no network requests, no copied assets. All art is drawn in
  code (canvas); all sound is synthesized.
- The room is pre-rendered once to an offscreen canvas; the clock's hands,
  the pendulum, the drawer, the lantern, the cat's breathing and the dust
  motes are drawn live.
- `main.ts` — Node 22 entrypoint; copies the game and screenshots into the
  output directory and writes the dossier with the vendored make.fun library.

## Originality

Every name, line of dialogue, line of code and pixel of art was made for this
entry. It is not a copy of any commercial game.
