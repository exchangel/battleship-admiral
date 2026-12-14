import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyAction, createGame, placeFleet } from '../src/core/game.js';
import { randomFleet, shipCells } from '../src/core/board.js';
import { createRng } from '../src/core/random.js';
import { ending, pickDuel, react } from '../src/story/commentary.js';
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
    assert.equal(lines.length, 2);
    assert.equal(lines[0].side, outcome.side);
    assert.notEqual(lines[1].side, outcome.side);
  });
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
