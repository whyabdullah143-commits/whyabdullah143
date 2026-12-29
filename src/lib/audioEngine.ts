/**
 * Procedural futuristic ambient soundtrack synthesizer powered by Web Audio API.
 * Zero external audio files, zero licensing friction, starts only after user interaction.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private chordTimer: number | null = null;
  private isPlaying = false;
  private volume = 0.28;
  private chordIndex = 0;

  // Lush cinematic minor 9th / suspended harmonic progressions (Hz)
  private readonly chords: number[][] = [
    [65.41, 130.81, 155.56, 196.0, 233.08, 293.66], // Cm9
    [51.91, 103.83, 155.56, 196.0, 233.08, 311.13], // Abmaj9
    [58.27, 116.54, 174.61, 207.65, 261.63, 349.23], // Bb6sus
    [55.0, 110.0, 164.81, 196.0, 246.94, 293.66], // Am9
  ];

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 64;
    this.analyser.smoothingTimeConstant = 0.85;

    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.ratio.value = 4;

    this.masterGain.connect(compressor);
    compressor.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
  }

  private playChord() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const notes = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    const duration = 7.4;

    // Gentle low-pass filter sweep for atmospheric depth
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(860, now + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(210, now + duration);
    filter.Q.value = 1.1;

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.exponentialRampToValueAtTime(0.24, now + 2.2);
    chordGain.gain.exponentialRampToValueAtTime(0.16, now + duration - 1.6);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.6);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 2.5) * 4.2, now);

      const voiceGain = this.ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.36 : 0.14 / (1 + idx * 0.2);

      osc.connect(voiceGain);
      voiceGain.connect(filter);

      osc.start(now);
      osc.stop(now + duration + 0.8);
    });
  }

  public async start(volume?: number): Promise<boolean> {
    if (typeof volume === 'number') {
      this.volume = Math.max(0, Math.min(1, volume));
    }
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return false;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.001, this.volume * 0.5), now + 1.1);

    this.playChord();
    this.chordTimer = window.setInterval(() => {
      this.playChord();
    }, 6800);

    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(Math.max(0.0001, this.volume * 0.5), now, 0.08);
    }
  }

  public getWaveform(outArray: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser || !this.isPlaying) return false;
    this.analyser.getByteFrequencyData(outArray);
    return true;
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientAudioEngine();
