// The Clockmaker's Attic — painted scene.
// The static room is pre-rendered once to an offscreen canvas; the clock's
// hands, the drawer, the lantern and the cat are drawn live so they can change
// as the story moves. All art is drawn in code; no image assets.

// Logical stage size (the canvas is 1280x800 and CSS scales it).
export const W = 1280;
export const H = 800;

// Layout anchors, shared with hotspots.js.
export const LAYOUT = {
  window: { x: 290, y: 205, r: 105 },
  clock: { x: 800, faceY: 235, faceR: 76, caseTop: 120, caseW: 176, caseBottom: 610 },
  desk: { x: 1005, y: 520, w: 235, drawer: { x: 1052, y: 548, w: 128, h: 56 } },
  rug: { x: 620, y: 705, rx: 265, ry: 52 },
  cat: { x: 430, y: 688 },
  lantern: { x: 965, y: 96 },
  wren: { x: 600, y: 470 },
};

// Deterministic pseudo-random, so the painted room is identical every load.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function plankWall(ctx, rng) {
  // Warm dusk-brown plank wall, 0..560.
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#3a2415');
  g.addColorStop(0.55, '#4a2f1c');
  g.addColorStop(1, '#54371f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 560);
  // Vertical plank seams + grain.
  for (let x = 0; x < W; x += 86) {
    ctx.strokeStyle = 'rgba(20, 10, 4, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 560); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 205, 130, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x + 2, 0); ctx.lineTo(x + 2, 560); ctx.stroke();
  }
  for (let i = 0; i < 260; i++) {
    const x = rng() * W, y = rng() * 540, len = 20 + rng() * 70;
    ctx.strokeStyle = `rgba(30, 16, 6, ${0.05 + rng() * 0.08})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 8, y + len); ctx.stroke();
  }
  // Wainscot rail.
  ctx.fillStyle = '#2c1a0d';
  ctx.fillRect(0, 552, W, 10);
  ctx.fillStyle = 'rgba(255, 210, 140, 0.12)';
  ctx.fillRect(0, 552, W, 2);
  // Ceiling beams.
  for (const bx of [0, 430, 860]) {
    ctx.fillStyle = '#241408';
    ctx.fillRect(bx, 0, 34, 560);
    ctx.fillStyle = 'rgba(255, 205, 130, 0.07)';
    ctx.fillRect(bx + 34, 0, 3, 560);
  }
  ctx.fillStyle = '#1d1006';
  ctx.fillRect(0, 0, W, 26);
}

function floorBoards(ctx, rng) {
  const g = ctx.createLinearGradient(0, 560, 0, H);
  g.addColorStop(0, '#5d3f22');
  g.addColorStop(1, '#3c2712');
  ctx.fillStyle = g;
  ctx.fillRect(0, 560, W, 240);
  for (let y = 560; y < H; y += 46) {
    ctx.strokeStyle = 'rgba(20, 10, 4, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  for (let i = 0; i < 140; i++) {
    const x = rng() * W, y = 565 + rng() * 230;
    ctx.strokeStyle = `rgba(30, 16, 6, ${0.05 + rng() * 0.07})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + rng() * 60, y + (rng() - 0.5) * 4); ctx.stroke();
  }
  // Rug: concentric braided rings.
  const { x, y, rx, ry } = LAYOUT.rug;
  const rings = ['#7a2e2e', '#a8843c', '#5d3f22', '#8a5a2e', '#6e2f2f'];
  rings.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, rx - i * 20, ry - i * 8, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#a8843c';
  ctx.beginPath();
  ctx.ellipse(x, y, 42, 14, 0, 0, Math.PI * 2);
  ctx.fill();
}

