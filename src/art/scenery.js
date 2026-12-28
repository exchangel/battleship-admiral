// drawing helpers for the low-res cut scenes (192x108, scaled up by CSS).
// everything snaps to whole pixels to keep the 8-bit look.
import { C, SIDE_COLORS } from './palette.js';
import { drawShipSide, SIDE_VIEW_WATERLINE as WATERLINE_IN_SPRITE } from './ships.js';
import { toCanvas } from './pixmap.js';

export const STAGE_W = 192;
export const STAGE_H = 108;
export const HORIZON = 62;

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function disc(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.round(Math.sqrt(r * r - dy * dy));
    ctx.fillRect(Math.round(cx - half), Math.round(cy + dy), half * 2 + 1, 1);
  }
}

/** sky in flat bands with a dithered seam between them. */
export function sky(ctx, { top = C.sky, bottom = C.skyLight, horizon = HORIZON } = {}) {
  const half = Math.round(horizon / 2);
  rect(ctx, 0, 0, STAGE_W, half, top);
  rect(ctx, 0, half, STAGE_W, horizon - half, bottom);
  ctx.fillStyle = top;
  for (let x = 0; x < STAGE_W; x += 2) ctx.fillRect(x, half, 1, 1);
}

export function sun(ctx, x, y, color = C.sun) {
  disc(ctx, x, y, 7, color);
}

export function cloud(ctx, x, y, color = C.white) {
  disc(ctx, x, y, 4, color);
  disc(ctx, x + 6, y - 2, 5, color);
  disc(ctx, x + 13, y, 4, color);
  rect(ctx, x - 3, y + 1, 20, 4, color);
}

/** sea with drifting wave crests; t in seconds. */
export function sea(ctx, t, { horizon = HORIZON } = {}) {
  rect(ctx, 0, horizon, STAGE_W, STAGE_H - horizon, C.sea);
  rect(ctx, 0, horizon + 26, STAGE_W, STAGE_H, C.seaDeep);
  ctx.fillStyle = C.seaLight;
  for (let row = 0; row < 8; row++) {
    const y = horizon + 3 + row * 6;
    const speed = 4 + row * 2;
    const len = 3 + row;
    for (let x = -20; x < STAGE_W + 20; x += 22 + row * 3) {
      const ox = (x + t * speed + row * 11) % (STAGE_W + 40);
      ctx.fillRect(Math.round(ox - 20), y, len, 1);
    }
  }
}

const shipCache = new Map();
export function shipSprite(side, slot, size) {
  const key = `${side}:${slot}`;
  if (!shipCache.has(key)) shipCache.set(key, toCanvas(drawShipSide(side, slot, size)));
  return shipCache.get(key);
}

/**
 * draws a ship whose waterline sits at `waterY`. `sink` (0..1) lowers and tilts
 * it below the surface; anything under the water is clipped away.
 */
export function ship(ctx, sprite, x, waterY, { flip = false, sink = 0, bob = 0 } = {}) {
  const w = sprite.width;
  const h = sprite.height;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, STAGE_W, Math.round(waterY + 1));
  ctx.clip();
  // pivot on the middle of the waterline so a sinking ship tips over nicely
  ctx.translate(Math.round(x + w / 2), Math.round(waterY + bob + sink * (h + 4)));
  if (sink) ctx.rotate((flip ? -1 : 1) * sink * 0.5);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(sprite, -Math.round(w / 2), -WATERLINE_IN_SPRITE);
  ctx.restore();
}

export function smoke(ctx, x, y, age) {
  if (age < 0 || age > 1.4) return;
  const r = Math.round(2 + age * 5);
  disc(ctx, x + age * 6, y - age * 8, r, age < 0.15 ? C.fireLight : age < 0.5 ? C.smoke : C.smokeDark);
}

/** a waving flag on a pole. `face` is 'blue' (ottoman) or 'red' (burgundy cross). */
export function flag(ctx, face, x, y, w, h, t) {
  for (let i = 0; i < w; i++) {
    const wave = Math.round(Math.sin(t * 6 + i * 0.5) * 1.2);
    for (let j = 0; j < h; j++) {
      ctx.fillStyle = flagPixel(face, i, j, w, h);
      ctx.fillRect(x + i, y + j + wave, 1, 1);
    }
  }
}

function flagPixel(face, i, j, w, h) {
  if (face === 'blue') {
    // crescent: a white disc with an offset field-coloured disc cut out
    const cx = w * 0.45;
    const cy = h / 2;
    const r = h * 0.32;
    const inOuter = (i - cx) ** 2 + (j - cy) ** 2 <= r * r;
    const inInner = (i - cx - r * 0.45) ** 2 + (j - cy) ** 2 <= (r * 0.8) ** 2;
    return inOuter && !inInner ? C.white : SIDE_COLORS.blue.main;
  }
  // cross of burgundy: two ragged red diagonals on white
  const u = i / (w - 1);
  const v = j / (h - 1);
  const onDiagonal = Math.abs(u - v) < 0.12 || Math.abs(u + v - 1) < 0.12;
  const knot = (i + j) % 5 === 0;
  return onDiagonal || (knot && (Math.abs(u - v) < 0.18 || Math.abs(u + v - 1) < 0.18))
    ? SIDE_COLORS.red.main
    : C.white;
}

export function pole(ctx, x, top, bottom) {
  rect(ctx, x, top, 1, bottom - top, C.woodDark);
  rect(ctx, x - 1, top - 1, 3, 2, C.gold);
}
