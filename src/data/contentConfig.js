export const RANKS = [
  { id: 'ekran-yolcusu', title: 'Ekran Yolcusu', minXp: 0, color: 'slate', description: 'Başlangıç karneni çıkardın ve medya otopsisi yolculuğuna başladın.' },
  { id: 'zaman-mekan-dedektifi', title: 'Zaman ve Mekân Dedektifi', minXp: 250, color: 'blue', description: 'Tarih ve coğrafya görsellerindeki sentetik hataları büyüteçle yakalıyorsun.' },
  { id: 'piksel-kalkani-muhafizi', title: 'Piksel Kalkanı Muhafızı', minXp: 500, color: 'teal', description: 'Işık çerçevesi ve bağlam kayması tuzaklarına karşı kalkanını açtın.' },
  { id: 'kanca-kirici-uzman', title: 'Kanca Kırıcı Uzman', minXp: 750, color: 'amber', description: 'İlk 3 saniye kancalarını dondurup Bilişsel Darbeyi durdurabiliyorsun.' },
  { id: 'hakikat-aynasi-ustasi', title: 'Dijital Kalkan Ustası', minXp: 1000, color: 'rose', description: 'Kurgulanmış kusursuzluk vitrinlerini kazıyıp mutfak hilelerini çözdün ve 1000 XP ile Modül 5 kilidini açtın.' },
  { id: 'dijital-ehliyet-sahibi', title: '15 Yaş Öncesi Dijital Ehliyet Sahibi', minXp: 1250, color: 'emerald', description: 'Karma akışta gerçek ile manipülasyonu ayırıp 3 Değer Filtresiyle etik karar veren tam donanımlı dedektifsin.' },
];

export const BADGES = [
  {
    id: 'kanit-gozu',
    title: 'Zaman ve Mekân Dedektifi',
    moduleId: 'modul-1',
    icon: 'SearchCheck',
    imageUrl: '/media/modul1/rozet-modul1-zaman-mekan.jpg',
    color: 'blue',
    description: 'Tarih (Sentetik Bellek) ve Coğrafya (Eko-Serap) vakalarındaki 24 gizli hatayı büyüteçle yakaladın.',
    howToEarn: 'Modül 1: Sentetik Bellek ve Eko-Serap görevindeki 8 vakayı (24 kanıt) tamamla (+250 XP).',
  },
  {
    id: 'baglam-dedektifi',
    title: 'Piksel Kalkanı',
    moduleId: 'modul-2',
    icon: 'Layers',
    imageUrl: '/media/modul2/rozet-modul2-piksel-kalkani.jpg',
    color: 'teal',
    description: 'Soğuk, nötr ve sıcak ışık çerçevelerinin belleğimizi nasıl yönlendirdiğini çözüp çapraz sorgu yaptın.',
    howToEarn: 'Modül 2: Üçlü Bağlam Perdesi görevindeki 5 senaryoyu ve Çapraz Sorgu Matrisini tamamla (+250 XP).',
  },
  {
    id: 'uc-saniye-kalkani',
    title: 'Kanca Kırıcı',
    moduleId: 'modul-3',
    icon: 'ShieldAlert',
    imageUrl: '/media/modul3/rozet-modul3-kanca-kirici.jpg',
    color: 'amber',
    description: 'Kısa dikey video akışlarını [S]abitle, [S]essize Al, [S]orgula adımlarıyla durdurup safsatayı yakaladın.',
    howToEarn: 'Modül 3: İlk 3 Saniye Kancası ve 3S Protokolü görevindeki 6 dikey video akışını ve Safsata Eşleştirmeyi tamamla (+250 XP).',
  },
  {
    id: 'hakikat-kaziyicisi',
    title: 'Gerçeklik Mimarı',
    moduleId: 'modul-4',
    icon: 'Eraser',
    imageUrl: '/media/modul4/rozet-modul4-gerceklik-mimari.jpg',
    color: 'rose',
    description: '5 vitrin sahnesini kazıyıp mutfaktaki hileleri yakaladın ve göreli yoksunluk baskısını azalttın.',
    howToEarn: 'Modül 4: Kurgulanmış Kusursuzluk Mutfağındaki 5 Kazı-Kazan sahnesini tamamla (+250 XP → 1000 XP).',
  },
  {
    id: 'bilissel-mimar',
    title: 'Dijital Direksiyon ve Etik Sürücü',
    moduleId: 'modul-5',
    icon: 'Sparkles',
    imageUrl: '/media/modul5/rozet-modul5-ehliyet-muhru.jpg',
    color: 'emerald',
    description:
      '10 duraklık (8 manipülatif + 2 güvenilir kontrol) Dijital Şehir Parkurunda 3 Değer Filtresiyle karar vererek >= 70 puanla Dijital Ehliyet 101 Belgesini kazandın.',
    howToEarn: 'Modül 5: Dijital Direksiyon — Ehliyet Sınavını 70 ve üzeri puanla tamamla (+250 XP).',
  },
];

