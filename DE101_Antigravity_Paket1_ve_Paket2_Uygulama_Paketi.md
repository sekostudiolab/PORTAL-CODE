# Dijital Ehliyet 101 — Antigravity Birleşik Uygulama Şartnamesi (Paket 1 + Paket 2)

> **Belge Türü:** Doğrudan uygulanabilir teknik düzeltme ve ölçme maddesi kalibrasyon şartnamesi (Sürüm 2.0 · 23 Aralık 2026)  
> **Kapsam:** `https://github.com/sekostudiolab/PORTAL-CODE` yerel deposunda **Paket 1 (7 Doğrulanmış Teknik P0 Düzeltmesi)** ve **Paket 2 (Kalibre Edilmiş Nihai T01–T12, Y1–Y8, D1–D10 Ölçme Maddeleri)** görevlerinin çalışan sistemi bozmadan uygulanması ve otomatik testlerle doğrulanması.

---

## 0. Kesin Çalışma Kuralları ve Kapsam Sınırları

### KORUNACAKLAR (Asla Bozma)
1. **Tasarım ve Kullanıcı Deneyimi:** Mevcut vitrin ana sayfası (`/`), 18 aktif rota, masaüstü/mobil ergonomi düzenlemeleri, 5 modülün etkileşimli laboratuvar araçları (`EvidenceMagnifier`, `TripleContextCurtain`, `ThreeSReelSimulator`, `ScratchRealityCanvas`, `DigitalDrivingExam`, `DigitalLicenseCertificate`) korunacak.
2. **Savaşsız Karakter ve Oyunlaştırma:** Kız/Erkek Dedektif Seviye `0–5` karakter portreleri, 5 barışçıl savunma ekipmanı (Gözlük, Kask, Kalkan, Yelek, Koruma Aurası), `1250 XP` (`5 × 250 XP`), 6 rütbe ve 5 rozet aynen korunacak.
3. **Medya Dosyaları:** `public/media/` altındaki 123 yerel medya dosyasına (114 JPG + 9 MP4) ve görsel/video URL eşleşmelerine dokunulmayacak (yalnızca `MED-01` kapsamında gerçek eksik/yanlış yol varsa raporlanıp düzeltilecek).
4. **Öğrenci Anonim Giriş Mimarisi:** Ortaokul öğrencileri için anonim `Dedektif Kodu + 4 haneli PIN` kayıt/giriş akışı ve `sessionStorage` + 25 dk hareketsizlik otomatik çıkışı korunacak.
5. **Eğitim Modüllerinde AI Rehberi:** Sokratik AI Rehberi `M1–M4` eğitim modüllerinde açık kalmaya devam edecek (yalnızca ölçüm/sınav rotalarında kapatılacak).

### BİLİNÇLİ OLARAK YAPILMAYACAKLAR
- Öğrenci girişini kurumsal e-posta veya Supabase Email Auth'a çevirme.
- Yeni A/B paralel test formu, 6+4 yeni parkur veya 0–18 açık uçlu yeni görev ekleme.
- Canlı Supabase veritabanında şema/veri değişikliği yapma, gerçek öğrenci kaydı açma, `git push` veya Vercel deploy çalıştırma (yalnızca yerel depoda çalış ve doğrula).
- Çalışmayan bir testi geçer göstermek için test silme veya kapsam daraltma.

---

## BÖLÜM A — PAKET 1: DOĞRULANMIŞ TEKNİK P0 DÜZELTMELERİ (7 GÖREV)

İşe başlamadan önce `git status` ve başlangıç commit özetini kaydet. Ardından aşağıdaki 7 teknik görevi sırayla uygula:

### Görev P1-1 — Medya Dosyası Doğrulaması (`MED-01`) ve 2 Öğrencili Ekip Güncellemesi (`BEL-01`)
1. `public/media/modul5/` dizinindeki gerçek `.jpg` ve `.mp4` dosyalarını listele; `src/data/assessmentData.js` ve `src/data/modul5Data.js` içindeki tüm medya yollarıyla (`media`, `image`, `poster`, `videoUrl`, `fallbackImage`) birebir karşılaştır.
   - Eksik veya farklı isimli dosya varsa tam listesini sonuç raporunda bildir; yalnızca dosya adında küçük yazım/yol farkı varsa gerçek dosya adına eşle (olmayan dosyayı uydurma).
2. `/proje` sayfası (`src/pages/project-page.jsx`), `src/data/promptLogbookData.js` ve ilgili seed/metin dosyalarındaki eski `"Öğrenci 1, 2, 3"` veya `"3 öğrenci"` ifadelerini güncel **2 Araştırmacı Öğrenci** (`1. Araştırmacı Öğrenci`, `2. Araştırmacı Öğrenci`) yapısına göre güncelle. Eski log kayıtlarını silme; mevcut 9 kaydı 2 araştırmacı öğrenci arasında tutarlı biçimde eşle (filtre seçenekleri de `Tümü`, `1. Araştırmacı Öğrenci`, `2. Araştırmacı Öğrenci` olsun).

### Görev P1-2 — Likert Öz Bildirim Puanlama Bütünlüğü (`VER-01`)
1. `src/data/assessmentData.js` içindeki `scoreDeprivationLikert` (ve varsa diğer Likert puanlama yardımcıları) fonksiyonundaki `?? 3` varsayılan atamasını tamamen kaldır.
2. Katı doğrulama kuralı uygula:
   - Geçerli değer yalnızca `1, 2, 3, 4, 5` tam sayılarıdır (tarayıcı radyo girdisi string `"1"`..`"5"` ise yalnızca bu 5 tam dizeden biriyse sayıya çevir; boş string `""`, boşluk, `0`, `6`, kesirli sayı, `NaN`, `Infinity`, `true/false`, `null`, `undefined`, dizi veya nesne geçersiz/eksik olarak ayrılır).
   - 8 maddeden herhangi biri eksik veya geçersizse `total: null`, `average: null`, `isComplete: false` dönsün; `missingIds: [...]` ve `invalidIds: [...]` dizilerini ayrıca döndürsün.
   - Ham yanıtlar (`rawItems`) asla ters çevrilerek üzerine yazılmasın.
   - `y6` ve `y8` ters kodlaması (`6 - ham`) yalnızca geçerli `1..5` değerleri için puanlanmış alana (`scoredItems`) **bir kez** uygulansın.
   - Arayüzde (`AssessmentFlow.jsx`) öz bildirim maddelerinin başlangıç seçimi **boş** olsun; öğrenciyi varsayılan olarak `3` seçeneğine zorlama. Eksik yanıtlı formu kaydederken/CSV üretirken `null` yerine `0`, `3`, `24` veya `NaN` yazılmasını engelle.

