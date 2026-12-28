// short original tunes, one style per side: when a side sinks a ship or wins,
// its own music plays. everything is synthesised and kept quiet and soft
// (no square waves, gentle attacks) so it never grates.
//
// ottoman pieces use makam intervals that fall between the piano keys, given
// here in cents above the tonic (rounded from the 53-comma system):
//   hüseyni: 0, 165 (segah), 294, 498, 702, 867, 996, 1200
//   hicaz:   0, 114, 384, 498, 702, 792, 996, 1200
// habsburg pieces lean on the andalusian cadence (am – G – F – E) on a
// plucked guitar, and a small brass fanfare for the win.
//
// each moment has more than one tune and one is picked at random. besides the
// pieces written for the game there are traditional ones, all out of
// copyright, cut down to a few bars. Several are younger than 1538; nobody
// minds.
//   ottoman: the plevne march (1877), ceddin deden, the hücum march,
//            "üsküdar'a gider iken" and the sailors' song "bir fırtına tuttu bizi".
//   spanish: the romanesca of "Guárdame las vacas", la Folía (and marais'
//            folies d'espagne), gaspar sanz's canarios and Españoletas, and
//            the marcha real.

const cents = (base, c) => base * 2 ** (c / 1200);
const midi = (n) => 440 * 2 ** ((n - 69) / 12);

const STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/**
 * reads a tune written as note names with lengths in units, e.g. 'Bb4/2 F4 r D5/3'
 * (B flat for two units, F for one, a one-unit rest, D for three).
 * returns [midiNote | null, units] pairs.
 */