export const MODULES = [
  {
    id: 'modul-0',
    order: 0,
    route: '/on-test',
    title: 'Modül 0: Tanı ve Bilişsel Kalkan Ölçümü',
    shortTitle: 'Ön Test & Ölçek',
    subtitle: '12 Soruluk Bilişsel Kalkan Testi (4 Boyut) ve 8 Maddelik Göreli Yoksunluk Ölçeği',
    description:
      'Yolculuğa başlamadan önce 4 temel boyuttaki başlangıç durumunu ve Göreli Yoksunluk düzeyini körlemeli biçimde ölçer.',
    duration: '15 dk',
    xpReward: 0,
    badgeId: null,
    skillTarget: 'Öz-Farkındalık ve Başlangıç Ölçümü',
    prerequisite: null,
  },
  {
    id: 'modul-1',
    order: 1,
    route: '/modul-1',
    title: 'Modül 1: Sentetik Bellek ve Eko-Serap',
    shortTitle: 'Kanıt Büyüteci',
    bannerImage: '/media/modul1/modul1-kapak-banner.jpg',
    subtitle: '8 Vaka (4 Tarih + 4 Coğrafya) ve 24 Gizli Kanıt Otopsisi',
    description:
      'Abant Gölü ısınması ve Dedektif Gözlüğü slaytlarının ardından 2,5x dairesel büyüteçle 8 sahnede 24 tarihsel, coğrafi ve fiziksel hatayı yakala.',
    duration: '20 dk',
    xpReward: 250,
    badgeId: 'kanit-gozu',
    skillTarget: 'Görsel Şüphe ve Doku Otopsisi',
    prerequisite: 'modul-0',
  },
  {
    id: 'modul-2',
    order: 2,
    route: '/modul-2',
    title: 'Modül 2: Piksel Önyargısı ve Sahte Bellek Kalkanı',
    shortTitle: 'Bağlam Perdesi',
    bannerImage: '/media/modul2/modul2-kapak-banner.jpg',
    subtitle: '5 Çekirdek Senaryo, Körlemeli Üçlü Perde ve Çapraz Sorgu Matrisi',
    description:
      'Önce tek ışık çerçevesinde sıfat seç ve Sahte Bellek testini çöz; ardından Soğuk–Ham–Sıcak perdeyi kaydırıp önyargı düşüşünü gör.',
    duration: '20 dk',
    xpReward: 250,
    badgeId: 'baglam-dedektifi',
    skillTarget: 'Bağlam Kontrolü ve Kaynak Sorgulama',
    prerequisite: 'modul-1',
  },
  {
    id: 'modul-3',
    order: 3,
    route: '/modul-3',
    title: 'Modül 3: İlk 3 Saniye Kancası ve 3S Protokolü',
    shortTitle: '3 Saniye Freni',
    bannerImage: '/media/modul3/modul3-kapak-banner.jpg',
    subtitle: '6 Kısa Dikey Video Akışı ve Çift Katmanlı 3S Simülatörü',
    description:
      'İlk 3 saniyedeki görsel-işitsel silahları [S]ABİTLE, [S]ESSİZE AL, [S]ORGULA adımlarıyla durdur; siyah-beyaz metindeki mantık safsatasını yakala.',
    duration: '20 dk',
    xpReward: 250,
    badgeId: 'uc-saniye-kalkani',
    skillTarget: 'Dürtü Freni ve Dikkat Yönetimi',
    prerequisite: 'modul-2',
  },
  {
    id: 'modul-4',
    order: 4,
    route: '/modul-4',
    title: 'Modül 4: Kurgulanmış Kusursuzluk ve Tersine İllüzyon Mutfağı',
    shortTitle: 'Gerçeği Kazı',
    bannerImage: '/media/modul4/modul4-kapak-banner.jpg',
    subtitle: '5 Kazı-Kazan Sahnesi, Göreli Yoksunluk Barometresi ve 1000 XP',
    description:
      'Kusursuz Köşe ısınması ve 4 gizli mutfak malzemesinin ardından parlak vitrin katmanını HTML5 tuvalde kazı, samimi gerçeği gör.',
    duration: '15 dk',
    xpReward: 250,
    badgeId: 'hakikat-kaziyicisi',
    skillTarget: 'Kanıt Ayrıştırma ve Öz-Denetim',
    prerequisite: 'modul-3',
  },
  {
    id: 'modul-5',
    order: 5,
    route: '/modul-5',
    title: 'Modül 5: Dijital Direksiyon — Ehliyet Sınavı',
    shortTitle: 'Dijital Direksiyon',
    bannerImage: '/media/modul5/modul5-kapak-banner.jpg',
    subtitle: '10 Duraklık Karma Dijital Şehir Parkuru, 3 Değer Filtresi ve Anonim Dijital Ehliyet Belgesi',
    description:
      'M1–M4 kazanımlarını 10 duraklık karma parkurda test et; Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) hatasına düşmeden 3 Değer Filtresiyle >= 70 puan alıp Dijital Ehliyet 101 Belgeni kazan.',
    duration: '20 dk',
    xpReward: 250,
    badgeId: 'bilissel-mimar',
    skillTarget: 'Gerçek–Manipülasyon Ayrımı ve Dijital Öz Denetim',
    prerequisite: 'modul-4',
  },
];

