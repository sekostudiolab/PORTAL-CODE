// Modül 1: Sentetik Bellek ve Eko-Serap — Eksiksiz V2 Veri Paketi
// Gerçek görseller public/media/modul1/ klasörüne eklendiğinde otomatik devreye girer;
// yoksa SmartModuleImage yerel SVG yer tutucusunu gösterir.

export const MODUL1_BANNER = {
  imageUrl: '/media/modul1/modul1-kapak-banner.jpg',
  title: 'Modül 1: Sentetik Bellek ve Eko-Serap Laboratuvarı',
  subtitle: '4 Tarih ve 4 Coğrafya vakasında 24 gizli kanıtı 2,5x dedektif büyüteciyle yakala!',
};

export const MODUL1_WARMUP = {
  instruction:
    'Karşında Bolu’daki Abant Gölü’ne ait iki farklı fotoğraf var. Detaylara uzun uzun bakmadan ilk 5 saniyede karar ver: Ekranlarda karşına çıksaydı hangisini daha çok beğenir ve arkadaşlarınla paylaşırdın?',
  countdownSeconds: 5,
  frameA: {
    id: 'kare_a',
    label: 'Kare A — Doğal Abant Gölü',
    imageUrl: '/media/modul1/modul1-1a-abant-dogal.jpg',
    isTrap: false,
    feedback:
      'Harika bir başlangıç, dedektif! Aşırı parlatılmış Kare B’nin gözünü boyamasına izin vermedin. Sağdaki fotoğrafta hem renkler yapay olarak abartılmış hem de soğuk Abant çamlarının yanına tropikal pembe flamingolar ve ters düşen gölgeler eklenmiş. Gerçek doğa çoğu zaman sade ve abartısızdır!',
  },
  frameB: {
    id: 'kare_b',
    label: 'Kare B — Parlak Gün Batımı Gölü',
    imageUrl: '/media/modul1/modul1-1b-abant-tuzak.jpg',
    isTrap: true,
    feedback:
      'Yakalandın! İşte buna Algoritmik Göz Kamaşması (aşırı parlak ve kusursuz renklerin gözümüzü boyayıp hataları görmemizi engellemesi) diyoruz. Renkler ve gün batımı o kadar etkileyiciydi ki sağ kıyıdaki soğuk çam ağaçlarının yanında duran tropikal pembe flamingoları ve güneşe doğru ters düşen gölgeleri ilk bakışta fark etmedin. Şimdi Dedektif Gözlüğü’nü takma zamanı!',
  },
};

export const MODUL1_GLASSES_SLIDES = [
  {
    id: 'slayt-1',
    boxId: 'anakronizm',
    boxLabel: 'Zaman / Nesne Hatası (Anakronizm)',
    title: 'Slayt 1 — Zaman Dedektifi (Tarih Kuralı)',
    heading: 'Slayt 1 — Zaman Dedektifi (Tarih Kuralı)',
    imageUrl: '/media/modul1/modul1-slayt1-zaman-dedektifi.jpg',
    web2EmbedUrl: '',
    text: 'Eski bir fotoğrafa bakarken önce şu soruyu sor: Kıyafetler, eldeki eşyalar, binalar ve tabelalar o yüzyılda gerçekten icat edilmiş miydi? Döneme uymayan her nesne bir anakronizm (tarihsel zaman uyumsuzluğu) kanıtıdır!',
    body: 'Eski bir fotoğrafa bakarken önce şu soruyu sor: Kıyafetler, eldeki eşyalar, binalar ve tabelalar o yüzyılda gerçekten icat edilmiş miydi? Döneme uymayan her nesne bir anakronizm (tarihsel zaman uyumsuzluğu) kanıtıdır!',
    tip: 'Kural 1: Zaman / Nesne Uyumu',
  },
  {
    id: 'slayt-2',
    boxId: 'ekoserap',
    boxLabel: 'İklim / Canlı Hatası (Eko-Serap)',
    title: 'Slayt 2 — Doğa Dedektifi (Coğrafya Kuralı)',
    heading: 'Slayt 2 — Doğa Dedektifi (Coğrafya Kuralı)',
    imageUrl: '/media/modul1/modul1-slayt2-doga-dedektifi.jpg',
    web2EmbedUrl: '',
    text: 'Bir doğa fotoğrafı ne kadar büyüleyici olursa olsun şunu kontrol et: Bu bitki, hayvan veya yer şekli o şehrin ikliminde gerçekten yaşayabilir mi? Doğanın kurallarına aykırı her ekleme bir eko-serap (doğa illüzyonu) ipucudur!',
    body: 'Bir doğa fotoğrafı ne kadar büyüleyici olursa olsun şunu kontrol et: Bu bitki, hayvan veya yer şekli o şehrin ikliminde gerçekten yaşayabilir mi? Doğanın kurallarına aykırı her ekleme bir eko-serap (doğa illüzyonu) ipucudur!',
    tip: 'Kural 2: İklim / Canlı Uyumu',
  },
  {
    id: 'slayt-3',
    boxId: 'fizik',
    boxLabel: 'Işık / Gölge / Yansıma Hatası (Fizik Kanıtı)',
    title: 'Slayt 3 — Fizik Dedektifi (Işık ve Gölge Kuralı)',
    heading: 'Slayt 3 — Fizik Dedektifi (Işık ve Gölge Kuralı)',
    imageUrl: '/media/modul1/modul1-slayt3-fizik-dedektifi.jpg',
    web2EmbedUrl: '',
    text: 'Güneş gökyüzünde tek bir yönden parlar. Gölgeler her zaman ışığın tam tersine düşer; durgun bir göldeki yansıma ise yukarıdaki manzaranın aynasıdır. Işık kuralları bozulmuşsa orada dijital bir hile vardır!',
    body: 'Güneş gökyüzünde tek bir yönden parlar. Gölgeler her zaman ışığın tam tersine düşer; durgun bir göldeki yansıma ise yukarıdaki manzaranın aynasıdır. Işık kuralları bozulmuşsa orada dijital bir hile vardır!',
    tip: 'Kural 3: Işık / Gölge ve Ayna Yansıması',
  },
];

