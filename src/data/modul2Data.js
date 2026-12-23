// Modül 2: Piksel Önyargısı ve Sahte Bellek Kalkanı — Eksiksiz V2 Veri Paketi
// Gerçek .jpg görselleri public/media/modul2/ klasörüne eklendiğinde otomatik devreye girer;
// yoksa SmartModuleImage ışık tonuna (cold/neutral/warm) uygun yerel SVG yer tutucu gösterir.

export const MODUL2_BANNER = {
  imageUrl: '/media/modul2/modul2-kapak-banner.jpg',
  title: 'Modül 2: Piksel Önyargısı ve Sahte Bellek Kalkanı',
  subtitle: 'Üçlü Bağlam Perdesi ile ışığın gözümüzü nasıl yönlendirdiğini ve Sahte Bellek tuzağını keşfet!',
};

export const MODUL2_WARMUP = {
  instruction:
    'Karşında bir bahçe duvarında oturan sokak kedisinin iki farklı fotoğrafı var. Sence bu iki fotoğraftaki kedi aynı kedi mi? İlk bakışta hangisi sana daha uysal, hangisi daha kızgın veya ürkütücü göründü?',
  images: {
    a: '/media/modul2/modul2-21a-kedi-tekinsiz.jpg',
    b: '/media/modul2/modul2-21b-kedi-halo.jpg',
    c: '/media/modul2/modul2-21c-kedi-ham.jpg',
  },
  options: [
    { id: 'urkutu_uysal', label: 'Sol kare daha ürkütücü, sağ kare daha uysal görünüyor' },
    { id: 'farkli_kedi', label: 'İkisi farklı iki kedi olmalı' },
    { id: 'ayni_kedi', label: 'İki karede aynı kedi farklı ışıkla çekilmiş görünüyor' },
  ],
  feedback:
    'Büyük keşif! İki karedeki kedi de birebir aynı kedi, aynı duruş ve aynı yüz ifadesi! Değişen tek şey kameranın ışığı ve renk sıcaklığı. İşte bir fotoğrafın sadece ışığı ve rengi değiştiğinde zihnimizin o sahneye bambaşka duygular yüklemesine Piksel Önyargısı diyoruz.',
};

