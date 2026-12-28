import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Msg, message, parse } from '../src/net/protocol.js';
import { OnlineSession } from '../src/net/session.js';
import { Match } from '../src/match/match.js';
import { chooseAction } from '../src/core/ai.js';
import { randomFleet } from '../src/core/board.js';
import { remainingSizes, targetView } from '../src/core/game.js';
import { createRng } from '../src/core/random.js';

// two in-memory links wired to each other, delivering asynchronously like a real connection.
function linkPair() {
  const make = () => {
    const handlers = { message: new Set(), status: new Set() };
    return {
      handlers,
      peer: null,
      on(event, fn) {
        handlers[event].add(fn);
        return () => handlers[event].delete(fn);
      },
      send(data) {
        const copy = JSON.parse(JSON.stringify(data));
        setTimeout(() => this.peer.handlers.message.forEach((fn) => fn(copy)), 0);
      },
      open() {
        handlers.status.forEach((fn) => fn('open'));
      },
      close() {},
    };
  };
  const a = make();
  const b = make();
  a.peer = b;
  b.peer = a;
  return [a, b];
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 5));

test('parse accepts well formed messages only', () => {
  assert.ok(parse(message(Msg.HELLO, { name: 'Levent' })));
  assert.equal(parse({ type: 'hello', name: 'x' }), null, 'missing version');
  assert.equal(parse(message(Msg.HELLO, { name: '' })), null);
  assert.equal(parse(message(Msg.ACTION, { round: 1, action: { type: 'fire', x: 10, y: 0 } })), null);
  assert.equal(
    parse(message(Msg.ACTION, { round: 1, action: { type: 'ability', id: 'nuke', x: 1, y: 1, dir: 'h' } })),
    null,
  );
  assert.ok(parse(message(Msg.ACTION, { round: 1, action: { type: 'ability', id: 'chain', x: 1, y: 1, dir: 'v' } })));
  assert.equal(parse(message(Msg.FLEET, { round: 1, ships: [] })), null);
  assert.ok(parse(message(Msg.FLEET, { round: 1, ships: randomFleet(createRng(3)) })));
  assert.equal(parse(message('teleport', {})), null);
});

test('hello and round start reach both sides with opposite colours', async () => {
  const [hostLink, guestLink] = linkPair();
  const host = new OnlineSession(hostLink, { role: 'host', code: 'ABCDE', name: 'Hayreddin' });
  const guest = new OnlineSession(guestLink, { role: 'guest', code: 'ABCDE', name: 'Andrea' });
  const starts = [];
  host.on('start', (s) => starts.push(['host', s.mySide]));
  guest.on('start', (s) => starts.push(['guest', s.mySide]));

  hostLink.open();
  guestLink.open();
  await tick();
  assert.equal(host.theirName, 'Andrea');
  assert.equal(guest.theirName, 'Hayreddin');

  host.startRound({ special: true, hostSide: 'red', firstTurn: 'blue', seed: 7 });
  await tick();
  assert.deepEqual(starts.sort(), [
    ['guest', 'blue'],
    ['host', 'red'],
  ]);
});

test('two browsers play a full match and end up with the same game', async () => {
  const [hostLink, guestLink] = linkPair();
  const host = new OnlineSession(hostLink, { role: 'host', code: 'ABCDE', name: 'Host' });
  const guest = new OnlineSession(guestLink, { role: 'guest', code: 'ABCDE', name: 'Guest' });
  const matches = {};
  const make = (session, key) =>
    session.on('start', (s) => {
      matches[key] = new Match({
        mode: 'online',
        mySide: s.mySide,
        special: s.special,
        firstTurn: s.firstTurn,
        players: {},
        opponent: session.opponent(),
      });
    });
  make(host, 'host');
  make(guest, 'guest');
  hostLink.open();
  guestLink.open();
  host.startRound({ special: true, hostSide: 'blue', firstTurn: 'red', seed: 8 });
  await tick();

  const rng = createRng(11);
  await Promise.all([matches.host.deploy(randomFleet(rng)), matches.guest.deploy(randomFleet(rng))]);
  matches.host.start();
  matches.guest.start();

  for (let i = 0; i < 500 && matches.host.game.phase !== 'over'; i++) {
    for (const m of [matches.host, matches.guest]) {
      if (!m.isMyTurn) continue;
      const side = m.mySide;
      m.act(
        chooseAction(
          {
            view: targetView(m.game, side),
            remaining: remainingSizes(m.game, side),
            intel: m.game.intel[side],
            abilities: m.game.abilities[side],
          },
          'hard',
          rng,
        ),
      );
    }
    await tick();
  }
  await tick();
  assert.equal(matches.host.game.phase, 'over');
  assert.deepEqual(matches.guest.game, matches.host.game);
});

test('rematch starts only when both players ask', async () => {
  const [hostLink, guestLink] = linkPair();
  const host = new OnlineSession(hostLink, { role: 'host', code: 'ABCDE', name: 'Host' });
  const guest = new OnlineSession(guestLink, { role: 'guest', code: 'ABCDE', name: 'Guest' });
  let ready = 0;
  host.on('rematch-ready', () => ready++);
  host.startRound({ special: false, hostSide: 'blue', firstTurn: 'blue', seed: 7 });
  await tick();

  host.requestRematch();
  await tick();
  assert.equal(ready, 0);
  guest.requestRematch();
  await tick();
  assert.equal(ready, 1);
});