function shelves(ctx) {
  // Two shelves of jars, books and a little plant, top-left wall.
  for (const sy of [120, 205]) {
    ctx.fillStyle = '#2c1a0d';
    ctx.fillRect(58, sy, 210, 10);
    ctx.fillStyle = 'rgba(255, 210, 140, 0.10)';
    ctx.fillRect(58, sy, 210, 2);
  }
  const jar = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 6); ctx.lineTo(x + w - 6, y - 6); ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(x + 4, y + 6, 4, h - 10);
  };
  jar(70, 118, 26, 34, '#4a6b4f');
  jar(104, 118, 22, 30, '#7a5a2e');
  jar(134, 118, 30, 36, '#5d3f4a');
  jar(72, 203, 24, 32, '#6b4e1e');
  jar(104, 203, 28, 36, '#3f5a6b');
  // Books leaning on the lower shelf.
  ctx.fillStyle = '#7a2e2e'; ctx.fillRect(150, 168, 12, 36);
  ctx.fillStyle = '#2e4a6b'; ctx.fillRect(164, 164, 12, 40);
  ctx.fillStyle = '#a8843c'; ctx.fillRect(178, 170, 12, 34);
  ctx.save(); ctx.translate(196, 204); ctx.rotate(0.35);
  ctx.fillStyle = '#5d3f22'; ctx.fillRect(0, -34, 12, 36); ctx.restore();
  // A small potted plant on the upper shelf.
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath(); ctx.moveTo(232, 118); ctx.lineTo(262, 118); ctx.lineTo(258, 96); ctx.lineTo(236, 96); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a6b4f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(247, 96); ctx.quadraticCurveTo(240, 78, 232, 74); ctx.moveTo(247, 96); ctx.quadraticCurveTo(252, 76, 262, 72); ctx.stroke();
}

