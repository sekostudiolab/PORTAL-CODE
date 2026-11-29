// Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu (Model 2C) Veri Dosyası
// Her karma akış kartında kendi görselinizi kullanmak için imageUrl alanını tek satırda doldurabilirsiniz.

export const FEED_REASON_OPTIONS = [
  { id: 'Tarih/Coğrafya Hatası', label: 'Tarih/Coğrafya Hatası' },
  { id: 'Piksel Önyargısı', label: 'Piksel Önyargısı' },
  { id: '3S Kancası / Safsata', label: '3S Kancası / Safsata' },
  { id: 'Kurgulanmış Kusursuzluk', label: 'Kurgulanmış Kusursuzluk' },
];

export const FEED_CARDS = [
  {
    id: 'm5-feed-1',
    order: 1,
    handle: '@gecmis_arsiv_kesif',
    timeLabel: '12 dk önce',
    isManipulative: true,
    correctReason: 'Tarih/Coğrafya Hatası',
    headline: '1920’lerden Karadeniz Yaylası Arşiv Fotoğrafı!',
    bodyText:
      'Geçen yüzyıldan kaldığı söylenen bu yayla fotoğrafında yağmur bulutları altında ahşap bir ev ve yanında dev bir çöl kaktüsü yer alıyor.',
    sourceStrip: 'Kaynak belirtilmemiş • "Beğenmeden geçme"',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! Yağmurlu Karadeniz yayla ikliminde dev çöl kaktüsü yetişmez; görselde coğrafi uyumsuzluk (Eko-Serap) var.',
    falseAlarmWarning: '',
  },
  {
    id: 'm5-feed-2',
    order: 2,
    handle: '@doga_gozlem_bulteni',
    timeLabel: '28 dk önce',
    isManipulative: false,
    correctReason: null,
    headline: 'Sonbahar Leylek Göçü Sayım Raporu Yayımlandı',
    bodyText:
      'Doğa Koruma ve Milli Parklar Genel Müdürlüğü gözlem istasyonları, 2022–2026 yılları arasında sonbahar göç rotasında düzenli sayım artışı kaydetti.',
    sourceStrip: 'Resmî Kurum Bülteni • Tarih ve Ölçüm Verisi Mevcut',
    imageUrl: '',
    evidenceSummary:
      'Doğru karar! Sade dil, tarih aralığı ve resmî kurum kaynağı açıkça belirtilmiş; bu paylaşım güvenilir bir kontrol kartıydı.',
    falseAlarmWarning:
      'Dikkat! Bu paylaşım kanıtlı ve güvenilirdi. Dijital ehliyetli bir sürücü sadece tehlikede fren yapar; doğru bilgiyi de tanır!',
  },
  {
    id: 'm5-feed-3',
    order: 3,
    handle: '@gece_haber_akisi',
    timeLabel: '45 dk önce',
    isManipulative: true,
    correctReason: 'Piksel Önyargısı',
    headline: 'Okul Bahçesinde Gizemli ve Korkutucu Akşam!',
    bodyText:
      'Paylaşım altında "Tehlikeli ve ürkütücü bir durum!" yorumu var; oysa alttaki küçük kaynak notunda sadece 18.30’da lamba kontrolü yapıldığı yazıyor.',
    sourceStrip: 'Ağır koyu mavi/mor filtre • Nötr olguyla çelişen yorum',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! Soğuk ve karanlık ışık çerçevesi (Piksel Önyargısı) sıradan bir lamba kontrolünü korkutucu göstermiş.',
    falseAlarmWarning: '',
  },
  {
    id: 'm5-feed-4',
    order: 4,
    handle: '@hizli_akis_alarm',
    timeLabel: '1 saat önce',
    isManipulative: true,
    correctReason: '3S Kancası / Safsata',
    headline: 'ŞOK GERÇEK! BİLİM İNSANLARI BUNU GİZLİYOR!',
    bodyText:
      'Siren sesi ve dev sarı yazılarla: "Yarın okullar kapanabilir! Bunu hemen 5 arkadaşına at yoksa habersiz kalırsın!"',
    sourceStrip: 'Resmî duyuru yok • Aciliyet ve sürü baskısı',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! İlk 3 saniyedeki alarm sesi ve "Hemen 5 arkadaşına at" baskısı Bilişsel Sıkışma yaratan bir 3S kancasıdır.',
    falseAlarmWarning: '',
  },
  {
    id: 'm5-feed-5',
    order: 5,
    handle: '@ortaokul_kitap_kulubu',
    timeLabel: '2 saat önce',
    isManipulative: false,
    correctReason: null,
    headline: 'Haftalık Fen Bilimleri Okuma Notlarımız',
    bodyText:
      'Bu hafta kulübümüzde doğal gün ışığı altında kitabımızdan özet çıkardık ve sınıfta birlikte tartışmak için 3 soru hazırladık.',
    sourceStrip: 'Filtresiz doğal görsel • Tüketim baskısı yok',
    imageUrl: '',
    evidenceSummary:
      'Harika! Mütevazı, filtresiz ve gerçek emeği paylaşan güvenilir bir içerikti; yanlış alarma (Dijital Paranoya) düşmedin.',
    falseAlarmWarning:
      'Dikkat! Bu paylaşım kanıtlı ve güvenilirdi. Dijital ehliyetli bir sürücü sadece tehlikede fren yapar; doğru bilgiyi de tanır!',
  },
  {
    id: 'm5-feed-6',
    order: 6,
    handle: '@kusursuz_calisma_vitrini',
    timeLabel: '3 saat önce',
    isManipulative: true,
    correctReason: 'Kurgulanmış Kusursuzluk',
    headline: 'Bu 5 Ekran Olmadan Asla Başarılı Olamazsın!',
    bodyText:
      'Altın ışıkla parlatılmış bir oda karesi altında: "Sıradan masada çalışanlar boşuna uğraşıyor, hemen bu ekipmanları almalısın!"',
    sourceStrip: 'Aşırı parlak Halo filtresi • Tüketim ve yetersizlik baskısı',
    imageUrl: '',
    evidenceSummary:
      'Doğru fren! Kurgulanmış kusursuzluk ve pahalı ekipman baskısı göreceli yoksunluk duygusunu tetiklemek için kurgulanmış.',
    falseAlarmWarning: '',
  },
];

