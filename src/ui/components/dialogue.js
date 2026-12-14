// Speech box with a talking portrait and typewriter text.
import { t } from '../../i18n/i18n.js';
import { h, reducedMotion } from '../dom.js';
import { createPortrait } from './portrait.js';

const CHAR_MS = 24;

export function createDialogue({ sfx, className = '' } = {}) {
  const portrait = createPortrait('blue');
  const speaker = h('span', { class: 'speaker pixel' });
  const speech = h('p', { class: 'speech', 'aria-hidden': 'true' });
  // Screen readers get the whole line at once instead of letter by letter.
  const live = h('p', { class: 'visually-hidden', 'aria-live': 'polite' });
  const el = h(
    'div',
    { class: `dialogue ${className}`, dataset: { side: 'blue' } },
    h('div', { class: 'dialogue-portrait' }, portrait.el),
    h('div', { class: 'dialogue-body' }, speaker, speech, live),
  );

  let typing = null;

  function finish() {
    if (!typing) return false;
    clearInterval(typing.timer);
    speech.textContent = typing.text;
    portrait.talk(false);
    const done = typing.resolve;
    typing = null;
    done();
    return true;
  }

  return {
    el,

    /** Shows a line ({ side, crew, text }); resolves once it is fully typed. */
    say(line) {
      finish();
      const who = line.crew ? `${line.side}Crew` : line.side;
      portrait.setWho(who);
      el.dataset.side = line.side;
      el.hidden = false;
      speaker.textContent = t(`sides.${line.side}.${line.crew ? 'crew' : 'commander'}`);
      live.textContent = `${speaker.textContent}: ${line.text}`;

      return new Promise((resolve) => {
        if (reducedMotion()) {
          speech.textContent = line.text;
          resolve();
          return;
        }
        let shown = 0;
        speech.textContent = '';
        portrait.talk(true);
        typing = {
          text: line.text,
          resolve,
          timer: setInterval(() => {
            shown += 1;
            speech.textContent = line.text.slice(0, shown);
            if (shown % 3 === 0) sfx?.play('blip');
            if (shown >= line.text.length) finish();
          }, CHAR_MS),
        };
      });
    },

    /** Completes the current line instantly. Returns false if nothing was typing. */
    skip: finish,

    get typing() {
      return Boolean(typing);
    },

    dispose() {
      finish();
      portrait.dispose();
    },
  };
}