function windowFrame(ctx) {
  const { x, y, r } = LAYOUT.window;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  // Night sky.
  const g = ctx.createRadialGradient(x + 30, y - 30, 10, x, y, r + 20);
  g.addColorStop(0, '#2c3a5e');
  g.addColorStop(0.6, '#1a2440');
  g.addColorStop(1, '#0d1326');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  // Stars.
  const rng = mulberry32(77);
  for (let i = 0; i < 42; i++) {
    const sx = x - r + rng() * r * 2, sy = y - r + rng() * r * 2;
    if (Math.hypot(sx - x, sy - y) > r - 4) continue;
    ctx.fillStyle = `rgba(255, 250, 220, ${0.35 + rng() * 0.6})`;
    const s = rng() < 0.2 ? 2.2 : 1.2;
    ctx.fillRect(sx, sy, s, s);
  }
  // Moon.
  const mg = ctx.createRadialGradient(x + 38, y - 42, 6, x + 38, y - 42, 34);
  mg.addColorStop(0, '#fff8dd');
  mg.addColorStop(0.7, '#f3e6b0');
  mg.addColorStop(1, 'rgba(243, 230, 176, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(x + 38, y - 42, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7efc8';
  ctx.beginPath(); ctx.arc(x + 38, y - 42, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(200, 185, 140, 0.5)';
  ctx.beginPath(); ctx.arc(x + 30, y - 48, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 46, y - 34, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 42, y - 50, 3, 0, Math.PI * 2); ctx.fill();
  // Distant rooftops.
  ctx.fillStyle = '#0a0f20';
  ctx.beginPath();
  ctx.moveTo(x - r, y + 62);
  ctx.lineTo(x - 60, y + 30); ctx.lineTo(x - 20, y + 58); ctx.lineTo(x + 30, y + 26);
  ctx.lineTo(x + 70, y + 60); ctx.lineTo(x + r, y + 44); ctx.lineTo(x + r, y + r);
  ctx.lineTo(x - r, y + r); ctx.closePath(); ctx.fill();
  ctx.restore();
  // Frame ring + mullions.
  ctx.strokeStyle = '#2c1a0d';
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#8a6c33';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, r - 4, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#2c1a0d';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke();
  // Moonbeam falling to the floor.
  const beam = ctx.createLinearGradient(x, y + r, x + 130, 700);
  beam.addColorStop(0, 'rgba(220, 230, 255, 0.16)');
  beam.addColorStop(1, 'rgba(220, 230, 255, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(x - 40, y + r - 10); ctx.lineTo(x + 40, y + r - 10);
  ctx.lineTo(x + 170, 705); ctx.lineTo(x + 30, 705); ctx.closePath(); ctx.fill();
}

function clockCase(ctx) {
  const c = LAYOUT.clock;
  const cx = c.x, top = c.caseTop, w = c.caseW, bottom = c.caseBottom;
  // Case body.
  const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  g.addColorStop(0, '#2c1a0d');
  g.addColorStop(0.25, '#5d3f22');
  g.addColorStop(0.5, '#7a5a2e');
  g.addColorStop(0.75, '#4a2f1c');
  g.addColorStop(1, '#241408');
  ctx.fillStyle = g;
  ctx.fillRect(cx - w / 2, top, w, bottom - top);
  // Brass trim.
  ctx.strokeStyle = '#a8843c';
  ctx.lineWidth = 4;
  ctx.strokeRect(cx - w / 2 + 4, top + 4, w - 8, bottom - top - 8);
  // Crown + finial.
  ctx.fillStyle = '#8a6c33';
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 8, top); ctx.lineTo(cx + w / 2 + 8, top);
  ctx.lineTo(cx + w / 2 - 6, top - 22); ctx.lineTo(cx - w / 2 + 6, top - 22);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath(); ctx.arc(cx, top - 30, 7, 0, Math.PI * 2); ctx.fill();
  // Waist glass showing the pendulum chamber.
  ctx.fillStyle = 'rgba(10, 8, 4, 0.85)';
  ctx.fillRect(cx - 58, 350, 116, 170);
  ctx.strokeStyle = '#a8843c'; ctx.lineWidth = 3;
  ctx.strokeRect(cx - 58, 350, 116, 170);
  // Base.
  ctx.fillStyle = '#241408';
  ctx.fillRect(cx - w / 2 - 10, bottom - 6, w + 20, 22);
}

export function drawClockFace(ctx, state, t) {
  const c = LAYOUT.clock;
  const cx = c.x, cy = c.faceY, r = c.faceR;
  // Face.
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createRadialGradient(cx - 20, cy - 24, 8, cx, cy, r);
  g.addColorStop(0, '#f7efc8');
  g.addColorStop(1, '#d8c49a');
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Minute ticks.
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const big = i % 5 === 0;
    ctx.strokeStyle = '#3a2a16';
    ctx.lineWidth = big ? 3 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.sin(a) * (r - (big ? 14 : 8)), cy - Math.cos(a) * (r - (big ? 14 : 8)));
    ctx.lineTo(cx + Math.sin(a) * (r - 3), cy - Math.cos(a) * (r - 3));
    ctx.stroke();
  }
  // Roman numerals at quarters.
  ctx.fillStyle = '#3a2a16';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('XII', cx, cy - r + 24);
  ctx.fillText('III', cx + r - 22, cy);
  ctx.fillText('VI', cx, cy + r - 24);
  ctx.fillText('IX', cx - r + 22, cy);
  // Maker's mark.
  ctx.font = 'italic 11px Georgia, serif';
  ctx.fillStyle = '#6b4e1e';
  ctx.fillText('A. Wren & Son', cx, cy + 26);
  // Hands: 11:58 stopped, or midnight when wound.
  const wound = state.clockWound;
  const hourAngle = wound ? 0 : ((11 + 58 / 60) / 12) * Math.PI * 2;
  const minAngle = wound ? 0 : (58 / 60) * Math.PI * 2;
  ctx.strokeStyle = '#241708';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(hourAngle) * 34, cy - Math.cos(hourAngle) * 34); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(minAngle) * 54, cy - Math.cos(minAngle) * 54); ctx.stroke();
  // Second hand trembles when wound (alive again).
  if (wound) {
    const s = ((t / 1000) % 60) / 60 * Math.PI * 2;
    ctx.strokeStyle = '#a33327';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(s) * 58, cy - Math.cos(s) * 58); ctx.stroke();
  }
  ctx.fillStyle = '#a8843c';
  ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Brass bezel.
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#8a6c33';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, r + 9, 0, Math.PI * 2); ctx.stroke();
  // Pendulum (swings only when wound).
  const swing = wound ? Math.sin(t / 520) * 0.22 : 0;
  const px = c.x, py = 360;
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(swing);
  ctx.strokeStyle = '#8a6c33';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath(); ctx.arc(0, 128, 20, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6c33'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 128, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // Hidden compartment in the base, open once the clock chimes.
  if (state.compartmentOpen) {
    ctx.fillStyle = '#1d1006';
    ctx.fillRect(cx - 52, 540, 104, 46);
    ctx.strokeStyle = '#a8843c'; ctx.lineWidth = 2;
    ctx.strokeRect(cx - 52, 540, 104, 46);
    // The letter, glowing faintly.
    ctx.fillStyle = '#f7efc8';
    ctx.fillRect(cx - 30, 548, 60, 30);
    ctx.strokeStyle = '#8a6c33'; ctx.lineWidth = 1;
    ctx.strokeRect(cx - 30, 548, 60, 30);
    ctx.strokeStyle = '#6b4e1e';
    ctx.beginPath();
    ctx.moveTo(cx - 24, 558); ctx.lineTo(cx + 24, 558);
    ctx.moveTo(cx - 24, 565); ctx.lineTo(cx + 18, 565);
    ctx.moveTo(cx - 24, 572); ctx.lineTo(cx + 24, 572);
    ctx.stroke();
  }
}

