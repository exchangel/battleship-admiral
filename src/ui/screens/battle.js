// the battle: our waters to watch, enemy waters to shoot at, and the two
// commanders in a strip above them, ours on the left, trading lines. on
// phones only one chart is shown at a time and the view follows whoever's
// turn it is.
import { ABILITY_IDS, abilityCells } from '../../core/abilities.js';
import { isSunk } from '../../core/board.js';
import { targetView } from '../../core/game.js';
import { shipTitle } from '../../data/factions.js';
import { t, upper } from '../../i18n/i18n.js';
import { alarm, react } from '../../story/commentary.js';
import { ask, h, wait } from '../dom.js';
import { createBoard, coordName } from '../components/board.js';
import { createRivals } from '../components/rivals.js';
import { createFleetList } from '../components/fleet-list.js';
import { createAlarm } from '../components/alarm.js';
import { leaveMatch } from '../flow.js';
import { profileEffects } from '../../story/profiles.js';
import { drawBadge } from '../../art/badges.js';
import { toCanvas } from '../../art/pixmap.js';

const SHOT_STAGGER = 90;
const IMPACT_DELAY = 260;
const MAX_BOARD = 560;

/**
 * keeps each chart square and as big as its panel allows, leaving room for
 * the fleet chips under it. re-measured whenever a panel changes size
 * (rotation, the browser toolbar, switching tabs on a phone). the stack is
 * laid out outside the flow, so the panel never grows with the chart.
 */
function fitBoards(wraps) {
  const fit = (wrap) => {
    const stack = wrap.querySelector('.board-stack');
    const chips = stack.lastElementChild;
    const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
    const room = Math.min(wrap.clientWidth, wrap.clientHeight - chips.offsetHeight - gap, MAX_BOARD);
    if (wrap.clientWidth) wrap.style.setProperty('--board-fit', `${Math.max(120, Math.floor(room))}px`);
  };
  if (!window.ResizeObserver) return () => {};
  // the chips are watched too: their height can change with the chart's width
  const observer = new ResizeObserver((entries) =>
    entries.forEach((entry) => fit(entry.target.closest('.board-wrap'))),
  );
  wraps.forEach((wrap) => {
    observer.observe(wrap);
    observer.observe(wrap.querySelector('.board-stack').lastElementChild);
  });
  return () => observer.disconnect();
}

