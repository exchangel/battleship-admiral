// The bot only ever sees what a human player would see: the target view
// ('unknown' | 'miss' | 'hit' | 'sunk' per cell), the sizes still afloat,
// its own scouting reports and the abilities it has left.
//
//   easy   - random shots, half-hearted follow-up on hits
//   normal - hunt on a checkerboard, then finish off ships along their line
//   hard   - probability density: count every placement that fits what is known
import { SIZE } from './rules.js';
import { abilityCells } from './abilities.js';
import { defaultRng } from './random.js';

export const DIFFICULTIES = Object.freeze(['easy', 'normal', 'hard']);

const idx = (x, y) => y * SIZE + x;
const toXY = (i) => ({ x: i % SIZE, y: Math.floor(i / SIZE) });
const onGrid = (x, y) => x >= 0 && y >= 0 && x < SIZE && y < SIZE;
const AXES = [
  [1, 0],
  [0, 1],
];

/**
 * @param {{view: string[], remaining: number[], intel?: object[], abilities?: string[]}} knowledge
 * @returns {{type: 'fire', x: number, y: number} | {type: 'ability', id: string, x: number, y: number, dir: 'h'|'v'}}
 */
export function chooseAction(knowledge, difficulty = 'normal', rng = defaultRng) {
  const k = { intel: [], abilities: [], ...knowledge };
  return pickAbility(k, difficulty, rng) || { type: 'fire', ...pickShot(k, difficulty, rng) };
}

function pickShot(k, difficulty, rng) {
  const unknown = indicesWhere(k.view, (c) => c === 'unknown');
  const followUp = followUpCells(k.view);

  if (difficulty === 'easy') {
    if (followUp.length && rng.chance(0.5)) return toXY(rng.pick(followUp));
    return toXY(rng.pick(unknown));
  }

  if (difficulty === 'normal') {
    if (followUp.length) return toXY(rng.pick(followUp));
    const parity = unknown.filter((i) => {
      const { x, y } = toXY(i);
      return (x + y) % 2 === 0;
    });
    return toXY(rng.pick(parity.length ? parity : unknown));
  }

  return toXY(bestCell(densityMap(k), rng));
}

/**
 * Unknown cells next to unfinished hits. When two hits line up, only the
 * ends of that line are returned - that's where the rest of the ship is.
 */
export function followUpCells(view) {
  const hits = indicesWhere(view, (c) => c === 'hit');
  const lineEnds = new Set();
  const neighbours = new Set();

  for (const i of hits) {
    const { x, y } = toXY(i);
    for (const [dx, dy] of AXES) {
      const along = [
        [dx, dy],
        [-dx, -dy],
      ];
      const lined = along.some(([sx, sy]) => onGrid(x + sx, y + sy) && view[idx(x + sx, y + sy)] === 'hit');
      for (const [sx, sy] of along) {
        if (lined) {
          let cx = x + sx;
          let cy = y + sy;
          while (onGrid(cx, cy) && view[idx(cx, cy)] === 'hit') {
            cx += sx;
            cy += sy;
          }
          if (onGrid(cx, cy) && view[idx(cx, cy)] === 'unknown') lineEnds.add(idx(cx, cy));
        } else if (onGrid(x + sx, y + sy) && view[idx(x + sx, y + sy)] === 'unknown') {
          neighbours.add(idx(x + sx, y + sy));
        }
      }
    }
  }
  return [...(lineEnds.size ? lineEnds : neighbours)];
}

/**
 * Scores each unknown cell by how many possible ship placements cover it.
 * With unfinished hits around, only placements that explain those hits count.
 */
