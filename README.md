# Battleship Admiral

*Amiral Battı · Schiffe versenken* — Preveza, 1538

Battleship, but it's 1538 and the Mediterranean is up for grabs. One side is the
Ottoman fleet under Barbaros Hayreddin Pasha, the other is the Habsburg–Spanish
fleet under Andrea Doria. Which one you get is decided by drawing lots at the
start of every match.

**Play:** https://exchangel.github.io/battleship-admiral/

- Play the computer (easy / normal / hard) or a friend online with a room code
- Classic 10×10 board, fleet of 5-4-3-3-2, a hit lets you fire again
- Special mode: one mortar shot (3×3), one chain shot (3 in a row) and one
  scout boat (counts ship cells in a row or column) per side
- Turkish, English and German; the commanders trade insults in their own
  style, and each side has its own short tunes for a sinking and a win
- Lose your flagship, or all but one ship, and your commander lets the whole
  screen know
- Works on phones and desktops, playable with the keyboard

## Running it locally

There is no build step and nothing to install. Any static file server works;
there is a small one included:

```sh
npm start        # http://localhost:8080
npm test
```

Node 20 or newer is enough for both.

## How it's put together

```
src/core/       board, rules, special shots, bot — no DOM, fully tested
src/match/      a match: one game plus whoever is on the other side
src/opponents/  the bot opponent
src/net/        online play: wire protocol, peer link, session
src/story/      commanders' lines and named-captain extras
src/audio/      sound effects and the two sides' tunes, all synthesised
src/art/        pixel art drawn in code (ships, portraits, scenery)
src/i18n/       tr / en / de texts
src/ui/         screens, components and cut scenes
```

The battle screen doesn't know whether it's facing the bot or a person: both
implement the same small opponent interface, so changes to one mode don't leak
into the other.

### Online play

Matches are peer-to-peer over WebRTC using [PeerJS](https://peerjs.com). The free
PeerJS cloud server only introduces the two browsers; moves go directly between
them. On some mobile networks a direct connection can't be made — playing the
computer still works there.

### Texts and commanders

Every line the commanders say lives in `src/i18n/<lang>.js` under `lines` and
`duels`. Each side talks the way its own sailors would in every language: short
cries stay in their own tongue (*Bismillah*, *Haydi bre*, *Mamma mia*,
*¡Madre de Dios!*) and the rest of the line carries the meaning, so nothing is
translated in brackets. What a commander says is drawn from the match seed and
the move number, which is why both players online see the same exchange. When
adding a key, add it to all three files — `tests/i18n.test.js` will complain
otherwise.

### Named captains

Some player names come with extras (a badge, being teased by the commanders,
and a couple of things that stay secret). Names are stored only as hashes in
`src/data/profiles.js`. To add one:

```sh
node scripts/add-profile.js "Name" roast:some-id badge:anchor
```

and put the teasing lines under `roasts.some-id` in the locale files.

## Credits

- Font: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans), SIL Open Font License (`fonts/OFL.txt`)
- [PeerJS](https://github.com/peers/peerjs), MIT (`vendor/peerjs.LICENSE`)
- Traditional tunes, a few bars each, arranged in code:
  - Ottoman side: the Plevne March (1877), *Ceddin Deden*, the Hücum March,
    *Üsküdar'a Gider İken* and *Bir Fırtına Tuttu Bizi*
  - Spanish side: the grounds *Guárdame las vacas* and *La Folía*, Marin
    Marais' *Les Folies d'Espagne* (1701), Gaspar Sanz's *Canarios* and
    *Españoletas* (1674) and the *Marcha Real*

## License

MIT