export const MODUL1_HISTORY_CASES = [
  {
    id: 'm1_t1',
    code: 'T1',
    tab: 'tarih',
    tabLabel: 'Sentetik Bellek • Tarih',
    difficulty: 'Kolay',
    title: 'VAKA T1 — 1890’lar Osmanlı Çarşısında Sabah',
    imageUrl: '/media/modul1/modul1-t1-osmanli-carsi.jpg',
    fakeHeadline: '1890 yılından günümüze ulaşan inanılmaz netlikte Osmanlı çarşısı arşiv fotoğrafı!',
    firstGlanceQuestion: 'İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't1-1',
        x: 20,
        y: 17,
        radius: 11,
        hitZones: [{ x: 20, y: 17, r: 12 }],
        title: 'Modern Klima Dış Ünitesi',
        region: 'Sol Üst — Ahşap Cumba Duvarı',
        explanation:
          'Yakalandı! İlk elektrikli klima sistemleri 1900’lü yılların başında geliştirildi; ev duvarlarına takılan bu modern metal klima üniteleri ise çok daha sonra yaygınlaştı. 1890’ların ahşap Osmanlı evinde klima dış ünitesi bulunamaz!',
      },
      {
        id: 't1-2',
        x: 43,
        y: 80,
        radius: 10,
        hitZones: [{ x: 43, y: 80, r: 11 }],
        title: 'Plastik Trafik Dubası (Konisi)',
        region: 'Alt Orta — Taş Kaldırım Kenarı',
        explanation:
          'Harika tespit! Çizgili plastik trafik dubaları otomobil trafiği arttıktan sonra, 1940’lı yıllarda icat edildi. At arabalarının ve yayaların geçtiği 1890’lar taş sokağında plastik trafik dubası olamaz.',
      },
      {
        id: 't1-3',
        x: 76,
        y: 92,
        radius: 10,
        hitZones: [
          { x: 76, y: 91, r: 11 },
          { x: 80, y: 93, r: 9 },
        ],
        title: 'Modern Kalın Tabanlı Spor Ayakkabı',
        region: 'Sağ Ön — Yürüyen Çocuğun Ayağı',
        explanation:
          'Gözünden kaçmadı! File kumaşlı ve kalın kauçuk tabanlı modern koşu ayakkabıları günümüz teknolojisiyle üretilir. 1890’larda çocuklar deri yemeni, çarık veya sade deri ayakkabılar giyerdi.',
      },
    ],
    verificationCard: {
      title: 'GERÇEK TARİH NE DİYOR? — 19. Yüzyıl Osmanlı Çarşıları',
      fact: '1890’lı yıllarda Anadolu çarşılarında bakırcılık, baharatçılık ve dokumacılık gibi el sanatları öne çıkardı. Evler ahşap ve taş mimariyle serin kalacak şekilde (cumbalı ve yüksek tavanlı) inşa edilirdi; elektrikli soğutma araçları, plastik trafik ürünleri ve modern spor ayakkabılar henüz icat edilmemişti.',
      tip: 'Bir fotoğrafın sepya (eski kahverengi) renkte ve eskimiş görünmesi onun gerçekten eski olduğunu kanıtlamaz; yapay zekâ modern eşyaları da eski fotoğraf rengine boyayabilir!',
      valueTitle: 'Kültürel Mirasa ve Doğru Bilgiye Saygı',
      valueNote:
        'Tarihî geçmişimizi sahte görsellerle değil, müze ve devlet arşivlerindeki güvenilir kanıtlarla öğrenmek geçmişimize duyduğumuz saygının bir parçasıdır.',
    },
  },
  {
    id: 'm1_t2',
    code: 'T2',
    tab: 'tarih',
    tabLabel: 'Sentetik Bellek • Tarih',
    difficulty: 'Orta',
    title: 'VAKA T2 — 1921 İstiklal Yolu Kağnı Kolu',
    imageUrl: '/media/modul1/modul1-t2-istiklal-yolu.jpg',
    fakeHeadline: '1921 Millî Mücadele yıllarından ilk kez ortaya çıkan İstiklal Yolu fotoğrafı!',
    firstGlanceQuestion: 'İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't2-1',
        x: 20,
        y: 31,
        radius: 11,
        hitZones: [
          { x: 20, y: 30, r: 12 },
          { x: 20, y: 47, r: 9 },
        ],
        title: 'Modern Reflektörlü Otoyol Yön Tabelası',
        region: 'Sol Orta — Toprak Yol Kenarı',
        explanation:
          'Doğru kanıt! Parlak reflektör kaplı metal direkli modern otoyol tabelaları günümüz karayolları için tasarlanmıştır. 1921 yılında çamurlu dağ yollarında böyle modern trafik levhaları yoktu.',
      },
      {
        id: 't2-2',
        x: 76,
        y: 64,
        radius: 11,
        hitZones: [{ x: 76, y: 64, r: 12 }],
        title: 'Koli Bantlı ve Barkodlu Karton Kargo Kutusu',
        region: 'Orta-Sağ Ön — Kağnı Arabasının İçi',
        explanation:
          'Çok dikkatlisin! Üzerinde bilgisayar tarafından okunan barkod (çizgi kod) bulunan ve parlak koli bandıyla kapatılmış kargo kutuları 1970’li yıllardan sonra hayatımıza girdi. Millî Mücadele’de cephane ahşap sandıklarla ve çuvallarla taşınırdı.',
      },
      {
        id: 't2-3',
        x: 79,
        y: 17,
        radius: 10,
        hitZones: [
          { x: 68, y: 19, r: 10 },
          { x: 79, y: 17, r: 10 },
          { x: 93, y: 18, r: 11 },
        ],
        title: 'Modern Rüzgâr Enerjisi Türbinleri',
        region: 'Sağ Üst — Uzak Dağ Sırtı',
        explanation:
          'Uzak arka planı bile kaçırmadın! Elektrik üreten bu dev üç kanatlı beyaz rüzgâr türbinleri modern enerji teknolojisidir. 1921 yılında Anadolu dağlarının sırtında rüzgâr santrali bulunamaz!',
      },
    ],
    verificationCard: {
      title: 'GERÇEK TARİH NE DİYOR? — İstiklal Yolu (1921)',
      fact: 'İstiklal Yolu, Kurtuluş Savaşı boyunca İnebolu Limanı’ndan başlayıp Kastamonu ve Çankırı üzerinden Ankara’ya kadar uzanan zorlu cephane taşıma hattıdır. Anadolu kadınları ve halkı, zorlu kış şartlarında ahşap kağnılarla cepheye cephane taşıyarak büyük bir fedakârlık göstermiştir.',
      tip: 'Siyah-beyaz arşiv fotoğraflarında sadece ortadaki insanlara değil, en arkadaki ufuk çizgisine ve küçük kutu detaylarına da büyüteçle bak!',
      valueTitle: 'Vatanseverlik ve Dürüstlük',
      valueNote:
        'Millî Mücadele gibi çok kıymetli bir tarihi anlatırken doğrulanmamış veya yapay zekâyla değiştirilmiş görüntüleri "gerçek arşiv" diye paylaşmamak dürüstlük ve tarih bilincinin gereğidir.',
    },
  },
  {
    id: 'm1_t3',
    code: 'T3',
    tab: 'tarih',
    tabLabel: 'Sentetik Bellek • Tarih',
    difficulty: 'Orta-Zor',
    title: 'VAKA T3 — 13. Yüzyıl Anadolu Selçuklu Kervansarayı',
    imageUrl: '/media/modul1/modul1-t3-selcuklu-kervansaray.jpg',
    fakeHeadline: 'İpek Yolu’ndaki 13. yüzyıl Selçuklu kervansarayının birebir gerçekçi tarihî canlandırması!',
    firstGlanceQuestion: 'İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't3-1',
        x: 12,
        y: 15,
        radius: 10,
        hitZones: [
          { x: 7, y: 13, r: 11 },
          { x: 18, y: 17, r: 10 },
        ],
        title: 'Modern Güvenlik Kamerası ve LED Projektör',
        region: 'Sol Üst — Taş Kemer Altı',
        explanation:
          'Tam isabet! Kubbeli güvenlik kameraları ve LED (ışık yayan diyot) projektörler modern elektronik cihazlardır. 13. yüzyıl Selçuklu kervansarayları akşamları yağ kandilleri ve meşalelerle aydınlatılır, güvenliği nöbetçiler sağlardı.',
      },
      {
        id: 't3-2',
        x: 54,
        y: 42,
        radius: 10,
        hitZones: [{ x: 54, y: 42, r: 11 }],
        title: 'Modern "OTOPARK" Tabelası',
        region: 'Orta Arka — Taş Avlu Duvarı',
        explanation:
          'Mükemmel bir yazı dedektifliği! Hem otomobil 13. yüzyılda henüz icat edilmemişti hem de 1200’lü yıllarda Anadolu’da modern yazı tipli Latin harfli metal "OTOPARK" tabelası bulunamazdı.',
      },
      {
        id: 't3-3',
        x: 69,
        y: 82,
        radius: 11,
        hitZones: [
          { x: 69, y: 82, r: 11 },
          { x: 85, y: 83, r: 11 },
        ],
        title: 'Katlanır Alüminyum Kamp Sandalyesi',
        region: 'Sağ Alt Ön — Halı Tüccarının Altı',
        explanation:
          'Çok ince bir detay yakaladın! Kumaşlı, kolçağında bardaklık olan katlanır alüminyum kamp sandalyeleri modern dönem ürünüdür. Selçuklu döneminde tüccarlar avluda halı, kilim veya ahşap sedirler üzerinde otururdu.',
      },
    ],
    verificationCard: {
      title: 'GERÇEK TARİH NE DİYOR? — Anadolu Selçuklu Kervansarayları',
      fact: '13. yüzyılda Anadolu Selçuklu Devleti, İpek Yolu ticaretini canlandırmak için kervanların bir günlük yürüyüş mesafesine (yaklaşık 30–40 km) taş kervansaraylar (hanlar) yaptırmıştır. Bu yapılarda yolcuların ve binek hayvanlarının konaklama, yemek ve bakım ihtiyaçları üç gün boyunca ücretsiz karşılanırdı.',
      tip: 'Fotoğrafın içindeki tabelalara ve harflere her zaman yakından bak; tek bir modern kelime bile tüm görselin kurgu olduğunu ele verir!',
      valueTitle: 'Sorgulayıcılık ve Kültürel Mirasa Saygı',
      valueNote:
        'Güzel ışık ve sinematik renkler gözümüzü kamaştırabilir; ancak gerçek tarihî bilgiyi korumak için her zaman kanıt arayan sorgulayıcı bir gözle bakmalıyız.',
    },
  },
  {
    id: 'm1_t4',
    code: 'T4',
    tab: 'tarih',
    tabLabel: 'Sentetik Bellek • Bilim Tarihi',
    difficulty: 'Zor',
    title: 'VAKA T4 — 16. Yüzyıl İstanbul Rasathanesi (Bilim Tarihi)',
    imageUrl: '/media/modul1/modul1-t4-istanbul-rasathane.jpg',
    fakeHeadline: '1577 yılında Takiyüddin’in İstanbul Rasathanesi’nde gök bilimcilerin çalışma anı!',
    firstGlanceQuestion: 'İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 't4-1',
        x: 33,
        y: 89,
        radius: 12,
        hitZones: [
          { x: 24, y: 89, r: 11 },
          { x: 39, y: 88, r: 12 },
        ],
        title: 'Spiral Telli Defter ve Sarı Fosforlu Kalem',
        region: 'Sol Alt — Ahşap Çalışma Masası',
        explanation:
          'Zor bir detayı yakaladın! Metal spiral telli defterler 1920’lerde, plastik gövdeli sarı fosforlu kalemler ise 1960’larda icat edildi. 16. yüzyıl bilim insanları el yapımı kâğıtlara kamış kalem ve mürekkeple not alırdı.',
      },
      {
        id: 't4-2',
        x: 75,
        y: 46,
        radius: 10,
        hitZones: [
          { x: 69, y: 37, r: 10 },
          { x: 78, y: 46, r: 10 },
          { x: 77, y: 62, r: 10 },
        ],
        title: 'Kablolu Modern Metal Masa Lambası',
        region: 'Orta-Sağ — Masa Köşesi',
        explanation:
          'Harika gözlem! Fişli ve elektrik kablolu hareketli metal masa lambası 16. yüzyılda var olamaz; çünkü elektrik ampulü ve şehir elektrik şebekesi bundan yaklaşık 300 yıl sonra geliştirildi.',
      },
      {
        id: 't4-3',
        x: 83,
        y: 24,
        radius: 11,
        hitZones: [{ x: 83, y: 24, r: 12 }],
        title: 'Modern Boğaz Asma Köprüsü',
        region: 'Sağ Üst — Pencereden Görünen Boğaz',
        explanation:
          'Pencerenin dışını bile inceledin, tebrikler! İstanbul Boğazı üzerindeki ilk modern asma köprü 1973 yılında açıldı. 16. yüzyılda rasathane penceresinden bakıldığında Boğaz’ın iki yakası arasında köprü değil, yalnızca kayıklar ve yelkenli gemiler görünürdü.',
      },
    ],
    verificationCard: {
      title: 'GERÇEK TARİH NE DİYOR? — Takiyüddin ve İstanbul Rasathanesi (1577)',
      fact: 'Ünlü Osmanlı gök bilimci ve matematikçisi Takiyüddin, 1577 yılında İstanbul’da çağının en gelişmiş gözlemevlerinden (rasathane) birini kurmuştur. Burada usturlap (gök cisimlerinin konumunu ölçen pirinç alet), mekanik astronomi saatleri ve gök küreleri kullanarak çok hassas yıldız gözlemleri yapmıştır.',
      tip: 'Zor vakalarda sadece odanın içini değil, pencereden veya kapıdan görünen arka plan manzarasını da kontrol et!',
      valueTitle: 'Bilime ve Kanıta Saygı',
      valueNote:
        'Bilim tarihimizdeki öncü isimlerin emeğini öğrenirken doğru tarihsel bağlamı korumak hem bilimsel dürüstlüğün hem de akılcılık değerinin temelidir.',
    },
  },
];