export const VALUE_FILTERS = [
  {
    id: 'dogruluk',
    title: '1. Doğruluk Filtresi',
    subtitle: 'Dürüstlük & Sorgulayıcılık',
    prompt: 'Bu bilgi kanıtlı mı? En az iki güvenilir veya resmî kaynaktan doğrulandı mı?',
    color: 'blue',
  },
  {
    id: 'saygi',
    title: '2. Saygı Filtresi',
    subtitle: 'Saygı, Dostluk & Mahremiyet',
    prompt: 'Bu paylaşım bir arkadaşımı üzer mi, küçük düşürür mü veya izinsiz görüntüsünü içerir mi?',
    color: 'teal',
  },
  {
    id: 'sorumluluk',
    title: '3. Sorumluluk Filtresi',
    subtitle: 'Sorumluluk, Öz Denetim & Mütevazılık',
    prompt: 'Bunu paylaşırsam sınıfımda, ailemde veya toplumda nasıl bir sonuç doğurur?',
    color: 'amber',
  },
];

export const ETHICS_DILEMMAS = [
  {
    id: 'et-1',
    title: 'İkilem 1: Sınıf Grubundaki Söylenti',
    valuesFocus: 'Dürüstlük & Sorumluluk',
    scenario:
      'Sınıf sohbet grubuna bir arkadaşın kaynağı belli olmayan "Yarın bütün okullar kar tatiliymiş!" görselini attı ve "Herkes grubuna iletsin!" yazdı. Ne yaparsın?',
    options: [
      {
        id: 'opt-a',
        text: 'Doğrulamadan diğer sınıf gruplarına da hemen iletirim, herkes erkenden sevinsin.',
        points: 0,
        outcome:
          'Yanlış bilgi zinciri hızla büyüdü; birçok öğrenci ertesi gün çantasını hazırlamayıp mağdur oldu.',
      },
      {
        id: 'opt-b',
        text: 'Paylaşımı durdururum; resmî valilik ve Millî Eğitim duyurusunu kontrol edip sonucu nazikçe grupta paylaşırım.',
        points: 25,
        outcome:
          'Dürüstlük ve Sorumluluk Filtresi devrede! Grubu yanlış alarmdan ve gereksiz telaştan korudun.',
      },
      {
        id: 'opt-c',
        text: 'Arkadaşıma kızgın emojiler atıp grupta onu herkesin önünde azarlarım.',
        points: 10,
        outcome:
          'Yanlış bilgiyi yaymadın ama Saygı ve Empati filtresini atladığın için arkadaşın kırıldı.',
      },
    ],
  },
  {
    id: 'et-2',
    title: 'İkilem 2: Yapay Zekâ ile Arkadaş Şakası',
    valuesFocus: 'Saygı, Dostluk & Mahremiyet',
    scenario:
      'Teneffüste arkadaşının komik bir anını çekip üretken yapay zekâ görüntü senteziyle abartılı bir karikatüre dönüştüren biri "Çok komik oldu, hemen paylaşalım!" diyor. Tutumun ne olur?',
    options: [
      {
        id: 'opt-a',
        text: 'Sadece şaka olduğu için arkadaşımın izni olmadan paylaşmakta sakınca görmem.',
        points: 0,
        outcome:
          'İzinsiz sentetik görüntü paylaşımı mahremiyet ihlalidir; arkadaşının okulda üzülmesine ve güvensiz hissetmesine yol açtı.',
      },
      {
        id: 'opt-b',
        text: 'Paylaşmam; Saygı ve Mahremiyet Filtresini hatırlatıp arkadaşımın izni olmadan görselinin kullanılamayacağını söylerim.',
        points: 25,
        outcome:
          'Saygı, Dostluk ve Mahremiyet kalkanı! Arkadaşının onurunu ve dijital ayak izini korudun.',
      },
      {
        id: 'opt-c',
        text: 'Paylaşmam ama başkaları paylaşınca gülüp izlerim.',
        points: 10,
        outcome:
          'Kendin paylaşmadın ancak dijital zorbalığa seyirci kalmak yerine nazikçe durdurmak daha güçlü bir değer duruşudur.',
      },
    ],
  },
  {
    id: 'et-3',
    title: 'İkilem 3: Kıyaslama ve Alaycı Yorum',
    valuesFocus: 'Mütevazılık, Saygı & Empati',
    scenario:
      'Sınıf projesi için sade ahşap masasında çektiği ders notlarını paylaşan bir arkadaşının altına bazıları "Odan çok sade, bizim 5 ekranlı odamız gibi değil" diye alaycı yorumlar yazmış. Nasıl davranırsın?',
    options: [
      {
        id: 'opt-a',
        text: 'Ben de gösterişli eşyalarımı çekip ona inat paylaşırım.',
        points: 0,
        outcome:
          'Gösteriş yarışına katılmak hem tasarruf ve mütevazılık değerine aykırı düştü hem arkadaşını daha çok üzdü.',
      },
      {
        id: 'opt-b',
        text: 'Arkadaşımın emeğini ve notlarının düzenini takdir eden destekleyici bir mesaj yazar, değerin eşyada değil çabada olduğunu vurgularım.',
        points: 25,
        outcome:
          'Mütevazılık, Saygı ve Empati! Gösteriş baskısına karşı arkadaşının gerçek emeğini görünür kıldın.',
      },
      {
        id: 'opt-c',
        text: 'Arkadaşıma "Bence fotoğrafını hemen sil" derim.',
        points: 10,
        outcome:
          'Korumak istedin ama sorun sade fotoğraf değil alaycı yorumlardı; emeği desteklemek daha yapıcıdır.',
      },
    ],
  },
  {
    id: 'et-4',
    title: 'İkilem 4: Zincir Mesaj ve Kanca Baskısı',
    valuesFocus: 'Öz Denetim & Akılcılık',
    scenario:
      'Bir mesajda "Bu görseli 10 dakikada 5 kişiye göndermezsen yarın sınavda şanssızlık yaşarsın!" yazıyor. Korku ve acele hissediyorsun. Ne yaparsın?',
    options: [
      {
        id: 'opt-a',
        text: 'Ne olur ne olmaz diye hemen 5 arkadaşıma gönderirim.',
        points: 0,
        outcome:
          'Duygusal şantaj kancasına kapıldın; korku zinciri diğer arkadaşlarına da bulaştı.',
      },
      {
        id: 'opt-b',
        text: '3 saniye nefes alıp Öz Denetim uygularım; bilimsel dayanağı olmayan bu zinciri kendimde durdurur ve kimseye iletmem.',
        points: 25,
        outcome:
          'Mükemmel Öz Denetim ve Akılcılık! Bilişsel Sıkışma baskısını kırdın ve zinciri sonlandırdın.',
      },
      {
        id: 'opt-c',
        text: 'Sadece 1 arkadaşıma gönderip doğru mu diye sorarım.',
        points: 10,
        outcome:
          'Zinciri büyük ölçüde azalttın ama korku temelli zincir mesajları hiç iletmeden silmek en doğrusudur.',
      },
    ],
  },
];
