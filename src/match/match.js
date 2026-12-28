// runs one match from the point of view of this device: our side places and
// fires through the UI, the other side is an "opponent" (bot or remote peer)
// that only needs to provide a fleet and its next action.
//
// opponent interface:
//   getFleet(): promise<ships>          the other side's deployment
//   nextAction(game, side): promise<a>  the other side's next move
//   sendFleet?(ships), sendAction?(a)   tell the other side about ours
//   dispose?()
import { applyAction, createGame, fleetStatus, isTurnOf, placeFleet, validateAction } from '../core/game.js';
import { otherSide } from '../core/rules.js';

export class Match {
  constructor({
    mode,
    mySide,
    players,
    opponent,
    game,
    difficulty = 'normal',
    special = false,
    firstTurn = 'blue',
    seed,
  }) {
    this.mode = mode;
    this.mySide = mySide;
    this.enemySide = otherSide(mySide);
    this.players = players;
    this.opponent = opponent;
    this.difficulty = difficulty;
    this.game = game || createGame({ special, firstTurn, seed });
    this.listeners = new Map();
    this.disposed = false;
    this.enemyLoop = null;
  }

  on(event, fn) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(fn);
    return () => this.listeners.get(event)?.delete(fn);
  }

  emit(event, payload) {
    for (const fn of this.listeners.get(event) || []) fn(payload);
  }

  get isMyTurn() {
    return isTurnOf(this.game, this.mySide);
  }

  nameOf(side) {
    return this.players[side]?.name || '';
  }

  async deploy(ships) {
    placeFleet(this.game, this.mySide, ships);
    this.opponent.sendFleet?.(ships);
    this.emit('change');
    if (!this.game.ready[this.enemySide]) {
      const theirs = await this.opponent.getFleet();
      if (this.disposed) return;
      placeFleet(this.game, this.enemySide, theirs);
    }
    this.emit('change');
  }

  /** called once the battle screen is up; lets the other side move first if it should. */
  start() {
    if (this.game.phase === 'battle' && !this.isMyTurn) this.runEnemy();
  }

  /** our move. returns the outcome, or null if it isn't our turn. */
  act(action) {
    if (!this.isMyTurn) return null;
    try {
      validateAction(this.game, this.mySide, action);
    } catch {
      return null;
    }
    const outcome = applyAction(this.game, this.mySide, action);
    this.opponent.sendAction?.(action);
    this.emit('outcome', outcome);
    this.emit('change');
    if (!outcome.keepsTurn && !outcome.winner) this.runEnemy();
    return outcome;
  }

  runEnemy() {
    if (this.enemyLoop) return this.enemyLoop;
    this.enemyLoop = (async () => {
      while (!this.disposed && isTurnOf(this.game, this.enemySide)) {
        const action = await this.opponent.nextAction(this.game, this.enemySide);
        if (this.disposed || !action) break;
        let outcome;
        try {
          outcome = applyAction(this.game, this.enemySide, action);
        } catch (error) {
          // a remote peer out of sync is the only way to get here.
          this.emit('error', error);
          break;
        }
        this.emit('outcome', outcome);
        this.emit('change');
      }
      this.enemyLoop = null;
    })();
    return this.enemyLoop;
  }

  /** shots fired and landed by `side`, for the end screen. */
  stats(side) {
    const shots = this.game.boards[otherSide(side)].shots;
    const fired = shots.filter((s) => s !== null).length;
    const hits = shots.filter((s) => s === 'hit').length;
    return { shots: fired, hits, accuracy: fired ? Math.round((hits / fired) * 100) : 0 };
  }

  fleet(side) {
    return fleetStatus(this.game, side);
  }

  snapshot() {
    return {
      mode: this.mode,
      mySide: this.mySide,
      players: this.players,
      difficulty: this.difficulty,
      game: this.game,
    };
  }

  dispose() {
    this.disposed = true;
    this.listeners.clear();
    this.opponent.dispose?.();
  }
}
