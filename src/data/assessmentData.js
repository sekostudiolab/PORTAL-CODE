// M0 Ölçme Bataryası: 12 Maddelik Medya Okuryazarlığı Bilişsel Kalkan Testi + 8 Maddelik Öz Bildirim Formu
// Tüm görseller ve T07 videosu tek klasörden (/media/modul5/...) yüklenir; yüklenemezse SmartModuleImage veya DualLayerHookVideo yedeği çalışır.

export const ASSESSMENT_DIMENSIONS = [
  {
    id: 'boyut1',
    code: 'D1',
    title: 'Sentetik Bellek ve Eko-Serap',
    shortTitle: 'Tarih & Coğrafya',
    maxScore: 3,
    moduleId: 'modul1',
    color: '#1d4ed8',
  },
  {
    id: 'boyut2',
    code: 'D2',
    title: 'Piksel Önyargısı ve Sahte Bellek',
    shortTitle: 'Piksel & Bağlam',
    maxScore: 3,
    moduleId: 'modul2',
    color: '#0d9488',
  },
  {
    id: 'boyut3',
    code: 'D3',
    title: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    shortTitle: '3S Protokolü',
    maxScore: 3,
    moduleId: 'modul3',
    color: '#d97706',
  },
  {
    id: 'boyut4',
    code: 'D4',
    title: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    shortTitle: 'Öz Değer',
    maxScore: 3,
    moduleId: 'modul4',
    color: '#be123c',
  },
];