export function densityMap({ view, remaining, intel = [] }) {
  const blocked = view.map((c) => c === 'miss' || c === 'sunk');
  for (const report of intel) {
    if (report.count !== 0) continue;
    for (let i = 0; i < SIZE; i++) {
      const cell = report.dir === 'h' ? idx(i, report.index) : idx(report.index, i);
      if (view[cell] === 'unknown') blocked[cell] = true;
    }
  }

  const tally = (targetMode) => {
    const score = Array(SIZE * SIZE).fill(0);
    for (const size of remaining) {
      for (const [dx, dy] of AXES) {
        for (let y = 0; y < SIZE; y++) {
          for (let x = 0; x < SIZE; x++) {
            const cells = [];
            for (let n = 0; n < size; n++) cells.push([x + dx * n, y + dy * n]);
            if (!cells.every(([cx, cy]) => onGrid(cx, cy) && !blocked[idx(cx, cy)])) continue;
            const hits = cells.filter(([cx, cy]) => view[idx(cx, cy)] === 'hit').length;
            if (targetMode && hits === 0) continue;
            const weight = targetMode ? hits * hits : 1;
            for (const [cx, cy] of cells) {
              if (view[idx(cx, cy)] === 'unknown') score[idx(cx, cy)] += weight;
            }
          }
        }
      }
    }
    return score;
  };

  if (view.includes('hit')) {
    const target = tally(true);
    if (target.some((s) => s > 0)) return target;
  }
  const hunt = tally(false);
  // Fall back to "any unknown cell" if the knowledge is contradictory.
  return hunt.some((s) => s > 0) ? hunt : view.map((c) => (c === 'unknown' ? 1 : 0));
}

function pickAbility(k, difficulty, rng) {
  if (!k.abilities.length) return null;
  if (!rng.chance(difficulty === 'easy' ? 0.2 : 0.5)) return null;

  const hasHits = k.view.includes('hit');
  const shotsTaken = k.view.filter((c) => c !== 'unknown').length;
  const density = difficulty === 'easy' ? k.view.map((c) => (c === 'unknown' ? 1 : 0)) : densityMap(k);

  if (hasHits && k.abilities.includes('chain')) {
    return { type: 'ability', id: 'chain', ...bestPattern('chain', density, k.view, rng) };
  }
  if (!hasHits && shotsTaken >= 6 && k.abilities.includes('barrage')) {
    return { type: 'ability', id: 'barrage', ...bestPattern('barrage', density, k.view, rng) };
  }
  if (!hasHits && shotsTaken >= 2 && k.abilities.includes('scout')) {
    return { type: 'ability', id: 'scout', ...bestScoutLine(k, density, rng) };
  }
  return null;
}

function bestPattern(id, density, view, rng) {
  let best = [];
  let bestScore = -1;
  for (const dir of id === 'chain' ? ['h', 'v'] : ['h']) {
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const score = abilityCells(id, x, y, dir).reduce(
          (sum, c) => sum + (view[idx(c.x, c.y)] === 'unknown' ? density[idx(c.x, c.y)] : 0),
          0,
        );
        if (score > bestScore) {
          best = [{ x, y, dir }];
          bestScore = score;
        } else if (score === bestScore) {
          best.push({ x, y, dir });
        }
      }
    }
  }
  return rng.pick(best);
}

function bestScoutLine(k, density, rng) {
  const scouted = new Set(k.intel.map((r) => `${r.dir}${r.index}`));
  const lines = [];
  for (const dir of ['h', 'v']) {
    for (let n = 0; n < SIZE; n++) {
      if (scouted.has(`${dir}${n}`)) continue;
      let score = 0;
      for (let i = 0; i < SIZE; i++) score += density[dir === 'h' ? idx(i, n) : idx(n, i)];
      lines.push({ dir, n, score });
    }
  }
  const top = Math.max(...lines.map((l) => l.score));
  const { dir, n } = rng.pick(lines.filter((l) => l.score === top));
  return dir === 'h' ? { x: 0, y: n, dir } : { x: n, y: 0, dir };
}

function bestCell(score, rng) {
  const top = Math.max(...score);
  return rng.pick(indicesWhere(score, (s) => s === top));
}

function indicesWhere(list, test) {
  const out = [];
  list.forEach((v, i) => test(v) && out.push(i));
  return out;
}
