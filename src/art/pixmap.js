// A tiny pixel canvas made of colour strings. Sprites are drawn with simple
// shapes and then outlined, which keeps the art editable as code instead of
// long hand-typed pixel grids.

export function createPixmap(w, h) {
  const px = new Array(w * h).fill(null);
  const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h;

  const pm = {
    w,
    h,
    px,
    get: (x, y) => (inside(x, y) ? px[y * w + x] : null),
    set(x, y, c) {
      x = Math.round(x);
      y = Math.round(y);
      if (inside(x, y)) px[y * w + x] = c;
      return pm;
    },
    rect(x, y, rw, rh, c) {
      for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) pm.set(x + i, y + j, c);
      return pm;
    },
    /** Filled ellipse, tested at pixel centres so odd and even sizes both look right. */
    ellipse(cx, cy, rx, ry, c) {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
        for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
          const dx = (x + 0.5 - cx) / rx;
          const dy = (y + 0.5 - cy) / ry;
          if (dx * dx + dy * dy <= 1) pm.set(x, y, c);
        }
      }
      return pm;
    },
    line(x0, y0, x1, y1, c) {
      x0 = Math.round(x0);
      y0 = Math.round(y0);
      x1 = Math.round(x1);
      y1 = Math.round(y1);
      const dx = Math.abs(x1 - x0);
      const dy = -Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1;
      const sy = y0 < y1 ? 1 : -1;
      let err = dx + dy;
      for (;;) {
        pm.set(x0, y0, c);
        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err;
        if (e2 >= dy) {
          err += dy;
          x0 += sx;
        }
        if (e2 <= dx) {
          err += dx;
          y0 += sy;
        }
      }
      return pm;
    },
    /** Filled polygon from [x, y] points (even-odd rule at pixel centres). */
    poly(points, c) {
      const ys = points.map((p) => p[1]);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
        for (let x = 0; x < w; x++) {
          if (pointInPolygon(x + 0.5, y + 0.5, points)) pm.set(x, y, c);
        }
      }
      return pm;
    },
    /** Draws an outline around everything that is already painted. */
    outline(c) {
      const copy = px.slice();
      const filled = (x, y) => inside(x, y) && copy[y * w + x] !== null;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (copy[y * w + x] !== null) continue;
          if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) px[y * w + x] = c;
        }
      }
      return pm;
    },
    blit(src, ox, oy, { flipX = false } = {}) {
      for (let y = 0; y < src.h; y++) {
        for (let x = 0; x < src.w; x++) {
          const c = src.px[y * src.w + (flipX ? src.w - 1 - x : x)];
          if (c !== null) pm.set(ox + x, oy + y, c);
        }
      }
      return pm;
    },
  };
  return pm;
}

function pointInPolygon(x, y, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Quarter turn clockwise, used for vertical ships on the grid. */
export function rotate(pm) {
  const out = createPixmap(pm.h, pm.w);
  for (let y = 0; y < pm.h; y++) {
    for (let x = 0; x < pm.w; x++) out.set(pm.h - 1 - y, x, pm.get(x, y));
  }
  return out;
}

const rgbCache = new Map();
function rgba(hex) {
  if (!rgbCache.has(hex)) {
    const n = parseInt(hex.slice(1), 16);
    rgbCache.set(hex, [(n >> 16) & 255, (n >> 8) & 255, n & 255]);
  }
  return rgbCache.get(hex);
}

/** Renders to a canvas at 1:1; CSS scales it up with image-rendering: pixelated. */
export function toCanvas(pm, canvas = document.createElement('canvas')) {
  canvas.width = pm.w;
  canvas.height = pm.h;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(pm.w, pm.h);
  pm.px.forEach((c, i) => {
    if (c === null) return;
    const [r, g, b] = rgba(c);
    image.data.set([r, g, b, 255], i * 4);
  });
  ctx.putImageData(image, 0, 0);
  return canvas;
}
