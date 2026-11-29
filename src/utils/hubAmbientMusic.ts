class HubAmbientMusic {
  private ctx: AudioContext | null = null;
  private intervalId: number | null = null;
  private step = 0;
  public isPlaying = false;

  // Acordes suaves estilo menú de consola (Fmaj7 - Em7 - Dm7 - Cmaj7)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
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

  private playSoftNote(freq: number, duration = 0.85, volume = 0.045) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const chordIndex = Math.floor(this.step / 4) % this.chords.length;
      const noteIndex = this.step % 4;
      const freq = this.chords[chordIndex][noteIndex];

      // Nota arpegiada suave + bajo sutil al inicio de cada compás
      this.playSoftNote(freq * 2, 0.9, 0.038);
      if (noteIndex === 0) {
        this.playSoftNote(freq / 2, 1.8, 0.045);
      }
      this.step++;
    };

    tick();
    this.intervalId = window.setInterval(tick, 650);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }
}

export const hubMusic = new HubAmbientMusic();
