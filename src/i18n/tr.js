// Turkish. Spanish and Italian battle cries stay in the original with a
// short translation in brackets, the way the crews would actually shout them.
export default {
  app: {
    title: 'Amiral Battı',
    tagline: 'Preveze Seferi · 1538',
  },

  common: {
    continue: 'Devam',
    skip: 'Geç',
    tapToContinue: 'Devam etmek için dokun',
    menu: 'Ana menü',
    back: 'Geri',
    sound: 'Ses',
    language: 'Dil',
    yes: 'Evet',
    no: 'Hayır',
  },

  title: {
    nameLabel: 'Kaptan adın',
    namePlaceholder: 'Adını yaz',
    nameMissing: 'Önce adını yaz, kaptan!',
    newGame: 'Yeni sefer',
    resume: 'Kaldığın yerden devam et',
  },

  lobby: {
    heading: 'Sefer hazırlığı',
    opponent: 'Rakip',
    vsBot: 'Bilgisayar',
    vsFriend: 'Arkadaş (online)',
    difficulty: 'Zorluk',
    easy: 'Kolay',
    normal: 'Normal',
    hard: 'Zor',
    rules: 'Kurallar',
    normalMode: 'Normal mod',
    normalModeDesc: 'Klasik atışlar. İsabet ettiren bir daha atar.',
    specialMode: 'Özel mod',
    specialModeDesc: 'İki tarafa da maç başına birer kez: alan atışı, zincirli atış ve keşif.',
    start: 'Yelkenler fora!',
    host: 'Oda kur',
    join: 'Odaya katıl',
    codeLabel: 'Oda kodu',
    joinGo: 'Katıl',
    shareHint: 'Bu kodu ya da linki arkadaşına gönder.',
    copyLink: 'Linki kopyala',
    copied: 'Kopyalandı!',
    waitingFriend: 'Arkadaşın bekleniyor…',
    connecting: 'Bağlanılıyor…',
    friendJoined: '{name} odaya katıldı!',
    hostChooses: 'Kuralları odayı kuran seçiyor.',
    failed: 'Bağlanılamadı. Kodu kontrol et ya da bilgisayara karşı oyna.',
    badCode: 'Oda kodu 5 karakter olmalı.',
  },

  draw: {
    heading: 'Kura çekiliyor…',
    blue: 'Sancağın Osmanlı! Barbaros Hayreddin Paşa’nın levendisin.',
    red: 'Sancağın Habsburg! Andrea Doria’nın tayfasısın.',
    first: 'İlk atış: {name}',
  },

  placement: {
    heading: 'Filonu diz',
    hint: 'Gemi seç, sonra haritada yerine dokun. Yerleşmiş gemiye dokunursan döner, sürüklersen taşınır.',
    rotate: 'Döndür',
    random: 'Rastgele diz',
    clear: 'Temizle',
    ready: 'Hazır!',
    waiting: '{name} filosunu diziyor…',
    horizontal: 'yatay',
    vertical: 'dikey',
    cantPlace: 'Oraya sığmaz!',
  },

  battle: {
    yourTurn: 'SIRA SENDE',
    theirTurn: '{name} NİŞAN ALIYOR',
    enemyWaters: 'Düşman suları',
    ourWaters: 'Bizim sular',
    fleet: 'Filo',
    abilities: 'Özel atışlar',
    used: 'kullanıldı',
    cancel: 'Vazgeç',
    turnDir: 'Yön değiştir',
    pickTarget: '{ability}: hedefi seç',
    scoutReport: '{line}: {count} gemi parçası',
    row: '{n}. satır',
    col: '{n} sütunu',
    sunk: '{ship} battı!',
    cellUnknown: '{coord}',
    cellMiss: '{coord}, ıska',
    cellHit: '{coord}, isabet',
    cellSunk: '{coord}, batık',
    cellShip: '{coord}, gemimiz',
    leave: 'Seferi bırak',
    leaveConfirm: 'Seferi bırakmak istediğine emin misin?',
  },

  outro: {
    victory: 'ZAFER!',
    defeat: 'YENİLGİ',
    stats: '{shots} atış · {hits} isabet · %{accuracy} isabet oranı',
    rematch: 'Rövanş',
    rematchWaiting: 'Rakibin cevabı bekleniyor…',
    rematchOffered: '{name} rövanş istiyor!',
  },

  net: {
    lost: 'Bağlantı koptu. Yeniden bağlanılıyor…',
    back: 'Bağlantı geri geldi!',
    left: 'Rakip denizden çekildi.',
  },

  sides: {
    blue: {
      fleet: 'Osmanlı Donanması',
      commander: 'Barbaros Hayreddin Paşa',
      short: 'Barbaros',
      crew: 'Levend',
    },
    red: {
      fleet: 'Habsburg Donanması',
      commander: 'Andrea Doria',
      short: 'Doria',
      crew: 'İspanyol tayfa',
    },
  },

  ships: {
    blue: {
      flagship: { type: 'Baştarda-i Hümâyun', gloss: 'Zafer Burcu' },
      heavy: { type: 'Mavna', gloss: 'Deniz Kaplanı' },
      galley: { type: 'Kadırga', gloss: 'Denizin Şahini' },
      galliot: { type: 'Kalyata', gloss: 'Deniz Ejderi' },
      light: { type: 'Kırlangıç', gloss: 'İlahi Yardım' },
    },
    red: {
      flagship: { type: 'Galeón · kalyon', gloss: 'Aziz Matta' },
      heavy: { type: 'Galera Real · sancak kadırgası', gloss: 'Kraliyet Gemisi' },
      galley: { type: 'Galeaza · mavna', gloss: 'Komuta Gemisi' },
      galliot: { type: 'Galera · kadırga', gloss: 'Aziz Yakup' },
      light: { type: 'Bergantín · brigantin', gloss: 'Yıldırım' },
    },
  },

  abilities: {
    blue: {
      barrage: { name: 'Humbara', desc: 'Humbaracıların havan güllesi: 3×3 alanı döver.' },
      chain: { name: 'Zincirli Gülle', desc: 'Direk kıran gülle: yan yana 3 hücreyi biçer.' },
      scout: { name: 'Casus Kayığı', desc: 'Bir satır ya da sütunda kaç gemi parçası olduğunu söyler.' },
    },
    red: {
      barrage: { name: 'Mortero', desc: 'Havan topu: 3×3 alanı döver.' },
      chain: { name: 'Palanqueta', desc: 'Çubuklu gülle: yan yana 3 hücreyi biçer.' },
      scout: { name: 'Escampavía', desc: 'Keşif kayığı: bir satır ya da sütunda kaç gemi parçası olduğunu söyler.' },
    },
  },

  // Event lines from the speaker's point of view. A plain string is said by the
  // commander; { crew: true, text } by a sailor of the same side.
  lines: {
    blue: {
      hit: [
        'İsabet bre! Gülle tam bordasına oturdu!',
        'Haydi bre levendlerim, bir daha! Demir tavında dövülür!',
        'Gavurun güvertesi un ufak oldu!',
        { crew: true, text: 'Vurduk reis, vurduk! Alarga etmesinler!' },
      ],
      sink: [
        'Battı! Doria’ya selam söyleyin, balıklarla beraber!',
        'Bir gemi daha Akdeniz’in dibini boyladı. Sıradaki gelsin!',
        'Gavurun teknesi kırk parça oldu! Haydi bre!',
        { crew: true, text: 'Mayna etti reis! Sancağı suda yüzüyor!' },
      ],
      missStreak: [
        'Bre topçubaşı, gülleleri balıklara mı yediriyorsun?',
        'Bu gidişle Akdeniz’in bütün balıklarını doyuracağız!',
        'Gözünü aç bre! Düşman orada, deniz burada!',
        'Topçubaşını ilk limanda karaya çıkarın!',
      ],
      gotHit: [
        'Yaralandık ama batmadık! Kürekler suya!',
        'Kalafatçılar! Delikleri tıkayın, çabuk!',
        'Gavur bizi nereden gördü? Karşılık verin bre!',
      ],
      gotSunk: [
        'Bir kadırgamız gitti… İntikamı alınacak!',
        'Gavur bunu ödeyecek! Ödeyecek!',
        'Batırdılar! Ama Barbaros’un filosu bitmez!',
      ],
      enemyMissStreak: [
        'Hah! Doria’nın topçuları denizi dövüyor!',
        'Gülle israf ediyorlar. Şarlken’in hazinesi bitecek!',
        'Gavurun gözü şaşı, nişangâhı kör!',
        'Doria, gözlüğünü Cenova’da mı unuttun?',
      ],
      win: [
        'Sancağı direğe çekin! Akdeniz bir Türk gölüdür artık!',
        'Preveze yine bizim! Top selamı atın!',
        'Denize hükmeden, cihana hükmeder! Haydi İstanbul’a, müjdeyi verin!',
      ],
      lose: [
        'Tersaneye! Bir kışta yeni donanma kurarız!',
        'Bugün rüzgâr bizden yana değildi. Ama Barbaros dönecek!',
        'Gemiler gider, levendler kalır. Bu hesap kapanmadı Doria!',
      ],
      ability: {
        barrage: ['Humbaracılar! Havanları ateşleyin, gökten gülle yağsın!'],
        chain: ['Zincirli gülleleri sürün! Direklerini biçeceğiz!'],
        scout: ['Casus kayığını gönderin! Gavurun yerini öğrenelim!'],
      },
    },

    red: {
      hit: [
        'Colpito! (Vurduk!) San Giorgio bizimle!',
        { crew: true, text: '¡Tocado! (İsabet!) ¡Otra vez! (Bir daha!)' },
        'Barbarossa’nın sakalı tutuşsun! Ateşe devam!',
      ],
      sink: [
        'Affondato! (Batırdık!) Bir Türk kadırgası daha balıklara gitti!',
        { crew: true, text: '¡Hundido, por todos los santos! (Batırdık, bütün azizler adına!)' },
        'Perro turco! (Türk köpeği!) Yüzme bilir misin bari?',
      ],
      missStreak: [
        'Maledizione! (Lanet olsun!) Bu topçular kör mü?',
        { crew: true, text: '¡Ay, Dios mío! (Aman Tanrım!) Denize ateş ediyoruz!' },
        'Bu kadar barutla Barselona’yı aydınlatırdık!',
      ],
      gotHit: [
        'Mamma mia! (Aman Tanrım!) Gövdede delik var!',
        { crew: true, text: '¡Agua en la bodega! (Ambara su doluyor!)' },
        'Bu korsan nereden nişan alıyor böyle?',
      ],
      gotSunk: [
        'Per San Giorgio! (Aziz Giorgio adına!) Şarlken bunu duymasın!',
        { crew: true, text: '¡Madre de Dios! (Meryem Ana!) ¡Nos hundimos! (Batıyoruz!)' },
        'O gemi Papa’nın parasıyla yapılmıştı, infiel! (kâfir!)',
      ],
      enemyMissStreak: [
        'Ha! Barbarossa’nın topçuları balık mı avlıyor?',
        { crew: true, text: '¡Olé! ¡Agua otra vez! (Yine su!)' },
        'Kızıl sakal gözlerini kapatmış, infiel! (kâfir!)',
      ],
      win: [
        'Vittoria! (Zafer!) Akdeniz Hıristiyan âleminindir!',
        { crew: true, text: '¡Victoria! ¡Santiago y cierra, España! (Zafer! Santiago, saldır İspanya!)' },
        'Şarlken’e haber uçurun: Barbarossa denizin dibinde!',
      ],
      lose: [
        'Ritirata! (Geri çekilin!) Rüzgâr bizden yana değildi… yine!',
        'Bu bir yenilgi değil, stratejik geri çekilme! Kürekler!',
        'Maledizione! Preveze’de de böyle olmuştu…',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! (Havanlar, ateş!) Gök başlarına yıkılsın!' }],
        chain: ['Palanquetaları yükleyin! Direklerini kırın!'],
        scout: ['Escampavía’yı gönderin! Korsanın yerini bulun!'],
      },
    },
  },

  // Opening exchanges, one is picked at random before each battle.
  duels: [
    [
      { by: 'blue', text: 'Doria! Yine mi sen? Preveze’deki kaçışını hâlâ meyhanelerde anlatıyorlar.' },
      { by: 'red', text: 'Per San Giorgio! (Aziz Giorgio adına!) O kaçış değil, stratejik geri çekilmeydi!' },
    ],
    [
      { by: 'red', text: 'Şarlken sana selam yolladı, Barbarossa!' },
      { by: 'blue', text: 'Selamını aldım. Cevabını gülleyle yollarım, topçular hazır!' },
    ],
    [
      { by: 'blue', text: 'Denize hükmeden, cihana hükmeder. Bugün hüküm bizden yana, gavur!' },
      { by: 'red', text: 'Bu deniz San Giorgio’nundur, korsan!' },
    ],
    [
      { by: 'red', text: 'Arkamda Papa, Venedik ve İspanya var, infiel! (kâfir!)' },
      { by: 'blue', text: 'Kalabalık iyidir Doria, kaçarken birbirinizi ezersiniz!' },
    ],
    [
      { by: 'blue', text: 'Bre Doria, gemilerini say. Akşama yarısı kalmayacak!' },
      { by: 'red', text: 'Maledizione! (Lanet olsun!) Senin kadırgaların balıklara yem olacak, perro turco! (Türk köpeği!)' },
    ],
    [
      { by: 'red', text: 'Bugün o kızıl sakalını Cenova meydanında sergileyeceğim!' },
      { by: 'blue', text: 'Bu sakal nice donanma batırdı, sıra seninkinde ihtiyar!' },
    ],
    [
      { by: 'blue', text: 'Haydi bre levendlerim! Vira demir, yelkenler fora!' },
      { by: 'red', crew: true, text: '¡Santiago y cierra, España! (Santiago, saldır İspanya!)' },
    ],
    [
      { by: 'red', text: 'Rüzgâr bizden yana, korsan!' },
      { by: 'blue', text: 'Rüzgâr döner Doria. Ben dönmem!' },
    ],
    [
      { by: 'blue', text: 'Cezayir’den geldim, İstanbul’a döneceğim. Arada seni de batırırım!' },
      { by: 'red', text: 'Mamma mia! (Aman Tanrım!) Bu Türk hiç susmaz mı?' },
    ],
    [
      { by: 'red', crew: true, text: '¡Por Dios y por el Rey! (Tanrı ve Kral için!) ¡Fuego! (Ateş!)' },
      { by: 'blue', text: 'Topun da kralın da bizim gülleye dayanmaz. Ateş!' },
    ],
  ],

  // Lines for special captains (see data/profiles.js), by roast id and moment:
  // intro, hit, miss, sink, gotSunk, win, lose. {name} is the player's name.
  // A plain string is said by Barbaros, { by: 'red', text } by Doria.
  roasts: {},
};