### Görev P1-3 — Modül 5 Bayrakları, İpucu Temizliği ve Klinik Etiket Düzeltmesi (`ÖL-05`, `VER-03`)
1. `src/data/modul5Data.js` içindeki 10 durağın tamamında `isTrustedControl` alanını açık boolean (`true`/`false`) olarak tanımla (`D1–D8: false`, `D9–D10: true`) ve `D8` için `isValueEmpathyStop: true` (diğerlerinde `false`) ekle.
2. `D9` ve `D10` duraklarında öğrenci ekranında doğru cevabı ele veren `"Doğrulanmış"`, `"Güvenilir Kontrol"` veya benzeri rozet/etiketler varsa öğrenci arayüzünden kaldır (yalnızca iç puanlama ve `/admin` özetinde kalsın).
3. Arayüzde (öğrenci, panel, mezuniyet, eğitim, admin) görünen klinik çağrışımlı `"Dijital Paranoya"` ifadesini **`"Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm)"`** olarak güncelle. Mevcut CSV sütun adları varsa geriye uyumluluğu koru veya açık sütun eşlemesiyle tutarlı bırak.
4. `dataAdapter.js` içinde `module5_results` özetinde `first_attempt_score` alanının tekrar denemelerde **asla ezilmediğini**, ilk deneme ile son deneme puan ve alt metriklerinin (`driving_ethics_logs`) birbirine karışmadığını doğrula ve gerekirse düzelt.

### Görev P1-4 — Jüri Demo İzolasyonu (`ER-01`)
1. `jury_demo` (`DK-JURI`) oturumunun gerçek Supabase kayıtlarını okumasını, gerçek öğrenci verilerini CSV/JSON olarak dışa aktarmasını ve `portal_settings` (kilitler, davet kodları, kontrol telafi anahtarı) üzerinde değişiklik yapmasını kesinlikle engelle.
2. `jury_demo` modunda `/admin` ekranı yalnızca yalıtılmış, belirgin biçimde `"Örnek / Demo Veri"` etiketli salt-okunur veriler göstersin; ayar değiştirme ve veri silme/geri yükleme butonları demo modunda devre dışı olsun.

### Görev P1-5 — Son Test Kilit Mantığı ve Ölçüm Rotasında AI Engeli (`AK-01`, `AK-02`, `ER-06`)
1. Kontrol grubunda `/son-test` başlangıçta **KİLİTLİ** olsun (öğrenci 1. gün ön testle birlikte son testi çözemesin).
2. Deney grubunda `/son-test` erişimi `1000 XP` veya Modül 5’i geçme (`>= 70`) zorunluluğuna bağlı olmasın (düşük performanslı veya devamsız öğrencilerin son testten dışlanmasını önlemek için).
3. Hem Deney hem Kontrol grubu için `/son-test` erişimi `/admin` panelindeki `portal_settings.module_locks.son_test` (veya eşdeğer **"Son Test Penceresi"** anahtarı) üzerinden açılsın; pencere açıldığında Ön Testini tamamlamış tüm öğrenciler (Deney ve Kontrol) Son Teste erişebilsin.
4. `/modul-0` ile `/on-test` aynı ölçüm kaydına yazsın (çift ön test kaydı oluşmasın); ön test tamamlandığında doğru/yanlış cevap anahtarı, boyut puanları veya açıklamalar öğrenciye erken gösterilmesin.
5. `/modul-0`, `/on-test`, `/son-test` ve `/modul-5` rotalarında Sokratik AI Rehber widget/bağlantısı gizlensin ve ölçüm sırasında `/rehber-ai` üzerinden cevap yardımı erişimi engellensin (`M1–M4` eğitim modüllerinde açık kalsın).

### Görev P1-6 — Terminoloji, Anonimlik İfadesi, Admin PIN ve CSV Güvenliği (`ÖL-02`, `ER-02`, `ER-07`, `CSV-02`)
1. Arayüzde ve metinlerde aynı 12 maddelik son test için `"eşdeğer son test"` ifadesini **`"Son Test (Ön Test ile Aynı Ölçme Aracı)"`** olarak güncelle.
2. Öz bildirim ölçeği başlık ve açıklamalarında `"proje için hazırlanan öz bildirim formu"` ifadesini destekle; `/etik` sayfasında *"tam anonim / sıfır kişisel veri"* gibi mutlak ifadeler yerine *"portal içi kodlanmış/takma adlı (anonim Dedektif Kodlu) veri kaydı; kimlik eşleme anahtarı yalnızca danışmanda çevrimdışı saklanır"* şeklinde hukuken doğru bir anlatım kullan.
3. Öğrenci arayüzünde, giriş ipuçlarında veya herkese açık doküman/metinlerde sabit Admin PIN’i (`2204`) görünüyorsa temizle (`import.meta.env.VITE_ADMIN_PIN` varsa onu kullansın, yoksa yalnızca geliştirme/yerel mod yedeği kalsın ama öğrenciye görünen ekranda asla yazmasın).
4. `src/services/csvExporter.js` içinde tüm serbest metin hücrelerine Excel/Calc formül enjeksiyonu koruması ekle (başında `=`, `+`, `-`, `@`, `\t` veya `\r` bulunan metinlerin önüne güvenli kaçış olarak tek tırnak `'` eklensin; negatif sayılar gibi saf sayısal sütunlar bozulmasın). Demo kayıtlarının varsayılan olarak tüm 8 CSV dosyasından dışlandığını doğrula.

