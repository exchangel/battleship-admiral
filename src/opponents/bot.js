import { chooseAction } from '../core/ai.js';
import { randomFleet } from '../core/board.js';
import { remainingSizes, targetView } from '../core/game.js';
import { defaultRng } from '../core/random.js';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The computer player. `delay` gives it a human-ish pause so each shot can be
 * followed on screen; tests pass 0.
 */
export function createBotOpponent({ difficulty = 'normal', rng = defaultRng, delay = 1100 } = {}) {
  return {
    kind: 'bot',
    getFleet: async () => randomFleet(rng),
    async nextAction(game, side) {
      if (delay) await sleep(delay * (0.7 + rng.next() * 0.6));
      return chooseAction(
        {
          view: targetView(game, side),
          remaining: remainingSizes(game, side),
          intel: game.intel[side],
          abilities: game.abilities[side],
        },
        difficulty,
        rng,
      );
    },
  };
}
