// 8-bit sound effects synthesised with WebAudio, so there are no audio files.
// The AudioContext is created lazily because browsers only allow it after a
// user gesture.
export function createSfx(isEnabled) {
  let ctx = null;
  let noiseBuffer = null;

  function audio() {
    if (!ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      ctx = new Ctor();
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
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
    osc.connect(gain).connect(a.destination);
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
    src.connect(filter).connect(gain).connect(a.destination);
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
    cannon: () => {
      noise({ dur: 0.35, vol: 0.35, cutoff: 700 });
      tone({ type: 'sine', freq: 140, to: 40, dur: 0.3, vol: 0.35 });
    },
    splash: () => noise({ dur: 0.45, vol: 0.16, cutoff: 2600, delay: 0.05 }),
    hit: () => {
      noise({ dur: 0.55, vol: 0.32, cutoff: 500, delay: 0.02 });
      tone({ freq: 190, to: 55, dur: 0.4, vol: 0.1, delay: 0.02 });
    },
    sink: () => {
      tone({ freq: 392, to: 98, dur: 0.9, vol: 0.08 });
      for (let i = 0; i < 5; i++) tone({ type: 'sine', freq: 300 + i * 90, dur: 0.05, vol: 0.05, delay: 0.5 + i * 0.12 });
    },
    scout: () => notes([660, 880, 660], { type: 'triangle', step: 0.09, vol: 0.06 }),
    turn: () => notes([523, 659], { type: 'triangle', step: 0.08, vol: 0.05 }),
    flag: () => tone({ type: 'triangle', freq: 300, to: 900, dur: 0.25, vol: 0.06 }),
    win: () => notes([392, 523, 659, 784, 0, 659, 784], { step: 0.13, vol: 0.07, len: 0.14 }),
    lose: () => notes([392, 349, 311, 262], { type: 'triangle', step: 0.22, vol: 0.08, len: 0.25 }),
  };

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
