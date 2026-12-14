import { t } from '../../i18n/i18n.js';
import { h } from '../dom.js';

export function createFriendPanel() {
  return { el: h('p', { class: 'muted' }, t('lobby.connecting')), dispose() {} };
}
