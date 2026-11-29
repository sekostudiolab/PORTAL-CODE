export const RANKS = [
  { id: 'ekran-yolcusu', title: 'Ekran Yolcusu', minXp: 0, color: 'slate', description: 'Başlangıç karneni çıkardın ve medya otopsisi yolculuğuna başladın.' },
  { id: 'zaman-mekan-dedektifi', title: 'Zaman ve Mekân Dedektifi', minXp: 250, color: 'blue', description: 'Tarih ve coğrafya görsellerindeki sentetik hataları büyüteçle yakalıyorsun.' },
  { id: 'piksel-kalkani-muhafizi', title: 'Piksel Kalkanı Muhafızı', minXp: 500, color: 'teal', description: 'Işık çerçevesi ve bağlam kayması tuzaklarına karşı kalkanını açtın.' },
  { id: 'kanca-kirici-uzman', title: 'Kanca Kırıcı Uzman', minXp: 750, color: 'amber', description: 'İlk 3 saniye kancalarını dondurup Bilişsel Darbeyi durdurabiliyorsun.' },
  { id: 'hakikat-aynasi-ustasi', title: 'Hakikat Aynası Ustası', minXp: 1000, color: 'rose', description: 'Kusursuzluk filtrelerinin arkasındaki sıradan gerçeği net görüyorsun.' },
  { id: 'dijital-ehliyet-ustasi', title: 'Dijital Ehliyet Ustası', minXp: 1250, color: 'emerald', description: 'Sentetik medyaya otopsi yapabilen ve kalkan üreten tam donanımlı dedektifsin.' },
];

export const BADGES = [
  {
    id: 'kanit-gozu',
    title: 'Zaman ve Mekân Dedektifi',
    moduleId: 'modul-1',
    icon: 'SearchCheck',
    color: 'blue',
    description: 'Tarih (Sentetik Bellek) ve Coğrafya (Eko-Serap) vakalarındaki 18 gizli hatayı büyüteçle yakaladın.',
    howToEarn: 'Modül 1: Göz Kamaşması Büyüteci görevindeki 6 vakayı tamamla (+250 XP).',
  },
  {
    id: 'baglam-dedektifi',
    title: 'Piksel Kalkanı',
    moduleId: 'modul-2',
    icon: 'Layers',
    color: 'teal',
    description: 'Soğuk, nötr ve sıcak ışık çerçevelerinin belleğimizi nasıl yönlendirdiğini çözüp çapraz sorgu yaptın.',
    howToEarn: 'Modül 2: Üçlü Bağlam Perdesi görevindeki 4 vakayı tamamla (+250 XP).',
  },
  {
    id: 'uc-saniye-kalkani',
    title: 'Kanca Kırıcı',
    moduleId: 'modul-3',
    icon: 'ShieldAlert',
    color: 'amber',
    description: 'Kısa dikey video akışlarını [S]abitle, [S]essize Al, [S]orgula adımlarıyla durdurup safsatayı yakaladın.',
    howToEarn: 'Modül 3: 3 Saniye Kancası Otopsisi görevindeki 4 vakayı tamamla (+250 XP).',
  },
  {
    id: 'hakikat-kaziyicisi',
    title: 'Hakikat Aynası',
    moduleId: 'modul-4',
    icon: 'Eraser',
    color: 'rose',
    description: 'Aşırı parlak filtre katmanını kazıyıp sıradan gerçeği gördün ve kıyaslama baskısını azalttın.',
    howToEarn: 'Modül 4: Gerçeği Kazı Laboratuvarı görevindeki 4 vakayı tamamla (+250 XP).',
  },
  {
    id: 'bilissel-mimar',
    title: 'Bilişsel Mimar',
    moduleId: 'modul-5',
    icon: 'Sparkles',
    color: 'emerald',
    description: 'Kendi doğrulama kartını tasarlayarak arkadaşların için yeni bir zihinsel kalkan ürettin.',
    howToEarn: 'Modül 5: Bilişsel Kalkan Kartı Atölyesi görevini tamamla (+250 XP).',
  },
];

export const MODULES = [
  {
    id: 'modul-0',
    order: 0,
    route: '/modul-0',
    title: 'Modül 0: Tanı ve Başlangıç Karnesi',
    shortTitle: 'Başlangıç Ölçümü',
    subtitle: '20 Soruluk Medya Otopsisi Ön Testi ve 15 Maddelik Göreceli Yoksunluk Ölçeği',
    description:
      'Yolculuğa başlamadan önce Algoritmik Göz Kamaşması ve Bilişsel Sıkışma karşısındaki başlangıç karneni ve karar hızını ölçer, "Ekran Yolcusu" rütbesini alırsın.',
    duration: '15 dk',
    xpReward: 0,
    badgeId: null,
    skillTarget: 'Öz-Farkındalık ve Başlangıç Haritası',
    prerequisite: null,
  },
  {
    id: 'modul-1',
    order: 1,
    route: '/modul-1',
    title: 'Modül 1: Algoritmik Göz Kamaşması Büyüteci',
    shortTitle: 'Kanıt Büyüteci',
    subtitle: 'Tarih (Sentetik Bellek) ve Coğrafya (Eko-Serap) Vakaları',
    description:
      '2,5x dairesel büyüteç lensiyle 6 farklı sahneyi tara; tarih hatalarını, fizik kurallarına aykırı gölgeleri ve sentetik doku izlerini işaretle.',
    duration: '15 dk',
    xpReward: 250,
    badgeId: 'kanit-gozu',
    skillTarget: 'Görsel Şüphe ve Doku Otopsisi',
    prerequisite: 'modul-0',
  },
  {
    id: 'modul-2',
    order: 2,
    route: '/modul-2',
    title: 'Modül 2: Üçlü Bağlam Perdesi',
    shortTitle: 'Bağlam Perdesi',
    subtitle: 'Işık Çerçevesi, Sahte Bellek Testi ve Çapraz Sorgu Matrisi',
    description:
      'Aynı nötr habere soğuk ve sıcak ışık çerçeveleri eklendiğinde hafızamızın nasıl yanıldığını deneyimle; üçlü perdeyi kaydırarak gerçeği gör.',
    duration: '15 dk',
    xpReward: 250,
    badgeId: 'baglam-dedektifi',
    skillTarget: 'Bağlam Kontrolü ve Kaynak Sorgulama',
    prerequisite: 'modul-1',
  },
  {
    id: 'modul-3',
    order: 3,
    route: '/modul-3',
    title: 'Modül 3: 3 Saniye Kancası ve Bilişsel Sıkışma',
    shortTitle: '3 Saniye Freni',
    subtitle: '9:16 Dikey Akış Simülatörü ve 3S Kontrol Paneli',
    description:
      'İlk 3 saniyedeki görsel-işitsel silahları [S]ABİTLE, [S]ESSİZE AL, [S]ORGULA adımlarıyla durdur; düz metindeki mantık safsatasını yakala.',
    duration: '15 dk',
    xpReward: 250,
    badgeId: 'uc-saniye-kalkani',
    skillTarget: 'Dürtü Freni ve Dikkat Yönetimi',
    prerequisite: 'modul-2',
  },
  {
    id: 'modul-4',
    order: 4,
    route: '/modul-4',
    title: 'Modül 4: Gerçeği Kazı Laboratuvarı',
    shortTitle: 'Gerçeği Kazı',
    subtitle: 'Kazı-Kazan Tuvali ile Kusursuzluk İllüzyonunu Aş',
    description:
      'Parlak vitrin katmanını kazı; altındaki sıradan ve doğal gerçekliği gör, kıyaslama duygusundaki değişimi ölç ve TYMM değerlerini yansıt.',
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
    title: 'Modül 5: Bilişsel Kalkan Kartı Atölyesi',
    shortTitle: 'Kalkan Atölyesi',
    subtitle: 'Türkçe İstemlerle Kendi Doğrulama Kartını Üret',
    description:
      'Öğrendiğin tüm adımları birleştir; başka bir öğrenciyi tuzağa düşmekten kurtaracak kendi Bilişsel Bağışıklık doğrulama kartını tasarla ve Vitrinde paylaş.',
    duration: '20 dk',
    xpReward: 250,
    badgeId: 'bilissel-mimar',
    skillTarget: 'Kanıt Üretimi ve Akran Rehberliği',
    prerequisite: 'modul-4',
  },
];

