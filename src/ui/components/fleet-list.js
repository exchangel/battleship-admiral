// the list of ships with their side-view sprites: a dock to pick from during
// placement and a damage report during battle.
import { FLEET } from '../../core/rules.js';
import { drawShipSide } from '../../art/ships.js';
import { toCanvas } from '../../art/pixmap.js';
import { shipName } from '../../data/factions.js';
import { t } from '../../i18n/i18n.js';
import { h } from '../dom.js';

export function createFleetList({ side, selectable = false, compact = false, onSelect }) {
  const items = new Map();

  const list = h(
    'ul',
    { class: `fleet-list${compact ? ' compact' : ''}`, dataset: { side } },
    FLEET.map((slot) => {
      const sprite = toCanvas(drawShipSide(side, slot.id, slot.size));
      sprite.classList.add('sprite', 'ship-side');
      sprite.setAttribute('aria-hidden', 'true');
      const body = [
        sprite,
        h(
          'span',
          { class: 'ship-text' },
          h('span', { class: 'ship-name' }, shipName(side, slot.id)),
          !compact && h('span', { class: 'ship-type' }, t(`ships.${side}.${slot.id}.type`)),
          !compact && h('span', { class: 'ship-gloss' }, `“${t(`ships.${side}.${slot.id}.gloss`)}”`),
        ),
        h(
          'span',
          { class: 'ship-size', 'aria-hidden': 'true' },
          Array.from({ length: slot.size }, () => h('i')),
        ),
      ];
      const item = selectable
        ? h(
            'button',
            { type: 'button', class: 'ship-item', 'aria-pressed': 'false', onClick: () => onSelect?.(slot.id) },
            body,
          )
        : h('div', { class: 'ship-item', title: compact ? shipName(side, slot.id) : null }, body);
      items.set(slot.id, item);
      return h('li', null, item);
    }),
  );

  return {
    el: list,
    update({ selected = null, placed = new Set(), sunk = new Set() } = {}) {
      for (const [id, item] of items) {
        item.classList.toggle('is-placed', placed.has(id));
        item.classList.toggle('is-sunk', sunk.has(id));
        if (selectable) item.setAttribute('aria-pressed', String(id === selected));
      }
    },
  };
}