function badgeFor(player) {
  const badge = player?.profile?.badge;
  if (!badge) return null;
  const canvas = toCanvas(drawBadge(badge));
  canvas.classList.add('sprite', 'badge');
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

export default function battleScreen(root, app) {
  const match = app.match;
  const game = match.game;
  const me = match.mySide;
  const foe = match.enemySide;
  const powers = profileEffects(match);
  let ability = null;
  let view = 'enemy';
  let ended = false;
  let gone = false;
  let moveCount = 0;
  const cleanups = [];

  const enemyBoard = createBoard({
    side: foe,
    interactive: true,
    label: t('battle.enemyWaters'),
    onCell: (x, y) => fire(x, y),
    onHover: (x, y) => previewAbility(x, y),
    onLeave: () => enemyBoard.clearPreview(),
  });
  const ownBoard = createBoard({ side: me, label: t('battle.ourWaters') });
  const enemyFleet = createFleetList({ side: foe, compact: true });
  const ownFleet = createFleetList({ side: me, compact: true });
  const rivals = createRivals({ left: me, size: 'small', names: false, fit: true, sfx: app.sfx });
  rivals.el.classList.add('rivals-strip');
  const bigAlarm = createAlarm({ sfx: app.sfx });
  const banner = h('div', { class: 'turn-banner pixel', role: 'status', 'aria-live': 'polite' });
  const leaveButton = h(
    'button',
    {
      class: 'btn btn-ghost btn-small leave',
      type: 'button',
      onClick: () =>
        ask(t('battle.leaveConfirm'), { yes: t('common.yes'), no: t('common.no') }).then(
          (sure) => sure && leaveMatch(app),
        ),
    },
    t('battle.leave'),
  );
  const abilityHint = h('p', { class: 'ability-hint', 'aria-live': 'polite' });
  const abilityButtons = new Map();
  const dirButton = h(
    'button',
    { class: 'btn btn-small', type: 'button', hidden: true, onClick: turnAbility },
    t('battle.turnDir'),
  );
  const cancelButton = h(
    'button',
    { class: 'btn btn-small btn-ghost', type: 'button', hidden: true, onClick: () => pickAbility(null) },
    t('battle.cancel'),
  );

  cleanups.push(() => (gone = true));
  cleanups.push(
    () => rivals.dispose(),
    () => bigAlarm.dispose(),
  );

  const panel = (which, board, fleet, side) =>
    h(
      'section',
      {
        class: `battle-panel battle-${which}`,
        dataset: { side },
        'aria-label': t(`battle.${which === 'enemy' ? 'enemyWaters' : 'ourWaters'}`),
      },
      h(
        'header',
        { class: 'panel-head' },
        h('h2', { class: 'panel-title' }, t(`battle.${which === 'enemy' ? 'enemyWaters' : 'ourWaters'}`)),
        h(
          'p',
          { class: 'panel-sub' },
          `${t(`sides.${side}.fleet`)} · ${match.nameOf(side)}`,
          badgeFor(match.players[side]),
        ),
      ),
      h(
        'div',
        { class: 'board-wrap' },
        h('div', { class: 'board-center' }, h('div', { class: 'board-stack' }, board.el, fleet.el)),
      ),
    );

  const tabs = ['own', 'enemy'].map((which) =>
    h(
      'button',
      { class: 'tab', type: 'button', role: 'tab', dataset: { view: which }, onClick: () => setView(which) },
      t(`battle.${which === 'enemy' ? 'enemyWaters' : 'ourWaters'}`),
    ),
  );

  const layout = h(
    'div',
    { class: 'battle-layout', dataset: { view } },
    panel('own', ownBoard, ownFleet, me),
    panel('enemy', enemyBoard, enemyFleet, foe),
  );

  const abilityBar = game.special
    ? h(
        'div',
        { class: 'ability-bar', role: 'group', 'aria-label': t('battle.abilities') },
        h('span', { class: 'field-label' }, t('battle.abilities')),
        h(
          'div',
          { class: 'ability-buttons' },
          ABILITY_IDS.map((id) => {
            const button = h(
              'button',
              {
                class: 'btn btn-ability',
                type: 'button',
                'aria-pressed': 'false',
                title: t(`abilities.${me}.${id}.desc`),
                onClick: () => pickAbility(id),
              },
              h('span', { class: 'pixel' }, t(`abilities.${me}.${id}.name`)),
              h('small', null, t(`abilities.${me}.${id}.desc`)),
            );
            abilityButtons.set(id, button);
            return button;
          }),
        ),
        h('div', { class: 'ability-controls' }, abilityHint, dirButton, cancelButton),
      )
    : null;

  // ---- actions ---------------------------------------------------------

  function fire(x, y) {
    if (!match.isMyTurn || ended) return;
    const action = ability ? { type: 'ability', id: ability.id, x, y, dir: ability.dir } : { type: 'fire', x, y };
    if (match.act(action)) pickAbility(null, { quiet: true });
  }

  function pickAbility(id, { quiet = false } = {}) {
    ability = id && ability?.id !== id && game.abilities[me].includes(id) ? { id, dir: 'h' } : null;
    if (!quiet) app.sfx.play('click');
    enemyBoard.clearPreview();
    render();
  }

  function turnAbility() {
    if (!ability) return;
    ability.dir = ability.dir === 'h' ? 'v' : 'h';
    app.sfx.play('click');
  }

  function previewAbility(x, y) {
    if (!ability || !match.isMyTurn) return;
    enemyBoard.preview(abilityCells(ability.id, x, y, ability.dir), true);
  }

  function setView(next) {
    view = next;
    layout.dataset.view = next;
    tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.view === next)));
  }

  // ---- drawing -----------------------------------------------------------

  const marksFor = (attacker) => targetView(game, attacker).map((c) => (c === 'unknown' ? null : c));

  function render() {
    const enemyShips = game.boards[foe].ships
      .filter((s) => isSunk(game.boards[foe], s))
      .map((s) => ({ ...s, sunk: true }));
    const ownShips = game.boards[me].ships.map((s) => ({ ...s, sunk: isSunk(game.boards[me], s) }));
    const myTurn = match.isMyTurn && !ended;

    enemyBoard.render({ marks: marksFor(me), ships: enemyShips, spy: powers.spyCells(), disabled: !myTurn });
    ownBoard.render({ marks: marksFor(foe), ships: ownShips, own: true });
    enemyFleet.update({
      sunk: new Set(
        match
          .fleet(foe)
          .filter((s) => s.sunk)
          .map((s) => s.id),
      ),
    });
    ownFleet.update({
      sunk: new Set(
        match
          .fleet(me)
          .filter((s) => s.sunk)
          .map((s) => s.id),
      ),
    });

    banner.hidden = ended;
    banner.dataset.turn = myTurn ? 'me' : 'foe';
    banner.textContent = myTurn ? t('battle.yourTurn') : t('battle.theirTurn', { name: upper(match.nameOf(foe)) });

    for (const [id, button] of abilityButtons) {
      const left = game.abilities[me].includes(id);
      button.disabled = !left || !myTurn;
      button.classList.toggle('is-used', !left);
      button.setAttribute('aria-pressed', String(ability?.id === id));
    }
    if (abilityBar) {
      dirButton.hidden = !ability || ability.id === 'barrage';
      cancelButton.hidden = !ability;
      abilityHint.textContent = ability
        ? t('battle.pickTarget', { ability: t(`abilities.${me}.${ability.id}.name`) })
        : '';
    }
  }

  // ---- outcomes ----------------------------------------------------------

  async function animate(outcome) {
    const attackerIsMe = outcome.side === me;
    const target = attackerIsMe ? enemyBoard : ownBoard;
    const defender = attackerIsMe ? foe : me;

    // one shot, one sound: a mortar landing on nine cells still makes one thud.
    if (outcome.shots.length) {
      const worst = outcome.sunk.length ? 'sink' : outcome.shots.some((s) => s.result === 'hit') ? 'hit' : 'splash';
      app.sfx.play('cannon');
      setTimeout(() => app.sfx.play(worst), IMPACT_DELAY);
    }
    outcome.shots.forEach((shot, i) => {
      setTimeout(
        () => target.effect(shot.x, shot.y, shot.result === 'miss' ? 'splash' : shot.result),
        IMPACT_DELAY + i * SHOT_STAGGER,
      );
    });
    // losing the flagship, or all ships but one, stops the show for a moment;
    // the sinking tune and the banter wait until the alarm has had its say.
    const mine = ++moveCount;
    const cry = alarm(game, outcome);
    const alarmDone = cry ? wait(IMPACT_DELAY + 150).then(() => bigAlarm.show(cry)) : null;
    // the side that sank the ship gets its own little tune
    if (outcome.sunk.length && !outcome.winner) {
      setTimeout(
        () => app.sfx.play(outcome.side === 'blue' ? 'ottomanSink' : 'habsburgSink'),
        IMPACT_DELAY + (cry ? 1700 : 250),
      );
    }

    for (const id of outcome.sunk) {
      app.toast(t('battle.sunk', { ship: shipTitle(defender, id) }), { tone: attackerIsMe ? 'good' : 'bad' });
    }

    if (outcome.intel) {
      const { dir, index, count } = outcome.intel;
      const line = t(dir === 'h' ? 'battle.row' : 'battle.col', {
        n: dir === 'h' ? index + 1 : coordName(index, 0)[0],
      });
      app.sfx.play('scout');
      if (attackerIsMe) {
        enemyBoard.tagLine(dir, index, String(count));
        app.toast(t('battle.scoutReport', { line, count }), { tone: 'good', duration: 4000 });
      } else {
        app.toast(`${t(`abilities.${foe}.scout.name`)}: ${line}`, { tone: 'bad' });
      }
    }

    const exchange = react(game, outcome, powers.extraLine);
    if (exchange.length && alarmDone) alarmDone.then(() => mine === moveCount && rivals.play(exchange));
    else if (exchange.length) rivals.play(exchange);

    if (outcome.winner) {
      ended = true;
      render();
      await wait(1800);
      if (!gone) app.go('outro');
      return;
    }

    if (!outcome.keepsTurn) {
      await wait(attackerIsMe ? 900 : 700);
      if (ended || gone) return;
      setView(match.isMyTurn ? 'enemy' : 'own');
      if (match.isMyTurn) {
        app.sfx.play('turn');
        enemyBoard.focus();
      }
    }
  }

  cleanups.push(
    match.on('outcome', (outcome) => {
      render();
      animate(outcome);
    }),
    match.on('change', render),
    match.on('error', () => app.toast(t('net.lost'), { tone: 'bad' })),
  );

  function onKey(e) {
    if (e.key === 'Escape' && ability) pickAbility(null);
    if ((e.key === 'r' || e.key === 'R') && ability) turnAbility();
  }
  document.addEventListener('keydown', onKey);
  cleanups.push(() => document.removeEventListener('keydown', onKey));

  root.append(
    h(
      'section',
      { class: 'screen battle-screen' },
      h('h1', { class: 'visually-hidden' }, t('app.title')),
      h('div', { class: 'battle-top' }, banner, leaveButton),
      rivals.el,
      h('div', { class: 'tabs', role: 'tablist' }, tabs),
      layout,
      abilityBar,
      bigAlarm.el,
    ),
  );

  cleanups.push(fitBoards([...layout.querySelectorAll('.board-wrap')]));
  app.setSide(me);
  setView(match.isMyTurn ? 'enemy' : 'own');
  render();
  match.start();
  if (match.isMyTurn) enemyBoard.focus();

  return () => cleanups.forEach((fn) => fn());
}
