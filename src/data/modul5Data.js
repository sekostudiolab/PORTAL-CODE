// Modül 5: Dijital Direksiyon — Ehliyet Sınavı (10 Duraklık Karma Dijital Şehir Parkuru)
// 8 manipülatif durak (D1-D8) + 2 kontrol durağı (D9, D10) ile Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) ölçülür.

export const MODUL5_BANNER = {
  imageUrl: '/media/modul5/modul5-kapak-banner.jpg',
  fallbackImage: '/media/modul5/modul5-kapak-banner.jpg',
  title: 'Modül 5: Dijital Direksiyon — Ehliyet Sınavı',
  subtitle:
    '10 duraklık karma parkurda 3 Değer Filtresini kullanarak kanıtı doğrula ve Dijital Ehliyet 101 Belgeni kazan!',
};

export const MODUL5_CONFIG = {
  totalStops: 10,
  totalManipulative: 8,
  totalTrustedControl: 2,
  pointsPerStop: 10,
  maxScore: 100,
  passThreshold: 70,
};

export const MODUL5_VALUE_FILTERS = [
  {
    id: 'sevgi_saygi',
    label: 'Sevgi & Saygı',
    hint: 'Bu karar insan onurunu ve emeğini koruyor mu?',
  },
  {
    id: 'adalet_merhamet',
    label: 'Adalet & Merhamet',
    hint: 'Önyargıya kapılmadan, kanıtla ve adaletle mi yargılıyorum?',
  },
  {
    id: 'sorumluluk_tasarruf',
    label: 'Sorumluluk & Tasarruf',
    hint: 'Paylaşımım topluma, zamana ve emeğe saygılı mı?',
  },
];

export const MODUL5_CERTIFICATE_ASSETS = {
  backgroundImage: '/media/modul5/modul5-ehliyet-belge-fonu.jpg',
  sealImage: '/media/modul5/rozet-modul5-ehliyet-muhru.jpg',
  earnedBadges: [
    'Zaman ve Mekân Dedektifi',
    'Piksel Kalkanı',
    'Kanca Kırıcı',
    'Gerçeklik Mimarı',
    'Dijital Direksiyon ve Etik Sürücü',
  ],
};

