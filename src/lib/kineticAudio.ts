// Subtle procedural Web Audio kinetic SFX (Gambit card flicks, electric charge sparks)
// Completely zero-dependency and strictly opt-in via navbar [SFX] toggle.

class KineticAudioEngine {
  private ctx: AudioContext | null = null;
  public enabled = false;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(on: boolean) {
    this.enabled = on;
    if (on) {
      const ctx = this.ensureContext();
      if (ctx) this.playSpark(0.18);
    }
  }

  /** Crisp playing-card snap / flick */
  public playCardFlick(pitch = 1.0) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.065);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 2.4);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600 * pitch, now);
    filter.frequency.exponentialRampToValueAtTime(380 * pitch, now + 0.06);
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
  }

  /** Kinetic magenta charge spark / click detonation */
  public playSpark(intensity = 0.25) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(280 + intensity * 420, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.16);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.16);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.055 * intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);

    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  /** Soft deep card-deal shutter chord */
  public playOpenDossier() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.playCardFlick(0.82);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.22);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }
}

export const kineticAudio = new KineticAudioEngine();