export function notes(text) {
  return text
    .trim()
    .split(/\s+/)
    .map((token) => {
      const m = token.match(/^(?:([A-G])([#b]?)(\d)|r)(?:\/(\d+))?$/);
      if (!m) throw new Error(`Bad note: ${token}`);
      const units = Number(m[4] || 1);
      if (!m[1]) return [null, units];
      const accidental = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
      return [(Number(m[3]) + 1) * 12 + STEPS[m[1]] + accidental, units];
    });
}

/** a breathy ney: sine plus a little triangle, slow attack and vibrato. */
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

/** frame drum: "düm" is the low stroke in the middle, "tek" the dry rim. */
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

/** a nylon-string pluck: bright attack that darkens quickly. */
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

/** soft brass: a filtered sawtooth that opens up a little as it sounds. */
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
  // hüseyni run that tumbles down to the tonic: a quick "there she goes".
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

  // a proud hicaz phrase, rising and coming home, with the drum underneath.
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
        'D',
        0,
        'T',
        0,
        'D',
        'D',
        'T',
        0,
        'D',
        0,
        'T',
        0,
        'D',
        'D',
        'T',
        0,
        'D',
        0,
        'T',
        0,
        'D',
        'D',
        'T',
        0,
        'D',
        0,
        'T',
        'T',
        'D',
        0,
        0,
        0,
        'D',
      ],
    });
  },

  // andalusian cadence, strummed: am – G – F – E.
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

  // a short fanfare, answered by the guitar landing on E.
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

  // plevne march, the opening line and a quick fall to the tonic.
  plevneShort(a, out, at) {
    return march(a, out, at, { beat: 0.13, tune: `${PLEVNE_OPENING} A4 G4 F4 E4/4` });
  },

  // plevne march, both lines of the opening tune.
  plevneMarch(a, out, at) {
    return march(a, out, at, { beat: 0.15, tune: `${PLEVNE_OPENING} ${PLEVNE_ANSWER}` });
  },

  // ceddin deden, the first lines of the verse.
  ceddinDeden(a, out, at) {
    return march(a, out, at, {
      beat: 0.15,
      tune: 'B4 B4 B4 B4 B4 C5 B4 A4 G4 B4 A4/2 A4/2 A4 B4 G4 B4 A4/4 ' + 'A4 G4 B4 A4 G4 F#4 E4 F#4 G4 A4 F#4 D4 E4/4',
    });
  },

  // ceddin deden, just the line that comes home to E.
  ceddinShort(a, out, at) {
    return march(a, out, at, { beat: 0.13, tune: 'A4 G4 B4 A4 G4 F#4 E4 F#4 G4 A4 F#4 D4 E4/4' });
  },

  // the hücum (charge) march: the opening bars and the closing line.
  hucumMarsi(a, out, at) {
    return march(a, out, at, {
      beat: 0.12,
      tune:
        'E4 F4 G4 G4 F4 G4 F4 G4 F4 E4 G4 F4 E4 F4 G4 G4/2 G4/2 ' +
        'Bb4 A4 G4 F4 G4/2 G4/2 A4 G4 F4 E4 F4/2 F4/2 ' +
        'G4 F4 E4 D4 E4/2 E4/2 F4 E4 D4 C4 D4/4',
    });
  },

  // "üsküdar'a gider iken": the first line and the way it ends.
  uskudar(a, out, at) {
    return makamTune(a, out, at, {
      tonic: 1,
      beat: 0.11,
      phrase: centsPhrase('E5 F5 E5 D5 C5 B4 C5 D5 E5 F5 E5 D5 C5 B4 A4/2 B4 D5 C5 B4 B4 A4 A4 G#4 A4/4'),
      rhythm: ['D', 0, 'T', 0, 'D', 0, 'T', 0, 'D', 0, 'T', 0, 'D', 0, 'T', 0, 'D'],
    });
  },

  // "bir fırtına tuttu bizi", the sailors' song in hicaz: a storm caught us.
  firtina(a, out, at) {
    return makamTune(a, out, at, {
      tonic: 1,
      beat: 0.12,
      phrase: centsPhrase(
        'G#4 A4 B4/2 B4/2 B4 D5 C5 B4 D5 C5 B4 A4 G#4/2 G#4 G#4 A4 G#4 F4 E4 F4 E4/2 F4 G#4 E4 F4 E4/4',
      ),
      rhythm: ['D', 0, 0, 'T', 'D', 0, 'T', 0, 'D', 0, 0, 'T', 'D', 0, 'T', 0, 'D', 0, 0, 'T', 'D', 0, 'T', 0, 'D'],
    });
  },

  // "Guárdame las vacas": F – C – dm – a – dm, the top voice stepping down.
  romanesca(a, out, at) {
    const chords = [
      [53, 60, 65, 69],
      [48, 55, 60, 64, 67],
      [50, 57, 62, 65],
      [45, 52, 57, 61, 64],
      [50, 57, 62],
    ];
    chords.forEach((chord, i) => strum(a, out, chord, at + i * 0.34, { dur: i === 4 ? 1.6 : 0.55 }));
    [69, 67, 65, 64, 62].forEach((n, i) =>
      pluck(a, out, { freq: midi(n + 12), at: at + i * 0.34 + 0.08, vol: 0.05, dur: 0.5 }),
    );
    return 2.8;
  },

  // la Folía: dm – a – dm – C – F – C – dm – a – dm, guitar with soft brass on top.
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

  // marcha real: the first half, as a brass call over the guitar.
  marchaReal(a, out, at) {
    return spanishTune(a, out, at, {
      beat: 0.17,
      brassLead: true,
      tune: 'Bb4/2 F4/2 D5/2 Bb4 F5 Eb5 D5 C5 Bb4 Bb4 A4 G4 F4 Bb4/2 C5/2 D5/3 F5 Eb5 D5 C5 Bb4 F5/3 A4 Bb4/4',
      chords: [BB_MAJOR, F_MAJOR, BB_MAJOR, F_MAJOR, BB_MAJOR],
      bar: 8,
    });
  },

  // marcha real, the opening call only.
  marchaShort(a, out, at) {
    return spanishTune(a, out, at, {
      beat: 0.15,
      brassLead: true,
      tune: 'Bb4/2 F4/2 D5/2 Bb4 F5 Eb5 D5 C5 Bb4 Bb4 A4 G4 F4 Bb4/4',
      chords: [BB_MAJOR, F_MAJOR, BB_MAJOR],
      bar: 8,
    });
  },

  // gaspar sanz, canarios: the quick dance tune on the guitar.
  canarios(a, out, at) {
    return spanishTune(a, out, at, {
      beat: 0.13,
      tune: 'D5 E5 F#5 E5 F#5 G5 F#5 G5 F#5/3 E5 D5 C#5 B4 C#5 D5 E5 D5 C#5 D5/4',
      chords: [
        [50, 57, 62, 66],
        [45, 52, 57, 61, 64],
        [50, 57, 62, 66],
      ],
      bar: 6,
    });
  },

  // gaspar sanz, Españoletas: the opening phrase, landing on a.
  espanoletas(a, out, at) {
    const am = [45, 52, 57, 60, 64];
    return spanishTune(a, out, at, {
      beat: 0.13,
      tune:
        'A4/2 B4/2 C5/3 B4 C5/2 D5/2 E5/2 F5/2 E5/3 D5 C5/2 E5/2 F5/2 E5/2 ' +
        'A5/3 G5 A5/2 D5/2 E5/2 F5/2 E5/3 D5 C5/2 B4/2 A4/6',
      chords: [am, [48, 55, 60, 64], am, [50, 57, 62, 65], am, [52, 59, 64, 68], am],
      bar: 6,
    });
  },

  // marin marais, les folies d'espagne: the sarabande theme in E minor.
  foliesMarais(a, out, at) {
    const em = [40, 47, 52, 55, 59];
    const b = [47, 54, 59, 63];
    const d = [50, 57, 62, 66];
    return spanishTune(a, out, at, {
      beat: 0.15,
      brassLead: true,
      tune:
        'E5/2 E5/3 E5 D#5/3 D#5 D#5/2 E5/2 E5/3 E5 F#5/3 F#5 F#5/2 ' +
        'G5/2 G5/3 G5 F#5/3 F#5 F#5/2 E5/2 D#5/3 E5 E5/6',
      chords: [em, b, em, d, [43, 50, 55, 59, 62], d, em, [...em, 64]],
      bar: 6,
    });
  },
};

