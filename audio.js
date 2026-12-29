// 溫暖輕柔的 Web Audio API 配樂與音效引擎（免外部音檔、100% 離線運作）
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmTimer = null;
    this.currentTheme = null;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (!this.enabled) return false;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopBGM();
    } else if (this.currentTheme) {
      this.playBGM(this.currentTheme);
    }
    return this.enabled;
  }

  playTone(freq, duration, type = 'triangle', volume = 0.08, delay = 0) {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playStep() {
    this.playTone(180 + Math.random() * 45, 0.045, 'triangle', 0.025);
  }

  playBlip(pitch = 420) {
    this.playTone(pitch + (Math.random() - 0.5) * 30, 0.055, 'sine', 0.045);
  }

  playSelect() {
    this.playTone(523.25, 0.09, 'triangle', 0.06, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.06, 0.06);
  }

  playGoodDeed() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.25, 'triangle', 0.07, i * 0.07));
  }

  playJesusMoment() {
    // 溫暖聖詠和弦（C大調掛留→解決）
    const chord1 = [261.63, 329.63, 392.0, 523.25];
    const chord2 = [293.66, 392.0, 493.88, 587.33];
    const chord3 = [261.63, 329.63, 392.0, 523.25, 659.25];
    chord1.forEach((n) => this.playTone(n, 0.9, 'sine', 0.05, 0));
    chord2.forEach((n) => this.playTone(n, 0.9, 'sine', 0.045, 0.55));
    chord3.forEach((n) => this.playTone(n, 1.4, 'sine', 0.055, 1.1));
  }

  playSplash() {
    this.playTone(392, 0.12, 'sine', 0.05, 0);
    this.playTone(587.33, 0.18, 'sine', 0.06, 0.09);
    this.playTone(880, 0.28, 'sine', 0.05, 0.18);
  }

  stopBGM() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  playBGM(themeName) {
    this.currentTheme = themeName;
    this.stopBGM();
    if (!this.enabled) return;

    const themes = {
      milan: {
        tempo: 520,
        notes: [392.0, 440.0, 493.88, 523.25, 493.88, 440.0, 392.0, 329.63, 349.23, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63, 0],
        bass: [196.0, 0, 196.0, 0, 164.81, 0, 164.81, 0, 174.61, 0, 174.61, 0, 146.83, 0, 196.0, 0]
      },
      school: {
        tempo: 440,
        notes: [523.25, 587.33, 659.25, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 493.88, 523.25, 587.33, 659.25, 523.25, 0],
        bass: [261.63, 0, 196.0, 0, 220.0, 0, 196.0, 0, 174.61, 0, 196.0, 0, 261.63, 0, 196.0, 0]
      },
      seaside: {
        tempo: 580,
        notes: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63, 0, 293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63, 0],
        bass: [164.81, 0, 0, 196.0, 164.81, 0, 0, 0, 146.83, 0, 0, 174.61, 130.81, 0, 0, 0]
      },
      church: {
        tempo: 720,
        notes: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 392.0, 349.23, 440.0, 392.0, 329.63, 293.66, 329.63, 261.63, 0],
        bass: [130.81, 0, 130.81, 0, 164.81, 0, 164.81, 0, 174.61, 0, 196.0, 0, 130.81, 0, 130.81, 0]
      },
      assisi: {
        tempo: 600,
        notes: [440.0, 493.88, 523.25, 659.25, 587.33, 523.25, 493.88, 440.0, 392.0, 440.0, 523.25, 493.88, 440.0, 392.0, 329.63, 0],
        bass: [220.0, 0, 174.61, 0, 196.0, 0, 220.0, 0, 174.61, 0, 196.0, 0, 220.0, 0, 164.81, 0]
      }
    };

    const theme = themes[themeName] || themes.milan;
    this.stepIndex = 0;

    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const idx = this.stepIndex % theme.notes.length;
      const mel = theme.notes[idx];
      const bas = theme.bass[idx];
      if (mel > 0) this.playTone(mel, theme.tempo / 1000 * 1.15, 'sine', 0.032);
      if (bas > 0) this.playTone(bas, theme.tempo / 1000 * 1.6, 'triangle', 0.022);
      this.stepIndex++;
    }, theme.tempo);
  }
}

window.soundEngine = new SoundEngine();
