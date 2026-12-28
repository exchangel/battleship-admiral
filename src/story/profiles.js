// special captains: looks a name up in data/profiles.js and turns its powers
// into hooks the battle screen can use.
import { PROFILES } from '../data/profiles.js';
import { cellIndex, shipCells } from '../core/board.js';
import { raw, format } from '../i18n/i18n.js';
import { MISS_STREAK_ALERT, otherSide } from '../core/rules.js';
import { storyRng, toLine } from './commentary.js';

export function normalizeName(name) {
  return String(name).trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr');
}

export async function hashName(name) {
  if (!globalThis.crypto?.subtle) return null; // only available on https and localhost
  const bytes = new TextEncoder().encode(normalizeName(name));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function lookupProfile(name, table = PROFILES) {
  const hash = await hashName(name);
  return (hash && table[hash]) || null;
}

/**
 * roast lines for `side`'s player at `moment`, with the name filled in.
 * a plain string is said by barbaros; { by: 'red', text } by doria.
 */
export function roastLines(match, side, moment) {
  const player = match.players[side];
  const id = player?.profile?.roast;
  const list = id ? raw(`roasts.${id}.${moment}`) : null;
  if (!Array.isArray(list)) return [];
  return list.map((entry) => {
    const line = toLine('blue', entry);
    return { ...line, text: format(line.text, { name: player.name }) };
  });
}

export function profileEffects(match) {
  const mine = match.players[match.mySide]?.profile;

  const pickRoast = (rng, side, moment) => {
    const lines = roastLines(match, side, moment);
    return lines.length && rng.chance(0.6) ? rng.pick(lines) : null;
  };

  return {
    /** the spyglass: cells of enemy ships, for this player's eyes only. */
    spyCells() {
      if (!mine?.spyglass) return null;
      const board = match.game.boards[match.enemySide];
      return new Set(board.ships.flatMap((s) => shipCells(s).map((c) => cellIndex(c.x, c.y))));
    },

    /** swaps in a roast now and then; both players see these. */
    extraLine(outcome, rng) {
      const actor = outcome.side;
      const hit = outcome.shots.some((s) => s.result !== 'miss');
      if (outcome.sunk.length) return pickRoast(rng, actor, 'sink') || pickRoast(rng, otherSide(actor), 'gotSunk');
      if (hit) return rng.chance(0.3) ? pickRoast(rng, actor, 'hit') : null;
      if (outcome.missStreak && outcome.missStreak % MISS_STREAK_ALERT === 0) return pickRoast(rng, actor, 'miss');
      return null;
    },

    /** extra lines for the opening and the ending, one per roasted player at most. */
    intro() {
      const rng = storyRng(match.game, 'duel');
      return ['blue', 'red']
        .map((side) => roastLines(match, side, 'intro'))
        .filter((l) => l.length)
        .map((l) => rng.pick(l));
    },
    ending(winner) {
      const rng = storyRng(match.game, 'ending');
      return [roastLines(match, winner, 'win'), roastLines(match, otherSide(winner), 'lose')]
        .filter((l) => l.length)
        .map((l) => rng.pick(l));
    },
  };
}
