// Inventory items and their canvas-drawn icons. Every icon is drawn in code
// on a small canvas, so the inventory strip needs no image assets.

export const ITEMS = {
  key: {
    id: 'key',
    name: 'Brass Key',
    blurb: 'Father\u2019s desk key, warm from my pocket.',
  },
  watch: {
    id: 'watch',
    name: 'Pocket Watch',
    blurb: 'It stopped at 11:58 too. Two minutes to midnight.',
  },
  gear: {
    id: 'gear',
    name: 'Moon Gear',
    blurb: 'A gear shaped like a crescent moon. It fits the clock.',
  },
  letter: {
    id: 'letter',
    name: 'Father\u2019s Letter',
    blurb: 'Sealed with wax, in Father\u2019s hand.',
  },
};

// Draw one item's icon into ctx, centred in a `size` x `size` box.
export function drawItemIcon(ctx, id, size) {
  const s = size / 48; // icons are authored on a 48x48 grid
  ctx.save();
  ctx.scale(s, s);
  ctx.translate(24, 24);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (id === 'key') {
    ctx.strokeStyle = '#e8b64c';
    ctx.fillStyle = '#e8b64c';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-8, 0, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(20, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(14, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(20, 7); ctx.stroke();
    ctx.fillStyle = '#8a6c33';
    ctx.beginPath(); ctx.arc(-8, 0, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'watch') {
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(0, 2, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7efc8';
    ctx.beginPath(); ctx.arc(0, 2, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2a16';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.sin(a) * 10, 2 - Math.cos(a) * 10);
      ctx.lineTo(Math.sin(a) * 11.5, 2 - Math.cos(a) * 11.5);
      ctx.stroke();
    }
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(6, 4); ctx.stroke();
    ctx.strokeStyle = '#8a6c33';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, -18); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -19, 3, 0, Math.PI * 2); ctx.stroke();
  } else if (id === 'gear') {
    ctx.fillStyle = '#e8b64c';
    ctx.strokeStyle = '#8a6c33';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.rotate((i / 8) * Math.PI * 2);
      ctx.fillRect(-3, -22, 6, 8);
      ctx.strokeRect(-3, -22, 6, 8);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f7efc8';
    ctx.beginPath(); ctx.arc(-2, -1, 7, 0.6, Math.PI * 1.5); ctx.fill();
    ctx.fillStyle = '#3a2a16';
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'letter') {
    ctx.fillStyle = '#f3e6c0';
    ctx.strokeStyle = '#8a6c33';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.rect(-14, -11, 28, 22); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#6b4e1e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-9, -4); ctx.lineTo(9, -4);
    ctx.moveTo(-9, 1); ctx.lineTo(9, 1);
    ctx.moveTo(-9, 6); ctx.lineTo(4, 6);
    ctx.stroke();
    ctx.fillStyle = '#a33327';
    ctx.beginPath(); ctx.arc(9, 7, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
