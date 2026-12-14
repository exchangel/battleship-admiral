import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chooseAction, densityMap, followUpCells, DIFFICULTIES } from '../src/core/ai.js';
import { randomFleet } from '../src/core/board.js';
import { applyAction, createGame, placeFleet, remainingSizes, targetView } from '../src/core/game.js';
import { createRng } from '../src/core/random.js';

const at = (x, y) => y * 10 + x;

function blankView() {
  return Array(100).fill('unknown');
}

test('follow-up targets the ends of a line of hits', () => {
  const view = blankView();
  view[at(4, 4)] = 'hit';
  view[at(5, 4)] = 'hit';
  assert.deepEqual(followUpCells(view).sort(), [at(3, 4), at(6, 4)].sort());
});

test('follow-up with a single hit tries all neighbours', () => {
  const view = blankView();
  view[at(0, 0)] = 'hit';
  assert.deepEqual(followUpCells(view).sort(), [at(1, 0), at(0, 1)].sort());
});

test('density ignores lines scouted empty', () => {
  const map = densityMap({
    view: blankView(),
    remaining: [2],
    intel: [{ dir: 'h', index: 3, count: 0 }],
  });
  for (let x = 0; x < 10; x++) assert.equal(map[at(x, 3)], 0);
  assert.ok(map[at(5, 5)] > 0);
});

test('hard bot finishes a wounded ship before hunting', () => {
  const view = blankView();
  view[at(2, 2)] = 'hit';
  view[at(2, 3)] = 'hit';
  const move = chooseAction({ view, remaining: [3] }, 'hard', createRng(1));
  assert.equal(move.type, 'fire');
  assert.ok([at(2, 1), at(2, 4)].includes(at(move.x, move.y)));
});

// Plays full games bot vs bot to make sure every difficulty only makes legal
// moves and actually finishes. Average length gives a rough sanity check too.
function playOut(difficulty, seed, special) {
  const rng = createRng(seed);
  const game = createGame({ special, firstTurn: 'blue' });
  placeFleet(game, 'blue', randomFleet(rng));
  placeFleet(game, 'red', randomFleet(rng));
  let turns = 0;
  while (game.phase === 'battle') {
    const side = game.turn;
    const action = chooseAction(
      {
        view: targetView(game, side),
        remaining: remainingSizes(game, side),
        intel: game.intel[side],
        abilities: game.abilities[side],
      },
      difficulty,
      rng,
    );
    applyAction(game, side, action);
    turns++;
    assert.ok(turns < 400, 'game should not drag on forever');
  }
  return game.moves;
}

for (const difficulty of DIFFICULTIES) {
  test(`${difficulty} bot plays legal games to the end`, () => {
    for (let seed = 1; seed <= 15; seed++) playOut(difficulty, seed, seed % 2 === 0);
  });
}

test('harder bots need fewer shots', () => {
  const avg = (difficulty) => {
    let total = 0;
    for (let seed = 100; seed < 130; seed++) total += playOut(difficulty, seed, false);
    return total / 30;
  };
  const easy = avg('easy');
  const normal = avg('normal');
  const hard = avg('hard');
  assert.ok(normal < easy, `normal ${normal} vs easy ${easy}`);
  assert.ok(hard < normal, `hard ${hard} vs normal ${normal}`);
});
