// Modül 3: İlk 3 Saniye Kancası ve 3S Protokolü — Eksiksiz V2 Veri Paketi
// Gerçek .mp4 videoları ve .jpg posterleri public/media/modul3/ klasöründe hazırdır;
// video yüklenemezse 9:16 poster/SVG + CSS animasyon + Web Audio API (hookAudioEngine.js) Katman 2 yedeği çalışır.

export const MODUL3_BANNER = {
  imageUrl: '/media/modul3/modul3-kapak-banner.jpg',
  fallbackImage: '/media/modul3/modul3-kapak-banner.jpg',
  title: 'Modül 3: İlk 3 Saniye Kancası ve 3S Protokolü',
  subtitle: 'Kısa dikey video akışlarındaki Bilişsel Darbe silahlarını [S]ABİTLE, [S]ESSİZE AL, [S]ORGULA ile durdur!',
};

export const MODUL3_WARMUP = {
  title: 'Isınma: "3 Saniyede Kalp Atışı" (6 Saniyelik Canlı Simülasyon)',
  durationSec: 6,
  hookPhaseEndSec: 3.5,
  hookHeadline: 'DUR! SAKIN GEÇME! 3 SANİYEDE HER ŞEY DEĞİŞECEK!',
  calmHeadline: 'Sakin ol! Sadece 3 saniyede dikkatini kaçırdık.',
  question: 'İlk 3 saniyede o kırmızı ışık, hızlı geri sayım sesi ve zıplayan yazıları gördüğünde ne hissettin?',
  options: [
    { id: 'merak_gerilim', label: 'Hemen ne olacağını merak edip gerildim' },
    { id: 'acele_baski', label: 'Acele etmem gerekiyormuş gibi hissettim' },
    { id: 'sakin_kaldim', label: 'Hiç etkilenmedim, sakin kaldım' },
  ],
  feedback:
    'İşte beynimizin çalışma masasına aynı anda ani ses, flaş ve zıplayan yazıların fırlatılmasına Bilişsel Darbe, bu yüzden doğru düşünmeye yer kalmamasına ise Bilişsel Sıkışma diyoruz. Şimdi kısa videolarda kullanılan 4 görsel-işitsel silahı ve bunları etkisizleştiren 3S Protokolünü tanıyalım!',
};

export const MODULE3_WEAPONS = [
  {
    id: 'w1',
    badge: 'Silah 1',
    title: 'Silah 1 — Görsel Şok',
    imageUrl: '/media/modul3/modul3-silah1-gorsel-sok.jpg',
    fallbackImage: '/media/modul3/modul3-silah1-gorsel-sok.jpg',
    web2EmbedUrl: '',
    description:
      'Aniden kameraya yaklaşan abartılı görüntüler, patlayan kırmızı-sarı ışık flaşları ve hızla değişen sahneler gözünü saniyeler içinde ekrana kilitler.',
    defense: '[S]ABİTLE: Görüntüyü dondur ve flaşı durdur.',
  },
  {
    id: 'w2',
    badge: 'Silah 2',
    title: 'Silah 2 — Ritmik ve Acil Ses',
    imageUrl: '/media/modul3/modul3-silah2-acil-ses.jpg',
    fallbackImage: '/media/modul3/modul3-silah2-acil-ses.jpg',
    web2EmbedUrl: '',
    description:
      'Kalp atışını hızlandıran sirenler, tiz geri sayım tikleri ve yüksek tempolu gerilim müzikleri beynine "acil bir tehlike veya fırsat var" alarmı yollar.',
    defense: '[S]ESSİZE AL: Sesi kapatıp çalışma masanı aç.',
  },
  {
    id: 'w3',
    badge: 'Silah 3',
    title: 'Silah 3 — Zıplayan Kinetik Kelimeler',
    imageUrl: '/media/modul3/modul3-silah3-kinetik-yazi.jpg',
    fallbackImage: '/media/modul3/modul3-silah3-kinetik-yazi.jpg',
    web2EmbedUrl: '',
    description:
      'Ekranın ortasında sürekli renk değiştiren, büyüyüp küçülen büyük harfli tuzak kelimeler ("ŞOK!", "GİZLENEN!", "SON DAKİKA!") sakin okumayı engeller.',
    defense: '[S]ESSİZE AL: Kinetik yazıları soy ve düz metni oku.',
  },
  {
    id: 'w4',
    badge: 'Silah 4',
    title: 'Silah 4 — Korku, Öfke veya Acele Çerçevelemesi',
    imageUrl: '/media/modul3/modul3-silah4-korku-acele.jpg',
    fallbackImage: '/media/modul3/modul3-silah4-korku-acele.jpg',
    web2EmbedUrl: '',
    description:
      '"Son 10 saniye!", "Bunu bilmeyen geri kalır!", "Senden saklıyorlar!" gibi duygusal baskılar seni düşünmeden paylaşmaya veya tıklamaya iter.',
    defense: '[S]ORGULA: Yalın metindeki mantık safsatasını yakala!',
  },
];

