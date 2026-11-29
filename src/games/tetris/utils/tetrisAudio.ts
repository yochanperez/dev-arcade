class NeonTetrisAudio {
  private ctx: AudioContext | null = null;
  private loopId: number | null = null;
  private step = 0;
  public isPlaying = false;
  public isMuted = false;

  // Melodía inspirada en Korobeiniki (frecuencias en Hz y duración en pasos)
  private readonly melody: [number, number][] = [
    [659.25, 2], [493.88, 1], [523.25, 1], [587.33, 2], [523.25, 1], [493.88, 1],
    [440.00, 2], [440.00, 1], [523.25, 1], [659.25, 2], [587.33, 1], [523.25, 1],
    [493.88, 3], [523.25, 1], [587.33, 2], [659.25, 2],
    [523.25, 2], [440.00, 2], [440.00, 4],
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

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number) {
    const ctx = this.getContext();
    if (!ctx || freq <= 0) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  startMusic() {
    if (this.isPlaying || this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    this.isPlaying = true;
    let noteIndex = 0;
    let holdTicks = 0;

    const tick = () => {
      if (!this.isPlaying || this.isMuted) return;
      if (holdTicks <= 0) {
        const [freq, dur] = this.melody[noteIndex % this.melody.length];
        this.playTone(freq, 'square', dur * 0.16, 0.028);
        this.playTone(freq / 2, 'triangle', dur * 0.16, 0.035);
        holdTicks = dur;
        noteIndex++;
      }
      holdTicks--;
      this.step++;
    };

    tick();
    this.loopId = window.setInterval(tick, 175);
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
    if (this.isMuted) this.stopMusic();
    else this.startMusic();
    return this.isMuted;
  }

  playMove() {
    this.playTone(260, 'triangle', 0.045, 0.05);
  }

  playRotate() {
    this.playTone(480, 'sine', 0.07, 0.07);
  }

  playDrop() {
    this.playTone(140, 'sawtooth', 0.09, 0.08);
  }

  playLineClear(lines: number) {
    const notes = lines >= 4
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
      : [440, 554.37, 659.25];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'square', 0.14, 0.065), i * 55);
    });
  }

  playGameOver() {
    this.stopMusic();
    [330, 293.66, 261.63, 196].forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'sawtooth', 0.22, 0.08), i * 110);
    });
  }
}

export const tetrisAudio = new NeonTetrisAudio();
