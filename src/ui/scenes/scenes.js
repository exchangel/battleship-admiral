// The cut scenes: drawing lots, the opening stand-off and four endings
// (an Ottoman and a Habsburg victory and defeat each have their own).
import { C } from '../../art/palette.js';
import { FLEET } from '../../core/rules.js';
import {
  HORIZON,
  STAGE_H,
  cloud,
  disc,
  flag,
  pole,
  rect,
  sea,
  ship,
  shipSprite,
  sky,
  smoke,
  sun,
} from '../../art/scenery.js';

const sizeOf = (slot) => FLEET.find((s) => s.id === slot).size;
const sprite = (side, slot) => shipSprite(side, slot, sizeOf(slot));
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => 1 - (1 - clamp01(v)) ** 3;
const bob = (t, phase = 0) => Math.round(Math.sin(t * 2 + phase));

function backdrop(ctx, t, { dusk = false } = {}) {
  sky(ctx, dusk ? { top: C.sky, bottom: C.dusk } : {});
  sun(ctx, 160, dusk ? 50 : 18, dusk ? C.fire : C.sun);
  cloud(ctx, ((t * 3 + 20) % 240) - 30, 14);
  cloud(ctx, ((t * 2 + 130) % 240) - 30, 26, C.skyLight);
  sea(ctx, t);
}

function bubbles(ctx, x, y, t) {
  for (let i = 0; i < 6; i++) {
    const k = (t * 0.8 + i / 6) % 1;
    rect(ctx, x + Math.sin(i * 7 + t * 3) * 6, y - k * 8, 1, 1, C.foam);
  }
}

function salute(t, times, x, y, ctx) {
  for (const at of times) smoke(ctx, x, y, t - at);
}

function rowboat(ctx, x, y, t, crewColor) {
  rect(ctx, x, y, 10, 2, C.wood);
  rect(ctx, x + 1, y + 2, 8, 1, C.woodDark);
  rect(ctx, x + 4, y - 3, 2, 3, crewColor);
  rect(ctx, x + 4, y - 5, 2, 2, C.white);
  const stroke = Math.sin(t * 8) > 0 ? 1 : -1;
  rect(ctx, x + 2 + stroke, y + 2, 1, 2, C.woodLight);
  rect(ctx, x + 7 + stroke, y + 2, 1, 2, C.woodLight);
}

/** The flag spins on a rock and lands on the side drawn for the player. */
export function drawLotsScene(result, sfx) {
  const spin = 2.4;
  const finalAngle = 6 * Math.PI * 2 + (result === 'blue' ? 0 : Math.PI);
  return {
    length: spin + 0.2,
    cues: [
      { at: 0, run: () => sfx.play('flag') },
      { at: spin, run: () => sfx.play('turn') },
    ],
    draw(ctx, t) {
      backdrop(ctx, t);
      disc(ctx, 80, STAGE_H + 2, 18, C.woodDark);
      disc(ctx, 80, STAGE_H + 4, 16, C.wood);
      const angle = finalAngle * ease(t / spin);
      const c = Math.cos(angle);
      const width = Math.max(1, Math.round(Math.abs(c) * 46));
      pole(ctx, 80, 12, STAGE_H - 12);
      flag(ctx, c >= 0 ? 'blue' : 'red', 81, 14, width, 30, t);
    },
  };
}

/** Both flagships face each other while the commanders trade insults. */
export function standoffScene(left = 'blue') {
  const near = sprite(left, 'flagship');
  const far = sprite(left === 'blue' ? 'red' : 'blue', 'flagship');
  return {
    length: 0,
    draw(ctx, t) {
      backdrop(ctx, t);
      ship(ctx, near, 18, HORIZON + 22, { bob: bob(t) });
      ship(ctx, far, 190 - far.width - 18, HORIZON + 22, { flip: true, bob: bob(t, 2) });
    },
  };
}