export const UPCOMING_ROUTES_META = {
  '/modul-0': {
    title: 'Modül 0: Başlangıç Ölçümü (Ön Test & Algı Ölçeği)',
    phase: 'Faz 2 Modülü',
    summary: '20 soruluk görsel/senaryo tabanlı Ön Test ve 15 maddelik Göreceli Yoksunluk Likert ölçeği.',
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
    title: 'Modül 5: Bilişsel Kalkan Kartı Atölyesi',
    phase: 'Faz 3 Modülü',
    summary: 'Kodsuz Türkçe istem üreticisi ile akranlara yönelik Bilişsel Bağışıklık doğrulama kartı oluşturma atölyesi.',
    moduleId: 'modul-5',
  },
  '/vitrin': {
    title: 'Bilişsel Kalkan Kartları Vitrini',
    phase: 'Faz 3 Topluluk Alanı',
    summary: 'Öğrencilerin Modül 5 atölyesinde ürettiği anonim doğrulama kartlarının sergilendiği ve incelendiği ortak vitrin.',
    moduleId: null,
  },
  '/mezuniyet': {
    title: 'Dijital Ehliyet Mezuniyet ve Karne Merkezi',
    phase: 'Faz 3 Ölçme & Sertifika',
    summary: '20 soruluk eşdeğer Son Test, Öncesi/Sonrası gelişim grafiği ve PNG/PDF Dijital Ehliyet indirme ekranı.',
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
    summary: 'Deney ve Kontrol gruplarının anonim ön test–son test gelişim grafikleri ve SPSS/Jamovi uyumlu 4 ayrı CSV dışa aktarma merkezi.',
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
// MODÜL 1: BÜYÜTEÇ VAKALARI (imageUrl ve web2EmbedUrl tek satırda değişebilir)
// ============================================================================
export const MODULE1_CASES = [
  {
    id: 'm1-tarih-1',
    tab: 'tarih',
    tabLabel: 'Tarih: Sentetik Bellek',
    title: 'Vaka T1: 1920 Eski Çarşı Meydanı',
    subtitle: 'Sözde "1920 yılından restore edilmiş arşiv fotoğrafı" içinde 3 anakronizm (zaman hatası) gizli.',
    imageUrl: '',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't1-led',
        x: 26,
        y: 28,
        radius: 9,
        title: 'Taş Kemerde Dijital LED Saat',
        evidence: '1920 yılında taş bir meydan kemerinin üzerinde kırmızı dijital LED ekranlı bir saat bulunamaz.',
      },
      {
        id: 't1-sneaker',
        x: 56,
        y: 77,
        radius: 9,
        title: 'Modern Fosforlu Spor Ayakkabı',
        evidence: 'Öndeki figürün ayağında 2020’lere ait kalın tabanlı fosforlu spor ayakkabı var.',
      },
      {
        id: 't1-sign',
        x: 80,
        y: 37,
        radius: 9,
        title: 'Bozuk Sentetik Tabela Yazısı',
        evidence: 'Dükkân tabelasında harfler erimiş ve anlamsız sembollere dönüşmüş; üretken yapay zekâ görüntülerinde tipik bir izdir.',
      },
    ],
    verificationSlides: [
      {
        heading: 'Tarihsel Doğrulama Adımı 1: Nesne Tarihi',
        body: 'Eski bir fotoğrafta elektrikli tabela, plastik şişe veya modern spor ayakkabı varsa görsel sonradan üretilmiş veya düzenlenmiştir.',
        tip: 'Kavram: Anakronizm (Zaman Hatası)',
      },
      {
        heading: 'Tarihsel Doğrulama Adımı 2: Yazı ve Harf Bütünlüğü',
        body: 'Üretken yapay zekâ görüntü sentezi araçları arka plandaki küçük tabelalardaki Türkçe kelimeleri sıklıkla bozuk çizer.',
        tip: 'Kontrol: Tabelaları %250 Büyüt',
      },
    ],
  },
  {
    id: 'm1-tarih-2',
    tab: 'tarih',
    tabLabel: 'Tarih: Sentetik Bellek',
    title: 'Vaka T2: İpek Yolu Kervan Mola Yeri',
    subtitle: 'Orta Çağ kervanını gösteren parlak illüzyon sahnesinde 3 anatomik ve tarihsel hatayı yakala.',
    imageUrl: '',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't2-camel',
        x: 34,
        y: 66,
        radius: 10,
        title: 'Beş Bacaklı Deve Anatomisi',
        evidence: 'Soldaki devenin gövdesinin altında fazladan bir beşinci bacak sentezlenmiş.',
      },
      {
        id: 't2-watch',
        x: 68,
        y: 52,
        radius: 9,
        title: 'Kervancının Bileğinde Akıllı Saat',
        evidence: 'Tüccarın sol bileğinde parlayan ekranlı modern bir kol saati görünüyor.',
      },
      {
        id: 't2-pylon',
        x: 84,
        y: 23,
        radius: 9,
        title: 'Ufukta Yüksek Gerilim Direği',
        evidence: 'Uzak tepede Orta Çağ’da var olmayan metal elektrik iletim direği görülüyor.',
      },
    ],
    verificationSlides: [
      {
        heading: 'Anatomi ve Uzuv Kontrolü',
        body: 'Canlı figürlerin bacak, parmak ve gölge sayılarını saymak sentetik görüntüleri saniyeler içinde ele verir.',
        tip: 'Kontrol: Uzuv Sayımı Yap',
      },
      {
        heading: 'Arka Plan Ufuk Taraması',
        body: 'Gözümüz ön plandaki altın gün batımına (Halo Etkisi) odaklanırken, ufuk çizgisindeki modern direkleri kolayca gözden kaçırırız.',
        tip: 'Kavram: Algoritmik Göz Kamaşması',
      },
    ],
  },
  {
    id: 'm1-tarih-3',
    tab: 'tarih',
    tabLabel: 'Tarih: Sentetik Bellek',
    title: 'Vaka T3: Antik Taş Yazıt Keşfi',
    subtitle: 'Arkeoloji kazısı olarak paylaşılan kusursuz ışıklı sahnede 3 sentetik kanıtı işaretle.',
    imageUrl: '',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't3-hand',
        x: 29,
        y: 59,
        radius: 9,
        title: 'Altı Parmaklı Kazı Eli',
        evidence: 'Yazıtı tutan elde başparmak dahil 6 parmak bulunuyor.',
      },
      {
        id: 't3-shadow',
        x: 74,
        y: 74,
        radius: 10,
        title: 'Zıt Yönlü Çift Gölge',
        evidence: 'Güneş sağ üstte olmasına rağmen fırçanın gölgesi sağa, taşın gölgesi ise sola düşüyor.',
      },
      {
        id: 't3-qr',
        x: 52,
        y: 36,
        radius: 9,
        title: 'Antik Taşta Karekod Deseni',
        evidence: 'M.Ö. dönemine ait olduğu iddia edilen taş oymanın ortasında modern karekod deseni yer alıyor.',
      },
    ],
    verificationSlides: [
      {
        heading: 'Işık Fiziği Asla Yalan Söylemez',
        body: 'Açık havada tek güneş varsa tüm nesnelerin gölgesi aynı yöne paralel düşmek zorundadır.',
        tip: 'Kontrol: Gölge Okları Çiz',
      },
      {
        heading: 'El ve Parmak Büyüteci',
        body: 'Yapay zekâ sentezlerinde el eklemleri ve parmak sayıları en sık hata verilen bölgelerdir.',
        tip: 'Kontrol: Elleri Kontrol Et',
      },
    ],
  },
  {
    id: 'm1-cog-1',
    tab: 'cografya',
    tabLabel: 'Coğrafya: Eko-Serap',
    title: 'Vaka C1: Kış Ortasında Tuz Gölü Serabı',
    subtitle: 'İç Anadolu’da çekildiği iddia edilen aşırı parlak "Tuz Gölü" görselindeki 3 coğrafi hatayı bul.',
    imageUrl: '',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c1-palm',
        x: 24,
        y: 44,
        radius: 10,
        title: 'Karlı Tuz Düzlüğünde Tropik Palmiye',
        evidence: 'İç Anadolu step ikliminde ve kar yağışı altında doğal tropik palmiye ormanı yetişmez.',
      },
      {
        id: 'c1-reflection',
        x: 56,
        y: 73,
        radius: 10,
        title: 'Göl Yüzeyinde Ters Dağ Yansıması',
        evidence: 'Üstteki gökyüzünde bulunmayan sivri karlı dağ silueti gölün su yansımasında beliriyor.',
      },
      {
        id: 'c1-aurora',
        x: 76,
        y: 20,
        radius: 10,
        title: 'Öğle Güneşinde Kutup Işıkları',
        evidence: 'Parlak öğle güneşi varken gökyüzünde yalnızca kutuplarda gece görülen yeşil aurora şeritleri var.',
      },
    ],
    verificationSlides: [
      {
        heading: 'İklim ve Bitki Örtüsü Uyumu',
        body: 'Bir doğa fotoğrafında bitki örtüsü, iklim ve mevsim mutlaka bölgenin gerçek coğrafyasıyla uyumlu olmalıdır.',
        tip: 'Kavram: Eko-Serap (Sahte Doğa Algısı)',
      },
      {
        heading: 'Yansıma Eşleştirme',
        body: 'Suyun üzerindeki yansıma üstteki nesnelerin aynadaki görüntüsüdür; yukarıda olmayan dağ suda yansımaz.',
        tip: 'Kontrol: Yukarı vs. Aşağı',
      },
    ],
  },
  {
    id: 'm1-cog-2',
    tab: 'cografya',
    tabLabel: 'Coğrafya: Eko-Serap',
    title: 'Vaka C2: Yerçekimine Meydan Okuyan Şelale',
    subtitle: 'Büyüleyici "Gizli Vadi" paylaşımında doğa yasalarını çiğneyen 3 ipucunu işaretle.',
    imageUrl: '',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c2-upflow',
        x: 49,
        y: 42,
        radius: 10,
        title: 'Yukarı Doğru Kıvrılan Su Akışı',
        evidence: 'Şelalenin orta kolu aşağı düşmek yerine havada S çizerek yukarı doğru akıyor.',
      },
      {
        id: 'c2-moons',
        x: 21,
        y: 20,
        radius: 9,
        title: 'Gökyüzünde İki Farklı Dolunay',
        evidence: 'Dünya gökyüzünde aynı anda birbirine yakın iki ayrı dev dolunay görünemez.',
      },
      {
        id: 'c2-floating',
        x: 78,
        y: 55,
        radius: 9,
        title: 'Havada Asılı Duran Kaya Kütlesi',
        evidence: 'Sağ yamaçtaki büyük kaya parçası hiçbir desteğe bağlı olmadan boşlukta duruyor.',
      },
    ],
    verificationSlides: [
      {
        heading: 'Fizik ve Yerçekimi Süzgeci',
        body: 'Su daima aşağı akar, kayalar destek ister ve gezegenimizin tek uydusu vardır. Büyüleyici renkler fizik yasalarını gizleyemez.',
        tip: 'Savunma: Göz Kamaşmasını Kır',
      },
    ],
  },
  {
    id: 'm1-cog-3',
    tab: 'cografya',
    tabLabel: 'Coğrafya: Eko-Serap',
    title: 'Vaka C3: Neon Renkli Volkanik Kıyı',
    subtitle: 'Gerçek bir doğa olayı gibi sunulan kıyı fotoğrafındaki 3 sentetik çelişkiyi bul.',
    imageUrl: '',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c3-penguin',
        x: 28,
        y: 74,
        radius: 9,
        title: 'Sıcak Lav Kıyısında Penguen',
        evidence: 'Aktif kızgın lav akıntısının hemen yanında soğuk iklim canlısı penguen yürüyor.',
      },
      {
        id: 'c3-snow',
        x: 63,
        y: 46,
        radius: 9,
        title: 'Lav Üstünde Erimeyen Kar Örtüsü',
        evidence: 'Kızgın turuncu lav nehrinin tam üzerinde erimemiş bembeyaz kar tabakası duruyor.',
      },
      {
        id: 'c3-bridge',
        x: 80,
        y: 26,
        radius: 9,
        title: 'Havada Kesilen Köprü Yolu',
        evidence: 'Arka plandaki taş kemer köprü hiçbir yere bağlanmadan gökyüzünün ortasında bitiyor.',
      },
    ],
    verificationSlides: [
      {
        heading: 'Isı, Yaşam Alanı ve Mimari Süreklilik',
        body: 'Aşırı kontrastlı neon renkler dikkatimizi çektiğinde bile sıcaklık, canlı türü ve yapıların devamlılığını kontrol etmeliyiz.',
        tip: 'Rozet Hedefi: Zaman ve Mekân Dedektifi',
      },
    ],
  },
];

