// 32x32 portraits for the dialogue box: the two commanders and a sailor from
// each side. Each portrait has a mouth (open/closed) and eyes (open/blink)
// so the talking animation only needs four cached frames.
import { createPixmap } from './pixmap.js';
import { C } from './palette.js';

export const PORTRAIT_SIZE = 32;

function eyes(p, { blink, white = C.white, lid = C.skinShade }, leftX = 12, rightX = 18, y = 14) {
  if (blink) {
    p.rect(leftX, y, 2, 1, lid).rect(rightX, y, 2, 1, lid);
    return;
  }
  p.rect(leftX, y, 2, 1, white).rect(rightX, y, 2, 1, white);
  p.set(leftX + 1, y, C.ink).set(rightX, y, C.ink);
}

function mouth(p, open, y = 20) {
  if (open) {
    p.rect(14, y - 1, 4, 2, C.mouth);
    p.rect(15, y - 1, 2, 1, C.white);
  } else {
    p.rect(14, y, 4, 1, C.mouth);
  }
}

function barbaros(p, f) {
  // kaftan with a gold-trimmed fur collar
  p.ellipse(16, 34, 15.5, 9.5, C.blue);
  p.ellipse(16, 35, 12, 8, C.blueDark);
  p.line(10, 25, 15, 31, C.gold).line(22, 25, 17, 31, C.gold);
  p.rect(5, 27, 3, 1, C.blueLight).rect(24, 27, 3, 1, C.blueLight);

  // face and ears
  p.ellipse(16, 15.5, 6.5, 7.5, C.skin);
  p.rect(9, 14, 1, 3, C.skinShade).rect(22, 14, 1, 3, C.skinShade);

  // the red beard that gave him his name
  p.poly(
    [
      [9.5, 14],
      [12, 18],
      [20, 18],
      [22.5, 14],
      [23.5, 20],
      [22, 26],
      [18.5, 29.5],
      [13.5, 29.5],
      [10, 26],
      [8.5, 20],
    ],
    C.beardRed,
  );
  p.line(12, 22, 13, 27, C.beardRedDark).line(16, 23, 16, 28, C.beardRedDark).line(20, 22, 19, 27, C.beardRedDark);
  p.line(10, 19, 11, 24, C.beardRedLight).line(22, 19, 21, 24, C.beardRedLight);
  // moustache
  p.rect(11, 18, 10, 1, C.beardRedDark).set(10, 19, C.beardRedDark).set(21, 19, C.beardRedDark);
  mouth(p, f.mouthOpen);

  p.rect(11, 12, 3, 1, C.beardRedDark).rect(18, 12, 3, 1, C.beardRedDark);
  eyes(p, f);
  p.set(16, 15, C.skinShade).rect(15, 16, 2, 1, C.skinShade);

  // great white turban with a red top
  p.ellipse(16, 6.5, 10.5, 5.5, C.cloth);
  p.ellipse(16, 5.5, 8.5, 4, C.white);
  p.line(8, 9, 14, 3, C.clothShade).line(12, 11, 20, 3, C.clothShade).line(18, 11, 24, 5, C.clothShade);
  p.ellipse(16, 1.5, 3, 2, C.red);
  p.set(16, 0, C.redLight);

  p.outline(C.ink);
}

function doria(p, f) {
  // red velvet doublet and the chain of the Golden Fleece
  p.ellipse(16, 34, 15.5, 9.5, C.red);
  p.ellipse(16, 35, 11, 7, C.redDark);
  for (let x = 8; x <= 24; x += 2) p.set(x, 26 + Math.round(Math.abs(x - 16) / -4) + 2, C.gold);
  p.rect(15, 29, 3, 2, C.gold).set(16, 31, C.goldDark);

  p.ellipse(16, 15.5, 6, 7.5, C.skinPale);
  p.rect(9, 11, 2, 7, C.beardWhite).rect(21, 11, 2, 7, C.beardWhite);

  // long white beard, an old admiral by 1538
  p.poly(
    [
      [10, 16],
      [12, 19],
      [20, 19],
      [22, 16],
      [22.5, 23],
      [19.5, 29],
      [16, 31.5],
      [12.5, 29],
      [9.5, 23],
    ],
    C.beardWhite,
  );
  p.line(13, 22, 14, 28, C.beardWhiteShade).line(16, 23, 16, 30, C.beardWhiteShade).line(19, 22, 18, 28, C.beardWhiteShade);
  p.rect(11, 18, 10, 1, C.beardWhiteShade).set(10, 19, C.beardWhiteShade).set(21, 19, C.beardWhiteShade);
  mouth(p, f.mouthOpen);

  p.rect(11, 12, 3, 1, C.beardWhite).rect(18, 12, 3, 1, C.beardWhite);
  eyes(p, { ...f, lid: C.skinShade });
  p.set(12, 15, C.skinShade).set(19, 15, C.skinShade);
  p.set(16, 15, C.skinShade).rect(15, 16, 2, 1, C.skinShade);

  // Genoese cap
  p.ellipse(16, 7.5, 10, 3.5, C.redDark);
  p.ellipse(16, 5.5, 8, 3.5, C.red);
  p.rect(9, 9, 14, 1, C.gold);
  p.set(21, 6, C.gold);

  p.outline(C.ink);
}

