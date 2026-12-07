// The story: a three-step chain in the attic.
//   Brass Key -> desk drawer -> Moon Gear
//   Moon Gear -> the great clock -> the clock can be wound
//   Wind the clock -> midnight chimes, a compartment opens, Father's letter
// Wrong combinations get a wry line instead of a dead end, and every step
// speaks through the dialogue bar.

export function newState() {
  return {
    started: false,
    drawerOpen: false,
    gearTaken: false,
    gearFitted: false,
    clockWound: false,
    clockWoundAt: 0,
    compartmentOpen: false,
    letterRead: false,
    lanternLit: false,
    ended: false,
    pettedCat: false,
  };
}

const WRONG_USE = [
  'That doesn\u2019t belong there.',
  'No. That won\u2019t work, and Wren knows it.',
  'She tries it. It does not fit, open, or help.',
];

let wrongCount = 0;

// Handle a click on a hotspot. `item` is the selected inventory id, or null.
// Returns nothing; all feedback goes through dialogue and sound.
export function interact(id, item, game) {
  const { state, dialogue, inventory, sound, showEnding } = game;

  if (id === 'clock') {
    if (item === 'gear' && !state.gearFitted) {
      state.gearFitted = true;
      inventory.remove('gear');
      sound.success();
      dialogue.sayMany([
        ['Narrator', 'The moon gear clicks home, smooth as a secret.'],
        ['Wren', 'There. Now the clock only needs winding \u2014 and a steady hand.'],
      ]);
      return;
    }
    if (item) {
      sound.deny();
      dialogue.say('Wren', item === 'watch'
        ? 'The watch only tells me how little time I have. It won\u2019t wind the clock.'
        : 'That doesn\u2019t belong in the clock.');
      return;
    }
    if (!state.gearFitted) {
      dialogue.say('Wren', 'The hands are stuck at 11:58. The winding gear is gone \u2014 someone took it out.');
      return;
    }
    if (!state.clockWound) {
      state.clockWound = true;
      state.clockWoundAt = performance.now();
      state.compartmentOpen = true;
      state.lanternLit = true;
      sound.chime();
      dialogue.sayMany([
        ['Narrator', 'Wren winds the clock. It shudders \u2014 then ticks. Then it strikes midnight.'],
        ['Wren', 'Midnight \u2014 and the clock lives again!'],
        ['Narrator', 'Something clicks inside the clock\u2019s base. A little compartment springs open.'],
      ]);
      return;
    }
    if (state.compartmentOpen && !state.letterRead) {
      state.letterRead = true;
      inventory.add('letter');
      sound.page();
      dialogue.sayMany([
        ['Narrator', 'Inside the compartment: a letter, sealed with wax, in Father\u2019s hand.'],
        ['Wren', '\u201cMy dear Wren \u2014 if you are reading this, you wound the clock. You are the keeper now.\u201d'],
      ], () => showEnding());
      return;
    }
    dialogue.say('Wren', 'The clock ticks on, steady as a heartbeat. Midnight, kept.');
    return;
  }

  if (id === 'drawer') {
    if (item === 'key' && !state.drawerOpen) {
      state.drawerOpen = true;
      state.gearTaken = true;
      inventory.remove('key');
      inventory.add('gear');
      sound.drawer();
      dialogue.sayMany([
        ['Narrator', 'The brass key turns. The drawer sighs open.'],
        ['Wren', 'A moon-shaped gear, warm as if it were just held. Father hid it here for a reason.'],
      ]);
      return;
    }
    if (item) {
      sound.deny();
      dialogue.say('Wren', 'That won\u2019t open the drawer. Only the brass key fits that lock.');
      return;
    }
    if (!state.drawerOpen) {
      dialogue.say('Wren', 'Father\u2019s desk drawer. Locked. The brass key should fit\u2026');
      return;
    }
    dialogue.say('Wren', 'Empty now, except for dust and the smell of cedar.');
    return;
  }

  if (id === 'window') {
    if (item) {
      sound.deny();
      dialogue.say('Wren', 'The window doesn\u2019t need that. It only needs the moon.');
      return;
    }
    if (state.clockWound) {
      dialogue.say('Wren', 'Moonlight pours through the round window, silver over the ticking clock. We did it.');
    } else {
      dialogue.say('Wren', 'The moon is full. Its light falls exactly on the clock\u2019s face \u2014 like it\u2019s pointing at something.');
    }
    return;
  }

  if (id === 'cat') {
    if (item) {
      sound.deny();
      dialogue.say('Wren', 'Miso sniffs it, unimpressed, and goes back to sleep.');
      return;
    }
    if (!state.pettedCat) {
      state.pettedCat = true;
      sound.purr();
      dialogue.say('Wren', 'Miso purrs, once, and goes back to sleep. Even the cat knows tonight matters.');
    } else {
      dialogue.say('Wren', 'Miso is asleep again. Somebody has to keep the rug warm.');
    }
    return;
  }

  // Fallback for an unexpected hotspot.
  dialogue.say('Wren', WRONG_USE[wrongCount++ % WRONG_USE.length]);
}

// A contextual hint, for the H key.
export function hint(state, dialogue) {
  if (state.ended || state.letterRead) {
    dialogue.say('Wren', 'Read the letter. Then it\u2019s done \u2014 the night is ours.');
  } else if (state.clockWound) {
    dialogue.say('Wren', 'Something clicked open in the clock\u2019s base. Look down low.');
  } else if (state.gearFitted) {
    dialogue.say('Wren', 'The gear is in. The clock only needs winding now. Click it.');
  } else if (state.gearTaken) {
    dialogue.say('Wren', 'The moon gear fits the clock \u2014 select it in my satchel, then click the clock.');
  } else if (state.drawerOpen) {
    dialogue.say('Wren', 'The drawer is open. What was inside it?');
  } else {
    dialogue.say('Wren', 'The drawer is locked, and I have a brass key. Keys open drawers.');
  }
}