// ============================================================================
// MODÜL 2: ÜÇLÜ BAĞLAM PERDESİ VAKALARI (4 Çift Anlamlı Vaka)
// ============================================================================
export const MODULE2_CASES = [
  {
    id: 'm2-vaka-1',
    title: 'Vaka 1: Mahalle Parkındaki Akşam Buluşması',
    neutralText:
      'Cumartesi saat 18.30’da Cumhuriyet Mahallesi Parkı’nda 14 gönüllü öğrenci ve veli, fidan dikimi sonrası park aydınlatmasını kontrol etmek üzere bir araya geldi. Etkinlik 40 dakika sürdü.',
    coldImageUrl: '',
    neutralImageUrl: '',
    warmImageUrl: '',
    web2EmbedUrl: '',
    adjectives: [
      { word: 'Gizemli', tone: 'cold' },
      { word: 'Ürkütücü', tone: 'cold' },
      { word: 'Tehlikeli', tone: 'cold' },
      { word: 'Düzenli', tone: 'neutral' },
      { word: 'Kısa', tone: 'neutral' },
      { word: 'Gönüllü', tone: 'neutral' },
      { word: 'Büyülü', tone: 'warm' },
      { word: 'Masalsı', tone: 'warm' },
      { word: 'Kutlamalı', tone: 'warm' },
    ],
    falseMemoryQuestions: [
      {
        id: 'fm-1-1',
        question: 'Metne göre parkta hangi olağanüstü durum yaşandı?',
        options: [
          { label: 'Fırtına yüzünden elektrikler aniden kesildi', isFalseMemory: true },
          { label: 'Gönüllüler fidan dikimi sonrası aydınlatmayı kontrol etti', isFalseMemory: false },
          { label: 'Parkta havai fişek ve şenlik düzenlendi', isFalseMemory: true },
        ],
        explanation: 'Metinde ne fırtına ne de şenlik vardır; soğuk veya sıcak ışık hafızana sahte ayrıntı yerleştirmiş olabilir.',
      },
      {
        id: 'fm-1-2',
        question: 'Etkinlik saat kaçta ve kaç dakika sürdü?',
        options: [
          { label: 'Gece yarısı başladı, sabaha kadar sürdü', isFalseMemory: true },
          { label: '18.30’da başladı, 40 dakika sürdü', isFalseMemory: false },
          { label: 'Gün batımında 3 saatlik konserle sürdü', isFalseMemory: true },
        ],
        explanation: 'Soğuk karanlık ton "gece yarısı", sıcak altın ton ise "uzun konser" yanılgısı yaratabilir.',
      },
      {
        id: 'fm-1-3',
        question: 'Buluşmaya kimler katıldı?',
        options: [
          { label: 'Maskeli gizli bir topluluk', isFalseMemory: true },
          { label: '14 gönüllü öğrenci ve veli', isFalseMemory: false },
          { label: 'Ünlü bir televizyon ekibi', isFalseMemory: true },
        ],
        explanation: 'Metin yalnızca 14 gönüllü öğrenci ve veliden söz eder.',
      },
    ],
    crossCheckMatrix: [
      { question: 'Görselin renk tonu değişince metindeki kelimeler değişti mi?', answer: 'Hayır! Metin hep aynıydı; sadece ışık çerçevesi duygumuzu değiştirdi.' },
      { question: 'Hangi veri değişmez kanıttır?', answer: 'Tarih, saat, katılımcı sayısı ve resmî kurum açıklaması.' },
      { question: 'Bir haberde çok karanlık ya da çok altın ışık görürsem ne yapmalıyım?', answer: 'Renk filtresini görmezden gelip düz metindeki somut olguları okurum.' },
    ],
  },
  {
    id: 'm2-vaka-2',
    title: 'Vaka 2: Kıyıdaki Araştırma Teknesi',
    neutralText:
      'Salı sabahı deniz biyolojisi kulübü öğretmenleri gözetiminde 8 öğrenci, kıyıdan 200 metre açıkta su sıcaklığı ve tuzluluk ölçümü yaptı. Ölçüm değerleri normal aralıkta kaydedildi.',
    coldImageUrl: '',
    neutralImageUrl: '',
    warmImageUrl: '',
    web2EmbedUrl: '',
    adjectives: [
      { word: 'Kaçak', tone: 'cold' },
      { word: 'Korkutucu', tone: 'cold' },
      { word: 'Terk Edilmiş', tone: 'cold' },
      { word: 'Bilimsel', tone: 'neutral' },
      { word: 'Planlı', tone: 'neutral' },
      { word: 'Normal', tone: 'neutral' },
      { word: 'Lüks', tone: 'warm' },
      { word: 'Tatil Keyfi', tone: 'warm' },
      { word: 'Eğlenceli', tone: 'warm' },
    ],
    falseMemoryQuestions: [
      {
        id: 'fm-2-1',
        question: 'Teknedeki öğrencilerin amacı neydi?',
        options: [
          { label: 'Fırtınadan kaçarak yardım sinyali vermek', isFalseMemory: true },
          { label: 'Su sıcaklığı ve tuzluluk ölçümü yapmak', isFalseMemory: false },
          { label: 'Lüks bir ada tatili turuna çıkmak', isFalseMemory: true },
        ],
        explanation: 'Tek amaç deniz biyolojisi ölçümüdür; ışık rengi senaryoyu bambaşka hayal ettirebilir.',
      },
      {
        id: 'fm-2-2',
        question: 'Ölçüm sonuçları nasıl çıktı?',
        options: [
          { label: 'Tehlikeli kirlilik alarmı verildi', isFalseMemory: true },
          { label: 'Değerler normal aralıkta kaydedildi', isFalseMemory: false },
          { label: 'Altın hazine haritası bulundu', isFalseMemory: true },
        ],
        explanation: 'Haber metni sonuçların tamamen normal aralıkta olduğunu belirtir.',
      },
      {
        id: 'fm-2-3',
        question: 'Gözetim altında kaç öğrenci vardı?',
        options: [
          { label: 'Kimse yoktu, tekne başıboştu', isFalseMemory: true },
          { label: 'Öğretmenler gözetiminde 8 öğrenci', isFalseMemory: false },
          { label: 'Yüzlerce turist vardı', isFalseMemory: true },
        ],
        explanation: 'Kesin sayı 8 öğrenci ve öğretmenleridir.',
      },
    ],
    crossCheckMatrix: [
      { question: 'Soğuk/tekinsiz mavi ışık ne hissettirdi?', answer: 'Tehlike ve acil durum varmış gibi sahte bir gerilim.' },
      { question: 'Sıcak/Halo altın ışık ne hissettirdi?', answer: 'Sanki sıradan bir ders değil de rüya gibi bir tatilmiş algısı.' },
      { question: 'Doğru dedektif tepkisi nedir?', answer: 'Görselin duygusal tonuyla metindeki veriyi birbirinden ayırmak.' },
    ],
  },
  {
    id: 'm2-vaka-3',
    title: 'Vaka 3: Okul Bahçesindeki Robotik Denemesi',
    neutralText:
      'Perşembe öğleden sonra Fen Bilimleri atölyesinde 5 öğrenci, geri dönüşüm kartonundan yaptıkları güneş enerjili küçük aracın gölge altında hız testini gerçekleştirdi.',
    coldImageUrl: '',
    neutralImageUrl: '',
    warmImageUrl: '',
    web2EmbedUrl: '',
    adjectives: [
      { word: 'Arızalı', tone: 'cold' },
      { word: 'Şüpheli', tone: 'cold' },
      { word: 'Karanlık', tone: 'cold' },
      { word: 'Eğitici', tone: 'neutral' },
      { word: 'Ölçümlü', tone: 'neutral' },
      { word: 'Geri Dönüşümlü', tone: 'neutral' },
      { word: 'Fütüristik', tone: 'warm' },
      { word: 'Kusursuz', tone: 'warm' },
      { word: 'Ödüllü', tone: 'warm' },
    ],
    falseMemoryQuestions: [
      {
        id: 'fm-3-1',
        question: 'Deneme aracı hangi malzemeden yapılmıştı?',
        options: [
          { label: 'Gizli askeri titanyum parçalarından', isFalseMemory: true },
          { label: 'Geri dönüşüm kartonundan', isFalseMemory: false },
          { label: 'Altın kaplama yarış gövdesinden', isFalseMemory: true },
        ],
        explanation: 'Karanlık veya parlak neon filtre, basit bir karton maketi bambaşka bir teknoloji sanmamıza yol açabilir.',
      },
      {
        id: 'fm-3-2',
        question: 'Test nerede yapıldı?',
        options: [
          { label: 'Kilitli yeraltı sığınağında', isFalseMemory: true },
          { label: 'Fen Bilimleri atölyesinde', isFalseMemory: false },
          { label: 'Uluslararası dev stadyumda', isFalseMemory: true },
        ],
        explanation: 'Metin açıkça Fen Bilimleri atölyesini belirtir.',
      },
      {
        id: 'fm-3-3',
        question: 'Çalışma sonucunda ödül töreni düzenlendi mi?',
        options: [
          { label: 'Evet, dünya birinciliği kupası verildi', isFalseMemory: true },
          { label: 'Hayır, yalnızca hız testi yapıldı', isFalseMemory: false },
          { label: 'Evet, deney yasaklandı', isFalseMemory: true },
        ],
        explanation: 'Metinde ne kupa ne de yasaklama bilgisi vardır.',
      },
    ],
    crossCheckMatrix: [
      { question: 'Görsel efekt neden belleği etkiler?', answer: 'Beyin resmi ve metni birleştirerek boşlukları hayal gücüyle doldurur (Sahte Bellek).' },
      { question: 'Önlemimiz nedir?', answer: 'Okuduğum metinde gerçekten yazılı olanlarla görselden tahmin ettiklerimi ayırırım.' },
      { question: 'Çapraz sorgu ne sağlar?', answer: 'Aynı olayın farklı açılarını görerek tek çerçeve tuzağından kurtulmayı.' },
    ],
  },
  {
    id: 'm2-vaka-4',
    title: 'Vaka 4: Kütüphane Sessiz Okuma Saati',
    neutralText:
      'Cuma günü öğle arasında okul kütüphanesinde 12 öğrenci, araştırma ödevleri için basılı ansiklopedilerden notlar aldı ve ödünç kitap listesi hazırladı.',
    coldImageUrl: '',
    neutralImageUrl: '',
    warmImageUrl: '',
    web2EmbedUrl: '',
    adjectives: [
      { word: 'Kasvetli', tone: 'cold' },
      { word: 'Sıkıcı', tone: 'cold' },
      { word: 'Cezalı', tone: 'cold' },
      { word: 'Sessiz', tone: 'neutral' },
      { word: 'Araştırmacı', tone: 'neutral' },
      { word: 'Planlı', tone: 'neutral' },
      { word: 'Altın Çağ', tone: 'warm' },
      { word: 'Büyüleyici', tone: 'warm' },
      { word: 'Sihirli', tone: 'warm' },
    ],
    falseMemoryQuestions: [
      {
        id: 'fm-4-1',
        question: 'Öğrenciler kütüphanede neden bulunuyordu?',
        options: [
          { label: 'Disiplin cezası aldıkları için zorla tutuluyorlardı', isFalseMemory: true },
          { label: 'Araştırma ödevleri için not alıp kitap listesi hazırlıyorlardı', isFalseMemory: false },
          { label: 'Kayıp bir büyü kitabını arıyorlardı', isFalseMemory: true },
        ],
        explanation: 'Soğuk ışık "ceza", sıcak altın ışık "sihirli kitap" algısı uyandırır; oysa olay sıradan bir ödev araştırmasıdır.',
      },
      {
        id: 'fm-4-2',
        question: 'Kaynak olarak ne kullanıldı?',
        options: [
          { label: 'Yasaklı gizli el yazmaları', isFalseMemory: true },
          { label: 'Basılı ansiklopediler', isFalseMemory: false },
          { label: 'Yapay zekâ hologramları', isFalseMemory: true },
        ],
        explanation: 'Metinde açıkça basılı ansiklopediler yazar.',
      },
      {
        id: 'fm-4-3',
        question: 'Etkinlik ne zaman yapıldı?',
        options: [
          { label: 'Gece okul kapandıktan sonra', isFalseMemory: true },
          { label: 'Cuma günü öğle arasında', isFalseMemory: false },
          { label: 'Hafta sonu şafak vaktinde', isFalseMemory: true },
        ],
        explanation: 'Cuma öğle arası doğru zamandır.',
      },
    ],
    crossCheckMatrix: [
      { question: 'Üçlü Bağlam Perdesi bana neyi kanıtladı?', answer: 'Işık sıcaklığı değiştiğinde aynı fotoğrafa tamamen zıt anlamlar yükleyebiliyoruz.' },
      { question: 'Sahte bellek nasıl oluşur?', answer: 'Duygu yüklü görsel, metinde yazmayan ayrıntıları hatırladığımızı sanmamıza yol açar.' },
      { question: 'Piksel Kalkanı kuralı nedir?', answer: 'Önce ışığı ve filtreyi soy, sonra yalnızca kanıtlı kelimeleri oku.' },
    ],
  },
];

