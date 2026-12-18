// Procedural Niagara roar built from layered filtered noise (Web Audio API).
export class NiagaraAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.started = false;
    this.playing = false;
  }
  _build() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    const ctx = new Ctx();
    this.ctx = ctx;
    const sr = ctx.sampleRate, len = sr * 5;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, brown = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        // pink-ish noise
        b0 = 0.99765 * b0 + white * 0.0990460;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        d[i] = (white * 0.18 + b0 + b1 + b2) * 0.22;
      }
    }
    this.buffer = buf;
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);
    this.master = master;

    const layer = (type, freq, q, gain, lfoFreq, lfoDepth, pan) => {
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = gain;
      const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (p) p.pan.value = pan;
      src.connect(f); f.connect(g);
      if (p) { g.connect(p); p.connect(master); } else g.connect(master);
      // slow swell
      const lfo = ctx.createOscillator(); lfo.frequency.value = lfoFreq;
      const lg = ctx.createGain(); lg.gain.value = gain * lfoDepth;
      lfo.connect(lg); lg.connect(g.gain);
      src.start(0); lfo.start(0);
    };
    layer('lowpass', 170, 0.6, 0.52, 0.07, 0.18, 0.0);
    layer('lowpass', 520, 0.8, 0.26, 0.11, 0.22, -0.15);
    layer('bandpass', 1350, 0.55, 0.22, 0.17, 0.2, 0.2);
    layer('highpass', 3600, 0.7, 0.065, 0.23, 0.3, 0.0);
    layer('bandpass', 430, 0.9, 0.18, 0.05, 0.25, 0.3);
    this.started = true;
    return true;
  }
  async toggle() {
    if (!this.started) {
      if (!this._build()) return false;
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    const now = this.ctx.currentTime;
    this.playing = !this.playing;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(this.playing ? 0.55 : 0.0, now + (this.playing ? 1.4 : 0.5));
    return this.playing;
  }
}
