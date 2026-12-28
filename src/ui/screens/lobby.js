import { t } from '../../i18n/i18n.js';
import { h, segmented } from '../dom.js';
import { startBotMatch } from '../flow.js';
import { createFriendPanel } from './lobby-friend.js';

/** normal or special rules, as two big radio cards. */
export function modePicker(app, { disabled = false } = {}) {
  const cards = ['normal', 'special'].map((mode) => {
    const input = h('input', {
      type: 'radio',
      name: 'mode',
      value: mode,
      checked: (mode === 'special') === Boolean(app.settings.special),
      disabled,
      onChange: () => app.update({ special: mode === 'special' }),
    });
    return h(
      'label',
      { class: 'mode-card' },
      input,
      h('span', { class: 'mode-title pixel' }, t(`lobby.${mode}Mode`)),
      h('span', { class: 'mode-desc' }, t(`lobby.${mode}ModeDesc`)),
    );
  });
  return h(
    'fieldset',
    { class: 'field mode-picker' },
    h('legend', { class: 'field-label' }, t('lobby.rules')),
    h('div', { class: 'mode-cards' }, cards),
  );
}

export default function lobbyScreen(root, app, params = {}) {
  let tab = params.tab || 'bot';
  let friend = null;
  const body = h('div', { class: 'lobby-body' });

  function renderBot() {
    return h(
      'div',
      { class: 'stack' },
      segmented({
        label: t('lobby.difficulty'),
        name: 'difficulty',
        value: app.settings.difficulty || 'normal',
        options: ['easy', 'normal', 'hard'].map((d) => ({ value: d, label: t(`lobby.${d}`) })),
        onChange: (difficulty) => app.update({ difficulty }),
      }),
      modePicker(app),
      h(
        'button',
        {
          class: 'btn btn-primary btn-big',
          type: 'button',
          onClick: () => {
            app.sfx.play('select');
            startBotMatch(app, {
              difficulty: app.settings.difficulty || 'normal',
              special: Boolean(app.settings.special),
            });
          },
        },
        t('lobby.start'),
      ),
    );
  }

  function render() {
    friend?.dispose();
    friend = null;
    if (tab === 'bot') {
      body.replaceChildren(renderBot());
    } else {
      friend = createFriendPanel(app, params);
      body.replaceChildren(friend.el);
    }
  }

  root.append(
    h(
      'section',
      { class: 'screen lobby-screen' },
      h('h1', { class: 'screen-title' }, t('lobby.heading')),
      h(
        'div',
        { class: 'panel' },
        segmented({
          label: t('lobby.opponent'),
          name: 'opponent',
          value: tab,
          options: [
            { value: 'bot', label: t('lobby.vsBot') },
            { value: 'friend', label: t('lobby.vsFriend') },
          ],
          onChange: (next) => {
            tab = next;
            app.sfx.play('click');
            render();
          },
        }),
        body,
      ),
      h('button', { class: 'btn btn-ghost', type: 'button', onClick: () => app.go('title') }, t('common.back')),
    ),
  );
  app.setSide(null);
  render();

  return () => friend?.dispose();
}
