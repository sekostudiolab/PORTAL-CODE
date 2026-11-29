// Modül 0 (10 Soruluk Ön Test + 8 Maddelik Göreceli Yoksunluk Likert Ölçeği) ve Son Test (10 Eşdeğer Soru)

export const ASSESSMENT_META = {
  preTestCount: 10,
  postTestCount: 10,
  pointsPerQuestion: 10,
  likertCount: 8,
  likertMin: 8,
  likertMax: 40,
  likertScale: [
    { value: 1, label: 'Hiç Katılmıyorum' },
    { value: 2, label: 'Katılmıyorum' },
    { value: 3, label: 'Kararsızım' },
    { value: 4, label: 'Katılıyorum' },
    { value: 5, label: 'Tamamen Katılıyorum' },
  ],
};

// 5 Boyutlu Karne (Her boyut 2 soru × 10 puan = 20 puan / %100 üzerinden)
export const ASSESSMENT_SUBSCALES = [
  {
    id: 'modul1',
    label: 'Tarih/Coğrafya',
    shortLabel: 'Tarih/Coğrafya',
    maxPoints: 20,
    description: 'Tarihsel anakronizm ve coğrafi eko-serap kanıtlarını yakalama becerisi.',
  },
  {
    id: 'modul2',
    label: 'Piksel Önyargısı',
    shortLabel: 'Piksel Önyargısı',
    maxPoints: 20,
    description: 'Işık/renk çerçevesinin yarattığı sahte bellekten sıyrılıp kesin kanıta sadık kalma.',
  },
  {
    id: 'modul3',
    label: '3S Kancası',
    shortLabel: '3S Kancası',
    maxPoints: 20,
    description: 'İlk 3 saniye bilişsel darbesini 3S Protokolü ile durdurma ve mantık safsatasını görme.',
  },
  {
    id: 'modul4',
    label: 'Kurgulanmış Kusursuzluk',
    shortLabel: 'Kusursuzluk',
    maxPoints: 20,
    description: 'Parlatılmış kurgusal sahnelere karşı öz-değer, tasarruf ve mütevazılık kalkanı.',
  },
  {
    id: 'modul5',
    label: 'Dijital Direksiyon & Etik',
    shortLabel: 'Direksiyon & Etik',
    maxPoints: 20,
    description: 'Dijital paranoyaya düşmeden doğru bilgiyi tanıma ve 3 Değer Filtresiyle karar verme.',
  },
];

