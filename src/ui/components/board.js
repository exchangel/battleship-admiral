// a 10x10 sea chart with coordinates, ship sprites, shot marks and effects.
// used for both our own waters and the enemy's.
import { SIZE } from '../../core/rules.js';
import { drawShipTop } from '../../art/ships.js';
import { toCanvas } from '../../art/pixmap.js';
import { t } from '../../i18n/i18n.js';
import { h } from '../dom.js';
import { burst, shake } from '../effects.js';

const COLS = 'ABCDEFGHIJ';
export const coordName = (x, y) => `${COLS[x]}${y + 1}`;

const spriteCache = new Map();
function shipCanvas(side, ship) {
  const key = `${side}:${ship.id}:${ship.dir}`;
  if (!spriteCache.has(key)) spriteCache.set(key, drawShipTop(side, ship.id, ship.size, ship.dir));
  return toCanvas(spriteCache.get(key));
}

/**
 * @param {object} opts
 * @param {'blue'|'red'} opts.side       whose ships sail in these waters
 * @param {boolean} opts.interactive     cells are buttons (enemy waters, placement)
 * @param {string} opts.label            accessible name of the grid
 * @param {(x:number, y:number, e:Event) => void} [opts.onCell]
 * @param {(x:number, y:number) => void} [opts.onHover]
 * @param {() => void} [opts.onLeave]
 */
