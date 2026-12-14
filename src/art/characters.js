// 48x48 portraits: the two commanders and a sailor from each side. They are
// drawn as caricatures on purpose (huge turban, huge beard, hooked nose) so the
// four faces read apart at a glance. Each one has a mouth (open/closed) and
// eyes (open/blink), so talking needs only four cached frames per face.
import { createPixmap } from './pixmap.js';
import { C } from './palette.js';

export const PORTRAIT_SIZE = 48;

const mirror = (points) => points.map(([x, y]) => [48 - x, y]);
const both = (p, points, c) => p.poly(points, c).poly(mirror(points), c);

function barbaros(p, f) {
  // blue kaftan, fur collar, gold frogging
  p.ellipse(24, 54, 25, 15, C.blue);
  p.ellipse(24, 56, 17, 12, C.blueDark);
  p.ellipse(24, 43, 20, 5, C.fur);
  p.ellipse(24, 42, 18, 3, C.furLight);
  for (let y = 44; y < 48; y += 2) p.rect(19, y, 10, 1, C.gold);

  // broad, sunburnt face
  p.ellipse(24, 25, 10, 11, C.skin);
  p.ellipse(13.5, 25, 2, 3, C.skin).ellipse(34.5, 25, 2, 3, C.skin);
  p.set(13, 25, C.skinShade).set(35, 25, C.skinShade);
  p.rect(12, 28, 2, 2, C.gold); // earring

  // the red beard that gave him his name, fanned out like a sail
  p.poly(
    [
      [14, 25],
      [18, 31],
      [30, 31],
      [34, 25],
      [37, 31],
      [39, 39],
      [35, 46],
      [28, 48],
      [20, 48],
      [13, 46],
      [9, 39],
      [11, 31],
    ],
    C.beardRed,
  );
  [16, 20, 24, 28, 32].forEach((x, i) => p.line(x, 34, x + (i - 2) * 1.5, 46, C.beardRedDark));
  [13, 35].forEach((x) => p.line(x, 31, x + (x < 24 ? -1 : 1), 41, C.beardRedLight));
  p.line(22, 36, 21, 44, C.beardRedLight).line(26, 36, 27, 44, C.beardRedLight);

  // mouth inside the beard: a grin full of teeth when talking
  if (f.mouthOpen) {
    p.rect(20, 32, 8, 4, C.mouth);
    p.rect(21, 32, 6, 1, C.white);
  } else {
    p.rect(20, 33, 8, 1, C.mouth);
  }

  // moustache with curled tips
  both(
    p,
    [
      [24, 29],
      [20, 29],
      [15, 31],
      [12, 29],
      [12, 27],
      [14, 30],
      [19, 28],
      [24, 28],
    ],
    C.beardRedDark,
  );

  // a big nose, sunburnt
  p.poly(
    [
      [23, 21],
      [25, 21],
      [27, 27],
      [26, 29],
      [22, 29],
      [21, 27],
    ],
    C.skinShade,
  );
  p.rect(23, 22, 1, 5, C.skinLight);

  // fierce eyes under heavy brows
  if (f.blink) {
    p.rect(17, 22, 4, 1, C.skinShade).rect(27, 22, 4, 1, C.skinShade);
  } else {
    p.rect(17, 21, 4, 2, C.white).rect(27, 21, 4, 2, C.white);
    p.rect(19, 21, 2, 2, C.ink).rect(27, 21, 2, 2, C.ink);
  }
  both(
    p,
    [
      [15, 18],
      [22, 20],
      [22, 21],
      [15, 20],
    ],
    C.beardRedDark,
  );

  // the great kavuk: a tall white turban with a red crown and a jewelled plume
  p.ellipse(24, 10, 17, 7, C.white);
  p.ellipse(24, 6, 13, 7, C.white);
  for (let i = 0; i < 4; i++) p.line(9 + i * 7, 15, 15 + i * 7, 1, C.clothShade);
  p.poly(
    [
      [19, 4],
      [24, -2],
      [29, 4],
      [27, 6],
      [21, 6],
    ],
    C.red,
  );
  p.line(31, 7, 38, -1, C.white).line(32, 7, 39, 0, C.clothShade).line(33, 6, 40, 1, C.white);
  p.rect(29, 7, 5, 4, C.gold);
  p.rect(30, 8, 3, 2, C.red);

  p.outline(C.ink);
}