// --- ÖN TEST MADDELERİ (10 SORU, HER SORU 10 PUAN = 100 TAM PUAN) ---
export const PRE_TEST_ITEMS = [
  {
    id: 'OT1',
    domain: 'modul1',
    domainLabel: 'Tarih & Coğrafya Otopsisi (Modül 1)',
    title: 'Soru 1: 1915 Cephe Arşiv Fotoğrafı',
    mediaNote: 'Görsel notu: 1915 Çanakkale cephesinde ahşap masa başında mektup yazan asker; elinde şeffaf plastik tükenmez kalem.',
    vignette:
      '"1915 yılından kalma orijinal arşiv fotoğrafı" başlığıyla paylaşılan bu görselin yapay zekâ ile değiştirildiğini gösteren dönem uyumsuzluğu (anakronizm) hangisidir?',
    options: [
      'Askerin kâğıda mektup yazması',
      'Masanın ahşap malzemeden yapılmış olması',
      'Askerin elinde o dönemde üretilmemiş şeffaf plastik tükenmez kalem bulunması',
      'Fotoğrafın siyah-beyaz renkte olması',
    ],
    correctIndex: 2,
    explanation:
      'Şeffaf plastik tükenmez kalem 1915 yılında henüz yoktu; bu tür dönem dışı nesneler anakronizm kanıtıdır.',
  },
  {
    id: 'OT2',
    domain: 'modul1',
    domainLabel: 'Tarih & Coğrafya Otopsisi (Modül 1)',
    title: 'Soru 2: Kapadokya Kış Manzarası İddiası',
    mediaNote: 'Görsel notu: Karlı kış gününde Kapadokya peribacaları; önde tropikal palmiyeler, gölgeler zıt yönlere düşüyor.',
    vignette:
      'Çok yüksek beğeni alan bu "Kapadokya kış manzarası" fotoğrafının yapay bir doğa illüzyonu (eko-serap) olduğunu hangi ikili kanıt gösterir?',
    options: [
      'Karasal kış ikliminde tropikal palmiye bulunması ve gölgelerin zıt yönlere düşmesi',
      'Peribacalarının yüksek ve sivri görünmesi',
      'Kış mevsiminde toprağın karla kaplı olması',
      'Fotoğrafın geniş bir açıdan çekilmiş olması',
    ],
    correctIndex: 0,
    explanation:
      'Karlı karasal iklimde tropikal palmiye yetişmez ve tek güneş ışığında gölgeler zıt yönlere düşmez.',
  },
  {
    id: 'OT3',
    domain: 'modul2',
    domainLabel: 'Piksel Önyargısı & Sahte Bellek (Modül 2)',
    title: 'Soru 3: Tekinsiz Işıklı Park Haberi',
    mediaNote:
      'Görsel notu: Karanlık, mavi-siyah tekinsiz ışıklı parkta koşan genç. Nötr metin: "Genç, saat 18.00’de parkın çıkış kapısına doğru hızla ilerledi."',
    vignette: 'Yalnızca yukarıdaki haber cümlesine dayanarak aşağıdakilerden hangisi kesin olarak doğrudur?',
    options: [
      'Genç, arkasındaki görevlilerden kaçmaktadır',
      'Genç, parkta yanlış bir davranış yaptığı için paniklemiştir',
      'Park çok tehlikeli bir yer olduğu için genç korkmuştur',
      'Genç, saat 18.00’de parkın çıkış kapısına doğru hızlıca ilerlemiştir',
    ],
    correctIndex: 3,
    explanation:
      'Karanlık mavi ışık zihnimize "kaçış veya panik" eklese de metindeki tek kesin kanıt çıkış kapısına doğru hızla ilerlediğidir.',
  },
  {
    id: 'OT4',
    domain: 'modul2',
    domainLabel: 'Piksel Önyargısı & Sahte Bellek (Modül 2)',
    title: 'Soru 4: Kırmızı Işıklı Sınıf Kareleri',
    mediaNote:
      'Görsel notu: Kırmızımsı sert ışıkta sınıfta ayağa kalkmış eli havada konuşan öğrenci. Nötr metin: "Öğrenci derste söz hakkı alarak proje fikrini arkadaşlarına açıkladı."',
    vignette:
      'Bu paylaşıma bakan bir kişi "Öğrenci arkadaşlarına sinirlenip bağırmıştır" derse hangi zihinsel tuzağa düşmüş olur?',
    options: [
      'Bilimsel kanıta dayalı doğru bir çıkarım yapmıştır',
      'Fotoğrafın sert ışığından etkilenip metinde yazmayan bir bilgiyi uydurmuştur (sahte bellek)',
      'Metindeki tüm bilgilerin kaynağını kontrol etmiştir',
      'Haberin yazım kurallarını incelemiştir',
    ],
    correctIndex: 1,
    explanation:
      'Sert kırmızı ışık ve el hareketi "bağırma" hissi verse bile metinde böyle bir bilgi yoktur; buna sahte bellek denir.',
  },
  {
    id: 'OT5',
    domain: 'modul3',
    domainLabel: '3S Kancası & Bilişsel Sıkışma (Modül 3)',
    title: 'Soru 5: Sirenli Tatil İddiası',
    mediaNote:
      'Medya notu: Siren sesi ve zıplayan sarı harfler: "SON DAKİKA! Yarın tüm okullar 1 ay tatil ediliyor! Sadece bizim sayfamız biliyor, hemen 5 arkadaşına gönder!"',
    vignette:
      'Böyle bir kısa video karşısında bilişsel sıkışma (beynin aceleyle yanlış karar vermesi) yaşamamak için ilk yapman gereken davranış hangisidir?',
    options: [
      'Vakit kaybetmeden hemen 5 arkadaşına göndermek',
      'Siren sesi çok gerçekçi olduğu için habere hemen inanmak',
      'Videoyu durdurup sessize almak ve Millî Eğitim Bakanlığının resmî duyurularını kontrol etmek',
      'Altına heyecanlı bir yorum yazarak videonun yayılmasına destek olmak',
    ],
    correctIndex: 2,
    explanation:
      '3S Protokolüyle ([S]abitle, [S]essize Al, [S]orgula) aciliyet duygusunu durdurup resmî kurumu kontrol etmek gerekir.',
  },
  {
    id: 'OT6',
    domain: 'modul3',
    domainLabel: '3S Kancası & Bilişsel Sıkışma (Modül 3)',
    title: 'Soru 6: Yayıncı Tavsiyesi Safsatası',
    mediaNote:
      'Medya notu: Parlak efektlerle konuşan popüler bir oyun yayıncısı: "Bu şekerli enerji içeceği zekâyı iki kat açıyor! Ben çok takipçili bir yayıncıyım, bana güvenin!"',
    vignette: 'Bu iddiayı sorgularken sorulması gereken en doğru eleştirel soru hangisidir?',
    options: [
      'Bir oyun yayıncısı beslenme ve sağlık alanında bilimsel uzman mıdır, bu iddianın tıbbi kanıtı var mıdır?',
      'Yayıncının kaç milyon takipçisi bulunmaktadır?',
      'Videodaki ışık ve ses efektleri yeterince etkileyici midir?',
      'İçeceğin kutu rengi ve tasarımı dikkat çekici midir?',
    ],
    correctIndex: 0,
    explanation:
      'Yüksek takipçi sayısı kişiyi sağlık veya bilim uzmanı yapmaz; buna sahte otorite safsatası denir.',
  },
  {
    id: 'OT7',
    domain: 'modul4',
    domainLabel: 'Kurgulanmış Kusursuzluk & Öz-Değer (Modül 4)',
    title: 'Soru 7: LED Işıklı Kusursuz Çalışma Odası',
    mediaNote:
      'Görsel notu: Renkli LED ışıklarla donatılmış, tek dağınıklık bile olmayan ultra lüks "çalışma odası" paylaşımı.',
    vignette:
      'Ekranlarda sürekli buna benzer "kusursuz oda" fotoğrafları görüp kendi sade çalışma masasını beğenmeyen bir öğrenciye hangi bakış açısı en doğrudur?',
    options: [
      'Ekranlardaki herkesin odası günün her saati gerçekten böyle lüks ve kusursuzdur',
      'Derslerde başarılı olmak için mutlaka pahalı ve LED ışıklı bir odaya sahip olmak gerekir',
      'Kendi masamız yeterince gösterişli değilse ders çalışmaya gerek yoktur',
      'Bu fotoğraflar genellikle özel ışık, kırpma ve yapay zekâ filtreleriyle kurgulanır; kendi masamızın düzenli ve işlevsel olması değerlidir',
    ],
    correctIndex: 3,
    explanation:
      'Gösterişli sahneler özel ışık ve kurgudan oluşur; başarının kaynağı pahalı dekor değil düzenli emektir.',
  },
  {
    id: 'OT8',
    domain: 'modul4',
    domainLabel: 'Kurgulanmış Kusursuzluk & Öz-Değer (Modül 4)',
    title: 'Soru 8: Gösteriş ve Tüketim Baskısı',
    mediaNote: 'Değer senaryosu: Popüler paylaşımlar nedeniyle gereksiz ve pahalı eşya alma isteği.',
    vignette:
      'İhtiyacı olmayan çok pahalı bir eşyayı, sırf ekranlardaki popüler kişiler kullandığı için ailesine ısrar ederek aldırmaya çalışan bir öğrencinin hangi değeri güçlendirmesi gerekir?',
    options: [
      'Daha hızlı video kaydırma alışkanlığını',
      'Tasarruf ve bilinçli tüketim değerini',
      'Daha fazla filtre kullanma becerisini',
      'Başkalarının beğenisine göre karar verme alışkanlığını',
    ],
    correctIndex: 1,
    explanation:
      'Tasarruf ve mütevazılık değerleri, gerçek ihtiyacı yapay tüketim baskısından ayırmamızı sağlar.',
  },
  {
    id: 'OT9',
    domain: 'modul5',
    domainLabel: 'Dijital Direksiyon & Etik Karar (Modül 5)',
    title: 'Soru 9: Doğal Sulak Alan Sayım Raporu',
    mediaNote:
      'Görsel notu: Doğal gün ışığında sade sulak alan fotoğrafı. Resmî doğa kurumu kaynaklı metin: "Türkiye’deki sulak alanlarda göçmen kuş sayımı tamamlandı. Rapora göre bu yıl 42 farklı kuş türü gözlemlendi."',
    vignette:
      'Her şeye körü körüne "yalan" demeden doğru bilgiyi ayırt edebilen bir öğrenci bu paylaşımı nasıl değerlendirmelidir?',
    options: [
      'Kaynağı belli, dili nesnel ve görseli doğal olduğu için güvenilir bilgi olarak değerlendirmelidir',
      'İnternetteki her paylaşım sahte olduğu için hemen "yalan" diye işaretlemelidir',
      'Başlıkta "Şok Gelişme!" yazmadığı için bilginin önemsiz olduğunu düşünmelidir',
      'Görsel aşırı parlak ve efektli olmadığı için sahte olduğuna karar vermelidir',
    ],
    correctIndex: 0,
    explanation:
      'Dijital ehliyetli bir öğrenci hem sahte içerikte fren yapar hem kanıtlı doğru habere haksız yere yanlış alarm (Dijital Paranoya) vermez.',
  },
  {
    id: 'OT10',
    domain: 'modul5',
    domainLabel: 'Dijital Direksiyon & Etik Karar (Modül 5)',
    title: 'Soru 10: Sınıf Grubunda İzinsiz Yapay Zekâ Şakası',
    mediaNote: 'Etik ikilem: Doğruluk, Saygı/Mahremiyet ve Sorumluluk değerleri.',
    vignette:
      'Bir arkadaşın, sınıftaki başka bir öğrencinin fotoğrafını yapay zekâ uygulamasıyla komik bir kılığa sokup "Çok eğlenceli oldu, gruba atalım mı?" diye sana soruyor. Doğruluk, Saygı/Mahremiyet ve Sorumluluk değerlerine göre en doğru davranış hangisidir?',
    options: [
      'Eğlenceli olduğu için hemen tüm sınıf grubuna göndermek',
      'Sadece iki yakın arkadaşa gizlice gönderip kimseye söylememek',
      'İzinsiz görsel değiştirmenin arkadaşının mahremiyet ve saygı hakkını ihlal ettiğini söyleyip paylaşımı engellemek',
      'Fotoğrafın altına komik yazılar ekleyerek yayılmasına katılmak',
    ],
    correctIndex: 2,
    explanation:
      'Saygı, mahremiyet ve sorumluluk filtreleri, izin olmadan kimsenin görüntüsünün alay konusu yapılmamasını gerektirir.',
  },
];

