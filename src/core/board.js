// a board is one side's fleet plus the shots the other side has fired at it.
// it is plain data on purpose: saves and network messages are just JSON.
import { FLEET, SIZE } from './rules.js';
import { defaultRng } from './random.js';

export const Shot = Object.freeze({ MISS: 'miss', HIT: 'hit' });

export const cellIndex = (x, y) => y * SIZE + x;

export const inBounds = (x, y) => x >= 0 && y >= 0 && x < SIZE && y < SIZE;

export function createBoard(ships = []) {
  return {
    ships: ships.map((s) => ({ ...s })),
    shots: Array(SIZE * SIZE).fill(null),
  };
}

export function shipCells({ x, y, size, dir }) {
  const cells = [];
  for (let i = 0; i < size; i++) {
    cells.push(dir === 'h' ? { x: x + i, y } : { x, y: y + i });
  }
  return cells;
}

/** can `ship` go where it says without leaving the grid or overlapping another ship? */
export function canPlace(ships, ship) {
  const taken = new Set();
  for (const other of ships) {
    if (other.id === ship.id) continue;
    for (const c of shipCells(other)) taken.add(cellIndex(c.x, c.y));
  }
  return shipCells(ship).every((c) => inBounds(c.x, c.y) && !taken.has(cellIndex(c.x, c.y)));
}

/** the same ship turned by 90 degrees, pushed back onto the chart if it would stick out. */
export function turnShip(ship) {
  const last = SIZE - ship.size;
  return ship.dir === 'h'
    ? { ...ship, dir: 'v', y: Math.min(ship.y, last) }
    : { ...ship, dir: 'h', x: Math.min(ship.x, last) };
}

export function isCompleteFleet(ships) {
  if (!Array.isArray(ships) || ships.length !== FLEET.length) return false;
  const placed = [];
  for (const slot of FLEET) {
    const ship = ships.find((s) => s.id === slot.id);
    if (!ship || ship.size !== slot.size) return false;
    if (!Number.isInteger(ship.x) || !Number.isInteger(ship.y)) return false;
    if (ship.dir !== 'h' && ship.dir !== 'v') return false;
    if (!canPlace(placed, ship)) return false;
    placed.push(ship);
  }
  return true;
}

export function randomFleet(rng = defaultRng) {
  const ships = [];
  for (const slot of FLEET) {
    let ship;
    do {
      const dir = rng.chance(0.5) ? 'h' : 'v';
      const span = SIZE - slot.size + 1;
      ship = {
        id: slot.id,
        size: slot.size,
        dir,
        x: dir === 'h' ? rng.int(span) : rng.int(SIZE),
        y: dir === 'v' ? rng.int(span) : rng.int(SIZE),
      };
    } while (!canPlace(ships, ship));
    ships.push(ship);
  }
  return ships;
}

export function shipAt(board, x, y) {
  return board.ships.find((ship) => shipCells(ship).some((c) => c.x === x && c.y === y)) || null;
}

export function isSunk(board, ship) {
  return shipCells(ship).every((c) => board.shots[cellIndex(c.x, c.y)] === Shot.HIT);
}

export function isDefeated(board) {
  return board.ships.length > 0 && board.ships.every((ship) => isSunk(board, ship));
}

export const isShot = (board, x, y) => board.shots[cellIndex(x, y)] !== null;

/**
 * fires one shot at (x, y) and records it on the board.
 * returns { x, y, result: 'miss' | 'hit' | 'sunk', shipId }.
 */
export function fireAt(board, x, y) {
  if (!inBounds(x, y)) throw new RangeError(`Shot out of bounds: ${x},${y}`);
  if (isShot(board, x, y)) throw new Error(`Cell already shot: ${x},${y}`);

  const ship = shipAt(board, x, y);
  board.shots[cellIndex(x, y)] = ship ? Shot.HIT : Shot.MISS;
  if (!ship) return { x, y, result: 'miss', shipId: null };
  return { x, y, result: isSunk(board, ship) ? 'sunk' : 'hit', shipId: ship.id };
}
