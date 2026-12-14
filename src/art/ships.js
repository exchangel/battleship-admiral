// Ship sprites, side view (fleet list, scenes) and top-down (the grid).
// Hulls are built from a few parameters per ship so a new vessel is one line
// in SHIP_ART rather than a new drawing.
import { createPixmap, rotate } from './pixmap.js';
import { C, SIDE_COLORS } from './palette.js';

const SHIP_ART = {
  blue: {
    flagship: { kind: 'galley', masts: 3, canopy: true },
    heavy: { kind: 'galleass', masts: 3 },
    galley: { kind: 'galley', masts: 2, canopy: true },
    galliot: { kind: 'galley', masts: 2 },
    light: { kind: 'galley', masts: 1 },
  },
  red: {
    flagship: { kind: 'galleon', masts: 3 },
    heavy: { kind: 'galley', masts: 3, canopy: true },
    galley: { kind: 'galleass', masts: 3 },
    galliot: { kind: 'galley', masts: 2, canopy: true },
    light: { kind: 'galley', masts: 1 },
  },
};

export const SIDE_VIEW_HEIGHT = 32;
const WATERLINE = 24;
export const SIDE_VIEW_WATERLINE = WATERLINE;

const mastSpots = (w, count) => [0.52, 0.78, 0.28].slice(0, count).map((f) => Math.round(w * f));

function pennant(p, x, y, side) {
  p.poly(
    [
      [x, y - 1],
      [x + 6, y + 0.5],
      [x, y + 2],
    ],
    SIDE_COLORS[side].main,
  );
}

function lateenSail(p, mx, top, side, mark) {
  p.poly(
    [
      [mx + 8, top + 10],
      [mx - 6, top],
      [mx - 3, WATERLINE - 6],
    ],
    C.sail,
  );
  p.line(mx - 5, top + 2, mx - 3, WATERLINE - 7, C.sailShade);
  p.line(mx + 9, top + 11, mx - 7, top - 1, C.woodDark);
  if (mark) p.rect(mx - 3, top + 5, 2, 3, SIDE_COLORS[side].main);
}

function squareSail(p, mx, top, height, width, side, cross) {
  p.rect(mx - width, top, width * 2 + 1, height, C.sail);
  p.rect(mx - width, top + height - 1, width * 2 + 1, 1, C.sailShade);
  p.line(mx - width - 1, top - 1, mx + width + 1, top - 1, C.woodDark);
  if (cross) {
    // the ragged cross of Burgundy
    p.line(mx - 2, top + 1, mx + 2, top + height - 2, SIDE_COLORS[side].main);
    p.line(mx + 2, top + 1, mx - 2, top + height - 2, SIDE_COLORS[side].main);
  }
}

function oars(p, from, to, deckY) {
  for (let x = from; x <= to; x += 3) p.line(x, deckY + 1, x - 2, WATERLINE + 2, C.woodLight);
}

function drawGalley(p, w, art, side) {
  const deck = WATERLINE - 4;
  oars(p, 9, w - 11, deck);
  p.poly(
    [
      [2, deck - 4],
      [5, deck],
      [w - 8, deck],
      [w - 1, deck + 1.5],
      [w - 8, deck + 2.5],
      [w - 9, WATERLINE],
      [7, WATERLINE],
      [3, deck + 1],
    ],
    C.wood,
  );
  p.rect(5, deck + 1, w - 14, 1, SIDE_COLORS[side].main);
  p.rect(5, deck, w - 13, 1, C.woodDark);
  if (art.canopy) {
    p.rect(4, deck - 4, 7, 4, SIDE_COLORS[side].main);
    p.rect(4, deck - 4, 7, 1, C.gold);
    p.set(2, deck - 6, C.gold).set(2, deck - 5, C.goldDark);
  }
  for (const [i, mx] of mastSpots(w, art.masts).entries()) {
    const top = i === 0 ? 3 : 7;
    p.line(mx, deck, mx, top, C.woodDark);
    lateenSail(p, mx, top + 2, side, i === 0 && side === 'red');
    pennant(p, mx, top - 1, side);
  }
}

