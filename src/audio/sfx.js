// 8-bit sound effects synthesised with WebAudio, so there are no audio files.
// The AudioContext is created lazily because browsers only allow it after a
// user gesture. Everything goes through one quiet bus with a compressor, so
// stacked sounds (a 3x3 mortar, say) never get loud.
import { playTune, TUNE_NAMES } from './music.js';

export function createSfx(isEnabled) {
  let ctx = null;
  let bus = null;
  let noiseBuffer = null;

  function audio() {
    if (!ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      ctx = new Ctor();
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -20;
      limiter.ratio.value = 8;
      bus = ctx.createGain();
      bus.gain.value = 0.8;
      bus.connect(limiter).connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function envelope(gain, at, vol, dur) {
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(vol, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  }

  function tone({ type = 'square', freq, to = freq, dur = 0.1, vol = 0.1, delay = 0 }) {
    const a = audio();
    const at = a.currentTime + delay;
    const osc = a.createOscillator();
    const gain = a.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, at);
    if (to !== freq) osc.frequency.exponentialRampToValueAtTime(to, at + dur);
    envelope(gain, at, vol, dur);
    osc.connect(gain).connect(bus);
    osc.start(at);
    osc.stop(at + dur + 0.05);
  }

  function noise({ dur = 0.3, vol = 0.2, cutoff = 1000, delay = 0 }) {
    const a = audio();
    const at = a.currentTime + delay;
    const src = a.createBufferSource();
    const filter = a.createBiquadFilter();
    const gain = a.createGain();
    src.buffer = noiseBuffer;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, at);
    envelope(gain, at, vol, dur);
    src.connect(filter).connect(gain).connect(bus);
    src.start(at);
    src.stop(at + dur + 0.05);
  }

  const notes = (list, { type = 'square', step = 0.12, vol = 0.07, len = 0.11 } = {}) =>
    list.forEach((freq, i) => freq && tone({ type, freq, dur: len, vol, delay: i * step }));

  const sounds = {
    click: () => tone({ freq: 620, dur: 0.04, vol: 0.05 }),
    select: () => tone({ freq: 520, to: 780, dur: 0.06, vol: 0.05 }),
    place: () => tone({ type: 'triangle', freq: 220, to: 160, dur: 0.08, vol: 0.12 }),
    error: () => tone({ freq: 160, dur: 0.12, vol: 0.06 }),
    blip: () => tone({ freq: 760 + Math.random() * 120, dur: 0.02, vol: 0.02 }),
    // a distant, muffled thud rather than a bang
    cannon: () => {
      noise({ dur: 0.25, vol: 0.09, cutoff: 320 });
      tone({ type: 'sine', freq: 95, to: 45, dur: 0.22, vol: 0.14 });
    },
    splash: () => noise({ dur: 0.35, vol: 0.06, cutoff: 1500, delay: 0.03 }),
    hit: () => {
      noise({ dur: 0.35, vol: 0.1, cutoff: 380 });
      tone({ type: 'triangle', freq: 150, to: 60, dur: 0.25, vol: 0.06 });
    },
    sink: () => {
      for (let i = 0; i < 4; i++) tone({ type: 'sine', freq: 260 + i * 70, dur: 0.05, vol: 0.035, delay: i * 0.11 });
    },
    // a flagship lost: a deep boom, the ship's bell ringing alarm, and a
    // long falling horn. Big, but low and round rather than shrill.
    alarm: () => {
      noise({ dur: 1.1, vol: 0.2, cutoff: 240 });
      tone({ type: 'sine', freq: 70, to: 30, dur: 1, vol: 0.24 });
      for (let i = 0; i < 4; i++) {
        tone({ type: 'triangle', freq: 784, dur: 0.22, vol: 0.05, delay: 0.3 + i * 0.2 });
        tone({ type: 'sine', freq: 1176, dur: 0.16, vol: 0.02, delay: 0.3 + i * 0.2 });
      }
      tone({ type: 'triangle', freq: 233, to: 110, dur: 1.3, vol: 0.1, delay: 0.25 });
      tone({ type: 'triangle', freq: 117, to: 55, dur: 1.3, vol: 0.08, delay: 0.25 });
    },
    scout: () => notes([660, 880, 660], { type: 'triangle', step: 0.09, vol: 0.06 }),
    turn: () => notes([523, 659], { type: 'triangle', step: 0.08, vol: 0.05 }),
    flag: () => tone({ type: 'triangle', freq: 300, to: 900, dur: 0.25, vol: 0.06 }),
    win: () => notes([392, 523, 659, 784, 0, 659, 784], { type: 'triangle', step: 0.13, vol: 0.07, len: 0.14 }),
    lose: () => notes([392, 349, 311, 262], { type: 'triangle', step: 0.22, vol: 0.08, len: 0.25 }),
  };

  for (const name of TUNE_NAMES) sounds[name] = () => playTune(audio(), bus, name);

  return {
    play(name) {
      if (!isEnabled() || !sounds[name]) return;
      try {
        sounds[name]();
      } catch {
        // audio is a nice-to-have; never let it break the game
      }
    },
  };
}