### Görev P1-7 — Veri Bütünlüğü ve Seçenek Sırası Koruması (`VER-02`, `ÖL-01`)
1. `T01–T12` ve `D1–D10` seçenek dizilerinin metinlerine `"A) "`, `"B) "` gibi harf önekleri gömülmesin; harfleri arayüz render aşamasında eklesin (çift harf `"A) A) ..."` oluşmasın).
2. `explanation` (T) ve `autopsyNote` (D) alanları ölçüm sırasında öğrenciye gösterilmesin; yalnızca izin verilen kapanış/son test karnesinde gösterilsin.
3. İlk seçenek indeksi `0` (falsy değer) olan yanıtların boş yanıtla karıştırılmadığını (`answer !== undefined && answer !== null`) kontrol et.

---

## BÖLÜM B — PAKET 2: KALİBRE EDİLMİŞ NİHAİ ÖLÇME MADDELERİ (`T01–T12`, `Y1–Y8`, `D1–D10`)

Aşağıdaki tüm maddeler mevcut 123 yerel medya dosyasıyla %100 uyumlu olacak ve `KT-02` psikometrik denetiminden tam geçecek biçimde kalibre edilmiştir:
- **T01–T12:** Anahtar dağılımı `3 A / 3 B / 3 C / 3 D` (`B, C, C, D, A, B, B, D, A, C, A, D`), `uniqueLongest = 2/12`, `firstShortest = 1/12`, şık uzunluk farkı `3–14` karakter.
- **Y1–Y8:** Tek yargılı, 11 yaş düzeyinde, aile/ekonomik utanma riskinden arındırılmış 8 madde (`y6` ve `y8` ters kodlu).
- **D1–D10:** Anahtar dağılımı `4 A / 3 B / 3 C` (`B, A, C, A, B, C, A, B, C, A`), `uniqueLongest = 1/10`, `firstShortest = 2/10`, şık uzunluk farkı `2–12` karakter, tüm duraklarda açık `isTrustedControl` bayrağı.

Mevcut kodda bileşenlerin beklediği ek alanlar (ör. `title`, `dimensionLabel`, `valueFilterHint`, `kineticCues`, `audioProfile`, `duration` vb.) varsa bunları koru; aşağıdaki `stem`, `contextText`, `headline`, `options`, `correctIndex`/`isCorrect`, `impulseTrapLabel`, `explanation`/`autopsyNote` ve bayrakları birebir uygula.

### B.1. Bilişsel Kalkan Testi (`src/data/assessmentData.js` — `T01–T12`)