export const MODUL1_GEOGRAPHY_CASES = [
  {
    id: 'm1_c1',
    code: 'C1',
    tab: 'cografya',
    tabLabel: 'Eko-Serap • Coğrafya',
    difficulty: 'Kolay',
    title: 'VAKA C1 — Pamukkale Travertenleri’nde Gün Batımı (Denizli)',
    imageUrl: '/media/modul1/modul1-c1-pamukkale.jpg',
    fakeHeadline: 'Denizli Pamukkale’nin kimsenin bilmediği büyülü gün batımı manzarası!',
    firstGlanceQuestion: 'İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c1-1',
        x: 27,
        y: 67,
        radius: 10,
        hitZones: [
          { x: 21, y: 68, r: 9 },
          { x: 27, y: 67, r: 9 },
          { x: 33, y: 67, r: 9 },
        ],
        title: '3 Adet Antarktika İmparator Pengueni',
        region: 'Sol Ön — Termal Havuz Kenarı',
        explanation:
          'Hemen yakaladın! İmparator penguenler Güney Yarımküre’nin buzullarla kaplı Antarktika kıtasında yaşar. Denizli’deki sıcak termal suların kenarında doğal olarak penguen bulunamaz!',
      },
      {
        id: 'c1-2',
        x: 63,
        y: 38,
        radius: 13,
        hitZones: [
          { x: 58, y: 27, r: 13 },
          { x: 63, y: 44, r: 13 },
          { x: 72, y: 40, r: 12 },
        ],
        title: 'Dev Tropikal Muz Ağaçları ve Sık Bambu',
        region: 'Sağ Orta — Beyaz Traverten Kayaları',
        explanation:
          'Çok iyi bir iklim tespiti! Pamukkale’de Akdeniz iklimi görülür ve travertenlerin mineral yapısı üzerinde böyle gür tropikal bambu ormanları veya dev muz kümeleri doğal olarak yetişmez.',
      },
      {
        id: 'c1-3',
        x: 53,
        y: 76,
        radius: 11,
        hitZones: [
          { x: 53, y: 75, r: 12 },
          { x: 46, y: 85, r: 11 },
          { x: 63, y: 76, r: 11 },
          { x: 11, y: 90, r: 9 },
        ],
        title: 'Güneşe Doğru Ters Düşen Gölgeler',
        region: 'Alt Orta — Kaya Gölgeleri',
        explanation:
          'Harika bir ışık fiziği kanıtı! Güneş sağ arka ufukta batıyor. Fizik kurallarına göre gölgeler güneşin tam tersine (sol öne) düşmelidir; burada ise gölgeler güneşe doğru uzanıyor!',
      },
    ],
    verificationCard: {
      title: 'GERÇEK DOĞA NE DİYOR? — Pamukkale Travertenleri (Denizli)',
      fact: 'UNESCO Dünya Mirası Listesi’nde yer alan Pamukkale travertenleri, yer altından çıkan kalsiyum bikarbonat açısından zengin sıcak termal suların (yaklaşık 35 °C) yüzeye çıkıp çökelmesiyle binlerce yılda oluşmuş eşsiz bir doğal mirastır.',
      tip: 'Güneşin fotoğrafta nerede durduğuna bak; gölgeler güneşle aynı yöne gidiyorsa görüntü mutlaka yapay olarak birleştirilmiştir!',
      valueTitle: 'Doğal Mirasa Saygı ve Çevre Bilinci',
      valueNote:
        'Ülkemizin gerçek doğal güzellikleri zaten eşsizdir; onları sahte efektlerle çarpıtmak yerine gerçek ekosistemini tanıyıp korumalıyız.',
    },
  },
  {
    id: 'm1_c2',
    code: 'C2',
    tab: 'cografya',
    tabLabel: 'Eko-Serap • Coğrafya',
    difficulty: 'Orta',
    title: 'VAKA C2 — Kaçkar Dağları ve Buzul Gölü (Doğu Karadeniz)',
    imageUrl: '/media/modul1/modul1-c2-kackarlar.jpg',
    fakeHeadline: 'Doğu Karadeniz’in zirvesi Kaçkar Dağları’nda nefes kesen buzul gölü!',
    firstGlanceQuestion: 'İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c2-1',
        x: 23,
        y: 60,
        radius: 10,
        hitZones: [
          { x: 20, y: 60, r: 9 },
          { x: 28, y: 61, r: 9 },
        ],
        title: 'Otlayan 3 Adet Afrika Savan Zebrası',
        region: 'Sol Orta — Yeşil Dağ Yamacı',
        explanation:
          'Doğru tespit! Zebralar sıcak Afrika savanlarının (geniş otlaklarının) yaban hayvanlarıdır. Serin ve yağışlı Doğu Karadeniz yaylalarında doğal zebra sürüsü yaşamaz.',
      },
      {
        id: 'c2-2',
        x: 75,
        y: 37,
        radius: 11,
        hitZones: [
          { x: 84, y: 25, r: 9 },
          { x: 76, y: 36, r: 10 },
          { x: 67, y: 46, r: 10 },
          { x: 60, y: 52, r: 8 },
        ],
        title: 'Akan Kızgın Volkanik Lav Nehri',
        region: 'Sağ Üst — Ladin Ormanı Yamacı',
        explanation:
          'Harika bir jeoloji (yer bilimi) kanıtı! Türkiye’de bugün lav akıtan aktif bir yanardağ yoktur; üstelik Kaçkar Dağları volkanik lav püskürten bir dağ değil, buzul ve kıvrım dağlarıdır.',
      },
      {
        id: 'c2-3',
        x: 63,
        y: 81,
        radius: 12,
        hitZones: [
          { x: 50, y: 82, r: 13 },
          { x: 65, y: 79, r: 13 },
          { x: 74, y: 84, r: 12 },
        ],
        title: 'Farklı Sivri Dağ ve Yıldızlı Gece Yansıması',
        region: 'Alt Orta — Buzul Gölü Yüzeyi',
        explanation:
          'Ayna kuralını çözdün! Yukarıda bulutlu bir gündüz gökyüzü varken gölün içindeki yansımada yıldızlı gece gökyüzü ve bambaşka bir sivri dağ görünüyor. Su yalnızca üstünde ne varsa onu yansıtır!',
      },
    ],
    verificationCard: {
      title: 'GERÇEK DOĞA NE DİYOR? — Kaçkar Dağları (Doğu Karadeniz)',
      fact: 'Rize ve Artvin sınırlarında yükselen Kaçkar Dağları (3932 m), Türkiye’nin en çok yağış alan gür ladin ormanlarına, yüksek alp çayırlarına ve geçmiş buzul çağlarından kalma berrak buzul (sirk) göllerine ev sahipliği yapar.',
      tip: 'Göl, deniz veya cam yansımaları yapay zekânın en sık hata yaptığı yerlerdir; üstteki manzarayla sudaki yansımayı her zaman karşılaştır!',
      valueTitle: 'Doğru Bilgiye Saygı ve Ekolojik Okuryazarlık',
      valueNote:
        'Yaşadığımız coğrafyanın iklimini, canlılarını ve yer şekillerini doğru bilmek bizi dijital doğa illüzyonlarına karşı koruyan en güçlü kalkandır.',
    },
  },
  {
    id: 'm1_c3',
    code: 'C3',
    tab: 'cografya',
    tabLabel: 'Eko-Serap • Coğrafya',
    difficulty: 'Orta-Zor',
    title: 'VAKA C3 — Van Gölü ve Akdamar Adası (Doğu Anadolu)',
    imageUrl: '/media/modul1/modul1-c3-van-golu.jpg',
    fakeHeadline: 'Van Gölü’nde mucize an! Tek karede hem göl hem çöl hem gökyüzü şöleni!',
    firstGlanceQuestion: 'İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c3-1',
        x: 29,
        y: 52,
        radius: 12,
        hitZones: [
          { x: 24, y: 44, r: 10 },
          { x: 36, y: 43, r: 10 },
          { x: 29, y: 57, r: 12 },
          { x: 22, y: 64, r: 10 },
        ],
        title: 'Sudan Sıçrayan Okyanus Kambur Balinası',
        region: 'Sol Orta — Turkuaz Göl Yüzeyi',
        explanation:
          'Tam isabet! Van Gölü denizlere bağlantısı olmayan sodalı bir kapalı havza gölüdür; bu özel suda doğal olarak yalnızca inci kefali balığı yaşar. Dev bir okyanus balinası Van Gölü’nde yaşayamaz!',
      },
      {
        id: 'c3-2',
        x: 82,
        y: 79,
        radius: 12,
        hitZones: [
          { x: 75, y: 80, r: 11 },
          { x: 86, y: 79, r: 12 },
          { x: 92, y: 67, r: 11 },
          { x: 64, y: 88, r: 11 },
        ],
        title: 'Altın Sarısı Sahra Çölü Kumulları ve Deve Kervanı',
        region: 'Sağ Ön — Göl Kıyısı',
        explanation:
          'Coğrafya bilgin seni korudu! Van Gölü deniz seviyesinden 1646 metre yüksekte, serin karasal iklimin yaşandığı bir bölgededir. Kıyısında Sahra Çölü gibi dev kum tepeleri bulunmaz.',
      },
      {
        id: 'c3-3',
        x: 60,
        y: 17,
        radius: 12,
        hitZones: [
          { x: 48, y: 12, r: 10 },
          { x: 60, y: 17, r: 11 },
          { x: 76, y: 13, r: 12 },
          { x: 89, y: 24, r: 12 },
        ],
        title: 'Öğle Güneşiyle Aynı Anda Dev Dolunay ve Gece Samanyolu',
        region: 'Üst Orta — Mavi Öğle Gökyüzü',
        explanation:
          'Gök fiziği hatasını yakaladın! Parlak öğle güneşi atmosferi aydınlatırken gece karanlığında bile zor görülen Samanyolu galaksisi gökyüzünde böyle parlak görünemez.',
      },
    ],
    verificationCard: {
      title: 'GERÇEK DOĞA NE DİYOR? — Van Gölü ve Akdamar Adası',
      fact: 'Van Gölü, Türkiye’nin en büyük gölü ve dünyanın en büyük sodalı gölüdür. Gölün suları tuzlu ve sodalı olduğu için bu ortama uyum sağlayabilen tek balık türü olan endemik inci kefali burada yaşar; gölün içindeki Akdamar Adası ise önemli bir tarihî ve kültürel mirastır.',
      tip: '"Mucize an, tek karede her şey bir arada!" diyen aşırı dramatik doğa paylaşımları genellikle etkileşim toplamak için yapay zekâyla birleştirilmiş kurgu görüntülerdir.',
      valueTitle: 'Akılcılık ve Sorgulayıcılık',
      valueNote:
        'Doğa olaylarına hayranlık duyarken bilimsel gerçeklikten kopmamak, abartılı paylaşımları sorgulamak bilinçli bir medya okuryazarının görevidir.',
    },
  },
  {
    id: 'm1_c4',
    code: 'C4',
    tab: 'cografya',
    tabLabel: 'Eko-Serap • Coğrafya',
    difficulty: 'Zor',
    title: 'VAKA C4 — Salda Gölü: "Algoritmik Maldivler Serabı" (Burdur)',
    imageUrl: '/media/modul1/modul1-c4-salda-golu.jpg',
    fakeHeadline: 'Türkiye’nin Maldivleri Salda Gölü’nde yeni açılan su üstü tatil evleri ve mercan resifleri!',
    firstGlanceQuestion: 'İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü?',
    web2EmbedUrl: '',
    flaws: [
      {
        id: 'c4-1',
        x: 18,
        y: 34,
        radius: 13,
        hitZones: [
          { x: 10, y: 18, r: 13 },
          { x: 26, y: 22, r: 13 },
          { x: 14, y: 45, r: 13 },
          { x: 26, y: 46, r: 10 },
        ],
        title: 'Tropikal Hindistancevizi Palmiyeleri',
        region: 'Sol Ön-Orta — Beyaz Kumsal',
        explanation:
          'Çok ince bir farkı yakaladın! Salda Gölü’nün çevresi tropikal bir ada değil, Burdur’un 1140 metre rakımlı serin dağ eteğidir. Kıyısında tropikal hindistancevizi palmiyeleri değil, karaçam ve meşe ormanları bulunur.',
      },
      {
        id: 'c4-2',
        x: 63,
        y: 52,
        radius: 11,
        hitZones: [
          { x: 54, y: 52, r: 10 },
          { x: 65, y: 52, r: 11 },
          { x: 74, y: 52, r: 9 },
        ],
        title: 'Maldivler Tarzı Su Üstü Ahşap Bungalov Evler',
        region: 'Sağ Orta — Sığ Turkuaz Su',
        explanation:
          'Harika bir çevre koruma tespiti! Salda Gölü Özel Çevre Koruma Bölgesidir. Hassas beyaz kumsalını ve ekosistemini korumak için gölün içine otel veya su üstü bungalov ev yapılması kesinlikle yasaktır!',
      },
      {
        id: 'c4-3',
        x: 58,
        y: 84,
        radius: 12,
        hitZones: [
          { x: 45, y: 86, r: 11 },
          { x: 58, y: 83, r: 12 },
          { x: 71, y: 86, r: 12 },
          { x: 76, y: 92, r: 9 },
        ],
        title: 'Renkli Tropikal Okyanus Mercan Resifleri ve Deniz Yıldızları',
        region: 'Alt Orta — Berrak Su Altı',
        explanation:
          'Büyüteç ustasısın! Renkli mercan resifleri ve deniz yıldızları sıcak tuzlu okyanus canlılarıdır. Salda Gölü’nün tabanında mercan değil, bilim insanlarının Mars gezegenindeki kayaçlara benzettiği beyaz stromatolit (mineral yapılı mikrobiyal) oluşumları vardır.',
      },
    ],
    verificationCard: {
      title: 'GERÇEK DOĞA NE DİYOR? — Salda Gölü (Burdur)',
      fact: 'Burdur’un Yeşilova ilçesindeki Salda Gölü, Türkiye’nin en derin göllerinden biridir (yaklaşık 184 m). Kıyısındaki beyaz renk, tropikal kumdan değil hidromanyezit adı verilen çok hassas beyaz minerallerden gelir. Bu özel yapısı nedeniyle göl bilimsel olarak koruma altındadır ve betonlaşmaya kapalıdır.',
      tip: 'Ekranlarda çok duyduğun "Türkiye’nin Maldivleri" gibi benzetmeler beynimizde yanlış bir beklenti oluşturur; yapay zekâ görselleri de bu beklentiyi kullanarak gözümüzü kolayca kamaştırır!',
      valueTitle: 'Çevreye Sorumluluk ve Gerçekçilik',
      valueNote:
        'Doğal miras alanlarımızı sahte lüks tatil reklamlarıyla değil, gerçek koruma kurallarıyla tanımak gelecek nesillere karşı sorumluluğumuzdur.',
    },
  },
];

