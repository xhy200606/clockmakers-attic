// Dialogue: the parchment bar at the bottom of the screen. Lines arrive with
// a speaker (Wren, or the narrator in italics) and type out letter by letter;
// clicking the bar (or pressing Space) finishes the line, then the next one.

export class Dialogue {
  constructor() {
    this.box = document.getElementById('dialogue');
    this.speakerEl = document.getElementById('speaker');
    this.lineEl = document.getElementById('line');
    this.continueEl = document.getElementById('continue');
    this.queue = [];
    this.current = null;
    this.timer = null;
    this.onDone = null;
    this.box.addEventListener('click', () => this.advance());
  }

  // Say a line. `speaker` is 'Wren' or 'Narrator'; `after` runs when the queue empties.
  say(speaker, text, after) {
    this.queue.push({ speaker, text, after });
    if (!this.current) this.next();
  }

  sayMany(lines, after) {
    lines.forEach((l) => this.queue.push({ speaker: l[0], text: l[1] }));
    if (after) this.queue[this.queue.length - 1].after = after;
    if (!this.current) this.next();
  }

  next() {
    const item = this.queue.shift();
    if (!item) {
      this.current = null;
      this.box.classList.add('hidden');
      if (this.onDone) { const f = this.onDone; this.onDone = null; f(); }
      return;
    }
    this.current = item;
    this.box.classList.remove('hidden');
    this.speakerEl.textContent = item.speaker;
    this.lineEl.innerHTML = '';
    if (item.speaker === 'Narrator') this.lineEl.innerHTML = '<span class="narrator"></span>';
    const target = item.speaker === 'Narrator' ? this.lineEl.querySelector('.narrator') : this.lineEl;
    this.continueEl.style.visibility = 'hidden';
    let i = 0;
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      i += 1;
      target.textContent = item.text.slice(0, i);
      if (i >= item.text.length) {
        clearInterval(this.timer);
        this.timer = null;
        this.continueEl.style.visibility = this.queue.length ? 'visible' : 'hidden';
      }
    }, 18);
  }

  // Finish the current line instantly, or move to the next line.
  advance() {
    if (!this.current) return;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
      const target = this.current.speaker === 'Narrator'
        ? this.lineEl.querySelector('.narrator') : this.lineEl;
      target.textContent = this.current.text;
      this.continueEl.style.visibility = this.queue.length ? 'visible' : 'hidden';
    } else if (this.queue.length) {
      this.next();
    } else {
      this.next();
    }
  }

  busy() { return !!this.current; }
}