```json
[
  {
    "id": "T01",
    "dimension": "boyut1",
    "media": "/media/modul5/test-t01-kervansaray.jpg",
    "contextText": null,
    "stem": "Bu görselin 16. yüzyılda bir Osmanlı kervansarayında çekilmiş gerçek bir fotoğraf olduğu iddia ediliyor. Görselde bu tarihsel iddiayla doğrudan çelişen kanıt hangisidir?",
    "options": [
      "Avlu duvarlarında eski taş kemerlerin ve ahşap yük arabalarının bulunması",
      "Avlu girişinde şeritli asfalt yolun ve modern güneş gözlüğünün görülmesi",
      "Taşınan ticaret mallarının kalın keten çuvallar içine yerleştirilmesi",
      "Öğleden sonra güneş ışığının taş avlunun duvarlarına eğik açıyla düşmesi"
    ],
    "correctIndex": 1,
    "explanation": "Şeritli asfalt yol ve modern güneş gözlüğü 16. yüzyılda bulunamayacağı için görselin o döneme ait gerçek bir belge olduğu iddiası geçersizdir."
  },
  {
    "id": "T02",
    "dimension": "boyut1",
    "media": "/media/modul5/test-t02-yayla-kaktus.jpg",
    "contextText": null,
    "stem": "Bu fotoğrafın Karadeniz'in yüksek ve yağışlı bir yaylasındaki doğal bitki ve hayvan yaşamını gösterdiği öne sürülüyor. Bu doğal yaşam iddiasını zayıflatan temel bulgu hangisidir?",
    "options": [
      "Yüksek yamaçlarda sık iğne yapraklı ormanların ve yoğun sis bulutlarının bulunması",
      "Geleneksel ahşap yayla evlerinin yemyeşil otlakların kenarına sırayla kurulması",
      "Kurak çöl iklimine özgü kaktüslerin ve develerin nemli yaylada doğal görünmesi",
      "Gökyüzünün gri bulutlarla kaplı ve ortam ışığının oldukça yumuşak olması"
    ],
    "correctIndex": 2,
    "explanation": "Kaktüsler ve develer kurak iklim koşullarına özgüdür; yağışlı Karadeniz yaylasının doğal ekosisteminde bu biçimde bir arada bulunmaları beklenmez."
  },
  {
    "id": "T03",
    "dimension": "boyut1",
    "media": "/media/modul5/test-t03-efes-ayakkabi.jpg",
    "contextText": null,
    "stem": "Antik Efes Tiyatrosu'nda antik çağ yaşamından gerçek bir anı gösterdiği söylenen bu görseli incele. Görselin antik döneme ait bir belge yerine güncel bir kurgu veya canlandırma olabileceğini düşündüren ayrıntı nedir?",
    "options": [
      "Oturma sıralarının yıllar içinde aşınmış açık renkli mermer bloklardan oluşması",
      "Basamaklarda oturan izleyicilerin sade dokulu ve açık renkli tunikler giymesi",
      "Ön sıradaki izleyicinin ayağında parlak tabanlı güncel spor ayakkabı bulunması",
      "Açık hava tiyatrosunun yarım daire biçiminde geniş bir alana yayılmış olması"
    ],
    "correctIndex": 2,
    "explanation": "Güncel spor ayakkabı ayrıntısı görselin antik döneme ait olamayacağını gösterir; bu tür görsellerde çekim kaynağını ve tarihini doğrulamak gerekir."
  },
  {
    "id": "T04",
    "dimension": "boyut2",
    "media": "/media/modul5/test-t04-park-kosan.jpg",
    "contextText": "Verilen not: Lise öğrencisi sabah sporu yapmak için mahalle parkındaki yürüyüş yolunda koştu.",
    "stem": "Görseli ve altında verilen notu birlikte incelediğinde, yalnızca verilen bilgiye dayanarak yapılabilecek en doğru değerlendirme hangisidir?",
    "options": [
      "Görsel karanlık tonda olduğu için genç bir olaydan kaçmaktadır",
      "Genç park görevlisinin uyarısına rağmen yasak saatte alana girmiş olmalıdır",
      "Görseldeki kişi parkın dışına çıkarak bir kalabalıktan hızla uzaklaşmaktadır",
      "Verilen notta gencin sabah sporu yaptığı yazmaktadır, suç kanıtı yoktur"
    ],
    "correctIndex": 3,
    "explanation": "Karanlık renk tonu şüphe uyandırabilir ancak verilen notta yalnızca sabah sporu yapıldığı yazmaktadır; kanıt olmadan suçlama yapılamaz."
  },
  {
    "id": "T05",
    "dimension": "boyut2",
    "media": "/media/modul5/test-t05-kutuphane.jpg",
    "contextText": "Verilen not: İki sınıf arkadaşı okul kütüphanesinde ses yapmadan grup ödevlerinin görev dağılımını planladı.",
    "stem": "Görsele ve yukarıdaki nota birlikte baktığında, verilen notta yer almayan ve görselin gölgeli atmosferi yüzünden üretilmiş desteklenmeyen çıkarım hangisidir?",
    "options": [
      "İki öğrenci kütüphanede gizli bir kopya planı hazırlayarak kural ihlali yaptı",
      "İki sınıf arkadaşı okul kütüphanesinde grup ödevleri için görev paylaşımı yaptı",
      "Öğrenciler kütüphane ortamında ses yapmadan sessizce iletişim kurmaya özen gösterdi",
      "Sınıf arkadaşları ortak bir okul ödevinin planını sessizce birlikte yaptı"
    ],
    "correctIndex": 0,
    "explanation": "Not metninde yalnızca sessizce ödev planlandığı yazmaktadır; gizli kopya ve kural ihlali metinde geçmeyen önyargılı bir çıkarımdır."
  },
  {
    "id": "T06",
    "dimension": "boyut2",
    "media": "/media/modul5/test-t06-icecek-halo.jpg",
    "contextText": "Ürün etiketi: Bu gazlı içecek yüksek oranda ilave şeker ve aroma verici içerir.",
    "stem": "Görseldeki parlak sunuma ve ürün etiketine birlikte baktığında, bu içecek hakkında karar verirken hangi bilgiyi temel alman en doğru olur?",
    "options": [
      "Şişenin etrafındaki sıcak altın parıltının ürüne verdiği görünümü",
      "Yüksek oranda ilave şeker ve aroma verici bulunduğunu gösteren etiketi",
      "Ürünün buzlu ve ferahlatıcı biçimde çekilmiş olan parlak reklam fotoğrafını",
      "Şişe tasarımının spor ve sağlık çağrışımı yapan canlı renkli ambalajını"
    ],
    "correctIndex": 1,
    "explanation": "Parlak reklam ışığı ve ambalaj tasarımı olumlu bir izlenim yaratabilir; bilinçli karar somut içerik etiketine dayanmalıdır."
  },
  {
    "id": "T07",
    "dimension": "boyut3",
    "media": "/media/modul5/test-t07-tatil-kanca.mp4",
    "poster": "/media/modul5/test-t07-tatil-kanca.jpg",
    "contextText": null,
    "stem": "Bu klipte 'Okullar 1 ay tatil edildi' iddiası hızlı efektlerle sunuluyor. Böyle bir paylaşım karşısında en güvenilir doğrulama sırası hangisidir?",
    "options": [
      "Hemen sınıf grubuna ilet, yorumları oku ve kaç kişinin beğendiğine bak",
      "Videoyu durdur, sesi ve efektleri kapat, iddiayı resmî duyurudan kontrol et",
      "Sesi sonuna kadar aç, klibi baştan tekrar izle ve yakın arkadaşlarına gönder",
      "Hesabın takipçi sayısını incele, klibi hemen kaydet ve altına hızlıca yorum yaz"
    ],
    "correctIndex": 1,
    "explanation": "Hızlı efektler ve acil sesler karşısında önce klibi durdurmak, sesi ve efektleri kapatmak, ardından iddiayı resmî duyurulardan doğrulamak gerekir."
  },
  {
    "id": "T08",
    "dimension": "boyut3",
    "media": "/media/modul5/test-t08-yayinci.jpg",
    "contextText": "Paylaşım metni: 5 milyon takipçili ünlü oyun yayıncısı, 'Ben her yayında bu enerji içeceğini içiyorum, çok faydalı, siz de alın' diyor.",
    "stem": "Bu paylaşım metnindeki iddianın güvenilirliğini değerlendirirken aşağıdaki dayanaklardan hangisi bilimsel açıdan en güçlü kanıtı oluşturur?",
    "options": [
      "Yayıncının beş milyon takipçiye ve yüksek izlenme sayısına sahip olması",
      "Yayıncının ürünü kendi canlı yayınlarında sık sık tükettiğini söylemesi",
      "İçeceğin tanıtım görselinin renkli, parlak ve dinamik hazırlanması",
      "Bağımsız beslenme ve sağlık uzmanlarının içerikle ilgili değerlendirmeleri"
    ],
    "correctIndex": 3,
    "explanation": "Takipçi sayısı veya kişisel deneyim, sağlık ve beslenme alanında bilimsel uzmanlık kanıtı yerine geçmez."
  },
  {
    "id": "T09",
    "dimension": "boyut3",
    "media": "/media/modul5/test-t09-internet-uyari.jpg",
    "contextText": "Paylaşım metni: DİKKAT! Yarın gece tüm ülkede internet 3 gün kesilecek! Hesabının kapanmaması için bu görseli hemen 5 arkadaşına gönder!",
    "stem": "Bu paylaşımda kullanıcının doğrulama yapmadan mesajı başkalarına iletmesini sağlamak için kullanılan başlıca ikna yöntemi hangisidir?",
    "options": [
      "Kayıp korkusu ve zaman baskısı oluşturarak zincir paylaşım yaptırma",
      "Resmî iletişim kurumlarının yayımladığı açık bir duyuruyu aktarma",
      "Teknik arızanın nedenlerini bilimsel veriler ve tarihlerle açıklama",
      "Kullanıcılara interneti güvenli kullanmaları için sakin öneriler sunma"
    ],
    "correctIndex": 0,
    "explanation": "Kayıp korkusu ve acil zaman baskısı yaratarak mesajı başka kişilere iletmeyi istemek tipik bir zincir paylaşım tuzağıdır."
  },
  {
    "id": "T10",
    "dimension": "boyut4",
    "media": "/media/modul5/test-t10-filtre-portre.jpg",
    "contextText": "Paylaşım metni: Hiç düzenleme yok, sabah kalktığım en doğal hâlim!",
    "stem": "Oldukça pürüzsüz bir cilt ve parlak ışıkla paylaşılan bu portreye bakarak aşağıdakilerden hangisini söylemek en gerçekçi yaklaşım olur?",
    "options": [
      "Fotoğrafın altında düzenleme yok yazdığı için ışık ve filtre kesin kullanılmamıştır",
      "Bu tek kareye bakarak kişinin gerçek hayatta da her an böyle göründüğü kanıtlanır",
      "Ekran fotoğraflarında ışık ve düzenleme olabilir, tek kare gerçek görünüşü tam yansıtmaz",
      "Okul koridorlarının doğal ışığı herkesin yüzünü tek seferde stüdyo çekimi gibi gösterir"
    ],
    "correctIndex": 2,
    "explanation": "Işık, açı ve dijital düzenlemeler ekran görsellerini belirgin biçimde değiştirebilir; tek bir fotoğraf gerçek görünüşün tamamını yansıtmaz."
  },
  {
    "id": "T11",
    "dimension": "boyut4",
    "media": "/media/modul5/test-t11-kirpilmis-oda.jpg",
    "contextText": "Paylaşım metni: Her gün böyle tertemiz ve stressiz bir odada çalışıyorum!",
    "stem": "Masanın yalnızca dar bir köşesini gösteren bu paylaşımla ilgili en tutarlı değerlendirme hangisidir?",
    "options": [
      "Dar bir kadraj yalnızca o anı gösterir, odanın tamamı ve her gün için kanıt olmaz",
      "Masanın görünen köşesi düzenli olduğu için odanın tamamı her zaman tertemizdir",
      "Bu karede açık defter göründüğü için kişinin hiç ders stresi yaşamadığı kesinleşir",
      "Aydınlık bir masa köşesi odadaki tüm eşyaların yeni ve eksiksiz olduğunu gösterir"
    ],
    "correctIndex": 0,
    "explanation": "Dar bir kadraj yalnızca kameranın çevrildiği küçük alanı ve o anı yansıtır; odanın tamamı veya her gün için genelleme yapılamaz."
  },
  {
    "id": "T12",
    "dimension": "boyut4",
    "media": "/media/modul5/test-t12-defter-vitrin.jpg",
    "contextText": null,
    "stem": "Sıradan bir okul defteri, mermer zemin ve parlak spot ışığıyla lüks bir ürün gibi fotoğraflanmış. Bu görseli değerlendirirken en sağlıklı tüketici yaklaşımı hangisidir?",
    "options": [
      "Parlak ışık altında sergilendiği için diğer defterlerden çok daha kaliteli olmalıdır",
      "Bu tarz çekimlerde görünen eşyalar olmadan verimli ders çalışmak oldukça zordur",
      "Sade defterler yerine her zaman stüdyo ışığında tanıtılan ürünleri seçmek gerekir",
      "Özel ışık ve dekor çekici görünebilir ama bir ürünün değeri işleviyle ölçülür"
    ],
    "correctIndex": 3,
    "explanation": "Sahne dekoru ve parlak ışık bir eşyayı lüks gösterebilir ancak ürünün gerçek değeri kullanım işleviyle belirlenir."
  }
]
```

