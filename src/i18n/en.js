// English. Ottoman sea terms are kept and glossed, Spanish and Italian
// battle cries stay in the original with a short translation in brackets.
export default {
  app: {
    title: 'Battleship Admiral',
    tagline: 'The Preveza Campaign · 1538',
  },

  common: {
    continue: 'Continue',
    skip: 'Skip',
    tapToContinue: 'Tap to continue',
    menu: 'Main menu',
    back: 'Back',
    sound: 'Sound',
    language: 'Language',
    yes: 'Yes',
    no: 'No',
  },

  title: {
    nameLabel: 'Your captain name',
    namePlaceholder: 'Enter your name',
    nameMissing: 'Tell us your name first, captain!',
    newGame: 'New campaign',
    resume: 'Resume last battle',
  },

  lobby: {
    heading: 'Prepare the fleet',
    opponent: 'Opponent',
    vsBot: 'Computer',
    vsFriend: 'Friend (online)',
    difficulty: 'Difficulty',
    easy: 'Easy',
    normal: 'Normal',
    hard: 'Hard',
    rules: 'Rules',
    normalMode: 'Normal mode',
    normalModeDesc: 'Classic shots. Score a hit and you fire again.',
    specialMode: 'Special mode',
    specialModeDesc: 'Each side gets one area shot, one chain shot and one scouting run per match.',
    start: 'Yelkenler fora! (Set sail!)',
    host: 'Create room',
    join: 'Join room',
    codeLabel: 'Room code',
    joinGo: 'Join',
    shareHint: 'Send this code or link to your friend.',
    copyLink: 'Copy link',
    copied: 'Copied!',
    waitingFriend: 'Waiting for your friend…',
    connecting: 'Connecting…',
    friendJoined: '{name} joined the room!',
    hostChooses: 'The host picks the rules.',
    failed: 'Could not connect. Check the code or play against the computer.',
    badCode: 'Room codes have 5 characters.',
  },

  draw: {
    heading: 'Drawing lots…',
    blue: 'You sail under the Ottoman banner, a levend of Barbaros Hayreddin Pasha!',
    red: 'You sail under the Habsburg banner, in Andrea Doria’s crew!',
    first: 'First shot: {name}',
  },

  placement: {
    heading: 'Deploy your fleet',
    hint: 'Pick a ship, then tap where it should go. Tap a placed ship to turn it, drag it to move it.',
    rotate: 'Rotate',
    random: 'Random',
    clear: 'Clear',
    ready: 'Ready!',
    waiting: '{name} is deploying…',
    horizontal: 'horizontal',
    vertical: 'vertical',
    cantPlace: 'It won’t fit there!',
  },

  battle: {
    yourTurn: 'YOUR TURN',
    theirTurn: '{name} IS TAKING AIM',
    enemyWaters: 'Enemy waters',
    ourWaters: 'Our waters',
    fleet: 'Fleet',
    abilities: 'Special shots',
    used: 'used',
    cancel: 'Cancel',
    turnDir: 'Turn',
    pickTarget: '{ability}: pick a target',
    scoutReport: '{line}: {count} ship parts',
    row: 'row {n}',
    col: 'column {n}',
    sunk: '{ship} has sunk!',
    cellUnknown: '{coord}',
    cellMiss: '{coord}, miss',
    cellHit: '{coord}, hit',
    cellSunk: '{coord}, sunk',
    cellShip: '{coord}, our ship',
    leave: 'Abandon battle',
    leaveConfirm: 'Do you really want to abandon the battle?',
  },

  outro: {
    victory: 'VICTORY!',
    defeat: 'DEFEAT',
    stats: '{shots} shots · {hits} hits · {accuracy}% accuracy',
    rematch: 'Rematch',
    rematchWaiting: 'Waiting for your opponent…',
    rematchOffered: '{name} wants a rematch!',
  },

  net: {
    lost: 'Connection lost. Reconnecting…',
    back: 'Connection restored!',
    left: 'Your opponent has left the sea.',
  },

  sides: {
    blue: {
      fleet: 'Ottoman Navy',
      commander: 'Barbaros Hayreddin Pasha',
      short: 'Barbaros',
      crew: 'Levend',
    },
    red: {
      fleet: 'Habsburg Navy',
      commander: 'Andrea Doria',
      short: 'Doria',
      crew: 'Spanish sailor',
    },
  },

  ships: {
    blue: {
      flagship: { type: 'Baştarda · imperial flagship galley', gloss: 'Tower of Victory' },
      heavy: { type: 'Mavna · galleass', gloss: 'Tiger of the Sea' },
      galley: { type: 'Kadırga · war galley', gloss: 'Falcon of the Sea' },
      galliot: { type: 'Kalyata · galliot', gloss: 'Sea Dragon' },
      light: { type: 'Kırlangıç · swallow, a light galley', gloss: 'Divine Aid' },
    },
    red: {
      flagship: { type: 'Galeón · galleon', gloss: 'Saint Matthew' },
      heavy: { type: 'Galera Real · royal flagship galley', gloss: 'The Royal' },
      galley: { type: 'Galeaza · galleass', gloss: 'The Flagship' },
      galliot: { type: 'Galera · war galley', gloss: 'Saint James' },
      light: { type: 'Bergantín · brigantine', gloss: 'Lightning' },
    },
  },

  abilities: {
    blue: {
      barrage: { name: 'Humbara', desc: 'The bombardiers’ mortar shell: pounds a 3×3 area.' },
      chain: { name: 'Zincirli Gülle', desc: 'Chain shot that tears down masts: 3 cells in a row.' },
      scout: { name: 'Casus Kayığı', desc: 'Spy boat: tells how many ship parts lie in a row or column.' },
    },
    red: {
      barrage: { name: 'Mortero', desc: 'Mortar: pounds a 3×3 area.' },
      chain: { name: 'Palanqueta', desc: 'Bar shot: 3 cells in a row.' },
      scout: { name: 'Escampavía', desc: 'Scout boat: tells how many ship parts lie in a row or column.' },
    },
  },

  lines: {
    blue: {
      hit: [
        'İsabet bre! (A hit, by God!) Right in her side!',
        'Haydi bre, my levends! Again! Strike while the iron is hot!',
        'The infidel’s deck is splinters!',
        { crew: true, text: 'We hit her, reis! Don’t let them get alarga! (away!)' },
      ],
      sink: [
        'Sunk! Send Doria our regards, along with the fish!',
        'Another one to the bottom of the Mediterranean. Next!',
        'The infidel’s hull is in forty pieces! Haydi bre!',
        { crew: true, text: 'She struck her colours, reis! Her flag is floating!' },
      ],
      missStreak: [
        'Topçubaşı! (Master gunner!) Are you feeding our shot to the fish?',
        'At this rate we’ll feed every fish in the Mediterranean!',
        'Open your eyes, man! The enemy is there, the sea is here!',
        'Put the master gunner ashore at the next port!',
      ],
      gotHit: [
        'Wounded, but not sunk! Oars in the water!',
        'Caulkers! Plug those holes, quickly!',
        'How did the infidel spot us? Fire back!',
      ],
      gotSunk: [
        'We lost a galley… She will be avenged!',
        'The infidel will pay for this! He will pay!',
        'They sank her! But Barbaros’ fleet never runs out!',
      ],
      enemyMissStreak: [
        'Hah! Doria’s gunners are beating the sea!',
        'Wasting shot! Charles’ treasury will run dry!',
        'The infidel squints and his gunsight is blind!',
        'Doria, did you leave your spectacles in Genoa?',
      ],
      win: [
        'Hoist the banner! The Mediterranean is a Turkish lake now!',
        'Preveza is ours again! Fire the salute!',
        'He who rules the sea rules the world! To Istanbul with the good news!',
      ],
      lose: [
        'To the tersane! (the shipyard!) We’ll build a new fleet in one winter!',
        'The wind was not with us today. But Barbaros will return!',
        'Ships go, levends stay. This isn’t over, Doria!',
      ],
      ability: {
        barrage: ['Humbaracılar! (Bombardiers!) Fire the mortars, let it rain iron!'],
        chain: ['Load the chain shot! We’ll mow down their masts!'],
        scout: ['Send the spy boat! Find out where the infidel hides!'],
      },
    },

    red: {
      hit: [
        'Colpito! (Hit!) Saint George is with us!',
        { crew: true, text: '¡Tocado! (Hit!) ¡Otra vez! (Again!)' },
        'Set Barbarossa’s beard on fire! Keep shooting!',
      ],
      sink: [
        'Affondato! (Sunk!) Another Turkish galley for the fish!',
        { crew: true, text: '¡Hundido, por todos los santos! (Sunk, by all the saints!)' },
        'Perro turco! (Turkish dog!) Can you at least swim?',
      ],
      missStreak: [
        'Maledizione! (Damn it!) Are these gunners blind?',
        { crew: true, text: '¡Ay, Dios mío! (Oh my God!) We are shooting the sea!' },
        'With this much powder we could have lit up Barcelona!',
      ],
      gotHit: [
        'Mamma mia! (Good heavens!) There’s a hole in the hull!',
        { crew: true, text: '¡Agua en la bodega! (Water in the hold!)' },
        'Where is this corsair aiming from?',
      ],
      gotSunk: [
        'Per San Giorgio! (By Saint George!) The Emperor must not hear of this!',
        { crew: true, text: '¡Madre de Dios! (Mother of God!) ¡Nos hundimos! (We’re sinking!)' },
        'That ship was paid for by the Pope, infiel! (infidel!)',
      ],
      enemyMissStreak: [
        'Ha! Are Barbarossa’s gunners going fishing?',
        { crew: true, text: '¡Olé! ¡Agua otra vez! (Water again!)' },
        'Red Beard has his eyes shut, infiel! (infidel!)',
      ],
      win: [
        'Vittoria! (Victory!) The Mediterranean belongs to Christendom!',
        { crew: true, text: '¡Victoria! ¡Santiago y cierra, España! (Victory! Saint James, and at them, Spain!)' },
        'Send word to the Emperor: Barbarossa is at the bottom of the sea!',
      ],
      lose: [
        'Ritirata! (Retreat!) The wind was not with us… again!',
        'This is no defeat, it is a strategic withdrawal! Row!',
        'Maledizione! It went just like this at Preveza…',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! (Mortars, fire!) Let the sky fall on them!' }],
        chain: ['Load the palanquetas! Break their masts!'],
        scout: ['Send out the escampavía! Find that corsair!'],
      },
    },
  },

  duels: [
    [
      { by: 'blue', text: 'Doria! You again? They still tell tales of your flight at Preveza in every tavern.' },
      { by: 'red', text: 'Per San Giorgio! (By Saint George!) It was no flight, it was a strategic withdrawal!' },
    ],
    [
      { by: 'red', text: 'Emperor Charles sends his greetings, Barbarossa!' },
      { by: 'blue', text: 'Greetings received. My answer comes by cannonball. Gunners, ready!' },
    ],
    [
      { by: 'blue', text: 'He who rules the sea rules the world. Today the sea rules for us, infidel!' },
      { by: 'red', text: 'This sea belongs to Saint George, corsair!' },
    ],
    [
      { by: 'red', text: 'The Pope, Venice and Spain stand behind me, infiel! (infidel!)' },
      { by: 'blue', text: 'Crowds are good, Doria. You’ll trample each other when you run!' },
    ],
    [
      { by: 'blue', text: 'Count your ships, Doria. By nightfall half will be gone!' },
      { by: 'red', text: 'Maledizione! (Damn you!) Your galleys will feed the fish, perro turco! (Turkish dog!)' },
    ],
    [
      { by: 'red', text: 'Today I’ll put that red beard on display in the square of Genoa!' },
      { by: 'blue', text: 'This beard has sunk many fleets, old man. Yours is next!' },
    ],
    [
      { by: 'blue', text: 'Haydi bre, my levends! Vira demir! (Weigh anchor!) Yelkenler fora! (Set sail!)' },
      { by: 'red', crew: true, text: '¡Santiago y cierra, España! (Saint James, and at them, Spain!)' },
    ],
    [
      { by: 'red', text: 'The wind is with us, corsair!' },
      { by: 'blue', text: 'The wind turns, Doria. I don’t!' },
    ],
    [
      { by: 'blue', text: 'I came from Algiers and I’ll go home to Istanbul. Sinking you on the way!' },
      { by: 'red', text: 'Mamma mia! (Good heavens!) Does this Turk ever stop talking?' },
    ],
    [
      { by: 'red', crew: true, text: '¡Por Dios y por el Rey! (For God and the King!) ¡Fuego! (Fire!)' },
      { by: 'blue', text: 'Neither your guns nor your king can stand our shot. Fire!' },
    ],
  ],

  // Lines for special captains (see data/profiles.js), by roast id and moment:
  // intro, hit, miss, sink, gotSunk, win, lose. {name} is the player's name.
  // A plain string is said by Barbaros, { by: 'red', text } by Doria.
  roasts: {},
};