function doria(p, f) {
  // red velvet doublet and the chain of the Golden Fleece
  p.ellipse(24, 56, 22, 14, C.red);
  p.ellipse(24, 58, 14, 11, C.redDark);
  for (let x = 13; x <= 35; x += 2) p.set(x, 43 + Math.round(Math.abs(x - 24) / -3) + 4, C.gold);
  p.rect(22, 44, 5, 3, C.gold).rect(23, 47, 3, 1, C.goldDark);

  // long, gaunt face
  p.ellipse(24, 23, 7.5, 13, C.skinPale);
  p.ellipse(16, 23, 1.5, 3, C.skinPale).ellipse(32, 23, 1.5, 3, C.skinPale);
  p.line(19, 25, 19, 30, C.skinShade).line(29, 25, 29, 30, C.skinShade); // hollow cheeks
  p.line(20, 13, 27, 13, C.skinShade).line(21, 15, 26, 15, C.skinShade); // forehead lines

  // a beard down to his belt, forked at the end
  p.poly(
    [
      [17, 28],
      [21, 30],
      [27, 30],
      [31, 28],
      [32, 34],
      [30, 41],
      [27, 48],
      [24, 45],
      [21, 48],
      [18, 41],
      [16, 34],
    ],
    C.beardWhite,
  );
  p.line(21, 34, 22, 45, C.beardWhiteShade).line(24, 34, 24, 43, C.beardWhiteShade).line(27, 34, 26, 45, C.beardWhiteShade);

  // thin, sneering mouth
  if (f.mouthOpen) {
    p.rect(21, 31, 6, 3, C.mouth);
    p.rect(22, 31, 4, 1, C.white);
  } else {
    p.rect(21, 32, 6, 1, C.mouth).set(27, 31, C.mouth);
  }

  // drooping moustache
  both(
    p,
    [
      [24, 29],
      [19, 30],
      [17, 35],
      [16, 35],
      [17, 29],
      [24, 28],
    ],
    C.beardWhiteShade,
  );

  // long hooked nose
  p.poly(
    [
      [23, 18],
      [25, 18],
      [27, 25],
      [28, 28],
      [25, 29],
      [22, 28],
    ],
    C.skinShade,
  );
  p.rect(23, 21, 1, 4, C.skinLight);

  // narrow, suspicious eyes looking sideways; one brow up
  if (f.blink) {
    p.rect(18, 20, 4, 1, C.skinShade).rect(27, 20, 4, 1, C.skinShade);
  } else {
    p.rect(18, 20, 4, 1, C.white).rect(27, 20, 4, 1, C.white);
    p.rect(18, 20, 2, 1, C.ink).rect(27, 20, 2, 1, C.ink);
  }
  p.rect(16, 19, 7, 1, C.skinShade).line(26, 20, 30, 18, C.skinShade);
  p.poly(
    [
      [16, 17],
      [22, 18],
      [22, 19],
      [16, 19],
    ],
    C.beardWhite,
  );
  p.poly(
    [
      [26, 18],
      [31, 15],
      [33, 16],
      [26, 19],
    ],
    C.beardWhite,
  );

  // tall Genoese cap, slumped to one side
  p.poly(
    [
      [14, 13],
      [15, 5],
      [22, 0],
      [32, 0],
      [37, 4],
      [36, 13],
    ],
    C.red,
  );
  p.poly(
    [
      [30, 1],
      [37, 4],
      [38, 9],
      [34, 7],
    ],
    C.redDark,
  );
  p.rect(14, 11, 22, 2, C.gold);
  p.rect(23, 11, 3, 2, C.red);

  p.outline(C.ink);
}

function levend(p, f) {
  // open blue vest over a bare chest
  p.ellipse(24, 54, 24, 14, C.skin);
  both(
    p,
    [
      [0, 48],
      [2, 42],
      [12, 39],
      [19, 40],
      [17, 48],
    ],
    C.blue,
  );
  p.line(19, 40, 17, 48, C.gold).line(29, 40, 31, 48, C.gold);
  p.line(23, 43, 23, 47, C.skinShade);

  // square jaw, stubble and a scar
  p.ellipse(24, 26, 9, 11, C.skin);
  p.rect(16, 31, 16, 5, C.skin);
  for (let x = 17; x <= 31; x += 2) p.set(x, 35 - (x % 4 === 1 ? 1 : 0), C.skinShade);
  p.line(29, 22, 31, 27, C.redDark);
  p.ellipse(14.5, 26, 1.5, 3, C.skin).ellipse(33.5, 26, 1.5, 3, C.skin);
  p.rect(13, 29, 2, 2, C.gold);

  // a grin
  if (f.mouthOpen) {
    p.rect(20, 31, 8, 3, C.mouth);
    p.rect(20, 31, 8, 1, C.white);
    p.set(22, 31, C.mouth);
  } else {
    p.rect(20, 32, 8, 1, C.mouth).set(19, 31, C.mouth).set(28, 31, C.mouth);
  }

  // the moustache: wider than his face
  both(
    p,
    [
      [24, 28],
      [18, 28],
      [12, 30],
      [7, 27],
      [8, 26],
      [12, 28],
      [18, 26],
      [24, 27],
    ],
    C.hairBlack,
  );

  p.poly(
    [
      [23, 22],
      [25, 22],
      [26, 26],
      [22, 26],
    ],
    C.skinShade,
  );

  if (f.blink) {
    p.rect(18, 21, 3, 1, C.skinShade).rect(27, 21, 3, 1, C.skinShade);
  } else {
    p.rect(18, 20, 3, 2, C.white).rect(27, 20, 3, 2, C.white);
    p.rect(19, 20, 2, 2, C.ink).rect(27, 20, 2, 2, C.ink);
  }
  p.rect(17, 18, 5, 1, C.hairBlack).rect(26, 17, 5, 1, C.hairBlack);

  // tall red börk wrapped with a white cloth
  p.poly(
    [
      [16, 15],
      [18, 2],
      [24, 0],
      [30, 2],
      [32, 15],
    ],
    C.red,
  );
  p.line(20, 3, 19, 13, C.redDark);
  p.ellipse(24, 15, 11, 3.5, C.white);
  p.line(15, 15, 22, 13, C.clothShade).line(25, 17, 32, 14, C.clothShade);

  p.outline(C.ink);
}

