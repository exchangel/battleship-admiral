// the big moment: a side loses its flagship or is down to its last ship. the
// commander who took the loss fills the middle of the screen and shouts it in
// capitals, so nobody can miss that the battle has turned.
import { t, upper } from '../../i18n/i18n.js';
import { h, reducedMotion, wait } from '../dom.js';
import { createPortrait } from './portrait.js';

const SHOW_MS = 3200;

export function createAlarm({ sfx = null } = {}) {
  const portrait = createPortrait('blue', { className: 'alarm-portrait' });
  const who = h('span', { class: 'alarm-who pixel' });
  const text = h('p', { class: 'alarm-text pixel' });
  const card = h(
    'div',
    { class: 'alarm-card' },
    h('div', { class: 'alarm-frame' }, portrait.el),
    h('div', { class: 'alarm-words' }, who, text),
  );
  const el = h('div', { class: 'alarm', hidden: true, role: 'alert' }, card);

  let close = null;
  el.addEventListener('click', () => close?.());

  return {
    el,

    /** shows a line ({ side, crew, text }); resolves when it is gone again. */
    show(line) {
      close?.();
      portrait.setWho(line.crew ? `${line.side}Crew` : line.side);
      who.textContent = t(`sides.${line.side}.${line.crew ? 'crew' : 'commander'}`);
      text.textContent = upper(line.text);
      el.dataset.side = line.side;
      el.hidden = false;
      sfx?.play('alarm');
      portrait.talk(true);
      document.body.classList.remove('quake');
      void document.body.offsetWidth;
      if (!reducedMotion()) document.body.classList.add('quake');

      return new Promise((resolve) => {
        let timer = null;
        close = () => {
          clearTimeout(timer);
          close = null;
          portrait.talk(false);
          el.hidden = true;
          document.body.classList.remove('quake');
          resolve();
        };
        timer = setTimeout(close, SHOW_MS);
        wait(900).then(() => portrait.talk(false));
      });
    },

    dispose() {
      close?.();
      portrait.dispose();
    },
  };
}