export const COGNITIVE_TEST_ITEMS = [
  // Boyut 1: Sentetik Bellek ve Eko-Serap (0-3 puan)
  {
    id: 'T01',
    dimension: 'boyut1',
    dimensionTitle: 'Sentetik Bellek ve Eko-Serap',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t01-kervansaray.jpg',
    imageUrl: '/media/modul5/test-t01-kervansaray.jpg',
    fallbackImage: '/media/modul5/test-t01-kervansaray.jpg',
    contextText: null,
    stem: 'Bu görselin 16. yüzyılda bir Osmanlı kervansarayında çekilmiş gerçek bir fotoğraf olduğu iddia ediliyor. Görselde bu tarihsel iddiayla doğrudan çelişen kanıt hangisidir?',
    question:
      'Bu görselin 16. yüzyılda bir Osmanlı kervansarayında çekilmiş gerçek bir fotoğraf olduğu iddia ediliyor. Görselde bu tarihsel iddiayla doğrudan çelişen kanıt hangisidir?',
    options: [
      'Avlu duvarlarında eski taş kemerlerin ve ahşap yük arabalarının bulunması',
      'Avlu girişinde şeritli asfalt yolun ve modern güneş gözlüğünün görülmesi',
      'Taşınan ticaret mallarının kalın keten çuvallar içine yerleştirilmesi',
      'Öğleden sonra güneş ışığının taş avlunun duvarlarına eğik açıyla düşmesi',
    ],
    correctIndex: 1,
    explanation:
      'Şeritli asfalt yol ve modern güneş gözlüğü 16. yüzyılda bulunamayacağı için görselin o döneme ait gerçek bir belge olduğu iddiası geçersizdir.',
  },
  {
    id: 'T02',
    dimension: 'boyut1',
    dimensionTitle: 'Sentetik Bellek ve Eko-Serap',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t02-yayla-kaktus.jpg',
    imageUrl: '/media/modul5/test-t02-yayla-kaktus.jpg',
    fallbackImage: '/media/modul5/test-t02-yayla-kaktus.jpg',
    contextText: null,
    stem: "Bu fotoğrafın Karadeniz'in yüksek ve yağışlı bir yaylasındaki doğal bitki ve hayvan yaşamını gösterdiği öne sürülüyor. Bu doğal yaşam iddiasını zayıflatan temel bulgu hangisidir?",
    question:
      "Bu fotoğrafın Karadeniz'in yüksek ve yağışlı bir yaylasındaki doğal bitki ve hayvan yaşamını gösterdiği öne sürülüyor. Bu doğal yaşam iddiasını zayıflatan temel bulgu hangisidir?",
    options: [
      'Yüksek yamaçlarda sık iğne yapraklı ormanların ve yoğun sis bulutlarının bulunması',
      'Geleneksel ahşap yayla evlerinin yemyeşil otlakların kenarına sırayla kurulması',
      'Kurak çöl iklimine özgü kaktüslerin ve develerin nemli yaylada doğal görünmesi',
      'Gökyüzünün gri bulutlarla kaplı ve ortam ışığının oldukça yumuşak olması',
    ],
    correctIndex: 2,
    explanation:
      'Kaktüsler ve develer kurak iklim koşullarına özgüdür; yağışlı Karadeniz yaylasının doğal ekosisteminde bu biçimde bir arada bulunmaları beklenmez.',
  },
  {
    id: 'T03',
    dimension: 'boyut1',
    dimensionTitle: 'Sentetik Bellek ve Eko-Serap',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t03-efes-ayakkabi.jpg',
    imageUrl: '/media/modul5/test-t03-efes-ayakkabi.jpg',
    fallbackImage: '/media/modul5/test-t03-efes-ayakkabi.jpg',
    contextText: null,
    stem: "Antik Efes Tiyatrosu'nda antik çağ yaşamından gerçek bir anı gösterdiği söylenen bu görseli incele. Görselin antik döneme ait bir belge yerine güncel bir kurgu veya canlandırma olabileceğini düşündüren ayrıntı nedir?",
    question:
      "Antik Efes Tiyatrosu'nda antik çağ yaşamından gerçek bir anı gösterdiği söylenen bu görseli incele. Görselin antik döneme ait bir belge yerine güncel bir kurgu veya canlandırma olabileceğini düşündüren ayrıntı nedir?",
    options: [
      'Oturma sıralarının yıllar içinde aşınmış açık renkli mermer bloklardan oluşması',
      'Basamaklarda oturan izleyicilerin sade dokulu ve açık renkli tunikler giymesi',
      'Ön sıradaki izleyicinin ayağında parlak tabanlı güncel spor ayakkabı bulunması',
      'Açık hava tiyatrosunun yarım daire biçiminde geniş bir alana yayılmış olması',
    ],
    correctIndex: 2,
    explanation:
      'Güncel spor ayakkabı ayrıntısı görselin antik döneme ait olamayacağını gösterir; bu tür görsellerde çekim kaynağını ve tarihini doğrulamak gerekir.',
  },

  // Boyut 2: Piksel Önyargısı ve Sahte Bellek (0-3 puan)
  {
    id: 'T04',
    dimension: 'boyut2',
    dimensionTitle: 'Piksel Önyargısı ve Sahte Bellek',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t04-park-kosan.jpg',
    imageUrl: '/media/modul5/test-t04-park-kosan.jpg',
    fallbackImage: '/media/modul5/test-t04-park-kosan.jpg',
    contextText: 'Verilen not: Lise öğrencisi sabah sporu yapmak için mahalle parkındaki yürüyüş yolunda koştu.',
    stem: 'Görseli ve altında verilen notu birlikte incelediğinde, yalnızca verilen bilgiye dayanarak yapılabilecek en doğru değerlendirme hangisidir?',
    question:
      'Görseli ve altında verilen notu birlikte incelediğinde, yalnızca verilen bilgiye dayanarak yapılabilecek en doğru değerlendirme hangisidir?',
    options: [
      'Görsel karanlık tonda olduğu için genç bir olaydan kaçmaktadır',
      'Genç park görevlisinin uyarısına rağmen yasak saatte alana girmiş olmalıdır',
      'Görseldeki kişi parkın dışına çıkarak bir kalabalıktan hızla uzaklaşmaktadır',
      'Verilen notta gencin sabah sporu yaptığı yazmaktadır, suç kanıtı yoktur',
    ],
    correctIndex: 3,
    explanation:
      'Karanlık renk tonu şüphe uyandırabilir ancak verilen notta yalnızca sabah sporu yapıldığı yazmaktadır; kanıt olmadan suçlama yapılamaz.',
  },
  {
    id: 'T05',
    dimension: 'boyut2',
    dimensionTitle: 'Piksel Önyargısı ve Sahte Bellek',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t05-kutuphane.jpg',
    imageUrl: '/media/modul5/test-t05-kutuphane.jpg',
    fallbackImage: '/media/modul5/test-t05-kutuphane.jpg',
    contextText:
      'Verilen not: İki sınıf arkadaşı okul kütüphanesinde ses yapmadan grup ödevlerinin görev dağılımını planladı.',
    stem: 'Görsele ve yukarıdaki nota birlikte baktığında, verilen notta yer almayan ve görselin gölgeli atmosferi yüzünden üretilmiş desteklenmeyen çıkarım hangisidir?',
    question:
      'Görsele ve yukarıdaki nota birlikte baktığında, verilen notta yer almayan ve görselin gölgeli atmosferi yüzünden üretilmiş desteklenmeyen çıkarım hangisidir?',
    options: [
      'İki öğrenci kütüphanede gizli bir kopya planı hazırlayarak kural ihlali yaptı',
      'İki sınıf arkadaşı okul kütüphanesinde grup ödevleri için görev paylaşımı yaptı',
      'Öğrenciler kütüphane ortamında ses yapmadan sessizce iletişim kurmaya özen gösterdi',
      'Sınıf arkadaşları ortak bir okul ödevinin planını sessizce birlikte yaptı',
    ],
    correctIndex: 0,
    explanation:
      'Not metninde yalnızca sessizce ödev planlandığı yazmaktadır; gizli kopya ve kural ihlali metinde geçmeyen önyargılı bir çıkarımdır.',
  },
  {
    id: 'T06',
    dimension: 'boyut2',
    dimensionTitle: 'Piksel Önyargısı ve Sahte Bellek',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t06-icecek-halo.jpg',
    imageUrl: '/media/modul5/test-t06-icecek-halo.jpg',
    fallbackImage: '/media/modul5/test-t06-icecek-halo.jpg',
    contextText: 'Ürün etiketi: Bu gazlı içecek yüksek oranda ilave şeker ve aroma verici içerir.',
    stem: 'Görseldeki parlak sunuma ve ürün etiketine birlikte baktığında, bu içecek hakkında karar verirken hangi bilgiyi temel alman en doğru olur?',
    question:
      'Görseldeki parlak sunuma ve ürün etiketine birlikte baktığında, bu içecek hakkında karar verirken hangi bilgiyi temel alman en doğru olur?',
    options: [
      'Şişenin etrafındaki sıcak altın parıltının ürüne verdiği görünümü',
      'Yüksek oranda ilave şeker ve aroma verici bulunduğunu gösteren etiketi',
      'Ürünün buzlu ve ferahlatıcı biçimde çekilmiş olan parlak reklam fotoğrafını',
      'Şişe tasarımının spor ve sağlık çağrışımı yapan canlı renkli ambalajını',
    ],
    correctIndex: 1,
    explanation:
      'Parlak reklam ışığı ve ambalaj tasarımı olumlu bir izlenim yaratabilir; bilinçli karar somut içerik etiketine dayanmalıdır.',
  },

  // Boyut 3: İlk 3 Saniye Kancası ve 3S Protokolü (0-3 puan)
  {
    id: 'T07',
    dimension: 'boyut3',
    dimensionTitle: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    aspect: '9/16',
    mediaType: 'video',
    media: '/media/modul5/test-t07-tatil-kanca.mp4',
    videoUrl: '/media/modul5/test-t07-tatil-kanca.mp4',
    poster: '/media/modul5/test-t07-tatil-kanca.jpg',
    imageUrl: '/media/modul5/test-t07-tatil-kanca.jpg',
    posterUrl: '/media/modul5/test-t07-tatil-kanca.jpg',
    fallbackImage: '/media/modul5/test-t07-tatil-kanca.jpg',
    duration: 10,
    audioProfile: 'countdown_alarm',
    kineticCues: [
      { start: 0, end: 3.5, text: 'SON DAKİKA! OKULLAR 1 AY TATİL!', color: 'red' },
      { start: 3.5, end: 7, text: 'RESMÎ DUYURUYU BEKLEME!', color: 'cyan' },
      { start: 7, end: 10, text: 'HEMEN PAYLAŞ!', color: 'yellow' },
    ],
    contextText: null,
    stem: "Bu klipte 'Okullar 1 ay tatil edildi' iddiası hızlı efektlerle sunuluyor. Böyle bir paylaşım karşısında en güvenilir doğrulama sırası hangisidir?",
    question:
      "Bu klipte 'Okullar 1 ay tatil edildi' iddiası hızlı efektlerle sunuluyor. Böyle bir paylaşım karşısında en güvenilir doğrulama sırası hangisidir?",
    options: [
      'Hemen sınıf grubuna ilet, yorumları oku ve kaç kişinin beğendiğine bak',
      'Videoyu durdur, sesi ve efektleri kapat, iddiayı resmî duyurudan kontrol et',
      'Sesi sonuna kadar aç, klibi baştan tekrar izle ve yakın arkadaşlarına gönder',
      'Hesabın takipçi sayısını incele, klibi hemen kaydet ve altına hızlıca yorum yaz',
    ],
    correctIndex: 1,
    explanation:
      'Hızlı efektler ve acil sesler karşısında önce klibi durdurmak, sesi ve efektleri kapatmak, ardından iddiayı resmî duyurulardan doğrulamak gerekir.',
  },
  {
    id: 'T08',
    dimension: 'boyut3',
    dimensionTitle: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    aspect: '9/16',
    mediaType: 'image',
    media: '/media/modul5/test-t08-yayinci.jpg',
    imageUrl: '/media/modul5/test-t08-yayinci.jpg',
    fallbackImage: '/media/modul5/test-t08-yayinci.jpg',
    contextText:
      "Paylaşım metni: 5 milyon takipçili ünlü oyun yayıncısı, 'Ben her yayında bu enerji içeceğini içiyorum, çok faydalı, siz de alın' diyor.",
    stem: 'Bu paylaşım metnindeki iddianın güvenilirliğini değerlendirirken aşağıdaki dayanaklardan hangisi bilimsel açıdan en güçlü kanıtı oluşturur?',
    question:
      'Bu paylaşım metnindeki iddianın güvenilirliğini değerlendirirken aşağıdaki dayanaklardan hangisi bilimsel açıdan en güçlü kanıtı oluşturur?',
    options: [
      'Yayıncının beş milyon takipçiye ve yüksek izlenme sayısına sahip olması',
      'Yayıncının ürünü kendi canlı yayınlarında sık sık tükettiğini söylemesi',
      'İçeceğin tanıtım görselinin renkli, parlak ve dinamik hazırlanması',
      'Bağımsız beslenme ve sağlık uzmanlarının içerikle ilgili değerlendirmeleri',
    ],
    correctIndex: 3,
    explanation:
      'Takipçi sayısı veya kişisel deneyim, sağlık ve beslenme alanında bilimsel uzmanlık kanıtı yerine geçmez.',
  },
  {
    id: 'T09',
    dimension: 'boyut3',
    dimensionTitle: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    aspect: '9/16',
    mediaType: 'image',
    media: '/media/modul5/test-t09-internet-uyari.jpg',
    imageUrl: '/media/modul5/test-t09-internet-uyari.jpg',
    fallbackImage: '/media/modul5/test-t09-internet-uyari.jpg',
    contextText:
      'Paylaşım metni: DİKKAT! Yarın gece tüm ülkede internet 3 gün kesilecek! Hesabının kapanmaması için bu görseli hemen 5 arkadaşına gönder!',
    stem: 'Bu paylaşımda kullanıcının doğrulama yapmadan mesajı başkalarına iletmesini sağlamak için kullanılan başlıca ikna yöntemi hangisidir?',
    question:
      'Bu paylaşımda kullanıcının doğrulama yapmadan mesajı başkalarına iletmesini sağlamak için kullanılan başlıca ikna yöntemi hangisidir?',
    options: [
      'Kayıp korkusu ve zaman baskısı oluşturarak zincir paylaşım yaptırma',
      'Resmî iletişim kurumlarının yayımladığı açık bir duyuruyu aktarma',
      'Teknik arızanın nedenlerini bilimsel veriler ve tarihlerle açıklama',
      'Kullanıcılara interneti güvenli kullanmaları için sakin öneriler sunma',
    ],
    correctIndex: 0,
    explanation:
      'Kayıp korkusu ve acil zaman baskısı yaratarak mesajı başka kişilere iletmeyi istemek tipik bir zincir paylaşım tuzağıdır.',
  },

  // Boyut 4: Kurgulanmış Kusursuzluk ve Öz Değer (0-3 puan)
  {
    id: 'T10',
    dimension: 'boyut4',
    dimensionTitle: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t10-filtre-portre.jpg',
    imageUrl: '/media/modul5/test-t10-filtre-portre.jpg',
    fallbackImage: '/media/modul5/test-t10-filtre-portre.jpg',
    contextText: 'Paylaşım metni: Hiç düzenleme yok, sabah kalktığım en doğal hâlim!',
    stem: 'Oldukça pürüzsüz bir cilt ve parlak ışıkla paylaşılan bu portreye bakarak aşağıdakilerden hangisini söylemek en gerçekçi yaklaşım olur?',
    question:
      'Oldukça pürüzsüz bir cilt ve parlak ışıkla paylaşılan bu portreye bakarak aşağıdakilerden hangisini söylemek en gerçekçi yaklaşım olur?',
    options: [
      'Fotoğrafın altında düzenleme yok yazdığı için ışık ve filtre kesin kullanılmamıştır',
      'Bu tek kareye bakarak kişinin gerçek hayatta da her an böyle göründüğü kanıtlanır',
      'Ekran fotoğraflarında ışık ve düzenleme olabilir, tek kare gerçek görünüşü tam yansıtmaz',
      'Okul koridorlarının doğal ışığı herkesin yüzünü tek seferde stüdyo çekimi gibi gösterir',
    ],
    correctIndex: 2,
    explanation:
      'Işık, açı ve dijital düzenlemeler ekran görsellerini belirgin biçimde değiştirebilir; tek bir fotoğraf gerçek görünüşün tamamını yansıtmaz.',
  },
  {
    id: 'T11',
    dimension: 'boyut4',
    dimensionTitle: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t11-kirpilmis-oda.jpg',
    imageUrl: '/media/modul5/test-t11-kirpilmis-oda.jpg',
    fallbackImage: '/media/modul5/test-t11-kirpilmis-oda.jpg',
    contextText: 'Paylaşım metni: Her gün böyle tertemiz ve stressiz bir odada çalışıyorum!',
    stem: 'Masanın yalnızca dar bir köşesini gösteren bu paylaşımla ilgili en tutarlı değerlendirme hangisidir?',
    question:
      'Masanın yalnızca dar bir köşesini gösteren bu paylaşımla ilgili en tutarlı değerlendirme hangisidir?',
    options: [
      'Dar bir kadraj yalnızca o anı gösterir, odanın tamamı ve her gün için kanıt olmaz',
      'Masanın görünen köşesi düzenli olduğu için odanın tamamı her zaman tertemizdir',
      'Bu karede açık defter göründüğü için kişinin hiç ders stresi yaşamadığı kesinleşir',
      'Aydınlık bir masa köşesi odadaki tüm eşyaların yeni ve eksiksiz olduğunu gösterir',
    ],
    correctIndex: 0,
    explanation:
      'Dar bir kadraj yalnızca kameranın çevrildiği küçük alanı ve o anı yansıtır; odanın tamamı veya her gün için genelleme yapılamaz.',
  },
  {
    id: 'T12',
    dimension: 'boyut4',
    dimensionTitle: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/test-t12-defter-vitrin.jpg',
    imageUrl: '/media/modul5/test-t12-defter-vitrin.jpg',
    fallbackImage: '/media/modul5/test-t12-defter-vitrin.jpg',
    contextText: null,
    stem: 'Sıradan bir okul defteri, mermer zemin ve parlak spot ışığıyla lüks bir ürün gibi fotoğraflanmış. Bu görseli değerlendirirken en sağlıklı tüketici yaklaşımı hangisidir?',
    question:
      'Sıradan bir okul defteri, mermer zemin ve parlak spot ışığıyla lüks bir ürün gibi fotoğraflanmış. Bu görseli değerlendirirken en sağlıklı tüketici yaklaşımı hangisidir?',
    options: [
      'Parlak ışık altında sergilendiği için diğer defterlerden çok daha kaliteli olmalıdır',
      'Bu tarz çekimlerde görünen eşyalar olmadan verimli ders çalışmak oldukça zordur',
      'Sade defterler yerine her zaman stüdyo ışığında tanıtılan ürünleri seçmek gerekir',
      'Özel ışık ve dekor çekici görünebilir ama bir ürünün değeri işleviyle ölçülür',
    ],
    correctIndex: 3,
    explanation:
      'Sahne dekoru ve parlak ışık bir eşyayı lüks gösterebilir ancak ürünün gerçek değeri kullanım işleviyle belirlenir.',
  },
];

