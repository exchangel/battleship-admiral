import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  applyAction,
  createGame,
  fleetStatus,
  placeFleet,
  remainingSizes,
  targetView,
} from '../src/core/game.js';
import { shipCells } from '../src/core/board.js';

const fleet = () => [
  { id: 'flagship', size: 5, x: 0, y: 0, dir: 'h' },
  { id: 'heavy', size: 4, x: 0, y: 2, dir: 'v' },
  { id: 'galley', size: 3, x: 5, y: 5, dir: 'h' },
  { id: 'galliot', size: 3, x: 9, y: 7, dir: 'v' },
  { id: 'light', size: 2, x: 3, y: 9, dir: 'h' },
];

function battle(options) {
  const game = createGame(options);
  placeFleet(game, 'blue', fleet());
  placeFleet(game, 'red', fleet());
  return game;
}

const fire = (x, y) => ({ type: 'fire', x, y });

test('battle starts once both fleets are placed', () => {
  const game = createGame();
  placeFleet(game, 'blue', fleet());
  assert.equal(game.phase, 'placement');
  placeFleet(game, 'red', fleet());
  assert.equal(game.phase, 'battle');
  assert.throws(() => placeFleet(game, 'red', fleet()));
});

test('invalid fleets are rejected', () => {
  assert.throws(() => placeFleet(createGame(), 'blue', fleet().slice(2)), /Invalid fleet/);
});

test('a miss passes the turn, a hit keeps it', () => {
  const game = battle({ firstTurn: 'blue' });
  const miss = applyAction(game, 'blue', fire(9, 0));
  assert.equal(miss.keepsTurn, false);
  assert.equal(game.turn, 'red');

  const hit = applyAction(game, 'red', fire(0, 0));
  assert.equal(hit.keepsTurn, true);
  assert.equal(game.turn, 'red');
});

test('moves out of turn or on used cells are refused', () => {
  const game = battle({ firstTurn: 'blue' });
  assert.throws(() => applyAction(game, 'red', fire(0, 0)), /Not red's turn/);
  applyAction(game, 'blue', fire(0, 0));
  assert.throws(() => applyAction(game, 'blue', fire(0, 0)), /already shot/);
  assert.throws(() => applyAction(game, 'blue', fire(-1, 0)), /out of bounds/);
});

test('sinking every ship ends the game', () => {
  const game = battle({ firstTurn: 'red' });
  let last;
  for (const ship of fleet()) {
    for (const c of shipCells(ship)) last = applyAction(game, 'red', fire(c.x, c.y));
  }
  assert.equal(last.winner, 'red');
  assert.equal(last.keepsTurn, false);
  assert.equal(game.phase, 'over');
  assert.ok(fleetStatus(game, 'blue').every((s) => s.sunk));
});

test('target view marks sunk ships separately from open hits', () => {
  const game = battle({ firstTurn: 'blue' });
  applyAction(game, 'blue', fire(3, 9));
  applyAction(game, 'blue', fire(4, 9));
  applyAction(game, 'blue', fire(5, 5));
  const view = targetView(game, 'blue');
  assert.equal(view[9 * 10 + 3], 'sunk');
  assert.equal(view[5 * 10 + 5], 'hit');
  assert.equal(view[0], 'unknown');
  assert.deepEqual(remainingSizes(game, 'blue'), [5, 4, 3, 3]);
});

test('miss streak counts and resets', () => {
  const game = battle({ firstTurn: 'blue' });
  applyAction(game, 'blue', fire(9, 0));
  applyAction(game, 'red', fire(9, 0));
  const second = applyAction(game, 'blue', fire(9, 1));
  assert.equal(second.missStreak, 2);
  applyAction(game, 'red', fire(9, 1));
  assert.equal(applyAction(game, 'blue', fire(0, 0)).missStreak, 0);
});

test('the game survives a JSON round trip', () => {
  const game = battle({ firstTurn: 'blue', special: true });
  applyAction(game, 'blue', fire(0, 0));
  const copy = JSON.parse(JSON.stringify(game));
  applyAction(copy, 'blue', fire(1, 0));
  assert.equal(copy.turn, 'blue');
  assert.deepEqual(copy.abilities.red, ['barrage', 'chain', 'scout']);
});