export const MODUL2_LIGHT_SLIDES = [
  {
    id: 'm2-slayt-1',
    tone: 'warm',
    title: 'Slayt 1 — Sıcak Işık ve Halo Etkisi',
    heading: 'Slayt 1 — Sıcak Işık ve Halo Etkisi',
    imageUrl: '/media/modul2/modul2-slayt1-halo-etkisi.jpg',
    fallbackImage: '/media/modul2/modul2-slayt1-halo-etkisi.jpg',
    web2EmbedUrl: '',
    text: 'Altın sarısı sıcak ışıklar, parlak yansımalar ve yumuşak renkler beynimize "Bu eşya çok kaliteli, bu kişi çok masum ve harika" diye fısıldar. Bilimde buna Halo Etkisi (parlak ve güzel görünen her şeyi otomatik olarak iyi ve doğru sanma yanılgısı) denir.',
    body: 'Altın sarısı sıcak ışıklar, parlak yansımalar ve yumuşak renkler beynimize "Bu eşya çok kaliteli, bu kişi çok masum ve harika" diye fısıldar. Bilimde buna Halo Etkisi (parlak ve güzel görünen her şeyi otomatik olarak iyi ve doğru sanma yanılgısı) denir.',
    tip: 'Işık Kuralı 1: Altın Parlaklık = Halo Etkisi',
  },
  {
    id: 'm2-slayt-2',
    tone: 'cold',
    title: 'Slayt 2 — Soğuk / Sert Işık (Tekinsiz Çerçeveleme)',
    heading: 'Slayt 2 — Soğuk / Sert Işık (Tekinsiz Çerçeveleme)',
    imageUrl: '/media/modul2/modul2-slayt2-tekinsiz-isik.jpg',
    fallbackImage: '/media/modul2/modul2-slayt2-tekinsiz-isik.jpg',
    web2EmbedUrl: '',
    text: 'Karanlık mavi-gri gölgeler, alttan gelen sert ışıklar ve yüksek kontrastlar ise beynimize "Burada gizli, tehlikeli veya yanlış bir durum var" sinyali gönderir. Sıradan ve masum bir anı bile bir anda şüpheli gösterebilir!',
    body: 'Karanlık mavi-gri gölgeler, alttan gelen sert ışıklar ve yüksek kontrastlar ise beynimize "Burada gizli, tehlikeli veya yanlış bir durum var" sinyali gönderir. Sıradan ve masum bir anı bile bir anda şüpheli gösterebilir!',
    tip: 'Işık Kuralı 2: Koyu Mavi/Kırmızı = Gerilim Önyargısı',
  },
  {
    id: 'm2-slayt-3',
    tone: 'neutral',
    title: 'Slayt 3 — Sahte Bellek Tuzağı (Işığa Değil, Kanıta Bak!)',
    heading: 'Slayt 3 — Sahte Bellek Tuzağı (Işığa Değil, Kanıta Bak!)',
    imageUrl: '/media/modul2/modul2-slayt3-sahte-bellek.jpg',
    fallbackImage: '/media/modul2/modul2-slayt3-sahte-bellek.jpg',
    web2EmbedUrl: '',
    text: 'Beynimiz fotoğrafın ışığından çok etkilendiğinde, altındaki haber metninde hiç yazmayan detayları ("kavga etti", "yasak iş yaptı", "doktor önerdi" gibi) sanki okumuş gibi uydurup hatırlar. Buna Sahte Bellek denir. Kalkanımız basit: Fotoğrafın ışığını kapat, yalnızca metindeki kanıta bak!',
    body: 'Beynimiz fotoğrafın ışığından çok etkilendiğinde, altındaki haber metninde hiç yazmayan detayları ("kavga etti", "yasak iş yaptı", "doktor önerdi" gibi) sanki okumuş gibi uydurup hatırlar. Buna Sahte Bellek denir. Kalkanımız basit: Fotoğrafın ışığını kapat, yalnızca metindeki kanıta bak!',
    tip: 'Altın Kural: Işığı Kapat, Metindeki Kanıta Bak!',
  },
];

function mixAdjectives(pools, orderPattern) {
  const flat = [
    ...pools.gergin.map((label, i) => ({ label, category: 'gergin', isPolarized: true, id: `g-${i}` })),
    ...pools.halo.map((label, i) => ({ label, category: 'halo', isPolarized: true, id: `h-${i}` })),
    ...pools.notr.map((label, i) => ({ label, category: 'notr', isPolarized: false, id: `n-${i}` })),
  ];
  return orderPattern.map((idx) => flat[idx]);
}

