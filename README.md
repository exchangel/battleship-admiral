# battleship admiral

![A battle in Battleship Admiral](docs/cover.png)

Battleship in the Mediterranean of 1538. You sail for Barbaros Hayreddin Pasha
or for Andrea Doria, and the two insult each other while you shoot. Play the
computer or a friend.

**Play it:** https://exchangel.github.io/battleship-admiral/

| | |
| --- | --- |
| **What it is for** | A game for two on two phones, or alone against the computer |
| **Made with** | Plain JavaScript without a build step, WebRTC with PeerJS, Web Audio, Node test runner |
| **How it works** | The rules know nothing about the screen. The hard computer player counts for every cell how many ship positions still fit what it has seen, and shoots at the highest number. It never sees more than a person would. Ships, faces and music are made in code |
| **Hardest part** | Keeping two browsers the same without a game server. They only send moves and both play the same game with them. If one reloads, the longer list of moves wins |
| **Tests** | Two sessions play a whole online match against each other and must end with the same game. The computer plays 30 games per level, and a harder level has to need fewer shots. Run on every push |
| **Status** | Finished and online. Turkish, English and German |

## What it does

- Three levels against the computer
- Online matches with a friend: share a code or a link, no account needed
- Normal rules, or special rules with an area shot, a chain shot and a scout
- Works on phones and computers, also with the keyboard

## Run it

You need Node 20 or newer. There is nothing to install or build.

```sh
npm start   # http://localhost:8080
npm test
```

## Where things are

- `src/core` the rules and the computer player
- `src/ui` the screens
- `src/art` the pixel art, drawn in code
- `src/i18n` the texts

More in [docs/how-it-works.md](docs/how-it-works.md).

## Credits

- Fonts: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans),
  [Familjen Grotesk](https://github.com/Familjen/Familjen-Grotesk) and
  [DM Mono](https://github.com/googlefonts/dm-mono), all SIL Open Font License
- Online play: [PeerJS](https://github.com/peers/peerjs), MIT
- Tunes, a few bars each, arranged in code:
  - Ottoman side: Plevne March, Ceddin Deden, Hücum March, Üsküdar'a Gider İken,
    Bir Fırtına Tuttu Bizi
  - Spanish side: Guárdame las vacas, La Folía, Les Folies d'Espagne (Marais),
    Canarios and Españoletas (Sanz), Marcha Real

## License

[MIT](LICENSE)