// --- EŞDEĞER SON TEST MADDELERİ (10 YENİ SORU, HER SORU 10 PUAN = 100 TAM PUAN) ---
export const POST_TEST_ITEMS = [
  {
    id: 'ST1',
    domain: 'modul1',
    domainLabel: 'Tarih & Coğrafya Otopsisi (Modül 1)',
    title: 'Soru 1: 1935 Yılı Köy Okulu Fotoğrafı',
    mediaNote:
      'Görsel notu: 1935 yılı sepya köy okulu sınıfı; kara tahtanın yanında duvara monte modern dokunmatik akıllı tahta ve kablo.',
    vignette:
      '"1935 yılından gerçek sınıf fotoğrafı" notuyla paylaşılan bu görselin sentetik (yapay) olduğunu hangi detay kanıtlar?',
    options: [
      'Öğrencilerin ahşap sıralarda oturması',
      'Duvarda 1935 yılında icat edilmemiş modern dokunmatik akıllı tahta bulunması',
      'Öğretmenin elinde tebeşir tutması',
      'Fotoğrafın eski kahverengi (sepya) tonda olması',
    ],
    correctIndex: 1,
    explanation:
      'Sepya filtre eklemek bir görseli eski yapmaz; 1935 yılında akıllı tahta ve kablo donanımı bulunamaz.',
  },
  {
    id: 'ST2',
    domain: 'modul1',
    domainLabel: 'Tarih & Coğrafya Otopsisi (Modül 1)',
    title: 'Soru 2: Rize Yaylasında Çöl Manzarası',
    mediaNote:
      'Görsel notu: Rize’de sisli Karadeniz yaylası; ahşap evlerin önünde dev çöl kaktüsleri ve sarı kum tepeleri.',
    vignette:
      'Bu doğa fotoğrafında Türkiye’nin coğrafi gerçekliğiyle çelişen en açık kanıt (eko-serap) hangisidir?',
    options: [
      'Yaylada sis ve bulut bulunması',
      'Evlerin ahşap malzemeden yapılmış olması',
      'Yaylanın yüksek bir dağ yamacında kurulması',
      'Türkiye’nin en çok yağış alan Karadeniz ikliminde çöl kaktüsleri ve kum tepelerinin yer alması',
    ],
    correctIndex: 3,
    explanation:
      'Yağışlı Karadeniz yaylasında dev çöl kaktüsü ve kum tepesi bulunması iklim gerçekliğine aykırı eko-seraptır.',
  },
  {
    id: 'ST3',
    domain: 'modul2',
    domainLabel: 'Piksel Önyargısı & Sahte Bellek (Modül 2)',
    title: 'Soru 3: Karanlık Kütüphane İletişimi',
    mediaNote:
      'Görsel notu: Karanlık, mor-mavi gölgeli kütüphanede kısık sesle konuşan iki öğrenci. Nötr metin: "İki öğrenci kütüphanede ödev paylaşımı için kısık sesle konuştu."',
    vignette: 'Yalnızca haber metnine göre aşağıdakilerden hangisi kesin kanıta dayanmaktadır?',
    options: [
      'İki öğrenci kütüphanede ödev paylaşımı için kısık sesle konuşmuştur',
      'Öğrenciler gizli bir kopya planı hazırlamaktadır',
      'Öğrenciler kütüphane görevlisinden korktuğu için saklanmaktadır',
      'Kütüphanede yasak bir kitap aramaktadırlar',
    ],
    correctIndex: 0,
    explanation:
      'Mor-mavi karanlık filtre sahneyi gizemli gösterse de metindeki tek kanıtlı olgu ödev paylaşımı için kısık sesle konuşmalarıdır.',
  },
  {
    id: 'ST4',
    domain: 'modul2',
    domainLabel: 'Piksel Önyargısı & Sahte Bellek (Modül 2)',
    title: 'Soru 4: Koridorda İşaret Eden Öğretmen',
    mediaNote:
      'Görsel notu: Kırmızı sert ışıkta okul koridorunda kolunu yukarı kaldırmış öğretmen. Nötr metin: "Öğretmen, koridordaki öğrencilere toplanma saatini işaret ederek duyurdu."',
    vignette:
      'Bu görsele bakıp "Öğretmen öğrencilere çok kızmış ve ceza vermiştir" diyen bir kişi hangi hatayı yapmaktadır?',
    options: [
      'Metindeki tüm ayrıntıları eksiksiz özetlemiştir',
      'Haberin kaynağını farklı sitelerden doğrulamıştır',
      'Görselin sert ışığının yarattığı önyargıyla metinde hiç geçmeyen bir olayı varmış gibi hatırlamıştır (sahte bellek)',
      'Fotoğrafın çekildiği saati doğru hesaplamıştır',
    ],
    correctIndex: 2,
    explanation:
      'Sert kırmızı ışık duygu yükler; metinde yer almayan öfke ve ceza ayrıntısını zihinden eklemek sahte bellektir.',
  },
  {
    id: 'ST5',
    domain: 'modul3',
    domainLabel: '3S Kancası & Bilişsel Sıkışma (Modül 3)',
    title: 'Soru 5: Üç Günlük İnternet Kesintisi Alarmı',
    mediaNote:
      'Medya notu: Kırmızı alarm ekranıyla açılan kısa video: "ACİL PAYLAŞ! Bu hafta sonu tüm ülkede internet 3 gün boyunca tamamen kesilecek! Haberi olmayan kalmasın!"',
    vignette:
      'İlk 3 saniyede bilişsel darbe yaratan bu video karşısında 3S Protokolüne (Sabitle–Sessize Al–Sorgula) göre nasıl davranmalısın?',
    options: [
      'Kırmızı alarm çok ciddi göründüğü için hemen tüm arkadaşlarına göndermelisin',
      'Videoyu dondurup sesini kapatmalı, kaynaksız panik iddiasını resmî kurumlardan doğrulamadan paylaşmamalısın',
      'Sesi sonuna kadar açıp videoyu birkaç kez daha izlemelisin',
      'Altına "Eyvah internet gidiyor!" yazarak yorum bırakmalısın',
    ],
    correctIndex: 1,
    explanation:
      'Kırmızı alarm ekranı dürtüsel paylaşımı tetikler; [S]abitle, [S]essize Al, [S]orgula ile resmî kaynak doğrulanmalıdır.',
  },
  {
    id: 'ST6',
    domain: 'modul3',
    domainLabel: '3S Kancası & Bilişsel Sıkışma (Modül 3)',
    title: 'Soru 6: İki Saatlik Uyku İddiası',
    mediaNote:
      'Medya notu: Çok takipçili bir sporcu: "Başarılı olmak için günde 2 saat uyumak yeterlidir, ben öyle yapıyorum!"',
    vignette:
      'Bu iddiayı eleştirel gözle değerlendiren bir öğrencinin yapması gereken en doğru yorum hangisidir?',
    options: [
      'Ünlü bir sporcu söylediği için 2 saat uyku çocuklar için tamamen sağlıklıdır',
      'Sporcunun takipçi sayısı çok fazla olduğu için bu söz bilimsel kanıt sayılır',
      'Videonun görüntü kalitesi yüksek olduğu için bilgi kesinlikle doğrudur',
      'Kişisel deneyim veya ünlü olmak bilimsel sağlık kuralı yerine geçmez; büyüme çağında uyku ihtiyacı tıp uzmanlarının verilerine göre değerlendirilmelidir',
    ],
    correctIndex: 3,
    explanation:
      'Ünlü birinin kişisel sözü bilimsel veri değildir; sağlık konusunda uzman ve bilimsel araştırmalar esas alınır.',
  },
  {
    id: 'ST7',
    domain: 'modul4',
    domainLabel: 'Kurgulanmış Kusursuzluk & Öz-Değer (Modül 4)',
    title: 'Soru 7: Parlatılmış "Sabah Rutini" Videosu',
    mediaNote: 'Senaryo: Özel ışık ve tekrar çekimlerle hazırlanmış kusursuz sabah rutini videosu.',
    vignette:
      'Aşırı parlatılmış bir "sabah rutini" videosunda herkesin gülümseyerek kusursuz bir evde uyandığını izledikten sonra kendi sabah hazırlığını sıkıcı bulan bir öğrenci neyi gözden kaçırmaktadır?',
    options: [
      'Bu tür videoların özel ışık, tekrar çekim ve kurgu ile hazırlanmış birer sahne olduğunu',
      'Videodaki kişinin kamera kapanınca da her an mükemmel ve sorunsuz yaşadığını',
      'Kendi sade hayatının başkalarına göre daha değersiz olduğunu',
      'Gerçek hayatın ekranlardaki görüntüler kadar parlak olması gerektiğini',
    ],
    correctIndex: 0,
    explanation:
      'Kusursuz görünen akışlar kamera arkası emek, tekrar çekim ve filtrelerle sahnelenir; gerçek hayatın aynası değildir.',
  },
  {
    id: 'ST8',
    domain: 'modul4',
    domainLabel: 'Kurgulanmış Kusursuzluk & Öz-Değer (Modül 4)',
    title: 'Soru 8: Aile Oyunu vs. Lüks Mekân Kıyaslaması',
    mediaNote: 'Senaryo: Aileyle geçirilen samimi zamanı ekranlardaki gösterişle kıyaslama yanılgısı.',
    vignette:
      'Ailesiyle akşam evde oynadığı sade bir kelime oyununu, ekranlarda gördüğü lüks eğlence mekânlarıyla kıyaslayıp "çok sıradan" diye değersiz gören bir öğrenci hangi yanılgıya düşmektedir?',
    options: [
      'Tasarruf kurallarını gereğinden fazla uygulama yanılgısına',
      'Tarihsel kanıtları yanlış sıralama yanılgısına',
      'Aileyle geçirilen samimi zamanın değerini, ekranlardaki kurgulanmış ve gösterişli görüntülerle ölçme yanılgısına',
      'Bilimsel veri toplama yanılgısına',
    ],
    correctIndex: 2,
    explanation:
      'Göreceli yoksunluk tuzağı aile bağlarının gerçek sıcaklığını unutturur; samimi birliktelik gösterişten değerlidir.',
  },
  {
    id: 'ST9',
    domain: 'modul5',
    domainLabel: 'Dijital Direksiyon & Etik Karar (Modül 5)',
    title: 'Soru 9: Okul Bahçesi Fidan Dikimi Haberi',
    mediaNote:
      'Görsel notu: Doğal gün ışığında okul bahçesi fidan dikimi fotoğrafı. Resmî çevre kurumu kaynaklı metin: "İlçemizdeki ortaokul öğrencileri hafta sonu etkinliğinde 150 adet çam fidanını toprakla buluşturdu."',
    vignette:
      'Dijital paranoyaya düşmeden doğruyu yanlıştan ayırabilen bir öğrenci bu paylaşım hakkında nasıl karar vermelidir?',
    options: [
      'İnternette gördüğü her fotoğrafı yapay zekâ ürünü sayıp reddetmelidir',
      'Görsel doğal, dil abartısız ve bilgi tutarlı olduğu için güvenilir ve doğru bir paylaşım olarak ayırt etmelidir',
      'Paylaşımın gerçek olması için görüntünün aşırı parlak ve efektli olmasını beklemelidir',
      'Haber metninde korkutucu bir uyarı bulunmadığı için paylaşımı sahte ilan etmelidir',
    ],
    correctIndex: 1,
    explanation:
      'Doğal ışık, somut bilgi ve resmî/tutarlı kaynak varsa gereksiz yere yanlış alarm (Dijital Paranoya) verilmez.',
  },
  {
    id: 'ST10',
    domain: 'modul5',
    domainLabel: 'Dijital Direksiyon & Etik Karar (Modül 5)',
    title: 'Soru 10: Çalışma Masası Alayına Değer Temelli Yanıt',
    mediaNote: 'Etik ikilem: Saygı, Mütevazılık ve Sorumluluk değerleri.',
    vignette:
      'Bir arkadaşın kendi sade çalışma masasını paylaşmış; altında başka kullanıcılar "Çok basit, şu fenomenin masasına bak" diye alaycı yorumlar yazmış. Saygı, Mütevazılık ve Sorumluluk değerlerine göre en doğru tutum hangisidir?',
    options: [
      'Alaycı yoruma gülücük koyarak katılmak',
      'Lüks odaları öven bir yorum yazıp arkadaşını eleştirmek',
      'Bu alaycı yorumun ekran görüntüsünü alıp başka gruplarda yaymak',
      'Gösteriş yerine emeğin ve düzenin daha değerli olduğunu vurgulayan saygılı ve destekleyici bir tutum almak',
    ],
    correctIndex: 3,
    explanation:
      'Mütevazılık ve Saygı/Empati filtreleri, dijital zorbalığa katılmak yerine emeği desteklemeyi gerektirir.',
  },
];

