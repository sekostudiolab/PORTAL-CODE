export const PROMPT_LOGBOOK_ENTRIES = [
  {
    id: 'log-01',
    date: '2026-10-08',
    studentSlot: '1. Araştırmacı Öğrenci',
    category: 'Bilimsel Tasarım',
    title: '11 Yaş Düzeyine Uygun Kavram Sadeleştirme İstemi',
    goal: 'Bilimsel makalelerdeki "bilişsel yük" ve "halo etkisi" kavramlarını 6. sınıf arkadaşlarımızın hemen anlayacağı Türkçe örneklere çevirmek.',
    promptText:
      'Ortaokul 6. sınıf öğrencisi için "Algoritmik Göz Kamaşması" ve "Bilişsel Sıkışma" kavramlarını korkutucu olmadan, günlük hayattan benzetmelerle açıkla. Ticari uygulama adı kullanma.',
    studentReviewNote:
      'Yapay zekâ ilk cevapta çok uzun akademik kelimeler kullandı. "Okul sırası" ve "el feneri" benzetmelerini ekleyerek cümleleri 2 satıra düşürdük.',
  },
  {
    id: 'log-02',
    date: '2026-10-14',
    studentSlot: '2. Araştırmacı Öğrenci',
    category: 'Web 2.0',
    title: 'MEB Fatih Ağı Yedekli Etkileşimli Kart Planlaması',
    goal: 'Okul bilgisayarlarında dış Web 2.0 bağlantısı yavaş açıldığında dersin bölünmemesi için yerel slayt yedeği kurgulamak.',
    promptText:
      'Etkileşimli Web 2.0 tasarım araçlarıyla hazırladığımız sunum 6 saniye içinde yüklenmezse otomatik olarak yerel bilgi kartlarına geçen bir bileşen mantığı tasarla.',
    studentReviewNote:
      'Zaman aşımını önce 15 saniye düşünmüştük ama sınıf dersinde çok uzun geldiği için 6 saniyeye indirdik ve elle geçiş düğmesi ekledik.',
  },
  {
    id: 'log-03',
    date: '2026-10-21',
    studentSlot: '1. Araştırmacı Öğrenci',
    category: 'Vibe Coding',
    title: 'Anonim Dedektif Kodu ve KVKK Güvenlik Akışı',
    goal: 'Öğrencilerden ad, soyad, e-posta veya fotoğraf istemeden deney ve kontrol gruplarını ayıran giriş ekranı kurmak.',
    promptText:
      'Sadece sınıf seçimi, grup davet kodu ve 4 haneli PIN ile anonim DK-D ve DK-K kodu üreten bir kayıt formu bileşeni yaz. Gerçek isim alanı kesinlikle olmasın.',
    studentReviewNote:
      'Öğrencinin PIN kodunu unutmaması için kayıt sonunda PNG ve PDF formatında indirilebilir Dedektif Kimlik Kartı fikrini projeye ekledik.',
  },
  {
    id: 'log-04',
    date: '2026-10-29',
    studentSlot: '1. Araştırmacı Öğrenci',
    category: 'Vibe Coding',
    title: 'Ana Sayfa Mini Algoritmik Göz Kamaşması Otopsi Kartı',
    goal: 'Siteye giren öğrencinin veya jürinin ilk 30 saniyede kavramı yaşayarak anlamasını sağlamak.',
    promptText:
      'Ana sayfada öğrencinin önce tahmin yaptığı, sonra "Otopsi Perdesini Aç" butonuna basarak 3 somut ışık/gölge/bağlam ipucunu gördüğü etkileşimli bir kart oluştur.',
    studentReviewNote:
      'İkinci vaka olarak 3 saniye kancasını gösteren panik başlığı senaryosunu kendimiz yazdık ve sınıfta arkadaşlarımızla test ettik.',
  },
  {
    id: 'log-05',
    date: '2026-11-04',
    studentSlot: '2. Araştırmacı Öğrenci',
    category: 'Bilimsel Tasarım',
    title: 'TYMM Değerler Eğitimi Eşleşme Tablosu',
    goal: 'Modüllerin yalnızca teknik değil, Dürüstlük, Öz-Denetim ve Sorumluluk değerleriyle bağlantısını göstermek.',
    promptText:
      'Medya Otopsisi modüllerini Türkiye Yüzyılı Maarif Modeli Erdem-Değer-Eylem çerçevesindeki değerlerle eşleştiren anlaşılır bir öğretmen tablosu hazırla.',
    studentReviewNote:
      'Yapay zekâ çıktısındaki genel ifadeleri çıkarıp her modüle somut sınıf içi gözlem göstergesi yazdık.',
  },
  {
    id: 'log-06',
    date: '2026-11-10',
    studentSlot: '2. Araştırmacı Öğrenci',
    category: 'Vibe Coding',
    title: 'Hibrit Veri Motoru (Bulut + Çevrimdışı Otomatik Geçiş)',
    goal: 'İnternet kesildiğinde veya veritabanı anahtarı girilmediğinde bile portalın 10 örnek öğrenciyle sorunsuz çalışmasını sağlamak.',
    promptText:
      'Supabase yapılandırılmadığında veya ağ hatası oluştuğunda otomatik localStorage moduna düşen ve başlangıçta 10 anonim test öğrencisi oluşturan bir DataAdapter yaz.',
    studentReviewNote:
      'Deney ve Kontrol gruplarının birbirinin modüllerini görmemesi için rol bazlı kilit kontrolünü ayrıca test ederek doğruladık.',
  },
  {
    id: 'log-07',
    date: '2026-11-16',
    studentSlot: '1. Araştırmacı Öğrenci',
    category: 'Web 2.0',
    title: 'Yazdırılabilir 4 Korunma Rehberi ve Sınıf Pano Kartları',
    goal: 'Bilgisayar olmayan sınıflarda da öğrencilerin masasına asabileceği sade kontrol listeleri üretmek.',
    promptText:
      '11 yaş düzeyinde 4 adet yazdırılabilir medya korunma kartı metni hazırla. Yazdırma sırasında sayfa menüsü gizlensin, sadece rehber kartı basılsın.',
    studentReviewNote:
      'Önizlemede kenar boşlukları taşmıştı; print CSS kurallarını düzenleyerek tek sayfaya sığmasını sağladık.',
  },
  {
    id: 'log-08',
    date: '2026-11-22',
    studentSlot: '2. Araştırmacı Öğrenci',
    category: 'Vibe Coding',
    title: '25 Dakika Hareketsizlik Güvenli Çıkış Zamanlayıcısı',
    goal: 'Okul bilişim sınıfında aynı bilgisayarı sırayla kullanan öğrencilerin oturumlarının açık kalmasını önlemek.',
    promptText:
      'AuthContext içine 25 dakika işlem yapılmazsa otomatik çıkış yapan, 24. dakikada uyarı gösteren bir güvenlik sayacı ekle.',
    studentReviewNote:
      'Ortak oturum güvenliği için tokenı localStorage yerine sessionStorage içinde tutma kararını danışman incelemesiyle netleştirdik.',
  },
  {
    id: 'log-09',
    date: '2026-11-26',
    studentSlot: '1. Araştırmacı Öğrenci',
    category: 'Bilimsel Tasarım',
    title: 'Göz Kamaşması Karnesi Radar Grafik Boyutları',
    goal: 'Öğrencinin güçlü ve gelişmesi gereken 4 bilişsel bağışıklık becerisini tek bakışta görmesini sağlamak.',
    promptText:
      'Görsel Şüphe, Bağlam Kontrolü, 3 Saniye Freni ve Kanıt Üretimi eksenlerinde başlangıç ile güncel puanı karşılaştıran Recharts radar grafiği kurgula.',
    studentReviewNote:
      'Grafik renklerinin görme erişilebilirliği için yüksek kontrastlı Lacivert ve Turkuaz tonlarda olmasını seçtik.',
  },
];