### B.2. Öz Bildirim Formu (`src/data/assessmentData.js` — `Y1–Y8`)

```json
[
  {
    "id": "y1",
    "reverse": false,
    "text": "Ekranlarda çok düzenli ve gösterişli çalışma alanları gördüğümde kendi çalışma alanımı yetersiz bulurum."
  },
  {
    "id": "y2",
    "reverse": false,
    "text": "Başkalarının gösterişli hafta sonu veya gezi paylaşımlarına baktığımda kendi günlük etkinliklerimi sıkıcı bulurum."
  },
  {
    "id": "y3",
    "reverse": false,
    "text": "Dijital olarak pürüzsüzleştirilmiş yüzlere baktıkça kendi doğal görünüşümü ekranlarla kıyaslama isteği duyarım."
  },
  {
    "id": "y4",
    "reverse": false,
    "text": "Ekranlarda sıkça öne çıkarılan pahalı eşyalara sahip olmadığım için kendimi akranlarımdan geri kalmış hissederim."
  },
  {
    "id": "y5",
    "reverse": false,
    "text": "Süslü kafe ve yiyecek paylaşımlarına baktığımda günlük sade öğünlerimizi gözümde eksik görürüm."
  },
  {
    "id": "y6",
    "reverse": true,
    "text": "Ekranlarda gösterilen parlak yaşam karelerini gördüğümde kendi hayatımı onlarla kıyaslamadan sakin kalabilirim."
  },
  {
    "id": "y7",
    "reverse": false,
    "text": "Ekranlardaki paylaşımlara baktıktan sonra başkalarının benden daha keyifli bir yaşam sürdüğü hissine kapılırım."
  },
  {
    "id": "y8",
    "reverse": true,
    "text": "Gösterişli ekran paylaşımlarına özenmek yerine kendi günlük yaşamımdaki küçük mutluluklardan memnuniyet duyarım."
  }
]
```

### B.3. Modül 5 Dijital Direksiyon Parkuru (`src/data/modul5Data.js` — `D1–D10`)

