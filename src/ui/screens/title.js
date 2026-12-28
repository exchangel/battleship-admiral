import { LANGUAGES, t } from '../../i18n/i18n.js';
import { loadMatch } from '../../storage/save.js';
import { h, segmented } from '../dom.js';
import { createRivals } from '../components/rivals.js';
import { createStage } from '../scenes/stage.js';
import { standoffScene } from '../scenes/scenes.js';
import { resumeBotMatch } from '../flow.js';

export default function titleScreen(root, app, { room } = {}) {
  const stage = createStage();
  const rivals = createRivals({ left: 'blue', backdrop: stage.el });
  const saved = loadMatch();

  const nameInput = h('input', {
    id: 'captain-name',
    class: 'input',
    type: 'text',
    maxlength: '20',
    autocomplete: 'nickname',
    spellcheck: 'false',
    placeholder: t('title.namePlaceholder'),
    value: app.settings.name,
  });
  const error = h('p', { class: 'form-error', role: 'alert' });

  function submit(e) {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      error.textContent = t('title.nameMissing');
      app.sfx.play('error');
      nameInput.focus();
      return;
    }
    app.update({ name });
    app.sfx.play('select');
    app.go('lobby', room ? { tab: 'friend', join: room } : {});
  }

  const form = h(
    'form',
    { class: 'panel title-form', onSubmit: submit },
    h(
      'label',
      { class: 'field', for: 'captain-name' },
      h('span', { class: 'field-label' }, t('title.nameLabel')),
      nameInput,
    ),
    error,
    segmented({
      label: t('common.language'),
      name: 'lang',
      value: app.settings.lang,
      options: LANGUAGES.map((l) => ({ value: l.code, label: l.label })),
      onChange: (lang) => {
        app.update({ lang, name: nameInput.value.trim() });
        app.rerender();
      },
    }),
    h('button', { class: 'btn btn-primary btn-big', type: 'submit' }, t('title.newGame')),
    saved &&
      app.settings.name &&
      h(
        'button',
        {
          class: 'btn',
          type: 'button',
          onClick: () => resumeBotMatch(app, saved),
        },
        t('title.resume'),
      ),
  );

  root.append(
    h(
      'section',
      { class: 'screen title-screen' },
      h('div', { class: 'title-art', 'aria-hidden': 'true' }, rivals.el),
      h(
        'h1',
        { class: 'game-title' },
        t('app.title'),
        t('app.localTitle') && h('span', { class: 'game-sub' }, t('app.localTitle')),
      ),
      h('p', { class: 'tagline' }, t('app.tagline')),
      form,
      h(
        'footer',
        { class: 'made', lang: 'en' },
        'made by levent berk in dresden · ',
        h('a', { href: 'https://github.com/exchangel/battleship-admiral' }, 'code'),
      ),
    ),
  );
  app.setSide(null);
  stage.play(standoffScene('blue'));

  return () => {
    stage.stop();
    rivals.dispose();
  };
}
