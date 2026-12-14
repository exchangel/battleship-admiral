import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyAction, createGame, placeFleet } from '../src/core/game.js';
import { randomFleet, shipCells } from '../src/core/board.js';
import { createRng } from '../src/core/random.js';
import { alarm, ending, pickDuel, react } from '../src/story/commentary.js';
import { setLanguage } from '../src/i18n/i18n.js';

setLanguage('en');

function newGame(seed) {
  const game = createGame({ seed, firstTurn: 'blue' });
  const rng = createRng(seed);
  placeFleet(game, 'blue', randomFleet(rng));
  placeFleet(game, 'red', randomFleet(rng));
  return game;
}

// Blue sinks red's ships one by one; red only ever fires at the same corner.
function playOut(game, onOutcome) {
  const targets = game.boards.red.ships.flatMap(shipCells);
  let redShot = 0;
  while (!game.winner) {
    const action =
      game.turn === 'blue'
        ? { type: 'fire', ...targets.shift() }
        : { type: 'fire', x: redShot % 10, y: Math.floor(redShot++ / 10) };
    onOutcome(applyAction(game, game.turn, action));
  }
}

test('two copies of the same match tell the same story', () => {
  const told = [[], []];
  [newGame(42), newGame(42)].forEach((game, i) => {
    told[i].push(pickDuel(game));
    playOut(game, (outcome) => told[i].push(react(game, outcome)));
    told[i].push(ending(game));
  });
  assert.deepEqual(told[0], told[1]);
  assert.ok(told[0].flat().length > 5);
});

test('a sinking gets the shooter first, then the side that lost the ship', () => {
  const game = newGame(7);
  playOut(game, (outcome) => {
    if (!outcome.sunk.length || outcome.winner) return;
    const lines = react(game, outcome);
    assert.equal(lines[0].side, outcome.side);
    // after a big loss the loser cries out in the alarm instead
    if (alarm(game, outcome)) assert.equal(lines.length, 1);
    else {
      assert.equal(lines.length, 2);
      assert.notEqual(lines[1].side, outcome.side);
    }
  });
});

test('losing the flagship or all but one ship raises the alarm, from the loser', () => {
  const game = newGame(11);
  const kinds = [];
  playOut(game, (outcome) => {
    const cry = alarm(game, outcome);
    if (!cry) return;
    kinds.push(cry.kind);
    assert.equal(cry.side, 'red');
    assert.ok(cry.text.length > 0);
    if (cry.kind === 'flagshipLost') assert.ok(outcome.sunk.includes('flagship'));
  });
  // blue sinks red's ships in fleet order: flagship first, then down to the last one
  assert.deepEqual(kinds, ['flagshipLost', 'lastShip']);
});

test('the alarm is the same on both screens', () => {
  const cries = [[], []];
  [newGame(5), newGame(5)].forEach((game, i) => playOut(game, (outcome) => cries[i].push(alarm(game, outcome))));
  assert.deepEqual(cries[0], cries[1]);
});

test('the opening duel is one line each, from both commanders', () => {
  for (let seed = 1; seed < 30; seed++) {
    const duel = pickDuel(createGame({ seed }));
    assert.equal(duel.length, 2);
    assert.notEqual(duel[0].side, duel[1].side);
  }
});

test('the winner speaks first at the end', () => {
  const game = newGame(3);
  playOut(game, () => {});
  const lines = ending(game);
  assert.equal(lines[0].side, game.winner);
});