export const MODUL3_TRAFFIC_LIGHTS = [
  {
    color: 'red',
    code: '[S]ABİTLE',
    text: 'İlk 3 saniyedeki şoku fark et, videoyu dondur ve nefes al.',
  },
  {
    color: 'amber',
    code: '[S]ESSİZE AL',
    text: 'Müziği, sireni ve zıplayan yazıları sustur; sözü çıplak siyah-beyaz metne dök.',
  },
  {
    color: 'green',
    code: '[S]ORGULA',
    text: 'Yalın metindeki mantık safsatasını yakala ve bilimsel kanıtı sor!',
  },
];

export const MODULE3_CASES = [
  {
    id: 'm3_v1',
    code: 'V1',
    title: 'VİDEO V1 — Sınavda Neon Mavi Kalem Mucizesi!',
    duration: 10,
    difficulty: 'Kolay',
    audioProfile: 'upbeat_pop',
    videoUrl: '/media/modul3/modul3-v1-kalem.mp4',
    posterUrl: '/media/modul3/modul3-v1-kalem.jpg',
    fallbackImage: '/media/modul3/modul3-v1-kalem.jpg',
    web2EmbedUrl: '',
    weapons: ['Zıplayan Kinetik Kelimeler', 'Ritmik Hızlı Müzik'],
    kineticCues: [
      { start: 0, end: 3.5, text: 'ÖĞRETMENLER BUNU SÖYLEMİYOR!', color: 'yellow' },
      { start: 3.5, end: 7, text: 'SADECE BU KALEMLE +20 PUAN!', color: 'cyan' },
      { start: 7, end: 10, text: 'HEMEN KAYDET VE AL!', color: 'red' },
    ],
    segments: [
      {
        id: 'v1-s1',
        text: 'Öğretmenler bunu sizden gizliyor!',
        isFallacy: true,
        reason: 'Gizli bilgi kancası: İzleyicide merak ve güvensizlik uyandırır.',
      },
      {
        id: 'v1-s2',
        text: 'Yarın okulda yazılı sınavınız var.',
        isFallacy: false,
        reason: 'Zararsız ve sıradan bir durum cümlesidir.',
      },
      {
        id: 'v1-s3',
        text: 'Sadece bu neon mavi kalemle yazanların sınav notu otomatik olarak 20 puan artıyor!',
        isFallacy: true,
        reason: 'Sahte Neden-Sonuç: Kalem rengiyle sınav notu arasında hiçbir bilimsel bağ yoktur.',
      },
      {
        id: 'v1-s4',
        text: 'Hiç çalışmana gerek yok, bu kalemi hemen al!',
        isFallacy: true,
        reason: 'Emeksiz mucize vaadi ve acele tüketim baskısı.',
      },
    ],
    fallacyQuestion: {
      options: [
        'Sahte Neden-Sonuç (Batıl İlişkilendirme)',
        'Korkuya Başvurma ve Komplo',
        'Çoğunluğa Başvurma',
        'Yanlış Otorite',
      ],
      correctIndex: 0,
    },
    debunkCard: {
      title: 'Kalem Rengi Değil, Emek ve Anlama Not Kazandırır!',
      fact: 'Sınav başarısı kullandığın kalemin parlak renginden değil, düzenli çalışma, tekrar ve konuyu anlamaktan gelir. Birbiriyle ilgisi olmayan iki durum arasında sahte bağ kurmaya Sahte Neden-Sonuç Safsatası denir.',
      valueTitle: 'Akılcılık ve Çalışkanlık',
      valueNote:
        'Emeksiz mucize vaat eden parlak reklamlara kanmamak hem akılcılık hem de çalışma sorumluluğunun gereğidir.',
      fallbackImage: '/media/modul3/modul3-v1-kalem.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm3_v2',
    code: 'V2',
    title: 'VİDEO V2 — Son 10 Saniye: Ücretsiz 10.000 Oyun Elması!',
    duration: 10,
    difficulty: 'Kolay',
    audioProfile: 'countdown_alarm',
    videoUrl: '/media/modul3/modul3-v2-elmas.mp4',
    posterUrl: '/media/modul3/modul3-v2-elmas.jpg',
    fallbackImage: '/media/modul3/modul3-v2-elmas.jpg',
    web2EmbedUrl: '',
    weapons: ['Acil Geri Sayım Sesi', 'Görsel Şok'],
    kineticCues: [
      { start: 0, end: 3.5, text: 'SON 10 SANİYE! KAÇIRMA!', color: 'red' },
      { start: 3.5, end: 7, text: 'ÜCRETSİZ +10.000 OYUN ELMASI!', color: 'cyan' },
      { start: 7, end: 10, text: 'ŞİMDİ TIKLA, HAKKIN SİLİNİYOR!', color: 'yellow' },
    ],
    segments: [
      {
        id: 'v2-s1',
        text: 'Son 10 saniye, acele etmezsen bedava 10.000 oyun elması hakkın siliniyor!',
        isFallacy: true,
        reason: 'Yapay Aciliyet Baskısı: Beyni sıkıştırıp düşünmeden tıklatmayı hedefler.',
      },
      {
        id: 'v2-s2',
        text: 'Birçok çocuk boş zamanlarında dijital oyun oynamayı sever.',
        isFallacy: false,
        reason: 'Genel ve zararsız bir bilgidir.',
      },
      {
        id: 'v2-s3',
        text: 'Sadece ilk 50 kişiye açık bu gizli bağlantıya hemen tıklayıp hesap şifreni yaz!',
        isFallacy: true,
        reason: 'Yapay Kıtlık ve Şifre Avcılığı (Oltalama): Güvenilir hiçbir oyun dış bağlantıdan şifre istemez.',
      },
    ],
    fallacyQuestion: {
      options: [
        'Sahte Neden-Sonuç',
        'Yapay Aciliyet ve Kıtlık Baskısı',
        'Çoğunluğa Başvurma',
        'Yanlış Otorite',
      ],
      correctIndex: 1,
    },
    debunkCard: {
      title: 'Seni Saniyeler İçinde Aceleye Getiren Ekran Tuzaktır!',
      fact: 'Geri sayım tikleri ve kırmızı alarm ışıkları kalp atışını hızlandırarak şifreni koruma refleksini zayıflatır. Ücretsiz dev ödül karşılığında şifre veya dış bağlantı isteyen her içerik oltalama (hesap çalma) tuzağıdır.',
      valueTitle: 'Sabır, Öz Denetim ve Dijital Güvenlik',
      valueNote:
        'Acele ettiren geri sayımlar karşısında sabırla durup şifreni ve kişisel verilerini korumak öz denetimin en önemli kanıtıdır.',
      fallbackImage: '/media/modul3/modul3-v2-elmas.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm3_v3',
    code: 'V3',
    title: 'VİDEO V3 — Limonlu Gazozla 1 Ayda 10 Santim Boy Uzatma!',
    duration: 10,
    difficulty: 'Orta',
    audioProfile: 'dramatic_pop',
    videoUrl: '/media/modul3/modul3-v3-gazoz.mp4',
    posterUrl: '/media/modul3/modul3-v3-gazoz.jpg',
    fallbackImage: '/media/modul3/modul3-v3-gazoz.jpg',
    web2EmbedUrl: '',
    weapons: ['Görsel Şok', 'Zıplayan Kinetik Kelimeler'],
    kineticCues: [
      { start: 0, end: 3.5, text: 'BİLİM İNSANLARI ŞOKTA!', color: 'red' },
      { start: 3.5, end: 7, text: '1 AYDA +10 CM BOY UZATMA!', color: 'yellow' },
      { start: 7, end: 10, text: 'HER GECE İÇ, HEMEN PAYLAŞ!', color: 'cyan' },
    ],
    segments: [
      {
        id: 'v3-s1',
        text: 'Bilim insanları bu karışımı görünce şok oldu!',
        isFallacy: true,
        reason: 'Abartılı şok kancası: Hangi bilim insanı olduğu belli değil.',
      },
      {
        id: 'v3-s2',
        text: 'Büyüme çağında sağlıklı beslenmek ve düzenli uyumak önemlidir.',
        isFallacy: false,
        reason: 'Bilimsel olarak doğru ve güvenilir bir sağlık bilgisidir.',
      },
      {
        id: 'v3-s3',
        text: 'Her gece yatmadan önce şekerli gazozun içine limon sıkan çocuklar bir ayda 10 santim uzuyor!',
        isFallacy: true,
        reason: 'Kanıtsız Mucize İddiası: Şekerli gazoz boy uzatmaz, aksine diş ve mide sağlığına zarar verir.',
      },
      {
        id: 'v3-s4',
        text: 'İsimleri gizli uzmanlar bunu onayladı, hemen dene!',
        isFallacy: true,
        reason: 'Anonim/Sahte Otorite: Adı ve kurumu belli olmayan uzman kanıt sayılmaz.',
      },
    ],
    fallacyQuestion: {
      options: [
        'Çoğunluğa Başvurma',
        'Korkuya Başvurma',
        'Kanıtsız Mucize ve Anonim Otorite',
        'Yapay Aciliyet',
      ],
      correctIndex: 2,
    },
    debunkCard: {
      title: 'İsmi ve Kaynağı Olmayan "Şok" Sağlık İddialarına İnanma!',
      fact: 'Büyüme genetik yapıya, dengeli beslenmeye, spora ve düzenli uykuya bağlıdır. Hiçbir üniversite veya tıp kurumu adı vermeden "bilim insanları şokta" diyen mucize karışımlar hem asılsızdır hem sağlığa zarar verebilir.',
      valueTitle: 'Sorgulayıcılık ve Sağlık Bilinci',
      valueNote:
        'Beden sağlığımızı ilgilendiren bilgileri kaynağı belirsiz kısa videolardan değil, hekimlerden ve güvenilir sağlık kurumlarından doğrulamalıyız.',
      fallbackImage: '/media/modul3/modul3-v3-gazoz.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm3_v4',
    code: 'V4',
    title: 'VİDEO V4 — Sınıftaki Herkes Bu Işıklı Çantaya Geçti!',
    duration: 10,
    difficulty: 'Orta',
    audioProfile: 'trend_bass',
    videoUrl: '/media/modul3/modul3-v4-canta.mp4',
    posterUrl: '/media/modul3/modul3-v4-canta.jpg',
    fallbackImage: '/media/modul3/modul3-v4-canta.jpg',
    web2EmbedUrl: '',
    weapons: ['Ritmik Hızlı Müzik', 'Zıplayan Kinetik Kelimeler', 'Kıyaslama Baskısı'],
    kineticCues: [
      { start: 0, end: 3.5, text: 'HÂLÂ ESKİ ÇANTAYI MI TAKIYORSUN?', color: 'yellow' },
      { start: 3.5, end: 7, text: '1 MİLYON ÖĞRENCİ ALDI!', color: 'cyan' },
      { start: 7, end: 10, text: 'HERKES ALDI, SAKIN GERİ KALMA!', color: 'red' },
    ],
    segments: [
      {
        id: 'v4-s1',
        text: 'Hâlâ eski sade çantanı mı takıyorsun, çok geri kaldın!',
        isFallacy: true,
        reason: 'Utandırma ve dışlanma baskısı kurarak ihtiyaç dışı tüketime iter.',
      },
      {
        id: 'v4-s2',
        text: 'Okul çantaları defter ve kitap taşımak için kullanılır.',
        isFallacy: false,
        reason: 'Doğru ve nesnel bir tanımdır.',
      },
      {
        id: 'v4-s3',
        text: 'Sınıftaki neredeyse herkes bu pahalı ışıklı çantayı aldı!',
        isFallacy: true,
        reason: 'Abartılı çoğunluk iddiasıyla akran baskısı oluşturur.',
      },
      {
        id: 'v4-s4',
        text: 'Milyonlarca kişi aldığına göre kesinlikle en iyisi budur, sen de hemen aldır!',
        isFallacy: true,
        reason: 'Çoğunluğa Başvurma (Sürü Psikolojisi): Bir ürünün çok satılması senin ihtiyacın olduğunu kanıtlamaz.',
      },
    ],
    fallacyQuestion: {
      options: [
        'Çoğunluğa Başvurma (Sürü Psikolojisi)',
        'Korkuya Başvurma ve Komplo',
        'Sahte Neden-Sonuç',
        'Yapay Aciliyet',
      ],
      correctIndex: 0,
    },
    debunkCard: {
      title: '"Herkes Aldı" Demek, "Senin İhtiyacın Var" Demek Değildir!',
      fact: 'Reklam videoları sıkça milyonlarca kişinin aynı ürünü aldığını söyleyerek geri kalma korkusu yaratır. Bir eşyanın popüler olması, senin sağlam çantanı bırakıp yenisini almanı gerektirmez.',
      valueTitle: 'Tasarruf, Mütevazılık ve Öz Denetim',
      valueNote:
        'Sürü psikolojisine kapılmadan gerçekten ihtiyacımız olup olmadığına göre karar vermek tasarruf ve mütevazılık değerini yaşatır.',
      fallbackImage: '/media/modul3/modul3-v4-canta.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm3_v5',
    code: 'V5',
    title: 'VİDEO V5 — Ekranlar ve Tabletler Gece Rüyalarını Lazerle Kaydediyor!',
    duration: 10,
    difficulty: 'Orta-Zor',
    audioProfile: 'thriller_siren',
    videoUrl: '/media/modul3/modul3-v5-ruya.mp4',
    posterUrl: '/media/modul3/modul3-v5-ruya.jpg',
    fallbackImage: '/media/modul3/modul3-v5-ruya.jpg',
    web2EmbedUrl: '',
    weapons: ['Gerilim Sireni', 'Karanlık Görsel Şok', 'Korku Çerçevelemesi'],
    kineticCues: [
      { start: 0, end: 3.5, text: 'BUNU SENDEN GİZLİYORLAR!', color: 'red' },
      { start: 3.5, end: 7, text: 'RÜYALARIN FİLME ALINIYOR!', color: 'yellow' },
      { start: 7, end: 10, text: 'HEMEN 10 ARKADAŞINA GÖNDER!', color: 'red' },
    ],
    segments: [
      {
        id: 'v5-s1',
        text: 'Teknoloji şirketleri bu korkunç gerçeği senden gizliyor!',
        isFallacy: true,
        reason: 'Komplo ve gizli tehlike çerçevelemesiyle korku uyandırır.',
      },
      {
        id: 'v5-s2',
        text: 'Gece uyurken tablet ve telefonları yataktan uzak tutmak uyku kalitesi için faydalıdır.',
        isFallacy: false,
        reason:
          'Tebrikler, bunu seçmediysen harika! Bu cümle bilimsel olarak doğru bir sağlık bilgisidir; yalanı inandırıcı kılmak için araya gizlenmiştir.',
      },
      {
        id: 'v5-s3',
        text: 'Gece odanda açık kalan ekranlar görünmez lazerle rüyalarını filme alıp internete yüklüyor!',
        isFallacy: true,
        reason: 'Bilimsel olarak imkânsız korku uydurması.',
      },
      {
        id: 'v5-s4',
        text: 'Korkunç tehlikeyi durdurmak için bu videoyu hemen 10 arkadaşına gönder!',
        isFallacy: true,
        reason: 'Korku yoluyla zincir paylaşım ve etkileşim toplama tuzağı.',
      },
    ],
    fallacyQuestion: {
      options: [
        'Çoğunluğa Başvurma',
        'Korkuya Başvurma ve Komplo Safsatası',
        'Sahte Neden-Sonuç',
        'Kanıtsız Mucize',
      ],
      correctIndex: 1,
    },
    debunkCard: {
      title: 'Yalanların Arasına Bazen Küçük Bir Doğru Bilgi Saklanır!',
      fact: 'Ekranları uyurken yataktan uzak tutmak gerçekten sağlıklıdır; ancak telefonların lazerle rüyaları filme alması bilimsel olarak imkânsızdır. Korkutucu komplo videoları bu karışımla seni panikletip zincir paylaşım yaptırmayı amaçlar.',
      valueTitle: 'Akılcılık ve Sorumluluk',
      valueNote:
        'Korku yayan asılsız söylentileri doğrulamadan arkadaşlarına iletmemek, dijital dünyada toplumsal sorumluluk göstergesidir.',
      fallbackImage: '/media/modul3/modul3-v5-ruya.jpg',
      web2EmbedUrl: '',
    },
  },
  {
    id: 'm3_v6',
    code: 'V6',
    title: 'VİDEO V6 — 3 Milyon Takipçili Fenomen: Piramitleri Uzaylılar Yaptı!',
    duration: 10,
    difficulty: 'Zor',
    audioProfile: 'epic_mystery',
    videoUrl: '/media/modul3/modul3-v6-piramit.mp4',
    posterUrl: '/media/modul3/modul3-v6-piramit.jpg',
    fallbackImage: '/media/modul3/modul3-v6-piramit.jpg',
    web2EmbedUrl: '',
    weapons: ['Görsel Şok', 'Epik Gerilim Müziği', 'Zıplayan Kinetik Kelimeler', 'Komplo Çerçevelemesi'],
    kineticCues: [
      { start: 0, end: 3.5, text: 'TARİH KİTAPLARI YALAN SÖYLÜYOR!', color: 'red' },
      { start: 3.5, end: 7, text: '3 MİLYON TAKİPÇİ — BANA GÜVEN!', color: 'yellow' },
      { start: 7, end: 10, text: 'GERÇEĞİ SAKLIYORLAR! YORUMA YAZ!', color: 'cyan' },
    ],
    segments: [
      {
        id: 'v6-s1',
        text: 'Okuldaki tarih kitaplarının hepsi yalan söylüyor!',
        isFallacy: true,
        reason: 'Kanıt göstermeden güvenilir bilimsel kaynaklara saldıran sansasyonel kanca.',
      },
      {
        id: 'v6-s2',
        text: 'Mısır piramitleri binlerce yıl önce büyük kireçtaşı bloklarla inşa edilmiştir.',
        isFallacy: false,
        reason: 'Arkeolojik olarak doğrulanmış nesnel bir tarih bilgisidir.',
      },
      {
        id: 'v6-s3',
        text: 'Benim 3 milyon takipçim var, bana güvenin; eski insanlar bu ağır taşları taşıyamazdı, demek ki piramitleri kesinlikle uzaylılar yaptı!',
        isFallacy: true,
        reason:
          'Yanlış Otorite (takipçi sayısı uzmanlık değildir) + Cehalete Başvurma ("nasıl yapıldığını bilmiyorum, o halde uzaylı yapmıştır").',
      },
      {
        id: 'v6-s4',
        text: 'Bilim insanları bu sırrı bilerek gizliyor!',
        isFallacy: true,
        reason: 'Kanıtsız komplo iddiası.',
      },
    ],
    fallacyQuestion: {
      options: [
        'Yanlış Otorite ve Cehalete Başvurma',
        'Yapay Aciliyet ve Kıtlık',
        'Çoğunluğa Başvurma',
        'Sahte Neden-Sonuç',
      ],
      correctIndex: 0,
    },
    debunkCard: {
      title: 'Milyonlarca Takipçi, Tarih veya Bilim Uzmanlığı Demek Değildir!',
      fact: 'Arkeologlar eski Mısırlıların piramit taşlarını ahşap kızaklar, ıslak kum ve rampalar yardımıyla binlerce işçinin emeğiyle nasıl taşıdığını yazılı papirüsler ve kazılarla kanıtlamıştır. Takipçi sayısını kanıt gibi göstermek Yanlış Otorite safsatasıdır.',
      valueTitle: 'Dürüstlük, Bilime Saygı ve Sorgulayıcılık',
      valueNote:
        'İddianın doğruluğunu konuşan kişinin popülerliğine göre değil, arkeolojik ve bilimsel kanıtlara göre değerlendirmeliyiz.',
      fallbackImage: '/media/modul3/modul3-v6-piramit.jpg',
      web2EmbedUrl: '',
    },
  },
];

export const MODUL3_MATCHING = {
  instruction: 'Şimdi 6 kısa kanca cümlesini doğru mantık safsatası kutusuna yerleştirerek bilişsel darbeyi boz!',
  boxes: [
    { id: 'mucize', title: 'Sahte Neden-Sonuç / Kanıtsız Mucize' },
    { id: 'aciliyet_korku', title: 'Yapay Aciliyet / Korku ve Komplo' },
    { id: 'cogunluk', title: 'Çoğunluğa Başvurma (Sürü Psikolojisi)' },
    { id: 'otorite', title: 'Yanlış Otorite / Cehalete Başvurma' },
  ],
  cards: [
    {
      id: 'm3-k1',
      text: 'Sadece bu neon mavi kalemle yazanların sınav notu otomatik 20 puan artıyor!',
      box: 'mucize',
      feedback: 'Doğru! İlgisiz iki şey arasında kurulan Sahte Neden-Sonuç safsatasıdır.',
    },
    {
      id: 'm3-k2',
      text: 'Her gece limonlu gazoz içenler 1 ayda 10 santim uzuyor, bilim insanları şokta!',
      box: 'mucize',
      feedback: 'Tam isabet! Kaynağı olmayan Kanıtsız Mucize ve Anonim Otorite tuzağıdır.',
    },
    {
      id: 'm3-k3',
      text: 'Son 10 saniye! Hemen tıklayıp şifreni yazmazsan bedava 10.000 elmas siliniyor!',
      box: 'aciliyet_korku',
      feedback: 'Harika! Düşünmeni engellemek için kurgulanmış Yapay Aciliyet ve oltalama tuzağıdır.',
    },
    {
      id: 'm3-k4',
      text: 'Gece açık kalan ekranlar lazerle rüyalarını kaydediyor, hemen 10 arkadaşına at!',
      box: 'aciliyet_korku',
      feedback: 'Doğru! Korku ve komplo yoluyla zincir paylaşım yaptırmaya çalışıyor.',
    },
    {
      id: 'm3-k5',
      text: 'Milyonlarca öğrenci bu pahalı ışıklı çantayı aldı, herkes aldığına göre en iyisi budur!',
      box: 'cogunluk',
      feedback: 'Bravo! Sürü psikolojisiyle ihtiyaç dışı tüketime yönlendiren Çoğunluğa Başvurma safsatasıdır.',
    },
    {
      id: 'm3-k6',
      text: 'Benim 3 milyon takipçim var, bana güvenin; piramitleri kesinlikle uzaylılar yaptı!',
      box: 'otorite',
      feedback: 'Mükemmel! Takipçi sayısını bilimsel uzmanlık gibi sunan Yanlış Otorite safsatasıdır.',
    },
  ],
};

export const MODUL3_CLOSING = {
  valuesQuestion:
    'İlk 3 saniyesinde siren sesi, kırmızı yazılar ve "ACİL PAYLAŞ!" uyarısı olan bir kısa video gördüğünde hemen paylaşmak yerine 3S (Sabitle – Sessize Al – Sorgula) yöntemini uygulamak hangi iki değerimizi güçlendirir?',
  valuesOptions: [
    {
      id: 'm3-val-ozdenetim',
      label: 'Öz Denetim ve Sabır: Ani ses ve görüntü şoku karşısında duygularımı frenler, acele karar vermem.',
      isCorrect: true,
    },
    {
      id: 'm3-val-sorumluluk',
      label: 'Sorgulayıcılık ve Sorumluluk: Söylentiyi ve mantık safsatasını kanıtla denetlemeden kimseye yaymam.',
      isCorrect: true,
    },
    {
      id: 'm3-val-celdirici',
      label: 'Hızlı Tepki Yarışı: İlk 3 saniyede heyecanlandıysam hemen paylaşırım.',
      isCorrect: false,
      warning:
        'Hatırla! İlk 3 saniyede acele ettiren ekranlar beyninde Bilişsel Sıkışma yaratmak istiyordur. Önce Sabitle!',
    },
  ],
  reflectionPrompt:
    'Kısa videoyu sessize alıp sadece düz siyah-beyaz metni okuduğunda ne fark ettin? Kısaca 1 cümleyle yaz:',
  celebration: {
    imageUrl: '/media/modul3/modul3-34-kapanis-kutlama.jpg',
    fallbackImage: '/media/modul3/modul3-34-kapanis-kutlama.jpg',
    badgeImageUrl: '/media/modul3/rozet-modul3-kanca-kirici.jpg',
    xp: 250,
    rankTitle: 'Kanca Uzmanı',
    badgeTitle: 'Kanca Kırıcı',
    message:
      'Tebrikler Kanca Uzmanı! Artık ilk 3 saniyedeki ses ve görüntü darbelerini 3S kalkanınla anında durdurabiliyorsun. Sıradaki durağımızda ekranlardaki sahte lüks ve kusursuzluk sahnelerinin arkasındaki gerçekliği kazıyarak ortaya çıkaracağız: Modül 4 — Kurgulanmış Kusursuzluk Mutfağı seni bekliyor!',
  },
};
