// English. Short cries stay in their own language (Bismillah, Haydi bre,
// Mamma mia, ¡Madre de Dios!); the rest of the line carries the meaning, so
// nothing needs a translation in brackets.
export default {
  app: {
    // the name stays English everywhere; localTitle is shown small underneath
    title: 'Battleship Admiral',
    localTitle: '',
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
    start: 'Set sail!',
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

  // Event lines from the speaker's point of view. A plain string is said by the
  // commander; { crew: true, text } by a sailor of the same side.
  lines: {
    blue: {
      hit: [
        'Bismillah! Right into her side!',
        'Haydi bre, lads, again! Strike while the iron is hot.',
        'The unbeliever’s deck is splinters!',
        { crew: true, text: 'We hit her, reis! Another one!' },
      ],
      sink: [
        'Sunk! Give Doria our regards, and the fish too.',
        'Another one to the bottom of the sea. Next!',
        'Maşallah! Their hull is in forty pieces.',
        { crew: true, text: 'She’s going down, reis! Her flag is floating!' },
      ],
      missStreak: [
        'Bre, master gunner, are you feeding our shot to the fish?',
        'At this rate we will feed every fish in the sea!',
        'Open your eyes, bre! The enemy is there, the sea is here.',
      ],
      gotHit: [
        'Wounded, not sunk! Oars in the water!',
        'Caulkers! Plug those holes, quickly!',
        { crew: true, text: 'Ya Allah! Water in the hold, reis!' },
      ],
      gotSunk: [
        'We lost a galley… They will pay for it!',
        'The unbeliever will pay for this, with interest!',
        'They sank her! But Barbaros never runs out of ships.',
      ],
      enemyMissStreak: [
        'Hah! Doria’s gunners are beating the sea.',
        'They waste their shot. The Emperor’s treasury will run dry!',
        'Doria, did you leave your spectacles in Genoa?',
      ],
      win: [
        'Hoist the banner! The Mediterranean is a Turkish lake now.',
        'Preveza is ours again! Fire the salute!',
        'Who rules the sea rules the world! Send the good news to Istanbul.',
      ],
      lose: [
        'To the arsenal! We will build a new fleet in one winter.',
        'The wind was not with us today. But Barbaros will return!',
        'Ships come and go, the men remain. This is not over, Doria!',
      ],
      ability: {
        barrage: ['Bombardiers, fire! Let it rain shot from the sky!'],
        chain: ['Load the chain shot! We will mow down their masts!'],
        scout: ['Send the spy boat! Find where the unbeliever hides.'],
      },
    },

    red: {
      hit: [
        'Colpito! Saint George is with us!',
        { crew: true, text: '¡Tocado! Again, again!' },
        'May Barbarossa’s beard catch fire! Keep firing!',
      ],
      sink: [
        'Affondato! Another Turkish galley for the fish.',
        { crew: true, text: '¡Hundido, por todos los santos! She’s gone!' },
        'Can you even swim, Turkish dog?',
      ],
      missStreak: [
        'Maledizione! Are these gunners blind?',
        { crew: true, text: '¡Ay, Dios mío! We are shooting the sea!' },
        'With this much powder we could have lit up Barcelona!',
      ],
      gotHit: [
        'Mamma mia! There’s a hole in the hull!',
        { crew: true, text: '¡Agua! Water in the hold!' },
        'Where is this pirate aiming from?',
      ],
      gotSunk: [
        'Per San Giorgio! Don’t let the Emperor hear of this.',
        { crew: true, text: '¡Madre de Dios! We’re sinking!' },
        'The Pope paid for that ship, you infidel!',
      ],
      enemyMissStreak: [
        'Ha! Are Barbarossa’s gunners fishing?',
        { crew: true, text: '¡Olé! Water again!' },
        'Red Beard must have his eyes shut!',
      ],
      win: [
        'Vittoria! The sea belongs to Christendom.',
        { crew: true, text: '¡Santiago y cierra, España! Victory is ours!' },
        'Send word to the Emperor: Barbarossa is at the bottom of the sea!',
      ],
      lose: [
        'Ritirata! The wind was against us… again.',
        'This is not a defeat, it is a strategic withdrawal! Row!',
        'Maledizione! Preveza went just like this.',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! Bring the sky down on them!' }],
        chain: ['Load the palanquetas! Break their masts!'],
        scout: ['Send out the escampavía! Find that pirate.'],
      },
    },
  },

  // Opening exchanges, one line each; one is picked before each battle.
  duels: [
    [
      { by: 'blue', text: 'Doria! Weren’t you the one who put out his lanterns and slipped away at night?' },
      { by: 'red', text: 'Per San Giorgio! That was not running, it was a strategic withdrawal.' },
    ],
    [
      { by: 'red', text: 'Plus Ultra, pirate! The sun never sets on my Emperor’s lands.' },
      { by: 'blue', text: 'The sun may not set, old man, but your ships will sink.' },
    ],
    [
      { by: 'blue', text: 'Who rules the sea rules the world. Today the ruling is ours, unbeliever!' },
      { by: 'red', text: 'This sea belongs to Saint George, pirate!' },
    ],
    [
      { by: 'red', text: 'We took your brother Oruç’s arm at Bougie, remember?' },
      { by: 'blue', text: 'Oruç took Algiers with one arm. You need both just to run away!' },
    ],
    [
      { by: 'blue', text: 'Doria, whom do you serve today? Yesterday France, now the Emperor!' },
      { by: 'red', text: 'Maledizione! I serve Genoa alone, pirate.' },
    ],
    [
      { by: 'red', text: 'Have you forgotten how we took Tunis from you, Barbarossa?' },
      { by: 'blue', text: 'I have not. We will settle that account at Preveza!' },
    ],
    [
      { by: 'red', text: 'Today I will hang that red beard in the square of Genoa!' },
      { by: 'blue', text: 'This beard has sunk many fleets. Yours is next, old man!' },
    ],
    [
      { by: 'blue', text: 'Haydi bre, lads! Weigh anchor, unfurl the sails!' },
      { by: 'red', crew: true, text: '¡Santiago y cierra, España! Charge!' },
    ],
    [
      { by: 'red', text: 'The Pope, Venice and Spain stand behind me, infidel!' },
      { by: 'blue', text: 'Crowds are good, Doria. You will trample each other running away!' },
    ],
    [
      { by: 'blue', text: 'I came from Algiers and I will return to Istanbul. I will sink you on the way!' },
      { by: 'red', text: 'Mamma mia! Does this Turk never stop talking?' },
    ],
  ],

  // Lines for special captains (see data/profiles.js), by roast id and moment:
  // intro, hit, miss, sink, gotSunk, win, lose. {name} is the player's name.
  // A plain string is said by Barbaros, { by: 'red', text } by Doria.
  roasts: {},
};
