// Decides what the commanders say after a move. Talking after every shot gets
// old fast, so plain hits only get a line now and then, while sinkings, long
// runs of misses and special shots always do.
//
// Every choice is drawn from the match seed and the move number, never from
// local state, so two players online see exactly the same exchange (and a
// reloaded page picks up the same story).
import { raw } from '../i18n/i18n.js';
import { MISS_STREAK_ALERT, otherSide } from '../core/rules.js';
import { createRng } from '../core/random.js';
import { isSunk } from '../core/board.js';

const HIT_CHANCE = 0.35;
const SALT = { move: 1, duel: 2, ending: 3, alarm: 4 };

/** A random source tied to this match, this move and a purpose. */
export function storyRng(game, purpose = 'move') {
  const seed = (game.seed ?? 1) ^ Math.imul(game.moves + 1, 0x9e3779b1) ^ Math.imul(SALT[purpose] || 0, 0x85ebca6b);
  return createRng(seed);
}

/** Turns a locale entry into { side, crew, text }. */
export function toLine(side, entry) {
  if (typeof entry === 'string') return { side, crew: false, text: entry };
  return { side: entry.by || side, crew: Boolean(entry.crew), text: entry.text };
}

function pick(rng, side, path) {
  const list = raw(`lines.${side}.${path}`);
  if (!Array.isArray(list) || !list.length) return null;
  return toLine(side, rng.pick(list));
}

const hitsSoFar = (game) =>
  Object.values(game.boards).reduce((sum, board) => sum + board.shots.filter((s) => s === 'hit').length, 0);

/**
 * The exchange for one move: a list of lines, empty to stay quiet.
 * `extra(outcome, rng)` may return a line that replaces the usual ones
 * (the named-captain roasts).
 */
export function react(game, outcome, extra = () => null) {
  if (outcome.winner) return [];
  const rng = storyRng(game);
  const special = extra(outcome, rng);
  if (special) return [special];

  const actor = outcome.side;
  const target = otherSide(actor);
  const lines = (...items) => items.filter(Boolean);

  // a big loss gets its own cry (see alarm), so the loser stays quiet here
  if (outcome.sunk.length) return lines(pick(rng, actor, 'sink'), !alarmKind(game, outcome) && pick(rng, target, 'gotSunk'));
  if (outcome.action.type === 'ability') return lines(pick(rng, actor, `ability.${outcome.action.id}`));

  const hits = outcome.shots.filter((s) => s.result === 'hit').length;
  if (hits) {
    const firstOfTheMatch = hitsSoFar(game) === hits;
    if (!firstOfTheMatch && !rng.chance(HIT_CHANCE)) return [];
    const roll = rng.next();
    if (roll < 0.4) return lines(pick(rng, actor, 'hit'));
    if (roll < 0.7) return lines(pick(rng, target, 'gotHit'));
    return lines(pick(rng, actor, 'hit'), pick(rng, target, 'gotHit'));
  }

  if (outcome.missStreak > 0 && outcome.missStreak % MISS_STREAK_ALERT === 0) {
    const taunt = pick(rng, target, 'enemyMissStreak');
    return rng.chance(0.5) ? lines(pick(rng, actor, 'missStreak'), taunt) : lines(taunt);
  }
  return [];
}

/**
 * What makes a sinking a disaster for the side that suffered it: its flagship
 * is gone ('flagshipLost') or only one ship is left ('lastShip'). Null when
 * it is just another ship, or when the battle is over anyway.
 */
export function alarmKind(game, outcome) {
  if (outcome.winner || !outcome.sunk.length) return null;
  const board = game.boards[otherSide(outcome.side)];
  if (board.ships.filter((ship) => !isSunk(board, ship)).length === 1) return 'lastShip';
  return outcome.sunk.includes('flagship') ? 'flagshipLost' : null;
}

/** The cry of the side that just took a heavy loss, or null. */
export function alarm(game, outcome) {
  const kind = alarmKind(game, outcome);
  const line = kind && pick(storyRng(game, 'alarm'), otherSide(outcome.side), kind);
  return line ? { kind, ...line } : null;
}

/** The winner gloats, the loser has the last word. */
export function ending(game) {
  const rng = storyRng(game, 'ending');
  const winner = game.winner;
  return [pick(rng, winner, 'win'), pick(rng, otherSide(winner), 'lose')].filter(Boolean);
}

/** The opening exchange before a battle. */
export function pickDuel(game) {
  const rng = storyRng(game, 'duel');
  return rng.pick(raw('duels')).map((entry) => toLine(entry.by, entry));
}