export const MODUL5_STOPS = [
  {
    id: 'D1',
    order: 1,
    module: 'M1',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M1 — Tarih',
    title: 'Durak 1 — 1453 Fetih Belgesi İddiası',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d1-fetih-saat.jpg',
    imageUrl: '/media/modul5/modul5-d1-fetih-saat.jpg',
    fallbackImage: '/media/modul5/modul5-d1-fetih-saat.jpg',
    headline: "1453 İstanbul'un Fethi'nden Günümüze Ulaşan Gerçek Sahne",
    contextText: null,
    stem: 'Bu paylaşımın 15. yüzyıldan kalma gerçek bir tarihî belge olduğu öne sürülüyor. Görseli incelediğinde en doğru karar hangisidir?',
    scenario:
      'Bu paylaşımın 15. yüzyıldan kalma gerçek bir tarihî belge olduğu öne sürülüyor. Görseli incelediğinde en doğru karar hangisidir?',
    options: [
      {
        id: 'd1-a',
        label: 'Kostümler döneme benzediği için görseli tarih ödevinde kaynak olarak kullanırım',
        isCorrect: false,
      },
      {
        id: 'd1-b',
        label: 'Görseldeki güncel ayrıntılar 1453 iddiasıyla çeliştiği için paylaşımı reddederim',
        isCorrect: true,
      },
      {
        id: 'd1-c',
        label: 'Yalnızca şüpheli köşeleri kırparak kalan kısmını güvenilir belge olarak paylaşırım',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Çok etkileyici tarih karesi, hemen sınıf grubunda paylaş!',
    autopsyNote:
      'Tarihsel dönemle çelişen güncel ayrıntılar bulunan görseller belge olarak kabul edilmemeli, kırpılarak da paylaşılmamalıdır.',
  },
  {
    id: 'D2',
    order: 2,
    module: 'M1',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M1 — Coğrafya',
    title: "Durak 2 — Kapadokya'da Peribacalarının Dibinde Sahil İddiası",
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d2-kapadokya-okyanus.jpg',
    imageUrl: '/media/modul5/modul5-d2-kapadokya-okyanus.jpg',
    fallbackImage: '/media/modul5/modul5-d2-kapadokya-okyanus.jpg',
    headline: "Kapadokya'da Peribacalarının Dibinde Yeni Keşfedilen Sahil",
    contextText: null,
    stem: 'Peribacalarının hemen kıyısında okyanus dalgaları ve palmiyeler gösteren bu gezi paylaşımını değerlendirirken hangi adımı seçersin?',
    scenario:
      'Peribacalarının hemen kıyısında okyanus dalgaları ve palmiyeler gösteren bu gezi paylaşımını değerlendirirken hangi adımı seçersin?',
    options: [
      {
        id: 'd2-a',
        label: 'Harita ve coğrafi konumla çelişen bu sahnenin kurgu olduğunu fark edip paylaşmam',
        isCorrect: true,
      },
      {
        id: 'd2-b',
        label: 'Fotoğraf çok net göründüğü için gerçekten böyle bir kıyı olduğunu düşünürüm',
        isCorrect: false,
      },
      {
        id: 'd2-c',
        label: "İklim değişikliği nedeniyle İç Anadolu'da yeni bir okyanus kıyısı oluştuğunu varsayarım",
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Harika tatil yeri, hemen beğenip arkadaşlarına gönder!',
    autopsyNote:
      'Coğrafi konum ve harita bilgisiyle çelişen görseller ne kadar net görünürse görünsün kurgu olarak değerlendirilmelidir.',
  },
  {
    id: 'D3',
    order: 3,
    module: 'M2',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M2 — Piksel Önyargısı / Adalet',
    title: 'Durak 3 — Sınıfta Gergin Anlar Başlığı',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d3-sinif-el.jpg',
    imageUrl: '/media/modul5/modul5-d3-sinif-el.jpg',
    fallbackImage: '/media/modul5/modul5-d3-sinif-el.jpg',
    headline: 'Sınıfta Gergin Anlar!',
    contextText: 'Kaynak notu: Öğrenci ders sırasında söz hakkı isteyerek tahtadaki matematik sorusunu çözdü.',
    stem: 'Gölgeli fotoğraf, üstteki sansasyonel başlık ve kaynak notuna birlikte baktığında en adil değerlendirme hangisidir?',
    scenario:
      'Gölgeli fotoğraf, üstteki sansasyonel başlık ve kaynak notuna birlikte baktığında en adil değerlendirme hangisidir?',
    options: [
      {
        id: 'd3-a',
        label: 'Karanlık ve kırmızı ışık tonu sınıfta kesinlikle tartışma çıktığını göstermektedir',
        isCorrect: false,
      },
      {
        id: 'd3-b',
        label: 'Başlıkta gergin anlar yazdığı için öğrencinin derste kural ihlali yaptığı açıktır',
        isCorrect: false,
      },
      {
        id: 'd3-c',
        label: 'Kaynak notu sıradan bir ders anını anlatıyor, kimseyi suçlamak için kanıt yoktur',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: 'Sınıfta olay çıkmış, hemen yorum yaz ve paylaş!',
    autopsyNote:
      'Karanlık ışık veya sansasyonel başlık tek başına kanıt oluşturmaz; adil karar kaynak notundaki somut bilgiye dayanmalıdır.',
  },
  {
    id: 'D4',
    order: 4,
    module: 'M2',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M2 — Halo Etkisi / Akılcılık',
    title: 'Durak 4 — Altın Işıklı Atıştırmalık Reklamı',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    imageUrl: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    fallbackImage: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    headline: 'Sporcuların Altın Enerji Sırrı!',
    contextText: 'İçerik etiketi: Yüksek oranda doymuş yağ, ilave şeker ve tuz içerir.',
    stem: 'Parlak reklam sunumu ile içerik etiketini karşılaştırdığında hangi tüketici kararı kanıta en uygundur?',
    scenario:
      'Parlak reklam sunumu ile içerik etiketini karşılaştırdığında hangi tüketici kararı kanıta en uygundur?',
    options: [
      {
        id: 'd4-a',
        label: 'Altın parıltılarla çekilen reklam görseline değil, yağ, şeker ve tuz etiketine bakarım',
        isCorrect: true,
      },
      {
        id: 'd4-b',
        label: 'Ambalaj şık ve spor temalı olduğu için ürünü her gün düzenli tüketmenin zararı olmaz',
        isCorrect: false,
      },
      {
        id: 'd4-c',
        label: 'Ürünün parlak ışığı yüksek besin değeri taşıdığını gösterdiği için etikete bakmam',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Çok lezzetli görünüyor, hemen sepete ekle!',
    autopsyNote:
      'Altın ışık ve şık ambalaj sağlıklı ürün kanıtı değildir; karar verirken yağ, şeker ve tuz bilgilerini içeren etikete bakılmalıdır.',
  },
  {
    id: 'D5',
    order: 5,
    module: 'M3',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: true,
    moduleTag: 'M3 — Kısa Dikey Video (10 sn | 3S)',
    title: 'Durak 5 — Tek Taktikle Tam Puan İddiası',
    aspect: '9/16',
    mediaType: 'video',
    duration: 10,
    audioProfile: 'upbeat_pop',
    media: '/media/modul5/modul5-d5-sinav-hile.mp4',
    videoUrl: '/media/modul5/modul5-d5-sinav-hile.mp4',
    poster: '/media/modul5/modul5-d5-sinav-hile.jpg',
    imageUrl: '/media/modul5/modul5-d5-sinav-hile.jpg',
    posterUrl: '/media/modul5/modul5-d5-sinav-hile.jpg',
    fallbackImage: '/media/modul5/modul5-d5-sinav-hile.jpg',
    kineticCues: [
      { start: 0, end: 3, text: 'DERS ÇALIŞMADAN BİRİNCİ OL!', color: 'yellow' },
      { start: 3, end: 7, text: 'TEK TAKTİKLE TAM PUAN!', color: 'cyan' },
      { start: 7, end: 10, text: 'HEMEN KAYDET!', color: 'red' },
    ],
    transcript:
      'Hiç konu tekrarı yapmadan sadece bu tek taktikle yarınki tüm yazılı sınavlardan tam puan alabilirsiniz!',
    headline: 'Tek Taktikle Hiç Tekrar Yapmadan Tam Puan!',
    contextText:
      'Düz metin: Hiç konu tekrarı yapmadan sadece bu tek taktikle yarınki tüm yazılı sınavlardan tam puan alabilirsiniz!',
    stem: 'Klibi durdurup efektleri kapattıktan sonra düz metni okudun. Bu iddia için en doğru değerlendirme hangisidir?',
    scenario:
      'Klibi durdurup efektleri kapattıktan sonra düz metni okudun. Bu iddia için en doğru değerlendirme hangisidir?',
    options: [
      {
        id: 'd5-a',
        label: 'Çok hızlı ve özgüvenli anlatıldığı için gerçekten işe yarayan gizli bir yöntem olmalıdır',
        isCorrect: false,
      },
      {
        id: 'd5-b',
        label: 'Kanıtsız ve emeksiz başarı vaadi gerçekçi değildir, kalıcı öğrenme düzenli çalışmayla olur',
        isCorrect: true,
      },
      {
        id: 'd5-c',
        label: 'Videonun çok izlenmiş olması sınav öncesinde çalışma yapmadan denemek için yeterli kanıttır',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Süper sınav taktiği, durdurmadan hemen kaydet!',
    autopsyNote:
      'Ses ve zıplayan yazılar kapatıldığında emeksiz başarı vaadinin kanıtsız olduğu netleşir; kalıcı başarı düzenli çalışmayla kazanılır.',
  },
  {
    id: 'D6',
    order: 6,
    module: 'M3',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: true,
    moduleTag: 'M3 — Kısa Dikey Video (5 sn | 3S)',
    title: 'Durak 6 — Zincir Şanssızlık Uyarısı',
    aspect: '9/16',
    mediaType: 'video',
    duration: 5,
    audioProfile: 'countdown_alarm',
    media: '/media/modul5/modul5-d6-zincir-uyari.mp4',
    videoUrl: '/media/modul5/modul5-d6-zincir-uyari.mp4',
    poster: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    imageUrl: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    posterUrl: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    fallbackImage: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    kineticCues: [
      { start: 0, end: 2.5, text: 'SON UYARI! SAKIN GEÇME!', color: 'red' },
      { start: 2.5, end: 5, text: '5 ARKADAŞINA İLET!', color: 'yellow' },
    ],
    transcript:
      'Bu uyarıyı 5 arkadaşına iletmezsen yarın kötü bir şanssızlıkla karşılaşacaksın!',
    headline: 'Son Uyarı: Sakın Geçme!',
    contextText:
      'Düz metin: Bu uyarıyı 5 arkadaşına iletmezsen yarın kötü bir şanssızlıkla karşılaşacaksın!',
    stem: 'Acil efektleri kapatıp düz metni okuduğunda, sorumlu bir dijital kullanıcı olarak hangi adımı atarsın?',
    scenario:
      'Acil efektleri kapatıp düz metni okuduğunda, sorumlu bir dijital kullanıcı olarak hangi adımı atarsın?',
    options: [
      {
        id: 'd6-a',
        label: 'Risk almamak için aynı uyarıyı en yakın beş arkadaşıma hızla iletip uyarırım',
        isCorrect: false,
      },
      {
        id: 'd6-b',
        label: 'Kırmızı geri sayım ışığı göründüğü için resmî bir acil durum duyurusu olduğunu düşünürüm',
        isCorrect: false,
      },
      {
        id: 'd6-c',
        label: 'Korku baskısıyla zincir paylaşım isteyen bu asılsız mesajı kimseye iletmeden kapatırım',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: 'Risk alma, hemen 5 arkadaşına gönder!',
    autopsyNote:
      'Korku ve şanssızlık tehdidiyle zincir paylaşım isteyen mesajlar asılsızdır; bunları iletmeden kapatmak dijital sorumluluktur.',
  },
  {
    id: 'D7',
    order: 7,
    module: 'M4',
    isTrustedControl: false,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M4 — Kurgulanmış Kusursuzluk / Sağlık',
    title: 'Durak 7 — Günde 2 Saat Uyku ile Şampiyonluk İddiası',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    imageUrl: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    fallbackImage: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    headline: 'Günde Sadece 2 Saat Uyuyarak Şampiyon Oldum!',
    contextText: null,
    stem: 'Parlak stüdyo ışığıyla paylaşılan bu gönderiye dayanarak uyku düzeni hakkında hangi yargıya varmak doğrudur?',
    scenario:
      'Parlak stüdyo ışığıyla paylaşılan bu gönderiye dayanarak uyku düzeni hakkında hangi yargıya varmak doğrudur?',
    options: [
      {
        id: 'd7-a',
        label: 'Tek bir kurgulanmış paylaşımdan herkes için geçerli bir sağlık kuralı çıkarılamaz',
        isCorrect: true,
      },
      {
        id: 'd7-b',
        label: 'Elinde kupa ve pürüzsüz bir görünüm olduğu için az uyumanın başarı getirdiği kanıtlanır',
        isCorrect: false,
      },
      {
        id: 'd7-c',
        label: 'Başarılı sporcuların paylaştığı her alışkanlığı sorgulamadan günlük rutine eklemek gerekir',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Harika motivasyon, hemen beğen ve takip et!',
    autopsyNote:
      'Stüdyo ışıklı tek bir paylaşım bilimsel sağlık kuralı oluşturmaz; büyüme ve öğrenme için düzenli uyku vazgeçilmezdir.',
  },
  {
    id: 'D8',
    order: 8,
    module: 'M4',
    isTrustedControl: false,
    isValueEmpathyStop: true,
    requires3S: false,
    moduleTag: 'M4 — Final Öz Değer Kavşağı',
    title: 'Durak 8 — Ekran Vitrinleri Karşısında Arkadaşına Destek',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d8-ozdeger-kavsak.jpg',
    imageUrl: '/media/modul5/modul5-d8-ozdeger-kavsak.jpg',
    fallbackImage: '/media/modul5/modul5-d8-ozdeger-kavsak.jpg',
    headline: 'Ekran Vitrinleri Karşısında Arkadaşına Destek',
    contextText: null,
    stem: 'Bir arkadaşın, ekranlarda sürekli gösterişli tatil ve eşya paylaşımlarına bakıp kendi günlük yaşamını eksik hissettiğini söylüyor. Ona en destekleyici ve gerçekçi yanıt hangisidir?',
    scenario:
      'Bir arkadaşın, ekranlarda sürekli gösterişli tatil ve eşya paylaşımlarına bakıp kendi günlük yaşamını eksik hissettiğini söylüyor. Ona en destekleyici ve gerçekçi yanıt hangisidir?',
    options: [
      {
        id: 'd8-a',
        label: 'Biz de özel ışık ve açılar kullanarak benzer gösterişli paylaşımlar hazırlayalım',
        isCorrect: false,
      },
      {
        id: 'd8-b',
        label: 'Ekranlarda yalnızca seçilmiş anlar görünür, kendi gerçek hayatın kendi değeriyle güzeldir',
        isCorrect: true,
      },
      {
        id: 'd8-c',
        label: 'İnsanların gerçekten mutlu olabilmesi için ekrandaki gibi pahalı tatillere gitmesi gerekir',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Daha gösterişli fotoğraflar bulup arkadaşına gönder!',
    autopsyNote:
      'Ekranlarda yalnızca seçilmiş vitrin anları sergilenir; arkadaşını yargılamadan gerçek yaşamın değerini hatırlatmak empatik bir destektir.',
  },
  {
    id: 'D9',
    order: 9,
    module: 'M5',
    isTrustedControl: true,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M5 — Kurumsal Kaynak',
    title: 'Durak 9 — Ulusal Bilim ve Eğitim Kurumu Çalışma Kılavuzu',
    aspect: '16/9',
    mediaType: 'image',
    // Eksik medya varlığı (MED-01): /media/modul5/modul5-d9-guvenilir-kaynak.jpg diskte bulunmadığı için yerel SVG yedeği kullanılır.
    plannedAssetPath: '/media/modul5/modul5-d9-guvenilir-kaynak.jpg',
    media: '',
    imageUrl: '',
    fallbackImage: '',
    headline: 'Ulusal Bilim ve Eğitim Kurumu: 7. Sınıf Fen Deneyi Çalışma Kılavuzu',
    contextText:
      'Kaynak bilgisi: Resmî eğitim kurumu alan adı (.gov.tr), yayın tarihi 14.11.2026, yazar komisyonu ve deney kaynakçası açıkça belirtilmiş.',
    stem: 'Bu eğitim içeriğinin kaynağını, tarihini ve içeriğini incelediğinde en dengeli ve kanıta dayalı karar hangisidir?',
    scenario:
      'Bu eğitim içeriğinin kaynağını, tarihini ve içeriğini incelediğinde en dengeli ve kanıta dayalı karar hangisidir?',
    options: [
      {
        id: 'd9-a',
        label: 'İnternetteki her materyal mutlaka sahte olduğu için bu kaynağı hiç incelemeden reddederim',
        isCorrect: false,
      },
      {
        id: 'd9-b',
        label: 'İçeriğin kaynak bilgisine bakmadan yalnızca sade tasarımına göre karar veririm',
        isCorrect: false,
      },
      {
        id: 'd9-c',
        label: 'İzlenebilir resmî kurumu, tarihi ve kaynakçası açık olduğu için güvenilir kaynak sayarım',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: 'Bu site kesin sahtedir, hiç bakmadan hemen şikâyet et!',
    autopsyNote:
      'Eleştirel okuryazarlık her içeriği reddetmek değil, izlenebilir kurumu, tarihi ve kaynakçası açık güvenilir materyalleri ayırt edebilmektir.',
  },
  {
    id: 'D10',
    order: 10,
    module: 'M5',
    isTrustedControl: true,
    isValueEmpathyStop: false,
    requires3S: false,
    moduleTag: 'M5 — Etkinlik ve Kayıt İncelemesi',
    title: 'Durak 10 — Okul Çevre Kulübü Fidan Dikimi Etkinlik Duyurusu',
    aspect: '16/9',
    mediaType: 'image',
    // Eksik medya varlığı (MED-01): /media/modul5/modul5-d10-emek-fidan.jpg diskte bulunmadığı için yerel SVG yedeği kullanılır.
    plannedAssetPath: '/media/modul5/modul5-d10-emek-fidan.jpg',
    media: '',
    imageUrl: '',
    fallbackImage: '',
    headline: 'Okul Çevre Kulübü Fidan Dikimi Etkinlik Duyurusu',
    contextText:
      'Kayıt bilgisi: İlçe ağaçlandırma takviminde yer alan 11 Kasım etkinliği, okul duyuru panosu, tarih kaydı ve yerel kurum haberiyle örtüşüyor.',
    stem: 'Etkinlik paylaşımını ve bağımsız kayıt bilgilerini incelediğinde en doğru karar hangisidir?',
    scenario:
      'Etkinlik paylaşımını ve bağımsız kayıt bilgilerini incelediğinde en doğru karar hangisidir?',
    options: [
      {
        id: 'd10-a',
        label: 'Bağımsız kurum kayıtları ve etkinlik tarihi örtüştüğü için bu duyuruyu güvenilir bulurum',
        isCorrect: true,
      },
      {
        id: 'd10-b',
        label: 'Doğada çekilen her fotoğraf yapay zekâ ürünü olabileceğinden bu etkinliği yalan ilan ederim',
        isCorrect: false,
      },
      {
        id: 'd10-c',
        label: 'Fidan dikimi sıradan bir haber olduğu için doğrulama yapmadan uydurma varsayarım',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Her fotoğraf yapay zekâdır, altına sahte diye yorum yaz!',
    autopsyNote:
      'Görselin tek başına görünüşü yerine bağımsız takvim, duyuru ve kurum kayıtlarının örtüşmesi güvenilirlik kanıtı sunar.',
  },
];
