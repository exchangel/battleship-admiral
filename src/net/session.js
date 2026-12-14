// An online session between two players over one link. It outlives single
// matches: after a rematch the same session starts the next round.
//
// The host draws the sides and the first shot and announces each round with
// START. Both browsers then run the same game with the same moves, so either
// one can fill the other in after a reconnect (SYNC; the longer history wins).
import { Msg, message, parse } from './protocol.js';

export class OnlineSession {
  /**
   * @param {object} link   { send, on('message'|'status'), close }
   * @param {object} opts   { role: 'host'|'guest', code, name }
   */
  constructor(link, { role, code, name }) {
    this.link = link;
    this.role = role;
    this.code = code;
    this.myName = name;
    this.theirName = '';
    this.round = 0;
    this.wantsRematch = { me: false, them: false };
    this.fleets = new Map();
    this.actions = new Map();
    this.waiters = new Set();
    this.handlers = new Map();
    this.unsubscribe = [
      link.on('message', (data) => this.receive(data)),
      link.on('status', (status) => {
        if (status === 'open') this.send(Msg.HELLO, { name: this.myName });
        this.emit('status', status);
      }),
    ];
  }

  on(event, fn) {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set());
    this.handlers.get(event).add(fn);
    return () => this.handlers.get(event)?.delete(fn);
  }

  emit(event, value) {
    for (const fn of this.handlers.get(event) || []) fn(value);
  }

  send(type, payload) {
    this.link.send(message(type, payload));
  }

  receive(data) {
    const msg = parse(data);
    if (!msg) return;
    switch (msg.type) {
      case Msg.HELLO:
        this.theirName = msg.name.trim();
        this.emit('hello', this.theirName);
        break;
      case Msg.START:
        if (this.role === 'guest') this.beginRound(msg);
        break;
      case Msg.FLEET:
        this.fleets.set(msg.round, msg.ships);
        break;
      case Msg.ACTION:
        if (!this.actions.has(msg.round)) this.actions.set(msg.round, []);
        this.actions.get(msg.round).push(msg.action);
        break;
      case Msg.REMATCH:
        if (msg.round === this.round) {
          this.wantsRematch.them = true;
          this.emit('rematch-wanted');
          this.maybeRematch();
        }
        break;
      case Msg.SYNC:
        this.emit('sync', msg);
        break;
      case Msg.BYE:
        this.emit('bye');
        break;
    }
    for (const check of [...this.waiters]) check();
  }

  /** Resolves with the first non-null value of `read()`, checked on every message. */
  waitFor(read) {
    return new Promise((resolve) => {
      const check = () => {
        const value = read();
        if (value == null) return;
        this.waiters.delete(check);
        resolve(value);
      };
      this.waiters.add(check);
      check();
    });
  }

  /** Host only: announce a round whose lots have been drawn. */
  startRound({ special, hostSide, firstTurn, seed }) {
    const start = { round: this.round + 1, hostSide, firstTurn, special, seed };
    this.send(Msg.START, start);
    this.beginRound(start);
  }

  beginRound(start) {
    this.round = start.round;
    this.wantsRematch = { me: false, them: false };
    const mySide = this.role === 'host' ? start.hostSide : start.hostSide === 'blue' ? 'red' : 'blue';
    this.emit('start', { ...start, mySide });
  }

  requestRematch() {
    this.wantsRematch.me = true;
    this.send(Msg.REMATCH, { round: this.round });
    this.maybeRematch();
  }

  maybeRematch() {
    if (this.wantsRematch.me && this.wantsRematch.them) this.emit('rematch-ready');
  }

  /** Our view of the other player for the current round, in the Match opponent shape. */
  opponent() {
    const round = this.round;
    let read = 0;
    let disposed = false;
    return {
      kind: 'peer',
      getFleet: () => this.waitFor(() => (disposed ? null : this.fleets.get(round))),
      nextAction: () =>
        this.waitFor(() => {
          if (disposed) return null;
          const list = this.actions.get(round) || [];
          return read < list.length ? list[read++] : null;
        }),
      sendFleet: (ships) => this.send(Msg.FLEET, { round, ships }),
      sendAction: (action) => this.send(Msg.ACTION, { round, action }),
      /** Skip actions that a sync already folded into the game. */
      skip: (count) => {
        read = Math.max(read, count);
      },
      dispose: () => {
        disposed = true;
      },
    };
  }

  sendSync(game, hostSide) {
    this.send(Msg.SYNC, { round: this.round, hostSide, game });
  }

  close() {
    this.send(Msg.BYE);
    this.unsubscribe.forEach((off) => off());
    setTimeout(() => this.link.close(), 200);
    this.handlers.clear();
  }
}
