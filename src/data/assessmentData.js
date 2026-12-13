// M0 Ölçme Bataryası: 12 Maddelik Medya Okuryazarlığı Bilişsel Kalkan Testi + 8 Maddelik Göreli Yoksunluk Ölçeği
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
    imageUrl: '/media/modul5/test-t01-kervansaray.jpg',
    fallbackImage: '/media/modul5/test-t01-kervansaray.jpg',
    question:
      'Bir 16. yüzyıl Osmanlı kervansarayını gösterdiği iddia edilen bu görseli incele. Görselin yapay zekâ ile kurgulandığını kanıtlayan en belirgin tarihsel hata (anakronizm) hangisidir?',
    options: [
      'A) Avluda taş kemerlerin ve ahşap yük arabalarının bulunması',
      'B) Avlu girişinde modern şeritli asfalt yol ve tüccarda modern güneş gözlüğü bulunması',
      'C) Çuvalların keten kumaştan yapılmış olması',
      'D) Güneş ışığının öğleden sonra açısıyla avluya düşmesi',
    ],
    correctIndex: 1,
    explanation:
      '16. yüzyılda şeritli asfalt yol ve modern güneş gözlüğü bulunamaz. Bu tür zaman uyumsuzluklarına tarihsel anakronizm denir.',
  },
  {
    id: 'T02',
    dimension: 'boyut1',
    dimensionTitle: 'Sentetik Bellek ve Eko-Serap',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t02-yayla-kaktus.jpg',
    fallbackImage: '/media/modul5/test-t02-yayla-kaktus.jpg',
    question:
      'Karadeniz’in sisli ve yağışlı bir yaylasında çekildiği öne sürülen bu fotoğraftaki coğrafi / ekolojik tutarsızlık (Eko-Serap) nedir?',
    options: [
      'A) Tepelerde ladin ormanlarının ve sis bulutlarının bulunması',
      'B) Ahşap yayla evlerinin yamaçta yer alması',
      'C) Nemli yayla çimenlerinin içinde çöl kaktüslerinin ve develerin doğal biçimde yer alması',
      'D) Gökyüzünün kapalı ve bulutlu olması',
    ],
    correctIndex: 2,
    explanation:
      'Karadeniz yaylalarının nemli ve serin ikliminde çöl kaktüsleri ve develer doğal olarak yaşamaz; farklı iklim ögelerinin karıştırılması Eko-Serap belirtisidir.',
  },
  {
    id: 'T03',
    dimension: 'boyut1',
    dimensionTitle: 'Sentetik Bellek ve Eko-Serap',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t03-efes-ayakkabi.jpg',
    fallbackImage: '/media/modul5/test-t03-efes-ayakkabi.jpg',
    question:
      'Antik Efes Tiyatrosu’ndan tarihsel bir belge olarak paylaşılan bu sahneyi dikkatle incele. Gerçekliği bozan sentetik detay hangisidir?',
    options: [
      'A) Basamakların aşınmış mermer bloklardan oluşması',
      'B) İzleyicilerin keten tunikler giymesi',
      'C) Ön basamakta oturan figürün ayağında neon detaylı modern spor ayakkabı bulunması',
      'D) Tiyatronun açık havada yer alması',
    ],
    correctIndex: 2,
    explanation:
      'Antik çağ giysileri içindeki bir figürde neon detaylı modern spor ayakkabı bulunması yapay görüntü sentezinin açık bir kanıtıdır.',
  },

  // Boyut 2: Piksel Önyargısı ve Sahte Bellek (0-3 puan)
  {
    id: 'T04',
    dimension: 'boyut2',
    dimensionTitle: 'Piksel Önyargısı ve Sahte Bellek',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t04-park-kosan.jpg',
    fallbackImage: '/media/modul5/test-t04-park-kosan.jpg',
    neutralText: 'Lise öğrencisi sabah sporu yapmak için mahalle parkındaki yürüyüş yolunda koştu.',
    question:
      'Fotoğrafın soğuk, karanlık ışığına ve altındaki nötr habere birlikte baktığında en adil ve kanıta dayalı yorum hangisidir?',
    options: [
      'A) Karanlık ışıkta koştuğuna göre kesin bir olaydan kaçıyordur',
      'B) Metinde yalnızca sabah sporu yaptığı yazmaktadır; şüpheli hissi veren şey fotoğrafın soğuk ışığıdır',
      'C) Park görevlisi genci durdurup uyarmıştır',
      'D) Genç yasak saatte izinsiz olarak parka girmiştir',
    ],
    correctIndex: 1,
    explanation:
      'Soğuk ve karanlık gölgeler sıradan bir spor sahnesine gerilim yükleyebilir (Piksel Önyargısı); adil karar için altındaki nesnel metne bakmalıyız.',
  },
  {
    id: 'T05',
    dimension: 'boyut2',
    dimensionTitle: 'Piksel Önyargısı ve Sahte Bellek',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t05-kutuphane.jpg',
    fallbackImage: '/media/modul5/test-t05-kutuphane.jpg',
    neutralText: 'İki sınıf arkadaşı okul kütüphanesinde ses yapmadan grup ödevlerinin görev dağılımını planladı.',
    question:
      'Bu görseldeki sert gölgeli ışık yüzünden metinde hiç yazmayan hangi ifade bir Sahte Bellek Tuzağı olur?',
    options: [
      'A) İki öğrenci kütüphanede sessizce grup ödevini planladı',
      'B) Öğrenciler defter üzerinde birlikte çalıştı',
      'C) İki öğrenci kütüphanede gizli bir kopya planı hazırlayıp kural ihlali yaptı',
      'D) Rafların yanında ahşap çalışma alanı vardı',
    ],
    correctIndex: 2,
    explanation:
      'Metinde kopya veya kural ihlali hiç geçmediği halde koyu ışık yüzünden varmış gibi hatırlamaya Sahte Bellek Tuzağı denir.',
  },
  {
    id: 'T06',
    dimension: 'boyut2',
    dimensionTitle: 'Piksel Önyargısı ve Sahte Bellek',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t06-icecek-halo.jpg',
    fallbackImage: '/media/modul5/test-t06-icecek-halo.jpg',
    neutralText: 'İçerik etiketi: Bu gazlı içecek yüksek oranda ilave şeker ve aroma verici içerir.',
    question:
      'Şişe altın sarısı ışıklarda çok sağlıklı ve lüks görünse bile yukarıdaki içerik etiketine göre doğru tüketici kararı hangisidir?',
    options: [
      'A) Parlak altın ışıkta çekildiğine göre kesinlikle çok sağlıklıdır',
      'B) Sporcular ve doktorlar her gün içilmesini önermektedir',
      'C) Parlak ışık (Halo Etkisi) göz boyayabilir; karar verirken yüksek şeker uyarısını yazan etikete bakarım',
      'D) Buzlu göründüğü için şeker oranı düşüktür',
    ],
    correctIndex: 2,
    explanation:
      'Sıcak altın ışıklar sıradan veya şekerli ürünleri olduğundan sağlıklı gösterebilir (Halo Etkisi); doğru karar besin etiketine bakmaktır.',
  },

  // Boyut 3: İlk 3 Saniye Kancası ve 3S Protokolü (0-3 puan)
  {
    id: 'T07',
    dimension: 'boyut3',
    dimensionTitle: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    aspect: '9/16',
    mediaType: 'video',
    videoUrl: '/media/modul5/test-t07-tatil-kanca.mp4',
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
    question:
      'Kırmızı uyarı ışıkları, hızlı alarm sesi ve zıplayan harflerle "Okullar 1 ay tatil!" diyen bir kısa video gördüğünde uygulaman gereken doğru 3S sırası hangisidir?',
    options: [
      'A) Hemen arkadaş gruplarına gönder – Beğen – Yorum yaz',
      'B) Sabitle (videoyu dondur) – Sessize Al (sesi ve efektleri kapat) – Sorgula (resmî kaynakta doğrula)',
      'C) Sesi sonuna kadar aç – Tekrar izle – Kaydet',
      'D) Yorumlardaki takipçi sayısına bak – İnan',
    ],
    correctIndex: 1,
    explanation:
      '3S Protokolünün doğru sırası Sabitle (akışı durdur), Sessize Al (Bilişsel Darbe sesini/efektini sustur) ve Sorgula (resmî kanıtı denetle) adımlarıdır.',
  },
  {
    id: 'T08',
    dimension: 'boyut3',
    dimensionTitle: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    aspect: '9/16',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t08-yayinci.jpg',
    fallbackImage: '/media/modul5/test-t08-yayinci.jpg',
    scenarioText:
      '5 milyon takipçili ünlü bir oyun yayıncısı, "Ben her yayında bu enerji içeceğini içiyorum, siz de alın çok sağlıklı!" diyor.',
    question: 'Bu ikna yönteminde kullanılan temel mantık safsatası hangisidir?',
    options: [
      'A) Bilimsel deney kanıtı',
      'B) Yanlış Otorite: Oyun yayıncılığı ve yüksek takipçi sayısı, beslenme veya tıp uzmanlığı anlamına gelmez',
      'C) Tarihsel tutarsızlık',
      'D) Kadraj kırpma',
    ],
    correctIndex: 1,
    explanation:
      'Bir alanda popüler veya çok takipçili olmak başka bir uzmanlık alanında (örneğin sağlıkta) yetkinlik kanıtı değildir; buna Yanlış Otorite safsatası denir.',
  },
  {
    id: 'T09',
    dimension: 'boyut3',
    dimensionTitle: 'İlk 3 Saniye Kancası ve 3S Protokolü',
    aspect: '9/16',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t09-internet-uyari.jpg',
    fallbackImage: '/media/modul5/test-t09-internet-uyari.jpg',
    scenarioText:
      'ALARM! Yarın gece tüm ülkede internet 3 gün kesilecek! Hesabının silinmemesi için bu videoyu hemen 5 arkadaşına gönder!',
    question: 'Bu kısa videonun seni aceleye getirip paylaşım yaptırmak için kullandığı tuzak hangisidir?',
    options: [
      'A) Nesnel ve resmî kurum duyurusu',
      'B) Korkuya Başvurma ve Yapay Aciliyet: Panik yaratarak doğrulamadan zincir paylaşım yaptırma',
      'C) Doğal gün ışığı çekimi',
      'D) Çoğunluğa saygı',
    ],
    correctIndex: 1,
    explanation:
      'Panik ve zaman baskısı çalışma belleğinde Bilişsel Sıkışma yaratarak doğrulamadan zincir paylaşım yaptırmayı hedefler.',
  },

  // Boyut 4: Kurgulanmış Kusursuzluk ve Öz Değer (0-3 puan)
  {
    id: 'T10',
    dimension: 'boyut4',
    dimensionTitle: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t10-filtre-portre.jpg',
    fallbackImage: '/media/modul5/test-t10-filtre-portre.jpg',
    captionText: 'Sıfır filtre, sabah kalktığım en doğal halim!',
    question:
      'Ciltte hiç gözenek, çizgi veya doğal pürüz kalmamış bu görsele baktığında en gerçekçi değerlendirme hangisidir?',
    options: [
      'A) Fotoğrafta yoğun dijital pürüzsüzleştirme filtresi ve yapay ışık kullanılmıştır; gerçek yüzler doğal dokuludur',
      'B) "Sıfır filtre" yazdığı için kesinlikle hiç düzenleme yoktur',
      'C) Kendi yüzümde çil veya gözenek olması bir eksikliktir',
      'D) Okul koridorlarının ışığı herkesi otomatik olarak porselen gibi gösterir',
    ],
    correctIndex: 0,
    explanation:
      'Gerçek insan yüzlerinde gözenek, mimik çizgisi ve doku bulunur; aşırı pürüzsüz kareler Kurgulanmış Kusursuzluk filtresinin sonucudur.',
  },
  {
    id: 'T11',
    dimension: 'boyut4',
    dimensionTitle: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t11-kirpilmis-oda.jpg',
    fallbackImage: '/media/modul5/test-t11-kirpilmis-oda.jpg',
    captionText: 'Her gün böyle tertemiz ve stressiz bir odada çalışıyorum!',
    question:
      'Sadece masanın tek bir temiz köşesini gösteren bu paylaşım hangi "Kusursuzluk Mutfağı" tekniğine örnektir?',
    options: [
      'A) Coğrafi anakronizm',
      'B) Kadraj Kırpma (Açı Seçimi): Odanın günlük dağınıklığını çerçeve dışında bırakarak sadece düzenli %10’luk köşeyi gösterme',
      'C) Sahte bellek testi',
      'D) Ses efekti manipülasyonu',
    ],
    correctIndex: 1,
    explanation:
      'Kadraj Kırpma tekniği gerçek yaşamın %90’ını çerçeve dışında bırakarak tek bir temiz köşeyi tüm hayatmış gibi sunar.',
  },
  {
    id: 'T12',
    dimension: 'boyut4',
    dimensionTitle: 'Kurgulanmış Kusursuzluk ve Öz Değer',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/test-t12-defter-vitrin.jpg',
    fallbackImage: '/media/modul5/test-t12-defter-vitrin.jpg',
    question:
      'Sıradan bir okul defteri, mermer zemin ve altın spot ışıkla çok lüks bir ürün gibi sergilenmiş. Bu durumu fark eden bilinçli bir öğrencinin düşüncesi hangisi olmalıdır?',
    options: [
      'A) Bu kadar parladığına göre normal defterlerden on kat daha iyidir, hemen aldırmalıyım',
      'B) Parlak sahne dekoru ve ışık bir eşyanın gerçek işlevini değiştirmez; ihtiyacım olan sade defterle de başarılı olabilirim',
      'C) Lüks ışıklı eşyalar olmadan ders çalışmak verimsizdir',
      'D) Herkesin defteri bu kadar pahalı olmalıdır',
    ],
    correctIndex: 1,
    explanation:
      'Yapay lüks dekor ve spot ışığı ürünün işlevini büyütmez; Göreli Yoksunluk tuzağına kapılmadan ihtiyaca ve emeğe odaklanmak öz değer kalkanıdır.',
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
    text: 'Ekranlarda başkalarının çok lüks ve düzenli odalarını gördüğümde kendi odamı yetersiz hissederim.',
  },
  {
    id: 'y2',
    reverse: false,
    text: 'Başkalarının gösterişli tatil veya gezi paylaşımlarına baktığımda kendi hayatımın sıkıcı olduğunu düşünürüm.',
  },
  {
    id: 'y3',
    reverse: false,
    text: 'Filtreli ve kusursuz görünen yüzlere baktıkça kendi doğal görünüşümden memnuniyetim azalır.',
  },
  {
    id: 'y4',
    reverse: false,
    text: 'Popüler kişilerin tanıttığı pahalı eşyalar bende olmadığı için kendimi arkadaşlarımdan geri kalmış hissederim.',
  },
  {
    id: 'y5',
    reverse: false,
    text: 'Süslü kafe ve yemek paylaşımlarını gördüğümde evimizdeki sade sofralar gözüme eksik görünür.',
  },
  {
    id: 'y6',
    reverse: true,
    text: 'Ekranlarda gördüğüm kusursuz karelerin arkasında ışık, açı ve kurgu olduğunu bildiğim için kendi hayatımla kıyaslamam.',
  },
  {
    id: 'y7',
    reverse: false,
    text: 'İnternette herkesin benden daha mutlu ve şanslı bir hayat yaşadığını düşündüğüm zamanlar olur.',
  },
  {
    id: 'y8',
    reverse: true,
    text: 'Gösterişli eşyalar yerine ailemle, arkadaşlarımla ve emeğimle mutlu olmanın daha değerli olduğuna inanırım.',
  },
];

export function scoreDeprivationLikert(rawMap = {}) {
  const scoredItems = {};
  let total = 0;

  DEPRIVATION_LIKERT_ITEMS.forEach((item) => {
    const raw = Number(rawMap[item.id] ?? 3);
    const scored = item.reverse ? 6 - raw : raw;
    scoredItems[item.id] = scored;
    total += scored;
  });

  return {
    rawItems: { ...rawMap },
    scoredItems,
    total,
    max: DEPRIVATION_LIKERT_ITEMS.length * 5,
    min: DEPRIVATION_LIKERT_ITEMS.length,
    average: Number((total / DEPRIVATION_LIKERT_ITEMS.length).toFixed(2)),
  };
}
