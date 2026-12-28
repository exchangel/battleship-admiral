// app shell: settings, screen switching, the top bar and toasts.
import { detectLanguage, getLanguage, setLanguage, t } from '../i18n/i18n.js';
import { loadSettings, saveSettings } from '../storage/save.js';
import { createSfx } from '../audio/sfx.js';
import { h } from './dom.js';
import title from './screens/title.js';
import lobby from './screens/lobby.js';
import draw from './screens/draw.js';
import intro from './screens/intro.js';
import placement from './screens/placement.js';
import battle from './screens/battle.js';
import outro from './screens/outro.js';

const SCREENS = { title, lobby, draw, intro, placement, battle, outro };

const SPEAKER_ON =
  '<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M2 6h3l4-3v10l-4-3H2zM11 5h1v6h-1zM13 3h1v10h-1z"/></svg>';
const SPEAKER_OFF =
  '<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M2 6h3l4-3v10l-4-3H2zM11 6h1v1h1v1h1V7h-1V6h1v1h-1v1h1v1h-1v1h-1V9h-1v1h-1V9h1V8h-1z"/></svg>';

const MARK =
  '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 40H58L49 55H15Z"/><path d="M19 40V28H42V40M30 28V9M30 14H46"/></svg>';

export function createApp({ root, topbar, toasts }) {
  const settings = {
    lang: detectLanguage(navigator.languages || [navigator.language]),
    name: '',
    sound: true,
    ...loadSettings(),
  };
  setLanguage(settings.lang);
  document.documentElement.lang = getLanguage();

  let cleanup = null;
  let current = null;

  const app = {
    settings,
    match: null,
    sfx: createSfx(() => settings.sound),

    update(patch) {
      Object.assign(settings, patch);
      saveSettings(settings);
      if ('lang' in patch) {
        setLanguage(settings.lang);
        document.documentElement.lang = getLanguage();
        document.title = `${t('app.title')} · ${t('app.tagline')}`;
      }
      renderTopbar();
    },

    go(name, params = {}) {
      if (typeof cleanup === 'function') cleanup();
      root.replaceChildren();
      current = { name, params };
      document.body.dataset.screen = name;
      document.documentElement.dataset.screen = name;
      cleanup = SCREENS[name](root, app, params);
      renderTopbar();
      window.scrollTo(0, 0);
      // move focus to the new heading so screen readers announce the change
      const heading = root.querySelector('h1, h2');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    },

    rerender() {
      if (current) app.go(current.name, current.params);
    },

    /** colours the interface in the player's side for the current match. */
    setSide(side) {
      if (side) document.body.dataset.side = side;
      else delete document.body.dataset.side;
    },

    toast(text, { tone = 'info', duration = 2600 } = {}) {
      const el = h('div', { class: `toast toast-${tone}`, role: 'status' }, text);
      toasts.append(el);
      setTimeout(() => el.classList.add('toast-out'), duration);
      setTimeout(() => el.remove(), duration + 400);
    },
  };

  function renderTopbar() {
    const sound = h('button', {
      type: 'button',
      class: 'icon-btn',
      'aria-pressed': String(settings.sound),
      'aria-label': t('common.sound'),
      title: t('common.sound'),
      onClick: () => app.update({ sound: !settings.sound }),
    });
    sound.innerHTML = settings.sound ? SPEAKER_ON : SPEAKER_OFF;
    const logo = h('span', { class: 'logo' });
    logo.innerHTML = `${MARK} battleship admiral`;
    topbar.replaceChildren(logo, sound, h('span', { class: 'version' }, 'ba 1.0'));
  }

  document.title = `${t('app.title')} · ${t('app.tagline')}`;
  return app;
}
