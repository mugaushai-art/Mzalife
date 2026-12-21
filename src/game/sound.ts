// Pure Web Audio API sound engine (zero external MP3/URL dependencies, mobile/offline safe)

export type DeathSoundId = 'sad_trombone' | 'church_bell' | 'custom_voice';

// Kept exported as empty string so zero external audio downloads happen on mobile/offline browsers
export const SAD_TROMBONE_URL = '';

const SOUND_STORAGE_KEY = 'mzansiSoundOn';

let cachedChurchBellUri: string | null = null;

export function getChurchBellDataUri(): string {
  if (cachedChurchBellUri) return cachedChurchBellUri;
  if (typeof window === 'undefined') return '';
  try {
    const sampleRate = 22050;
    const durationSec = 2.6;
    const numSamples = Math.floor(sampleRate * durationSec);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    const partials = [
      { freq: 220, amp: 0.45, decay: 1.5 },
      { freq: 440, amp: 0.3, decay: 2.0 },
      { freq: 523.25, amp: 0.22, decay: 2.5 },
      { freq: 659.25, amp: 0.14, decay: 3.1 },
      { freq: 880, amp: 0.08, decay: 4.0 },
    ];

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const strikeEnv = Math.min(1, t / 0.015);
      let sample = 0;
      for (const p of partials) {
        sample += Math.sin(2 * Math.PI * p.freq * t) * p.amp * Math.exp(-p.decay * t);
      }
      const val = Math.max(-1, Math.min(1, sample * strikeEnv * 0.7));
      view.setInt16(44 + i * 2, val < 0 ? val * 0x8000 : val * 0x7fff, true);
    }

    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    cachedChurchBellUri = `data:audio/wav;base64,${btoa(binary)}`;
    return cachedChurchBellUri;
  } catch {
    return '';
  }
}