export const MODULE2_CASES = [
  {
    id: 'm2_s1',
    code: 'S1',
    difficulty: 'Kolay',
    title: 'SENARYO S1 — Okul Kapısında Anahtar Arayan Öğrenci',
    initialFrame: 'a',
    images: {
      a: '/media/modul2/modul2-s1a-anahtar-tekinsiz.jpg',
      b: '/media/modul2/modul2-s1b-anahtar-halo.jpg',
      c: '/media/modul2/modul2-s1c-anahtar-ham.jpg',
    },
    fallbackImage: '/media/modul2/modul2-s1a-anahtar-tekinsiz.jpg',
    neutralText:
      'Öğrenci, okul çıkışında bahçe kapısının yanında durarak sırt çantasının ön gözünde evinin anahtarını aradı.',
    web2EmbedUrl: '',
    adjectives: mixAdjectives(
      {
        gergin: ['Şüpheli', 'Gizemli', 'Tedirgin'],
        halo: ['Başarılı', 'Huzurlu', 'Örnek'],
        notr: ['Sıradan', 'Dikkatli', 'Günlük'],
      },
      [0, 6, 3, 1, 7, 4, 8, 2, 5]
    ),
    falseMemoryItems: [
      {
        id: 's1-fm1',
        statement: 'Öğrenci bahçe kapısı yanında çantasının ön gözünde anahtarını aradı.',
        inText: true,
        isTrap: false,
        explanation: 'Doğru! Bu bilgi haber cümlesinde doğrudan yer alıyordu.',
      },
      {
        id: 's1-fm2',
        statement: 'Öğrenci etrafı kollayarak çantasına gizli bir eşya sakladı.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde gizli eşya saklamak geçmiyordu; bunu karanlık ve soğuk ışık akla getirdi.',
      },
      {
        id: 's1-fm3',
        statement: 'Hava çok karardığı için okul görevlisi öğrenciyi uyardı.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde okul görevlisi veya uyarı bilgisi hiç yoktu; fotoğrafın akşam grisi zihni yanılttı.',
      },
    ],
    fairJudgmentCard: {
      title: 'Işık Kararınca Masum Bir An Bile Şüpheli Görünür!',
      fact: 'Üç fotoğrafta da öğrenci tamamen aynı yerde duruyor ve çantasından anahtarını çıkarıyor. Ancak soğuk mavi gölgeler güvenlik kamerası hissi vererek zihnimizde "gizli bir iş yapıyor" önyargısı oluşturuyor.',
      tip: 'Karanlık ve yüksek kontrastlı fotoğraflara bakarken zihnine gelen "şüpheli, gizemli" gibi sıfatları durdur; önce yazıda gerçekte ne yazdığına bak!',
      valueTitle: 'Adalet — Önyargısız Yargı',
      valueNote: 'Bir insanı veya arkadaşımızı fotoğrafının gölgesine bakarak haksız yere yargılamamak adalet değerinin temelidir.',
    },
  },
  {
    id: 'm2_s2',
    code: 'S2',
    difficulty: 'Kolay',
    title: 'SENARYO S2 — Renkli Plastik Okul Matarası',
    initialFrame: 'b',
    images: {
      a: '/media/modul2/modul2-s2a-matara-tekinsiz.jpg',
      b: '/media/modul2/modul2-s2b-matara-halo.jpg',
      c: '/media/modul2/modul2-s2c-matara-ham.jpg',
    },
    fallbackImage: '/media/modul2/modul2-s2b-matara-halo.jpg',
    neutralText: 'Bu plastik su matarası üç farklı renk seçeneğiyle satılmaktadır ve sıcak içecekler için uygun değildir.',
    web2EmbedUrl: '',
    adjectives: mixAdjectives(
      {
        gergin: ['Eski', 'Dayanıksız', 'Kalitesiz'],
        halo: ['Mucizevi', 'Lüks', 'Çok Sağlıklı'],
        notr: ['Plastik', 'Renkli', 'Standart'],
      },
      [3, 6, 0, 4, 7, 1, 5, 8, 2]
    ),
    falseMemoryItems: [
      {
        id: 's2-fm2',
        statement: 'Matara suyu 24 saat boyunca buz gibi tutan özel çelik katmana sahiptir.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde çelik katman değil plastik olduğu yazıyordu; altın parıltılı ışık ürünü aşırı kaliteli sandırdı.',
      },
      {
        id: 's2-fm1',
        statement: 'Matara plastikten üretilmiştir ve sıcak içecekler için uygun değildir.',
        inText: true,
        isTrap: false,
        explanation: 'Doğru! Bu teknik bilgi metinde açıkça yazıyordu.',
      },
      {
        id: 's2-fm3',
        statement: 'Spor uzmanları ve doktorlar bu matarayı her öğrenciye önermektedir.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde doktor veya uzman önerisi hiç geçmiyordu; bu Halo Etkisinin yarattığı bir abartıdır.',
      },
    ],
    fairJudgmentCard: {
      title: 'Altın Işık Sıradan Plastiği Lüks Gösterebilir!',
      fact: 'Reklam çekimlerinde arkadan verilen sıcak altın ışık (Halo Etkisi), en sıradan plastik ürünü bile mucizevi ve çok dayanıklı gibi algılatır. Ham gün ışığına geçtiğinde ürünün sade bir plastik şişe olduğunu hemen görürsün.',
      tip: 'Bir ürün fotoğrafı ne kadar parlıyorsa teknik özelliklerini o kadar dikkatli oku!',
      valueTitle: 'Akılcılık ve Tasarruf',
      valueNote:
        'Parlak ışıkların gözümüzü kamaştırmasına izin vermeden ürünün gerçek özelliklerine bakmak hem akılcılık hem de bilinçli tüketim alışkanlığı kazandırır.',
    },
  },
  {
    id: 'm2_s3',
    code: 'S3',
    difficulty: 'Orta',
    title: 'SENARYO S3 — Fen Laboratuvarında Mor Lahana Deneyi',
    initialFrame: 'a',
    images: {
      a: '/media/modul2/modul2-s3a-deney-tekinsiz.jpg',
      b: '/media/modul2/modul2-s3b-deney-halo.jpg',
      c: '/media/modul2/modul2-s3c-deney-ham.jpg',
    },
    fallbackImage: '/media/modul2/modul2-s3a-deney-tekinsiz.jpg',
    neutralText: 'Öğrenci, fen bilimleri dersinde öğretmeninin gözetiminde mor lahana suyunun renk değişimini inceledi.',
    web2EmbedUrl: '',
    adjectives: mixAdjectives(
      {
        gergin: ['Tehlikeli', 'Yasak', 'Korkutucu'],
        halo: ['Dâhi', 'Büyülü', 'Harika'],
        notr: ['Gözlemci', 'Ders İçi', 'Bilimsel'],
      },
      [0, 3, 6, 1, 7, 4, 2, 8, 5]
    ),
    falseMemoryItems: [
      {
        id: 's3-fm2',
        statement: 'Öğrenci izinsiz olarak tehlikeli kimyasalları karıştırıp duman çıkardı.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde tehlikeli kimyasal veya izinsiz deney yoktu; gözlüğe vuran sert soğuk-kırmızı ışık gerilim hissi yarattı.',
      },
      {
        id: 's3-fm3',
        statement: 'Patlama riski olduğu için laboratuvar acilen boşaltıldı.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde patlama riski geçmiyordu; karanlık gölgeler korkutucu bir senaryo uydurmamıza yol açtı.',
      },
      {
        id: 's3-fm1',
        statement: 'Öğrenci derste mor lahana suyunun renk değişimini inceledi.',
        inText: true,
        isTrap: false,
        explanation: 'Doğru! Haber cümlesindeki tek gerçek olay buydu.',
      },
    ],
    fairJudgmentCard: {
      title: 'Gerilim Işığı Sıradan Bir Fen Deneyini Bile Korkutucu Yapar!',
      fact: 'Mor lahana suyu, fen bilimleri derslerinde asit ve bazları güvenli biçimde görmek için kullanılan doğal bir ayraçtır. Ancak alttan gelen karanlık ve sert ışık (Chiaroscuro) masum bir ders deneyini korku filmi sahnesine dönüştürebilir.',
      tip: 'Haber fotoğraflarında karanlık fon ve sert yüz gölgeleri gördüğünde dur; panik yapmadan metindeki sakin bilgiyi kontrol et!',
      valueTitle: 'Sorgulayıcılık ve Öz Denetim',
      valueNote:
        'Korku veya heyecan uyandıran görseller karşısında aceleyle hüküm vermemek, kanıtı sakinlikle kontrol etmek öz denetim göstergesidir.',
    },
  },
  {
    id: 'm2_s4',
    code: 'S4',
    difficulty: 'Orta',
    title: 'SENARYO S4 — Kablolu Temel Kulaklık',
    initialFrame: 'b',
    images: {
      a: '/media/modul2/modul2-s4a-kulaklik-tekinsiz.jpg',
      b: '/media/modul2/modul2-s4b-kulaklik-halo.jpg',
      c: '/media/modul2/modul2-s4c-kulaklik-ham.jpg',
    },
    fallbackImage: '/media/modul2/modul2-s4b-kulaklik-halo.jpg',
    neutralText:
      'Kablolu bu kulaklık temel ses çıkışı sağlar; mikrofonu bulunmaz ve yüksek ses uzun süre kullanıldığında kulak yorgunluğu yapabilir.',
    web2EmbedUrl: '',
    adjectives: mixAdjectives(
      {
        gergin: ['Bozuk', 'Eski', 'Zayıf'],
        halo: ['Profesyonel', 'Kusursuz', 'Ödüllü'],
        notr: ['Kablolu', 'Temel', 'Mikrofonsuz'],
      },
      [3, 6, 0, 7, 4, 1, 5, 8, 2]
    ),
    falseMemoryItems: [
      {
        id: 's4-fm2',
        statement: 'Kablosuz bağlantı ve gürültü önleyici profesyonel mikrofona sahiptir.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Stüdyo ışığı kulaklığı çok lüks gösterdiği için zihnimiz onda olmayan kablosuz ve mikrofon özelliklerini uydurdu.',
      },
      {
        id: 's4-fm1',
        statement: 'Kulaklık kabloludur ve üzerinde mikrofon bulunmamaktadır.',
        inText: true,
        isTrap: false,
        explanation: 'Doğru! Bu bilgi metinde açıkça belirtilmişti.',
      },
      {
        id: 's4-fm3',
        statement: 'Saatlerce takılsa bile kulağı hiç yormayan özel ödüllü bir tasarımdır.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Aksine metinde uzun süre yüksek sesle kullanıldığında kulak yorgunluğu yapabileceği yazıyordu.',
      },
    ],
    fairJudgmentCard: {
      title: 'Stüdyo Işığı Eksik Özellikleri Gizler!',
      fact: 'Parlak kenar ışığı ve altın parlamalar, bir eşyada hiç bulunmayan özellikleri (kablosuzluk, ödüllü tasarım gibi) varmış gibi hatırlamamıza sebep olur. Oysa ham fotoğrafa ve metne dikkatle bakınca kablo ve mikrofonsuz tasarım açıkça görülür.',
      tip: 'Aşırı parlatılmış teknoloji ve eşya görsellerinde "olmayan özellikleri kendim mi ekliyorum?" diye sor!',
      valueTitle: 'Akılcılık ve Dürüstlük',
      valueNote:
        'Gerçek bilgiyi abartılı vitrin ışığından ayırabilmek bizi hem maddi yanılgılardan hem de yanlış kararlardan korur.',
    },
  },
  {
    id: 'm2_s5',
    code: 'S5',
    difficulty: 'Zor • Adalet Değeri',
    title: 'SENARYO S5 — Merdivende Tiyatro Provası',
    initialFrame: 'a',
    images: {
      a: '/media/modul2/modul2-s5a-tiyatro-tekinsiz.jpg',
      b: '/media/modul2/modul2-s5b-tiyatro-halo.jpg',
      c: '/media/modul2/modul2-s5c-tiyatro-ham.jpg',
    },
    fallbackImage: '/media/modul2/modul2-s5a-tiyatro-tekinsiz.jpg',
    neutralText:
      'İki sınıf arkadaşı teneffüste merdiven sahanlığında durarak yarınki tiyatro gösterisinin yüksek sesli repliğini prova etti.',
    web2EmbedUrl: '',
    adjectives: mixAdjectives(
      {
        gergin: ['Öfkeli', 'Kavgacı', 'Saldırgan'],
        halo: ['Neşeli', 'Şakacı', 'Uyumlu'],
        notr: ['Çalışkan', 'Rol Yapan', 'Konuşan'],
      },
      [0, 6, 3, 7, 1, 4, 2, 8, 5]
    ),
    falseMemoryItems: [
      {
        id: 's5-fm1',
        statement: 'İki sınıf arkadaşı teneffüste tiyatro gösterisinin repliğini prova etti.',
        inText: true,
        isTrap: false,
        explanation: 'Doğru! İki arkadaş yalnızca tiyatro repliğini çalışıyordu.',
      },
      {
        id: 's5-fm2',
        statement: 'İki öğrenci teneffüste tartışıp birbirine sinirlenerek kavga çıkardı.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Kırmızı-mavi sert ışık el hareketini kavga gibi algılattı; oysa metinde kavga hiç geçmiyordu.',
      },
      {
        id: 's5-fm3',
        statement: 'Nöbetçi öğretmen gelerek iki öğrenciyi uyardı.',
        inText: false,
        isTrap: true,
        explanation:
          'Sahte Bellek Tuzağı! Metinde nöbetçi öğretmen veya uyarı yer almıyordu; beynimiz gerilim hikâyesini kendi kendine tamamladı.',
      },
    ],
    fairJudgmentCard: {
      title: 'Tek Bir Kare ve Sert Işık İki Arkadaşı Kavgacı Gösterebilir!',
      fact: 'Hareketli bir konuşma anı dondurulup üzerine soğuk mavi ve kırmızı gölgeler eklendiğinde, elinde tiyatro metni tutan iki arkadaş bile tartışıyormuş gibi görünür. Üçlü Perdeyi Ham Gün Işığına çektiğinde gerçeğin ne kadar sade olduğunu gördün.',
      tip: 'İnsanlar hakkındaki bir paylaşımı yorumlamadan önce dur; ışığı ve başlığı bir kenara bırakıp gerçek bağlamı sor!',
      valueTitle: 'Adalet, Dostluk ve Saygı',
      valueNote:
        'Bağlamından koparılmış ve sert ışıkla çerçevelenmiş bir kareye bakarak başkaları hakkında "suçlu veya kavgacı" hükmü vermemek, adalet ve insan haklarına saygının en önemli gereğidir.',
    },
  },
];

