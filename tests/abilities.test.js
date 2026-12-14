import { test } from 'node:test';
import assert from 'node:assert/strict';
import { abilityCells } from '../src/core/abilities.js';
import { applyAction, createGame, placeFleet } from '../src/core/game.js';

const fleet = () => [
  { id: 'flagship', size: 5, x: 0, y: 0, dir: 'h' },
  { id: 'heavy', size: 4, x: 0, y: 2, dir: 'v' },
  { id: 'galley', size: 3, x: 5, y: 5, dir: 'h' },
  { id: 'galliot', size: 3, x: 9, y: 7, dir: 'v' },
  { id: 'light', size: 2, x: 3, y: 9, dir: 'h' },
];

function specialBattle() {
  const game = createGame({ special: true, firstTurn: 'blue' });
  placeFleet(game, 'blue', fleet());
  placeFleet(game, 'red', fleet());
  return game;
}

test('barrage covers 3x3 and stays on the grid at the edges', () => {
  assert.equal(abilityCells('barrage', 4, 4).length, 9);
  const corner = abilityCells('barrage', 0, 0);
  assert.ok(corner.every((c) => c.x >= 0 && c.y >= 0 && c.x <= 2 && c.y <= 2));
  assert.equal(corner.length, 9);
});

test('chain covers three cells along its direction', () => {
  assert.deepEqual(abilityCells('chain', 9, 4, 'h'), [
    { x: 7, y: 4 },
    { x: 8, y: 4 },
    { x: 9, y: 4 },
  ]);
  assert.deepEqual(
    abilityCells('chain', 2, 0, 'v').map((c) => c.y),
    [0, 1, 2],
  );
});

test('barrage fires at every fresh cell and can only be used once', () => {
  const game = specialBattle();
  applyAction(game, 'blue', { type: 'fire', x: 0, y: 0 });
  const outcome = applyAction(game, 'blue', { type: 'ability', id: 'barrage', x: 1, y: 1, dir: 'h' });
  assert.equal(outcome.shots.length, 8, 'the already shot corner is skipped');
  assert.equal(outcome.keepsTurn, true);
  assert.deepEqual(game.abilities.blue, ['chain', 'scout']);
  assert.throws(
    () => applyAction(game, 'blue', { type: 'ability', id: 'barrage', x: 5, y: 5, dir: 'h' }),
    /not available/,
  );
});

test('scout reports unhit ship cells on a line and passes the turn', () => {
  const game = specialBattle();
  const row = applyAction(game, 'blue', { type: 'ability', id: 'scout', x: 0, y: 0, dir: 'h' });
  assert.deepEqual(row.intel, { dir: 'h', index: 0, count: 5 });
  assert.equal(row.shots.length, 0);
  assert.equal(game.turn, 'red');
  assert.deepEqual(game.intel.blue, [row.intel]);

  applyAction(game, 'red', { type: 'fire', x: 0, y: 2 }); // hits the heavy ship
  const col = applyAction(game, 'red', { type: 'ability', id: 'scout', x: 0, y: 0, dir: 'v' });
  assert.equal(col.intel.count, 4, 'flagship cell plus the three untouched heavy cells');
});

test('abilities are not available outside special mode', () => {
  const game = createGame({ firstTurn: 'blue' });
  placeFleet(game, 'blue', fleet());
  placeFleet(game, 'red', fleet());
  assert.throws(() => applyAction(game, 'blue', { type: 'ability', id: 'chain', x: 1, y: 1, dir: 'h' }));
});
