// short particle bursts drawn on a small low-res canvas over the grid:
// a splash for misses, fire and smoke for hits, a bigger blast for sinkings.
import { C } from '../art/palette.js';
import { h, reducedMotion } from './dom.js';

const RES = 36; // 3x3 cells at 12px per cell, like the ship sprites

const KINDS = {
  splash: { count: 14, colors: [C.foam, C.white, C.seaLight], speed: 0.9, lift: 1.6, life: 650, ring: C.foam },
  hit: { count: 20, colors: [C.fire, C.fireLight, C.smoke, C.red], speed: 1.3, lift: 1, life: 750, flash: C.fireLight },
  sunk: {
    count: 34,
    colors: [C.fire, C.fireLight, C.smokeDark, C.smoke, C.woodDark],
    speed: 1.6,
    lift: 1.2,
    life: 1100,
    flash: C.white,
  },
};

export function burst(layer, x, y, kind = 'hit') {
  if (reducedMotion()) return;
  const cfg = KINDS[kind];
  const canvas = h('canvas', {
    class: 'sprite fx',
    width: RES,
    height: RES,
    style: { left: `${(x - 1) * 10}%`, top: `${(y - 1) * 10}%` },
  });
  layer.append(canvas);
  const ctx = canvas.getContext('2d');

  const parts = Array.from({ length: cfg.count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const v = cfg.speed * (0.4 + Math.random());
    return {
      x: RES / 2,
      y: RES / 2,
      vx: Math.cos(angle) * v,
      vy: Math.sin(angle) * v - cfg.lift,
      size: Math.random() < 0.3 ? 2 : 1,
      color: cfg.colors[Math.floor(Math.random() * cfg.colors.length)],
    };
  });

  const start = performance.now();
  const step = (now) => {
    const age = now - start;
    const k = age / cfg.life;
    ctx.clearRect(0, 0, RES, RES);
    if (cfg.flash && k < 0.15) {
      ctx.fillStyle = cfg.flash;
      ctx.fillRect(RES / 2 - 3, RES / 2 - 3, 6, 6);
    }
    if (cfg.ring && k < 0.7) {
      const r = 3 + k * 14;
      ctx.fillStyle = cfg.ring;
      for (let a = 0; a < Math.PI * 2; a += 0.35) {
        ctx.fillRect(Math.round(RES / 2 + Math.cos(a) * r), Math.round(RES / 2 + Math.sin(a) * r * 0.6), 1, 1);
      }
    }
    for (const p of parts) {
      p.vy += 0.09;
      p.x += p.vx;
      p.y += p.vy;
      if (Math.random() > k) {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
    }
    if (age < cfg.life) requestAnimationFrame(step);
    else canvas.remove();
  };
  requestAnimationFrame(step);
}

export function shake(el) {
  if (reducedMotion()) return;
  el.classList.remove('shake');
  void el.offsetWidth; // restart the animation
  el.classList.add('shake');
}
