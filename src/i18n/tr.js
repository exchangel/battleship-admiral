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
        'Bismillah! Gülle TAM bordasına oturdu!',
        'Haydi bre levendlerim, BİR DAHA! Demir tavında dövülür.',
        'Vay vay vay! Gavurun güvertesi un ufak oldu!',
        { crew: true, text: 'Vurduk reis, VURDUK! Bir gülle daha!' },
      ],
      sink: [
        'BATTI! Doria’ya selam söyleyin, balıklarla beraber.',
        'Oh be! Bir gemi daha Akdeniz’in dibini boyladı. Sıradaki gelsin!',
        'Maşallah! Gavurun teknesi KIRK parça oldu.',
        { crew: true, text: 'Mayna etti reis! Sancağı suda yüzüyor, hey hey!' },
      ],
      missStreak: [
        'Üf! Bre topçubaşı, gülleleri balıklara mı yediriyorsun?',
        'Of of… Bu gidişle Akdeniz’in BÜTÜN balıklarını doyuracağız!',
        'Gözünü aç bre! Düşman ORADA, deniz burada.',
      ],
      gotHit: [
        'Aman! Yaralandık ama batmadık! Kürekler suya!',
        'Kalafatçılar! Delikleri tıkayın, ÇABUK!',
        { crew: true, text: 'Ya Allah! Ambara su doluyor reis!' },
      ],
      gotSunk: [
        'Eyvah! Bir kadırgamız gitti… Hesabını soracağız!',
        'Gavur bunu ÖDEYECEK, hem de faiziyle!',
        'Allah kahretsin, batırdılar! Ama Barbaros’un filosu bitmez.',
      ],
      enemyMissStreak: [
        'Hah! Doria’nın topçuları denizi dövüyor.',
        'Ha ha! Gülle israf ediyorlar. Şarlken’in hazinesi bitecek!',
        'Doria, gözlüğünü Cenova’da mı unuttun?',
      ],
      // Said big, in capitals, in the middle of the screen: our flagship is
      // gone, or only one ship is left.
      flagshipLost: [
        'Burc-u Zafer battı! Allah kahretsin!',
        'Eyvah eyvah! Sancak gemimizi batırdılar!',
        'Aman Allahım! Burc-u Zafer gitti! Bunun hesabı sorulacak!',
        { crew: true, text: 'Reis! Baştarda batıyor! Ya Allah!' },
      ],
      lastShip: [
        'Tek gemimiz kaldı! Allah kahretsin, dayanın bre!',
        'Eyvah! Son levende kadar dövüşün!',
        'Bir gemi kaldı! Bismillah, sonuna kadar!',
        { crew: true, text: 'Reis, bir tek biz kaldık! Aman Allahım!' },
      ],
      win: [
        'Sancağı direğe çekin! Akdeniz bir Türk gölüdür ARTIK!',
        'Allahu ekber! Preveze yine bizim! Top selamı atın!',
        'Denize hükmeden, cihana hükmeder! İstanbul’a müjdeyi verin.',
      ],
      lose: [
        'Üf… Tersaneye! Bir kışta yeni donanma kurarız.',
        'Bugün rüzgâr bizden yana değildi. Ama Barbaros DÖNECEK!',
        'Gemiler gider, levendler kalır. Bu hesap kapanmadı Doria!',
      ],
      ability: {
        barrage: ['Humbaracılar, ATEŞ! Gökten gülle yağsın!'],
        chain: ['Zincirli gülleleri sürün! Direklerini BİÇECEĞİZ!'],
        scout: ['Casus kayığını gönderin! Gavurun yerini öğrenelim.'],
      },
    },

    red: {
      hit: [
        'Colpito! San Giorgio bizimle!',
        { crew: true, text: '¡Tocado! Bir daha, BİR DAHA!' },
        'Ha! Barbarossa’nın sakalı tutuşsun! Ateşe devam!',
      ],
      sink: [
        'Affondato! Bir Türk kadırgası daha BALIKLARA gitti.',
        { crew: true, text: '¡Hundido, por todos los santos! Batırdık!' },
        'Yüzme bilir misin bari, Türk köpeği?',
      ],
      missStreak: [
        'Maledizione! Bu topçular KÖR mü?',
        { crew: true, text: '¡Ay, Dios mío! Denize ateş ediyoruz!' },
        'Uffa! Bu kadar barutla Barselona’yı aydınlatırdık!',
      ],
      gotHit: [
        'Mamma mia! Gövdede DELİK var!',
        { crew: true, text: '¡Agua! Ambara su doluyor!' },
        'Ahi! Bu korsan nereden nişan alıyor böyle?',
      ],
      gotSunk: [
        'Per San Giorgio! İmparator bunu DUYMASIN.',
        { crew: true, text: '¡Madre de Dios! Batıyoruz!' },
        'O gemi Papa’nın parasıyla yapılmıştı, imansız!',
      ],
      enemyMissStreak: [
        'Ha ha! Barbarossa’nın topçuları balık mı avlıyor?',
        { crew: true, text: '¡Olé! Yine su!' },
        'Kızıl sakal gözlerini kapatmış galiba!',
      ],
      flagshipLost: [
        'San Mateo battı! Maledizione!',
        'No, no, no! San Mateo gitti! İmparator kellemi alacak!',
        'Mamma mia! Amiral gemimizi batırdılar!',
        { crew: true, text: '¡Madre de Dios! San Mateo batıyor!' },
      ],
      lastShip: [
        'Tek gemi kaldı! Per San Giorgio, dayanın!',
        'Maledizione! Tek gemiyle mi Barbarossa’yı yeneceğim?',
        'Aiuto! Bir gemimiz kaldı, kürekler suya!',
        { crew: true, text: '¡Ay, ay, ay! Bir tek biz kaldık!' },
      ],
      win: [
        'Vittoria! Akdeniz Hıristiyan âleminindir!',
        { crew: true, text: '¡Santiago y cierra, España! Zafer bizim!' },
        'İmparatora haber uçurun: Barbarossa denizin DİBİNDE!',
      ],
      lose: [
        'Ritirata! Rüzgâr bizden yana değildi… YİNE.',
        'Bu bir yenilgi değil, stratejik geri çekilme! Kürekler!',
        'Uffa! Preveze’de de böyle olmuştu.',
      ],
      ability: {
        barrage: [{ crew: true, text: '¡Morteros, fuego! Gök başlarına yıkılsın!' }],
        chain: ['Palanquetaları yükleyin! Direklerini KIRIN!'],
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
  roasts: {
    // Yozgatlı Kızılbaş Fadime, a sailor from landlocked Yozgat (old Bozok)
    // who brought a pot of arabaşı soup on board. "Kızılbaş" means red-head,
    // after the red caps, which Doria takes as a sign she is on his side.
    fadime: {
      intro: [
        'Bu kim? Yozgatlı Kızılbaş Fadime mi? Bozok’ta deniz mi var da gemici oldun kızım?',
        { by: 'red', text: 'Kızılbaş mı? Başı kırmızı olan bizim tarafa gelsin, Fadime! Kırmızı bizim renk!' },
        'Fadime, gemiye arabaşı kazanı yüklemişsin, gülleye yer kalmamış!',
        { by: 'red', text: 'Mamma mia! Yozgat’tan buraya kaç gün yürüdün, Fadime? Denizi görünce ağladın mı?' },
      ],
      hit: [
        'Vay! Fadime vurdu! Arabaşı hamuru gibi YAPIŞTI bordaya!',
        { by: 'red', text: 'Maledizione! Kızılbaş Fadime nişan almayı nerede öğrendi, Yozgat Çamlığı’nda mı?' },
      ],
      miss: [
        'Fadime kızım, orası DENİZ, Yozgat’ın tarlası değil!',
        { by: 'red', text: 'Ha ha! Fadime gülle yerine arabaşı hamuru atıyor, hepsi denizde soğudu!' },
        'Üf Fadime! Bozok’ta göl bile yok, denizi nereden bileceksin!',
      ],
      sink: [
        'Maşallah Fadime! Yozgat’ın kızı önce batırır, sonra arabaşısını içer!',
        { by: 'red', text: 'Per San Giorgio! Yüzüm Kızılbaş Fadime’nin börkü gibi KIP KIRMIZI oldu, utancımdan!' },
      ],
      gotSunk: [
        'Eyvah Fadime! Gemin battı, arabaşı kazanı da gitti!',
        { by: 'red', text: 'Hah! Fadime, Yozgat’a yüzerek dön. Ha, orada deniz yok, yürürsün!' },
      ],
      win: [
        'Helal olsun Yozgatlı Kızılbaş Fadime! Bu akşam herkese ARABAŞI!',
        { by: 'red', text: 'Mamma mia… Denizi hiç görmemiş bir Yozgatlı beni yendi. İmparator duymasın!' },
      ],
      lose: [
        'Üf Fadime… Dön Bozok’a, arabaşını iç, deniz bize kalsın.',
        { by: 'red', text: 'Ritirata, Fadime! Kırmızı börkünü topla, Yozgat yolu bu tarafta!' },
      ],
    },
  },
};