export const UPCOMING_ROUTES_META = {
  '/modul-0': {
    title: 'Modül 0: Başlangıç Ölçümü (Ön Test & Algı Ölçeği)',
    phase: 'Faz 2 Modülü',
    summary: '10 soruluk görsel/senaryo tabanlı Ön Test ve 8 maddelik Göreceli Yoksunluk Likert ölçeği.',
    moduleId: 'modul-0',
  },
  '/modul-1': {
    title: 'Modül 1: Algoritmik Göz Kamaşması Büyüteci',
    phase: 'Faz 2 Modülü',
    summary: 'Tarih ve Coğrafya vakaları üzerinde 2,5x büyüteç ve koordinat tabanlı kanıt işaretleme laboratuvarı.',
    moduleId: 'modul-1',
  },
  '/modul-2': {
    title: 'Modül 2: Üçlü Bağlam Perdesi',
    phase: 'Faz 2 Modülü',
    summary: 'Işık çerçevesi yanlılığı, sahte bellek testi ve üçlü bağlam sürgüsü.',
    moduleId: 'modul-2',
  },
  '/modul-3': {
    title: 'Modül 3: 3 Saniye Kancası Simülatörü',
    phase: 'Faz 2 Modülü',
    summary: 'Kısa dikey video akışlarında [S]ABİTLE, [S]ESSİZE AL, [S]ORGULA adımlarıyla safsata avı.',
    moduleId: 'modul-3',
  },
  '/modul-4': {
    title: 'Modül 4: Gerçeği Kazı Laboratuvarı',
    phase: 'Faz 2 Modülü',
    summary: 'HTML5 Kazı-Kazan tuvali üzerinde kusursuzluk filtrelerini aşma ve TYMM değer yansıtma etkinliği.',
    moduleId: 'modul-4',
  },
  '/modul-5': {
    title: 'Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu',
    phase: 'V2 Modül (Model 2C)',
    summary: 'Karma akışta gerçek ile manipülasyonu ayırma, Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) dengesi ve 3 Değer Filtresiyle etik karar verme simülasyonu.',
    moduleId: 'modul-5',
  },
  '/mezuniyet': {
    title: 'Dijital Ehliyet Mezuniyet ve Karne Merkezi',
    phase: 'Faz 3 Ölçme & Sertifika',
    summary: '12 maddelik Son Test (Ön Test ile Aynı Ölçme Aracı), Öncesi/Sonrası gelişim grafiği ve PNG/PDF Dijital Ehliyet indirme ekranı.',
    moduleId: null,
  },
  '/rehber-ai': {
    title: 'Sokratik Medya Otopsisi Rehberi',
    phase: 'Faz 3 Yapay Zekâ Desteği',
    summary: 'Hazır cevap vermek yerine düşündürücü sorularla kanıt aramaya yönlendiren güvenli yapay zekâ dedektif asistanı.',
    moduleId: null,
  },
  '/admin': {
    title: 'Araştırmacı ve Öğretmen Analiz Paneli',
    phase: 'Faz 3 Analiz & SPSS/CSV',
    summary: 'Deney ve Kontrol gruplarının anonim ön test–son test gelişim grafikleri ve SPSS/Jamovi uyumlu 5 ayrı CSV dışa aktarma merkezi.',
    moduleId: null,
  },
};

