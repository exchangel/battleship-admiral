// Creates matches and walks them through the screens:
// draw -> intro -> placement -> battle -> outro.
import { Match } from '../match/match.js';
import { createBotOpponent } from '../opponents/bot.js';
import { otherSide, SIDES } from '../core/rules.js';
import { defaultRng } from '../core/random.js';
import { commanderShort } from '../data/factions.js';
import { clearMatch, saveMatch } from '../storage/save.js';
import { lookupProfile } from '../story/profiles.js';

function persistBotMatch(match) {
  match.on('change', () => {
    if (match.game.phase === 'over') clearMatch();
    else saveMatch(match.snapshot());
  });
}

function install(app, match) {
  app.match?.dispose();
  app.match = match;
  app.setSide(match.mySide);
}

/** Draws lots for the sides and the first shot, then starts a game against the bot. */
export async function startBotMatch(app, { difficulty, special }) {
  const mySide = defaultRng.pick(SIDES);
  const enemy = otherSide(mySide);
  const profile = await lookupProfile(app.settings.name);
  const match = new Match({
    mode: 'bot',
    mySide,
    difficulty,
    special,
    firstTurn: defaultRng.pick(SIDES),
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
  app.go(match.game.phase === 'battle' ? 'battle' : 'placement');
}

/** Online matches come fully set up from the lobby (sides are drawn by the host). */
export function startOnlineMatch(app, match) {
  install(app, match);
  app.go('draw');
}

export function rematch(app) {
  const old = app.match;
  if (!old) return app.go('lobby');
  if (old.mode === 'bot') return startBotMatch(app, { difficulty: old.difficulty, special: old.game.special });
  return app.go('lobby', { tab: 'friend', rematch: true });
}

export function leaveMatch(app) {
  if (app.match?.mode === 'bot') clearMatch();
  app.match?.dispose();
  app.match = null;
  app.go('lobby');
}
