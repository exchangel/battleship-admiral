// german. short cries stay in their own language (bismillah, haydi bre,
// mamma mia, ¡madre de dios!); the rest of the line carries the meaning, so
// nothing needs a translation in brackets.
export default {
  app: {
    // the name stays english everywhere; localTitle is shown small underneath
    title: 'Battleship Admiral',
    localTitle: 'Schiffe versenken',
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
    start: 'Segel setzen!',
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
      scout: {
        name: 'Casus Kayığı',
        desc: 'Spähboot: verrät, wie viele Schiffsteile in einer Zeile oder Spalte liegen.',
      },
    },
    red: {
      barrage: { name: 'Mortero', desc: 'Mörser: trifft ein 3×3-Feld.' },
      chain: { name: 'Palanqueta', desc: 'Stangenkugel: 3 Felder in einer Reihe.' },
      scout: {
        name: 'Escampavía',
        desc: 'Spähboot: verrät, wie viele Schiffsteile in einer Zeile oder Spalte liegen.',
      },
    },
  },

  // event lines from the speaker's point of view. a plain string is said by the
  // commander; { crew: true, text } by a sailor of the same side.
  lines: {
    blue: {
      hit: [
        'Bismillah! GENAU in die Bordwand!',
        'Haydi bre, Männer, NOCH EINMAL! Das Eisen schmieden, solange es heiß ist.',
        'Vay vay vay! Das Deck der Ungläubigen ist Kleinholz!',
        { crew: true, text: 'Getroffen, Reis, GETROFFEN! Noch einen!' },
      ],
      sink: [
        'VERSENKT! Grüßt Doria von uns, und die Fische gleich mit.',
        'Oh be! Wieder eines auf dem Meeresgrund. Der Nächste!',
        'Maşallah! Ihr Rumpf ist in VIERZIG Stücken.',
        { crew: true, text: 'Sie sinkt, Reis! Ihre Flagge treibt im Wasser, hey hey!' },
      ],
      missStreak: [
        'Üf! Bre, Stückmeister, fütterst du die Fische mit unseren Kugeln?',
        'Of of… So machen wir noch JEDEN Fisch im Meer satt!',
        'Mach die Augen auf, bre! Der Feind ist DORT, das Meer ist hier.',
      ],
      gotHit: [
        'Aman! Verwundet, nicht versenkt! Ruder ins Wasser!',
        'Kalfaterer! Stopft die Löcher, SCHNELL!',
        { crew: true, text: 'Ya Allah! Wasser im Laderaum, Reis!' },
      ],
      gotSunk: [
        'Eyvah! Eine Galeere verloren… Das werden sie büßen!',
        'Der Ungläubige WIRD DAFÜR ZAHLEN, mit Zinsen!',
        'Verflucht, sie haben sie versenkt! Aber Barbaros gehen die Schiffe nie aus.',
      ],
      enemyMissStreak: [
        'Hah! Dorias Kanoniere verprügeln das Meer.',
        'Ha ha! Sie verschwenden ihre Kugeln. Die Schatzkammer des Kaisers wird leer!',
        'Doria, hast du deine Brille in Genua vergessen?',
      ],
      // said big, in capitals, in the middle of the screen: our flagship is
      // gone, or only one ship is left.
      flagshipLost: [
        'Die Burc-u Zafer ist versenkt! Verflucht sollen sie sein!',
        'Eyvah eyvah! Unser Flaggschiff ist weg!',
        'Aman Allahım! Die Burc-u Zafer! Dafür wird jemand bezahlen!',
        { crew: true, text: 'Reis! Die Bastarda sinkt! Ya Allah!' },
      ],
      lastShip: [
        'Nur noch ein Schiff! Verflucht, haltet durch, bre!',
        'Eyvah! Kämpft bis zum letzten Mann!',
        'Ein Schiff ist uns geblieben! Bismillah, bis zum Ende!',
        { crew: true, text: 'Reis, nur wir sind noch übrig! Aman Allahım!' },
      ],
      win: [
        'Hisst die Flagge! Das Mittelmeer ist JETZT ein türkischer See!',
        'Allahu akbar! Preveza gehört wieder uns! Salut feuern!',
        'Wer das Meer beherrscht, beherrscht die Welt! Bringt Istanbul die frohe Botschaft.',
      ],
      lose: [
        'Üf… Ins Arsenal! In einem Winter bauen wir eine neue Flotte.',
        'Heute war der Wind nicht mit uns. Aber Barbaros KOMMT WIEDER!',
        'Schiffe gehen, Männer bleiben. Die Rechnung ist offen, Doria!',
      ],
      ability: {
        barrage: ['Bombardiere, FEUER! Lasst Kugeln vom Himmel regnen!'],
        chain: ['Kettenkugeln laden! Wir MÄHEN ihre Masten um!'],
        scout: ['Schickt das Spähboot! Findet, wo sich der Ungläubige versteckt.'],
      },
    },

    red: {
      hit: [
        'Colpito! Der heilige Georg ist mit uns!',
        { crew: true, text: '¡Tocado! Noch einmal, NOCH EINMAL!' },
        'Ha! Soll Barbarossas Bart Feuer fangen! Weiter feuern!',
      ],
      sink: [
        'Affondato! Noch eine türkische Galeere für die FISCHE.',
        { crew: true, text: '¡Hundido, por todos los santos! Sie ist weg!' },
        'Kannst du wenigstens schwimmen, türkischer Hund?',
      ],
      missStreak: [
        'Maledizione! Sind diese Kanoniere BLIND?',
        { crew: true, text: '¡Ay, Dios mío! Wir schießen aufs Wasser!' },
        'Uffa! Mit so viel Pulver hätten wir Barcelona erleuchten können!',
      ],
      gotHit: [
        'Mamma mia! Ein LOCH im Rumpf!',
        { crew: true, text: '¡Agua! Wasser im Laderaum!' },
        'Ahi! Von wo zielt dieser Pirat bloß?',
      ],
      gotSunk: [
        'Per San Giorgio! Das darf der Kaiser NICHT erfahren.',
        { crew: true, text: '¡Madre de Dios! Wir sinken!' },
        'Das Schiff hat der Papst bezahlt, du Ungläubiger!',
      ],
      enemyMissStreak: [
        'Ha ha! Gehen Barbarossas Kanoniere fischen?',
        { crew: true, text: '¡Olé! Wieder nur Wasser!' },
        'Rotbart hat wohl die Augen zu!',
      ],
      flagshipLost: [
        'Die San Mateo ist gesunken! Maledizione!',
        'No, no, no! Die San Mateo! Der Kaiser lässt mich köpfen!',
        'Mamma mia! Sie haben unser Flaggschiff versenkt!',
        { crew: true, text: '¡Madre de Dios! Die San Mateo sinkt!' },
      ],
      lastShip: [
        'Nur noch ein Schiff! Per San Giorgio, haltet durch!',
        'Maledizione! Mit EINEM Schiff soll ich Barbarossa schlagen?',
        'Aiuto! Ein Schiff ist uns geblieben, Ruder ins Wasser!',
        { crew: true, text: '¡Ay, ay, ay! Nur wir sind noch übrig!' },
      ],
      win: [
        'Vittoria! Das Meer gehört der Christenheit!',
        { crew: true, text: '¡Santiago y cierra, España! Der Sieg ist unser!' },
        'Meldet dem Kaiser: Barbarossa liegt auf dem MEERESGRUND!',
      ],
      lose: [
        'Ritirata! Der Wind war gegen uns… SCHON WIEDER.',
        'Das ist keine Niederlage, das ist ein strategischer Rückzug! Rudert!',
        'Uffa! Bei Preveza lief es genauso.',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! Lasst den Himmel auf sie stürzen!' }],
        chain: ['Palanquetas laden! BRECHT ihre Masten!'],
        scout: ['Schickt die Escampavía aus! Findet den Piraten.'],
      },
    },
  },

  // opening exchanges, one line each; one is picked before each battle.
  duels: [
    [
      { by: 'blue', text: 'Doria! Warst nicht du es, der die Laternen löschte und nachts davonschlich?' },
      { by: 'red', text: 'Per San Giorgio! Das war keine Flucht, das war ein strategischer Rückzug.' },
    ],
    [
      { by: 'red', text: 'Plus Ultra, Pirat! In den Ländern meines Kaisers geht die Sonne nie unter.' },
      { by: 'blue', text: 'Die Sonne vielleicht nicht, Alter. Aber deine Schiffe gehen unter!' },
    ],
    [
      { by: 'blue', text: 'Wer das Meer beherrscht, beherrscht die Welt. Heute herrschen wir, Ungläubiger!' },
      { by: 'red', text: 'Dieses Meer gehört dem heiligen Georg, Pirat!' },
    ],
    [
      { by: 'red', text: 'Bei Bougie haben wir deinem Bruder Oruç den Arm genommen, vergiss das nicht!' },
      { by: 'blue', text: 'Oruç nahm Algier mit einem Arm. Du brauchst beide nur zum Weglaufen!' },
    ],
    [
      { by: 'blue', text: 'Doria, wem dienst du heute? Gestern Frankreich, heute dem Kaiser!' },
      { by: 'red', text: 'Maledizione! Ich diene nur Genua, Pirat.' },
    ],
    [
      { by: 'red', text: 'Hast du vergessen, wie wir dir Tunis genommen haben, Barbarossa?' },
      { by: 'blue', text: 'Nein. Die Rechnung begleichen wir bei Preveza!' },
    ],
    [
      { by: 'red', text: 'Heute hänge ich diesen roten Bart auf dem Marktplatz von Genua auf!' },
      { by: 'blue', text: 'Dieser Bart hat viele Flotten versenkt. Deine ist die nächste, Alter!' },
    ],
    [
      { by: 'blue', text: 'Haydi bre, Männer! Anker lichten, Segel setzen!' },
      { by: 'red', crew: true, text: '¡Santiago y cierra, España! Angriff!' },
    ],
    [
      { by: 'red', text: 'Hinter mir stehen der Papst, Venedig und Spanien, Ungläubiger!' },
      { by: 'blue', text: 'Viele sind gut, Doria. Auf der Flucht trampelt ihr euch gegenseitig nieder!' },
    ],
    [
      { by: 'blue', text: 'Ich kam aus Algier und kehre nach Istanbul zurück. Unterwegs versenke ich dich!' },
      { by: 'red', text: 'Mamma mia! Hört dieser Türke nie auf zu reden?' },
    ],
  ],

  // lines for special captains (see data/profiles.js), by roast id and moment:
  // intro, hit, miss, sink, gotSunk, win, lose. {name} is the player's name.
  // a plain string is said by barbaros, { by: 'red', text } by doria.
  roasts: {
    // yozgatlı kızılbaş fadime, a sailor from landlocked yozgat (old bozok)
    // who brought a pot of arabaşı soup on board. "kızılbaş" means red-head,
    // after the red caps, which doria takes as a sign she is on his side.
    fadime: {
      intro: [
        'Wer ist das? Yozgatlı Kızılbaş Fadime? In Bozok gibt es kein Meer, Mädchen, wie bist du Seefahrerin geworden?',
        { by: 'red', text: 'Eine Kızılbaş? Ein Rotkopf gehört auf unsere Seite, Fadime! Rot ist unsere Farbe!' },
        'Fadime, du hast einen ganzen Topf Arabaşı-Suppe geladen, für die Kugeln ist kein Platz mehr!',
        {
          by: 'red',
          text: 'Mamma mia! Wie viele Tage bist du von Yozgat hergelaufen, Fadime? Hast du beim Anblick des Meeres geweint?',
        },
      ],
      hit: [
        'Vay! Fadime trifft! Das KLEBT an der Bordwand wie Arabaşı-Teig!',
        { by: 'red', text: 'Maledizione! Wo hat Kızılbaş Fadime zielen gelernt, im Kiefernwald von Yozgat?' },
      ],
      miss: [
        'Fadime, Mädchen, das ist das MEER, kein Acker in Yozgat!',
        { by: 'red', text: 'Ha ha! Fadime wirft Arabaşı-Teig statt Kugeln, und alles ist im Meer kalt geworden!' },
        'Üf, Fadime! In Bozok gibt es nicht mal einen See, woher sollst du das Meer kennen!',
      ],
      sink: [
        'Maşallah, Fadime! Ein Mädchen aus Yozgat versenkt erst das Schiff und isst dann ihre Arabaşı!',
        { by: 'red', text: 'Per San Giorgio! Mein Gesicht ist so ROT wie Kızılbaş Fadimes Mütze, vor lauter Scham!' },
      ],
      gotSunk: [
        'Eyvah, Fadime! Dein Schiff ist weg, und der Arabaşı-Topf gleich mit!',
        {
          by: 'red',
          text: 'Hah! Schwimm zurück nach Yozgat, Fadime. Ach nein, dort gibt es kein Meer, du musst laufen!',
        },
      ],
      win: [
        'Bravo, Yozgatlı Kızılbaş Fadime! Heute Abend ARABAŞI für alle!',
        {
          by: 'red',
          text: 'Mamma mia… Geschlagen von einer aus Yozgat, die nie das Meer gesehen hat. Sagt es nicht dem Kaiser!',
        },
      ],
      lose: [
        'Üf, Fadime… Geh heim nach Bozok, iss deine Arabaşı und lass uns das Meer.',
        { by: 'red', text: 'Ritirata, Fadime! Pack deine rote Mütze ein, der Weg nach Yozgat geht da lang!' },
      ],
    },
  },
};