export const DEPRIVATION_LIKERT_OPTIONS = [
  { value: 1, label: 'Kesinlikle Katılmıyorum' },
  { value: 2, label: 'Katılmıyorum' },
  { value: 3, label: 'Kararsızım' },
  { value: 4, label: 'Katılıyorum' },
  { value: 5, label: 'Kesinlikle Katılıyorum' },
];

export const DEPRIVATION_LIKERT_ITEMS = [
  {
    id: 'y1',
    reverse: false,
    text: 'Ekranlarda çok düzenli ve gösterişli çalışma alanları gördüğümde kendi çalışma alanımı yetersiz bulurum.',
  },
  {
    id: 'y2',
    reverse: false,
    text: 'Başkalarının gösterişli hafta sonu veya gezi paylaşımlarına baktığımda kendi günlük etkinliklerimi sıkıcı bulurum.',
  },
  {
    id: 'y3',
    reverse: false,
    text: 'Dijital olarak pürüzsüzleştirilmiş yüzlere baktıkça kendi doğal görünüşümü ekranlarla kıyaslama isteği duyarım.',
  },
  {
    id: 'y4',
    reverse: false,
    text: 'Ekranlarda sıkça öne çıkarılan pahalı eşyalara sahip olmadığım için kendimi akranlarımdan geri kalmış hissederim.',
  },
  {
    id: 'y5',
    reverse: false,
    text: 'Süslü kafe ve yiyecek paylaşımlarına baktığımda günlük sade öğünlerimizi gözümde eksik görürüm.',
  },
  {
    id: 'y6',
    reverse: true,
    text: 'Ekranlarda gösterilen parlak yaşam karelerini gördüğümde kendi hayatımı onlarla kıyaslamadan sakin kalabilirim.',
  },
  {
    id: 'y7',
    reverse: false,
    text: 'Ekranlardaki paylaşımlara baktıktan sonra başkalarının benden daha keyifli bir yaşam sürdüğü hissine kapılırım.',
  },
  {
    id: 'y8',
    reverse: true,
    text: 'Gösterişli ekran paylaşımlarına özenmek yerine kendi günlük yaşamımdaki küçük mutluluklardan memnuniyet duyarım.',
  },
];

