class CyberDashAudio {
  private ctx: AudioContext | null = null;
  private loopId: number | null = null;
  private step = 0;
  public isPlaying = false;
  public isMuted = false;

  private readonly bassNotes = [
    82.41, 82.41, 164.81, 82.41,
    65.41, 65.41, 130.81, 65.41,
    98.0, 98.0, 196.0, 98.0,
    73.42, 73.42, 146.83, 73.42,
  ];

  private readonly leadNotes = [
    329.63, 392.0, 493.88, 659.25,
    261.63, 329.63, 392.0, 523.25,
    392.0, 493.88, 587.33, 783.99,
    293.66, 369.99, 440.0, 587.33,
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
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  startBeat() {
    if (this.isPlaying || this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.step = 0;
    const tick = () => {
      if (!this.isPlaying || this.isMuted) return;
      const idx = this.step % this.bassNotes.length;
      this.playTone(this.bassNotes[idx], 'sawtooth', 0.14, 0.055);
      this.playTone(this.leadNotes[idx], 'square', 0.13, 0.032);
      this.step++;
    };
    tick();
    this.loopId = window.setInterval(tick, 155);
  }

  stopBeat() {
    this.isPlaying = false;
    if (this.loopId !== null) {
      clearInterval(this.loopId);
      this.loopId = null;
    }
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) this.stopBeat();
    else this.startBeat();
    return this.isMuted;
  }

  playCrash() {
    this.stopBeat();
    const ctx = this.getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(38, ctx.currentTime + 0.35);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.36);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  }

  playWin() {
    this.stopBeat();
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'triangle', 0.25, 0.09), i * 95);
    });
  }
}

export const dashAudio = new CyberDashAudio();
