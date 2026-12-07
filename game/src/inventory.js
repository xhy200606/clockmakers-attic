// Inventory: the satchel strip at the bottom of the screen. Items are DOM
// slots whose icons are small canvases drawn by items.js. Click an item to
// select it (gold ring), click again (or Esc) to put it away.

import { ITEMS, drawItemIcon } from './items.js';

export class Inventory {
  constructor(onSelect) {
    this.items = [];
    this.selected = null;
    this.onSelect = onSelect;
    this.slotsEl = document.getElementById('inv-slots');
    this.render();
  }

  add(id) {
    if (!this.items.includes(id)) {
      this.items.push(id);
      this.render();
    }
  }

  has(id) { return this.items.includes(id); }

  remove(id) {
    this.items = this.items.filter((i) => i !== id);
    if (this.selected === id) this.selected = null;
    this.render();
  }

  select(id) {
    this.selected = this.selected === id ? null : id;
    this.render();
    if (this.onSelect) this.onSelect(this.selected);
  }

  clearSelection() {
    if (this.selected) {
      this.selected = null;
      this.render();
    }
  }

  selectByIndex(n) {
    const id = this.items[n];
    if (id) this.select(id);
  }

  render() {
    this.slotsEl.innerHTML = '';
    const shown = this.items.slice(0, 6);
    shown.forEach((id, i) => {
      const item = ITEMS[id];
      const slot = document.createElement('div');
      slot.className = 'inv-slot' + (this.selected === id ? ' selected' : '');
      slot.title = item.blurb;
      const key = document.createElement('span');
      key.className = 'inv-key';
      key.textContent = String(i + 1);
      const icon = document.createElement('canvas');
      icon.width = 48; icon.height = 48;
      drawItemIcon(icon.getContext('2d'), id, 48);
      const name = document.createElement('div');
      name.className = 'inv-name';
      name.textContent = item.name;
      slot.append(key, icon, name);
      slot.addEventListener('click', (e) => { e.stopPropagation(); this.select(id); });
      this.slotsEl.appendChild(slot);
    });
    // Empty slots keep the strip's shape.
    for (let i = shown.length; i < 2; i++) {
      const slot = document.createElement('div');
      slot.className = 'inv-slot empty';
      this.slotsEl.appendChild(slot);
    }
  }
}
