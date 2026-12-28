export const SIZE = 10;

// ship slots are faction-neutral; data/factions.js gives each slot its
// period name for the ottoman and the habsburg side.
export const FLEET = Object.freeze([
  Object.freeze({ id: 'flagship', size: 5 }),
  Object.freeze({ id: 'heavy', size: 4 }),
  Object.freeze({ id: 'galley', size: 3 }),
  Object.freeze({ id: 'galliot', size: 3 }),
  Object.freeze({ id: 'light', size: 2 }),
]);

export const SIDES = Object.freeze(['blue', 'red']);

export const otherSide = (side) => (side === 'blue' ? 'red' : 'blue');

// a run of misses this long makes the commanders comment on it.
export const MISS_STREAK_ALERT = 4;