export const MODULE1_CASES = [...MODUL1_HISTORY_CASES, ...MODUL1_GEOGRAPHY_CASES];

export const MODUL1_CLOSING = {
  classificationBoxes: [
    {
      id: 'anakronizm',
      title: 'Zaman / Nesne Hatası (Anakronizm)',
      slideImage: '/media/modul1/modul1-slayt1-zaman-dedektifi.jpg',
      color: 'amber',
    },
    {
      id: 'ekoserap',
      title: 'İklim / Canlı Hatası (Eko-Serap)',
      slideImage: '/media/modul1/modul1-slayt2-doga-dedektifi.jpg',
      color: 'emerald',
    },
    {
      id: 'fizik',
      title: 'Işık / Gölge / Yansıma Hatası (Fizik Kanıtı)',
      slideImage: '/media/modul1/modul1-slayt3-fizik-dedektifi.jpg',
      color: 'blue',
    },
  ],
  classificationCards: [
    {
      id: 'K1',
      text: '1921 yılına ait siyah-beyaz bir kağnı fotoğrafında barkodlu kargo kutusu görünmesi',
      correctBox: 'anakronizm',
      feedback: 'Barkod 1921’de henüz icat edilmemişti!',
    },
    {
      id: 'K2',
      text: '16. yüzyıl rasathane penceresinden modern Boğaz asma köprüsünün görünmesi',
      correctBox: 'anakronizm',
      feedback: 'Boğaz köprüsü bu sahneden yaklaşık 400 yıl sonra yapıldı!',
    },
    {
      id: 'K3',
      text: 'Karadeniz’in sisli dağ yamacında Afrika savan zebralarının otlaması',
      correctBox: 'ekoserap',
      feedback: 'Zebralar Doğu Karadeniz ikliminin doğal canlısı değildir!',
    },
    {
      id: 'K4',
      text: 'Özel koruma altındaki Salda Gölü’nün sığ suyunda okyanus mercan resifleri bulunması',
      correctBox: 'ekoserap',
      feedback: 'Mercan resifleri sıcak tuzlu okyanus ekosistemine aittir!',
    },
    {
      id: 'K5',
      text: 'Güneş sağ arkada batarken kayaların gölgelerinin güneşe doğru ters yöne uzanması',
      correctBox: 'fizik',
      feedback: 'Gölgeler her zaman ışık kaynağının tam tersine düşer!',
    },
    {
      id: 'K6',
      text: 'Bulutlu gündüz gölünün yüzeyinde yıldızlı gece gökyüzünün yansıması',
      correctBox: 'fizik',
      feedback: 'Durgun su yalnızca üstündeki gerçek gökyüzünü yansıtır!',
    },
  ],
  valuesQuestion:
    'Ekranlarda çok beğeni almış, renkleri harika görünen ama içinde tarihsel veya coğrafi bir hata (anakronizm ya da eko-serap) yakaladığın bir fotoğraf gördün. Neden bu fotoğrafı arkadaşlarına "gerçekmiş gibi" göndermemelisin? Sana en yakın gelen iki değeri seç:',
  valuesOptions: [
    {
      id: 'val-durustluk',
      label: 'Doğru Bilgiye Saygı (Dürüstlük): Yanlış bilgiyi yaymak insanları yanıltır; paylaşmadan önce kanıt ararım.',
      isCorrect: true,
    },
    {
      id: 'val-miras',
      label: 'Kültürel ve Doğal Mirasa Saygı: Tarihimizin ve ülkemizin gerçek doğasının sahte görüntülerle çarpıtılmasına izin vermem.',
      isCorrect: true,
    },
    {
      id: 'val-begeni',
      label: 'Çok Beğeni Alma İsteği: Fotoğraf çok güzel görünüyorsa doğru olup olmadığı önemli değildir.',
      isCorrect: false,
      warning: 'Hatırla! Güzel görünmesi doğru olduğu anlamına gelmez; bu Algoritmik Göz Kamaşmasıdır!',
    },
  ],
  reflectionPrompt: 'Modül 1’de seni en çok şaşırtan gizli hata hangisiydi? Kısaca 1 cümleyle yaz:',
  celebration: {
    imageUrl: '/media/modul1/modul1-14-kapanis-kutlama.jpg',
    badgeImageUrl: '/media/modul1/rozet-modul1-zaman-mekan.jpg',
    xp: 250,
    rankTitle: 'Kanıt Avcısı',
    badgeTitle: 'Zaman ve Mekân Dedektifi',
    message:
      'Artık parlak renklerin ve sahte arşivlerin gözünü kamaştırmasına izin vermiyorsun! 24 kanıtın tamamını başarıyla inceledin. Sıradaki durağımızda bir fotoğrafın sadece ışığı değiştiğinde beynimizin nasıl yanıldığını keşfedeceğiz: Modül 2 — Piksel Önyargısı ve Sahte Bellek Kalkanı seni bekliyor!',
  },
};
