export const GLOSSARY_CATEGORIES = [
  'Tümü',
  'Algı ve Zihin',
  'Medya Teknikleri',
  'Savunma Becerileri',
];

export const GLOSSARY_ITEMS = [
  {
    id: 'algoritmik-goz-kamasmasi',
    term: 'Algoritmik Göz Kamaşması',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Bilgisayar yazılımlarının aşırı parlak, kusursuz ve büyüleyici görüntüler sunarak beynimizin "Bu gerçek mi?" sorusunu sormasını geçici olarak yavaşlatması durumudur.',
    example:
      'Gerçek olamayacak kadar renkli ve simetrik bir manzara görseline bakarken fotoğrafın sahte olabileceğini düşünmeyi unutmak.',
    shieldTip: 'Çok kusursuz görünen her görselde özellikle gölgelere, ellere ve yazılara büyüteçle bak.',
  },
  {
    id: 'bilissel-darbe',
    term: 'Bilişsel Darbe',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Kısa dikey video akışlarındaki ani ses, hızlı geçiş ve şok edici başlıkların beynimizin çalışma belleğine (anlık düşünme masamıza) bir anda aşırı yük bindirmesidir.',
    example:
      'İlk saniyede çığlık sesi ve dev kırmızı yazıyla açılan bir videoda ne olduğunu anlayamadan ekrana kilitlenmek.',
    shieldTip: 'Sesi kıs ve 3 saniye boyunca yalnızca görseldeki kanıta odaklan.',
  },
  {
    id: 'bilissel-sikisma',
    term: 'Bilişsel Sıkışma',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Bilişsel Darbe sonucunda beynimizin aynı anda hem hızlı akışı izleyip hem de "Acaba doğru mu?" diye kontrol edemeyecek kadar daralması hâlidir.',
    example:
      'Art arda 10 hızlı video izledikten sonra izlediğin bilgilerin hangisinin gerçek, hangisinin uydurma olduğunu hatırlayamamak.',
    shieldTip: 'Her 5 videoda bir ekranı durdurup "Az önce ne izledim ve kanıtı neydi?" diye kendine sor.',
  },
  {
    id: 'bilissel-bagisiklik',
    term: 'Bilişsel Bağışıklık',
    category: 'Savunma Becerileri',
    simpleDefinition:
      'Tıpkı aşıların vücudu mikroplara karşı güçlendirmesi gibi, küçük ve güvenli sahte medya örneklerini inceleyerek zihnimizin aldatıcı içeriklere karşı güç kazanmasıdır.',
    example:
      'Bir görseldeki ışık hatasını laboratuvarda yakaladıktan sonra günlük hayatta da benzer sahte görselleri anında tanıman.',
    shieldTip: 'Bilgiyi pasifçe tüketme; bir dedektif gibi otopsi yaparak parçalarına ayır.',
  },
  {
    id: 'on-bes-yas-ucurumu',
    term: '15 Yaş Uçurumu (Hazırlıksız Karşılaşma Riski)',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Türkiye’de 15 yaş altı sosyal medya hesabı açma yasağı ve e-Devlet doğrulama düzenlemesi çocukları korurken, bu yaşa kadar hiçbir medya otopsisi pratiği yapılmaması hâlinde 15. yaş gününde yapay zekâ içerikleriyle hazırlıksız karşılaşma riskidir.',
    example:
      'Yüzme dersi almadan 15 yaşına bastığı gün ilk kez derin sularla karşılaşmak gibi.',
    shieldTip: 'Yasal korumayı Dijital Ehliyet 101 ile birleştirerek Çifte Kalkan oluştur.',
  },
  {
    id: 'cifte-kalkan-modeli',
    term: 'Çifte Kalkan Modeli (Yasal + Bilişsel Koruma)',
    category: 'Savunma Becerileri',
    simpleDefinition:
      'Çocukları dijital risklerden korumak için iki gücün birleşmesidir: 1. Kalkan Türkiye’deki 15 yaş altı sosyal medya yasağı ve e-Devlet kimlik doğrulama düzenlemesi; 2. Kalkan ise öğrencinin kazandığı Bilişsel Bağışıklık ve değer temelli düşünme becerisidir.',
    example:
      'Kask takmanın (dışsal kural) yanında bisikleti dengeli sürmeyi öğrenmek (içsel beceri).',
    shieldTip: 'Dışsal kural seni korurken sen de içsel medya otopsisi refleksini güçlendir.',
  },
  {
    id: 'uc-deger-filtresi',
    term: '3 Değer Filtresi (Doğruluk – Empati – Sorumluluk)',
    category: 'Savunma Becerileri',
    simpleDefinition:
      'Karma bir akışta bir içeriği paylaşmadan veya yargılamadan önce uygulanan üç aşamalı değer süzgecidir: Doğru mu? (kanıt), Kırıcı veya incitici mi? (empati), Paylaşmam güvenli ve sorumlu mu? (sorumluluk).',
    example:
      'Bir sınıf grubunda heyecanlı bir iddia gördüğünde önce kaynağını kontrol edip kimseyi korkutmadan nazikçe doğrusunu paylaşmak.',
    shieldTip: 'Dijital Direksiyonda her karar öncesi 3 Değer Filtresini sırasıyla kontrol et.',
  },
  {
    id: 'dijital-paranoya',
    term: 'Dijital Paranoya (Yanlış Alarm Yanılgısı)',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Sahte içeriklere karşı aşırı tedirgin olup hiçbir kanıta bakmadan gerçek, güvenilir bilimsel veya resmî haberlere bile otomatik olarak "Bu kesin sahte!" diyerek yanlış alarm vermektir.',
    example:
      'Meteoroloji kurumunun gerçek yağmur uyarısını sırf ekran görüntüsü olduğu için hiç incelemeden sahte sanmak.',
    shieldTip: 'Amaç her şeyden korkmak değil; gerçek ile manipülasyonu somut kanıtla ayırt etmektir.',
  },
  {
    id: 'sentetik-medya',
    term: 'Sentetik Medya',
    category: 'Medya Teknikleri',
    simpleDefinition:
      'Gerçek bir kamera veya mikrofon yerine, üretken yapay zekâ görüntü sentezi ve ses algoritmalarıyla sıfırdan üretilmiş fotoğraf, ses veya videolardır.',
    example:
      'Hiç var olmamış bir kedinin uzay mekiği sürdüğünü gösteren, tamamen yazılımla üretilmiş video.',
    shieldTip: 'Arka plandaki bulanık detayları ve mantığa aykırı fizik kurallarını kontrol et.',
  },
  {
    id: 'halo-etkisi',
    term: 'Halo Etkisi (Işık Halesi Yanılgısı)',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Bir görselin veya kişinin dış görünüşü çok parlak, düzenli ve estetik olduğunda beynimizin onun içeriğini de otomatik olarak "doğru ve güvenilir" sanmasıdır.',
    example:
      'Altın çerçeveli ve çok profesyonel tasarımlı bir grafik gördüğünde içindeki istatistikleri sorgulamadan doğru kabul etmek.',
    shieldTip: 'Güzel tasarım bilginin doğru olduğunu kanıtlamaz; süslemeyi değil veriyi kontrol et.',
  },
  {
    id: 'uc-saniye-kancasi',
    term: '3 Saniye Kancası',
    category: 'Medya Teknikleri',
    simpleDefinition:
      'Kısa dikey video akışlarında izleyicinin parmağını kaydırmasını durdurmak için ilk 3 saniyeye yerleştirilen ani ses, hareketli yazı veya korku/merak tetikleyicisidir.',
    example:
      '"Bunu izlemezsen büyük hata yaparsın!" başlığıyla açılan ve cevabı en sona saklayan video.',
    shieldTip: 'Kanca cümlesini gördüğünde "Bana neden acele ettiriyor?" diye sor ve fren yap.',
  },
  {
    id: 'medya-otopsisi',
    term: 'Medya Otopsisi',
    category: 'Savunma Becerileri',
    simpleDefinition:
      'Bir fotoğrafı, haberi veya videoyu tek bir bütün olarak kabul etmek yerine ışık, gölge, bağlam, kaynak ve zaman parçalarına ayırarak inceleme yöntemidir.',
    example:
      'Bir haberi paylaşmadan önce tarihine, fotoğrafın kırpılıp kırpılmadığına ve resmî kaynağına bakmak.',
    shieldTip: 'İyi bir dedektif bütüne kapılmaz, parçaları tek tek masaya yatırır.',
  },
  {
    id: 'baglam-kaymasi',
    term: 'Bağlam Kayması',
    category: 'Medya Teknikleri',
    simpleDefinition:
      'Gerçek bir fotoğrafın veya sözün, çekildiği yer ve zamandan koparılarak bambaşka bir olayın kanıtıymış gibi sunulmasıdır.',
    example:
      'Beş yıl önce başka bir ülkede çekilmiş fırtına fotoğrafını "Dün mahallemizde oldu!" diye paylaşmak.',
    shieldTip: 'Görselin çevresini, tabelaları, mevsimi ve orijinal tarihini mutlaka araştır.',
  },
  {
    id: 'filtre-balonu',
    term: 'Filtre Balonu',
    category: 'Algı ve Zihin',
    simpleDefinition:
      'Öneri algoritmalarının bize sürekli beğendiğimiz veya tıkladığımız türde içerikler göstererek farklı bakış açılarını ve gerçekleri gizlemesidir.',
    example:
      'Bir kez korkutucu uzay söylentisi izledikten sonra ana sayfanda yalnızca benzer söylentilerin çıkması.',
    shieldTip: 'Arada bir bilimsel ve resmî kaynakları kendin aratarak balonunun dışına çık.',
  },
  {
    id: 'derin-sahtecilik',
    term: 'Derin Sahtecilik (Sentetik Yüz ve Ses)',
    category: 'Medya Teknikleri',
    simpleDefinition:
      'Yapay zekâ kullanarak bir insanın yüzünü, mimiklerini veya sesini başka bir kişinin söylemediği sözleri söylüyormuş gibi taklit eden tekniktir.',
    example:
      'Ünlü bir bilim insanının sesini taklit ederek sahte bir ürün reklamı yaptırmak.',
    shieldTip: 'Dudak hareketleri ile sesin uyumuna, göz kırpma doğallığına ve boyun kenarlarına dikkat et.',
  },
  {
    id: 'dijital-ayak-izi',
    term: 'Dijital Ayak İzi',
    category: 'Savunma Becerileri',
    simpleDefinition:
      'İnternette bıraktığımız her beğeni, arama, yorum veya kayıt bilgisinin geride bıraktığı görünmez izlerdir.',
    example:
      'Bir siteye gerçek adını ve okulunu yazdığında o bilginin yıllarca arama sonuçlarında kalabilmesi.',
    shieldTip: 'Bu portalda olduğu gibi güvenli ve anonim kodlar kullanarak kişisel verini koru.',
  },
  {
    id: 'kaynak-dogrulama-3s',
    term: 'Kaynak Doğrulama (3S Kuralı)',
    category: 'Savunma Becerileri',
    simpleDefinition:
      'Bir bilgiye inanmadan önce "Söyleyen kim? (Kaynak), Sebebi ne? (Amaç), Sağlaması var mı? (İkinci Kanıt)" sorularını sorma tekniğidir.',
    example:
      'Bir sağlık iddiasını arkadaş grubundan değil, üniversite veya bakanlık duyurusundan doğrulamak.',
    shieldTip: 'Tek bir kaynağa asla güvenme; en az iki güvenilir bağımsız kaynaktan doğrula.',
  },
];
