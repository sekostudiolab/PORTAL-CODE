// Tarayıcı içi Web Audio API ses sentez motoru (harici MP3 gerektirmez)
// AudioContext yalnızca kullanıcı etkileşimi ("Başlat") ile açılır ve durdurmada tüm düğümler temizlenir.

class HookAudioEngine {
  constructor() {
    this.ctx = null;
    this.intervalId = null;
    this.activeNodes = new Set();
    this.running = false;
    this.runToken = 0;
  }

  async ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Tarayıcı otomatik oynatma kısıtı olursa sessizce devam et
      }
    }
    return this.ctx;
  }

  registerNode(node) {
    this.activeNodes.add(node);
    return node;
  }

  playTone({ freq = 440, type = 'sine', duration = 0.14, gainVal = 0.08, endFreq = null, delay = 0 }) {
    const ctx = this.ctx;
    if (!ctx || !this.running) return;

    const now = ctx.currentTime + delay;
    const osc = this.registerNode(ctx.createOscillator());
    const gain = this.registerNode(ctx.createGain());

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // yoksay
      }
      this.activeNodes.delete(osc);
      this.activeNodes.delete(gain);
    };
  }

  async start(profile = 'countdown_alarm') {
    this.stop();
    const token = ++this.runToken;
    const ctx = await this.ensureContext();
    if (!ctx || token !== this.runToken) return;

    this.running = true;
    let step = 0;

    const triggerTick = () => {
      if (!this.running) return;
      step += 1;

      switch (profile) {
        case 'upbeat_pop': {
          // 130 BPM enerjik elektronik ritim
          const notes = [330, 440, 523.25, 659.25];
          this.playTone({ freq: notes[step % notes.length], type: 'triangle', duration: 0.16, gainVal: 0.09 });
          if (step % 2 === 1) {
            this.playTone({ freq: 110, endFreq: 55, type: 'sine', duration: 0.14, gainVal: 0.12 });
          }
          break;
        }
        case 'countdown_alarm': {
          // Hızlı metalik tik-tak geri sayım + kırmızı alarm bip
          this.playTone({ freq: step % 2 === 0 ? 1120 : 880, type: 'square', duration: 0.07, gainVal: 0.06 });
          if (step % 3 === 0) {
            this.playTone({ freq: 760, endFreq: 620, type: 'sawtooth', duration: 0.18, gainVal: 0.07, delay: 0.12 });
          }
          break;
        }
        case 'dramatic_pop': {
          // Sensasyonel bas vuruşu + yükselen parlak synth
          this.playTone({ freq: 140, endFreq: 58, type: 'sine', duration: 0.24, gainVal: 0.14 });
          this.playTone({ freq: 420 + (step % 4) * 90, endFreq: 780, type: 'sawtooth', duration: 0.22, gainVal: 0.06, delay: 0.08 });
          break;
        }
        case 'trend_bass': {
          // Trend bas-davul ritmi + hızlı kamera vızıltısı
          this.playTone({ freq: 95, endFreq: 48, type: 'triangle', duration: 0.18, gainVal: 0.15 });
          this.playTone({ freq: 240, endFreq: 900, type: 'sine', duration: 0.11, gainVal: 0.05, delay: 0.16 });
          break;
        }
        case 'thriller_siren': {
          // Gerilim drone + kalp atışı bas + uzak alarm
          this.playTone({ freq: 82, type: 'sawtooth', duration: 0.42, gainVal: 0.05 });
          this.playTone({ freq: 115, endFreq: 50, type: 'sine', duration: 0.14, gainVal: 0.14 });
          if (step % 2 === 0) {
            this.playTone({ freq: 540, endFreq: 720, type: 'sine', duration: 0.34, gainVal: 0.05, delay: 0.14 });
          }
          break;
        }
        case 'epic_mystery': {
          // Derin sinematik bas gümlemesi + gizemli yükselen akor
          this.playTone({ freq: 72, endFreq: 38, type: 'sine', duration: 0.4, gainVal: 0.15 });
          this.playTone({ freq: 220, type: 'triangle', duration: 0.38, gainVal: 0.05, delay: 0.06 });
          this.playTone({ freq: 330 + (step % 3) * 60, type: 'sine', duration: 0.35, gainVal: 0.04, delay: 0.12 });
          break;
        }
        default: {
          this.playTone({ freq: 640, type: 'sine', duration: 0.14, gainVal: 0.07 });
          break;
        }
      }
    };

    const intervalMs =
      profile === 'upbeat_pop'
        ? 460
        : profile === 'countdown_alarm'
          ? 420
          : profile === 'trend_bass'
            ? 480
            : profile === 'epic_mystery'
              ? 680
              : 540;

    triggerTick();
    this.intervalId = window.setInterval(triggerTick, intervalMs);
  }

  stop() {
    this.running = false;
    this.runToken += 1;
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.activeNodes.forEach((node) => {
      try {
        if (typeof node.stop === 'function') node.stop();
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch {
        // yoksay
      }
    });
    this.activeNodes.clear();
  }
}

export const hookAudioEngine = new HookAudioEngine();
