// Runs a cut scene on a low-res canvas. A scene is
//   { draw(ctx, t), cues?: [{ at: seconds, run() }], length?: seconds }
// and keeps animating (waves, flags) after `length`, which only marks when
// the interesting part is over.
import { STAGE_H, STAGE_W } from '../../art/scenery.js';
import { h, reducedMotion } from '../dom.js';

export function createStage({ label = '' } = {}) {
  const canvas = h('canvas', {
    class: 'sprite stage',
    width: STAGE_W,
    height: STAGE_H,
    role: 'img',
    'aria-label': label,
  });
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  let frame = null;

  return {
    el: canvas,

    /** Plays a scene; resolves when its `length` has passed. */
    play(scene) {
      cancelAnimationFrame(frame);
      const cues = [...(scene.cues || [])].sort((a, b) => a.at - b.at);
      const still = reducedMotion();
      const start = performance.now();

      return new Promise((resolve) => {
        let done = false;
        const tick = (now) => {
          // With reduced motion the scene jumps straight to its final frame.
          const t = still ? (scene.length ?? 0) + 0.01 : (now - start) / 1000;
          while (cues.length && cues[0].at <= t) cues.shift().run();
          scene.draw(ctx, t);
          if (!done && t >= (scene.length ?? 0)) {
            done = true;
            resolve();
          }
          if (!still) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      });
    },

    stop() {
      cancelAnimationFrame(frame);
    },
  };
}
