class NeonSnakeAudio {
  private ctx: AudioContext | null = null;
  private loopId: number | null = null;
  private step = 0;
  public isPlaying = false;
  public isMuted = false;

  // Progresión Cyberpunk en La menor (Am - F - C - G)
  private readonly bassSequence = [
    110.0, 110.0, 220.0, 110.0,
    87.31, 87.31, 174.61, 87.31,
    130.81, 130.81, 261.63, 130.81,
    98.0, 98.0, 196.0, 98.0,
  ];

  private readonly leadSequence = [
    440.0, 0, 523.25, 659.25,
    349.23, 0, 440.0, 523.25,
    523.25, 659.25, 783.99, 659.25,
    392.0, 493.88, 587.33, 493.88,
  ];

  private getContext(): AudioContext | null {
    if (this.isMuted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playSynthNote(
    freq: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    filterFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx || freq <= 0) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    if (filterFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  startMusic() {
    if (this.isPlaying || this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying || this.isMuted) return;
      const idx = this.step % this.bassSequence.length;

      this.playSynthNote(this.bassSequence[idx], 'sawtooth', 0.16, 0.055, 520);

      const leadFreq = this.leadSequence[idx];
      if (leadFreq > 0) {
        this.playSynthNote(leadFreq, 'triangle', 0.19, 0.035, 1600);
      }

      this.step++;
    };

    tick();
    this.loopId = window.setInterval(tick, 185);
  }

  stopMusic() {
    this.isPlaying = false;
    if (this.loopId !== null) {
      clearInterval(this.loopId);
      this.loopId = null;
    }
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isMuted;
  }

  playEat() {
    const ctx = this.getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880.0, ctx.currentTime + 0.055);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.14);
  }

  playCrash() {
    this.stopMusic();
    const ctx = this.getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.38);
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  }
}

export const snakeAudio = new NeonSnakeAudio();
