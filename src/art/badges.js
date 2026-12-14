// Tiny 9x9 badges shown next to some captains' names.
import { createPixmap } from './pixmap.js';
import { C } from './palette.js';

const PAINTERS = {
  crown(p) {
    p.rect(1, 3, 7, 4, C.gold);
    p.set(1, 1, C.gold).set(1, 2, C.gold).set(4, 1, C.gold).set(4, 2, C.gold).set(7, 1, C.gold).set(7, 2, C.gold);
    p.set(4, 4, C.red).set(2, 5, C.blueLight).set(6, 5, C.blueLight);
    p.rect(1, 6, 7, 1, C.goldDark);
  },
  anchor(p) {
    p.rect(4, 1, 1, 7, C.steel);
    p.rect(3, 0, 3, 1, C.steel).rect(2, 2, 5, 1, C.steel);
    p.set(1, 6, C.steel).set(2, 7, C.steel).set(3, 7, C.steel).set(5, 7, C.steel).set(6, 7, C.steel).set(7, 6, C.steel);
    p.set(1, 5, C.steel).set(7, 5, C.steel);
  },
  star(p) {
    p.rect(4, 1, 1, 7, C.gold).rect(1, 4, 7, 1, C.gold).rect(3, 3, 3, 3, C.gold);
    p.set(4, 4, C.fireLight);
  },
};

export const BADGES = Object.freeze(Object.keys(PAINTERS));

export function drawBadge(name) {
  const icon = createPixmap(9, 9);
  PAINTERS[name]?.(icon);
  // one pixel of room on each side for the outline
  return createPixmap(11, 11).blit(icon, 1, 1).outline(C.ink);
}
