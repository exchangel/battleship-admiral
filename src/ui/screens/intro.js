// The two commanders trade insults before the fleets deploy.
import { t } from '../../i18n/i18n.js';
import { h } from '../dom.js';
import { createDialogue } from '../components/dialogue.js';
import { createStage } from '../scenes/stage.js';
import { standoffScene } from '../scenes/scenes.js';
import { pickDuel } from '../../story/commentary.js';
import { profileEffects } from '../../story/profiles.js';

export default function introScreen(root, app) {
  const stage = createStage({ label: `${t('sides.blue.commander')} – ${t('sides.red.commander')}` });
  const dialogue = createDialogue({ sfx: app.sfx, className: 'dialogue-big' });
  const lines = [...pickDuel(), ...profileEffects(app.match).intro()];
  let index = 0;
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    app.go('placement');
  };

  const advance = () => {
    if (dialogue.skip()) return; // first tap completes the line
    index += 1;
    if (index >= lines.length) finish();
    else dialogue.say(lines[index]);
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
      h('div', { class: 'stage-frame', onClick: advance }, stage.el),
      h('div', { class: 'dialogue-click', onClick: advance }, dialogue.el),
      h(
        'div',
        { class: 'row-actions' },
        h('button', { class: 'btn', type: 'button', onClick: advance }, t('common.continue')),
        h('button', { class: 'btn btn-ghost', type: 'button', onClick: finish }, t('common.skip')),
      ),
    ),
  );
  document.addEventListener('keydown', onKey);
  stage.play(standoffScene());
  dialogue.say(lines[0]);

  return () => {
    document.removeEventListener('keydown', onKey);
    stage.stop();
    dialogue.dispose();
  };
}