// ============================================================================
// MODÜL 3: 3 SANİYE KANCASI VE BİLİŞSEL SIKIŞMA (4 Silah + 4 Dikey Video Vakası)
// ============================================================================
export const MODULE3_WEAPONS = [
  {
    id: 'w1',
    title: '1. Kinetik Dev Yazılar',
    badge: 'Görsel Silah',
    description: 'Ekranın ortasında her 0,5 saniyede renk ve boyut değiştiren kelimeler, gözün arka plandaki eksik kanıtı görmesini engeller.',
    defense: '[S]ESSİZE AL ile yazıyı düz siyah-beyaz paragrafa çevir.',
  },
  {
    id: 'w2',
    title: '2. Ritmik Ses ve Siren Efekti',
    badge: 'İşitsel Silah',
    description: 'İlk 1 saniyedeki yüksek bas vuruşu veya alarm sesi kalp ritmini hızlandırarak çalışma belleğine ani Bilişsel Darbe uygular.',
    defense: 'Sesi tamamen kapatarak yalnızca kelimelerin kanıtına bak.',
  },
  {
    id: 'w3',
    title: '3. Hızlı Yakınlaştırma (Zoom Şoku)',
    badge: 'Dikkat Silahı',
    description: 'Kameranın aniden yüze veya nesneye sıçraması beynin tehlike/şaşkınlık radarını açar ve parmağın kaydırmasını durdurur.',
    defense: '[S]ABİTLE tuşuyla görüntüyü dondur ve 3 saniye nefes al.',
  },
  {
    id: 'w4',
    title: '4. Sahte Aciliyet Çerçevesi',
    badge: 'Duygu Silahı',
    description: '"Yarın yasaklanıyor! Hemen paylaş!" gibi ifadeler Bilişsel Sıkışma yaratarak kaynak kontrolünü atlatmayı hedefler.',
    defense: '[S]ORGULA adımında acele ettiren mantık safsatasını işaretle.',
  },
];

