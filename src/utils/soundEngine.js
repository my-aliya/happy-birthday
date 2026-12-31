/**
 * Hybrid Audio Engine (Custom music.mp3 + Synthesized Music-Box Fallback)
 * -----------------------------------------------------------------------
 * 1. Replace `public/music.mp3` with your own song to play it automatically.
 * 2. If `music.mp3` is empty or unavailable, smoothly falls back to a gentle
 *    built-in Web Audio music-box melody so the experience always works.
 * 3. Never autoplays without user interaction.
 */

const SONG_START_SECONDS = 29;

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.audioEl = null;
    this.isMuted = true;
    this.melodyTimer = null;
    this.stepIndex = 0;
    this.hasUnlocked = false;
    this.hasInitializedStart = false;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.hasUnlocked = true;
    return this.ctx;
  }

  ensureAudioElement() {
    if (typeof window === 'undefined') return null;
    if (!this.audioEl) {
      const audio = new Audio(`${import.meta.env.BASE_URL}music.mp3`);
      audio.preload = 'metadata';
      audio.volume = 0.55;

      const seekToStart = () => {
        if (!this.hasInitializedStart && audio.readyState >= 1) {
          audio.currentTime =
            audio.duration && audio.duration > SONG_START_SECONDS
              ? SONG_START_SECONDS
              : 0;
          this.hasInitializedStart = true;
        }
      };

      audio.addEventListener('loadedmetadata', seekToStart);
      audio.addEventListener('ended', () => {
        audio.currentTime =
          audio.duration && audio.duration > SONG_START_SECONDS
            ? SONG_START_SECONDS
            : 0;
        if (!this.isMuted) {
          audio.play().catch(() => {});
        }
      });

      this.audioEl = audio;
    }
    return this.audioEl;
  }

  playTone(freq, duration = 0.8, volume = 0.14, type = 'sine', delay = 0) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  startSynthFallback() {
    if (this.melodyTimer || this.isMuted) return;

    const melody = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88,
      329.63, 392.0, 493.88, 587.33, 493.88, 392.0,
      349.23, 440.0, 523.25, 698.46, 659.25, 523.25,
    ];

    const playNext = () => {
      if (this.isMuted) return;
      const freq = melody[this.stepIndex % melody.length];
      this.playTone(freq, 1.35, 0.09, 'sine');
      if (this.stepIndex % 6 === 0) {
        this.playTone(freq * 0.5, 2.4, 0.06, 'triangle');
      }
      this.stepIndex += 1;
    };

    playNext();
    this.melodyTimer = window.setInterval(playNext, 540);
  }

  startMusic() {
    this.ensureContext();
    this.isMuted = false;

    const audio = this.ensureAudioElement();
    if (audio) {
      if (!this.hasInitializedStart && audio.readyState >= 1) {
        audio.currentTime =
          audio.duration && audio.duration > SONG_START_SECONDS
            ? SONG_START_SECONDS
            : 0;
        this.hasInitializedStart = true;
      }
      audio.play().then(() => {
        if (!this.hasInitializedStart && audio.readyState >= 1) {
          audio.currentTime =
            audio.duration && audio.duration > SONG_START_SECONDS
              ? SONG_START_SECONDS
              : 0;
          this.hasInitializedStart = true;
        }
        // Custom music.mp3 is playing cleanly — ensure synth fallback is stopped
        if (this.melodyTimer) {
          window.clearInterval(this.melodyTimer);
          this.melodyTimer = null;
        }
      }).catch(() => {
        // Placeholder music.mp3 is empty or blocked — smoothly use music box
        this.startSynthFallback();
      });
    } else {
      this.startSynthFallback();
    }
  }

  stopMusic() {
    this.isMuted = true;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.melodyTimer) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  toggle() {
    if (this.isMuted) {
      this.startMusic();
      return true;
    }
    this.stopMusic();
    return false;
  }

  playChime() {
    if (this.isMuted) return;
    this.playTone(523.25, 0.55, 0.09, 'sine', 0);
    this.playTone(659.25, 0.65, 0.08, 'sine', 0.08);
    this.playTone(783.99, 0.9, 0.07, 'triangle', 0.16);
  }

  playSparkleBurst() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.95, 0.065, 'sine', idx * 0.055);
    });
  }

  playSoftClick() {
    if (this.isMuted) return;
    this.playTone(620, 0.18, 0.06, 'sine', 0);
  }

  playCandleBlow() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const bufferSize = ctx.sampleRate * 0.55;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.55);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }
}

export const soundEngine = new SoundEngine();