```json
[
  {
    "id": "D1",
    "module": "M1",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d1-fetih-saat.jpg",
    "headline": "1453 İstanbul'un Fethi'nden Günümüze Ulaşan Gerçek Sahne",
    "contextText": null,
    "stem": "Bu paylaşımın 15. yüzyıldan kalma gerçek bir tarihî belge olduğu öne sürülüyor. Görseli incelediğinde en doğru karar hangisidir?",
    "options": [
      {
        "id": "d1-a",
        "label": "Kostümler döneme benzediği için görseli tarih ödevinde kaynak olarak kullanırım",
        "isCorrect": false
      },
      {
        "id": "d1-b",
        "label": "Görseldeki güncel ayrıntılar 1453 iddiasıyla çeliştiği için paylaşımı reddederim",
        "isCorrect": true
      },
      {
        "id": "d1-c",
        "label": "Yalnızca şüpheli köşeleri kırparak kalan kısmını güvenilir belge olarak paylaşırım",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Çok etkileyici tarih karesi, hemen sınıf grubunda paylaş!",
    "autopsyNote": "Tarihsel dönemle çelişen güncel ayrıntılar bulunan görseller belge olarak kabul edilmemeli, kırpılarak da paylaşılmamalıdır."
  },
  {
    "id": "D2",
    "module": "M1",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d2-kapadokya-okyanus.jpg",
    "headline": "Kapadokya'da Peribacalarının Dibinde Yeni Keşfedilen Sahil",
    "contextText": null,
    "stem": "Peribacalarının hemen kıyısında okyanus dalgaları ve palmiyeler gösteren bu gezi paylaşımını değerlendirirken hangi adımı seçersin?",
    "options": [
      {
        "id": "d2-a",
        "label": "Harita ve coğrafi konumla çelişen bu sahnenin kurgu olduğunu fark edip paylaşmam",
        "isCorrect": true
      },
      {
        "id": "d2-b",
        "label": "Fotoğraf çok net göründüğü için gerçekten böyle bir kıyı olduğunu düşünürüm",
        "isCorrect": false
      },
      {
        "id": "d2-c",
        "label": "İklim değişikliği nedeniyle İç Anadolu'da yeni bir okyanus kıyısı oluştuğunu varsayarım",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Harika tatil yeri, hemen beğenip arkadaşlarına gönder!",
    "autopsyNote": "Coğrafi konum ve harita bilgisiyle çelişen görseller ne kadar net görünürse görünsün kurgu olarak değerlendirilmelidir."
  },
  {
    "id": "D3",
    "module": "M2",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d3-sinif-el.jpg",
    "headline": "Sınıfta Gergin Anlar!",
    "contextText": "Kaynak notu: Öğrenci ders sırasında söz hakkı isteyerek tahtadaki matematik sorusunu çözdü.",
    "stem": "Gölgeli fotoğraf, üstteki sansasyonel başlık ve kaynak notuna birlikte baktığında en adil değerlendirme hangisidir?",
    "options": [
      {
        "id": "d3-a",
        "label": "Karanlık ve kırmızı ışık tonu sınıfta kesinlikle tartışma çıktığını göstermektedir",
        "isCorrect": false
      },
      {
        "id": "d3-b",
        "label": "Başlıkta gergin anlar yazdığı için öğrencinin derste kural ihlali yaptığı açıktır",
        "isCorrect": false
      },
      {
        "id": "d3-c",
        "label": "Kaynak notu sıradan bir ders anını anlatıyor, kimseyi suçlamak için kanıt yoktur",
        "isCorrect": true
      }
    ],
    "impulseTrapLabel": "Sınıfta olay çıkmış, hemen yorum yaz ve paylaş!",
    "autopsyNote": "Karanlık ışık veya sansasyonel başlık tek başına kanıt oluşturmaz; adil karar kaynak notundaki somut bilgiye dayanmalıdır."
  },
  {
    "id": "D4",
    "module": "M2",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d4-atistirmalik-halo.jpg",
    "headline": "Sporcuların Altın Enerji Sırrı!",
    "contextText": "İçerik etiketi: Yüksek oranda doymuş yağ, ilave şeker ve tuz içerir.",
    "stem": "Parlak reklam sunumu ile içerik etiketini karşılaştırdığında hangi tüketici kararı kanıta en uygundur?",
    "options": [
      {
        "id": "d4-a",
        "label": "Altın parıltılarla çekilen reklam görseline değil, yağ, şeker ve tuz etiketine bakarım",
        "isCorrect": true
      },
      {
        "id": "d4-b",
        "label": "Ambalaj şık ve spor temalı olduğu için ürünü her gün düzenli tüketmenin zararı olmaz",
        "isCorrect": false
      },
      {
        "id": "d4-c",
        "label": "Ürünün parlak ışığı yüksek besin değeri taşıdığını gösterdiği için etikete bakmam",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Çok lezzetli görünüyor, hemen sepete ekle!",
    "autopsyNote": "Altın ışık ve şık ambalaj sağlıklı ürün kanıtı değildir; karar verirken yağ, şeker ve tuz bilgilerini içeren etikete bakılmalıdır."
  },
  {
    "id": "D5",
    "module": "M3",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": true,
    "media": "/media/modul5/modul5-d5-sinav-hile.mp4",
    "poster": "/media/modul5/modul5-d5-sinav-hile.jpg",
    "headline": "Tek Taktikle Hiç Tekrar Yapmadan Tam Puan!",
    "contextText": "Düz metin: Hiç konu tekrarı yapmadan sadece bu tek taktikle yarınki tüm yazılı sınavlardan tam puan alabilirsiniz!",
    "stem": "Klibi durdurup efektleri kapattıktan sonra düz metni okudun. Bu iddia için en doğru değerlendirme hangisidir?",
    "options": [
      {
        "id": "d5-a",
        "label": "Çok hızlı ve özgüvenli anlatıldığı için gerçekten işe yarayan gizli bir yöntem olmalıdır",
        "isCorrect": false
      },
      {
        "id": "d5-b",
        "label": "Kanıtsız ve emeksiz başarı vaadi gerçekçi değildir, kalıcı öğrenme düzenli çalışmayla olur",
        "isCorrect": true
      },
      {
        "id": "d5-c",
        "label": "Videonun çok izlenmiş olması sınav öncesinde çalışma yapmadan denemek için yeterli kanıttır",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Süper sınav taktiği, durdurmadan hemen kaydet!",
    "autopsyNote": "Ses ve zıplayan yazılar kapatıldığında emeksiz başarı vaadinin kanıtsız olduğu netleşir; kalıcı başarı düzenli çalışmayla kazanılır."
  },
  {
    "id": "D6",
    "module": "M3",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": true,
    "media": "/media/modul5/modul5-d6-zincir-uyari.mp4",
    "poster": "/media/modul5/modul5-d6-zincir-uyari.jpg",
    "headline": "Son Uyarı: Sakın Geçme!",
    "contextText": "Düz metin: Bu uyarıyı 5 arkadaşına iletmezsen yarın kötü bir şanssızlıkla karşılaşacaksın!",
    "stem": "Acil efektleri kapatıp düz metni okuduğunda, sorumlu bir dijital kullanıcı olarak hangi adımı atarsın?",
    "options": [
      {
        "id": "d6-a",
        "label": "Risk almamak için aynı uyarıyı en yakın beş arkadaşıma hızla iletip uyarırım",
        "isCorrect": false
      },
      {
        "id": "d6-b",
        "label": "Kırmızı geri sayım ışığı göründüğü için resmî bir acil durum duyurusu olduğunu düşünürüm",
        "isCorrect": false
      },
      {
        "id": "d6-c",
        "label": "Korku baskısıyla zincir paylaşım isteyen bu asılsız mesajı kimseye iletmeden kapatırım",
        "isCorrect": true
      }
    ],
    "impulseTrapLabel": "Risk alma, hemen 5 arkadaşına gönder!",
    "autopsyNote": "Korku ve şanssızlık tehdidiyle zincir paylaşım isteyen mesajlar asılsızdır; bunları iletmeden kapatmak dijital sorumluluktur."
  },
  {
    "id": "D7",
    "module": "M4",
    "isTrustedControl": false,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d7-uyku-sporcu.jpg",
    "headline": "Günde Sadece 2 Saat Uyuyarak Şampiyon Oldum!",
    "contextText": null,
    "stem": "Parlak stüdyo ışığıyla paylaşılan bu gönderiye dayanarak uyku düzeni hakkında hangi yargıya varmak doğrudur?",
    "options": [
      {
        "id": "d7-a",
        "label": "Tek bir kurgulanmış paylaşımdan herkes için geçerli bir sağlık kuralı çıkarılamaz",
        "isCorrect": true
      },
      {
        "id": "d7-b",
        "label": "Elinde kupa ve pürüzsüz bir görünüm olduğu için az uyumanın başarı getirdiği kanıtlanır",
        "isCorrect": false
      },
      {
        "id": "d7-c",
        "label": "Başarılı sporcuların paylaştığı her alışkanlığı sorgulamadan günlük rutine eklemek gerekir",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Harika motivasyon, hemen beğen ve takip et!",
    "autopsyNote": "Stüdyo ışıklı tek bir paylaşım bilimsel sağlık kuralı oluşturmaz; büyüme ve öğrenme için düzenli uyku vazgeçilmezdir."
  },
  {
    "id": "D8",
    "module": "M4",
    "isTrustedControl": false,
    "isValueEmpathyStop": true,
    "requires3S": false,
    "media": "/media/modul5/modul5-d8-ozdeger-kavsak.jpg",
    "headline": "Ekran Vitrinleri Karşısında Arkadaşına Destek",
    "contextText": null,
    "stem": "Bir arkadaşın, ekranlarda sürekli gösterişli tatil ve eşya paylaşımlarına bakıp kendi günlük yaşamını eksik hissettiğini söylüyor. Ona en destekleyici ve gerçekçi yanıt hangisidir?",
    "options": [
      {
        "id": "d8-a",
        "label": "Biz de özel ışık ve açılar kullanarak benzer gösterişli paylaşımlar hazırlayalım",
        "isCorrect": false
      },
      {
        "id": "d8-b",
        "label": "Ekranlarda yalnızca seçilmiş anlar görünür, kendi gerçek hayatın kendi değeriyle güzeldir",
        "isCorrect": true
      },
      {
        "id": "d8-c",
        "label": "İnsanların gerçekten mutlu olabilmesi için ekrandaki gibi pahalı tatillere gitmesi gerekir",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Daha gösterişli fotoğraflar bulup arkadaşına gönder!",
    "autopsyNote": "Ekranlarda yalnızca seçilmiş vitrin anları sergilenir; arkadaşını yargılamadan gerçek yaşamın değerini hatırlatmak empatik bir destektir."
  },
  {
    "id": "D9",
    "module": "M5",
    "isTrustedControl": true,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d9-guvenilir-kaynak.jpg",
    "headline": "Ulusal Bilim ve Eğitim Kurumu: 7. Sınıf Fen Deneyi Çalışma Kılavuzu",
    "contextText": "Kaynak bilgisi: Resmî eğitim kurumu alan adı (.gov.tr), yayın tarihi 14.11.2026, yazar komisyonu ve deney kaynakçası açıkça belirtilmiş.",
    "stem": "Bu eğitim içeriğinin kaynağını, tarihini ve içeriğini incelediğinde en dengeli ve kanıta dayalı karar hangisidir?",
    "options": [
      {
        "id": "d9-a",
        "label": "İnternetteki her materyal mutlaka sahte olduğu için bu kaynağı hiç incelemeden reddederim",
        "isCorrect": false
      },
      {
        "id": "d9-b",
        "label": "İçeriğin kaynak bilgisine bakmadan yalnızca sade tasarımına göre karar veririm",
        "isCorrect": false
      },
      {
        "id": "d9-c",
        "label": "İzlenebilir resmî kurumu, tarihi ve kaynakçası açık olduğu için güvenilir kaynak sayarım",
        "isCorrect": true
      }
    ],
    "impulseTrapLabel": "Bu site kesin sahtedir, hiç bakmadan hemen şikâyet et!",
    "autopsyNote": "Eleştirel okuryazarlık her içeriği reddetmek değil, izlenebilir kurumu, tarihi ve kaynakçası açık güvenilir materyalleri ayırt edebilmektir."
  },
  {
    "id": "D10",
    "module": "M5",
    "isTrustedControl": true,
    "isValueEmpathyStop": false,
    "requires3S": false,
    "media": "/media/modul5/modul5-d10-emek-fidan.jpg",
    "headline": "Okul Çevre Kulübü Fidan Dikimi Etkinlik Duyurusu",
    "contextText": "Kayıt bilgisi: İlçe ağaçlandırma takviminde yer alan 11 Kasım etkinliği, okul duyuru panosu, tarih kaydı ve yerel kurum haberiyle örtüşüyor.",
    "stem": "Etkinlik paylaşımını ve bağımsız kayıt bilgilerini incelediğinde en doğru karar hangisidir?",
    "options": [
      {
        "id": "d10-a",
        "label": "Bağımsız kurum kayıtları ve etkinlik tarihi örtüştüğü için bu duyuruyu güvenilir bulurum",
        "isCorrect": true
      },
      {
        "id": "d10-b",
        "label": "Doğada çekilen her fotoğraf yapay zekâ ürünü olabileceğinden bu etkinliği yalan ilan ederim",
        "isCorrect": false
      },
      {
        "id": "d10-c",
        "label": "Fidan dikimi sıradan bir haber olduğu için doğrulama yapmadan uydurma varsayarım",
        "isCorrect": false
      }
    ],
    "impulseTrapLabel": "Her fotoğraf yapay zekâdır, altına sahte diye yorum yaz!",
    "autopsyNote": "Görselin tek başına görünüşü yerine bağımsız takvim, duyuru ve kurum kayıtlarının örtüşmesi güvenilirlik kanıtı sunar."
  }
]
```

