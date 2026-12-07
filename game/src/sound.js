// Tiny WebAudio synth: no audio files, everything is oscillators and noise.
// Sounds start only after a user gesture (the Begin button), as browsers require.

export class Sound {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone(freq, dur, type, vol, when = 0, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  click() { this.tone(660, 0.07, 'triangle', 0.12); }

  deny() { this.tone(180, 0.16, 'sine', 0.12, 0, 120); }

  drawer() {
    this.tone(140, 0.5, 'sawtooth', 0.05, 0, 90);
    this.tone(90, 0.4, 'sine', 0.1, 0.08, 60);
  }

  success() {
    this.tone(523, 0.18, 'triangle', 0.14);
    this.tone(659, 0.18, 'triangle', 0.14, 0.09);
    this.tone(784, 0.3, 'triangle', 0.16, 0.18);
  }

  chime() {
    // A struck bell: fundamental + bright partials, twelve slow tolls.
    for (let i = 0; i < 3; i++) {
      const base = 392;
      this.tone(base, 1.6, 'sine', 0.22, i * 0.55);
      this.tone(base * 2.76, 0.9, 'sine', 0.08, i * 0.55);
      this.tone(base * 5.4, 0.5, 'sine', 0.04, i * 0.55);
    }
    this.success();
  }

  page() {
    this.tone(1200, 0.08, 'triangle', 0.06, 0, 900);
    this.tone(900, 0.12, 'triangle', 0.05, 0.06, 1400);
  }

  purr() {
    this.tone(90, 0.5, 'sawtooth', 0.05, 0, 70);
    this.tone(120, 0.4, 'sine', 0.06, 0.1, 90);
  }
}
