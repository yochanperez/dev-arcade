class BgmPlayer {
  private audio: HTMLAudioElement | null = null;
  private currentSrc = '';
  public isMuted = false;

  play(src: string, volume = 0.35) {
    if (typeof window === 'undefined') return;

    if (!this.audio || this.currentSrc !== src) {
      this.stop();
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.volume = volume;
      this.currentSrc = src;
    }

    if (!this.isMuted) {
      this.audio.play().catch(() => {});
    }
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
  }

  toggleMute(src?: string): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.pause();
    } else if (src) {
      this.play(src);
    } else if (this.audio) {
      this.audio.play().catch(() => {});
    }
    return this.isMuted;
  }
}

export const bgm = new BgmPlayer();
