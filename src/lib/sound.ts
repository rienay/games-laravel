// Procedural Web Audio API Sound Engine + Haptic Feedback
// Zero external audio files needed — works 100% offline in PWA!

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.muted = localStorage.getItem('lq_muted') === '1';
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('lq_muted', this.muted ? '1' : '0');
    }
    if (!this.muted) {
      this.playTap();
    }
    return this.muted;
  }

  private vibrate(pattern: number | number[]) {
    if (!this.muted && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.14,
    delay: number = 0,
    freqEnd?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Soft tactile pop for UI buttons & token chips */
  public playTap() {
    this.playTone(520, 0.055, 'triangle', 0.09, 0, 680);
    this.vibrate(8);
  }

  /** Crisp Duolingo-style ascending chime for correct answers */
  public playCorrect(combo: number = 1) {
    const semitoneBoost = Math.min(combo - 1, 6);
    const mult = Math.pow(2, semitoneBoost / 12);
    this.playTone(523.25 * mult, 0.12, 'triangle', 0.14, 0);     // C5
    this.playTone(659.25 * mult, 0.13, 'triangle', 0.15, 0.07);  // E5
    this.playTone(783.99 * mult, 0.18, 'sine', 0.16, 0.14);      // G5
    if (combo >= 3) {
      this.playTone(1046.5 * mult, 0.24, 'sine', 0.12, 0.21);    // C6 sparkle
    }
    this.vibrate([12, 25, 18]);
  }

  /** Gentle low descending tone for wrong answers */
  public playWrong() {
    this.playTone(240, 0.16, 'sawtooth', 0.08, 0, 190);
    this.playTone(185, 0.24, 'triangle', 0.12, 0.1, 140);
    this.vibrate([35, 30, 35]);
  }

  /** Celebratory fanfare when finishing a lesson or project */
  public playLessonComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.42 : 0.15, 'triangle', 0.15, idx * 0.085);
    });
    this.vibrate([15, 30, 15, 30, 40]);
  }

  /** Terminal / code runner execution sound */
  public playRunCode() {
    this.playTone(440, 0.06, 'sine', 0.09, 0, 660);
    this.playTone(880, 0.09, 'triangle', 0.09, 0.06);
    this.vibrate(12);
  }

  /** Heart lost sound */
  public playHeartLost() {
    this.playTone(330, 0.14, 'sine', 0.12, 0, 220);
    this.playTone(220, 0.22, 'sine', 0.12, 0.12, 150);
  }
}

export const sound = new SoundEngine();
