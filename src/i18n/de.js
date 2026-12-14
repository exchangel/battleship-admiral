// German. Ottoman sea terms are kept and glossed, Spanish and Italian
// battle cries stay in the original with a short translation in brackets.
export default {
  app: {
    title: 'Admiral versenkt',
    tagline: 'Der Feldzug von Preveza · 1538',
  },

  common: {
    continue: 'Weiter',
    skip: 'Überspringen',
    tapToContinue: 'Tippen zum Fortfahren',
    menu: 'Hauptmenü',
    back: 'Zurück',
    sound: 'Ton',
    language: 'Sprache',
    yes: 'Ja',
    no: 'Nein',
  },

  title: {
    nameLabel: 'Dein Kapitänsname',
    namePlaceholder: 'Name eingeben',
    nameMissing: 'Erst deinen Namen, Kapitän!',
    newGame: 'Neuer Feldzug',
    resume: 'Letzte Schlacht fortsetzen',
  },

  lobby: {
    heading: 'Flotte vorbereiten',
    opponent: 'Gegner',
    vsBot: 'Computer',
    vsFriend: 'Freund (online)',
    difficulty: 'Schwierigkeit',
    easy: 'Leicht',
    normal: 'Normal',
    hard: 'Schwer',
    rules: 'Regeln',
    normalMode: 'Normaler Modus',
    normalModeDesc: 'Klassische Schüsse. Wer trifft, schießt noch einmal.',
    specialMode: 'Spezialmodus',
    specialModeDesc: 'Jede Seite hat pro Partie einen Flächenschuss, einen Kettenschuss und eine Erkundung.',
    start: 'Yelkenler fora! (Segel setzen!)',
    host: 'Raum erstellen',
    join: 'Raum beitreten',
    codeLabel: 'Raumcode',
    joinGo: 'Beitreten',
    shareHint: 'Schick deinem Freund diesen Code oder Link.',
    copyLink: 'Link kopieren',
    copied: 'Kopiert!',
    waitingFriend: 'Warte auf deinen Freund…',
    connecting: 'Verbinde…',
    friendJoined: '{name} ist beigetreten!',
    hostChooses: 'Der Gastgeber wählt die Regeln.',
    failed: 'Keine Verbindung. Prüfe den Code oder spiel gegen den Computer.',
    badCode: 'Raumcodes haben 5 Zeichen.',
  },

  draw: {
    heading: 'Das Los wird gezogen…',
    blue: 'Du segelst unter osmanischer Flagge, als Levend von Barbaros Hayreddin Pascha!',
    red: 'Du segelst unter habsburgischer Flagge, in Andrea Dorias Mannschaft!',
    first: 'Erster Schuss: {name}',
  },

  placement: {
    heading: 'Flotte aufstellen',
    hint: 'Wähle ein Schiff und tippe auf sein Ziel. Ein gesetztes Schiff dreht sich beim Antippen und lässt sich verschieben.',
    rotate: 'Drehen',
    random: 'Zufällig',
    clear: 'Leeren',
    ready: 'Bereit!',
    waiting: '{name} stellt die Flotte auf…',
    horizontal: 'waagerecht',
    vertical: 'senkrecht',
    cantPlace: 'Da passt es nicht hin!',
  },

  battle: {
    yourTurn: 'DU BIST DRAN',
    theirTurn: '{name} ZIELT',
    enemyWaters: 'Feindliche Gewässer',
    ourWaters: 'Unsere Gewässer',
    fleet: 'Flotte',
    abilities: 'Spezialschüsse',
    used: 'verbraucht',
    cancel: 'Abbrechen',
    turnDir: 'Drehen',
    pickTarget: '{ability}: Ziel wählen',
    scoutReport: '{line}: {count} Schiffsteile',
    row: 'Zeile {n}',
    col: 'Spalte {n}',
    sunk: '{ship} ist gesunken!',
    cellUnknown: '{coord}',
    cellMiss: '{coord}, Fehlschuss',
    cellHit: '{coord}, Treffer',
    cellSunk: '{coord}, versenkt',
    cellShip: '{coord}, unser Schiff',
    leave: 'Schlacht verlassen',
    leaveConfirm: 'Willst du die Schlacht wirklich verlassen?',
  },

  outro: {
    victory: 'SIEG!',
    defeat: 'NIEDERLAGE',
    stats: '{shots} Schüsse · {hits} Treffer · {accuracy} % Trefferquote',
    rematch: 'Revanche',
    rematchWaiting: 'Warte auf deinen Gegner…',
    rematchOffered: '{name} will eine Revanche!',
  },

  net: {
    lost: 'Verbindung verloren. Verbinde neu…',
    back: 'Verbindung wieder da!',
    left: 'Dein Gegner hat das Meer verlassen.',
  },

  sides: {
    blue: {
      fleet: 'Osmanische Flotte',
      commander: 'Barbaros Hayreddin Pascha',
      short: 'Barbaros',
      crew: 'Levend',
    },
    red: {
      fleet: 'Habsburgische Flotte',
      commander: 'Andrea Doria',
      short: 'Doria',
      crew: 'Spanischer Matrose',
    },
  },

  ships: {
    blue: {
      flagship: { type: 'Baştarda · kaiserliche Flaggschiff-Galeere', gloss: 'Siegesturm' },
      heavy: { type: 'Mavna · Galeasse', gloss: 'Tiger des Meeres' },
      galley: { type: 'Kadırga · Kriegsgaleere', gloss: 'Falke des Meeres' },
      galliot: { type: 'Kalyata · Galiote', gloss: 'Seedrache' },
      light: { type: 'Kırlangıç · Schwalbe, leichte Galeere', gloss: 'Göttliche Hilfe' },
    },
    red: {
      flagship: { type: 'Galeón · Galeone', gloss: 'Heiliger Matthäus' },
      heavy: { type: 'Galera Real · königliche Flaggschiff-Galeere', gloss: 'Die Königliche' },
      galley: { type: 'Galeaza · Galeasse', gloss: 'Das Flaggschiff' },
      galliot: { type: 'Galera · Kriegsgaleere', gloss: 'Heiliger Jakobus' },
      light: { type: 'Bergantín · Brigantine', gloss: 'Blitz' },
    },
  },

  abilities: {
    blue: {
      barrage: { name: 'Humbara', desc: 'Mörsergranate der Bombardiere: trifft ein 3×3-Feld.' },
      chain: { name: 'Zincirli Gülle', desc: 'Kettenkugel, die Masten fällt: 3 Felder in einer Reihe.' },
      scout: { name: 'Casus Kayığı', desc: 'Spähboot: verrät, wie viele Schiffsteile in einer Zeile oder Spalte liegen.' },
    },
    red: {
      barrage: { name: 'Mortero', desc: 'Mörser: trifft ein 3×3-Feld.' },
      chain: { name: 'Palanqueta', desc: 'Stangenkugel: 3 Felder in einer Reihe.' },
      scout: { name: 'Escampavía', desc: 'Spähboot: verrät, wie viele Schiffsteile in einer Zeile oder Spalte liegen.' },
    },
  },

  lines: {
    blue: {
      hit: [
        'İsabet bre! (Treffer, bei Gott!) Mitten in die Bordwand!',
        'Haydi bre, meine Levends! Noch einmal! Man muss das Eisen schmieden, solange es heiß ist!',
        'Das Deck der Ungläubigen ist Kleinholz!',
        { crew: true, text: 'Getroffen, Reis! Lasst sie nicht alarga gehen! (entkommen!)' },
      ],
      sink: [
        'Versenkt! Grüßt Doria von uns, und die Fische gleich mit!',
        'Noch eins auf den Grund des Mittelmeers. Der Nächste!',
        'Der Rumpf der Ungläubigen ist in vierzig Stücke zerbrochen! Haydi bre!',
        { crew: true, text: 'Sie hat die Flagge gestrichen, Reis! Ihr Banner schwimmt!' },
      ],
      missStreak: [
        'Topçubaşı! (Oberkanonier!) Fütterst du die Fische mit unseren Kugeln?',
        'So füttern wir noch jeden Fisch im Mittelmeer!',
        'Mach die Augen auf, Mann! Der Feind ist dort, das Meer ist hier!',
        'Setzt den Oberkanonier im nächsten Hafen an Land!',
      ],
      gotHit: [
        'Verwundet, aber nicht versenkt! Ruder ins Wasser!',
        'Kalfaterer! Stopft die Löcher, schnell!',
        'Wie hat uns der Ungläubige entdeckt? Feuer erwidern!',
      ],
      gotSunk: [
        'Wir haben eine Galeere verloren… Sie wird gerächt!',
        'Der Ungläubige wird dafür bezahlen! Bezahlen!',
        'Sie haben sie versenkt! Aber Barbaros’ Flotte geht nie aus!',
      ],
      enemyMissStreak: [
        'Hah! Dorias Kanoniere verprügeln das Meer!',
        'Sie verschwenden Kugeln! Karls Schatzkammer wird leer!',
        'Der Ungläubige schielt, und sein Visier ist blind!',
        'Doria, hast du deine Brille in Genua vergessen?',
      ],
      win: [
        'Hisst das Banner! Das Mittelmeer ist jetzt ein türkischer See!',
        'Preveza gehört wieder uns! Salutschüsse!',
        'Wer das Meer beherrscht, beherrscht die Welt! Auf nach Istanbul mit der Siegesnachricht!',
      ],
      lose: [
        'Zur Tersane! (Zur Werft!) In einem Winter bauen wir eine neue Flotte!',
        'Heute war der Wind nicht mit uns. Aber Barbaros kehrt zurück!',
        'Schiffe gehen, Levends bleiben. Das ist nicht vorbei, Doria!',
      ],
      ability: {
        barrage: ['Humbaracılar! (Bombardiere!) Feuert die Mörser, lasst Eisen regnen!'],
        chain: ['Kettenkugeln laden! Wir mähen ihre Masten nieder!'],
        scout: ['Schickt das Spähboot! Findet heraus, wo sich der Ungläubige versteckt!'],
      },
    },

    red: {
      hit: [
        'Colpito! (Getroffen!) Der heilige Georg ist mit uns!',
        { crew: true, text: '¡Tocado! (Treffer!) ¡Otra vez! (Noch mal!)' },
        'Zündet Barbarossas Bart an! Weiterfeuern!',
      ],
      sink: [
        'Affondato! (Versenkt!) Noch eine türkische Galeere für die Fische!',
        { crew: true, text: '¡Hundido, por todos los santos! (Versenkt, bei allen Heiligen!)' },
        'Perro turco! (Türkenhund!) Kannst du wenigstens schwimmen?',
      ],
      missStreak: [
        'Maledizione! (Verdammt!) Sind diese Kanoniere blind?',
        { crew: true, text: '¡Ay, Dios mío! (Ach du lieber Gott!) Wir beschießen das Meer!' },
        'Mit so viel Pulver hätten wir Barcelona erleuchten können!',
      ],
      gotHit: [
        'Mamma mia! (Du lieber Himmel!) Ein Loch im Rumpf!',
        { crew: true, text: '¡Agua en la bodega! (Wasser im Laderaum!)' },
        'Von wo zielt dieser Korsar bloß?',
      ],
      gotSunk: [
        'Per San Giorgio! (Beim heiligen Georg!) Der Kaiser darf davon nichts erfahren!',
        { crew: true, text: '¡Madre de Dios! (Mutter Gottes!) ¡Nos hundimos! (Wir sinken!)' },
        'Das Schiff hat der Papst bezahlt, infiel! (Ungläubiger!)',
      ],
      enemyMissStreak: [
        'Ha! Gehen Barbarossas Kanoniere angeln?',
        { crew: true, text: '¡Olé! ¡Agua otra vez! (Wieder Wasser!)' },
        'Rotbart hat die Augen zu, infiel! (Ungläubiger!)',
      ],
      win: [
        'Vittoria! (Sieg!) Das Mittelmeer gehört der Christenheit!',
        { crew: true, text: '¡Victoria! ¡Santiago y cierra, España! (Sieg! Sankt Jakob, und drauf, Spanien!)' },
        'Meldet dem Kaiser: Barbarossa liegt auf dem Meeresgrund!',
      ],
      lose: [
        'Ritirata! (Rückzug!) Der Wind war nicht mit uns… schon wieder!',
        'Das ist keine Niederlage, sondern ein strategischer Rückzug! Rudert!',
        'Maledizione! Bei Preveza lief es genauso…',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! (Mörser, Feuer!) Soll der Himmel auf sie stürzen!' }],
        chain: ['Palanquetas laden! Brecht ihre Masten!'],
        scout: ['Schickt die Escampavía aus! Findet den Korsaren!'],
      },
    },
  },

  duels: [
    [
      { by: 'blue', text: 'Doria! Schon wieder du? Von deiner Flucht bei Preveza erzählt man noch in jeder Schenke.' },
      { by: 'red', text: 'Per San Giorgio! (Beim heiligen Georg!) Das war keine Flucht, das war ein strategischer Rückzug!' },
    ],
    [
      { by: 'red', text: 'Kaiser Karl lässt grüßen, Barbarossa!' },
      { by: 'blue', text: 'Gruß erhalten. Meine Antwort kommt per Kanonenkugel. Kanoniere, bereit!' },
    ],
    [
      { by: 'blue', text: 'Wer das Meer beherrscht, beherrscht die Welt. Heute herrscht das Meer für uns, Ungläubiger!' },
      { by: 'red', text: 'Dieses Meer gehört dem heiligen Georg, Korsar!' },
    ],
    [
      { by: 'red', text: 'Hinter mir stehen der Papst, Venedig und Spanien, infiel! (Ungläubiger!)' },
      { by: 'blue', text: 'Viele sind gut, Doria. Auf der Flucht trampelt ihr euch gegenseitig nieder!' },
    ],
    [
      { by: 'blue', text: 'Zähl deine Schiffe, Doria. Bis zur Nacht ist die Hälfte weg!' },
      { by: 'red', text: 'Maledizione! (Verflucht!) Deine Galeeren werden Fischfutter, perro turco! (Türkenhund!)' },
    ],
    [
      { by: 'red', text: 'Heute stelle ich deinen roten Bart auf dem Platz von Genua aus!' },
      { by: 'blue', text: 'Dieser Bart hat schon viele Flotten versenkt, Alter. Deine ist die nächste!' },
    ],
    [
      { by: 'blue', text: 'Haydi bre, meine Levends! Vira demir! (Anker lichten!) Yelkenler fora! (Segel setzen!)' },
      { by: 'red', crew: true, text: '¡Santiago y cierra, España! (Sankt Jakob, und drauf, Spanien!)' },
    ],
    [
      { by: 'red', text: 'Der Wind ist mit uns, Korsar!' },
      { by: 'blue', text: 'Der Wind dreht sich, Doria. Ich nicht!' },
    ],
    [
      { by: 'blue', text: 'Ich kam aus Algier und segle heim nach Istanbul. Dich versenke ich unterwegs!' },
      { by: 'red', text: 'Mamma mia! (Du lieber Himmel!) Hört dieser Türke nie auf zu reden?' },
    ],
    [
      { by: 'red', crew: true, text: '¡Por Dios y por el Rey! (Für Gott und den König!) ¡Fuego! (Feuer!)' },
      { by: 'blue', text: 'Weder deine Kanonen noch dein König halten unseren Kugeln stand. Feuer!' },
    ],
  ],

  // Lines for special captains (see data/profiles.js), by roast id and moment:
  // intro, hit, miss, sink, gotSunk, win, lose. {name} is the player's name.
  // A plain string is said by Barbaros, { by: 'red', text } by Doria.
  roasts: {},
};
