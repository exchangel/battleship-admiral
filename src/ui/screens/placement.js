// deploying the fleet: pick a ship, tap where it goes; tap a placed ship to
// turn it, drag it to move it. R or the rotate button turns the selection.
import { FLEET, SIZE } from '../../core/rules.js';
import { canPlace, randomFleet, shipAt, shipCells, turnShip } from '../../core/board.js';
import { t } from '../../i18n/i18n.js';
import { h } from '../dom.js';
import { createBoard } from '../components/board.js';
import { createFleetList } from '../components/fleet-list.js';

const DRAG_THRESHOLD = 8;

export default function placementScreen(root, app) {
  const match = app.match;
  const side = match.mySide;
  const ships = new Map();
  let selected = FLEET[0].id;
  let dir = 'h';
  let hover = null;
  let drag = null;
  let suppressClick = false;
  let deploying = false;

  const sizeOf = (id) => FLEET.find((s) => s.id === id).size;
  const placedList = () => [...ships.values()];
  const fitted = (id, x, y, d) => {
    const size = sizeOf(id);
    return {
      id,
      size,
      dir: d,
      x: d === 'h' ? Math.min(x, SIZE - size) : x,
      y: d === 'v' ? Math.min(y, SIZE - size) : y,
    };
  };

  const board = createBoard({
    side,
    interactive: true,
    label: t('placement.heading'),
    onCell: (x, y) => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      tapCell(x, y);
    },
    onHover: (x, y) => {
      hover = { x, y };
      render();
    },
    onLeave: () => {
      hover = null;
      render();
    },
  });

  const dock = createFleetList({
    side,
    selectable: true,
    onSelect: (id) => {
      selected = id;
      if (ships.has(id)) dir = ships.get(id).dir;
      app.sfx.play('click');
      render();
    },
  });

  const readyBtn = h(
    'button',
    { class: 'btn btn-primary btn-big', type: 'button', onClick: ready },
    t('placement.ready'),
  );
  const rotateBtn = h('button', { class: 'btn', type: 'button', onClick: rotate });
  const status = h('p', { class: 'muted', 'aria-live': 'polite' });

  function tapCell(x, y) {
    const existing = shipAt({ ships: placedList() }, x, y);
    if (existing && existing.id !== selected) {
      selected = existing.id;
      dir = existing.dir;
      turnPlaced(existing.id);
      return;
    }
    if (existing && existing.id === selected) {
      turnPlaced(existing.id);
      return;
    }
    if (selected) place(fitted(selected, x, y, dir));
  }

  function place(ship) {
    if (!canPlace(placedList(), ship)) {
      app.sfx.play('error');
      app.toast(t('placement.cantPlace'), { tone: 'warn', duration: 1400 });
      return false;
    }
    ships.set(ship.id, ship);
    app.sfx.play('place');
    const next = FLEET.find((s) => !ships.has(s.id));
    selected = next ? next.id : null;
    hover = null; // don't preview the next ship on top of the one just placed
    render();
    return true;
  }

  function turnPlaced(id) {
    const ship = ships.get(id);
    const turned = turnShip(ship);
    if (canPlace(placedList(), turned)) {
      ships.set(id, turned);
      dir = turned.dir;
      app.sfx.play('place');
    } else {
      app.sfx.play('error');
      app.toast(t('placement.cantPlace'), { tone: 'warn', duration: 1400 });
    }
    render();
  }

  function rotate() {
    if (selected && ships.has(selected)) {
      turnPlaced(selected);
      return;
    }
    dir = dir === 'h' ? 'v' : 'h';
    app.sfx.play('click');
    render();
  }

  function randomize() {
    ships.clear();
    for (const ship of randomFleet()) ships.set(ship.id, ship);
    selected = null;
    app.sfx.play('place');
    render();
  }

  function clear() {
    ships.clear();
    selected = FLEET[0].id;
    app.sfx.play('click');
    render();
  }

  async function ready() {
    if (ships.size !== FLEET.length || deploying) return;
    deploying = true;
    app.sfx.play('select');
    render();
    await match.deploy(placedList());
    if (match.game.phase === 'battle') app.go('battle');
  }

  // dragging works with mouse, pen and touch alike.
  function onPointerDown(e) {
    const pos = board.cellAtPoint(e.clientX, e.clientY);
    const ship = pos && shipAt({ ships: placedList() }, pos.x, pos.y);
    if (!ship || deploying) return;
    drag = {
      id: ship.id,
      grab: ship.dir === 'h' ? pos.x - ship.x : pos.y - ship.y,
      startX: e.clientX,
      startY: e.clientY,
      moving: false,
      target: null,
    };
  }

  function onPointerMove(e) {
    if (!drag) return;
    if (!drag.moving && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < DRAG_THRESHOLD) return;
    drag.moving = true;
    const pos = board.cellAtPoint(e.clientX, e.clientY);
    if (!pos) return;
    const ship = ships.get(drag.id);
    drag.target = fitted(
      drag.id,
      Math.max(0, ship.dir === 'h' ? pos.x - drag.grab : pos.x),
      Math.max(0, ship.dir === 'v' ? pos.y - drag.grab : pos.y),
      ship.dir,
    );
    render();
  }

  function onPointerUp() {
    if (!drag) return;
    if (drag.moving) {
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 50);
      if (drag.target && canPlace(placedList(), drag.target)) {
        ships.set(drag.id, drag.target);
        app.sfx.play('place');
      } else {
        app.sfx.play('error');
      }
    }
    drag = null;
    render();
  }

  // the browser took the finger over, for a system gesture for example
  function onPointerCancel() {
    drag = null;
    render();
  }

  function onKey(e) {
    if ((e.key === 'r' || e.key === 'R') && !e.target.closest?.('input')) {
      e.preventDefault();
      rotate();
    }
  }

  function render() {
    const preview = drag?.moving
      ? drag.target
      : hover && selected && !(ships.has(selected) && shipAt({ ships: placedList() }, hover.x, hover.y))
        ? fitted(selected, hover.x, hover.y, dir)
        : null;
    const shown = placedList().map((s) => ({ ...s, lifted: drag?.moving && s.id === drag.id }));
    board.render({ ships: shown, own: true, disabled: deploying });
    if (preview) board.preview(shipCells(preview), canPlace(placedList(), preview));
    else board.clearPreview();

    dock.update({ selected, placed: new Set(ships.keys()) });
    rotateBtn.textContent = `${t('placement.rotate')} (${t(`placement.${dir === 'h' ? 'horizontal' : 'vertical'}`)})`;
    readyBtn.disabled = ships.size !== FLEET.length || deploying;
    status.textContent =
      deploying && !match.game.ready[match.enemySide]
        ? t('placement.waiting', { name: match.nameOf(match.enemySide) })
        : '';
  }

  board.water.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerCancel);
  document.addEventListener('keydown', onKey);

  root.append(
    h(
      'section',
      { class: 'screen placement-screen' },
      h(
        'header',
        { class: 'screen-head' },
        h('h1', { class: 'screen-title' }, t('placement.heading')),
        h('p', { class: 'muted' }, t('placement.hint')),
      ),
      h(
        'div',
        { class: 'placement-layout' },
        h('div', { class: 'placement-board' }, board.el),
        h(
          'div',
          { class: 'placement-side' },
          dock.el,
          h(
            'div',
            { class: 'placement-actions' },
            rotateBtn,
            h('button', { class: 'btn', type: 'button', onClick: randomize }, t('placement.random')),
            h('button', { class: 'btn btn-ghost', type: 'button', onClick: clear }, t('placement.clear')),
          ),
          readyBtn,
          status,
        ),
      ),
    ),
  );
  app.setSide(side);
  render();

  return () => {
    board.water.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerCancel);
    document.removeEventListener('keydown', onKey);
  };
}