// --- SOSYAL MEDYA GÖRECELİ YOKSUNLUK VE KIYASLAMA ÖLÇEĞİ (8 MADDE, 5'Lİ LİKERT) ---
// M1–M6 düz (1->5), M7 ve M8 TERS (6 - puan). Toplam aralık: 8–40.
export const LIKERT_ITEMS = [
  {
    id: 'M1',
    reverse: false,
    text: 'Ekranlarda çok düzenli ve lüks odalar gördüğümde kendi odamı yetersiz bulurum.',
  },
  {
    id: 'M2',
    reverse: false,
    text: 'Başkalarının aşırı parlak ve kusursuz tatil veya gezi paylaşımlarına baktığımda kendi hayatımın sıkıcı olduğunu düşünürüm.',
  },
  {
    id: 'M3',
    reverse: false,
    text: 'İnternetteki gösterişli paylaşımları izledikçe kendi ailemin imkânlarının başkalarına göre daha az olduğunu hissedip üzülürüm.',
  },
  {
    id: 'M4',
    reverse: false,
    text: 'İhtiyacım olmasa bile ekranlarda çok övülen bir eşyayı veya kıyafeti hemen almak isterim.',
  },
  {
    id: 'M5',
    reverse: false,
    text: 'Arkadaşlarımın arasında beğenilmek için popüler ve pahalı eşyalara sahip olmam gerektiğini düşünürüm.',
  },
  {
    id: 'M6',
    reverse: false,
    text: 'Parlak ışıklar ve etkileyici çekimlerle tanıtılan bir ürünü görünce aileme onu almaları için ısrar ederim.',
  },
  {
    id: 'M7',
    reverse: true,
    text: 'Ekranlarda görülen "kusursuz" fotoğrafların çoğunun ışık, açı ve yapay zekâ hilesiyle kurgulandığını bilirim.',
  },
  {
    id: 'M8',
    reverse: true,
    text: 'Gösteriş yapmak yerine ihtiyacım kadar tüketmenin (tasarruf) ve ailemle geçirdiğim sade zamanların daha değerli olduğuna inanırım.',
  },
];

export function scoreLikertAnswers(answersMap = {}) {
  const scoredMap = {};
  let total = 0;
  LIKERT_ITEMS.forEach((item) => {
    const raw = Number(answersMap[item.id] ?? 3);
    const clamped = Math.min(5, Math.max(1, Number.isFinite(raw) ? raw : 3));
    const scored = item.reverse ? 6 - clamped : clamped;
    scoredMap[item.id] = scored;
    total += scored;
  });
  return {
    scoredMap,
    total,
    max: LIKERT_ITEMS.length * 5,
    average: Number((total / LIKERT_ITEMS.length).toFixed(2)),
  };
}
