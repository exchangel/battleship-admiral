// Short original tunes, one style per side: when a side sinks a ship or wins,
// its own music plays. Everything is synthesised and kept quiet and soft
// (no square waves, gentle attacks) so it never grates.
//
// Ottoman pieces use makam intervals that fall between the piano keys, given
// here in cents above the tonic (rounded from the 53-comma system):
//   Hüseyni: 0, 165 (segah), 294, 498, 702, 867, 996, 1200
//   Hicaz:   0, 114, 384, 498, 702, 792, 996, 1200
// Habsburg pieces lean on the Andalusian cadence (Am – G – F – E) on a
// plucked guitar, and a small brass fanfare for the win.
//
// Each moment has more than one tune and one is picked at random. Besides the
// pieces written for the game there are a few traditional ones, all long out
// of copyright: the Plevne March (Ottoman, 1877; anachronistic, but nobody
// minds), and two 16th-century Spanish grounds, the romanesca of "Guárdame
// las vacas" and La Folía.

const cents = (base, c) => base * 2 ** (c / 1200);
const midi = (n) => 440 * 2 ** ((n - 69) / 12);

/** A breathy ney: sine plus a little triangle, slow attack and vibrato. */
function ney(a, out, { freq, at, dur, vol = 0.07 }) {
  const osc = a.createOscillator();
  const body = a.createOscillator();
  const vib = a.createOscillator();
  const vibDepth = a.createGain();
  const gain = a.createGain();
  osc.type = 'sine';
  body.type = 'triangle';
  osc.frequency.value = freq;
  body.frequency.value = freq;
  vib.frequency.value = 5.2;
  vibDepth.gain.value = freq * 0.006;
  vib.connect(vibDepth);
  vibDepth.connect(osc.frequency);
  vibDepth.connect(body.frequency);

  const bodyGain = a.createGain();
  bodyGain.gain.value = 0.35;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(vol, at + Math.min(0.07, dur / 3));
  gain.gain.setValueAtTime(vol, at + dur * 0.7);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain);
  body.connect(bodyGain).connect(gain);
  gain.connect(out);
  [osc, body, vib].forEach((o) => {
    o.start(at);
    o.stop(at + dur + 0.05);
  });

  breath(a, out, { at, dur: Math.min(dur, 0.25), vol: vol * 0.25, freq });
}

function breath(a, out, { at, dur, vol, freq }) {
  const src = a.createBufferSource();
  src.buffer = noise(a);
  const band = a.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = freq * 2;
  band.Q.value = 3;
  const gain = a.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(band).connect(gain).connect(out);
  src.start(at);
  src.stop(at + dur + 0.05);
}

/** Frame drum: "düm" is the low stroke in the middle, "tek" the dry rim. */
function drum(a, out, { at, low, vol = 0.09 }) {
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(low ? 110 : 320, at);
  osc.frequency.exponentialRampToValueAtTime(low ? 60 : 200, at + 0.12);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(low ? vol : vol * 0.45, at + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + (low ? 0.28 : 0.09));
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + 0.3);
}

