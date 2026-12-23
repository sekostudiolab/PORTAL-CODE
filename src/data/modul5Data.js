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
    moduleTag: 'Tarih İçeriği',
    title: 'Durak 1 — 1453 Fetih Görseli Paylaşımı',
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
        label: 'Görüntü yüksek çözünürlüklü olduğu için arşiv taraması yapmadan ödevime eklerim',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Tarihî atmosferi güçlü göründüğü için bu kareyi doğrudan sınıf grubunda paylaşırım',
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
    moduleTag: 'Coğrafya İçeriği',
    title: 'Durak 2 — Kapadokya Kıyı Görseli Paylaşımı',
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
        label: 'Bölgedeki yeni bir turizm alanı olabileceği düşüncesiyle paylaşımı arkadaşlarıma iletirim',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Manzara ilgi çekici göründüğü için konumunu kontrol etmeden arkadaşlarıma gönderirim',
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
    moduleTag: 'Görsel ve Bağlam',
    title: 'Durak 3 — Sınıfta Ders Anı Paylaşımı',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d3-sinif-el.jpg',
    imageUrl: '/media/modul5/modul5-d3-sinif-el.jpg',
    fallbackImage: '/media/modul5/modul5-d3-sinif-el.jpg',
    headline: 'Sınıfta Gergin Anlar!',
    contextText: 'Kaynak notu: Öğrenci ders sırasında söz hakkı isteyerek tahtadaki matematik sorusunu çözdü.',
    stem: 'Görsel, üstteki başlık ve kaynak notuna birlikte baktığında en uygun değerlendirme hangisidir?',
    scenario:
      'Görsel, üstteki başlık ve kaynak notuna birlikte baktığında en uygun değerlendirme hangisidir?',
    options: [
      {
        id: 'd3-a',
        label: 'Karanlık ve kırmızı ışık tonu sınıfta olumsuz bir tartışma çıktığını düşündürür',
        isCorrect: false,
      },
      {
        id: 'd3-b',
        label: 'Üstteki başlıkta gergin anlar yazdığı için derste kural ihlali olduğunu kabul ederim',
        isCorrect: false,
      },
      {
        id: 'd3-c',
        label: 'Kaynak notu sıradan bir ders anını anlatıyor, kimseyi suçlamak için kanıt yoktur',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: 'Başlık dikkat çekici olduğu için kaynak notunu beklemeden gönderiye yorum yazarım',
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
    moduleTag: 'Ürün ve Etiket',
    title: 'Durak 4 — Atıştırmalık Ürün Tanıtımı',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    imageUrl: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    fallbackImage: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    headline: 'Sporcuların Altın Enerji Sırrı!',
    contextText: 'İçerik etiketi: Yüksek oranda doymuş yağ, ilave şeker ve tuz içerir.',
    stem: 'Ürün görseli ile içerik etiketini karşılaştırdığında hangi değerlendirme daha uygundur?',
    scenario:
      'Ürün görseli ile içerik etiketini karşılaştırdığında hangi değerlendirme daha uygundur?',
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
        label: 'Ambalajda spor teması öne çıkarıldığı için ürünün dengeli bir öğün olduğunu varsayarım',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Görsel sunumu iştah açıcı olduğu için içerik etiketine bakmadan ürünü tercih ederim',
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
    moduleTag: 'Kısa Video (10 sn)',
    title: 'Durak 5 — Sınav Hazırlığı Kısa Videosu',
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
        label: 'Anlatım akıcı ve kendinden emin olduğu için bu yöntemi sınav öncesinde tek başına uygularım',
        isCorrect: false,
      },
      {
        id: 'd5-b',
        label: 'Kanıtsız ve emeksiz başarı vaadi gerçekçi değildir, kalıcı öğrenme düzenli çalışmayla olur',
        isCorrect: true,
      },
      {
        id: 'd5-c',
        label: 'Videonun izlenme ve beğeni sayısı yüksek olduğu için önerilen yöntemi güvenilir bulurum',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Sınav öncesinde zaman kazandırabileceği düşüncesiyle klibi durdurmadan hemen kaydederim',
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
    moduleTag: 'Kısa Video (5 sn)',
    title: 'Durak 6 — Sosyal Akış Uyarı Videosu',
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
    stem: 'Videoyu durdurup düz metni okuduğunda bu paylaşım hakkında hangi kararı verirsin?',
    scenario:
      'Videoyu durdurup düz metni okuduğunda bu paylaşım hakkında hangi kararı verirsin?',
    options: [
      {
        id: 'd6-a',
        label: 'Risk almamak için aynı uyarıyı en yakın beş arkadaşıma hızla iletip uyarırım',
        isCorrect: false,
      },
      {
        id: 'd6-b',
        label: 'Görseldeki geri sayım ve uyarı biçimi önemli bir duyuru izlenimi verdiği için mesajı saklarım',
        isCorrect: false,
      },
      {
        id: 'd6-c',
        label: 'Korku baskısıyla zincir paylaşım isteyen bu asılsız mesajı kimseye iletmeden kapatırım',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: 'Olumsuz bir durumla karşılaşmamak için uyarıyı doğrulamadan beş arkadaşıma iletirim',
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
    moduleTag: 'Sağlık ve Yaşam',
    title: 'Durak 7 — Sporcu Uyku Düzeni Paylaşımı',
    aspect: '16/9',
    mediaType: 'image',
    media: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    imageUrl: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    fallbackImage: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    headline: 'Günde Sadece 2 Saat Uyuyarak Şampiyon Oldum!',
    contextText: null,
    stem: 'Bu paylaşımda yer alan ifadeye dayanarak uyku düzeni hakkında hangi değerlendirme daha uygundur?',
    scenario:
      'Bu paylaşımda yer alan ifadeye dayanarak uyku düzeni hakkında hangi değerlendirme daha uygundur?',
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
        label: 'Başarılı sporcuların paylaştığı rutinleri ek araştırma yapmadan günlük programa eklemek yararlıdır',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Başarı hikâyesi motive edici göründüğü için bu rutini araştırma yapmadan beğenip takip ederim',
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
    moduleTag: 'Günlük Yaşam',
    title: 'Durak 8 — Tatil Paylaşımları ve Arkadaş Sohbeti',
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
        label: 'Ekranlarda öne çıkan etkinliklerin benzerini yapmak günlük yaşamdan daha fazla keyif almayı sağlar',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Arkadaşımın moralini yükseltmek için ona daha gösterişli gezi fotoğrafları gönderirim',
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
    moduleTag: 'Eğitim Kaynağı',
    title: 'Durak 9 — Fen Deneyi Çalışma Kılavuzu',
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
        label: 'Çevrim içi eğitim belgelerinin doğruluğu belirsiz olabileceği için bu kılavuzu kullanmaktan kaçınırım',
        isCorrect: false,
      },
      {
        id: 'd9-b',
        label: 'Tasarımı sade ve anlaşılır olduğu için kaynak bilgilerini incelemeden kılavuzu doğru kabul ederim',
        isCorrect: false,
      },
      {
        id: 'd9-c',
        label: 'İzlenebilir resmî kurumu, tarihi ve kaynakçası açık olduğu için güvenilir kaynak sayarım',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: 'İnternetteki eğitim içeriklerine güvenilemeyeceği için bu kılavuzu incelemeden şikâyet ederim',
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
    moduleTag: 'Etkinlik Duyurusu',
    title: 'Durak 10 — Okul Çevre Kulübü Etkinlik Duyurusu',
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
        label: 'Doğa fotoğrafları değiştirilebildiği için bu etkinliğin yapılmadığını düşünürüm',
        isCorrect: false,
      },
      {
        id: 'd10-c',
        label: 'Etkinlik yalnızca yerel bir okul kulübüne ait olduğu için bilgilerin doğruluğunu yetersiz bulurum',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: 'Sosyal medyadaki doğa görselleri güvenilir olmadığı için gönderinin altına sahte yazarım',
    autopsyNote:
      'Görselin tek başına görünüşü yerine bağımsız takvim, duyuru ve kurum kayıtlarının örtüşmesi güvenilirlik kanıtı sunar.',
  },
];
