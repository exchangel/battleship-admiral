// playing a friend online: create a room and share its code, or join one.
import { t } from '../../i18n/i18n.js';
import { createLink, isValidCode, normalizeCode, randomCode, CODE_LENGTH } from '../../net/link.js';
import { OnlineSession } from '../../net/session.js';
import { h } from '../dom.js';
import { attachOnline, drawLots, endOnline } from '../flow.js';
import { modePicker } from './lobby.js';

const shareUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;

export function createFriendPanel(app, params = {}) {
  const el = h('div', { class: 'stack' });
  let session = null;
  let handedOver = false;
  const offs = [];

  function open(role, code, resume = null) {
    session = new OnlineSession(createLink(role, code), { role, code, name: app.settings.name });
    attachOnline(app, session, { resume });
    offs.push(session.on('start', () => (handedOver = true)));
    if (resume) handedOver = true;
    return session;
  }

  function choose() {
    const codeInput = h('input', {
      class: 'input',
      id: 'room-code',
      maxlength: String(CODE_LENGTH),
      autocomplete: 'off',
      autocapitalize: 'characters',
      spellcheck: 'false',
      inputmode: 'text',
      value: normalizeCode(params.join || ''),
      'aria-describedby': 'room-error',
    });
    const error = h('p', { class: 'form-error', id: 'room-error', role: 'alert' });
    const join = (e) => {
      e.preventDefault();
      if (!isValidCode(codeInput.value)) {
        error.textContent = t('lobby.badCode');
        app.sfx.play('error');
        return;
      }
      app.sfx.play('select');
      joining(normalizeCode(codeInput.value));
    };

    el.replaceChildren(
      h(
        'button',
        {
          class: 'btn btn-primary btn-big',
          type: 'button',
          onClick: () => {
            app.sfx.play('select');
            hosting();
          },
        },
        t('lobby.host'),
      ),
      h(
        'form',
        { class: 'field', onSubmit: join },
        h('label', { class: 'field-label', for: 'room-code' }, t('lobby.codeLabel')),
        h('div', { class: 'join-row' }, codeInput, h('button', { class: 'btn', type: 'submit' }, t('lobby.joinGo'))),
        error,
      ),
    );
    if (params.join) codeInput.focus();
  }

  function hosting() {
    const code = randomCode();
    open('host', code);
    const status = h('p', { class: 'muted', 'aria-live': 'polite' }, t('lobby.waitingFriend'));
    const start = h(
      'button',
      {
        class: 'btn btn-primary btn-big',
        type: 'button',
        disabled: true,
        onClick: () => {
          app.sfx.play('select');
          session.startRound(drawLots(Boolean(app.settings.special)));
        },
      },
      t('lobby.start'),
    );
    const copy = h(
      'button',
      {
        class: 'btn',
        type: 'button',
        onClick: async () => {
          const url = shareUrl(code);
          try {
            if (navigator.share && matchMedia('(pointer: coarse)').matches)
              await navigator.share({ title: t('app.title'), url });
            else await navigator.clipboard.writeText(url);
            app.toast(t('lobby.copied'), { duration: 1500 });
          } catch {
            // the code is on screen anyway
          }
        },
      },
      t('lobby.copyLink'),
    );
    offs.push(
      session.on('hello', (name) => {
        status.textContent = t('lobby.friendJoined', { name });
        start.disabled = false;
        app.sfx.play('turn');
      }),
      session.on('status', (s) => {
        if (s === 'lost') start.disabled = true;
      }),
    );
    el.replaceChildren(
      h('p', { class: 'muted' }, t('lobby.shareHint')),
      h('div', { class: 'room-code', 'aria-label': `${t('lobby.codeLabel')}: ${[...code].join(' ')}` }, code),
      copy,
      modePicker(app),
      status,
      start,
      cancelButton(),
    );
  }

  function joining(code) {
    open('guest', code);
    const status = h('p', { class: 'muted', 'aria-live': 'polite' }, t('lobby.connecting'));
    offs.push(
      session.on('hello', (name) => {
        status.textContent = `${t('lobby.friendJoined', { name })} ${t('lobby.hostChooses')}`;
        app.sfx.play('turn');
      }),
      session.on('status', (s) => {
        if (s === 'failed') {
          status.textContent = t('lobby.failed');
          endOnline(app);
          session = null;
        }
      }),
    );
    el.replaceChildren(h('div', { class: 'room-code' }, code), status, cancelButton());
  }

  function cancelButton() {
    return h(
      'button',
      {
        class: 'btn btn-ghost',
        type: 'button',
        onClick: () => {
          endOnline(app);
          session = null;
          choose();
        },
      },
      t('battle.cancel'),
    );
  }

  if (params.resume) open(params.resume.role, params.resume.code, params.resume);
  else choose();

  return {
    el,
    dispose() {
      offs.forEach((off) => off());
      if (session && !handedOver) endOnline(app);
    },
  };
}
