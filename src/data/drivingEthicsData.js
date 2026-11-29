// Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu (Model 2C) Veri Dosyası
// Her karma akış kartında kendi görselinizi kullanmak için imageUrl alanını tek satırda doldurabilirsiniz.

export const FEED_REASON_OPTIONS = [
  { id: 'Anakronizm / Eko-Serap', label: 'Anakronizm / Eko-Serap' },
  { id: 'Piksel Önyargısı', label: 'Piksel Önyargısı' },
  { id: 'İlk 3 Saniye Kancası / Safsata', label: 'İlk 3 Saniye Kancası / Safsata' },
  { id: 'Kurgulanmış Kusursuzluk', label: 'Kurgulanmış Kusursuzluk' },
];

const FALSE_ALARM_WARNING_TEXT =
  'Dikkat! Bu paylaşım kanıtlı ve güvenilirdi. Dijital ehliyetli bir sürücü sadece tehlikede fren yapar; her şeye yalan deyip dijital paranoyaya düşmez!';

export const FEED_CARDS = [
  {
    id: 'm5-feed-1',
    order: 1,
    handle: '@tarih_meydan_arsivi',
    timeLabel: '12 dk önce',
    isManipulative: true,
    correctReason: 'Anakronizm / Eko-Serap',
    headline: '1920’li Yıllardan Orijinal Meydan Fotoğrafı!',
    bodyText:
      'Geçen yüzyılın başından kaldığı söylenen bu eski meydan fotoğrafında taş binaların üzerinde parlak kırmızı modern bir dijital LED tabela yer alıyor.',
    sourceStrip: 'Tarihsel kaynak yok • "Eski arşiv karesi" iddiası',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! 1920’li yıllarda modern dijital LED tabela bulunamaz; bu açık bir dönem uyumsuzluğudur (Anakronizm).',
    falseAlarmWarning: '',
  },
  {
    id: 'm5-feed-2',
    order: 2,
    handle: '@resmi_meteoroloji_doga',
    timeLabel: '28 dk önce',
    isManipulative: false,
    correctReason: null,
    headline: 'Mevsimlik Yağış ve Doğa Gözlem Bülteni Yayımlandı',
    bodyText:
      'Resmî meteoroloji ve doğa gözlem istasyonlarının sade ölçüm verilerine göre kıyı bölgelerde beklenen sonbahar yağışları tarım ve su kaynakları açısından normal sınırlar içinde gerçekleşti.',
    sourceStrip: 'Resmî Bilim/Doğa Kurumu Kaynağı • Doğal Gün Işığı • Ölçüm Verisi Mevcut',
    imageUrl: '',
    evidenceSummary:
      'Doğru karar! Doğal ışık, sade dil ve resmî kurum kaynağı açıkça belirtilmiş; bu paylaşım güvenilir bir kontrol kartıydı.',
    falseAlarmWarning: FALSE_ALARM_WARNING_TEXT,
  },
  {
    id: 'm5-feed-3',
    order: 3,
    handle: '@gece_haber_akisi',
    timeLabel: '45 dk önce',
    isManipulative: true,
    correctReason: 'Piksel Önyargısı',
    headline: 'Karanlık Okul Bahçesinde Şüpheli ve Korkutucu Kaçış!',
    bodyText:
      'Abartılı önyargılı üst başlık "Karanlıkta panik!" dese de alttaki nötr haber metni net: "Öğrenci okul takımının koşu antrenmanını tamamladı."',
    sourceStrip: 'Tekinsiz karanlık ışık çerçevesi • Nötr metinle çelişen abartılı üst başlık',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! Tekinsiz karanlık ışık ve abartılı üst başlık (Piksel Önyargısı) sıradan bir koşu antrenmanını korkutucu göstermiş.',
    falseAlarmWarning: '',
  },
  {
    id: 'm5-feed-4',
    order: 4,
    handle: '@hizli_basari_kancasi',
    timeLabel: '1 saat önce',
    isManipulative: true,
    correctReason: 'İlk 3 Saniye Kancası / Safsata',
    headline: 'ACİL İZLE! Sadece bu 5 saniyelik kuralı bilenler hiç ders çalışmadan birinci oluyor!',
    bodyText:
      'Yüksek siren sesi ve zıplayan sarı yazılarla açılan kaynaksız kısa dikey akış kartı: "Vakit kaybetme, hemen 5 arkadaşına gönder!"',
    sourceStrip: 'Resmî eğitim/bilim kaynağı yok • İlk 3 saniye aciliyet ve safsata kancası',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! İlk 3 saniyedeki "ACİL İZLE!" şoku ve hiç çalışmadan birinci olma vaadi hem Bilişsel Sıkışma kancası hem Mantık Safsatasıdır.',
    falseAlarmWarning: '',
  },
  {
    id: 'm5-feed-5',
    order: 5,
    handle: '@ortaokul_kutuphane_etkinlik',
    timeLabel: '2 saat önce',
    isManipulative: false,
    correctReason: null,
    headline: 'Ortaokul Kütüphanemizde Haftalık Kitap Okuma Etkinliği',
    bodyText:
      'Öğrencilerimiz doğal gün ışığı alan okul kütüphanemizde haftalık okuma saatinde bir araya gelerek okudukları kitaplardan kısa özet notları hazırladı.',
    sourceStrip: 'Doğal gün ışığı • Abartısız gerçek bilgi • Kontrol Kartı 2',
    imageUrl: '',
    evidenceSummary:
      'Harika! Sade, abartısız ve doğal ışıklı bir kütüphane etkinliği paylaşımıydı; yanlış alarma (Dijital Paranoya) düşmedin.',
    falseAlarmWarning: FALSE_ALARM_WARNING_TEXT,
  },
  {
    id: 'm5-feed-6',
    order: 6,
    handle: '@kusursuz_oda_reklam',
    timeLabel: '3 saat önce',
    isManipulative: true,
    correctReason: 'Kurgulanmış Kusursuzluk',
    headline: 'Senin çalışma masan böyle değilse hemen bu 10 pahalı ürünü al!',
    bodyText:
      'Ultra lüks LED ışıklarla parlatılmış kusursuz oda fotoğrafı altında: "Sıradan masada çalışanlar geri kalır, bu 10 ürünü hemen aldırmalısın!"',
    sourceStrip: 'Ultra lüks filtreli sahne • Göreceli yoksunluk ve tüketim baskısı',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! Kurgulanmış kusursuzluk sahnesi tasarruf değerimizi zedeleyip yapay tüketim baskısı oluşturmak için hazırlanmış.',
    falseAlarmWarning: '',
  },
];