export const VALUES_PILLARS = [
  {
    id: 'durustluk',
    title: 'Dürüstlük ve Hakikat Arayışı',
    description: 'Bir içerik çok parlak veya heyecanlı görünse bile "Kanıtı nerede?" diye sorar, kaynağını doğrulamadan paylaşmaz.',
    icon: 'Compass',
    color: 'blue',
  },
  {
    id: 'oz-denetim',
    title: 'Öz-Denetim (Zihinsel Fren)',
    description: 'Bilişsel Sıkışma yaratan hızlı akışlarda "3 saniye bekle ve nefes al" kuralıyla duygusal tepkilerini yönetir.',
    icon: 'PauseCircle',
    color: 'teal',
  },
  {
    id: 'sorumluluk',
    title: 'Dijital Sorumluluk',
    description: 'Doğrulanmamış bir görseli veya haberi sınıf grubuna iletmenin yanlış bilgi zinciri başlatacağını bilir.',
    icon: 'ShieldCheck',
    color: 'amber',
  },
  {
    id: 'saygi-empati',
    title: 'Saygı ve Empati',
    description: 'Kusursuzluk filtrelerinin gerçek insanları yetersiz hissettirebileceğini anlar; hem kendine hem başkalarına nazik davranır.',
    icon: 'HeartHandshake',
    color: 'rose',
  },
  {
    id: 'elestirel-merak',
    title: 'Eleştirel Merak',
    description: 'Teknolojiyi yasaklarla korkulacak bir alan değil, bilimsel otopsi yöntemleriyle anlaşılacak bir keşif alanı olarak görür.',
    icon: 'Microscope',
    color: 'indigo',
  },
];

