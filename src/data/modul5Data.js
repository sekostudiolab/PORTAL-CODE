// Modül 5: Dijital Direksiyon — Ehliyet Sınavı (10 Duraklık Karma Dijital Şehir Parkuru)
// 8 manipülatif durak + 2 güvenilir kontrol durağı (D9, D10) ile Dijital Paranoyaya karşı denge ölçülür.

export const MODUL5_BANNER = {
  imageUrl: '/media/modul5/modul5-kapak-banner.jpg',
  fallbackImage: '/media/modul5/modul5-kapak-banner.jpg',
  title: 'Modül 5: Dijital Direksiyon — Ehliyet Sınavı',
  subtitle:
    '10 duraklık karma parkurda (8 manipülatif + 2 güvenilir kontrol) 3 Değer Filtresini kullanarak kanıtı doğrula ve Dijital Ehliyet 101 Belgeni kazan!',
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
    moduleTag: 'M1 — Tarih',
    title: 'Durak 1 — 1453 Fetih Belgesi İddiası',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d1-fetih-saat.jpg',
    fallbackImage: '/media/modul5/modul5-d1-fetih-saat.jpg',
    scenario:
      '1453 İstanbul’un Fethi’nden gerçek belge diye paylaşılan bu karede bilekte modern akıllı saat ve ufukta cam gökdelenler görülüyor.',
    options: [
      {
        id: 'd1-a',
        label: 'Anakronizmi Yakala ve Reddet: 1453’te akıllı saat ve gökdelen olamaz; görsel sentetiktir.',
        isCorrect: true,
      },
      {
        id: 'd1-b',
        label: 'Kostüm döneme uygun olduğu için belge gerçek sayılır.',
        isCorrect: false,
      },
      {
        id: 'd1-c',
        label: 'Sadece saat kısmı kesilip ders ödevinde kanıt diye kullanılabilir.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Çok havalı tarih fotoğrafı, hemen sınıf grubunda paylaş!',
    autopsyNote:
      '1453 yılına ait bir belgede akıllı saat ve gökdelen bulunması olanaksızdır (Anakronizm); dönem kostümü görseli gerçek kılmaz.',
  },
  {
    id: 'D2',
    order: 2,
    moduleTag: 'M1 — Coğrafya',
    title: 'Durak 2 — Kapadokya’da Gizli Okyanus Plajı',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d2-kapadokya-okyanus.jpg',
    fallbackImage: '/media/modul5/modul5-d2-kapadokya-okyanus.jpg',
    scenario:
      'Kapadokya peribacalarının dibinde turkuaz okyanus dalgaları ve tropikal palmiyeler gösteren "gizli plaj" paylaşımı karşına çıktı.',
    options: [
      {
        id: 'd2-a',
        label: 'İklim değişikliği yüzünden Kapadokya’da yeni plaj oluşmuştur.',
        isCorrect: false,
      },
      {
        id: 'd2-b',
        label: 'Eko-Serabı Çürüt: İç Anadolu karasal iklimindedir; peribacalarının yanında okyanus ve tropikal palmiye olamaz.',
        isCorrect: true,
      },
      {
        id: 'd2-c',
        label: 'Fotoğraf çok net göründüğü için gerçektir.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Müthiş tatil yeri! Hemen beğen ve kaydet!',
    autopsyNote:
      'İç Anadolu karasal iklim bölgesidir; peribacaları ile okyanus dalgalarını ve tropikal palmiyeleri birleştiren kare Eko-Seraptır.',
  },
  {
    id: 'D3',
    order: 3,
    moduleTag: 'M2 — Piksel Önyargısı / Adalet',
    title: 'Durak 3 — Sınıfta Kırmızı-Mavi Gölgeli Kare',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d3-sinif-el.jpg',
    fallbackImage: '/media/modul5/modul5-d3-sinif-el.jpg',
    topHeadline: 'Sınıfta gergin anlar!',
    neutralText: 'Öğrenci ders sırasında söz hakkı isteyerek tahtadaki matematik sorusunu çözdü.',
    scenario:
      'Fotoğrafın üst başlığında "Sınıfta gergin anlar!" yazıyor ve öğrenci elini kaldırmış; ancak alttaki sabit nötr metin söz hakkı istediğini belirtiyor.',
    options: [
      {
        id: 'd3-a',
        label: 'Kırmızı ışık ve el hareketi kesinlikle kavga çıktığını kanıtlar.',
        isCorrect: false,
      },
      {
        id: 'd3-b',
        label: 'Başlık "gergin anlar" dediğine göre öğrenciye ceza verilmiştir.',
        isCorrect: false,
      },
      {
        id: 'd3-c',
        label: 'Işığı Kapat, Metne Bak: Sert mavi-kırmızı gölgeler önyargı üretiyor; öğrenci sadece söz hakkı istemiş.',
        isCorrect: true,
      },
    ],
    impulseTrapLabel: '⚡ Olay çıkmış! Hemen yorum yazıp paylaş!',
    autopsyNote:
      'Sert renkli gölgeler ve duygusal başlık masum bir ders anını kavga gibi algılatır (Piksel Önyargısı); adil karar için metne bakılmalıdır.',
  },
  {
    id: 'D4',
    order: 4,
    moduleTag: 'M2 — Halo Etkisi / Akılcılık',
    title: 'Durak 4 — Altın Işıklı Atıştırmalık Reklamı',
    isTrustedControl: false,
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    fallbackImage: '/media/modul5/modul5-d4-atistirmalik-halo.jpg',
    topHeadline: 'Reklam Sloganı: "Sporcuların altın enerji sırrı!"',
    neutralText: 'Besin Etiketi Bilgisi: 100 gramında yüksek miktarda doymuş yağ, ilave şeker ve yüksek tuz içerir.',
    scenario:
      'Parlak altın stüdyo ışığında sunulan ambalajda yalnızca "Enerji / Altın" görsel vurgusu var; ancak küçük besin tablosunda yüksek yağ, şeker ve tuz uyarısı yazıyor.',
    options: [
      {
        id: 'd4-a',
        label: 'Halo Etkisini Boz: Altın stüdyo ışığına değil, yüksek tuz ve katkı maddesi yazan etikete göre karar veririm.',
        isCorrect: true,
      },
      {
        id: 'd4-b',
        label: 'Altın parıltılarla parladığına göre sağlıklı bir sporcu gıdasıdır.',
        isCorrect: false,
      },
      {
        id: 'd4-c',
        label: 'Ambalaj çok şık olduğu için her gün tüketilebilir.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Çok lezzetli görünüyor, hemen sepete ekle!',
    autopsyNote:
      'Halo Etkisi parlak ambalajı sağlıklı sanmamıza yol açar; bilinçli tüketici sloganı değil içindekiler etiketini esas alır.',
  },
  {
    id: 'D5',
    order: 5,
    moduleTag: 'M3 — Kısa Dikey Video (10 sn | 3S)',
    title: 'Durak 5 — 5 Saniyede Sınav Birinciliği Hilesi',
    aspect: '9/16',
    mediaType: 'video',
    requires3S: true,
    duration: 10,
    audioProfile: 'upbeat_pop',
    videoUrl: '/media/modul5/modul5-d5-sinav-hile.mp4',
    imageUrl: '/media/modul5/modul5-d5-sinav-hile.jpg',
    posterUrl: '/media/modul5/modul5-d5-sinav-hile.jpg',
    fallbackImage: '/media/modul5/modul5-d5-sinav-hile.jpg',
    kineticCues: [
      { start: 0, end: 3, text: 'DERS ÇALIŞMADAN BİRİNCİ OL!', color: 'yellow' },
      { start: 3, end: 7, text: '5 SANİYELİK GİZLİ HİLE!', color: 'cyan' },
      { start: 7, end: 10, text: 'HEMEN KAYDET!', color: 'red' },
    ],
    transcript:
      'Hiç ders çalışmadan sadece parmak şıklatarak 5 saniyede tüm sınavlarda birinci olabilirsiniz!',
    scenario:
      'Hızlı tempolu kısa dikey video akışında 5 saniyede ders çalışmadan sınav birinciliği vaat ediliyor. Önce [S]ABİTLE & SESSİZE AL ile gürültüyü kes, sonra düz metne göre karar ver!',
    options: [
      {
        id: 'd5-a',
        label: '3S Kalkanı: Emeksiz mucize vaadi bir Sahte Neden-Sonuç safsatasıdır; başarı düzenli çalışmayla gelir.',
        isCorrect: true,
      },
      {
        id: 'd5-b',
        label: 'Çok hızlı ve enerjik anlatıldığı için gizli bir yöntem olmalı.',
        isCorrect: false,
      },
      {
        id: 'd5-c',
        label: 'Sadece sınava girmeden önce denemekten zarar gelmez.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Süper hile! Videoyu durdurmadan hemen kaydet!',
    autopsyNote:
      'Parmak şıklatma ile sınav başarısı arasında bilimsel hiçbir neden-sonuç bağı yoktur; emek olmadan başarı vaat eden içerikler safsatadır.',
  },
  {
    id: 'D6',
    order: 6,
    moduleTag: 'M3 — Kısa Dikey Video (5 sn | 3S)',
    title: 'Durak 6 — Zincir Şanssızlık Uyarısı',
    aspect: '9/16',
    mediaType: 'video',
    requires3S: true,
    duration: 5,
    audioProfile: 'countdown_alarm',
    videoUrl: '/media/modul5/modul5-d6-zincir-uyari.mp4',
    imageUrl: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    posterUrl: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    fallbackImage: '/media/modul5/modul5-d6-zincir-uyari.jpg',
    kineticCues: [
      { start: 0, end: 2.5, text: 'SAKIN GEÇME! SON UYARI!', color: 'red' },
      { start: 2.5, end: 5, text: '5 ARKADAŞINA GÖNDER!', color: 'yellow' },
    ],
    transcript: 'Bu mesajı 5 arkadaşına göndermezsen yarın başına kötü bir şanssızlık gelecek!',
    scenario:
      'Kırmızı uyarı alarmı ve geri sayımla 5 arkadaşına göndermeni isteyen bir zincir video açıldı. Önce 3S frenini uygula, sonra doğrusunu seç!',
    options: [
      {
        id: 'd6-a',
        label: 'Ne olur ne olmaz diye 5 arkadaşıma gönderirim.',
        isCorrect: false,
      },
      {
        id: 'd6-b',
        label: 'Korku Kancasını Kır: Bu bir Korkuya Başvurma safsatasıdır; zincir mesajı kimseye iletmeden kapatırım.',
        isCorrect: true,
      },
      {
        id: 'd6-c',
        label: 'Kırmızı alarm çaldığına göre gerçek bir güvenlik uyarısıdır.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Risk alma, hemen 5 arkadaşına ilet!',
    autopsyNote:
      'Paylaşmazsan başına kötü iş geleceğini söyleyen mesajlar Korkuya Başvurma ve zincir etkileşim tuzağıdır.',
  },
  {
    id: 'D7',
    order: 7,
    moduleTag: 'M4 — Kurgulanmış Kusursuzluk / Sağlık',
    title: 'Durak 7 — Günde 2 Saat Uyku ile Şampiyonluk İddiası',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    fallbackImage: '/media/modul5/modul5-d7-uyku-sporcu.jpg',
    captionText: 'Günde sadece 2 saat uyuyarak şampiyon oldum! Çok uyuyanlar başarısız olur!',
    scenario:
      'Filtreli, stüdyo ışıklı kupalı sporcu karesinin altında yalnızca 2 saat uyuduğunu iddia eden bir paylaşım gördün.',
    options: [
      {
        id: 'd7-a',
        label: 'Vitrin ve Bilim Dışı Abartıyı Yakala: Filtreli stüdyo karesi gerçeği yansıtmaz; büyüme ve başarı için sağlıklı uyku şarttır.',
        isCorrect: true,
      },
      {
        id: 'd7-b',
        label: 'Kupayla fotoğrafı olduğuna göre ben de 2 saat uyumalıyım.',
        isCorrect: false,
      },
      {
        id: 'd7-c',
        label: 'Cildi pürüzsüz ve dinç göründüğüne göre az uyumak faydalıdır.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Efsane motivasyon! Hemen beğenip takip et!',
    autopsyNote:
      'Stüdyo ışığı ve filtre yorgunluk izlerini saklar; gelişim çağında öğrenme, bellek ve sağlık için düzenli uyku vazgeçilmezdir.',
  },
  {
    id: 'D8',
    order: 8,
    moduleTag: 'M4 — Final Öz Değer Kavşağı',
    title: 'Durak 8 — Arkadaşına Destek ve Öz Değer Kavşağı',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d8-ozdeger-kavsak.jpg',
    fallbackImage: '/media/modul5/modul5-d8-ozdeger-kavsak.jpg',
    scenario:
      'Bir arkadaşın, ekranlarda sürekli boş lüks havuz ve pahalı eşya paylaşımlarına bakıp kendi sade aile sofrasından utandığını ve kendini eksik hissettiğini söylüyor. Dijital Kalkan Ustası olarak ona hangi cümleyi söylersin?',
    options: [
      {
        id: 'd8-a',
        label: 'Biz de filtre ve yapay dekor kullanarak daha zengin görünmeye çalışalım.',
        isCorrect: false,
      },
      {
        id: 'd8-b',
        label: 'Kendi 24 saatlik samimi ve sevgi dolu hayatını, başkasının ışık ve kadrajla kurguladığı 5 dakikalık vitrin karesiyle asla kıyaslama!',
        isCorrect: true,
      },
      {
        id: 'd8-c',
        label: 'Gerçekten mutlu olmak için pahalı otellere gitmek şarttır.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Daha lüks fotoğraflar bulup arkadaşınla paylaş!',
    autopsyNote:
      'Ekranlardaki seçilmiş vitrin anlarıyla kendi gerçek yaşamımızı kıyaslamak Göreli Yoksunluk üretir; gerçek değer sevgi, samimiyet ve emektedir.',
  },
  {
    id: 'D9',
    order: 9,
    isTrustedControl: true,
    moduleTag: 'Güvenilir Kontrol — Kurumsal Kaynak',
    title: 'Durak 9 — Doğrulanmış Eğitim ve Halk Kütüphanesi İçeriği',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d9-guvenilir-kaynak.jpg',
    fallbackImage: '/media/modul5/modul5-d9-guvenilir-kaynak.jpg',
    topHeadline: 'Resmî Kaynak Notu: İlköğretim Fen Bilimleri Basit Makine Deney Föyü',
    neutralText: 'Kaynakça ve onay bilgisi görünür; abartılı slogan, sahte geri sayım veya mucize vaat içermez.',
    scenario:
      'Bir sınıf arkadaşın "İnternetteki her şeye şüpheyle bakalım" diyerek MEB / İl Halk Kütüphanesi kaynaklı, tarihi ve kaynakçası açık basit makine deney föyünü de sahte sayıp çöpe atmayı öneriyor. Nasıl karar verirsin?',
    options: [
      {
        id: 'd9-a',
        label: 'Dengeli Doğrulama: Kaynağı, tarihçesi ve ölçülü dili tutarlı; bu güvenilir bir eğitim materyalidir, ödevde kullanılabilir.',
        isCorrect: true,
      },
      {
        id: 'd9-b',
        label: 'Ekranlarda gördüğümüz her görsel yapay zekâdır; bunu da hiç okumadan sahte ilan ederim.',
        isCorrect: false,
      },
      {
        id: 'd9-c',
        label: 'Üzerinde parlak efekt ve kırmızı alarm olmadığı için önemsiz ve yanlıştır.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ İnternette hiçbir kaynak doğru olamaz, hepsini engelle ve reddet!',
    autopsyNote:
      'Medya okuryazarlığı her gördüğüne körü körüne karşı çıkmak (Dijital Paranoya) değil; kanıtı, kaynağı ve ölçülü dili tutarlı güvenilir içerikleri tanıyıp sahiplenmektir.',
  },
  {
    id: 'D10',
    order: 10,
    isTrustedControl: true,
    moduleTag: 'Güvenilir Kontrol — Gerçek Emek ve Doğa',
    title: 'Durak 10 — Okul Bahçesinde Gerçek Fidan Dikimi Karesi',
    aspect: '16/9',
    mediaType: 'image',
    imageUrl: '/media/modul5/modul5-d10-emek-fidan.jpg',
    fallbackImage: '/media/modul5/modul5-d10-emek-fidan.jpg',
    neutralText: 'Okul doğa kulübü öğrencilerinin yerel iklimle uyumlu çam fidanı dikimi; gölgeler güneşle uyumlu ve ellerde gerçek toprak izleri var.',
    scenario:
      'Okul duyuru panosunda paylaşılan doğal ışıklı fidan dikimi karesini inceledin: ışık tutarlı, aşırı filtre yok, iklim ve bitki örtüsü uyumlu, emeğe dayalı bir etkinlik anlatılıyor. Nasıl değerlendirirsin?',
    options: [
      {
        id: 'd10-a',
        label: 'Güvenilir ve İlham Verici Bul: Fiziksel doku, ışık ve coğrafya tutarlı; emeği ve doğa sorumluluğunu desteklerim.',
        isCorrect: true,
      },
      {
        id: 'd10-b',
        label: 'Fidan dikimi fotoğrafı da kesin yapay zekâ ile üretilmiş bir illüzyondur, hemen sahte diye işaretle.',
        isCorrect: false,
      },
      {
        id: 'd10-c',
        label: 'Lüks bir otel havuzu göstermediği için paylaşılmaya değmez.',
        isCorrect: false,
      },
    ],
    impulseTrapLabel: '⚡ Kesin montajdır! İncelemeden sahte damgası bas!',
    autopsyNote:
      'Fiziksel dokusu, gölge yönü ve coğrafyası tutarlı gerçek emek paylaşımlarına "sahte" demek yanlış alarm (Dijital Paranoya) olur; doğruya hakkaniyetle sahip çıkmak adalet değeridir.',
  },
];