const BB_MAJOR = [46, 53, 58, 62];
const F_MAJOR = [41, 48, 53, 57, 60];

// plevne march in kürdi on E (E F G a B C D E), one unit per eighth.
const PLEVNE_OPENING = 'A4 B4 C5 B4 A4/2 E5/2 D5 C5 B4 A4 G4/2';
const PLEVNE_ANSWER = 'A4 B4 C5 B4 B4 A4 G4 A4 G4 F4 E4 E4/4';

/** turns a note string into the [cents above 1 hz, units] pairs makamTune takes (with tonic 1). */
function centsPhrase(tune) {
  return notes(tune).map(([n, units]) => [n === null ? null : 1200 * Math.log2(midi(n)), units]);
}

/** a march: the ney on the tune, soft brass an octave down, the drum on every beat. */
function march(a, out, start, { beat, tune }) {
  let t = start;
  for (const [n, len] of notes(tune)) {
    const dur = len * beat * 0.92;
    if (n !== null) {
      ney(a, out, { freq: midi(n), at: t, dur, vol: 0.06 });
      brass(a, out, { freq: midi(n - 12), at: t, dur, vol: 0.022 });
    }
    t += len * beat;
  }
  for (let i = 0, at = start; at < t - 0.01; i++, at += beat * 2) drum(a, out, { at, low: i % 2 === 0, vol: 0.07 });
  return t - start;
}

/**
 * the spanish side: the tune plucked on the guitar (or on soft brass with the
 * guitar doubling it), and a chord strummed at the start of every bar.
 */
function spanishTune(a, out, start, { beat, tune, chords, bar, brassLead = false }) {
  let t = start;
  for (const [n, len] of notes(tune)) {
    const dur = len * beat;
    if (n !== null) {
      if (brassLead) brass(a, out, { freq: midi(n), at: t, dur: dur * 0.92, vol: 0.035 });
      pluck(a, out, { freq: midi(n), at: t, dur: Math.max(0.35, dur * 1.4), vol: brassLead ? 0.035 : 0.06 });
    }
    t += dur;
  }
  chords.forEach((chord, i) => {
    const at = start + i * bar * beat;
    if (at < t) strum(a, out, chord, at, { vol: 0.035, dur: i === chords.length - 1 ? 1.6 : bar * beat });
  });
  return t - start + 0.4;
}

// which pieces can play for which moment.
const TUNES = {
  ottomanSink: ['plevneShort', 'huseyniRun', 'ceddinShort', 'uskudar', 'firtina'],
  ottomanWin: ['plevneMarch', 'hicazPiece', 'ceddinDeden', 'hucumMarsi'],
  habsburgSink: ['romanesca', 'andalusianCadence', 'marchaShort', 'canarios'],
  habsburgWin: ['folia', 'fanfare', 'marchaReal', 'foliesMarais', 'espanoletas'],
};

export const TUNE_NAMES = Object.freeze(Object.keys(TUNES));

/** schedules one of the tunes for a moment (or a piece by name); returns its length in seconds. */
export function playTune(a, out, name, { random = Math.random, delay = 0 } = {}) {
  const options = TUNES[name] || [name];
  const piece = options[Math.floor(random() * options.length)];
  return PIECES[piece](a, out, a.currentTime + delay);
}