function levend(p, f) {
  // white shirt under a blue vest
  p.ellipse(16, 34, 15.5, 9.5, C.white);
  p.poly(
    [
      [0, 32],
      [1, 27],
      [8, 24],
      [13, 24],
      [12, 32],
    ],
    C.blue,
  );
  p.poly(
    [
      [32, 32],
      [31, 27],
      [24, 24],
      [19, 24],
      [20, 32],
    ],
    C.blue,
  );
  p.line(13, 24, 12, 31, C.gold).line(19, 24, 20, 31, C.gold);

  p.ellipse(16, 16, 6, 7.5, C.skin);
  p.rect(9, 15, 1, 3, C.skinShade).rect(22, 15, 1, 3, C.skinShade);
  p.set(22, 18, C.gold);
  p.rect(13, 22, 6, 1, C.skinShade);

  // a proper Ottoman moustache
  p.poly(
    [
      [10, 20],
      [12, 18],
      [20, 18],
      [22, 20],
      [21, 21],
      [17, 19.5],
      [15, 19.5],
      [11, 21],
    ],
    C.hairBlack,
  );
  mouth(p, f.mouthOpen, 21);

  p.rect(11, 12, 3, 1, C.hairBlack).rect(18, 12, 3, 1, C.hairBlack);
  eyes(p, f);
  p.set(16, 15, C.skinShade).rect(15, 16, 2, 1, C.skinShade);

  // wrapped sarık around a blue cap
  p.ellipse(16, 5, 5, 4, C.blue);
  p.ellipse(16, 8.5, 8.5, 3.5, C.white);
  p.line(9, 9, 13, 7, C.clothShade).line(15, 10, 20, 7, C.clothShade);

  p.outline(C.ink);
}

function soldado(p, f) {
  // red doublet and a white ruff
  p.ellipse(16, 34, 15.5, 9.5, C.red);
  p.ellipse(16, 35, 10, 6, C.redDark);
  p.ellipse(16, 24.5, 7.5, 2.2, C.white);
  for (let x = 10; x <= 22; x += 2) p.set(x, 24, C.clothShade);

  p.ellipse(16, 15.5, 6, 7.5, C.skinPale);
  p.rect(9, 14, 1, 3, C.skinShade).rect(22, 14, 1, 3, C.skinShade);

  // curled moustache and pointed goatee
  p.rect(12, 18, 8, 1, C.hairBlack).set(11, 17, C.hairBlack).set(20, 17, C.hairBlack);
  p.rect(15, 21, 3, 2, C.hairBlack).set(16, 23, C.hairBlack);
  mouth(p, f.mouthOpen);

  p.rect(11, 12, 3, 1, C.hairBlack).rect(18, 12, 3, 1, C.hairBlack);
  eyes(p, f);
  p.set(16, 15, C.skinShade).rect(15, 16, 2, 1, C.skinShade);

  // morion helmet with a crest and a red plume
  p.ellipse(9, 4, 2, 3.5, C.red);
  p.ellipse(16, 7, 7, 5, C.steel);
  p.ellipse(16, 3.5, 2, 3.5, C.steelShade);
  p.poly(
    [
      [3, 12],
      [9, 9],
      [23, 9],
      [29, 12],
      [27, 12.5],
      [22, 11],
      [10, 11],
      [5, 12.5],
    ],
    C.steel,
  );
  p.rect(10, 10, 12, 1, C.steelShade);
  p.set(13, 6, C.white).set(14, 5, C.white);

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
