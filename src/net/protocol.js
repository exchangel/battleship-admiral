// messages between two browsers. everything that arrives from the other side
// is checked here before the game sees it.
import { isCompleteFleet } from '../core/board.js';
import { ABILITY_IDS } from '../core/abilities.js';
import { SIDES, SIZE } from '../core/rules.js';

const VERSION = 1;

export const Msg = Object.freeze({
  HELLO: 'hello', //    { name }
  START: 'start', //    { round, hostSide, firstTurn, special, seed }
  FLEET: 'fleet', //    { round, ships }
  ACTION: 'action', //  { round, action }
  REMATCH: 'rematch', // { round }
  SYNC: 'sync', //      { round, hostSide, game }   after a reconnect
  BYE: 'bye', //        {}
});

export const message = (type, payload = {}) => ({ v: VERSION, type, ...payload });

const isInt = (n) => Number.isInteger(n);
const isRound = (n) => isInt(n) && n >= 0;
const isSide = (s) => SIDES.includes(s);
const onGrid = (n) => isInt(n) && n >= 0 && n < SIZE;

function isValidAction(a) {
  if (!a || typeof a !== 'object' || !onGrid(a.x) || !onGrid(a.y)) return false;
  if (a.type === 'fire') return true;
  return a.type === 'ability' && ABILITY_IDS.includes(a.id) && (a.dir === 'h' || a.dir === 'v');
}

function isPlausibleGame(g) {
  return (
    g &&
    typeof g === 'object' &&
    ['placement', 'battle', 'over'].includes(g.phase) &&
    isSide(g.turn) &&
    isInt(g.moves) &&
    SIDES.every((s) => g.boards?.[s] && Array.isArray(g.boards[s].shots) && g.boards[s].shots.length === SIZE * SIZE)
  );
}

const CHECKS = {
  [Msg.HELLO]: (m) => typeof m.name === 'string' && m.name.trim().length > 0 && m.name.length <= 20,
  [Msg.START]: (m) =>
    isRound(m.round) &&
    isSide(m.hostSide) &&
    isSide(m.firstTurn) &&
    typeof m.special === 'boolean' &&
    Number.isInteger(m.seed),
  [Msg.FLEET]: (m) => isRound(m.round) && isCompleteFleet(m.ships),
  [Msg.ACTION]: (m) => isRound(m.round) && isValidAction(m.action),
  [Msg.REMATCH]: (m) => isRound(m.round),
  [Msg.SYNC]: (m) => isRound(m.round) && isSide(m.hostSide) && isPlausibleGame(m.game),
  [Msg.BYE]: () => true,
};

/** returns the message if it is well formed, otherwise null. */
export function parse(data) {
  if (!data || typeof data !== 'object' || data.v !== VERSION) return null;
  const check = CHECKS[data.type];
  return check && check(data) ? data : null;
}
