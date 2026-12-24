const STORAGE_KEY_SFX = "serenemind_sfx_prefs_v1";

export interface SfxPrefs {
  enabled: boolean;
  volume: number; // 0..100
}

function loadPrefs(): SfxPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SFX);
    if (!raw) return { enabled: true, volume: 55 };
    const parsed = JSON.parse(raw) as Partial<SfxPrefs>;
    return {
      enabled: typeof parsed.enabled === "boolean" ? parsed.enabled : true,
      volume:
        typeof parsed.volume === "number" && Number.isFinite(parsed.volume)
          ? Math.max(0, Math.min(100, Math.round(parsed.volume)))
          : 55,
    };
  } catch {
    return { enabled: true, volume: 55 };
  }
}

class SoundEffectsEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private prefs: SfxPrefs = loadPrefs();

  public getPrefs(): SfxPrefs {
    return { ...this.prefs };
  }

  public updatePrefs(partial: Partial<SfxPrefs>): SfxPrefs {
    this.prefs = {
      enabled: partial.enabled ?? this.prefs.enabled,
      volume:
        typeof partial.volume === "number"
          ? Math.max(0, Math.min(100, Math.round(partial.volume)))
          : this.prefs.volume,
    };
    try {
      localStorage.setItem(STORAGE_KEY_SFX, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage quota errors
    }
    return { ...this.prefs };
  }

  private getContext(): AudioContext | null {
    if (!this.prefs.enabled || this.prefs.volume <= 0) return null;
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
        // Autoplay policy may wait for next gesture
      });
    }
    return this.ctx;
  }

  private get volScale(): number {
    return (this.prefs.volume / 100) * 0.45;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 1.4);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.4));
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private tone(
    ctx: AudioContext,
    opts: {
      freq: number;
      endFreq?: number;
      type?: OscillatorType;
      start?: number;
      dur: number;
      gain: number;
    }
  ) {
    const start = opts.start ?? ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = opts.type ?? "sine";
    osc.frequency.setValueAtTime(opts.freq, start);
    if (opts.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, opts.endFreq),
        start + opts.dur
      );
    }

    const peak = Math.max(0.0005, opts.gain * this.volScale);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(peak, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + opts.dur);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + opts.dur + 0.03);
  }

  /** Delicate soft UI tap */
  public playTap() {
    const ctx = this.getContext();
    if (!ctx) return;
    this.tone(ctx, { freq: 520, endFreq: 420, type: "sine", dur: 0.065, gain: 0.16 });
  }

  /** Gentle chat send blip */
  public playSend() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 440, endFreq: 660, type: "sine", start: now, dur: 0.11, gain: 0.22 });
  }

  /** Soft warm two-note AI reply chime */
  public playReceive() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 523.25, type: "sine", start: now, dur: 0.22, gain: 0.18 });
    this.tone(ctx, { freq: 659.25, type: "sine", start: now + 0.09, dur: 0.3, gain: 0.2 });
  }

  /** Gentle positive triad (reminder done / breath cycle / mood saved) */
  public playComplete() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      this.tone(ctx, {
        freq,
        type: "triangle",
        start: now + i * 0.08,
        dur: 0.34,
        gain: 0.2,
      });
    });
  }

  /** Subtle star shooter fire sound */
  public playShoot() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 720, endFreq: 380, type: "triangle", start: now, dur: 0.09, gain: 0.18 });
    this.tone(ctx, { freq: 1080, endFreq: 760, type: "sine", start: now, dur: 0.06, gain: 0.1 });
  }

  /** Cheerful bubble pop scaled softly with combo */
  public playCloudPop(combo = 1) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const lift = Math.min(260, (combo - 1) * 26);
    this.tone(ctx, {
      freq: 360 + lift * 0.6,
      endFreq: 780 + lift,
      type: "sine",
      start: now,
      dur: 0.13,
      gain: 0.28,
    });
    this.tone(ctx, {
      freq: 880 + lift,
      type: "triangle",
      start: now + 0.04,
      dur: 0.14,
      gain: 0.14,
    });
  }

  /** Soft muffled boss hit ping */
  public playBossHit() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 240, endFreq: 130, type: "triangle", start: now, dur: 0.12, gain: 0.28 });
    this.tone(ctx, { freq: 620, endFreq: 780, type: "sine", start: now, dur: 0.08, gain: 0.14 });
  }

  /** Celebratory sparkle fanfare when boss is defeated */
  public playBossDefeat() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.tone(ctx, {
        freq,
        type: "triangle",
        start: now + i * 0.075,
        dur: 0.42,
        gain: 0.26,
      });
    });
  }

  /** Ascending harp shimmer for castle upgrade */
  public playCastleUpgrade() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((freq, i) => {
      this.tone(ctx, {
        freq,
        type: "sine",
        start: now + i * 0.07,
        dur: 0.48,
        gain: 0.22,
      });
    });
  }

  /** Soft earthy seed plop */
  public playSeed() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 310, endFreq: 210, type: "sine", start: now, dur: 0.09, gain: 0.24 });
  }

  /** Delicate watering droplet trill */
  public playWater() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 480, endFreq: 740, type: "sine", start: now, dur: 0.11, gain: 0.2 });
    this.tone(ctx, { freq: 620, endFreq: 880, type: "sine", start: now + 0.07, dur: 0.13, gain: 0.16 });
  }

  /** Crystalline gentle bloom chord */
  public playBloom() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 987.77].forEach((freq, i) => {
      this.tone(ctx, {
        freq,
        type: "sine",
        start: now + i * 0.06,
        dur: 0.44,
        gain: 0.2,
      });
    });
  }

  /** Happy pop when harvesting a flower */
  public playHarvest() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.tone(ctx, { freq: 587.33, endFreq: 880, type: "sine", start: now, dur: 0.14, gain: 0.22 });
    this.tone(ctx, { freq: 1046.5, type: "sine", start: now + 0.08, dur: 0.26, gain: 0.16 });
  }

  /** Lush celebratory arpeggio when earning a random bouquet */
  public playBouquet() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      this.tone(ctx, {
        freq,
        type: i % 2 === 0 ? "triangle" : "sine",
        start: now + i * 0.085,
        dur: 0.56,
        gain: 0.24,
      });
    });
  }

  /** Delicate shimmering sparkle chime for firework bling-bling */
  public playSparkle() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [1046.5, 1318.5, 1567.98, 2093.0];
    notes.forEach((freq, i) => {
      this.tone(ctx, {
        freq,
        endFreq: freq * 1.03,
        type: "sine",
        start: now + i * 0.045,
        dur: 0.26,
        gain: 0.09,
      });
    });
  }

  /** Warm cheerful crowd hooray & applause when a flower blooms */
  public playCheer(celebratory = false) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const noiseBuf = this.getNoiseBuffer(ctx);

    // 1. Joyful upward vocal-like "Hoan hô / Yay!" choral swell
    const voices = celebratory
      ? [
          { from: 392.0, to: 523.25 },
          { from: 493.88, to: 659.25 },
          { from: 587.33, to: 783.99 },
          { from: 783.99, to: 1046.5 },
        ]
      : [
          { from: 440.0, to: 523.25 },
          { from: 554.37, to: 659.25 },
          { from: 659.25, to: 783.99 },
        ];

    const choirFilter = ctx.createBiquadFilter();
    choirFilter.type = "bandpass";
    choirFilter.frequency.setValueAtTime(720, now);
    choirFilter.frequency.exponentialRampToValueAtTime(1280, now + 0.28);
    choirFilter.Q.value = 1.4;
    choirFilter.connect(ctx.destination);

    voices.forEach((v, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      const t0 = now + idx * 0.02;
      osc.frequency.setValueAtTime(v.from, t0);
      osc.frequency.exponentialRampToValueAtTime(v.to, t0 + 0.18);

      const peak = (celebratory ? 0.11 : 0.09) * this.volScale;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + 0.08);
      g.gain.exponentialRampToValueAtTime(peak * 0.65, t0 + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);

      osc.connect(g);
      g.connect(choirFilter);
      osc.start(t0);
      osc.stop(t0 + 0.75);
    });

    // Soft airy crowd cheer breath layer
    const cheerNoise = ctx.createBufferSource();
    cheerNoise.buffer = noiseBuf;
    const cheerFilter = ctx.createBiquadFilter();
    cheerFilter.type = "bandpass";
    cheerFilter.frequency.setValueAtTime(850, now);
    cheerFilter.frequency.exponentialRampToValueAtTime(1450, now + 0.38);
    cheerFilter.Q.value = 2.4;

    const cheerGain = ctx.createGain();
    const cheerPeak = (celebratory ? 0.22 : 0.16) * this.volScale;
    cheerGain.gain.setValueAtTime(0.0001, now);
    cheerGain.gain.linearRampToValueAtTime(cheerPeak, now + 0.12);
    cheerGain.gain.exponentialRampToValueAtTime(cheerPeak * 0.55, now + 0.55);
    cheerGain.gain.exponentialRampToValueAtTime(0.0001, now + (celebratory ? 1.15 : 0.85));

    cheerNoise.connect(cheerFilter);
    cheerFilter.connect(cheerGain);
    cheerGain.connect(ctx.destination);
    cheerNoise.start(now);
    cheerNoise.stop(now + 1.2);

    // 2. Crisp rhythmic applause claps
    const clapCount = celebratory ? 18 : 12;
    const clapInterval = celebratory ? 0.058 : 0.062;
    for (let i = 0; i < clapCount; i += 1) {
      const jitter = (Math.random() - 0.5) * 0.024;
      const start = Math.max(now, now + 0.05 + i * clapInterval + jitter);
      const env = Math.sin(((i + 1) / (clapCount + 1)) * Math.PI);
      const dur = 0.048 + Math.random() * 0.02;

      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1150 + Math.random() * 950;
      bp.Q.value = 1.6;

      const g = ctx.createGain();
      const peak = Math.max(0.001, (0.14 + env * 0.16) * this.volScale);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(peak, start + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(start, Math.random() * 0.4, dur + 0.02);
    }
  }

  /** Extended 5-second celebratory cheer and warm applause when reward modals appear */
  public playLongCheer(durationSec = 5) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const noiseBuf = this.getNoiseBuffer(ctx);

    // Master envelope so the full cheer & applause sustains warmly and fades out at 5s
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(1, now);
    masterGain.gain.setValueAtTime(1, now + Math.max(0.5, durationSec - 0.85));
    masterGain.gain.linearRampToValueAtTime(0.0001, now + durationSec);
    masterGain.connect(ctx.destination);

    // 3 joyful choral "Hoan hô / Yay!" swells across the 5 seconds
    const cheerStarts = [0.02, 1.45, 2.95];
    cheerStarts.forEach((offset, waveIdx) => {
      if (offset >= durationSec - 0.6) return;
      const tWave = now + offset;
      const voices = [
        { from: 392.0, to: 523.25 },
        { from: 493.88, to: 659.25 },
        { from: 587.33, to: 783.99 },
        { from: 783.99, to: 1046.5 },
      ];

      const choirFilter = ctx.createBiquadFilter();
      choirFilter.type = "bandpass";
      choirFilter.frequency.setValueAtTime(760, tWave);
      choirFilter.frequency.exponentialRampToValueAtTime(1320, tWave + 0.32);
      choirFilter.Q.value = 1.45;
      choirFilter.connect(masterGain);

      voices.forEach((v, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        const t0 = tWave + idx * 0.022;
        osc.frequency.setValueAtTime(v.from, t0);
        osc.frequency.exponentialRampToValueAtTime(v.to, t0 + 0.22);

        const waveScale = waveIdx === 0 ? 1 : 0.78;
        const peak = 0.175 * waveScale * this.volScale;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + 0.1);
        g.gain.exponentialRampToValueAtTime(peak * 0.58, t0 + 0.48);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.98);

        osc.connect(g);
        g.connect(choirFilter);
        osc.start(t0);
        osc.stop(t0 + 1.02);
      });

      // Soft airy crowd cheer breath layer
      const cheerNoise = ctx.createBufferSource();
      cheerNoise.buffer = noiseBuf;
      const cheerFilter = ctx.createBiquadFilter();
      cheerFilter.type = "bandpass";
      cheerFilter.frequency.setValueAtTime(880, tWave);
      cheerFilter.frequency.exponentialRampToValueAtTime(1480, tWave + 0.42);
      cheerFilter.Q.value = 2.0;

      const cheerGain = ctx.createGain();
      const cheerPeak = (waveIdx === 0 ? 0.34 : 0.24) * this.volScale;
      cheerGain.gain.setValueAtTime(0.0001, tWave);
      cheerGain.gain.linearRampToValueAtTime(cheerPeak, tWave + 0.14);
      cheerGain.gain.exponentialRampToValueAtTime(cheerPeak * 0.52, tWave + 0.75);
      cheerGain.gain.exponentialRampToValueAtTime(0.0001, tWave + 1.25);

      cheerNoise.connect(cheerFilter);
      cheerFilter.connect(cheerGain);
      cheerGain.connect(masterGain);
      cheerNoise.start(tWave);
      cheerNoise.stop(tWave + 1.3);
    });

    // Continuous lively applause claps spanning the full 5 seconds
    const clapCount = Math.round(durationSec * 16);
    const clapInterval = (durationSec - 0.35) / clapCount;
    for (let i = 0; i < clapCount; i += 1) {
      const jitter = (Math.random() - 0.5) * 0.032;
      const start = Math.max(now, now + 0.04 + i * clapInterval + jitter);
      if (start >= now + durationSec - 0.08) break;

      const progress = i / clapCount;
      const env =
        progress < 0.12
          ? progress / 0.12
          : progress > 0.78
          ? Math.max(0.15, (1 - progress) / 0.22)
          : 0.85 + 0.15 * Math.sin(progress * Math.PI * 4);
      const dur = 0.048 + Math.random() * 0.024;

      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1100 + Math.random() * 1050;
      bp.Q.value = 1.5;

      const g = ctx.createGain();
      const peak = Math.max(0.001, (0.19 + env * 0.24) * this.volScale);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(peak, start + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(masterGain);
      src.start(start, Math.random() * 0.6, dur + 0.02);
    }
  }

  /** Whisper-soft bell cue for breathing phase transitions */
  public playBreathCue(phase: "inhale" | "hold" | "exhale") {
    const ctx = this.getContext();
    if (!ctx) return;
    const freqMap = { inhale: 440, hold: 523.25, exhale: 392 };
    this.tone(ctx, {
      freq: freqMap[phase],
      type: "sine",
      dur: 0.55,
      gain: 0.14,
    });
  }
}

export const sfx = new SoundEffectsEngine();