export const MODUL2_CROSS_EXAM = {
  instruction:
    'Şimdi sıra Çapraz Sorgu Matrisinde! Aşağıdaki 6 cümleyi oku; her birini Nesnel Kanıt (Metinde Doğrudan Yazan) veya Piksel Yorumu (Işığın Ürettiği Önyargı) kutusuna yerleştir.',
  boxes: [
    {
      id: 'kanit',
      title: 'Nesnel Kanıt (Metinde Doğrudan Yazan)',
      badge: 'DOĞRUDAN KANIT',
      imageUrl: '/media/modul2/modul2-slayt3-sahte-bellek.jpg',
    },
    {
      id: 'yorum',
      title: 'Piksel Yorumu (Işığın Ürettiği Önyargı)',
      badge: 'ÖNYARGI / SAHTE BELLEK',
      imageUrl: '/media/modul2/modul2-slayt2-tekinsiz-isik.jpg',
    },
  ],
  cards: [
    {
      id: 'ce-1',
      text: 'Öğrenci, okul çıkışında sırt çantasının ön gözünde evinin anahtarını aradı.',
      correctBox: 'kanit',
      feedback: 'Doğru! Hiçbir duygu veya tahmin eklenmeden doğrudan gözlenen nesnel kanıttır.',
    },
    {
      id: 'ce-2',
      text: 'Karanlık ve mavi ışıkta çantasını karıştırdığı için gizli bir eşya saklıyor olabilir.',
      correctBox: 'yorum',
      feedback: 'Tam isabet! Bu cümle metinde yoktur; tamamen soğuk ışığın ürettiği bir piksel önyargısıdır.',
    },
    {
      id: 'ce-4',
      text: 'Altın parıltılı sunumu nedeniyle bu ürünün doktorların önerdiği özel çelik matara olduğu anlaşılır.',
      correctBox: 'yorum',
      feedback: 'Yakalandı! Halo ışığından etkilenip metinde olmayan özellikleri uyduran bir sahte bellek yorumudur.',
    },
    {
      id: 'ce-3',
      text: 'Bu plastik su matarası sıcak içecekler için uygun değildir ve üç renk seçeneği vardır.',
      correctBox: 'kanit',
      feedback: 'Doğru! Ürünün doğrulanabilir ve abartısız teknik bilgisidir.',
    },
    {
      id: 'ce-6',
      text: 'Kırmızı ve sert gölgeli fotoğrafta elini kaldırdığına göre arkadaşına bağırıp kavga çıkarmıştır.',
      correctBox: 'yorum',
      feedback: 'Harika tespit! Sert ışığa ve dondurulmuş tek bir el hareketine bakılarak üretilmiş haksız bir önyargıdır.',
    },
    {
      id: 'ce-5',
      text: 'İki sınıf arkadaşı merdiven sahanlığında yarınki tiyatro gösterisinin repliğini prova etti.',
      correctBox: 'kanit',
      feedback: 'Doğru! Olayın gerçek bağlamını tarafsız biçimde anlatan nesnel kanıttır.',
    },
  ],
};

