// Modül 4: Kurgulanmış Kusursuzluk ve Tersine İllüzyon Mutfağı — Eksiksiz V2 Veri Paketi
// Tüm görseller public/media/modul4/ klasöründen yüklenir; yoksa SmartModuleImage veya Canvas vitrin katmanı yerel SVG/Canvas yedeğini gösterir.

export const MODUL4_BANNER = {
  imageUrl: '/media/modul4/modul4-kapak-banner.jpg',
  fallbackImage: '/media/modul4/modul4-kapak-banner.jpg',
  title: 'Modül 4: Kurgulanmış Kusursuzluk ve Tersine İllüzyon Mutfağı',
  subtitle: 'Parlak vitrin katmanını HTML5 Kazı-Kazan tuvaliyle kazı, samimi gerçeği ortaya çıkar!',
};

export const MODUL4_WARMUP = {
  title: 'Mini Deney: "Kusursuz Köşe, Gizli Kadraj"',
  instruction:
    'Bu çalışma masasına baktığında sence bu odada hiç dağınıklık yok mudur? İlk tahminini seç, sonra kamerayı biraz geri çekip gerçek kadrajı aç!',
  stagedImage: '/media/modul4/modul4-41a-kose-vitrin.jpg',
  realImage: '/media/modul4/modul4-41b-kose-gercek.jpg',
  stagedCaption: 'Her gün böyle düzenli ve stressiz çalışıyorum!',
  realCaption: 'Gerçek Kadraj: Açık ders kitapları, silgi kırıntıları, şarj kablosu ve yarım tost tabağıyla aynı masa.',
  options: [
    { id: 'cok_duzenli', label: 'Çok düzenli ve kusursuz bir oda olmalı' },
    { id: 'kucuk_kose', label: 'Sadece küçük temiz bir köşe çekilmiş olabilir' },
    { id: 'yapay_studyo', label: 'Bence bu tamamen yapay bir stüdyo' },
  ],
  feedback:
    'İkisinin de aynı masa olduğuna inandın mı? Ekranlarda gördüğümüz "kusursuz hayatların" çoğu, gerçek yaşamın dağınıklığını kadraj dışına iten 5 saniyelik özel sahnelerdir. Buna Kurgulanmış Kusursuzluk diyoruz. Şimdi bu mutfakta kullanılan 4 gizli malzemeyi tanıyalım!',
};

export const MODULE4_INGREDIENTS = [
  {
    id: 'kadraj',
    badge: 'Malzeme 1',
    title: 'Malzeme 1 — Kadraj Kırpma (Açı Seçimi)',
    shortTitle: 'Kadraj Kırpma (Açı Seçimi)',
    imageUrl: '/media/modul4/modul4-malzeme1-kadraj.jpg',
    fallbackImage: '/media/modul4/modul4-malzeme1-kadraj.jpg',
    web2EmbedUrl: '',
    description:
      'Odanın veya plajın dağınık ve kalabalık %90’ı kadraj dışında bırakılır; yalnızca temiz ve sakin %10’luk köşe çekilir.',
    tip: 'Kadrajın hemen dışını hayal et: Çevrede kimler veya neler var?',
  },
  {
    id: 'isik',
    badge: 'Malzeme 2',
    title: 'Malzeme 2 — Işık ve Renk Abartısı',
    shortTitle: 'Işık ve Renk Abartısı',
    imageUrl: '/media/modul4/modul4-malzeme2-isik-renk.jpg',
    fallbackImage: '/media/modul4/modul4-malzeme2-isik-renk.jpg',
    web2EmbedUrl: '',
    description:
      'Sıradan bir gün ışığı yerine yapay altın saat parıltısı ve aşırı renk doygunluğu eklenerek her şey masalsı gösterilir.',
    tip: 'Aşırı parlak ve neon tonlar gerçekçi gün ışığından farklıdır.',
  },
  {
    id: 'filtre',
    badge: 'Malzeme 3',
    title: 'Malzeme 3 — Filtre ve Pürüzsüzleştirme',
    shortTitle: 'Filtre ve Pürüzsüzleştirme',
    imageUrl: '/media/modul4/modul4-malzeme3-filtre.jpg',
    fallbackImage: '/media/modul4/modul4-malzeme3-filtre.jpg',
    web2EmbedUrl: '',
    description:
      'İnsan yüzündeki doğal gözenekler, çiller, gülme çizgileri veya eşyalardaki gerçek kullanım izleri dijital silgiyle yok edilir.',
    tip: 'Doğal insan yüzünde gözenekler ve mimik çizgileri bulunur.',
  },
  {
    id: 'dekor',
    badge: 'Malzeme 4',
    title: 'Malzeme 4 — Yapay Lüks Dekor ve Sahneleme',
    shortTitle: 'Yapay Lüks Dekor ve Sahneleme',
    imageUrl: '/media/modul4/modul4-malzeme4-dekor.jpg',
    fallbackImage: '/media/modul4/modul4-malzeme4-dekor.jpg',
    web2EmbedUrl: '',
    description:
      'Çekimden hemen önce kurulan halka ışıklar, kiralık/ödünç eşyalar veya yapay arka planlarla gerçekte olmayan bir lüks izlenimi yaratılır.',
    tip: 'Sahnelenmiş vitrin, günlük yaşamın doğal akışı değildir.',
  },
];

