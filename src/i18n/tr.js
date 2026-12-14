// Turkish. Spanish and Italian cries (Mamma mia, ¡Madre de Dios!) and
// Ottoman ones (Bismillah, Haydi bre) stay as they are; the rest of the line
// carries the meaning, so nothing needs a translation in brackets.
export default {
  app: {
    // the name stays English everywhere; localTitle is shown small underneath
    title: 'Battleship Admiral',
    localTitle: 'Amiral Battı',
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
        'Bismillah! Gülle tam bordasına oturdu!',
        'Haydi bre levendlerim, bir daha! Demir tavında dövülür.',
        'Gavurun güvertesi un ufak oldu!',
        { crew: true, text: 'Vurduk reis, vurduk! Bir gülle daha!' },
      ],
      sink: [
        'Battı! Doria’ya selam söyleyin, balıklarla beraber.',
        'Bir gemi daha Akdeniz’in dibini boyladı. Sıradaki gelsin!',
        'Maşallah! Gavurun teknesi kırk parça oldu.',
        { crew: true, text: 'Mayna etti reis! Sancağı suda yüzüyor!' },
      ],
      missStreak: [
        'Bre topçubaşı, gülleleri balıklara mı yediriyorsun?',
        'Bu gidişle Akdeniz’in bütün balıklarını doyuracağız!',
        'Gözünü aç bre! Düşman orada, deniz burada.',
      ],
      gotHit: [
        'Yaralandık ama batmadık! Kürekler suya!',
        'Kalafatçılar! Delikleri tıkayın, çabuk!',
        { crew: true, text: 'Ya Allah! Ambara su doluyor reis!' },
      ],
      gotSunk: [
        'Bir kadırgamız gitti… Hesabını soracağız!',
        'Gavur bunu ödeyecek, hem de faiziyle!',
        'Batırdılar! Ama Barbaros’un filosu bitmez.',
      ],
      enemyMissStreak: [
        'Hah! Doria’nın topçuları denizi dövüyor.',
        'Gülle israf ediyorlar. Şarlken’in hazinesi bitecek!',
        'Doria, gözlüğünü Cenova’da mı unuttun?',
      ],
      win: [
        'Sancağı direğe çekin! Akdeniz bir Türk gölüdür artık.',
        'Preveze yine bizim! Top selamı atın!',
        'Denize hükmeden, cihana hükmeder! İstanbul’a müjdeyi verin.',
      ],
      lose: [
        'Tersaneye! Bir kışta yeni donanma kurarız.',
        'Bugün rüzgâr bizden yana değildi. Ama Barbaros dönecek!',
        'Gemiler gider, levendler kalır. Bu hesap kapanmadı Doria!',
      ],
      ability: {
        barrage: ['Humbaracılar, ateş! Gökten gülle yağsın!'],
        chain: ['Zincirli gülleleri sürün! Direklerini biçeceğiz!'],
        scout: ['Casus kayığını gönderin! Gavurun yerini öğrenelim.'],
      },
    },

    red: {
      hit: [
        'Colpito! San Giorgio bizimle!',
        { crew: true, text: '¡Tocado! Bir daha, bir daha!' },
        'Barbarossa’nın sakalı tutuşsun! Ateşe devam!',
      ],
      sink: [
        'Affondato! Bir Türk kadırgası daha balıklara gitti.',
        { crew: true, text: '¡Hundido, por todos los santos! Batırdık!' },
        'Yüzme bilir misin bari, Türk köpeği?',
      ],
      missStreak: [
        'Maledizione! Bu topçular kör mü?',
        { crew: true, text: '¡Ay, Dios mío! Denize ateş ediyoruz!' },
        'Bu kadar barutla Barselona’yı aydınlatırdık!',
      ],
      gotHit: [
        'Mamma mia! Gövdede delik var!',
        { crew: true, text: '¡Agua! Ambara su doluyor!' },
        'Bu korsan nereden nişan alıyor böyle?',
      ],
      gotSunk: [
        'Per San Giorgio! İmparator bunu duymasın.',
        { crew: true, text: '¡Madre de Dios! Batıyoruz!' },
        'O gemi Papa’nın parasıyla yapılmıştı, imansız!',
      ],
      enemyMissStreak: [
        'Ha! Barbarossa’nın topçuları balık mı avlıyor?',
        { crew: true, text: '¡Olé! Yine su!' },
        'Kızıl sakal gözlerini kapatmış galiba!',
      ],
      win: [
        'Vittoria! Akdeniz Hıristiyan âleminindir.',
        { crew: true, text: '¡Santiago y cierra, España! Zafer bizim!' },
        'İmparatora haber uçurun: Barbarossa denizin dibinde!',
      ],
      lose: [
        'Ritirata! Rüzgâr bizden yana değildi… yine.',
        'Bu bir yenilgi değil, stratejik geri çekilme! Kürekler!',
        'Maledizione! Preveze’de de böyle olmuştu.',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! Gök başlarına yıkılsın!' }],
        chain: ['Palanquetaları yükleyin! Direklerini kırın!'],
        scout: ['Escampavía’yı gönderin! Korsanın yerini bulun.'],
      },
    },
  },

  // Opening exchanges, one line each; one is picked before each battle.
  // Several lean on real history: Oruç lost an arm at Bougie (1512) and took
  // Algiers anyway, Doria served France before Charles V, Charles took Tunis
  // in 1535, and the Holy League of 1538 joined the Pope, Venice and Spain.
  duels: [
    [
      { by: 'blue', text: 'Doria! Fenerlerini söndürüp gece kaçan sen değil miydin?' },
      { by: 'red', text: 'Per San Giorgio! O kaçış değil, stratejik geri çekilmeydi.' },
    ],
    [
      { by: 'red', text: 'Plus Ultra, korsan! İmparatorumun topraklarında güneş batmaz.' },
      { by: 'blue', text: 'Güneş batmaz ama gemilerin batar, ihtiyar!' },
    ],
    [
      { by: 'blue', text: 'Denize hükmeden, cihana hükmeder. Bugün hüküm bizden yana, gavur!' },
      { by: 'red', text: 'Bu deniz San Giorgio’nundur, korsan!' },
    ],
    [
      { by: 'red', text: 'Kardeşin Oruç’un kolunu Bicaye’de biz kopardık, unutma!' },
      { by: 'blue', text: 'Oruç tek kolla Cezayir’i aldı. Sen iki kolla ancak kaçmayı bildin!' },
    ],
    [
      { by: 'blue', text: 'Doria, bugün kime hizmet ediyorsun? Dün Fransa’ya, bugün Şarlken’e!' },
      { by: 'red', text: 'Maledizione! Ben yalnız Ceneviz’e hizmet ederim, korsan.' },
    ],
    [
      { by: 'red', text: 'Tunus’u senden nasıl aldığımızı unuttun mu, Barbarossa?' },
      { by: 'blue', text: 'Unutmadım. Hesabını Preveze’de kapatırız!' },
    ],
    [
      { by: 'red', text: 'Bugün o kızıl sakalını Cenova meydanında sergileyeceğim!' },
      { by: 'blue', text: 'Bu sakal nice donanma batırdı. Sıra seninkinde, ihtiyar!' },
    ],
    [
      { by: 'blue', text: 'Haydi bre levendlerim! Vira demir, yelkenler fora!' },
      { by: 'red', crew: true, text: '¡Santiago y cierra, España! Hücum!' },
    ],
    [
      { by: 'red', text: 'Arkamda Papa, Venedik ve İspanya var, imansız!' },
      { by: 'blue', text: 'Kalabalık iyidir Doria. Kaçarken birbirinizi ezersiniz!' },
    ],
    [
      { by: 'blue', text: 'Cezayir’den geldim, İstanbul’a döneceğim. Arada seni de batırırım!' },
      { by: 'red', text: 'Mamma mia! Bu Türk hiç susmaz mı?' },
    ],
  ],

  // Lines for special captains (see data/profiles.js), by roast id and moment:
  // intro, hit, miss, sink, gotSunk, win, lose. {name} is the player's name.
  // A plain string is said by Barbaros, { by: 'red', text } by Doria.
  roasts: {},
};
