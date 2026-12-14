// End of the battle: each player sees their own side's victory or defeat,
// hears both commanders, and can ask for a rematch.
import { t } from '../../i18n/i18n.js';
import { ending } from '../../story/commentary.js';
import { profileEffects } from '../../story/profiles.js';
import { h, wait } from '../dom.js';
import { createRivals } from '../components/rivals.js';
import { createStage } from '../scenes/stage.js';
import { endingScene } from '../scenes/scenes.js';
import { leaveMatch, rematch } from '../flow.js';

export default function outroScreen(root, app) {
  const match = app.match;
  const winner = match.game.winner;
  const me = match.mySide;
  const won = winner === me;
  const stage = createStage({ label: t(won ? 'outro.victory' : 'outro.defeat') });
  const rivals = createRivals({ left: me, size: 'small', sfx: app.sfx });
  const lines = [...ending(match.game), ...profileEffects(match).ending(winner)];
  let alive = true;

  const rematchBtn = h(
    'button',
    {
      class: 'btn btn-primary btn-big',
      type: 'button',
      onClick: () => {
        app.sfx.play('select');
        rematch(app);
      },
    },
    t('outro.rematch'),
  );

  root.append(
    h(
      'section',
      { class: 'screen outro-screen', dataset: { result: won ? 'won' : 'lost' } },
      h('h1', { class: 'outro-title' }, t(won ? 'outro.victory' : 'outro.defeat')),
      h('div', { class: 'stage-frame' }, stage.el),
      rivals.el,
      h('p', { class: 'outro-stats pixel' }, t('outro.stats', match.stats(me))),
      h(
        'div',
        { class: 'row-actions' },
        rematchBtn,
        h('button', { class: 'btn', type: 'button', onClick: () => leaveMatch(app) }, t('common.menu')),
      ),
    ),
  );
  app.setSide(me);
  app.sfx.play(winner === 'blue' ? 'ottomanWin' : 'habsburgWin');
  stage.play(endingScene(winner, me, app.sfx));

  (async () => {
    for (const line of lines) {
      if (!alive) return;
      await rivals.say(line);
      await wait(2400);
    }
  })();

  return () => {
    alive = false;
    stage.stop();
    rivals.dispose();
  };
}