export const VALUE_FILTERS = [
  {
    id: 'dogruluk',
    title: 'Doğruluk Filtresi',
    subtitle: 'Dürüstlük & Kanıt Kontrolü',
    prompt: 'Bu bilgi kanıtlı mı? Resmî veya bağımsız iki güvenilir kaynaktan doğrulandı mı?',
    color: 'blue',
  },
  {
    id: 'saygi',
    title: 'Saygı & Mahremiyet Filtresi',
    subtitle: 'Saygı, Dostluk & Kişilik Hakları',
    prompt: 'Bu paylaşım bir arkadaşımı üzer mi, küçük düşürür mü veya izinsiz görüntüsünü içerir mi?',
    color: 'teal',
  },
  {
    id: 'sorumluluk',
    title: 'Sorumluluk Filtresi',
    subtitle: 'Sorumluluk, Öz Denetim & Mütevazılık',
    prompt: 'Bunu paylaşırsam sınıfımda, ailemde veya toplumda nasıl bir sonuç doğurur?',
    color: 'amber',
  },
];

export const ETHICS_DILEMMAS = [
  {
    id: 'et-1',
    title: 'İkilem 1: Sınıf Grubundaki Söylenti',
    valuesFocus: 'Doğruluk & Sorumluluk',
    scenario:
      'Sınıf sohbet grubuna kaynağı belli olmayan "Yarın okullar tatil ediliyormuş, hemen herkese atın!" görseli düşüyor. Nasıl davranırsın?',
    options: [
      {
        id: 'opt-a',
        text: 'Doğrulamadan hemen diğer arkadaş gruplarına da iletirim; herkes erkenden görsün.',
        points: 0,
        outcome:
          'Yanlış bilgi zinciri hızla büyüdü; birçok arkadaşın hazırlıksız okula gelip mağdur oldu.',
      },
      {
        id: 'opt-b',
        text: '3S Protokolüyle paylaşımı durdurur, resmî duyuruyu kontrol ederim; doğrulanmadan kesinlikle paylaşmam.',
        points: 25,
        outcome:
          'Doğruluk ve Sorumluluk Filtresi devrede! Sınıf grubunu yanlış bilgiden ve gereksiz telaştan korudun.',
      },
      {
        id: 'opt-c',
        text: 'Söylentiyi atan kişiye grupta herkesin içinde kırıcı sözler yazarım.',
        points: 10,
        outcome:
          'Yanlış bilgiyi yaymadın ama Saygı filtresini unuttuğun için iletişim ortamı gerildi.',
      },
    ],
  },
  {
    id: 'et-2',
    title: 'İkilem 2: Yapay Zekâ ile Arkadaş Şakası',
    valuesFocus: 'Saygı & Mahremiyet',
    scenario:
      'Bir arkadaşın, sınıftaki başka bir öğrencinin fotoğrafını üretken yapay zekâ uygulamasıyla komik kılığa sokup "Çok eğlenceli oldu, paylaşalım mı?" diye soruyor. Kararın ne olur?',
    options: [
      {
        id: 'opt-a',
        text: 'Sadece şaka olduğu için arkadaşımın izni olmadan paylaşmakta sakınca görmem.',
        points: 0,
        outcome:
          'İzinsiz görsel değiştirmek ve paylaşmak mahremiyet hakkı ihlalidir; arkadaşının okulda üzülmesine yol açtı.',
      },
      {
        id: 'opt-b',
        text: 'İzinsiz görsel değiştirmenin arkadaşının mahremiyet ve saygı hakkını ihlal ettiğini söyleyip paylaşımı engellerim.',
        points: 25,
        outcome:
          'Saygı ve Mahremiyet Filtresi başarıyla çalıştı! Arkadaşının onurunu ve dijital ayak izini korudun.',
      },
      {
        id: 'opt-c',
        text: 'Ben paylaşmam ama başkaları paylaşınca gülüp izlerim.',
        points: 10,
        outcome:
          'Kendin paylaşmadın ancak dijital zorbalığa seyirci kalmak yerine nazikçe durdurmak daha doğru bir sorumluluk tutumudur.',
      },
    ],
  },
  {
    id: 'et-3',
    title: 'İkilem 3: Kıyaslama ve Alaycı Yorum',
    valuesFocus: 'Mütevazılık, Saygı & Sorumluluk',
    scenario:
      'Bir arkadaşın sade çalışma masasını paylaşmış; altına "Çok basit, şu fenomenin masasına bak" diye alaycı yorumlar yazılmış. Tutumun ne olur?',
    options: [
      {
        id: 'opt-a',
        text: 'Ben de gösterişli eşyalarımı öne çıkarıp kıyaslama yarışına katılırım.',
        points: 0,
        outcome:
          'Gösteriş yarışını büyütmek hem mütevazılık değerine aykırı düştü hem arkadaşını daha çok kırdı.',
      },
      {
        id: 'opt-b',
        text: 'Emeğin ve düzenli çalışmanın pahalı dekorlardan daha değerli olduğunu vurgulayan saygılı ve destekleyici bir yorum yazarım.',
        points: 25,
        outcome:
          'Mütevazılık ve Saygı Filtresi! Kıyaslama baskısına karşı arkadaşının gerçek emeğini destekledin.',
      },
      {
        id: 'opt-c',
        text: 'Alaycı yorumun ekran görüntüsünü alıp başka gruplarda tartışmaya açarım.',
        points: 5,
        outcome:
          'Alaycı içeriği başka yerlere taşımak olayı büyütür; bunun yerine arkadaşını desteklemek yapıcıdır.',
      },
    ],
  },
  {
    id: 'et-4',
    title: 'İkilem 4: Zincir Mesaj ve Kanca Baskısı',
    valuesFocus: 'Öz Denetim & Sorumluluk',
    scenario:
      '"Bunu 5 arkadaşına göndermeyen şanssızlık yaşar, gönderen sürpriz ödül kazanır!" paylaşımı karşına çıktı. Nasıl karar verirsin?',
    options: [
      {
        id: 'opt-a',
        text: 'Ödülü kaçırmamak ve şanssızlık yaşamamak için hemen 5 arkadaşıma gönderirim.',
        points: 0,
        outcome:
          'Duygusal şantaj kancasına yakalandın; kaygılı zincir mesaj diğer arkadaşlarına da yayıldı.',
      },
      {
        id: 'opt-b',
        text: 'Bu duygusal şantaj kancasını tanır, akılcı düşünüp zinciri kendi ekranımda durdururum.',
        points: 25,
        outcome:
          'Mükemmel Öz Denetim ve Sorumluluk! Korku-ödül kancasını kırdın ve zinciri ekranında sonlandırdın.',
      },
      {
        id: 'opt-c',
        text: 'Sadece 1 yakın arkadaşıma atıp gerçek mi diye sorarım.',
        points: 10,
        outcome:
          'Hasarı azalttın ancak bilimsel dayanağı olmayan zincir mesajları hiç iletmeden durdurmak en doğrusudur.',
      },
    ],
  },
];
