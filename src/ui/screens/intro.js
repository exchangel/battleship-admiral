// The two commanders trade insults before the fleets deploy.
import { t } from '../../i18n/i18n.js';
import { h } from '../dom.js';
import { createRivals } from '../components/rivals.js';
import { createStage } from '../scenes/stage.js';
import { standoffScene } from '../scenes/scenes.js';
import { pickDuel } from '../../story/commentary.js';
import { profileEffects } from '../../story/profiles.js';

export default function introScreen(root, app) {
  const match = app.match;
  const stage = createStage({ label: `${t('sides.blue.commander')} – ${t('sides.red.commander')}` });
  const rivals = createRivals({ left: match.mySide, backdrop: stage.el, sfx: app.sfx });
  const lines = [...pickDuel(match.game), ...profileEffects(match).intro()];
  let index = 0;
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    app.go('placement');
  };

  const advance = () => {
    if (rivals.skip()) return; // first tap completes the line
    index += 1;
    if (index >= lines.length) finish();
    else rivals.say(lines[index]);
  };

  const onKey = (e) => {
    if (e.target.closest?.('button')) return; // buttons handle their own keys
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      advance();
    }
  };

  root.append(
    h(
      'section',
      { class: 'screen intro-screen' },
      h('h1', { class: 'visually-hidden' }, t('app.tagline')),
      h('div', { class: 'rivals-click', onClick: advance }, rivals.el),
      h(
        'div',
        { class: 'row-actions' },
        h('button', { class: 'btn', type: 'button', onClick: advance }, t('common.continue')),
        h('button', { class: 'btn btn-ghost', type: 'button', onClick: finish }, t('common.skip')),
      ),
    ),
  );
  document.addEventListener('keydown', onKey);
  stage.play(standoffScene(match.mySide));
  rivals.say(lines[0]);

  return () => {
    document.removeEventListener('keydown', onKey);
    stage.stop();
    rivals.dispose();
  };
}
