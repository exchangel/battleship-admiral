// Decides which commander says what after a move. Talking after every shot
// gets old fast, so plain hits only get a line now and then, while sinkings,
// long runs of misses and special shots always do.
import { raw } from '../i18n/i18n.js';
import { MISS_STREAK_ALERT, otherSide } from '../core/rules.js';
import { defaultRng } from '../core/random.js';

const HIT_CHANCE = 0.35;

/** Turns a locale entry into { side, crew, text }. */
export function toLine(side, entry) {
  if (typeof entry === 'string') return { side, crew: false, text: entry };
  return { side: entry.by || side, crew: Boolean(entry.crew), text: entry.text };
}

export function createCommentator({ rng = defaultRng, extra = () => null } = {}) {
  const recent = [];
  let firstHitDone = false;

  function pick(side, path) {
    const list = raw(`lines.${side}.${path}`);
    if (!Array.isArray(list) || !list.length) return null;
    const fresh = list.filter((entry) => !recent.includes(toLine(side, entry).text));
    const line = toLine(side, rng.pick(fresh.length ? fresh : list));
    recent.push(line.text);
    if (recent.length > 6) recent.shift();
    return line;
  }

  // Either the shooter brags or the target complains.
  const either = (actor, own, theirs) => (rng.chance(0.55) ? pick(actor, own) : pick(otherSide(actor), theirs));

  return {
    /** A line for the outcome of a move, or null to stay quiet. */
    react(outcome) {
      if (outcome.winner) return null;
      const special = extra(outcome);
      if (special) return special;

      const actor = outcome.side;
      if (outcome.action.type === 'ability') return pick(actor, `ability.${outcome.action.id}`);
      if (outcome.sunk.length) return either(actor, 'sink', 'gotSunk');

      const hit = outcome.shots.some((s) => s.result === 'hit');
      if (hit && (!firstHitDone || rng.chance(HIT_CHANCE))) {
        firstHitDone = true;
        return either(actor, 'hit', 'gotHit');
      }
      if (!hit && outcome.missStreak > 0 && outcome.missStreak % MISS_STREAK_ALERT === 0) {
        return either(actor, 'missStreak', 'enemyMissStreak');
      }
      return null;
    },

    ending(winner) {
      return [pick(winner, 'win'), pick(otherSide(winner), 'lose')].filter(Boolean);
    },
  };
}

/** The opening exchange before a battle. */
export function pickDuel(rng = defaultRng) {
  const duels = raw('duels');
  return rng.pick(duels).map((entry) => toLine(entry.by, entry));
}
