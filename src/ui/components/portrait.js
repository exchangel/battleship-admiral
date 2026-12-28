// an animated portrait: blinks now and then, moves its mouth while talking.
import { drawPortrait, PORTRAIT_SIZE as SIZE } from '../../art/characters.js';
import { toCanvas } from '../../art/pixmap.js';
import { h, reducedMotion } from '../dom.js';

const frames = new Map();

function frame(who, mouthOpen, blink) {
  const key = `${who}:${mouthOpen}:${blink}`;
  if (!frames.has(key)) frames.set(key, toCanvas(drawPortrait(who, { mouthOpen, blink })));
  return frames.get(key);
}

/** @param {'blue'|'red'|'blueCrew'|'redCrew'} who */
export function createPortrait(who, { className = '' } = {}) {
  const canvas = h('canvas', {
    class: `sprite portrait ${className}`,
    width: SIZE,
    height: SIZE,
    'aria-hidden': 'true',
  });
  const ctx = canvas.getContext('2d');
  let talking = false;
  let mouthOpen = false;
  let blink = false;
  let mouthTimer = null;
  let blinkTimer = null;

  const paint = () => {
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.drawImage(frame(who, mouthOpen, blink), 0, 0);
  };

  let disposed = false;
  const scheduleBlink = () => {
    if (disposed) return;
    blinkTimer = setTimeout(
      () => {
        blink = true;
        paint();
        setTimeout(() => {
          blink = false;
          paint();
          scheduleBlink();
        }, 140);
      },
      2200 + Math.random() * 2600,
    );
  };

  paint();
  if (!reducedMotion()) scheduleBlink();

  return {
    el: canvas,
    talk(on) {
      if (on === talking) return;
      talking = on;
      clearInterval(mouthTimer);
      if (on && !reducedMotion()) {
        mouthTimer = setInterval(() => {
          mouthOpen = !mouthOpen;
          paint();
        }, 130);
      } else {
        mouthOpen = false;
        paint();
      }
    },
    setWho(next) {
      who = next;
      paint();
    },
    dispose() {
      disposed = true;
      clearInterval(mouthTimer);
      clearTimeout(blinkTimer);
    },
  };
}
