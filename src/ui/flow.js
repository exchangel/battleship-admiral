// creates matches and walks them through the screens:
// draw -> intro -> placement -> battle -> outro.
import { Match } from '../match/match.js';
import { createBotOpponent } from '../opponents/bot.js';
import { otherSide, SIDES } from '../core/rules.js';
import { defaultRng } from '../core/random.js';
import { commanderShort } from '../data/factions.js';
import { t } from '../i18n/i18n.js';
import { clearMatch, clearOnline, saveMatch, saveOnline } from '../storage/save.js';
import { lookupProfile } from '../story/profiles.js';

function install(app, match) {
  app.match?.dispose();
  app.match = match;
  app.setSide(match.mySide);
}

const screenFor = (match) => {
  if (match.game.phase === 'over') return 'outro';
  if (match.game.phase === 'battle') return 'battle';
  return 'placement';
};

/** sides and the first shot are drawn by lot for every match. */
export const drawLots = (special) => ({
  special,
  hostSide: defaultRng.pick(SIDES),
  firstTurn: defaultRng.pick(SIDES),
  seed: defaultRng.int(2 ** 31),
});

// ---- against the computer ---------------------------------------------------

function persistBotMatch(match) {
  match.on('change', () => {
    if (match.game.phase === 'over') clearMatch();
    else saveMatch(match.snapshot());
  });
}

export async function startBotMatch(app, { difficulty, special }) {
  const { hostSide: mySide, firstTurn, seed } = drawLots(special);
  const enemy = otherSide(mySide);
  const profile = await lookupProfile(app.settings.name);
  const match = new Match({
    mode: 'bot',
    mySide,
    difficulty,
    special,
    firstTurn,
    seed,
    players: {
      [mySide]: { name: app.settings.name, profile },
      [enemy]: { name: commanderShort(enemy), bot: true },
    },
    opponent: createBotOpponent({ difficulty }),
  });
  install(app, match);
  persistBotMatch(match);
  app.go('draw');
}

export function resumeBotMatch(app, snapshot) {
  if (!snapshot?.game || snapshot.game.phase === 'over') {
    clearMatch();
    app.go('lobby');
    return;
  }
  const match = new Match({
    mode: 'bot',
    mySide: snapshot.mySide,
    difficulty: snapshot.difficulty,
    players: snapshot.players,
    game: snapshot.game,
    opponent: createBotOpponent({ difficulty: snapshot.difficulty }),
  });
  install(app, match);
  persistBotMatch(match);
  app.go(screenFor(match));
}

// ---- online -------------------------------------------------------------------

async function onlinePlayers(session, mySide) {
  const [mine, theirs] = await Promise.all([lookupProfile(session.myName), lookupProfile(session.theirName)]);
  return {
    [mySide]: { name: session.myName, profile: mine },
    [otherSide(mySide)]: { name: session.theirName || '?', profile: theirs },
  };
}

function persistOnline(app, session, match, hostSide) {
  const save = () =>
    saveOnline({
      code: session.code,
      role: session.role,
      round: session.round,
      myName: session.myName,
      theirName: session.theirName,
      hostSide,
      mySide: match.mySide,
      game: match.game,
    });
  match.on('change', save);
  save();
}

async function buildOnlineMatch(app, session, { mySide, hostSide, game, special, firstTurn, seed, skip = 0 }) {
  const opponent = session.opponent();
  opponent.skip(skip);
  const match = new Match({
    mode: 'online',
    mySide,
    special,
    firstTurn,
    seed,
    game,
    players: await onlinePlayers(session, mySide),
    opponent,
  });
  match.hostSide = hostSide;
  install(app, match);
  persistOnline(app, session, match, hostSide);
  return match;
}

/** wires a connected session into the app; it stays around across rematches. */
export function attachOnline(app, session, { resume = null } = {}) {
  if (app.online && app.online !== session) app.online.close();
  app.online = session;
  let lost = false;

  session.on('start', async (start) => {
    await buildOnlineMatch(app, session, start);
    app.go('draw');
  });

  session.on('status', (status) => {
    if (status === 'lost') {
      lost = true;
      app.toast(t('net.lost'), { tone: 'bad', duration: 4000 });
    } else if (status === 'open') {
      if (lost) app.toast(t('net.back'), { tone: 'good' });
      lost = false;
      // both sides share their state; whoever is behind catches up.
      if (app.match?.mode === 'online') session.sendSync(app.match.game, app.match.hostSide);
    } else if (status === 'failed') {
      app.toast(t('lobby.failed'), { tone: 'bad', duration: 5000 });
    }
  });

  session.on('sync', async (msg) => {
    const theirSide = session.role === 'host' ? otherSide(msg.hostSide) : msg.hostSide;
    // a fleet sent before a reload may never have been seen on this side
    if (msg.game.ready[theirSide]) session.fleets.set(msg.round, msg.game.boards[theirSide].ships);
    const current = app.match?.mode === 'online' ? app.match : null;
    const behind =
      !current ||
      msg.round > session.round ||
      (msg.round === session.round && msg.game.moves > current.game.moves) ||
      (msg.round === session.round && msg.game.phase !== 'placement' && current.game.phase === 'placement');
    if (!behind || msg.round < session.round) return;
    session.round = msg.round;
    const received = session.actions.get(msg.round)?.length || 0;
    const match = await buildOnlineMatch(app, session, {
      mySide: otherSide(theirSide),
      hostSide: msg.hostSide,
      game: structuredClone(msg.game),
      skip: received,
    });
    app.go(screenFor(match));
  });

  session.on('rematch-wanted', () =>
    app.toast(t('outro.rematchOffered', { name: session.theirName }), { duration: 4000 }),
  );
  session.on('rematch-ready', () => {
    if (session.role === 'host') session.startRound(drawLots(app.match?.game.special ?? Boolean(app.settings.special)));
  });
  session.on('bye', () => {
    app.toast(t('net.left'), { tone: 'bad', duration: 4000 });
    endOnline(app);
    app.go('lobby', { tab: 'friend' });
  });

  if (resume) {
    session.round = resume.round;
    buildOnlineMatch(app, session, { mySide: resume.mySide, hostSide: resume.hostSide, game: resume.game }).then(
      (match) => app.go(screenFor(match)),
    );
  }
}

export function endOnline(app) {
  clearOnline();
  if (app.match?.mode === 'online') {
    app.match.dispose();
    app.match = null;
  }
  app.online?.close();
  app.online = null;
}

// ---- shared -----------------------------------------------------------------

export function rematch(app) {
  const old = app.match;
  if (!old) return app.go('lobby');
  if (old.mode === 'bot') return startBotMatch(app, { difficulty: old.difficulty, special: old.game.special });
  app.online?.requestRematch();
  app.toast(t('outro.rematchWaiting'), { duration: 3000 });
}

export function leaveMatch(app) {
  if (app.match?.mode === 'online') {
    endOnline(app);
  } else {
    clearMatch();
    app.match?.dispose();
    app.match = null;
  }
  app.go('lobby');
}
