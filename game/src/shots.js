// Screenshot presets: ?shot=1..4 sets the game to a deterministic state so
// screenshots are real renders of the game's own code at each story beat.
//   1 — the opening: Wren, the stopped clock, two objects in the satchel
//   2 — the drawer open, the Moon Gear found
//   3 — midnight: the clock wound, golden light, the compartment open
//   4 — the ending: the letter read, the lantern lit, "The End"

export function shotParam() {
  const n = Number(new URLSearchParams(location.search).get('shot'));
  return n >= 1 && n <= 4 ? n : 0;
}

export function applyShot(n, game) {
  const { state, inventory, dialogue } = game;
  if (n === 1) {
    dialogue.say('Wren', 'Two minutes to midnight, and the great clock has stopped. If it doesn\u2019t chime, the town sleeps forever.');
  } else if (n === 2) {
    state.drawerOpen = true;
    state.gearTaken = true;
    inventory.remove('key');
    inventory.add('gear');
    dialogue.say('Wren', 'A moon-shaped gear, warm as if it were just held. Father hid it here for a reason.');
  } else if (n === 3) {
    state.drawerOpen = true;
    state.gearTaken = true;
    state.gearFitted = true;
    state.clockWound = true;
    state.clockWoundAt = performance.now() - 4000;
    state.compartmentOpen = true;
    state.lanternLit = true;
    inventory.remove('key');
    inventory.remove('gear');
    dialogue.say('Wren', 'Midnight \u2014 and the clock lives again!');
  } else if (n === 4) {
    state.drawerOpen = true;
    state.gearTaken = true;
    state.gearFitted = true;
    state.clockWound = true;
    state.clockWoundAt = performance.now() - 4000;
    state.compartmentOpen = true;
    state.letterRead = true;
    state.lanternLit = true;
    inventory.remove('key');
    inventory.remove('gear');
    inventory.add('letter');
    game.showEnding();
  }
}