export const MODULE3_CASES = [
  {
    id: 'm3-vaka-1',
    title: 'Vaka 1: "Yarın Okul Çantaları Yasaklanıyor!"',
    videoUrl: '',
    durationSec: 15,
    hookOptions: [
      'Sahte Aciliyet + Siren Sesi + Kırmızı Dev Yazı',
      'Sakin Doğa Belgeseli Anlatımı',
      'Resmî Kurum Tablo Sunumu',
    ],
    correctHook: 'Sahte Aciliyet + Siren Sesi + Kırmızı Dev Yazı',
    frames: [
      { t: 0, text: 'DUR! BUNU HEMEN İZLE!', sub: 'ALARM • 0.5 SN', bg: 'from-rose-600 via-red-700 to-slate-950' },
      { t: 3, text: 'OKUL ÇANTALARI YASAK!', sub: 'KIRMIZI KINETİK KANCALAR', bg: 'from-amber-600 via-rose-700 to-slate-950' },
      { t: 6, text: 'HERKES PAYLAŞIYOR!', sub: 'SÜRÜ BASKISI', bg: 'from-purple-700 via-rose-700 to-slate-950' },
      { t: 10, text: 'KANIT YOKSA ŞÜPHE ET', sub: 'DURAKSAMA ZAMANI', bg: 'from-slate-800 via-slate-900 to-black' },
    ],
    plainTranscript: [
      { id: 's1', text: 'Dikkat! Yarın sabah okula giderken çok şaşıracaksın.', isFallacy: false },
      {
        id: 's2',
        text: 'Arkadaşımın kuzeni duymuş, bunu hemen 10 kişiye göndermezsen yarın kapıdan geri dönersin!',
        isFallacy: true,
        fallacyType: 'Söylentiye Dayanma ve Yapay Aciliyet Safsatası',
        explanation: 'Resmî bakanlık veya okul duyurusu yerine "arkadaşımın kuzeni" gibi belirsiz bir söylenti kullanıyor ve "hemen gönder" diyerek düşünmeni engelliyor.',
      },
      { id: 's3', text: 'Videoyu beğenmeyi unutma, devamı yarın gelecek.', isFallacy: false },
    ],
  },
  {
    id: 'm3-vaka-2',
    title: 'Vaka 2: "Tek Bir Meyve Tüm Dersleri 100 Yapar!"',
    videoUrl: '',
    durationSec: 15,
    hookOptions: [
      'Mucize İddia + Hızlı Zoom + Zıplayan Yüzde Rakamları',
      'Yavaş Öğretmen Tahta Anlatımı',
      'Sessiz Kitap Sayfası Çevirme',
    ],
    correctHook: 'Mucize İddia + Hızlı Zoom + Zıplayan Yüzde Rakamları',
    frames: [
      { t: 0, text: 'DERS ÇALIŞMAYI BIRAK!', sub: 'ŞOK KANCASI', bg: 'from-amber-500 via-orange-600 to-slate-950' },
      { t: 3, text: '%100 SINAV GARANTİSİ!', sub: 'ABARTILI RAKAM', bg: 'from-emerald-600 via-teal-800 to-slate-950' },
      { t: 7, text: 'BİLİM İNSANLARI ŞOKTA!', sub: 'İSİMSİZ OTORİTE', bg: 'from-rose-600 via-amber-700 to-slate-950' },
      { t: 11, text: 'ÖLÇÜM RAPORU NEREDE?', sub: 'KANIT SORGUSU', bg: 'from-slate-800 via-slate-900 to-black' },
    ],
    plainTranscript: [
      { id: 's1', text: 'Sınav haftası yaklaşıyor ve herkes hızlı çözüm arıyor.', isFallacy: false },
      {
        id: 's2',
        text: 'Bilim insanlarının sakladığı bu mucize mavi meyveyi yiyen herkes hiç çalışmadan tüm derslerden 100 alıyor.',
        isFallacy: true,
        fallacyType: 'İsimsiz Otorite ve Mucize Nedensellik Safsatası',
        explanation: 'Hangi bilim insanı, hangi deney ve hangi okul? İsimsiz bir "bilim insanları" ifadesiyle tek bir yiyeceğin çalışmanın yerini tutacağı iddia ediliyor.',
      },
      { id: 's3', text: 'Özel karışım linki açıklamadaki mağazada seni bekliyor.', isFallacy: false },
    ],
  },
  {
    id: 'm3-vaka-3',
    title: 'Vaka 3: "Telefon Işığı Gece Uykuyu %100 İyileştirir"',
    videoUrl: '',
    durationSec: 15,
    hookOptions: [
      'Sahte İstatistik + Neon Renk Patlaması + Ritim Vuruşu',
      'Kütüphane Sessiz Okuma Görüntüsü',
      'Harita Üzerinde Mesafe Hesabı',
    ],
    correctHook: 'Sahte İstatistik + Neon Renk Patlaması + Ritim Vuruşu',
    frames: [
      { t: 0, text: 'HER ŞEYİ YANLIŞ BİLDİN!', sub: 'TERS KÖŞE KANCASI', bg: 'from-indigo-600 via-blue-700 to-slate-950' },
      { t: 3, text: 'EKRANA BAKARAK UYU!', sub: 'HIZLI GEÇİŞ', bg: 'from-violet-600 via-purple-800 to-slate-950' },
      { t: 7, text: '10 MİLYON İZLENME = DOĞRU!', sub: 'POPÜLERLİK TUZAĞI', bg: 'from-rose-600 via-pink-700 to-slate-950' },
      { t: 11, text: 'İZLENME KANIT DEĞİLDİR', sub: 'SESSİZ OKUMA', bg: 'from-slate-800 via-slate-900 to-black' },
    ],
    plainTranscript: [
      { id: 's1', text: 'Akşamları yatmadan önce ekranlara bakma alışkanlığı çok yaygın.', isFallacy: false },
      {
        id: 's2',
        text: 'Bu video 10 milyon kez izlendiğine göre gece boyu ekrana bakmanın uykuya iyi geldiği kesinlikle kanıtlanmıştır.',
        isFallacy: true,
        fallacyType: 'Çoğunluk / Popülerlik Safsatası (Ad Populum)',
        explanation: 'Bir videonun çok izlenmesi veya beğenilmesi içindeki bilginin bilimsel olarak doğru olduğunu göstermez.',
      },
      { id: 's3', text: 'Sen de yorumlara hemen katıldığını yaz!', isFallacy: false },
    ],
  },
  {
    id: 'm3-vaka-4',
    title: 'Vaka 4: "Gece Gökyüzünde Mor Gezegen Görüldü!"',
    videoUrl: '',
    durationSec: 15,
    hookOptions: [
      'Korku Müziği + Titreyen Kamera + Yanıp Sönen Uyarı',
      'Sabit Teleskop Fotoğrafı + Tarih Damgası',
      'Hava Durumu Haritası',
    ],
    correctHook: 'Korku Müziği + Titreyen Kamera + Yanıp Sönen Uyarı',
    frames: [
      { t: 0, text: 'PENCEREYİ HEMEN KAPAT!', sub: 'KORKU KANCASI', bg: 'from-fuchsia-700 via-purple-900 to-slate-950' },
      { t: 3, text: 'DEV MOR GEZEGEN GELDİ!', sub: 'TİTREYEN EFEKT', bg: 'from-rose-700 via-red-900 to-slate-950' },
      { t: 7, text: 'KORKMUYORSAN GEÇ!', sub: 'DUYGUSAL BASKI', bg: 'from-amber-700 via-slate-900 to-black' },
      { t: 11, text: 'RASATHANE KAYDINA BAK', sub: 'BİLİMSEL DOĞRULAMA', bg: 'from-slate-800 via-slate-900 to-black' },
    ],
    plainTranscript: [
      { id: 's1', text: 'Dün gece bazı kullanıcılar gökyüzüne ait mor bir görüntü paylaştı.', isFallacy: false },
      {
        id: 's2',
        text: 'Kimse aksini hemen ispatlayamadığına göre Dünya’nın yanına yeni bir mor gezegen yaklaşmış demektir.',
        isFallacy: true,
        fallacyType: 'Bilgisizlikten Çıkarım Safsatası (Kanıt Yokluğunu Kanıt Sayma)',
        explanation: 'Bir iddianın o an çürütülmemesi onu doğru yapmaz; yeni bir gezegen gözlemi için rasathane ve uzay ajansı verisi gerekir.',
      },
      { id: 's3', text: 'Videoyu kaydet ki yarın silinirse elinde kalsın.', isFallacy: false },
    ],
  },
];

