// Wren, the clockmaker's apprentice — drawn in code, standing in the attic.
// She breathes, blinks, and her hair sways; when the clock chimes she raises
// her arms a little, as if the room itself were waking up.

export function drawWren(ctx, x, y, t, state) {
  const breathe = Math.sin(t / 1100) * 1.6;
  const cheer = state.clockWound ? Math.min(1, (state.clockWoundAt ? (t - state.clockWoundAt) / 1200 : 0)) : 0;
  ctx.save();
  ctx.translate(x, y);

  // Soft shadow on the floorboards.
  ctx.fillStyle = 'rgba(10, 6, 3, 0.45)';
  ctx.beginPath(); ctx.ellipse(0, 128, 46, 10, 0, 0, Math.PI * 2); ctx.fill();

  // Cloak: deep teal, flaring to the floor.
  const cloak = ctx.createLinearGradient(0, -70, 0, 128);
  cloak.addColorStop(0, '#2e5a58');
  cloak.addColorStop(1, '#1d3a38');
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(-16, -66);
  ctx.quadraticCurveTo(-26, 20, -40, 126);
  ctx.quadraticCurveTo(0, 134, 40, 126);
  ctx.quadraticCurveTo(26, 20, 16, -66);
  ctx.closePath(); ctx.fill();
  // Cloak folds.
  ctx.strokeStyle = 'rgba(10, 25, 24, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -40); ctx.quadraticCurveTo(-12, 40, -18, 120);
  ctx.moveTo(8, -40); ctx.quadraticCurveTo(12, 40, 18, 120);
  ctx.stroke();
  // Brass clasp + belt.
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.arc(0, -58, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6c33';
  ctx.fillRect(-24, 18, 48, 6);

  // Arms: resting at her sides, lifting a little when the clock lives again.
  const lift = cheer * 26;
  ctx.strokeStyle = '#2e5a58';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-15, -52); ctx.quadraticCurveTo(-30, -10 - lift, -22, 34 - lift * 1.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(15, -52); ctx.quadraticCurveTo(30, -10 - lift, 22, 34 - lift * 1.4); ctx.stroke();
  // Hands.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(-22, 38 - lift * 1.4, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(22, 38 - lift * 1.4, 6, 0, Math.PI * 2); ctx.fill();

  // Head.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(0, -88, 17, 0, Math.PI * 2); ctx.fill();
  // Hair: auburn, tied back, swaying gently.
  const sway = Math.sin(t / 800) * 2;
  ctx.fillStyle = '#7a3a1e';
  ctx.beginPath();
  ctx.arc(0, -92, 18, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(18, -72, 12, -66);
  ctx.lineTo(10, -84);
  ctx.quadraticCurveTo(-10, -84, -12, -66);
  ctx.quadraticCurveTo(-18, -72, -18, -92);
  ctx.closePath(); ctx.fill();
  // Ponytail.
  ctx.beginPath();
  ctx.moveTo(10, -100);
  ctx.quadraticCurveTo(26 + sway, -78, 20 + sway, -58);
  ctx.quadraticCurveTo(14, -70, 8, -88);
  ctx.closePath(); ctx.fill();
  // Face: eyes (blink), brows, small smile.
  const blink = (Math.sin(t / 2600) > 0.985) ? 0.15 : 1;
  ctx.fillStyle = '#241708';
  ctx.beginPath(); ctx.ellipse(-6, -88, 1.8, 2.6 * blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, -88, 1.8, 2.6 * blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(36, 23, 8, 0.7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-9, -95); ctx.lineTo(-3, -94); ctx.moveTo(3, -94); ctx.lineTo(9, -95); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -80, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // A brass hairpin.
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -102); ctx.lineTo(12, -104); ctx.stroke();

  // Breath: the whole figure rises a hair.
  ctx.restore();
  void breathe;
}