export const MODUL4_DEPRIVATION_PRE = [
  { value: 1, label: 'Eksiklik hissetmiyorum' },
  { value: 2, label: 'Kısmen özeniyorum' },
  { value: 3, label: 'Kendi yaşamımı eksik görüyorum' },
];

export const MODUL4_DEPRIVATION_POST = [
  { value: 1, label: 'Eksiklik hissetmiyorum' },
  { value: 2, label: 'Kısmen özeniyorum' },
  { value: 3, label: 'Kendi yaşamımı eksik görüyorum' },
];

export const MODULE4_CASES = [
  {
    id: 'm4_k1',
    code: 'K1',
    difficulty: 'Kolay',
    domain: 'Çalışma Ortamı',
    title: 'SAHNE K1 — Çalışma Odası Kıyaslaması',
    stagedImage: '/media/modul4/modul4-k1a-oda-vitrin.jpg',
    realImage: '/media/modul4/modul4-k1b-oda-gercek.jpg',
    fallbackImage: '/media/modul4/modul4-k1b-oda-gercek.jpg',
    stagedCaption: 'Herkesin çalışma odası böyle olmalı! Kusursuz RGB düzenim!',
    realCaption: 'Gerçek Hayat: Sade ahşap masa, gerçek okul kitapları, mantar pano ve emek dolu bir çalışma köşesi.',
    correctTricks: ['dekor', 'isik'],
    tricksNote: 'Bu sahnede Yapay Lüks Dekor (RGB düzenek/stüdyo eşyaları) ve Işık–Renk Abartısı kullanılmıştır.',
    web2EmbedUrl: '',
    debunkCard: {
      title: 'Başarı Işıklı Masadan Değil, Emek ve Meraktan Gelir!',
      fact: 'Ekranlarda gördüğümüz kusursuz LED ışıklı odaların çoğu profesyonel çekim stüdyoları veya pahalı reklam kurgularıdır. Gerçek öğrencilerin çalışma masaları sade, kitaplı ve yaşanmışlık doludur.',
      tip: 'Bir oda fotoğrafına özenmeden önce sor: Burada gerçekten ders mi çalışılıyor, yoksa sadece parlak bir reklam sahnesi mi kurulmuş?',
      valueTitle: 'Mütevazılık ve Çalışkanlık',
      valueNote:
        'Pahalı ve gösterişli eşyalar olmadan da sade masanda düzenli çalışarak büyük başarılara ulaşabilirsin; gerçek değer eşyada değil emektedir.',
      fallbackImage: '/media/modul4/modul4-k1b-oda-gercek.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm4_k2',
    code: 'K2',
    difficulty: 'Kolay',
    domain: 'Beslenme ve Tüketim',
    title: 'SAHNE K2 — Beslenme ve Tüketim Kıyaslaması',
    stagedImage: '/media/modul4/modul4-k2a-kahvalti-vitrin.jpg',
    realImage: '/media/modul4/modul4-k2b-kahvalti-gercek.jpg',
    fallbackImage: '/media/modul4/modul4-k2b-kahvalti-gercek.jpg',
    stagedCaption: 'Sıradan bir pazar sabahım! Mermer masada kusursuz lezzet!',
    realCaption:
      'Gerçek Hayat: Sıcak peynirli tost, taze domates-salatalık, birkaç zeytin ve bir bardak sütle sevgi dolu ev kahvaltısı.',
    correctTricks: ['dekor', 'isik'],
    tricksNote: 'Bu sahnede Yapay Lüks Dekor (mermer sunum/süsleme) ve Işık–Renk Abartısı kullanılmıştır.',
    web2EmbedUrl: '',
    debunkCard: {
      title: 'Sade ve Besleyici Bir Ev Sofrası, Gösterişli Tabaklardan Değerlidir!',
      fact: 'Yemek fotoğrafçılığında tabaklar yenmek için değil, kamerada parlak görünmek için dakikalarca ışık altında süslenir. Oysa bedenimizi büyüten ve sağlıklı tutan şey şuruplu süslü kuleler değil, sade ve besleyici ev yemekleridir.',
      tip: 'Aşırı parlatılmış lüks yemek paylaşımlarını kendi ev sofranla kıyaslama; ekranlar sadece en gösterişli anı seçip büyütür!',
      valueTitle: 'Tasarruf ve Şükür (Kanaatkârlık)',
      valueNote:
        'Evimizde sevgi ve emekle hazırlanan besleyici sofraların kıymetini bilmek, israftan kaçınmak ve kanaatkâr olmak bizi mutlu eder.',
      fallbackImage: '/media/modul4/modul4-k2b-kahvalti-gercek.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm4_k3',
    code: 'K3',
    difficulty: 'Orta',
    domain: 'Tatil ve Gezi',
    title: 'SAHNE K3 — Tatil ve Gezi Kıyaslaması',
    stagedImage: '/media/modul4/modul4-k3a-tatil-vitrin.jpg',
    realImage: '/media/modul4/modul4-k3b-tatil-gercek.jpg',
    fallbackImage: '/media/modul4/modul4-k3b-tatil-gercek.jpg',
    stagedCaption: 'Tüm yaz böyle kimsesiz, sakin ve kusursuz bir tatil!',
    realCaption:
      'Gerçek Hayat: Renkli şemsiyeler altında sohbet eden aileler, kumda oynayan çocuklar ve neşeli bir halk plajı günü.',
    correctTricks: ['kadraj', 'isik'],
    tricksNote: 'Bu sahnede Kadraj Kırpma (kalabalığı dışarıda bırakma) ve Işık–Renk Abartısı kullanılmıştır.',
    web2EmbedUrl: '',
    debunkCard: {
      title: 'Gerçek Mutluluk Kimsesiz Havuzlarda Değil, Sevdiklerinle Paylaştığın Anlardadır!',
      fact: 'Ekran paylaşımlarındaki "boş ve masalsı" tatil kareleri genellikle sabahın çok erken saatinde kalabalık yokken özel açılarla çekilir ve renkleri aşırı doyurulur. Gerçek tatil ise kahkahalar, sohbet ve samimi anlarla güzeldir.',
      tip: 'Kimsenin görünmediği aşırı renkli tatil karelerine baktığında şunu hatırla: Kameranın hemen arkasında büyük ihtimalle kalabalık ve sıradan bir gün vardır!',
      valueTitle: 'Aile, Dostluk ve Gerçekçilik',
      valueNote:
        'Bir tatilin veya hafta sonunun değerini pahalı oteller değil, ailen ve arkadaşlarınla kurduğun sıcak bağlar belirler.',
      fallbackImage: '/media/modul4/modul4-k3b-tatil-gercek.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm4_k4',
    code: 'K4',
    difficulty: 'Orta-Zor',
    domain: 'Dış Görünüş ve Öz Saygı',
    title: 'SAHNE K4 — Dış Görünüş ve Beden Filtresi',
    stagedImage: '/media/modul4/modul4-k4a-portre-vitrin.jpg',
    realImage: '/media/modul4/modul4-k4b-portre-gercek.jpg',
    fallbackImage: '/media/modul4/modul4-k4b-portre-gercek.jpg',
    stagedCaption: 'Sıfır filtre! Sabah kalktığım en doğal halim!',
    realCaption:
      'Gerçek Hayat: Doğal gün ışığında gerçek cilt dokusu, minik çiller, içten gülümseme çizgileri ve rüzgârda hafif dağılmış saçlar.',
    correctTricks: ['filtre', 'isik'],
    tricksNote: 'Bu sahnede Filtre–Pürüzsüzleştirme ve Işık–Renk Abartısı kullanılmıştır.',
    web2EmbedUrl: '',
    debunkCard: {
      title: 'Gerçek İnsanlar Plastik Heykel Değildir; Doğal Halinle Zaten Değerlisin!',
      fact: 'Güzellik filtreleri ve halka ışıklar insan cildindeki doğal gözenekleri, çilleri ve mimik çizgilerini silerek gerçekte hiç var olmayan porselen yüzler üretir. "Sıfır filtre" yazan pek çok paylaşımda bile otomatik yumuşatma efektleri açıktır.',
      tip: 'Aynadaki gerçek yüzünü asla ekranlardaki filtreli yüzlerle kıyaslama; çiller, gözenekler ve gülme çizgileri sağlıklı bir insan olmanın en doğal kanıtıdır!',
      valueTitle: 'Öz Saygı ve Dürüstlük',
      valueNote:
        'Kendini yapay filtrelere uydurmaya çalışmadan doğal halinle sevmek ve başkalarına da gerçekçi görünmek öz saygı ve dürüstlük değerini büyütür.',
      fallbackImage: '/media/modul4/modul4-k4b-portre-gercek.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm4_k5',
    code: 'K5',
    difficulty: 'Zor',
    domain: 'Sahne Arkası Gerçekliği',
    title: 'SAHNE K5 — "Mükemmel Hayat" Kamera Arkası',
    stagedImage: '/media/modul4/modul4-k5a-kamp-vitrin.jpg',
    realImage: '/media/modul4/modul4-k5b-kamp-gercek.jpg',
    fallbackImage: '/media/modul4/modul4-k5b-kamp-gercek.jpg',
    stagedCaption: 'Şehirden uzak, zahmetsiz ve masalsı doğa huzuru!',
    realCaption:
      'Gerçek Hayat: Çadırın hemen yanında tripod üstünde halka ışık, uzatma kabloları, çamurlu botlar ve arka planda asfalt otopark kenarı!',
    correctTricks: ['kadraj', 'dekor'],
    tricksNote: 'Bu sahnede Kadraj Kırpma (otoparkı gizleme) ve Yapay Lüks Dekor–Sahneleme (tripod, halka ışık) kullanılmıştır.',
    web2EmbedUrl: '',
    debunkCard: {
      title: 'Kendi 24 Saatlik Gerçek Hayatını, Başkasının 5 Dakikalık Çekim Sahnesiyle Kıyaslama!',
      fact: 'Ekranlarda "zahmetsiz ve mükemmel" görünen yaşam tarzı karelerinin arkasında halka ışıklar, kablolar, saatlerce süren kurulum ve kadrajın hemen dışında kalan sıradan bir otopark veya kalabalık bulunur.',
      tip: 'Kusursuz bir yaşam karesi gördüğünde zihninde kamerayı iki adım geriye çek: Çerçevenin dışında hangi kablolar ve hazırlıklar saklanıyor?',
      valueTitle: 'Sorgulayıcılık, Mütevazılık ve Öz Değer',
      valueNote:
        'Ekranlardaki seçilmiş vitrin anlarının gerçek hayatın tamamı olmadığını bilmek bizi kıyaslama mutsuzluğundan korur.',
      fallbackImage: '/media/modul4/modul4-k5b-kamp-gercek.jpg',
      web2EmbedUrl: '',
    },
  },
];

export const MODUL4_MATCHING = {
  instruction:
    'Şimdi 6 günlük yaşam cümlesini oku; her birini Vitrin Kıyaslaması (Yoksunluk Tuzağı) veya Öz Değer ve Gerçeklik Kalkanı kutusuna yerleştir.',
  boxes: [
    {
      id: 'vitrin',
      title: 'Vitrin Kıyaslaması (Yoksunluk Tuzağı)',
      badge: 'KIYASLAMA TUZAĞI',
    },
    {
      id: 'ozdeger',
      title: 'Öz Değer ve Gerçeklik Kalkanı',
      badge: 'GERÇEK DEĞER',
    },
  ],
  cards: [
    {
      id: 'm4-e2',
      text: 'Ekranlarda gördüğüm kusursuz karelerin kadraj dışında gerçek bir hazırlık süreci vardır.',
      correctBox: 'ozdeger',
      feedback: 'Doğru! Kurgulanmış kusursuzluğu tanıyan güçlü bir Gerçeklik Kalkanıdır.',
    },
    {
      id: 'm4-e1',
      text: 'Odası LED ışıklı ve dev ekranlı değilse iyi ders çalışılmaz.',
      correctBox: 'vitrin',
      feedback: 'Yakalandı! Eşyanın gösterişini başarının şartı sanan bir Vitrin Kıyaslamasıdır.',
    },
    {
      id: 'm4-e3',
      text: 'Filtresiz fotoğrafım yeterince pürüzsüz değil, kendimi eksik hissediyorum.',
      correctBox: 'vitrin',
      feedback: 'Tam isabet! Dijital filtreleri gerçek insan standardı sanan bir Göreli Yoksunluk tuzağıdır.',
    },
    {
      id: 'm4-e4',
      text: 'Sade çalışma masamda düzenli çalışarak harika başarılar elde edebilirim.',
      correctBox: 'ozdeger',
      feedback: 'Harika! Mütevazılık ve çalışkanlık değerini yansıtan sağlıklı bir öz değer cümlesidir.',
    },
    {
      id: 'm4-e6',
      text: 'Ailemle ve arkadaşlarımla geçirdiğim samimi anlar, gösterişli fotoğraflardan daha değerlidir.',
      correctBox: 'ozdeger',
      feedback: 'Mükemmel! Gerçek mutluluğun sevgi ve paylaşımda olduğunu bilen olgun bir bakış açısıdır.',
    },
    {
      id: 'm4-e5',
      text: 'Herkes lüks sonsuzluk havuzunda tatil yapıyor, bizim sade pikniğimiz çok sıkıcı.',
      correctBox: 'vitrin',
      feedback: 'Doğru tespit! Başkalarının seçilmiş vitrin anıyla kendi gerçek hayatını haksızca kıyaslayan bir düşüncedir.',
    },
  ],
};

export const MODUL4_CLOSING = {
  valuesQuestion:
    'Ekranlarda herkesin çok lüks, pürüzsüz ve hep kusursuz göründüğü paylaşımlara baktığında kendi hayatını eksik hissetmemek için hangi iki değer seni en güçlü biçimde korur?',
  valuesOptions: [
    {
      id: 'm4-val-mutevazilik',
      label: 'Mütevazılık ve Öz Saygı: Kendimi ve doğal halimi yapay filtrelerle kıyaslamadan sever, olduğum gibi değerli görürüm.',
      isCorrect: true,
    },
    {
      id: 'm4-val-celdirici',
      label: 'Vitrin Standartlarına Uyum: Ekranlarda öne çıkan düzen ve filtre standartlarına uymak kendimi daha iyi hissetmemi sağlar.',
      isCorrect: false,
      warning:
        'Unutma! Kusursuzluk yarışı mutsuzluk ve göreli yoksunluk üretir; gerçek hayat samimiyetiyle güzeldir!',
    },
    {
      id: 'm4-val-tasarruf',
      label: 'Tasarruf ve Gerçekçilik: Gösterişli ekran vitrinlerine özenip ihtiyaç dışı tüketim yerine gerçek yaşamımın kıymetini bilirim.',
      isCorrect: true,
    },
  ],
  reflectionPrompt:
    'Parlak vitrin katmanını kazıyıp altındaki gerçekliği gördüğünde aklından geçen en önemli düşünce ne oldu? Kısaca 1 cümleyle yaz:',
  celebration: {
    imageUrl: '/media/modul4/modul4-44-kapanis-kutlama.jpg',
    fallbackImage: '/media/modul4/modul4-44-kapanis-kutlama.jpg',
    badgeImageUrl: '/media/modul4/rozet-modul4-gerceklik-mimari.jpg',
    xp: 250,
    totalXp: 1000,
    rankTitle: 'Dijital Kalkan Ustası',
    badgeTitle: 'Gerçeklik Mimarı',
    message:
      'Muhteşem başarı, Dijital Kalkan Ustası! 4 eğitim modülünün tamamını (1000 / 1000 XP) başarıyla tamamladın. Artık hem zaman/mekân hatalarını, hem piksel önyargısını, hem ilk 3 saniye kancalarını hem de kurgulanmış kusursuzluk vitrinlerini tek bakışta çözebiliyorsun. Şimdi Dijital Ehliyetini kazanmak için son adım: Modül 5 — Dijital Direksiyon seni bekliyor!',
  },
};