/** A nylon-string pluck: bright attack that darkens quickly. */
function pluck(a, out, { freq, at, dur = 0.9, vol = 0.06 }) {
  const osc = a.createOscillator();
  const filter = a.createBiquadFilter();
  const gain = a.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(freq * 6, at);
  filter.frequency.exponentialRampToValueAtTime(freq * 1.2, at + dur * 0.6);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(filter).connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

/** Soft brass: a filtered sawtooth that opens up a little as it sounds. */
function brass(a, out, { freq, at, dur, vol = 0.045 }) {
  const osc = a.createOscillator();
  const filter = a.createBiquadFilter();
  const gain = a.createGain();
  osc.type = 'sawtooth';
  osc.frequency.value = freq;
  filter.type = 'lowpass';
  filter.Q.value = 0.7;
  filter.frequency.setValueAtTime(freq * 1.5, at);
  filter.frequency.linearRampToValueAtTime(freq * 3.2, at + 0.08);
  filter.frequency.linearRampToValueAtTime(freq * 2.2, at + dur);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.05);
  gain.gain.setValueAtTime(vol, at + dur * 0.75);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(filter).connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

function strum(a, out, notes, at, { gap = 0.022, vol = 0.06, dur = 1 } = {}) {
  notes.forEach((n, i) => pluck(a, out, { freq: midi(n), at: at + i * gap, vol, dur }));
}

let noiseCache = null;
function noise(a) {
  if (!noiseCache || noiseCache.sampleRate !== a.sampleRate) {
    noiseCache = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const data = noiseCache.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noiseCache;
}

// ---- the tunes ----------------------------------------------------------------

/** [cents, beats] pairs played on the ney over a düm-tek pattern. */
function makamTune(a, out, start, { tonic, beat, phrase, rhythm }) {
  let t = start;
  for (const [c, beats] of phrase) {
    if (c !== null) ney(a, out, { freq: cents(tonic, c), at: t, dur: beats * beat * 0.95 });
    t += beats * beat;
  }
  rhythm.forEach((stroke, i) => stroke && drum(a, out, { at: start + i * beat * 0.5, low: stroke === 'D' }));
  return t - start;
}

const PIECES = {
  // Hüseyni run that tumbles down to the tonic: a quick "there she goes".
  huseyniRun(a, out, at) {
    return makamTune(a, out, at, {
      tonic: 294,
      beat: 0.16,
      phrase: [
        [702, 1],
        [867, 1],
        [702, 1],
        [498, 1],
        [294, 1],
        [165, 1],
        [0, 5],
      ],
      rhythm: ['D', 0, 'T', 'T', 'D', 0, 'T', 0, 0, 0, 0, 0, 'D'],
    });
  },

  // A proud Hicaz phrase, rising and coming home, with the drum underneath.
  hicazPiece(a, out, at) {
    return makamTune(a, out, at, {
      tonic: 294,
      beat: 0.24,
      phrase: [
        [0, 1],
        [114, 1],
        [384, 1],
        [498, 1],
        [702, 3],
        [792, 1],
        [702, 1],
        [498, 1],
        [384, 2],
        [498, 1],
        [384, 1],
        [114, 1],
        [384, 1],
        [114, 1],
        [0, 6],
      ],
      rhythm: [
        'D', 0, 'T', 0, 'D', 'D', 'T', 0,
        'D', 0, 'T', 0, 'D', 'D', 'T', 0,
        'D', 0, 'T', 0, 'D', 'D', 'T', 0,
        'D', 0, 'T', 'T', 'D', 0, 0, 0, 'D',
      ],
    });
  },

  // Andalusian cadence, strummed: Am – G – F – E.
  andalusianCadence(a, out, at) {
    const chords = [
      [57, 64, 69, 72, 76],
      [55, 62, 67, 71, 74],
      [53, 60, 65, 69, 72],
      [52, 59, 64, 68, 71, 76],
    ];
    chords.forEach((chord, i) => strum(a, out, chord, at + i * 0.3, { dur: i === 3 ? 1.6 : 0.5 }));
    return 2.2;
  },

  // A short fanfare, answered by the guitar landing on E.
  fanfare(a, out, at) {
    const fanfare = [
      [67, 0, 0.18],
      [67, 0.2, 0.12],
      [72, 0.34, 0.4],
      [76, 0.78, 0.18],
      [72, 0.98, 0.18],
      [76, 1.18, 0.18],
      [79, 1.38, 0.9],
    ];
    for (const [n, off, dur] of fanfare) {
      brass(a, out, { freq: midi(n), at: at + off, dur });
      brass(a, out, { freq: midi(n - 12), at: at + off, dur, vol: 0.025 });
    }
    [0, 0.34, 0.78, 1.38].forEach((off) => drum(a, out, { at: at + off, low: true, vol: 0.06 }));
    const chords = [
      [57, 64, 69, 72, 76],
      [55, 62, 67, 71, 74],
      [53, 60, 65, 69, 72],
      [52, 59, 64, 68, 71, 76],
    ];
    chords.forEach((chord, i) => strum(a, out, chord, at + 2.5 + i * 0.36, { dur: i === 3 ? 2 : 0.6 }));
    return 5;
  },

  // Plevne March, the opening line and a quick fall to the tonic.
  plevneShort(a, out, at) {
    return march(a, out, at, { beat: 0.13, notes: [...PLEVNE_OPENING, [69, 1], [67, 1], [65, 1], [64, 4]] });
  },

  // Plevne March, both lines of the opening tune.
  plevneMarch(a, out, at) {
    return march(a, out, at, { beat: 0.15, notes: [...PLEVNE_OPENING, ...PLEVNE_ANSWER] });
  },

  // "Guárdame las vacas": F – C – Dm – A – Dm, the top voice stepping down.
  romanesca(a, out, at) {
    const chords = [
      [53, 60, 65, 69],
      [48, 55, 60, 64, 67],
      [50, 57, 62, 65],
      [45, 52, 57, 61, 64],
      [50, 57, 62],
    ];
    chords.forEach((chord, i) => strum(a, out, chord, at + i * 0.34, { dur: i === 4 ? 1.6 : 0.55 }));
    [69, 67, 65, 64, 62].forEach((n, i) => pluck(a, out, { freq: midi(n + 12), at: at + i * 0.34 + 0.08, vol: 0.05, dur: 0.5 }));
    return 2.8;
  },

  // La Folía: Dm – A – Dm – C – F – C – Dm – A – Dm, guitar with soft brass on top.
  folia(a, out, at) {
    const chords = [
      [50, 57, 62, 65],
      [45, 52, 57, 61, 64],
      [50, 57, 62, 65],
      [48, 55, 60, 64, 67],
      [53, 60, 65, 69],
      [48, 55, 60, 64, 67],
      [50, 57, 62, 65],
      [45, 52, 57, 61, 64],
      [50, 57, 62, 65, 69, 74],
    ];
    const top = [77, 76, 77, 76, 77, 76, 74, 73, 74];
    const step = 0.42;
    chords.forEach((chord, i) => {
      strum(a, out, chord, at + i * step, { dur: i === 8 ? 2 : 0.7 });
      brass(a, out, { freq: midi(top[i]), at: at + i * step, dur: i === 8 ? 1.4 : step * 0.9, vol: 0.03 });
      if (i % 2 === 0) drum(a, out, { at: at + i * step, low: true, vol: 0.05 });
    });
    return 9 * step + 1.5;
  },
};

// Plevne March, as MIDI notes and eighths, in Kürdi on E (E F G A B C D E).
const PLEVNE_OPENING = [
  [69, 1], [71, 1], [72, 1], [71, 1], [69, 2], [76, 2],
  [74, 1], [72, 1], [71, 1], [69, 1], [67, 2],
];
const PLEVNE_ANSWER = [
  [69, 1], [71, 1], [72, 1], [71, 1], [71, 1], [69, 1],
  [67, 1], [69, 1], [67, 1], [65, 1], [64, 1], [64, 4],
];

/** A march: the ney on the tune, soft brass an octave down, the drum on every beat. */
function march(a, out, start, { beat, notes }) {
  let t = start;
  for (const [n, len] of notes) {
    const dur = len * beat * 0.92;
    ney(a, out, { freq: midi(n), at: t, dur, vol: 0.06 });
    brass(a, out, { freq: midi(n - 12), at: t, dur, vol: 0.022 });
    t += len * beat;
  }
  for (let i = 0, at = start; at < t - 0.01; i++, at += beat * 2) drum(a, out, { at, low: i % 2 === 0, vol: 0.07 });
  return t - start;
}

// Which pieces can play for which moment.
const TUNES = {
  ottomanSink: ['plevneShort', 'huseyniRun'],
  ottomanWin: ['plevneMarch', 'hicazPiece'],
  habsburgSink: ['romanesca', 'andalusianCadence'],
  habsburgWin: ['folia', 'fanfare'],
};

export const TUNE_NAMES = Object.freeze(Object.keys(TUNES));
export const PIECE_NAMES = Object.freeze(Object.keys(PIECES));

/** Schedules one of the tunes for a moment (or a piece by name); returns its length in seconds. */
export function playTune(a, out, name, { random = Math.random, delay = 0 } = {}) {
  const options = TUNES[name] || [name];
  const piece = options[Math.floor(random() * options.length)];
  return PIECES[piece](a, out, a.currentTime + delay);
}
