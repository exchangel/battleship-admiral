// the two commanders side by side, the player's own side on the left. lines
// pop out of the speaker's portrait as a speech bubble and go away again
// once the exchange is over. used on the title screen, for the opening duel
// and, smaller, for the commanders' banter during the battle.
import { t } from '../../i18n/i18n.js';
import { otherSide } from '../../core/rules.js';
import { h, reducedMotion, wait } from '../dom.js';
import { createPortrait } from './portrait.js';

const CHAR_MS = 26;
const holdFor = (text) => 1400 + text.length * 32;
const MIN_FONT = 10;

/**
 * @param {object} options
 * @param {'blue'|'red'} options.left  side shown on the left (the player's)
 * @param {'big'|'small'} options.size
 * @param {Node} [options.backdrop]    something to show behind the portraits
 * @param {boolean} [options.fit]      shrink the font of a line that would not
 *                                     fit the bubble (for a strip of fixed height)
 */
export function createRivals({
  left = 'blue',
  size = 'big',
  backdrop = null,
  sfx = null,
  names = true,
  fit = false,
} = {}) {
  const sides = [left, otherSide(left)];
  const portraits = Object.fromEntries(
    sides.map((side) => [side, createPortrait(side, { className: 'rival-portrait' })]),
  );

  const bubbleText = h('span', { class: 'bubble-text', 'aria-hidden': 'true' });
  const bubbleWho = h('span', { class: 'bubble-who' });
  const bubble = h('div', { class: 'bubble pixel', hidden: true }, bubbleWho, bubbleText);
  // screen readers get each line once, whole, instead of letter by letter.
  const live = h('p', { class: 'visually-hidden', 'aria-live': 'polite' });

  const rival = (side, place) =>
    h(
      'div',
      { class: `rival rival-${place}`, dataset: { side } },
      h('div', { class: 'rival-frame' }, portraits[side].el),
      names && h('span', { class: 'rival-name pixel' }, t(`sides.${side}.commander`)),
    );

  const el = h(
    'div',
    { class: `rivals rivals-${size}`, dataset: { left } },
    backdrop && h('div', { class: 'rivals-backdrop' }, backdrop),
    rival(sides[0], 'left'),
    h('div', { class: 'rivals-middle' }, bubble),
    rival(sides[1], 'right'),
    live,
  );

  let typing = null;
  let run = 0;

  /** lays the whole line out first and steps the font down until it fits. */
  function fitLine(text) {
    bubble.style.removeProperty('font-size');
    if (!fit) return;
    bubbleText.textContent = text;
    let size = parseFloat(getComputedStyle(bubble).fontSize);
    while (bubble.scrollHeight > bubble.clientHeight + 1 && size > MIN_FONT) {
      size -= 1;
      bubble.style.fontSize = `${size}px`;
    }
  }

  function finishTyping() {
    if (!typing) return false;
    clearInterval(typing.timer);
    bubbleText.textContent = typing.text;
    portraits[typing.side].talk(false);
    const done = typing.resolve;
    typing = null;
    done();
    return true;
  }

  function hide() {
    finishTyping();
    bubble.hidden = true;
    el.removeAttribute('data-speaking');
    for (const side of sides) portraits[side].setWho(side);
  }

  /** shows one line ({ side, crew, text }); resolves once it is fully typed. */
  function say(line) {
    finishTyping();
    for (const side of sides) portraits[side].setWho(side);
    if (line.crew) portraits[line.side].setWho(`${line.side}Crew`);
    const name = t(`sides.${line.side}.${line.crew ? 'crew' : 'commander'}`);
    el.dataset.speaking = line.side === left ? 'left' : 'right';
    bubble.dataset.side = line.side;
    bubbleWho.textContent = name;
    live.textContent = `${name}: ${line.text}`;
    // restart the pop-in animation
    bubble.hidden = true;
    void bubble.offsetWidth;
    bubble.hidden = false;
    fitLine(line.text);

    return new Promise((resolve) => {
      if (reducedMotion()) {
        bubbleText.textContent = line.text;
        resolve();
        return;
      }
      let shown = 0;
      bubbleText.textContent = '';
      portraits[line.side].talk(true);
      typing = {
        side: line.side,
        text: line.text,
        resolve,
        timer: setInterval(() => {
          shown += 1;
          bubbleText.textContent = line.text.slice(0, shown);
          if (shown % 3 === 0) sfx?.play('blip');
          if (shown >= line.text.length) finishTyping();
        }, CHAR_MS),
      };
    });
  }

  return {
    el,
    say,
    hide,

    /**
     * plays an exchange line by line, then tucks the bubble away. a newer
     * exchange cuts an older one short, so banter never lags behind the game.
     */
    async play(lines) {
      const mine = ++run;
      el.classList.add('is-active');
      for (const line of lines) {
        await say(line);
        await wait(holdFor(line.text));
        if (mine !== run) return;
      }
      hide();
      el.classList.remove('is-active');
    },

    /** completes the line being typed. returns false if nothing was typing. */
    skip: finishTyping,

    dispose() {
      run += 1;
      finishTyping();
      Object.values(portraits).forEach((p) => p.dispose());
    },
  };
}
