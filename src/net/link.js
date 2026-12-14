// A connection to the other player over WebRTC (PeerJS). PeerJS's free cloud
// server only introduces the two browsers; game data then goes directly
// between them.
//
// A link emits:
//   'message' (data)   anything received
//   'status'  (state)  'waiting' | 'open' | 'lost' | 'failed' | 'closed'
// Messages sent while the connection is down are kept and sent on reconnect.

const ID_PREFIX = 'admiral-preveza-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I mix-ups
const RETRY_MS = 2500;
const MAX_RETRIES = 24;

export const CODE_LENGTH = 5;

export function randomCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
  return [...bytes].map((b) => CODE_CHARS[b % CODE_CHARS.length]).join('');
}

export const normalizeCode = (code) =>
  String(code || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');

export const isValidCode = (code) => normalizeCode(code).length === CODE_LENGTH;

let peerLib = null;
function loadPeerJs() {
  // Only fetched when someone actually plays online.
  peerLib ??= new Promise((resolve, reject) => {
    if (window.Peer) return resolve(window.Peer);
    const script = document.createElement('script');
    script.src = new URL('../../vendor/peerjs.min.js', import.meta.url).href;
    script.onload = () => resolve(window.Peer);
    script.onerror = () => reject(new Error('PeerJS failed to load'));
    document.head.append(script);
  });
  return peerLib;
}

function emitter() {
  const handlers = new Map();
  return {
    on(event, fn) {
      if (!handlers.has(event)) handlers.set(event, new Set());
      handlers.get(event).add(fn);
      return () => handlers.get(event)?.delete(fn);
    },
    emit(event, value) {
      for (const fn of handlers.get(event) || []) fn(value);
    },
    clear: () => handlers.clear(),
  };
}

/** @param {'host'|'guest'} role */
export function createLink(role, code) {
  const events = emitter();
  const outbox = [];
  let peer = null;
  let conn = null;
  let status = 'waiting';
  let retries = 0;
  let closed = false;
  let retryTimer = null;

  const setStatus = (next) => {
    if (next === status) return;
    status = next;
    events.emit('status', next);
  };

  const flush = () => {
    while (conn?.open && outbox.length) conn.send(outbox.shift());
  };

  function attach(next) {
    if (conn && conn !== next) conn.close();
    conn = next;
    next.on('open', () => {
      retries = 0;
      setStatus('open');
      flush();
    });
    next.on('data', (data) => events.emit('message', data));
    next.on('close', () => {
      if (conn !== next || closed) return;
      conn = null;
      setStatus('lost');
      if (role === 'guest') scheduleRetry(connect);
    });
    next.on('error', () => {});
  }

  function scheduleRetry(fn) {
    clearTimeout(retryTimer);
    if (closed) return;
    if (++retries > MAX_RETRIES) {
      setStatus('failed');
      return;
    }
    retryTimer = setTimeout(fn, RETRY_MS);
  }

  function connect() {
    if (closed || !peer || peer.destroyed) return;
    if (peer.disconnected) peer.reconnect();
    attach(peer.connect(ID_PREFIX + code, { reliable: true, serialization: 'json' }));
  }

  async function start() {
    const Peer = await loadPeerJs();
    if (closed) return;
    peer = role === 'host' ? new Peer(ID_PREFIX + code) : new Peer();

    peer.on('open', () => {
      if (role === 'guest') connect();
    });
    peer.on('connection', (incoming) => {
      // Host: a guest (re)joining. A newer connection replaces an older one.
      if (role === 'host') attach(incoming);
    });
    peer.on('disconnected', () => {
      if (!closed && !peer.destroyed) peer.reconnect();
    });
    peer.on('error', (err) => {
      if (closed) return;
      if (err.type === 'unavailable-id') {
        // Host reloaded and the old id is still registered: wait and try again.
        peer.destroy();
        scheduleRetry(start);
      } else if (err.type === 'peer-unavailable') {
        if (status === 'waiting' && retries >= 2) setStatus('failed');
        else scheduleRetry(connect);
      } else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) {
        setStatus('lost');
        scheduleRetry(() => (peer.destroyed ? start() : peer.reconnect()));
      } else if (['browser-incompatible', 'ssl-unavailable', 'invalid-id'].includes(err.type)) {
        setStatus('failed');
      }
    });
  }

  start().catch(() => setStatus('failed'));

  return {
    role,
    code,
    on: events.on,
    get status() {
      return status;
    },
    send(data) {
      outbox.push(data);
      flush();
    },
    close() {
      closed = true;
      clearTimeout(retryTimer);
      conn?.close();
      peer?.destroy();
      setStatus('closed');
      events.clear();
    },
  };
}
