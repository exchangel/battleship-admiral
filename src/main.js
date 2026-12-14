import { createApp } from './ui/app.js';
import { loadOnline } from './storage/save.js';

const app = createApp({
  root: document.getElementById('app'),
  topbar: document.getElementById('topbar'),
  toasts: document.getElementById('toasts'),
});

// Links shared from the lobby look like ?room=ABCDE
const room = new URLSearchParams(location.search).get('room');
const online = loadOnline();

if (room && online?.code === room.toUpperCase() && app.settings.name) {
  app.go('lobby', { tab: 'friend', resume: online });
} else {
  app.go('title', { room });
}
