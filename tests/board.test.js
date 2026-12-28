import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  canPlace,
  createBoard,
  fireAt,
  isCompleteFleet,
  isDefeated,
  randomFleet,
  shipCells,
  turnShip,
} from '../src/core/board.js';
import { createRng } from '../src/core/random.js';
import { FLEET } from '../src/core/rules.js';

const fleet = () => [
  { id: 'flagship', size: 5, x: 0, y: 0, dir: 'h' },
  { id: 'heavy', size: 4, x: 0, y: 2, dir: 'v' },
  { id: 'galley', size: 3, x: 5, y: 5, dir: 'h' },
  { id: 'galliot', size: 3, x: 9, y: 7, dir: 'v' },
  { id: 'light', size: 2, x: 3, y: 9, dir: 'h' },
];

test('ship cells follow the direction', () => {
  assert.deepEqual(shipCells({ x: 2, y: 3, size: 3, dir: 'v' }), [
    { x: 2, y: 3 },
    { x: 2, y: 4 },
    { x: 2, y: 5 },
  ]);
});

test('ships may not overlap or leave the grid', () => {
  const ships = fleet();
  assert.equal(canPlace(ships, { id: 'x', size: 2, x: 4, y: 0, dir: 'v' }), false);
  assert.equal(canPlace(ships, { id: 'x', size: 3, x: 8, y: 0, dir: 'h' }), false);
  assert.equal(canPlace(ships, { id: 'x', size: 3, x: 7, y: 0, dir: 'h' }), true);
  // moving a ship onto its own old spot is fine
  assert.equal(canPlace(ships, { ...ships[0], x: 1 }), true);
});

test('complete fleet check catches missing and broken ships', () => {
  assert.equal(isCompleteFleet(fleet()), true);
  assert.equal(isCompleteFleet(fleet().slice(1)), false);
  const overlapping = fleet();
  overlapping[4] = { ...overlapping[4], x: 0, y: 0 };
  assert.equal(isCompleteFleet(overlapping), false);
  const wrongSize = fleet();
  wrongSize[0] = { ...wrongSize[0], size: 4 };
  assert.equal(isCompleteFleet(wrongSize), false);
});

test('random fleets are always valid', () => {
  const rng = createRng(7);
  for (let i = 0; i < 200; i++) assert.equal(isCompleteFleet(randomFleet(rng)), true);
});

test('firing reports miss, hit and sunk', () => {
  const board = createBoard(fleet());
  assert.equal(fireAt(board, 9, 0).result, 'miss');
  assert.deepEqual(fireAt(board, 3, 9), { x: 3, y: 9, result: 'hit', shipId: 'light' });
  assert.equal(fireAt(board, 4, 9).result, 'sunk');
  assert.throws(() => fireAt(board, 4, 9), /already shot/);
  assert.throws(() => fireAt(board, 10, 0), RangeError);
});

test('board is defeated once every ship is sunk', () => {
  const board = createBoard(fleet());
  for (const ship of board.ships) {
    assert.equal(isDefeated(board), false);
    for (const c of shipCells(ship)) fireAt(board, c.x, c.y);
  }
  assert.equal(isDefeated(board), true);
});

test('fleet definition adds up to the classic 17 cells', () => {
  assert.equal(
    FLEET.reduce((sum, s) => sum + s.size, 0),
    17,
  );
});

test('a ship at the edge can still be turned', () => {
  const turned = turnShip({ id: 'heavy', size: 4, x: 2, y: 9, dir: 'h' });
  assert.deepEqual(turned, { id: 'heavy', size: 4, x: 2, y: 6, dir: 'v' });
  assert.equal(turnShip({ id: 'heavy', size: 4, x: 9, y: 1, dir: 'v' }).x, 6);
  assert.ok(canPlace([], turned));
});