export const HOME_GLARE_CARD_SCENARIOS = [
  {
    id: 'glare-scenario-1',
    badge: 'Vaka #1: Doğa Harikası mı, Sentetik Işık mı?',
    headline: 'Sosyal akışta 120 bin beğeni alan "Gece Parlayan Kristal Orman" fotoğrafı',
    sceneTitle: 'Altın Işık Halesi ve Kusursuz Simetri',
    sceneDescription:
      'Görselde her yaprak altın bir ışıkla parlıyor, gölün yüzeyi ayna gibi pürüzsüz görünüyor ve gökyüzünde aynı anda üç farklı renkte aurora ışığı yer alıyor.',
    visualTheme: 'from-amber-500/25 via-sky-500/20 to-teal-500/25',
    correctAnswer: 'algoritmik-goz-kamasmasi',
    trapReason:
      'Beynimiz aşırı simetrik, parlak ve masalsı renkleri gördüğünde "Vay canına, ne kadar güzel!" diyerek şaşırır. Buna Algoritmik Göz Kamaşması denir; bu heyecan yüzünden mantık kontrolü geçici olarak yavaşlar.',
    clues: [
      {
        title: '1. İmkânsız Işık Kaynağı (Halo Etkisi)',
        detail: 'Ağaçların gölgeleri sola düşerken, göldeki yansıma ışığı sağdan geliyor. Doğada tek güneş aynı anda iki zıt yönde gölge oluşturmaz.',
      },
      {
        title: '2. Aşırı Kusursuz Doku',
        detail: 'Yakından bakıldığında yaprak damarları ve su dalgaları birbirinin kopyası gibi tekrar ediyor; bu üretken yapay zekâ görüntü sentezinin tipik izidir.',
      },
      {
        title: '3. Konum ve Tarih Eksikliği',
        detail: 'Paylaşımda "nerede, kim tarafından, hangi tarihte çekildi" bilgisi yok. Yalnızca "Bunu görmeden geçme!" cümlesi var.',
      },
    ],
  },
  {
    id: 'glare-scenario-2',
    badge: 'Vaka #2: 3 Saniyede Panik Başlığı',
    headline: 'Kısa dikey video akışında kırmızı büyük harflerle: "YARINDAN İTİBAREN OKUL ÇANTALARI YASAKLANIYOR!"',
    sceneTitle: 'Hızlı Ritim, Yanıp Sönen Yazı ve Çarpıcı İddia',
    sceneDescription:
      'İlk 2 saniyede siren benzeri bir ses efekti çalıyor, ekranda dev kırmızı harfler beliriyor ve anlatıcı nefes almadan "Hemen arkadaşına gönder!" diyor.',
    visualTheme: 'from-rose-500/25 via-amber-500/20 to-slate-800/15',
    correctAnswer: 'algoritmik-goz-kamasmasi',
    trapReason:
      'Korku ve aciliyet hissi çalışma belleğimize ani bir Bilişsel Darbe uygular. Bilgi işleme kanalımız daraldığı için (Bilişsel Sıkışma) resmî kurum duyurusuna bakmadan paylaşma isteği duyarız.',
    clues: [
      {
        title: '1. 3 Saniye Kancası (Aciliyet Baskısı)',
        detail: '"Hemen paylaş, yoksa geç kalırsın" cümlesi düşünmeni engellemek için kurulmuş bir zaman tuzağıdır.',
      },
      {
        title: '2. Resmî Kaynak Yokluğu',
        detail: 'Millî Eğitim Bakanlığı veya okul duyurusu linki yerine yalnızca arka planda belirsiz bir sınıf görüntüsü kullanılmış.',
      },
      {
        title: '3. Bilişsel Fren Testi',
        detail: 'Sesi kapatıp 5 saniye beklediğinde, cümlenin hiçbir kanıt sunmadığını hemen fark edersin.',
      },
    ],
  },
];


// ============================================================================
// MODÜL 1–5 VE ÖLÇME VERİ PAKETLERİ (İlgili veri dosyalarından aktarılır)
// ============================================================================
export * from './modul1Data.js';
export * from './modul2Data.js';
export * from './modul3Data.js';
export * from './modul4Data.js';
export * from './modul5Data.js';
export * from './assessmentData.js';