const ENDINGS = {
  // Banner up the mast, a three-gun salute, and Doria's galleon goes down behind.
  blueWins(sfx) {
    const hero = sprite('blue', 'flagship');
    const wreck = sprite('red', 'flagship');
    const shots = [2.2, 2.7, 3.2];
    return {
      length: 3.6,
      cues: [{ at: 0.3, run: () => sfx.play('flag') }, ...shots.map((at) => ({ at, run: () => sfx.play('cannon') }))],
      draw(ctx, t) {
        backdrop(ctx, t);
        ship(ctx, wreck, 128, HORIZON + 8, { flip: true, sink: ease(t / 3) * 0.9 });
        if (t < 3.5) bubbles(ctx, 150, HORIZON + 8, t);
        const sway = bob(t);
        ship(ctx, hero, 34, HORIZON + 28, { bob: sway });
        // banner pole on the stern canopy
        pole(ctx, 40, 24 + sway, HORIZON + 20 + sway);
        const rise = ease((t - 0.3) / 1.6);
        flag(ctx, 'blue', 41, Math.round(HORIZON + 8 - rise * 46) + sway, 18, 11, t);
        salute(t, shots, 80, HORIZON + 22, ctx);
      },
    };
  },

  // The bastarda tips over and sinks; Barbaros rows away to fight another day.
  blueLoses(sfx) {
    const hero = sprite('blue', 'flagship');
    const enemy = sprite('red', 'flagship');
    return {
      length: 4,
      cues: [
        { at: 0.2, run: () => sfx.play('cannon') },
        { at: 0.6, run: () => sfx.play('sink') },
      ],
      draw(ctx, t) {
        backdrop(ctx, t, { dusk: true });
        ship(ctx, enemy, 128, HORIZON + 12, { flip: true, bob: bob(t, 1) });
        smoke(ctx, 132, HORIZON + 4, t - 0.2);
        const sinking = ease((t - 0.5) / 3);
        ship(ctx, hero, 40, HORIZON + 28, { sink: sinking * 0.95, bob: bob(t) });
        if (t > 0.5) bubbles(ctx, 64, HORIZON + 28, t);
        if (t > 2.4) rowboat(ctx, Math.round(60 - (t - 2.4) * 14), HORIZON + 36, t, C.blue);
      },
    };
  },

  // The cross of Burgundy goes up, the crew throws their hats in the air.
  redWins(sfx) {
    const hero = sprite('red', 'flagship');
    const wreck = sprite('blue', 'galley');
    const shots = [2.2, 2.7, 3.2];
    return {
      length: 3.6,
      cues: [{ at: 0.3, run: () => sfx.play('flag') }, ...shots.map((at) => ({ at, run: () => sfx.play('cannon') }))],
      draw(ctx, t) {
        backdrop(ctx, t);
        ship(ctx, wreck, 14, HORIZON + 8, { sink: ease(t / 3) * 0.9 });
        if (t < 3.5) bubbles(ctx, 30, HORIZON + 8, t);
        const sway = bob(t);
        ship(ctx, hero, 96, HORIZON + 28, { flip: true, bob: sway });
        // banner pole on the stern castle (the galleon faces left)
        pole(ctx, 141, 22 + sway, HORIZON + 14 + sway);
        const rise = ease((t - 0.3) / 1.6);
        flag(ctx, 'red', 142, Math.round(HORIZON + 2 - rise * 42) + sway, 18, 12, t);
        salute(t, shots, 104, HORIZON + 20, ctx);
        if (t > 2.4) {
          for (let i = 0; i < 5; i++) {
            const k = (t - 2.4 + i * 0.13) % 1.2;
            rect(ctx, 112 + i * 7, Math.round(HORIZON + 8 - Math.sin(k * Math.PI) * 18), 2, 1, C.ink);
          }
        }
      },
    };
  },

  // Preveza all over again: Doria's galley rows for its life, Ottoman galleys in pursuit.
  redLoses(sfx) {
    const doria = sprite('red', 'heavy');
    const chaser = sprite('blue', 'galley');
    return {
      length: 3.8,
      cues: [
        { at: 0.4, run: () => sfx.play('splash') },
        { at: 1.8, run: () => sfx.play('cannon') },
      ],
      draw(ctx, t) {
        backdrop(ctx, t);
        const run = t < 0.6 ? 0 : (t - 0.6) ** 2 * 14;
        const x = 70 - run;
        ship(ctx, doria, x, HORIZON + 24, { flip: true, bob: bob(t * 3) });
        if (t > 0.6) {
          for (let i = 0; i < 10; i++) {
            const wx = x + doria.width + i * 4 + ((t * 30) % 4);
            rect(ctx, wx, HORIZON + 24 + (i % 3) - 1, 2, 1, C.foam);
          }
        }
        if (t > 1.2) {
          // the pursuer stops mid-scene and holds the field
          const cx = Math.max(96, 200 - (t - 1.2) * 34);
          ship(ctx, chaser, cx, HORIZON + 30, { flip: true, bob: bob(t, 1) });
          smoke(ctx, cx + 2, HORIZON + 22, t - 1.8);
        }
      },
    };
  },
};

/** Each player sees the ending of their own side: its victory or its defeat. */
export function endingScene(winner, viewer, sfx) {
  if (viewer === winner) return winner === 'blue' ? ENDINGS.blueWins(sfx) : ENDINGS.redWins(sfx);
  return viewer === 'blue' ? ENDINGS.blueLoses(sfx) : ENDINGS.redLoses(sfx);
}