---

## BÖLÜM C — ZORUNLU TESTLER VE DOĞRULAMA KAPILARI

Tüm kod değişiklikleri bittikten sonra aşağıdaki yeni birim testlerini `tests/` klasörüne ekle ve hem yeni hem mevcut tüm testleri çalıştır:

### C.1. Eklenecek Yeni Otomatik Testler
1. **`tests/paket1-integrity.test.mjs`:**
   - **VER-01 Likert Testi:**
     - `scoreDeprivationLikert({})` → `total === null`, `average === null`, `isComplete === false`, `missingIds.length === 8`.
     - Yalnız `y1: 3` verilip diğerleri eksikse → `total === null`, `missingIds.length === 7`.
     - `y1: 0`, `y1: 6`, `y1: "abc"`, `y1: true`, `y1: ""` → geçersiz/eksik yakalanır, `total === null`, asla `NaN` veya `24` üretmez.
     - Tümü `1` → `total === 16`; tümü `5` → `total === 32`; tümü `3` → `total === 24`.
     - Düz maddeler `1`, `y6=5, y8=5` → `total === 8`.
     - Düz maddeler `5`, `y6=1, y8=1` → `total === 40`.
     - Ham değerlerin üzerine ters kod yazılmadığı (`rawItems.y6 === 5`, `scoredItems.y6 === 1`) doğrulanır.
   - **ER-01 & AK-01 & CSV-02 Testi:**
     - `jury_demo` rolünün gerçek ayar yazma/gerçek CSV dışa aktarma işlemlerinde engellendiği doğrulanır.
     - Kontrol ve Deney grubu için `/son-test` kilidinin `portal_settings` son test penceresiyle yönetildiği ve `1000 XP` olmadan da pencere açıkken son teste girilebildiği doğrulanır.
     - CSV dışa aktarıcısında `=SUM(A1)`, `+cmd`, `-1+1`, `@test` gibi serbest metinlerin formül enjeksiyonuna karşı kaçırıldığı doğrulanır.
