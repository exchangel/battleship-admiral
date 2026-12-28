import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hashName, lookupProfile, normalizeName, profileEffects, roastLines } from '../src/story/profiles.js';
import { LOCALES, setLanguage } from '../src/i18n/i18n.js';
import { createGame, placeFleet } from '../src/core/game.js';
import { randomFleet } from '../src/core/board.js';
import { createRng } from '../src/core/random.js';
import { PROFILES } from '../src/data/profiles.js';

test('names are compared the Turkish way, ignoring case and spacing', () => {
  assert.equal(normalizeName('  İSMAİL   Reis '), 'ismail reis');
  assert.equal(normalizeName('IŞIK'), 'ışık');
});

test('hash is the hex SHA-256 of the normalised name', async () => {
  assert.equal(await hashName(' LEVENT '), await hashName('levent'));
  assert.match(await hashName('levent'), /^[0-9a-f]{64}$/);
});

test('profiles are found by name without storing it', async () => {
  const table = { [await hashName('Kemal')]: { spyglass: true } };
  assert.deepEqual(await lookupProfile('kemal', table), { spyglass: true });
  assert.equal(await lookupProfile('someone else', table), null);
});

test('the profile list only holds hashes', () => {
  for (const key of Object.keys(PROFILES)) assert.match(key, /^[0-9a-f]{64}$/);
});

function matchWith(players) {
  const game = createGame();
  const rng = createRng(2);
  placeFleet(game, 'blue', randomFleet(rng));
  placeFleet(game, 'red', randomFleet(rng));
  return { mySide: 'blue', enemySide: 'red', game, players };
}

test('the spyglass shows enemy ships only to its owner', () => {
  const spy = profileEffects(matchWith({ blue: { name: 'a', profile: { spyglass: true } }, red: { name: 'b' } }));
  assert.equal(spy.spyCells().size, 17);
  const enemyHasIt = profileEffects(
    matchWith({ blue: { name: 'a' }, red: { name: 'b', profile: { spyglass: true } } }),
  );
  assert.equal(enemyHasIt.spyCells(), null);
});

test('roast lines get the player name and the right speaker', () => {
  LOCALES.en.roasts.test = { intro: ['{name}, I remember you!', { by: 'red', text: 'Ciao {name}' }] };
  setLanguage('en');
  try {
    const lines = roastLines(
      matchWith({ blue: { name: 'Levent', profile: { roast: 'test' } }, red: { name: 'b' } }),
      'blue',
      'intro',
    );
    assert.deepEqual(lines, [
      { side: 'blue', crew: false, text: 'Levent, I remember you!' },
      { side: 'red', crew: false, text: 'Ciao Levent' },
    ]);
  } finally {
    delete LOCALES.en.roasts.test;
  }
});