// ============================================================================
// MODÜL 4: GERÇEĞİ KAZI LABORATUVARI (4 Kazı-Kazan Vakası + TYMM Yansıtma)
// ============================================================================
export const MODULE4_ANATOMY_EMBED = {
  title: 'Kusursuzluğun Anatomisi: Filtre Nasıl Kurulur?',
  description: 'Aşırı parlak yaşam karelerinin ardındaki ışık, açı ve kadraj hilelerini keşfet.',
  toolLabel: 'Etkileşimli Web 2.0 Analiz Kartı',
  web2EmbedUrl: '',
  fallbackSlides: [
    {
      heading: 'Katman 1: Sadece En Parlak 10 Santimetre',
      body: 'Kusursuz görünen çalışma masası veya oda fotoğrafları genellikle kadrajın yalnızca temizlenmiş küçük bir köşesini gösterir.',
      tip: 'İpucu: Kadraj Dışı Gerçeklik',
    },
    {
      heading: 'Katman 2: Altın Işık ve Renk Doygunluğu',
      body: 'Renk filtreleri gri bir günü tropik bir tatile, yorgun bir anı masalsı bir başarı öyküsüne dönüştürebilir.',
      tip: 'İpucu: Göreceli Yoksunluk Tuzağı',
    },
    {
      heading: 'Katman 3: Kendini Filtreyle Kıyaslama',
      body: 'Gerçek hayatımızdaki sıradan dağınıklığı başkalarının stüdyo ışıklı vitriniyle kıyaslamak haksız bir mutsuzluk yaratır.',
      tip: 'Değer: Mütevazılık ve Şükür',
    },
  ],
};