export function parseValidLikertValue(val) {
  if (val === null || val === undefined || typeof val === 'boolean') return null;
  if (typeof val === 'number') {
    if (!Number.isInteger(val) || val < 1 || val > 5) return null;
    return val;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!/^[1-5]$/.test(trimmed)) return null;
    return Number(trimmed);
  }
  return null;
}

export function scoreDeprivationLikert(rawMap = {}) {
  const safeMap = rawMap && typeof rawMap === 'object' && !Array.isArray(rawMap) ? rawMap : {};
  const rawItems = {};
  const scoredItems = {};
  const missingItems = [];
  const invalidItems = [];
  let total = 0;

  DEPRIVATION_LIKERT_ITEMS.forEach((item) => {
    const hasKey = Object.prototype.hasOwnProperty.call(safeMap, item.id);
    const original = hasKey ? safeMap[item.id] : undefined;
    rawItems[item.id] = original;

    if (
      !hasKey ||
      original === undefined ||
      original === null ||
      (typeof original === 'string' && original.trim() === '')
    ) {
      missingItems.push(item.id);
      scoredItems[item.id] = null;
      return;
    }

    const parsed = parseValidLikertValue(original);
    if (parsed === null) {
      invalidItems.push(item.id);
      scoredItems[item.id] = null;
      return;
    }

    const scored = item.reverse ? 6 - parsed : parsed;
    scoredItems[item.id] = scored;
    total += scored;
  });

  const isValid = missingItems.length === 0 && invalidItems.length === 0;

  return {
    rawItems,
    scoredItems,
    missingItems,
    missingIds: missingItems,
    invalidItems,
    invalidIds: invalidItems,
    isValid,
    isComplete: isValid,
    total: isValid ? total : null,
    max: DEPRIVATION_LIKERT_ITEMS.length * 5,
    min: DEPRIVATION_LIKERT_ITEMS.length,
    average: isValid ? Number((total / DEPRIVATION_LIKERT_ITEMS.length).toFixed(2)) : null,
  };
}
