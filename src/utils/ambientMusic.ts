export type MusicTrackId = "piano" | "musicbox";

interface ChordDef {
  pad: number[];
  arp: number[];
  melody: Array<{ note: number; beat: number; dur: number }>;
}

// Peaceful Fmaj7 -> Em7 -> Dm7 -> Cmaj7 progression in Hz
const CHORD_PROGRESSION: ChordDef[] = [
  {
    pad: [174.61, 220.0, 261.63, 329.63], // F3 A3 C4 E4
    arp: [261.63, 329.63, 440.0, 523.25],
    melody: [
      { note: 659.25, beat: 0, dur: 2.6 }, // E5
      { note: 587.33, beat: 2.5, dur: 1.8 }, // D5
      { note: 523.25, beat: 4.5, dur: 3.0 }, // C5
    ],
  },
  {
    pad: [164.81, 196.0, 246.94, 293.66], // E3 G3 B3 D4
    arp: [246.94, 293.66, 392.0, 493.88],
    melody: [
      { note: 587.33, beat: 0.5, dur: 2.4 }, // D5
      { note: 493.88, beat: 3.0, dur: 2.2 }, // B4
      { note: 523.25, beat: 5.5, dur: 2.0 }, // C5
    ],
  },
  {
    pad: [146.83, 174.61, 220.0, 261.63], // D3 F3 A3 C4
    arp: [220.0, 261.63, 349.23, 440.0],
    melody: [
      { note: 523.25, beat: 0, dur: 2.2 }, // C5
      { note: 440.0, beat: 2.0, dur: 2.4 }, // A4
      { note: 523.25, beat: 4.5, dur: 1.6 }, // C5
      { note: 587.33, beat: 6.0, dur: 1.8 }, // D5
    ],
  },
  {
    pad: [130.81, 164.81, 196.0, 246.94], // C3 E3 G3 B3
    arp: [196.0, 246.94, 329.63, 392.0],
    melody: [
      { note: 659.25, beat: 0.5, dur: 2.8 }, // E5
      { note: 493.88, beat: 3.5, dur: 2.0 }, // B4
      { note: 392.0, beat: 5.5, dur: 2.6 }, // G4
    ],
  },
];

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private schedulerId: number | null = null;
  private isPlaying = false;
  private volume = 0.45;
  private track: MusicTrackId = "piano";
  private barIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;

      // Gentle master low-pass so sound stays silky and soothing
      const masterFilter = ctx.createBiquadFilter();
      masterFilter.type = "lowpass";
      masterFilter.frequency.value = 2400;
      masterFilter.Q.value = 0.6;

      // Synthesized soft room reverb impulse response
      const convolver = ctx.createConvolver();
      convolver.buffer = this.createReverbImpulse(ctx, 3.0, 2.6);

      const dry = ctx.createGain();
      dry.gain.value = 0.62;
      const wet = ctx.createGain();
      wet.gain.value = 0.48;

      dry.connect(masterFilter);
      convolver.connect(wet);
      wet.connect(masterFilter);
      masterFilter.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.dryGain = dry;
      this.wetGain = wet;
      this.reverbNode = convolver;
    }
    return this.ctx;
  }

  private createReverbImpulse(
    ctx: AudioContext,
    durationSec: number,
    decay: number
  ): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.65;
      }
    }
    return impulse;
  }

  private connectVoice(node: AudioNode) {
    if (!this.dryGain || !this.reverbNode) return;
    node.connect(this.dryGain);
    node.connect(this.reverbNode);
  }

  private playPadTone(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(480, startTime);
    filter.Q.value = 0.5;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 1.8);
    gain.gain.setValueAtTime(peak * 0.85, startTime + duration - 2.0);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    this.connectVoice(gain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  private playFeltPianoNote(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1450, startTime);
    filter.frequency.exponentialRampToValueAtTime(480, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    this.connectVoice(gain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.12);
    osc2.stop(startTime + duration + 0.12);
  }

  private playMusicBoxNote(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const shimmer = this.ctx.createOscillator();
    const shimmerGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    shimmer.type = "sine";
    shimmer.frequency.setValueAtTime(freq * 3, startTime);
    shimmerGain.gain.setValueAtTime(0.08, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(gain);
    this.connectVoice(gain);

    osc.start(startTime);
    shimmer.start(startTime);
    osc.stop(startTime + duration + 0.1);
    shimmer.stop(startTime + duration + 0.1);
  }

  private scheduleBar() {
    if (!this.ctx || !this.isPlaying) return;

    const chord = CHORD_PROGRESSION[this.barIndex % CHORD_PROGRESSION.length];
    this.barIndex += 1;

    const beatSec = this.track === "piano" ? 0.92 : 1.0;
    const barDuration = beatSec * 8;
    const now = this.ctx.currentTime + 0.05;

    // Warm subtle pad bed
    chord.pad.forEach((freq, i) => {
      const peak = this.track === "piano" ? 0.055 - i * 0.006 : 0.04 - i * 0.005;
      this.playPadTone(freq, now, barDuration + 0.8, Math.max(0.02, peak));
    });

    // Gentle arpeggio across the bar
    chord.arp.forEach((freq, idx) => {
      const t = now + idx * beatSec * 1.5;
      if (this.track === "piano") {
        this.playFeltPianoNote(freq, t, beatSec * 3.4, 0.11);
      } else {
        this.playMusicBoxNote(freq * 2, t, beatSec * 2.8, 0.055);
      }
    });

    // Delicate top melody line (slightly randomized feel)
    chord.melody.forEach((m) => {
      if (Math.random() < 0.12) return; // Soft organic pause occasionally
      const t = now + m.beat * beatSec;
      const freq = this.track === "musicbox" ? m.note * 2 : m.note;
      if (this.track === "piano") {
        this.playFeltPianoNote(freq, t, m.dur * beatSec, 0.095);
      } else {
        this.playMusicBoxNote(freq, t, m.dur * beatSec, 0.052);
      }
    });
  }

  public async start(volume: number, track: MusicTrackId) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.track = track;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        // Ignore browser autoplay rejection until next gesture
      }
    }

    if (this.isPlaying) {
      this.setVolume(this.volume);
      return;
    }

    this.isPlaying = true;
    const targetGain = Math.max(0.0001, this.volume * 0.85);
    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      ctx.currentTime
    );
    this.masterGain.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 0.8);

    this.scheduleBar();
    const intervalMs = this.track === "piano" ? 7360 : 8000;
    this.schedulerId = window.setInterval(() => {
      this.scheduleBar();
    }, intervalMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const targetGain = this.volume <= 0.001 ? 0.0001 : this.volume * 0.85;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.08);
  }

  public setTrack(track: MusicTrackId) {
    if (this.track === track) return;
    this.track = track;
    if (this.isPlaying) {
      if (this.schedulerId !== null) {
        window.clearInterval(this.schedulerId);
        this.schedulerId = null;
      }
      this.scheduleBar();
      const intervalMs = this.track === "piano" ? 7360 : 8000;
      this.schedulerId = window.setInterval(() => {
        this.scheduleBar();
      }, intervalMs);
    }
  }
}

export const ambientMusicEngine = new AmbientMusicEngine();