export const MODULE4_CASES = [
  {
    id: 'm4-vaka-1',
    title: 'Vaka 1: "Kusursuz Çalışma Masası" Vitrin İllüzyonu',
    glareCaption: '"Her sabah saat 05.00’te böyle düzenli, çiçekli ve 5 ekranlı masamda çalışıyorum!"',
    glareImageUrl: '',
    realityImageUrl: '',
    realityTitle: 'Kazınan Gerçek: Sadece Çekim İçin Temizlenen Köşe',
    realityFacts: [
      'Çerçevenin hemen dışında akşamdan kalma yarım defterler ve kablo yığını var.',
      'Parlayan tablet aslında sadece 10 saniyelik çekim için ödünç alınmış.',
      'Doğal gün ışığında masadaki pahalı filtre efekti yok; sıradan bir öğrenci masası.',
    ],
    tymmHint: 'Başarının sırrı pahalı masa dekoru değil, düzenli ve samimi çabadır.',
  },
  {
    id: 'm4-vaka-2',
    title: 'Vaka 2: "Issız Tropik Ada Tatili" Kadraj Hilesi',
    glareCaption: '"Kimsenin bilmediği özel kumsalda tek başıma lüks yaz tatili!"',
    glareImageUrl: '',
    realityImageUrl: '',
    realityTitle: 'Kazınan Gerçek: 2 Metre Ötede Kalabalık Halk Plajı',
    realityFacts: [
      'Kamera yalnızca 1 metrelik su kenarına yakın tutularak etraftaki yüzlerce kişi kadraj dışı bırakılmış.',
      'Turkuaz renk yüksek doygunluk filtresiyle yapay olarak parlatılmış.',
      'Gerçekte herkesin gittiği sıradan, sıcak ve kalabalık bir kıyı günü.',
    ],
    tymmHint: 'Başkalarının dar kadrajına bakıp kendi aile tatilimizi küçük görmemeliyiz.',
  },
  {
    id: 'm4-vaka-3',
    title: 'Vaka 3: "Sınırsız Alışveriş ve Marka Kuleleri"',
    glareCaption: '"Bugün de dolabımı baştan yeniledim, eskileri hiç giymiyorum!"',
    glareImageUrl: '',
    realityImageUrl: '',
    realityTitle: 'Kazınan Gerçek: İade Edilecek Boş Kutular ve İsraf Baskısı',
    realityFacts: [
      'Kule gibi dizilen kutuların bir kısmı boş dekor kutusu veya çekim sonrası iade edilecek ürünler.',
      'Sürekli yeni eşya gösterimi öğrencilerde gereksiz tüketim ve tasarruf kaybı baskısı oluşturur.',
      'Değerli olan etiket değil, ihtiyaca göre ölçülü ve sorumlu yaşamaktır.',
    ],
    tymmHint: 'Tasarruf ve ölçü, dijital gösteriş baskısına karşı en güçlü kalkanımızdır.',
  },
  {
    id: 'm4-vaka-4',
    title: 'Vaka 4: "Her Gün Kusursuz Aile Sofrası"',
    glareCaption: '"Bizde her akşam 12 çeşit yemekle asla tartışmasız, sessiz, kusursuz bir ev!"',
    glareImageUrl: '',
    realityImageUrl: '',
    realityTitle: 'Kazınan Gerçek: Paylaşılan Anın Öncesi ve Doğal Ev Hâli',
    realityFacts: [
      'Gerçek ve sıcak bir ailede bazen yemek soğur, bazen masa toplanır, bazen tatlı sohbet ve fikir ayrılığı olur.',
      'Yemeklerin bir kısmı yalnızca çekim için sıralanmış, arka planda bulaşık yığını duruyor.',
      'Sevgi ve aile bütünlüğü kusursuz fotoğraflarda değil, paylaşılan gerçek emekte saklıdır.',
    ],
    tymmHint: 'Gerçek aile sıcaklığı, kusursuz bir fotoğraf karesinden çok daha değerlidir.',
  },
];