export function createBoard({ side, interactive = false, label, onCell, onHover, onLeave }) {
  const shipsLayer = h('div', { class: 'ships-layer', 'aria-hidden': 'true' });
  const fxLayer = h('div', { class: 'fx-layer', 'aria-hidden': 'true' });
  const cells = [];
  const rows = [];
  let focusIndex = 0;

  for (let y = 0; y < SIZE; y++) {
    const row = h('div', { class: 'row', role: 'row' });
    for (let x = 0; x < SIZE; x++) {
      const cell = h(interactive ? 'button' : 'div', {
        class: 'cell',
        role: 'gridcell',
        type: interactive ? 'button' : null,
        tabindex: interactive ? (x === 0 && y === 0 ? '0' : '-1') : null,
        dataset: { x, y },
        'aria-label': coordName(x, y),
      });
      cells.push(cell);
      row.append(cell);
    }
    rows.push(row);
  }

  const water = h('div', { class: 'water', role: 'grid', 'aria-label': label }, shipsLayer, rows, fxLayer);
  const el = h(
    'div',
    { class: 'board', dataset: { side } },
    h(
      'div',
      { class: 'board-cols', 'aria-hidden': 'true' },
      [...COLS].map((c) => h('span', null, c)),
    ),
    h(
      'div',
      { class: 'board-rows', 'aria-hidden': 'true' },
      Array.from({ length: SIZE }, (_, i) => h('span', null, i + 1)),
    ),
    water,
  );

  const cellAt = (target) => {
    const cell = target.closest?.('.cell');
    return cell ? { x: Number(cell.dataset.x), y: Number(cell.dataset.y) } : null;
  };

  water.addEventListener('click', (e) => {
    const pos = cellAt(e.target);
    if (pos && onCell) onCell(pos.x, pos.y, e);
  });
  water.addEventListener('pointerover', (e) => {
    const pos = cellAt(e.target);
    if (pos && onHover) onHover(pos.x, pos.y);
  });
  water.addEventListener('pointerleave', () => onLeave?.());
  water.addEventListener('focusin', (e) => {
    const pos = cellAt(e.target);
    if (!pos) return;
    focusIndex = pos.y * SIZE + pos.x;
    cells.forEach((c, i) => interactive && c.setAttribute('tabindex', i === focusIndex ? '0' : '-1'));
    onHover?.(pos.x, pos.y);
  });

  if (interactive) {
    // arrow keys move around the chart, enter/space act on the cell (native button).
    water.addEventListener('keydown', (e) => {
      const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (!moves[e.key]) return;
      e.preventDefault();
      const x = Math.min(SIZE - 1, Math.max(0, (focusIndex % SIZE) + moves[e.key][0]));
      const y = Math.min(SIZE - 1, Math.max(0, Math.floor(focusIndex / SIZE) + moves[e.key][1]));
      cells[y * SIZE + x].focus();
    });
  }

  const shipEls = new Map();

  return {
    el,
    water,

    /**
     * marks: per cell null | 'miss' | 'hit' | 'sunk'
     * ships: [{ id, size, x, y, dir, sunk }] to draw
     * spy:   set of cell indexes to hint at (the spyglass)
     */
    render({ marks = [], ships = [], spy = null, own = false, disabled = false } = {}) {
      const keep = new Set();
      for (const ship of ships) {
        const key = `${ship.id}:${ship.x}:${ship.y}:${ship.dir}`;
        keep.add(key);
        let sprite = shipEls.get(key);
        if (!sprite) {
          sprite = shipCanvas(side, ship);
          sprite.classList.add('sprite', 'ship');
          Object.assign(sprite.style, {
            left: `${ship.x * 10}%`,
            top: `${ship.y * 10}%`,
            width: `${(ship.dir === 'h' ? ship.size : 1) * 10}%`,
            height: `${(ship.dir === 'v' ? ship.size : 1) * 10}%`,
          });
          shipsLayer.append(sprite);
          shipEls.set(key, sprite);
        }
        sprite.classList.toggle('sunk', Boolean(ship.sunk));
        sprite.classList.toggle('lifted', Boolean(ship.lifted));
      }
      for (const [key, sprite] of shipEls) {
        if (!keep.has(key)) {
          sprite.remove();
          shipEls.delete(key);
        }
      }

      const occupied = new Set();
      for (const ship of ships) {
        for (let i = 0; i < ship.size; i++) {
          occupied.add(ship.dir === 'h' ? ship.y * SIZE + ship.x + i : (ship.y + i) * SIZE + ship.x);
        }
      }

      cells.forEach((cell, i) => {
        const mark = marks[i] || null;
        cell.classList.toggle('miss', mark === 'miss');
        cell.classList.toggle('hit', mark === 'hit');
        cell.classList.toggle('sunk', mark === 'sunk');
        cell.classList.toggle('spy', Boolean(spy && spy.has(i) && !mark));
        const coord = coordName(i % SIZE, Math.floor(i / SIZE));
        const state = mark
          ? { miss: 'cellMiss', hit: 'cellHit', sunk: 'cellSunk' }[mark]
          : own && occupied.has(i)
            ? 'cellShip'
            : 'cellUnknown';
        cell.setAttribute('aria-label', t(`battle.${state}`, { coord }));
        if (interactive) cell.disabled = disabled || Boolean(mark);
      });
      el.classList.toggle('is-disabled', disabled);
    },

    preview(list, ok = true) {
      cells.forEach((c) => c.classList.remove('preview', 'preview-bad'));
      for (const { x, y } of list) {
        if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) cells[y * SIZE + x].classList.add(ok ? 'preview' : 'preview-bad');
      }
    },

    clearPreview() {
      cells.forEach((c) => c.classList.remove('preview', 'preview-bad'));
    },

    effect(x, y, kind) {
      burst(fxLayer, x, y, kind);
      if (kind !== 'splash') shake(el);
    },

    /** small coloured tag on a row or column header, used for scouting reports. */
    tagLine(dir, index, text) {
      const headers = el.querySelector(dir === 'h' ? '.board-rows' : '.board-cols').children;
      headers[index].dataset.tag = text;
    },

    focus() {
      cells[focusIndex].focus();
    },

    /** cell under a screen point; used for dragging ships during placement. */
    cellAtPoint(clientX, clientY) {
      const target = document.elementFromPoint(clientX, clientY);
      return target && water.contains(target) ? cellAt(target) : null;
    },
  };
}
