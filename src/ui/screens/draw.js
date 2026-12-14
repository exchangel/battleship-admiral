// Drawing lots: which side the player sails for, and who fires first.
import { t } from '../../i18n/i18n.js';
import { h, wait } from '../dom.js';
import { createStage } from '../scenes/stage.js';
import { drawLotsScene } from '../scenes/scenes.js';

export default function drawScreen(root, app) {
  const match = app.match;
  const stage = createStage({ label: t('draw.heading') });
  const result = h('p', { class: 'draw-result pixel', 'aria-live': 'polite' });
  const first = h('p', { class: 'draw-first' });
  const next = h('button', { class: 'btn btn-primary btn-big', type: 'button', hidden: true }, t('common.continue'));
  let left = false;

  const proceed = () => {
    if (left) return;
    left = true;
    app.sfx.play('select');
    app.go('intro');
  };
  next.addEventListener('click', proceed);

  // The interface stays neutral until the flag has landed.
  app.setSide('blue');
  root.append(
    h(
      'section',
      { class: 'screen draw-screen' },
      h('h1', { class: 'screen-title' }, t('draw.heading')),
      h('div', { class: 'stage-frame' }, stage.el),
      result,
      first,
      next,
    ),
  );

  stage.play(drawLotsScene(match.mySide, app.sfx)).then(async () => {
    if (left) return;
    app.setSide(match.mySide);
    result.textContent = t(`draw.${match.mySide}`);
    first.textContent = t('draw.first', { name: match.nameOf(match.game.turn) });
    next.hidden = false;
    next.focus();
    await wait(4500);
    proceed();
  });

  return () => {
    left = true;
    stage.stop();
  };
}