export const MODULE4_TYMM_VALUES = [
  {
    id: 'mutevazilik',
    title: 'Mütevazılık ve Öz-Değer',
    prompt: 'Filtreli vitrinlerle kendimi kıyaslamadığımda neleri daha iyi fark ediyorum?',
    choices: [
      'Kendi emeğimin ve gerçek hayatımın değerli olduğunu hatırlarım.',
      'Başkalarının sadece en parlak 5 saniyesini paylaştığını bilirim.',
      'Kusursuz görünmek zorunda olmadığım için daha huzurlu hissederim.',
    ],
  },
  {
    id: 'tasarruf',
    title: 'Tasarruf ve Ölçülülük',
    prompt: 'Gösteriş odaklı alışveriş akışlarına karşı hangi ölçülü kararı alabilirim?',
    choices: [
      'İhtiyacım olmayan bir şeyi yalnızca ekranda parlak göründüğü için istemem.',
      'Elimdeki eşyaların değerini bilir, israftan kaçınırım.',
      'Reklam ve sponsorlu vitrinleri gerçek ihtiyaçtan ayırırım.',
    ],
  },
  {
    id: 'aile-butunlugu',
    title: 'Aile Bütünlüğü ve Şükür',
    prompt: 'Evdeki gerçek anları ekran illüzyonlarından nasıl koruyabilirim?',
    choices: [
      'Aile sofrasında telefonu bir kenara bırakıp gerçek sohbete katılırım.',
      'Evdeki küçük yardımlaşmaların herhangi bir fotoğraftan değerli olduğunu bilirim.',
      'Aile içi anıları beğeni sayısı için değil, birbirimize destek için yaşarım.',
    ],
  },
];