function readInitialSoundOn(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

class SoundManager {
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private soundOn: boolean = readInitialSoundOn();

  ensureAudio(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.audioCtx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.audioCtx = new AudioCtx();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.setValueAtTime(this.soundOn ? 0.5 : 0, this.audioCtx.currentTime);
        this.masterGain.connect(this.audioCtx.destination);
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  private getReady(): { ctx: AudioContext; out: GainNode } | null {
    if (!this.soundOn) return null;
    const ctx = this.ensureAudio();
    if (!ctx || !this.masterGain) return null;
    return { ctx, out: this.masterGain };
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.4);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  setSoundOn(on: boolean) {
    this.soundOn = on;
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, on ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
    if (this.audioCtx && this.masterGain) {
      try {
        this.masterGain.gain.setValueAtTime(on ? 0.5 : 0, this.audioCtx.currentTime);
      } catch {
        // ignore audio errors
      }
    }
  }

  isSoundOn(): boolean {
    return this.soundOn;
  }

  setMuted(muted: boolean) {
    this.setSoundOn(!muted);
  }

  isMuted(): boolean {
    return !this.soundOn;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainVal = 0.2,
    delay = 0
  ) {
    try {
      const ready = this.getReady();
      if (!ready) return;
      const { ctx, out } = ready;
      const now = ctx.currentTime + delay;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // ignore audio errors
    }
  }

  /** Gunshot: bandpass noise burst + bass boom + crisp high click (separate gain nodes per shot) */
  playGunshot() {
    try {
      const ready = this.getReady();
      if (!ready) return;
      const { ctx, out } = ready;
      const now = ctx.currentTime;
      const shotBus = ctx.createGain();
      shotBus.gain.setValueAtTime(0.95, now);
      shotBus.connect(out);

      // 1) White noise crack (0.25s, bandpass 1000Hz)
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1000, now);
      filter.Q.setValueAtTime(0.9, now);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(1.0, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(shotBus);
      noise.start(now);
      noise.stop(now + 0.26);

      // 2) Bass punch (sine 150 -> 40Hz over 0.2s)
      const boom = ctx.createOscillator();
      const boomGain = ctx.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(150, now);
      boom.frequency.exponentialRampToValueAtTime(40, now + 0.2);
      boomGain.gain.setValueAtTime(0.8, now);
      boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      boom.connect(boomGain);
      boomGain.connect(shotBus);
      boom.start(now);
      boom.stop(now + 0.22);

      // 3) High snap click
      const click = ctx.createOscillator();
      const clickGain = ctx.createGain();
      click.type = 'triangle';
      click.frequency.setValueAtTime(2400, now);
      click.frequency.exponentialRampToValueAtTime(600, now + 0.025);
      clickGain.gain.setValueAtTime(0.45, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
      click.connect(clickGain);
      clickGain.connect(shotBus);
      click.start(now);
      click.stop(now + 0.03);
    } catch {
      // ignore audio errors
    }
  }

  /** Robbery scream: dual detuned sawtooth sweep + 30Hz LFO vibrato (0.8s, gain max 0.4) */
  playScream(gender?: string) {
    try {
      const ready = this.getReady();
      if (!ready) return;
      const { ctx, out } = ready;
      const now = ctx.currentTime;

      const isFemale = typeof gender === 'string' && /female|woman|girl/i.test(gender);
      const isMale = typeof gender === 'string' && /\bmale\b|man|boy/i.test(gender);

      const startHz = isFemale ? 900 : isMale ? 600 : 800;
      const peakHz = isFemale ? 1400 : isMale ? 900 : 1200;
      const endHz = isFemale ? 720 : isMale ? 500 : 600;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(1.4, now);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.4, now + 0.04);
      env.gain.setValueAtTime(0.38, now + 0.6);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(startHz, now);
      osc1.frequency.linearRampToValueAtTime(peakHz, now + 0.25);
      osc1.frequency.exponentialRampToValueAtTime(endHz, now + 0.8);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(startHz + 5, now);
      osc2.frequency.linearRampToValueAtTime(peakHz + 5, now + 0.25);
      osc2.frequency.exponentialRampToValueAtTime(endHz + 5, now + 0.8);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(30, now);
      lfoGain.gain.setValueAtTime(50, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfoGain.connect(osc2.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(env);
      env.connect(out);

      osc1.start(now);
      osc2.start(now);
      lfo.start(now);
      osc1.stop(now + 0.82);
      osc2.stop(now + 0.82);
      lfo.stop(now + 0.82);
    } catch {
      // ignore audio errors
    }
  }

  /** Punch: short noise slap + body thump */
  playPunch() {
    try {
      const ready = this.getReady();
      if (!ready) return;
      const { ctx, out } = ready;
      const now = ctx.currentTime;

      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.6, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(out);
      noise.start(now);
      noise.stop(now + 0.09);

      const thump = ctx.createOscillator();
      const tGain = ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(200, now);
      thump.frequency.exponentialRampToValueAtTime(80, now + 0.1);
      tGain.gain.setValueAtTime(0.65, now);
      tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      thump.connect(tGain);
      tGain.connect(out);
      thump.start(now);
      thump.stop(now + 0.11);
    } catch {
      // ignore audio errors
    }
  }

  /** Cash: two crisp sine blips 880Hz (0.08s) then 1320Hz (0.12s) */
  playCash() {
    this.playTone(880, 0.08, 'sine', 0.25, 0);
    this.playTone(1320, 0.12, 'sine', 0.25, 0.08);
  }

  /** Fail: sawtooth slide 300 -> 150Hz over 0.4s, gain 0.3 */
  playFail() {
    try {
      const ready = this.getReady();
      if (!ready) return;
      const { ctx, out } = ready;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.4);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.42);
    } catch {
      // ignore audio errors
    }
  }

  /** Success: sequential sine 523Hz, 659Hz, 784Hz (0.15s each) */
  playSuccess() {
    this.playTone(523, 0.15, 'sine', 0.22, 0);
    this.playTone(659, 0.15, 'sine', 0.22, 0.15);
    this.playTone(784, 0.18, 'sine', 0.24, 0.3);
  }

  /** Click: tiny sine 1000Hz 0.03s, gain 0.1 */
  playClick() {
    this.playTone(1000, 0.03, 'sine', 0.1, 0);
  }

  /** Popup: sine 600Hz 0.1s */
  playPopup() {
    this.playTone(600, 0.1, 'sine', 0.16, 0);
  }

  // Backwards-compatible aliases so existing callers use the upgraded engine automatically
  playAgeChime() {
    this.playClick();
  }

  playCashSound() {
    this.playCash();
  }

  playEventAlert() {
    this.playPopup();
  }

  playSuccessChord() {
    this.playSuccess();
  }

  playWarningTone() {
    this.playFail();
  }

  playNewsDing() {
    this.playTone(987.77, 0.08, 'sine', 0.14, 0);
    this.playTone(1318.51, 0.14, 'sine', 0.14, 0.065);
  }

  playSadTromboneFallback() {
    this.playTone(311.13, 0.28, 'sawtooth', 0.16, 0);
    this.playTone(293.66, 0.28, 'sawtooth', 0.16, 0.28);
    this.playTone(277.18, 0.28, 'sawtooth', 0.16, 0.56);
    this.playTone(261.63, 0.72, 'sawtooth', 0.18, 0.84);
  }

  playChurchBellFallback() {
    this.playTone(220, 1.8, 'sine', 0.25, 0);
    this.playTone(440, 1.4, 'sine', 0.16, 0);
    this.playTone(523.25, 1.1, 'sine', 0.12, 0);
  }
}

export const soundFX = new SoundManager();