export const MODUL2_CLOSING = {
  valuesQuestion:
    'Sadece bir fotoğrafın karanlık veya aşırı parlak ışığına bakarak bir kişi ya da eşya hakkında acele karar verdiğimizde hangi iki temel değerimizi korumak için kendimizi durdurmalıyız?',
  valuesOptions: [
    {
      id: 'm2-val-celdirici',
      label: 'İlk İzlenim Hızı: Fotoğrafın bende uyandırdığı ilk duyguya güvenerek metne bakmadan hızlıca yorum yapabilirim.',
      isCorrect: false,
      warning:
        'Dikkat! Işığın ilk hissettirdiğine göre acele hüküm vermek Piksel Önyargısı ve Sahte Bellek tuzağına düşmemize yol açar!',
    },
    {
      id: 'm2-val-adalet',
      label: 'Adalet (Önyargısız Yargı): Kimseyi fotoğrafının gölgesine veya rengine bakarak haksız yere suçlamam.',
      isCorrect: true,
    },
    {
      id: 'm2-val-akil',
      label: 'Akılcılık ve Öz Denetim: Duygularımı tetikleyen ışık efektlerini fark eder, önce metindeki kanıta bakarım.',
      isCorrect: true,
    },
  ],
  reflectionPrompt:
    'Üçlü Bağlam Perdesini kaydırdığında seni en çok şaşırtan sahne hangisiydi ve neden? Kısaca 1 cümleyle yaz:',
  celebration: {
    imageUrl: '/media/modul2/modul2-24-kapanis-kutlama.jpg',
    badgeImageUrl: '/media/modul2/rozet-modul2-piksel-kalkani.jpg',
    xp: 250,
    rankTitle: 'Piksel Müfettişi',
    badgeTitle: 'Piksel Kalkanı',
    message:
      'Tebrikler Piksel Müfettişi! Artık soğuk gölgelerin önyargı üretmesine de altın parıltıların kusurları gizlemesine de izin vermiyorsun. Sıradaki durağımızda kısa dikey videolardaki ilk 3 saniye şokunu durdurmayı öğreneceğiz: Modül 3 — İlk 3 Saniye Kancası ve 3S Protokolü seni bekliyor!',
  },
};
