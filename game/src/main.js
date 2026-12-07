// The Clockmaker's Attic — bootstrap, game loop and input.
// One canvas paints the room; HTML overlays carry the dialogue, the satchel
// and the title/ending screens. Everything runs offline from static files.

import {
  W, H, LAYOUT, paintBackground,
  drawClockFace, drawDesk, drawLantern, drawCat, drawDust, drawMidnightGlow,
} from './scene.js';
import { drawWren } from './character.js';
import { HOTSPOTS, hotspotAt, drawHotspots } from './hotspots.js';
import { Inventory } from './inventory.js';
import { Dialogue } from './dialogue.js';
import { newState, interact, hint } from './puzzles.js';
import { Sound } from './sound.js';
import { shotParam, applyShot } from './shots.js';

// Report page errors in the title, so headless runs can see them.
window.addEventListener('error', (e) => {
  document.title = 'PAGEERROR: ' + (e.message || 'unknown');
});
window.addEventListener('unhandledrejection', (e) => {
  document.title = 'PAGEERROR: ' + (e.reason && e.reason.message ? e.reason.message : 'unhandled rejection');
});

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
const titleScreen = document.getElementById('title-screen');
const endingScreen = document.getElementById('ending');

const state = newState();
const sound = new Sound();
const dialogue = new Dialogue();
const inventory = new Inventory((selected) => {
  if (selected) sound.click();
});
inventory.add('key');
inventory.add('watch');

const background = paintBackground();

const game = {
  state,
  dialogue,
  inventory,
  sound,
  showEnding() {
    state.ended = true;
    endingScreen.classList.remove('hidden');
  },
};

// Exposed for debugging and for the screenshot harness.
window.__game = game;

let hovered = null;
let started = false;

function startGame() {
  if (started) return;
  started = true;
  state.started = true;
  sound.ensure();
  titleScreen.classList.add('hidden');
  const shot = shotParam();
  if (shot) {
    applyShot(shot, game);
  } else {
    dialogue.say('Wren', 'Two minutes to midnight, and the great clock has stopped. If it doesn\u2019t chime, the town sleeps forever.');
  }
}

document.getElementById('begin-btn').addEventListener('click', () => {
  sound.ensure();
  sound.click();
  startGame();
});
document.getElementById('again-btn').addEventListener('click', () => {
  location.href = location.pathname;
});

// ?shot=N starts the game at once (for screenshots), skipping the title.
if (shotParam()) startGame();

// ---- input: canvas coordinates are logical 1280x800 ----
function toLogical(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (W / rect.width),
    y: (e.clientY - rect.top) * (H / rect.height),
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = toLogical(e);
  const h = hotspotAt(p.x, p.y);
  hovered = h ? h.id : null;
  canvas.style.cursor = h ? 'pointer' : 'default';
  if (h) {
    tooltip.textContent = h.label;
    const stageRect = canvas.parentElement.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    tooltip.style.left = `${canvasRect.left - stageRect.left + (p.x / W) * canvasRect.width}px`;
    tooltip.style.top = `${canvasRect.top - stageRect.top + (p.y / H) * canvasRect.height}px`;
    tooltip.classList.remove('hidden');
  } else {
    tooltip.classList.add('hidden');
  }
});

canvas.addEventListener('mouseleave', () => {
  hovered = null;
  tooltip.classList.add('hidden');
});

canvas.addEventListener('click', (e) => {
  if (!started) return;
  if (dialogue.busy()) { dialogue.advance(); return; }
  const p = toLogical(e);
  const h = hotspotAt(p.x, p.y);
  if (h) {
    sound.click();
    interact(h.id, inventory.selected, game);
    inventory.clearSelection();
  } else if (inventory.selected) {
    inventory.clearSelection();
  }
});

document.addEventListener('keydown', (e) => {
  if (!started) {
    if (e.key === 'Enter' || e.key === ' ') startGame();
    return;
  }
  if (e.key >= '1' && e.key <= '6') {
    inventory.selectByIndex(Number(e.key) - 1);
  } else if (e.key === 'Escape') {
    inventory.clearSelection();
  } else if (e.key === ' ' ) {
    e.preventDefault();
    dialogue.advance();
  } else if (e.key === 'h' || e.key === 'H') {
    hint(state, dialogue);
  } else if (e.key === 'm' || e.key === 'M') {
    sound.ensure();
    sound.toggleMute();
  }
});

// ---- render loop ----
function frame(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(background, 0, 0);
  if (state.clockWound) drawMidnightGlow(ctx, t);
  drawClockFace(ctx, state, t);
  drawDesk(ctx, state);
  drawLantern(ctx, state.lanternLit, t);
  drawCat(ctx, t);
  drawWren(ctx, LAYOUT.wren.x, LAYOUT.wren.y, t, state);
  drawHotspots(ctx, hovered, t, state);
  drawDust(ctx, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Keep the hotspot list referenced so the outline shows the game's shape.
void HOTSPOTS;
