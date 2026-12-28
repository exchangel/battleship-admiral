# how it works

```
src/core/       board, rules, special shots, bot. no dom, fully tested
src/match/      a match: one game plus whoever is on the other side
src/opponents/  the computer opponent
src/net/        online play: messages, connection, session
src/story/      what the commanders say, extras for some names
src/audio/      sounds and tunes, all made in code
src/art/        pixel art drawn in code (ships, portraits, scenery)
src/i18n/       turkish, english and german texts
src/ui/         screens, components and cut scenes
css/            theme.css is the look shared with my other projects,
                tokens.css has the game's own colours
```

The battle screen does not know if it is facing the computer or a person. Both
offer the same small set of functions, see the top of `src/match/match.js`.

## Online play

Two browsers talk directly to each other over WebRTC, with
[PeerJS](https://peerjs.com). The free PeerJS server only introduces them. On
some mobile networks a direct connection is not possible. Playing the computer
still works there.

If one of you reloads the page, the match goes on where it was.

## Texts

Everything the commanders say is in `src/i18n/<language>.js` under `lines` and
`duels`. A new key has to go into all three files, a test checks that. The line
is picked from the match seed and the move number, so both players see the same
one.

## Extras for some names

Some player names get a badge and are teased by the commanders. The names are
stored only as hashes in `src/data/profiles.js`. To add one:

```sh
node scripts/add-profile.js "Name" roast:some-id badge:anchor
```

Then put the lines under `roasts.some-id` in the language files.