function drawGalleass(p, w, art, side) {
  const deck = WATERLINE - 6;
  oars(p, 10, w - 12, deck + 2);
  p.poly(
    [
      [2, deck - 3],
      [4, deck],
      [w - 9, deck],
      [w - 6, deck - 2],
      [w - 2, deck - 2],
      [w - 4, deck + 3],
      [w - 9, WATERLINE],
      [7, WATERLINE],
      [3, deck + 2],
    ],
    C.wood,
  );
  p.rect(4, deck + 1, w - 12, 1, SIDE_COLORS[side].main);
  for (let x = 8; x < w - 10; x += 4) p.set(x, deck + 3, C.ink);
  p.rect(3, deck - 3, 6, 3, C.woodDark);
  for (const [i, mx] of mastSpots(w, art.masts).entries()) {
    const top = i === 0 ? 2 : 6;
    p.line(mx, deck, mx, top, C.woodDark);
    lateenSail(p, mx, top + 2, side, false);
    pennant(p, mx, top - 1, side);
  }
}

function drawGalleon(p, w, art, side) {
  const deck = WATERLINE - 7;
  p.line(w - 10, deck - 1, w - 1, deck - 6, C.woodDark);
  p.poly(
    [
      [2, deck - 7],
      [11, deck - 7],
      [12, deck],
      [w - 12, deck],
      [w - 11, deck - 3],
      [w - 4, deck - 3],
      [w - 6, WATERLINE - 2],
      [w - 10, WATERLINE],
      [8, WATERLINE],
      [3, deck + 2],
    ],
    C.wood,
  );
  p.rect(3, deck - 6, 8, 1, C.gold);
  p.rect(4, deck + 2, w - 14, 1, SIDE_COLORS[side].main);
  for (let x = 9; x < w - 12; x += 4) p.set(x, deck + 4, C.ink);
  p.rect(4, deck - 4, 2, 2, C.fireLight);
  for (const [i, mx] of mastSpots(w, art.masts).entries()) {
    const top = i === 0 ? 1 : 5;
    p.line(mx, deck, mx, top, C.woodDark);
    if (i === 2) {
      lateenSail(p, mx, top + 2, side, false);
    } else {
      squareSail(p, mx, top + 2, 5, i === 0 ? 4 : 3, side, false);
      squareSail(p, mx, top + 8, 6, i === 0 ? 5 : 4, side, i === 0);
    }
    pennant(p, mx, top - 1, side);
  }
}

const HULLS = { galley: drawGalley, galleass: drawGalleass, galleon: drawGalleon };

const sideWidth = (size) => 8 + size * 9;

/** Side view, bow facing right. */
export function drawShipSide(side, slot, size) {
  const art = SHIP_ART[side][slot];
  const w = sideWidth(size);
  const p = createPixmap(w, SIDE_VIEW_HEIGHT);
  HULLS[art.kind](p, w, art, side);
  return p.outline(C.ink);
}

export const TOP_CELL = 12;

/** Top-down view for the grid: `size` cells long, bow to the right (or down if vertical). */
export function drawShipTop(side, slot, size, dir = 'h') {
  const art = SHIP_ART[side][slot];
  const w = size * TOP_CELL;
  const h = TOP_CELL;
  const p = createPixmap(w, h);
  const oared = art.kind !== 'galleon';
  const colors = SIDE_COLORS[side];

  if (oared) {
    for (let x = 6; x < w - 8; x += 3) {
      p.set(x, 1, C.woodLight).set(x, 10, C.woodLight);
    }
  }
  const beam = art.kind === 'galley' ? 2.5 : 1.5;
  p.poly(
    [
      [1, h / 2],
      [4, beam],
      [w - 9, beam],
      [w - 1, h / 2],
      [w - 9, h - beam],
      [4, h - beam],
    ],
    colors.main,
  );
  p.poly(
    [
      [3, h / 2],
      [5, beam + 1],
      [w - 10, beam + 1],
      [w - 3, h / 2],
      [w - 10, h - beam - 1],
      [5, h - beam - 1],
    ],
    C.woodLight,
  );
  for (let x = 6; x < w - 9; x += 4) p.line(x, h / 2 - 2, x, h / 2 + 1, C.wood);
  p.rect(3, Math.floor(h / 2) - 2, 4, 4, art.canopy ? colors.dark : C.wood);

  for (const mx of mastSpots(w, art.masts)) {
    p.rect(mx - 1, 2, 2, h - 4, C.sail);
    p.set(mx, h / 2, C.woodDark);
  }
  p.outline(C.ink);
  return dir === 'v' ? rotate(p) : p;
}
