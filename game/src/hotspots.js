// Hotspots: the things in the room you can click. Each has a shape (circle or
// rectangle in logical stage coordinates), a label, and a pulsing glint so the
// player can tell at a glance what is usable.

import { LAYOUT } from './scene.js';

export const HOTSPOTS = [
  {
    id: 'clock',
    label: 'The Great Clock',
    shape: { kind: 'circle', x: LAYOUT.clock.x, y: LAYOUT.clock.faceY, r: 92 },
    glint: { x: LAYOUT.clock.x - 40, y: LAYOUT.clock.faceY - 60 },
  },
  {
    id: 'drawer',
    label: 'Father\u2019s Desk Drawer',
    shape: { kind: 'rect', x: LAYOUT.desk.drawer.x - 10, y: LAYOUT.desk.drawer.y - 8, w: 148, h: 84 },
    glint: { x: LAYOUT.desk.drawer.x + 20, y: LAYOUT.desk.drawer.y - 4 },
  },
  {
    id: 'window',
    label: 'The Round Window',
    shape: { kind: 'circle', x: LAYOUT.window.x, y: LAYOUT.window.y, r: LAYOUT.window.r },
    glint: { x: LAYOUT.window.x + 55, y: LAYOUT.window.y - 55 },
  },
  {
    id: 'cat',
    label: 'Miso the Cat',
    shape: { kind: 'circle', x: LAYOUT.cat.x, y: LAYOUT.cat.y, r: 56 },
    glint: { x: LAYOUT.cat.x + 40, y: LAYOUT.cat.y - 26 },
  },
];

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    const s = h.shape;
    if (s.kind === 'circle') {
      if (Math.hypot(x - s.x, y - s.y) <= s.r) return h;
    } else if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
      return h;
    }
  }
  return null;
}

// Draw a hotspot's hover outline and its idle glint.
export function drawHotspots(ctx, hovered, t, state) {
  for (const h of HOTSPOTS) {
    // Idle glint: a small four-point star that breathes.
    const pulse = 0.55 + 0.45 * Math.sin(t / 480 + h.glint.x);
    const gx = h.glint.x, gy = h.glint.y;
    const r = 7 + pulse * 3;
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.5 * pulse;
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.moveTo(gx, gy - r); ctx.quadraticCurveTo(gx, gy, gx + r, gy);
    ctx.quadraticCurveTo(gx, gy, gx, gy + r); ctx.quadraticCurveTo(gx, gy, gx - r, gy);
    ctx.quadraticCurveTo(gx, gy, gx, gy - r);
    ctx.fill();
    ctx.restore();

    if (hovered === h.id) {
      const s = h.shape;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 217, 122, 0.9)';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = -t / 40;
      if (s.kind === 'circle') {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r + 4, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.strokeRect(s.x - 4, s.y - 4, s.w + 8, s.h + 8);
      }
      ctx.restore();
    }
  }
  // Once the letter is out, the clock's compartment glints too.
  if (state.compartmentOpen && !state.letterRead) {
    const cx = LAYOUT.clock.x, cy = 563;
    const pulse = 0.6 + 0.4 * Math.sin(t / 400);
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}