export function drawDesk(ctx, state) {
  const d = LAYOUT.desk;
  // Desktop.
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(d.x, d.y, d.w, 16);
  ctx.fillStyle = '#6b4e1e';
  ctx.fillRect(d.x, d.y, d.w, 3);
  // Legs.
  ctx.fillStyle = '#2c1a0d';
  ctx.fillRect(d.x + 8, d.y + 16, 14, 130);
  ctx.fillRect(d.x + d.w - 22, d.y + 16, 14, 130);
  // Papers + inkwell + candle on top.
  ctx.fillStyle = '#e8dcc0';
  ctx.save(); ctx.translate(d.x + 40, d.y - 6); ctx.rotate(-0.08); ctx.fillRect(0, 0, 62, 42); ctx.restore();
  ctx.strokeStyle = '#6b4e1e'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(d.x + 48, d.y + 2); ctx.lineTo(d.x + 92, d.y + 2);
  ctx.moveTo(d.x + 48, d.y + 10); ctx.lineTo(d.x + 88, d.y + 10);
  ctx.moveTo(d.x + 48, d.y + 18); ctx.lineTo(d.x + 92, d.y + 18);
  ctx.stroke();
  ctx.fillStyle = '#2c2c3a';
  ctx.fillRect(d.x + 128, d.y - 18, 20, 18);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(d.x + 128, d.y - 22, 20, 4);
  // Candle (unlit).
  ctx.fillStyle = '#f3e6c0';
  ctx.fillRect(d.x + 178, d.y - 30, 12, 30);
  ctx.fillStyle = '#a8843c';
  ctx.fillRect(d.x + 172, d.y - 2, 24, 4);
  // Drawer.
  const dr = d.drawer;
  if (state.drawerOpen) {
    // Open drawer: slid out, dark interior with a golden glow.
    ctx.fillStyle = '#1d1006';
    ctx.fillRect(dr.x - 8, dr.y + 6, dr.w + 16, dr.h + 26);
    ctx.fillStyle = '#3a2415';
    ctx.fillRect(dr.x - 8, dr.y + 6, dr.w + 16, 10);
    const glow = ctx.createRadialGradient(dr.x + dr.w / 2, dr.y + 22, 4, dr.x + dr.w / 2, dr.y + 22, 60);
    glow.addColorStop(0, 'rgba(255, 215, 120, 0.55)');
    glow.addColorStop(1, 'rgba(255, 215, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(dr.x - 40, dr.y - 10, dr.w + 80, dr.h + 40);
    // Moon gear resting inside (until taken).
    if (!state.gearTaken) {
      drawMoonGear(ctx, dr.x + dr.w / 2, dr.y + 24, 16);
    }
  } else {
    ctx.fillStyle = '#5d3f22';
    ctx.fillRect(dr.x, dr.y, dr.w, dr.h);
    ctx.strokeStyle = '#2c1a0d'; ctx.lineWidth = 2;
    ctx.strokeRect(dr.x, dr.y, dr.w, dr.h);
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(dr.x + dr.w / 2, dr.y + dr.h / 2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a6c33';
    ctx.beginPath(); ctx.arc(dr.x + dr.w / 2, dr.y + dr.h / 2, 3, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawMoonGear(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#e8b64c';
  ctx.strokeStyle = '#8a6c33';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-3, -r - 7, 6, 9);
    ctx.strokeRect(-3, -r - 7, 6, 9);
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a6c33';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a16';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
  // Crescent cut.
  ctx.fillStyle = '#f7efc8';
  ctx.beginPath(); ctx.arc(-r * 0.1, -r * 0.05, r * 0.5, 0.6, Math.PI * 1.5); ctx.fill();
  ctx.restore();
}

export function drawLantern(ctx, lit, t) {
  const { x, y } = LAYOUT.lantern;
  // Chain from the beam.
  ctx.strokeStyle = '#241408';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(x, y - 26); ctx.stroke();
  if (lit) {
    const flick = 0.85 + Math.sin(t / 130) * 0.08 + Math.sin(t / 47) * 0.05;
    const glow = ctx.createRadialGradient(x, y, 6, x, y, 220 * flick);
    glow.addColorStop(0, 'rgba(255, 205, 100, 0.5)');
    glow.addColorStop(0.5, 'rgba(255, 180, 60, 0.16)');
    glow.addColorStop(1, 'rgba(255, 180, 60, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 220, y - 220, 440, 440);
  }
  // Lantern body.
  ctx.fillStyle = '#2c1a0d';
  ctx.beginPath(); ctx.moveTo(x - 16, y - 24); ctx.lineTo(x + 16, y - 24); ctx.lineTo(x + 12, y + 24); ctx.lineTo(x - 12, y + 24); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#a8843c'; ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = lit ? '#ffd97a' : '#3a2a16';
  ctx.fillRect(x - 10, y - 16, 20, 34);
  ctx.fillStyle = '#a8843c';
  ctx.fillRect(x - 18, y - 28, 36, 5);
  ctx.fillRect(x - 14, y + 24, 28, 4);
}

export function drawCat(ctx, t) {
  const { x, y } = LAYOUT.cat;
  const breathe = 1 + Math.sin(t / 900) * 0.02;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(breathe, breathe);
  // Curled sleeping cat: body ellipse, head, tail curl, ear.
  ctx.fillStyle = '#3a2e22';
  ctx.beginPath(); ctx.ellipse(0, 0, 46, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3a28';
  ctx.beginPath(); ctx.ellipse(-6, -4, 38, 15, 0, 0, Math.PI * 2); ctx.fill();
  // Head tucked on paws.
  ctx.fillStyle = '#3a2e22';
  ctx.beginPath(); ctx.arc(34, -6, 16, 0, Math.PI * 2); ctx.fill();
  // Ears.
  ctx.beginPath(); ctx.moveTo(24, -18); ctx.lineTo(28, -28); ctx.lineTo(34, -19); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(38, -20); ctx.lineTo(44, -29); ctx.lineTo(48, -18); ctx.closePath(); ctx.fill();
  // Tail curling around.
  ctx.strokeStyle = '#3a2e22';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-8, 4, 34, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
  // Stripes.
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, -16); ctx.lineTo(-16, -6);
  ctx.moveTo(-8, -18); ctx.lineTo(-5, -8);
  ctx.moveTo(4, -17); ctx.lineTo(6, -7);
  ctx.stroke();
  ctx.restore();
}

export function drawDust(ctx, t) {
  const rng = mulberry32(1234);
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const bx = rng() * W, by = rng() * 560;
    const drift = Math.sin(t / 1600 + i * 1.7) * 14;
    const twinkle = 0.25 + 0.55 * Math.abs(Math.sin(t / 700 + i));
    ctx.fillStyle = `rgba(255, 230, 170, ${twinkle * 0.5})`;
    ctx.beginPath(); ctx.arc(bx + drift, by + Math.sin(t / 2300 + i) * 8, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawMidnightGlow(ctx, t) {
  // Golden rays bursting from the clock when it chimes midnight.
  const cx = LAYOUT.clock.x, cy = LAYOUT.clock.faceY;
  const pulse = 0.5 + 0.2 * Math.sin(t / 300);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t / 9000;
    const grad = ctx.createLinearGradient(cx, cy, cx + Math.cos(a) * 700, cy + Math.sin(a) * 700);
    grad.addColorStop(0, `rgba(255, 210, 110, ${0.20 * pulse})`);
    grad.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - 0.05) * 700, cy + Math.sin(a - 0.05) * 700);
    ctx.lineTo(cx + Math.cos(a + 0.05) * 700, cy + Math.sin(a + 0.05) * 700);
    ctx.closePath(); ctx.fill();
  }
  const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, 260);
  halo.addColorStop(0, `rgba(255, 220, 130, ${0.35 * pulse})`);
  halo.addColorStop(1, 'rgba(255, 220, 130, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - 260, cy - 260, 520, 520);
  ctx.restore();
}

// One-time static background: walls, floor, shelves, window, clock case, desk.
export function paintBackground() {
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const ctx = off.getContext('2d');
  const rng = mulberry32(20261206);
  plankWall(ctx, rng);
  floorBoards(ctx, rng);
  shelves(ctx);
  windowFrame(ctx);
  clockCase(ctx);
  return off;
}
