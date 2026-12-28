# battleship admiral

![A battle in Battleship Admiral](docs/cover.png)

Battleship in the Mediterranean of 1538. You sail for Barbaros Hayreddin Pasha
or for Andrea Doria, and the two insult each other while you shoot. Play the
computer or a friend.

**Play it:** https://exchangel.github.io/battleship-admiral/

## What it does

- Three levels against the computer
- Online matches with a friend: share a code or a link, no account needed
- Normal rules, or special rules with an area shot, a chain shot and a scout
- Turkish, English and German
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
