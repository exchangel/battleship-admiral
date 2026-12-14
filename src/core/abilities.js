// Special-mode shots. Both sides get the same three; only the names differ
// (Humbara/Mortero etc. live in the locale files). Each one is used once per match.
//
// Every ability targets a center cell (x, y) plus a direction where it matters.
// Centers are clamped so the whole pattern always stays on the grid.
import { SIZE } from './rules.js';
import { cellIndex, shipCells, Shot } from './board.js';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const ABILITIES = {
  barrage: {
    kind: 'attack',
    cells(x, y) {
      const cx = clamp(x, 1, SIZE - 2);
      const cy = clamp(y, 1, SIZE - 2);
      const cells = [];
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) cells.push({ x: cx + dx, y: cy + dy });
      }
      return cells;
    },
  },

  chain: {
    kind: 'attack',
    cells(x, y, dir) {
      if (dir === 'h') {
        const cx = clamp(x, 1, SIZE - 2);
        return [-1, 0, 1].map((d) => ({ x: cx + d, y }));
      }
      const cy = clamp(y, 1, SIZE - 2);
      return [-1, 0, 1].map((d) => ({ x, y: cy + d }));
    },
  },

  scout: {
    kind: 'intel',
    cells(x, y, dir) {
      return Array.from({ length: SIZE }, (_, i) => (dir === 'h' ? { x: i, y } : { x, y: i }));
    },
    /** Counts ship cells on the line that haven't been hit yet. */
    scan(board, x, y, dir) {
      const onLine = (c) => (dir === 'h' ? c.y === y : c.x === x);
      let count = 0;
      for (const ship of board.ships) {
        for (const c of shipCells(ship)) {
          if (onLine(c) && board.shots[cellIndex(c.x, c.y)] !== Shot.HIT) count++;
        }
      }
      return { dir, index: dir === 'h' ? y : x, count };
    },
  },
};

export const ABILITY_IDS = Object.freeze(Object.keys(ABILITIES));

export function getAbility(id) {
  const ability = ABILITIES[id];
  if (!ability) throw new Error(`Unknown ability: ${id}`);
  return ability;
}

/** Cells an ability would cover; also used by the UI to preview the pattern. */
export const abilityCells = (id, x, y, dir = 'h') => getAbility(id).cells(x, y, dir);