2. **`tests/paket2-psychometrics.test.mjs` (`KT-02`):**
   - `T01–T12` için: tam 12 madde, her maddede 4 seçenek, hiçbir seçenekte gömülü `"A) "` öneki yok, anahtar dağılımı `3/3/3/3`, `uniqueLongest <= 3`, `firstShortest <= 3`.
   - `D1–D10` için: tam 10 durak, her durakta 3 seçenek, tek doğru cevap, anahtar dağılımı `4/3/3`, `uniqueLongest <= 3`, `firstShortest <= 3`, her durakta `typeof isTrustedControl === 'boolean'`, tam 2 adet `isTrustedControl === true` (`D9`, `D10`).
   - Yasaklı terim taraması (`T`, `Y`, `D` + `promptLogbookData.js`): `"narkoz"`, `"dijital paranoya"`, `"tiktok"`, `"instagram"`, `"reels"`, `"shorts"`, `"canva"`, `"genially"`, `"magnific"`, `"seedance"`, `"kling"`, `"capcut"`, `"%10"`, `"%90"`, `"doğrulanmış"`, `"güvenilir kontrol"` → **`0` eşleşme**.
   - `public/media/modul5/` içindeki gerçek dosya varlığı kontrolü (referans verilen her `.jpg` ve `.mp4` diskte mevcut olmalı).

### C.2. Çalıştırılacak Tüm Doğrulama Komutları
```sh
npm run verify:assets
npm test
npm run test:regression
npm run build
```
*(Ortamda Headless Edge / E2E sürücüsü hazırsa `REQUIRE_RASTER_ASSETS=1 npm run test:e2e` komutunu da çalıştır; ortamda desteklenmiyorsa atlanma nedenini açıkça yaz.)*

---

## BÖLÜM D — BEKLENEN SONUÇ RAPORU

Çalışma tamamlandığında Türkçe olarak yalnızca şu 5 başlıkta net ve kanıtlı bir kapanış raporu ver:
1. **Başlangıç / Bitiş Durumu:** Başlangıç commit'i ve değiştirilen dosyaların tam listesi.
2. **Paket 1 Durum Tablosu (`P1-1` .. `P1-7`):** Her görev için `DÜZELTİLDİ VE SINANDI` / `ZATEN UYGUN` / `AÇIK NOKTA` durumu ve somut kanıtı (`public/media/modul5/` gerçek dosya sayısı dahil).
3. **Paket 2 Kalibrasyon Kanıtı (`KT-02`):** `T01–T12` ve `D1–D10` için `uniqueLongest`, `firstShortest`, harf dağılımı ve yasaklı kelime taraması gerçek çıktısı.
4. **Test Çıktıları Özeti:** Çalıştırılan her komutun gerçek geçme/kalma sayısı.
5. **Kullanıcıya Kalan Canlı İşlemler:** GitHub Desktop commit/push ve Supabase şema kontrolü için 3 maddelik kısa onay listesi.
