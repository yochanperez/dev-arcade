import { bgm } from './bgmPlayer';

class HubAmbientMusic {
  public isPlaying = false;

  start() {
    this.isPlaying = true;
    bgm.isMuted = false;
    bgm.play('/audio/menu.mp3', 0.32);
  }

  stop() {
    this.isPlaying = false;
    bgm.stop();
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