function soldado(p, f) {
  // yellow-and-red slashed doublet and a white ruff
  p.ellipse(24, 54, 23, 14, C.red);
  for (let x = 6; x < 44; x += 6) p.rect(x, 44, 2, 6, C.gold);
  p.ellipse(24, 40, 12, 3.5, C.white);
  for (let x = 13; x <= 35; x += 2) p.set(x, 40, C.clothShade);

  // narrow face with a pointed goatee
  p.ellipse(24, 26, 8, 11, C.skinPale);
  p.ellipse(15.5, 26, 1.5, 3, C.skinPale).ellipse(32.5, 26, 1.5, 3, C.skinPale);
  p.poly(
    [
      [21, 34],
      [27, 34],
      [25, 40],
      [24, 42],
      [23, 40],
    ],
    C.hairBlack,
  );

  if (f.mouthOpen) {
    p.rect(21, 31, 6, 3, C.mouth);
    p.rect(22, 31, 4, 1, C.white);
  } else {
    p.rect(21, 32, 6, 1, C.mouth);
  }

  // moustache waxed into two upward hooks
  both(
    p,
    [
      [24, 29],
      [18, 30],
      [14, 27],
      [14, 24],
      [15, 24],
      [16, 27],
      [19, 28],
      [24, 28],
    ],
    C.hairBlack,
  );

  p.poly(
    [
      [23, 21],
      [25, 21],
      [26, 27],
      [22, 27],
    ],
    C.skinShade,
  );

  if (f.blink) {
    p.rect(18, 22, 3, 1, C.skinShade).rect(27, 22, 3, 1, C.skinShade);
  } else {
    p.rect(18, 21, 3, 2, C.white).rect(27, 21, 3, 2, C.white);
    p.rect(20, 21, 1, 2, C.ink).rect(29, 21, 1, 2, C.ink);
  }
  p.line(17, 19, 21, 18, C.hairBlack).line(27, 18, 31, 19, C.hairBlack);

  // morion: high comb, brim curled up into points, a red plume
  p.ellipse(15, 7, 3, 6, C.red);
  p.ellipse(14, 4, 2, 3, C.redLight);
  p.ellipse(24, 12, 10, 6, C.steel);
  p.poly(
    [
      [17, 10],
      [20, 1],
      [28, 1],
      [31, 10],
    ],
    C.steel,
  );
  p.line(20, 2, 20, 9, C.steelShade).line(24, 1, 24, 10, C.white);
  p.poly(
    [
      [2, 12],
      [6, 16],
      [14, 17],
      [34, 17],
      [42, 16],
      [46, 12],
      [44, 15],
      [42, 18],
      [6, 18],
      [4, 15],
    ],
    C.steel,
  );
  p.rect(14, 17, 20, 1, C.steelShade);
  p.set(19, 8, C.white).set(18, 10, C.white);

  p.outline(C.ink);
}

const PAINTERS = {
  blue: barbaros,
  red: doria,
  blueCrew: levend,
  redCrew: soldado,
};

export const PORTRAITS = Object.freeze(Object.keys(PAINTERS));

/** @param {'blue'|'red'|'blueCrew'|'redCrew'} who */
export function drawPortrait(who, { mouthOpen = false, blink = false } = {}) {
  const p = createPixmap(PORTRAIT_SIZE, PORTRAIT_SIZE);
  PAINTERS[who](p, { mouthOpen, blink });
  return p;
}
