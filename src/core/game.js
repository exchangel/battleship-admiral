// The match itself: placement -> battle -> over.
// Functions mutate the game object they are given and return what happened,
// so the UI can animate the outcome and the network layer can replay it.
import { FLEET, SIDES, otherSide } from './rules.js';
import {
  cellIndex,
  createBoard,
  fireAt,
  inBounds,
  isCompleteFleet,
  isDefeated,
  isShot,
  isSunk,
  shipCells,
} from './board.js';
import { ABILITY_IDS, getAbility } from './abilities.js';

// `seed` is shared by both players online, so anything picked at random for
// show (which line a commander says) comes out the same on both screens.
export function createGame({ special = false, firstTurn = 'blue', seed = 1 } = {}) {
  const perSide = (make) => Object.fromEntries(SIDES.map((side) => [side, make(side)]));
  return {
    phase: 'placement',
    special,
    seed,
    turn: firstTurn,
    winner: null,
    moves: 0,
    boards: perSide(() => createBoard()),
    ready: perSide(() => false),
    abilities: perSide(() => (special ? [...ABILITY_IDS] : [])),
    intel: perSide(() => []),
    missStreak: perSide(() => 0),
  };
}

export function placeFleet(game, side, ships) {
  if (game.phase !== 'placement') throw new Error('Fleets can only be placed before the battle');
  if (!isCompleteFleet(ships)) throw new Error('Invalid fleet');

  game.boards[side] = createBoard(ships);
  game.ready[side] = true;
  if (SIDES.every((s) => game.ready[s])) game.phase = 'battle';
}

export const isTurnOf = (game, side) => game.phase === 'battle' && game.turn === side;

/** Throws if the action is malformed or not allowed right now. */
export function validateAction(game, side, action) {
  if (!isTurnOf(game, side)) throw new Error(`Not ${side}'s turn`);
  const { x, y } = action || {};
  if (!Number.isInteger(x) || !Number.isInteger(y) || !inBounds(x, y)) {
    throw new Error('Target out of bounds');
  }
  const board = game.boards[otherSide(side)];

  if (action.type === 'fire') {
    if (isShot(board, x, y)) throw new Error('Cell already shot');
    return;
  }
  if (action.type === 'ability') {
    if (!game.abilities[side].includes(action.id)) throw new Error('Ability not available');
    if (action.dir !== 'h' && action.dir !== 'v') throw new Error('Ability needs a direction');
    return;
  }
  throw new Error(`Unknown action: ${action.type}`);
}

/**
 * Applies a move for `side`. A side that hits anything keeps the turn.
 * Returns { side, action, shots, intel, sunk, keepsTurn, winner, missStreak }.
 */
export function applyAction(game, side, action) {
  validateAction(game, side, action);
  const board = game.boards[otherSide(side)];
  let shots = [];
  let intel = null;

  if (action.type === 'fire') {
    shots = [fireAt(board, action.x, action.y)];
  } else {
    const ability = getAbility(action.id);
    game.abilities[side] = game.abilities[side].filter((id) => id !== action.id);
    if (ability.kind === 'attack') {
      shots = ability
        .cells(action.x, action.y, action.dir)
        .filter((c) => !isShot(board, c.x, c.y))
        .map((c) => fireAt(board, c.x, c.y));
    } else {
      intel = ability.scan(board, action.x, action.y, action.dir);
      game.intel[side].push(intel);
    }
  }

  const hit = shots.some((s) => s.result !== 'miss');
  if (hit) game.missStreak[side] = 0;
  else if (shots.length) game.missStreak[side] += 1;
  game.moves += 1;

  if (isDefeated(board)) {
    game.phase = 'over';
    game.winner = side;
  } else if (!hit) {
    game.turn = otherSide(side);
  }

  return {
    side,
    action,
    shots,
    intel,
    sunk: shots.filter((s) => s.result === 'sunk').map((s) => s.shipId),
    keepsTurn: hit && !game.winner,
    winner: game.winner,
    missStreak: game.missStreak[side],
  };
}

/**
 * What `attacker` knows about the enemy waters: 'unknown' | 'miss' | 'hit' | 'sunk'
 * per cell. Hits on ships that went down are reported as 'sunk'.
 */
export function targetView(game, attacker) {
  const board = game.boards[otherSide(attacker)];
  const sunkCells = new Set();
  for (const ship of board.ships) {
    if (isSunk(board, ship)) shipCells(ship).forEach((c) => sunkCells.add(cellIndex(c.x, c.y)));
  }
  return board.shots.map((shot, i) => {
    if (shot === null) return 'unknown';
    if (shot === 'miss') return 'miss';
    return sunkCells.has(i) ? 'sunk' : 'hit';
  });
}

/** Status of every ship of `side`, in fleet order. */
export function fleetStatus(game, side) {
  const board = game.boards[side];
  return FLEET.map((slot) => {
    const ship = board.ships.find((s) => s.id === slot.id);
    return { id: slot.id, size: slot.size, sunk: ship ? isSunk(board, ship) : false };
  });
}

/** Sizes of the enemy ships still afloat. Sunk ships are announced, so this is fair game. */
export const remainingSizes = (game, attacker) =>
  fleetStatus(game, otherSide(attacker))
    .filter((s) => !s.sunk)
    .map((s) => s.size);
