# Dijital Ehliyet 101 — Kapsamlı Portal Durum Raporu ve Ayrıntılı Site Haritası

> **Belge Amacı:** Bu rapor, **TÜBİTAK 2204-B** kapsamında geliştirilen **Dijital Ehliyet 101: Algoritmik Göz Kamaşmasına ve Bilişsel Sıkışmaya Karşı Değer Temelli Medya Portalı**nın en güncel (son) durumunu eksiksiz biçimde belgelemek için hazırlanmıştır. Önceki sohbetlerde yer almayan **vitrin/arayüz yenilemesi, Nanobanana 3 görselleriyle desteklenen savaşsız Öğrenci Karakter Kartı ve Modül Sonu Savunma Ekipmanı Gelişim Sistemi, masaüstü/mobil uyumluluk düzenlemeleri ve otomatik doğrulama altyapısı** dâhil tüm güncel mimariyi tek çatı altında sunar.

---

## 1. Yönetici Özeti ve Son Yenilikler

### 1.1 Projenin Kuramsal Temeli (Çifte Kalkan Modeli)
Türkiye’de **15 yaş altı çocukların sosyal medya hesabı açmasının yasaklanması ve girişlerin e-Devlet kimlik doğrulamasına bağlanması** dışsal bir yasal koruma sağlar (**1. Kalkan**). **Dijital Ehliyet 101**, bu düzenlemenin çıkış gerekçesini oluşturan yapay zekâ destekli görsel/işitsel manipülasyonlara, hızlı akış tuzaklarına ve öz-değer aşınmasına karşı ortaokul (6., 7. ve 8. sınıf; ~10–14 yaş) öğrencilerinin zihnini ve değer sistemini içeriden güçlendiren önleyici bir eğitim kalkanı (**2. Kalkan / Çifte Kalkan Modeli**) sunar.

Portal, öğrencilere pasif uyarılar vermek yerine **Medya Otopsisi** ve **Aşılama (Inoculation)** yaklaşımıyla 5 etkileşimli laboratuvarda sentetik görselleri, ışık çerçevesi yanlılıklarını, ilk 3 saniye kancalarını, kusursuzluk illüzyonlarını ve karma akış ikilemlerini bizzat deneyimletir; Türkiye Yüzyılı Maarif Modeli (TYMM) Erdem–Değer–Eylem çerçevesi ile **3 Değer Filtresi**ni kalıcı alışkanlığa dönüştürür.

### 1.2 Son Dönemde Eklenen Başlıca Yenilikler
1. **Eğlenceli Vitrin ve Sunum (Showcase) Tasarımı:** Ana sayfa (`/`) statik metin yapısından çıkarılarak Çifte Kalkan sahne banner’ı, 30 saniyelik etkileşimli *Mini Otopsi Deneyi*, *Karakterinle Geliş: Savaşsız Savunma Koleksiyonu* bölümü, modül ödül etiketli 5 duraklı yolculuk haritası ve yumuşak mikro animasyonlarla zenginleştirildi.
2. **Öğrenci Profil Karakter Kartı & Savaşsız Savunma Ekipmanı Sistemi:**
   - Öğrenciler kayıt sırasında kırmızı okul formalı, beyaz yakalı ve lacivert pantolonlu **Kız Dedektif** veya **Erkek Dedektif** başlangıç karakterini seçer (panelden dilediği zaman değiştirebilir).
   - Her başarılı modül (Modül 1–5) sonunda karaktere **tamamen barışçıl ve yalnızca savunmayı ifade eden** bir dijital ekipman eklenir (Gözlük → Kask → Kalkan → Yelek → Koruma Aurası) ve karakterin portresi görsel olarak **Seviye 0’dan Seviye 5’e** evrilir.
3. **19 Adet Web-Optimize Nanobanana 3 Görseli + Kırılmaz SVG Yedek Katmanı:**
   - 2 vitrin görseli (`1600×900`, `16:9`), 12 aşamalı karakter portresi (6 Kız + 6 Erkek, `900×1200`, `3:4`) ve 5 savunma ekipmanı madalyon ikonu (`768×768`, `1:1`) gerçek JPEG olarak projeye entegre edildi ve toplam ~44 MB’den ~2,9 MB’ye web için optimize edildi.
   - Herhangi bir ağ kesintisinde kırık görsel oluşmaması için bileşen içi vektörel SVG yedekleri aktiftir.
4. **Kapsamlı Masaüstü (`1280×800`) ve Mobil (`375×812`) Ergonomi İyileştirmeleri:**
   - Masaüstü üst menüsü tek satıra hizalandı; marka adı kırpılması ve 2 satıra taşma giderildi.
   - `/veli-ogretmen` ve `/admin` tabloları mobilde kesilmeden okunabilen kart görünümüne (`md:hidden`) geçirildi.
   - `/modul-1` mobildeki buton çakışması ve fotoğraf kapanması giderildi; büyüteç metinleri `2,5x` olarak tekilleştirildi.
   - `/egitim`, `/modul-5`, `/giris` ve `/admin` üzerindeki tüm mobil dokunma hedefleri `≥ 36–44px` standardına yükseltildi.
   - `/panel` XP çubuğu toplam yolculuğu (`1000 / 1250 XP • %80`) gösterecek şekilde netleştirildi; Radar grafiği etiket çakışması (`angle=54`) çözüldü; `Demo Çıkışı` temiz yönlendirmeye bağlandı.
5. **Otomatik Kalite Güvencesi ve Test Paketi:** Medya doğrulama betiği (`verify:assets`), 8 birim/uyum testi (`npm test`), bozuk depolama regresyon testi (`test:regression`) ve katı raster kontrollü uçtan uca tarayıcı testi (`REQUIRE_RASTER_ASSETS=1 test:e2e`) eklendi.

---

## 2. Teknik Mimari ve Teknoloji Yığını

| Katman | Teknoloji / Araç | Görevi |
|---|---|---|
| **Ön Yüz Çatısı** | React `18.3.1` + Vite `5.4.11` | Hızlı SPA (Tek Sayfa Uygulaması) derleme ve bileşen mimarisi |
| **Yönlendirme** | React Router DOM `6.28.0` | 18 aktif rota, rol bazlı koruma (`AuthGuard`), sayfa geçişinde otomatik yukarı kaydırma |
| **Tasarım & Stil** | Tailwind CSS `3.4.17` + Özel CSS (`src/index.css`) | Duyarlı (responsive) tasarım, özel tema renkleri (`lab-navy`, `shield-blue`, `immune-teal`, `glare-amber`), baskı (`@media print`) ve tam ekran kuralları |
| **Görselleştirme** | Recharts `2.15.0` + Lucide React `0.468.0` | Öğrenci Radar/Çubuk gelişim grafikleri, Yönetici Deney–Kontrol ve Modül 5 analiz grafikleri, tutarlı ikon seti |
| **Etkileşimli Laboratuvar Motorları** | HTML5 Canvas, Pointer Events, Web Audio API | `2,5x` dairesel büyüteç, Üçlü Bağlam Perdesi sürgüsü, çift katmanlı 3S video/ses sentezleyici (`hookAudioEngine.js`), Kazı-Kazan gerçeklik tuvali |
| **Belge & Kart Dışa Aktarma** | `html2canvas 1.4.1` + `jspdf 2.5.2` | Anonim Kimlik Kartı (PNG/PDF), Dijital Ehliyet 101 Belgesi (PNG/Yazdır), A5 Korunma Rehberleri (PDF/Yazdır) |
| **Hibrit Veritabanı** | Supabase PostgreSQL (`@supabase/supabase-js 2.47.10`) + Tarayıcı `localStorage` | Çevrimiçi bulut senkronizasyonu + MEB Fatih ağı / çevrimdışı ortamda kesintisiz yerel kayıt |
| **Yapay Zekâ Proxy** | Vercel Serverless Function (`api/chat.js` → `gemini-2.5-flash`) | `GEMINI_API_KEY` gizli sunucu tarafında tutulur; anahtar yoksa veya ağ kapalıysa yerleşik Türkçe Sokratik simülasyona düşer |
| **Barındırma / SPA Yönlendirme** | `vercel.json` | `/api/`, `/media/` ve `/assets/` dışındaki tüm rotaları `/index.html`’e yönlendirir |

**MEB Fatih Ağı & Çevrimdışı Dayanıklılık İlkesi:** Portal hiçbir dış CDN bağımlılığına takılmadan çalışacak biçimde tasarlanmıştır. Tüm vaka görselleri, karakter/ekipman görselleri ve Modül 3–5 videoları yerel `public/media/` dizininden sunulur; harici Web 2.0 gömmeleri 6 saniye içinde yüklenmezse otomatik yerel etkileşimli slayt kartlarına (`Web2EmbedCard`) geçer; görsel dosyası eksik olursa bileşen içi SVG/Canvas sahneleri (`SmartModuleImage`, `scene-art.js`, `CharacterPortraitSvg`) devreye girer.

---

## 3. Portalın İşleyiş Biçimi, Rol Sistemi ve Güvenlik (KVKK)

### 3.1 Tasarımda Mahremiyet (KVKK Uyumlu Anonim Kimlik)
Portalda **ad, soyad, e-posta, telefon, T.C. kimlik numarası, okul adı, fotoğraf, kamera veya mikrofon kaydı kesinlikle istenmez ve veritabanında sütun olarak dahi bulunmaz.**

1. **Anonim Kayıt (`/giris` → Yeni Dedektif Kaydı):**
   - Öğrenci yalnızca **Sınıf Düzeyi** (`6`, `7` veya `8`), öğretmenin verdiği **Grup Davet Kodu** (`DENEY2027` veya `KONTROL2027`), kendi belirlediği **4 haneli PIN**, **Başlangıç Karakteri** (`Kız Dedektif` / `Erkek Dedektif`) ve **Gönüllü Katılım + Veli Onamı** kutucuklarını doldurur.
   - Sistem otomatik olarak sıradaki anonim **Dedektif Kodu**nu üretir: Deney grubu için `DK-D101, DK-D102, ...`; Kontrol grubu için `DK-K201, DK-K202, ...`.
   - 4 haneli PIN açık metin olarak saklanmaz; `hashPin()` (FNV-1a karma fonksiyonu, `pin_...`) ile özetlenir ve istemciye dönen profil nesnesinden (`sanitizeStudent`) çıkarılır.
   - Kayıt sonunda öğrenciye **Anonim Kimlik Kartı** (PNG ve PDF olarak indirilebilir) ve hemen altında başlangıç **Dedektif Karakter Kartı** (Seviye 0 / 5) gösterilir.
2. **Ortak Okul Bilgisayarı Güvenliği (`AuthContext.jsx`):**
   - Aktif oturum kalıcı `localStorage` yerine yalnızca sekme kapanınca temizlenen `window.sessionStorage` (`de101_active_session_v1`) içinde tutulur.
   - **25 dakika hareketsizlik otomatik çıkışı** vardır; 24. dakikada üstte kırmızı uyarı bandı belirir ve öğrenci işlem yapmazsa 1 dakika içinde güvenli çıkış yapılır.

### 3.2 Roller ve Modül Erişim / Kilit Mantığı
| Rol (`role`) | Nasıl Girilir? | Erişim ve Kilit Kuralları |
|---|---|---|
| `guest` (Ziyaretçi) | Giriş yapmadan | `/`, `/giris`, `/egitim`, `/proje`, `/veli-ogretmen`, `/etik` sayfalarını inceler; korunan sayfalarda `AuthGuard` ile `/giris`’e yönlendirilir. |
| `deney` (Deney Grubu) | `DENEY2027` davet koduyla kayıt veya `DK-D101..105` giriş | Sıralı ilerler: **Modül 0 (Ön Test)** → **Modül 1** → **Modül 2** → **Modül 3** → **Modül 4** → **Modül 5** (İlk 4 modül + `1000 XP` barajı) → **Son Test & Mezuniyet**. Yönetici isterse `/admin`’den modül kilitlerini açıp kapatabilir. |
| `kontrol` (Kontrol Grubu) | `KONTROL2027` davet koduyla kayıt veya `DK-K201..205` giriş | Başlangıçta yalnızca **Modül 0 (Ön Test)** ve **Son Test** açıktır. Bilimsel ölçüm sonrası etik adalet gereği `/admin` panelindeki *"Kontrol Grubu Son Test Sonrası Eğitim Modüllerini Aç"* anahtarıyla tüm etkileşimli modüller telafi eğitimi olarak açılır. |
| `jury_demo` (TÜBİTAK Jüri Demo) | Tek tıkla **"Jüri Demo"** butonu (`DK-JURI`) | Tüm 18 sayfa, 6 modül, `/mezuniyet` belgesi ve `/admin` analiz paneli kilitsiz açılır (`1000 XP`, 4/5 savunma ekipmanı hazır). Üstte sarı `DemoBanner` görünür; `Demo Çıkışı` oturumu temizleyip `/`’e döner. |
| `admin` (Araştırmacı / Öğretmen) | `DK-A001` (varsayılan PIN: `2204`) | Tüm modüllerin kilitsiz görünümü, koordinat kalibrasyon araçları ve `/admin` bilimsel veri, kilit yönetimi ve 8 CSV / JSON yedekleme merkezi. |

---

## 4. Eğitici İçerikler ve Bilimsel Müfredat

### 4.1 Araştırmanın 4 Haftalık Uygulama Akışı ve 6 Modül

| Modül | Rota | Süre & Ödül | Etkileşimli Araç & İçerik Yapısı | Kazandırılan Değer (TYMM) |
|---|---|---|---|---|
| **Modül 0: Tanı ve Ön Test** | `/modul-0` ve `/on-test` | 15 dk · 0 XP | **12 maddelik Bilişsel Kalkan Ön Testi** (4 boyut × 3 madde, milisaniyelik tepki süresi) + **8 maddelik Göreli Yoksunluk Likert Ölçeği** (Y6 ve Y8 ters puanlı, 8–40 puan). | Öz-Farkındalık ve Başlangıç Ölçümü |
| **Modül 1: Sentetik Bellek & Eko-Serap** | `/modul-1` | 20 dk · +250 XP | **1.1A** Abant Gölü 5 sn ısınma tuzağı; **1.1B** 3 Dedektif Gözlüğü slaytı; **1.2** 4 Tarih vakası & **1.3** 4 Coğrafya vakası (**8 vaka, 24 gizli kanıt**, ilk bakış sorusu + **`2,5x` dairesel büyüteç** `EvidenceMagnifier`); **1.4** 6 kartlık sınıflandırma + 2 değer seçimi + yansıtma. | Dürüstlük ve Hakikat Arayışı, Kültürel ve Doğal Mirasa Saygı |
| **Modül 2: Piksel Önyargısı & Sahte Bellek** | `/modul-2` | 20 dk · +250 XP | Isınma + 3 Işık Çerçevesi slaytı; **5 çekirdek senaryo**da körlemeli **Üçlü Bağlam Perdesi** (`TripleContextCurtain`: Soğuk/Tekinsiz – Ham – Sıcak/Halo ışık kaydırıcısı, perde öncesi/sonrası sıfat seçimi ve Sahte Bellek sorusu); Çapraz Sorgu Matrisi + kapanış yansıtması. | Sorumluluk, Adalet ve Eleştirel Merak |
| **Modül 3: İlk 3 Saniye Kancası & 3S** | `/modul-3` | 20 dk · +250 XP | 4 görsel-işitsel kanca dersi + **6 kısa dikey video akışı** (`ThreeSReelSimulator`, 6 yerel MP4 + Web Audio sentezli ses + çevrimdışı yedek): **`[S]ABİTLE` → `[S]ESSİZE AL` → `[S]ORGULA`** adımları, ms cinsinden fren hızı, siyah-beyaz metinde mantık safsatası yakalama + 6’lı safsata eşleştirme. | Öz-Denetim (Zihinsel Fren) ve Sabır |
| **Modül 4: Kurgulanmış Kusursuzluk Mutfağı** | `/modul-4` | 15 dk · +250 XP | Kusursuz Köşe ısınması + 4 mutfak hilesi + **5 Kazı-Kazan sahnesi** (`ScratchRealityCanvas` HTML5 tuvali): kazıma öncesi/sonrası Göreli Yoksunluk barometresi (`deprivation_drop`), 2 mutfak hilesi teşhisi + 6’lı eşleştirme (1000 XP ile Modül 5 kilidi açılır). | Mütevazılık, Tasarruf, Aile Bütünlüğü ve Öz-Değer |
| **Modül 5: Dijital Direksiyon — Ehliyet Sınavı** | `/modul-5` | 20 dk · +250 XP | **Model 2C — 10 Duraklı Karma Dijital Şehir Parkuru** (8 manipülatif tuzak + **2 güvenilir kontrol durağı** ile *Dijital Paranoya / Yanlış Alarm* ölçümü, her durak 10 puan = 100 puan, geçme barajı **≥ 70**). D5–D6 duraklarında canlı 3S video freni; her durakta **3 Değer Filtresi Pusulası** (`Sevgi & Saygı`, `Adalet & Merhamet`, `Sorumluluk & Tasarruf`). | Dijital Sorumluluk, Etik Karar ve Dengeli Şüphe |
| **Son Test & Mezuniyet** | `/son-test` ve `/mezuniyet` | 15 dk | 12 maddelik eşdeğer **Son Test** + 8 maddelik **Son Likert**; öncesi/sonrası karşılaştırma; kalıcı **Dijital Ehliyet 101 Sertifikası** (`DigitalLicenseCertificate`, PNG indirme & yazdırma) ve tam donanımlı Karakter Kartı. | Kalıcı Bilişsel Bağışıklık ve Etik Sürüş |

### 4.2 Destekleyici Eğitim ve Rehberlik Alanları
- **Eğitim ve Kaynaklar Merkezi (`/egitim`):**
  1. **4 Temel Ders:** Hikâyeleştirilmiş anlatım, 3 temel kazanım, `Web2EmbedCard` (6 sn zaman aşımında MEB Fatih uyumlu yerel etkileşimli kartlara geçiş) ve düşünme sorusu.
  2. **Aranabilir 11 Yaş Sözlüğü:** 5 kategoriye ayrılmış **14 temel kavram** (sade tanım, günlük örnek, dedektif ipucu ve ilgili modüle doğrudan bağlantı).
  3. **Yazdırılabilir 4 Korunma Rehberi:** A5 cep/pano kartı formatında tek tıkla **Yazdır** ve **PDF Kaydet** (`html2canvas` + `jsPDF`).
  4. **Bilimsel Kaynakça:** **6 adet APA 7** hakemli kuramsal dayanak ve portal ilişkisi.
- **Sokratik Yapay Zekâ Bilişsel Rehberi (`/rehber-ai`):**
  - 3 koçluk modu: **Kavram Kılavuzu**, **Şüpheli İçerik 3S Koçu**, **3 Değer Filtresi ve Dijital Direksiyon Koçu**.
  - **Sınav ve KVKK Kalkanı:** Öğrenciye Modül 0–5 veya test sorularının doğru şıkkını asla vermez; kişisel bilgi tespit ederse uyarır; öğrenci başına **günlük 15 mesaj** kotası uygular.
  - Sunucuda `/api/chat` (`gemini-2.5-flash`) üzerinden çalışır; anahtar/internet yoksa yerel Türkçe Sokratik simülasyon motoru kesintisiz yanıt verir.
- **Öğretmen ve Veli Rehberi (`/veli-ogretmen`):** Ev içi iletişim soruları, Bilişsel Sıkışma belirtileri, 4 haftalık sınıf içi uygulama takvimi ve 5 modüllü **TYMM Erdem–Değer–Eylem** eşleşme tablosu (mobilde kart görünümü).
- **Proje & Geliştirici İstem Günlüğü (`/proje`):** Araştırmanın 6 alt problemi, 4 haftalık deneysel takvim, anonim geliştirici ekip (`Öğrenci 1, 2, 3`) ve aranabilir/filtrelenebilir **9 kayıtlı Vibe Coding / Web 2.0 / Bilimsel Tasarım İstem Günlüğü (Prompt Logbook)**.
- **Etik İlkeler, KVKK & SSS (`/etik`):** Araştırma örneklemi (`40 öğrenci: 20 Deney + 20 Kontrol; 8 nitel görüşme`), toplanan/toplanmayan veri karşılaştırması ve 10 maddelik SSS akordeonu.

---

## 5. Oyunlaştırma Sistemi ve Savaşsız Karakter Gelişim Mimarisi

### 5.1 XP, 6 Rütbe ve 5 Dedektif Rozeti
Öğrenci her eğitim modülünü tamamladığında **+250 XP** ve 1 özel rozet kazanır (toplam **1250 XP**). Paneldeki `XpBar` bileşeni hem mevcut rütbeyi hem toplam yolculuk ilerlemesini (`ör. 1000 / 1250 XP • %80`) hem de karakter savunma seviyesini (`Savunma X/5`) birlikte gösterir.

| XP Eşiği | Rütbe Adı (`RANKS`) | Kazanılan Modül / Rozet (`BADGES`) |
|---|---|---|
| `0 XP` | Ekran Yolcusu | Başlangıç / Modül 0 Ön Test |
| `250 XP` | Zaman ve Mekân Dedektifi | Modül 1 → **Zaman ve Mekân Dedektifi** (`kanit-gozu`) |
| `500 XP` | Piksel Kalkanı Muhafızı | Modül 2 → **Piksel Kalkanı** (`baglam-dedektifi`) |
| `750 XP` | Kanca Kırıcı Uzman | Modül 3 → **Kanca Kırıcı** (`uc-saniye-kalkani`) |
| `1000 XP` | Dijital Kalkan Ustası | Modül 4 → **Gerçeklik Mimarı** (`hakikat-kaziyicisi`) *(Modül 5 kilidi açılır)* |
| `1250 XP` | 15 Yaş Öncesi Dijital Ehliyet Sahibi | Modül 5 → **Dijital Direksiyon ve Etik Sürücü** (`bilissel-mimar`) |

### 5.2 Öğrenci Karakter Kartı ve Modül Sonu Savaşsız Savunma Gelişimi
Yeni geliştirilen karakter sistemi (`src/data/character-gear-data.js` ve `src/components/common/student-character-card.jsx`) tamamen **barışçıl, şiddet ve silah içermeyen algı savunması** ilkesine dayanır:

- **Başlangıç Karakterleri (Seviye 0):** Kırmızı okul forması (beyaz yaka) ve lacivert pantolon giyen **Kız Dedektif** (`karakter-kiz-seviye-0.jpg`) ve **Erkek Dedektif** (`karakter-erkek-seviye-0.jpg`).
- **Aşamalı Görsel Evrim (Seviye 0 → Seviye 5):** Öğrenci her modülü bitirdikçe `getCharacterDefenseLevel(completed_modules)` değeri 1 artar ve karakter portresi otomatik olarak bir sonraki seviyeye (`karakter-{kiz|erkek}-seviye-{0..5}.jpg`) yükselir; ekipman yuvası kilitten çıkarak renkli **Aktif Savunma** durumuna geçer.

| Modül | Seviye | Savunma Ekipmanı | İşlevi (Savaşsız Algı Savunması) | Değer Bağlantısı | Ekipman Görseli |
|---|---|---|---|---|---|
| **Modül 1** | 1 / 5 | **Kanıt Büyüteçli Dijital Gözlük** | Zaman, mekân ve gölge tutarsızlıklarını süzen analiz gözlüğü | Dürüstlük ve Hakikat Arayışı | `ekipman-1-gozluk.jpg` |
| **Modül 2** | 2 / 5 | **Piksel Kalkanı Holografik Kask** | Işık çerçevesi önyargısına ve sahte belleğe karşı algı koruma kaskı | Eleştirel Merak ve Adalet | `ekipman-2-kask.jpg` |
| **Modül 3** | 3 / 5 | **3S Fren Dijital Kalkanı** | İlk 3 saniye şokunu ve bilişsel darbeyi durduran altıgen enerji kalkanı | Öz-Denetim (Zihinsel Fren) | `ekipman-3-kalkan.jpg` |
| **Modül 4** | 4 / 5 | **Gerçeklik Zırhı Dijital Yelek** | Kusursuzluk filtrelerinin kıyaslama baskısını engelleyen koruyucu yelek | Saygı, Empati ve Kanaat | `ekipman-4-yelek.jpg` |
| **Modül 5** | 5 / 5 | **Dijital Ehliyet Koruma Aurası** | 3 Değer Filtresi ve etik sürüş ustalığını simgeleyen ışık halkası ve defne mührü | Dijital Sorumluluk ve Etik Karar | `ekipman-5-aura.jpg` |

**Karakter Sisteminin Sitedeki Temas Noktaları:**
1. **Ana Sayfa (`/`):** Başlangıç kız/erkek karakter önizlemesi ve 5 savunma ekipmanı koleksiyonu.
2. **Kayıt Ekranı (`/giris`):** Başlangıç karakter seçimi + kayıt sonrası ilk Karakter Kartı önizlemesi.
3. **Üst Menü (`Navbar`):** Giriş yapan öğrencinin güncel savunma seviyesindeki canlı yuvarlak karakter avatarı (`NavbarCharacterAvatar`).
4. **Yolculuk Paneli (`/panel`):** Tam boyutlu `StudentCharacterCard`, `Savunma Seviyesi: X / 5` sayacı, 5 ekipman yuvası, Kız/Erkek anlık geçiş düğmesi (veritabanına/yerel depoya kalıcı kaydolur) ve 5 eksenli **Algoritmik Göz Kamaşması Karnesi** (Radar/Çubuk grafik).
5. **Modül 1–5 Kapanışları:** Modül bitiminde *"Yeni Savunma Ekipmanı Karakterine Eklendi!"* kutlama kartı ve *"Karakter Kartını Gör"* yönlendirmesi.
6. **Mezuniyet Merkezi (`/mezuniyet`):** Kalıcı sertifikanın hemen altında tam donanımlı (5/5) karakter kartı sergisi.

---

## 6. Veri Toplama Yöntemi ve Verilerin Muhafaza Edildiği Yerler

### 6.1 Hibrit Depolama Mimarisi (Bulut + Yerel Yedek)
Veri katmanı (`src/services/dataAdapter.js`) **hibrit** çalışır. Ortam değişkenlerinde (`VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY`) yapılandırma varsa ve internet açıksa **hem yerel depoya hem Supabase PostgreSQL bulut veritabanına** yazar; internet yoksa veya anahtarlar boşsa kesintisiz biçimde **tarayıcı `localStorage`** üzerinden çalışmaya devam eder.

```mermaid
flowchart LR
    UI["Öğrenci / Yönetici Arayüzü (React)"] --> AUTH["AuthContext (Aktif Oturum: sessionStorage)"]
    UI --> ADAPTER["dataAdapter.js (Hibrit Veri Motoru)"]
    UI --> AI["aiService.js (Sokratik Rehber)"]

    ADAPTER -->|"Her zaman anlık yerel kayıt"| LS["Tarayıcı localStorage (8 Anahtar)"]
    ADAPTER -->|"Supabase yapılandırılmışsa ve çevrimiçiyse"| SB["Supabase PostgreSQL (9 Tablo + RLS)"]

    AI -->|"POST /api/chat"| VERCEL["Vercel Serverless (gemini-2.5-flash)"]
    AI -->|"Anahtar yok / Çevrimdışı"| DEMOAI["Yerel Türkçe Sokratik Simülasyon"]
    AI -->|"Günlük 15 mesaj kotası"| LSQ["localStorage (de101_ai_quota_v1_*)"]

    LS --> EXPORT["Admin Paneli: 8 SPSS CSV + Tam JSON Yedek/Geri Yükle"]
    SB --> EXPORT
```

### 6.2 Verilerin Tam Olarak Nerede Tutulduğu (Tablo ve Depo Haritası)

| Veri Grubu | Bulut Deposu (Supabase `public.*`) | Yerel Depo (`window.localStorage` / `sessionStorage`) | Toplanan Temel Alanlar |
|---|---|---|---|
| **Aktif Oturum** | *(Sunucuda oturum tutulmaz)* | `sessionStorage`: `de101_active_session_v1` | Giriş yapmış anonim profil (PIN özeti hariç); sekme kapanınca veya 25 dk hareketsizlikte silinir. |
| **Anonim Öğrenci Profilleri** | `public.students` | `localStorage`: `de101_students_v3` | `detective_code`, `pin_hash`, `role`, `grade` (6/7/8), `group_type`, `avatar_gender` (`kiz`/`erkek`), `consent_confirmed`, `xp`, `rank_title`, `badges`, `completed_modules`, `module5_unlocked`, `glare_profile`, `baseline_profile`. |
| **Ön/Son Test & Likert (Genel)** | `public.assessment_results` | `localStorage`: `de101_assessments_v3` | `detective_code`, `test_type` (`on_test`, `son_test`, `likert_olcek`, `likert_son`), `total_score`, `subscores`, `answers`, `duration_seconds`. |
| **Faz 7 SPSS Bataryası** | `public.phase7_assessments` | `localStorage`: `de101_phase7_assessments_v1` | `student_code`, `assessment_type` (`pre`/`post`), `dim1..dim4_score` (0–3), `total_cognitive_score` (0–12), `avg_reaction_time_ms`, `likert_raw_items`, `likert_scored_items` (Y6, Y8 ters), `deprivation_total` (8–40), `item_answers`. |
| **Modül 1–5 Etkileşim Logları** | `public.module_interactions` | `localStorage`: `de101_interactions_v5` | İlk bakış yanılma (`first_glance_fooled`), yanlış tıklama, sınıflandırma puanı, Modül 2 ışık çerçevesi / önyargı düşüşü / sahte bellek hatası, Modül 3 3S fren süresi (`freeze_time_ms`) / safsata doğruluğu, Modül 4 kazıma öncesi-sonrası yoksunluk (`deprivation_drop`) / mutfak hilesi, öğrenci yansıtma metinleri. |
| **Modül 5 Sınav Sonuçları (Upsert)** | `public.module5_results` | `localStorage`: `de101_module5_results_v1` | Öğrenci başına güncel sınav satırı: `first_attempt_score`, `final_score`, `attempt_count`, `impulse_trap_clicks`, `feed_true_positive`, `false_alarm_count` (Dijital Paranoya), `value_filter_usage`, `d5_freeze_ms`, `d6_freeze_ms`, `avg_video_freeze_ms`, `passed`. |
| **Modül 5 Etik & Akış Logları** | `public.driving_ethics_logs` | `localStorage`: `de101_driving_ethics_v3` | Her Modül 5 denemesinin ayrıntılı manipülasyon yakalama, yanlış alarm, etik puan, tepki süresi ve JSON detay kaydı. |
| **Yapay Zekâ Rehber Sohbetleri** | `public.ai_chat_logs` | `localStorage`: `de101_ai_logs_v1` (son 200 kayıt) + `de101_ai_quota_v1_<kod>_<tarih>` | `detective_code`, `user_message`, `assistant_reply`, `mode` (`gemini-2.5-flash` / `demo-simulation`). |
| **Portal Kilit & Davet Ayarları** | `public.portal_settings` (`id='global'`) | `localStorage`: `de101_portal_settings_v1` | `invite_code_deney`, `invite_code_kontrol`, `unlock_control_after_post_test`, `module_locks` (Modül 1–5 ve Son Test kilit anahtarları). |
| **Geliştirici İstem Günlüğü** | `public.prompt_logbook` | Kod içi yedek (`src/data/promptLogbookData.js`) | `log_date`, `student_slot` (`Öğrenci 1/2/3`), `category`, `title`, `goal`, `prompt_text`, `student_review_note`. |

**Veri Güvenliği ve Şema Uyumluluğu:** `supabase/schema.sql` dosyasında tüm 9 tabloda **Satır Düzeyinde Güvenlik (RLS)** etkindir (`students` eklemesi `consent_confirmed = true` koşuluna bağlıdır). Ayrıca eski bir Supabase veritabanında `avatar_gender` sütunu henüz eklenmemişse `dataAdapter.js` hatayı yakalayıp uyumlu kayıt yaparak sistemin çökmesini önler (`isMissingAvatarGenderColumnError`).

### 6.3 Bilimsel Dışa Aktarım (8 SPSS/Excel CSV + Tam JSON Yedek)
`/admin` panelinde araştırmacılar için **UTF-8 BOM** kodlamalı (Excel/SPSS/Jamovi’de Türkçe karakter sorunu çıkarmayan) **8 ayrı CSV dışa aktarıcısı** (`src/services/csvExporter.js`) bulunur. Varsayılan olarak tüm demo/seed kayıtları (`DK-JURI`, `DK-D101..`, `is_demo: true`) otomatik dışlanır; istenirse *"Örnek / Demo verileri CSV’ye dâhil et"* kutusu işaretlenebilir.

1. `on_son_test_ve_yoksunluk_spss.csv` — Faz 7 SPSS ana veri seti (4 boyut `0–12`, `ort_tepki_ms`, `y1..y8` ters puanlı, `goreli_yoksunluk_toplam`, `sure_sn`).
2. `modul5_direksiyon_sinavi.csv` — Modül 5 ilk/final puanı, deneme sayısı, dürtü tuzağı, doğru manipülasyon tespiti, yanlış alarm (Dijital Paranoya), 3 Değer Filtresi kullanımı, video fren ms ortalaması.
3. `on_son_test_verileri.csv` — 100’lük sistemde ön/son test alt boyut puanları, ortalama tepki süresi ve gelişim farkı.
4. `goreceli_yoksunluk_likert.csv` — Ön/son 8 maddelik Likert skorları + Modül 4 kazı-kazan ortalama yoksunluk değişimi (`m4_envy_delta_ort`).
5. `modul_1_4_etkilesim_loglari.csv` — Modül 1–4 satır bazlı tüm etkileşim logları ve yansıtma metinleri (psödo-replikasyonu önleyen ham tablo).
6. `piksel_sifat_ve_sahte_bellek.csv` — Modül 2 13 sütunlu ışık çerçevesi, ilk/son sıfatlar, önyargı düşüş farkı ve sahte bellek hata sayısı.
7. `goreli_yoksunluk_kazi_kazan.csv` — Modül 4 10 sütunlu sahne bazlı kazıma yüzdesi, süresi, yoksunluk düşüşü ve mutfak hilesi doğruluğu.
8. `modul5_direksiyon_ve_etik.csv` — Modül 5 deneme bazlı akış tespiti, yanlış alarm ve etik puan günlüğü.
- **Tam JSON Yedekleme / Geri Yükleme:** Çevrimdışı okul bilgisayarlarında toplanan tüm yerel veriler tek tıkla `.json` olarak dışa aktarılabilir ve başka bir bilgisayara geri yüklenebilir.

---

## 7. Ayrıntılı Site Haritası

### 7.1 Görsel Site Haritası (18 Aktif Rota ve Erişim Akışı)

```mermaid
flowchart TD
    ROOT["Ana Sayfa (/) — Vitrin, Mini Otopsi Deneyi, Karakter Koleksiyonu, 5 Duraklı Harita"]

    subgraph PUBLIC ["Herkese Açık Bilgi ve Giriş Alanları"]
        GIRIS["Giriş & Kayıt Merkezi (/giris) — Anonim Kayıt, Karakter Seçimi, Kimlik Kartı, Jüri Demo"]
        EGITIM["Eğitim Merkezi (/egitim) — 4 Ders, 14 Kavram Sözlük, 4 PDF Rehber, 6 APA 7 Kaynak"]
        PROJE["Proje & İstem Günlüğü (/proje) — 6 Alt Problem, 4 Hafta Plan, 9 Prompt Logbook Kaydı"]
        VELI["Veli & Öğretmen Rehberi (/veli-ogretmen) — Ev Kılavuzu, 4 Hafta Ders Planı, TYMM Eşleşme"]
        ETIK["Etik, KVKK & SSS (/etik) — Gizlilik Beyanı ve 10 Maddelik SSS"]
    end

    subgraph STUDENT ["Anonim Öğrenci Laboratuvarı (AuthGuard Korumalı)"]
        PANEL["Yolculuk Paneli (/panel) — XP Barı, Karakter Kartı (Seviye 0-5), Radar Karnesi, 5 Rozet, Modül Haritası"]
        M0["Modül 0 & Ön Test (/modul-0, /on-test) — 12 Bilişsel Madde + 8 Likert"]
        M1["Modül 1 (/modul-1) — 2,5x Büyüteç · 8 Vaka / 24 Kanıt → Dijital Gözlük"]
        M2["Modül 2 (/modul-2) — Üçlü Bağlam Perdesi · 5 Senaryo → Holografik Kask"]
        M3["Modül 3 (/modul-3) — 3S Dikey Video Simülatörü · 6 Video → Dijital Kalkan"]
        M4["Modül 4 (/modul-4) — Kazı-Kazan Tuvali · 5 Sahne → Dijital Yelek (1000 XP)"]
        M5["Modül 5 (/modul-5) — Dijital Direksiyon Sınavı · 10 Durak → Koruma Aurası"]
        SON["Son Test (/son-test) — 12 Eşdeğer Madde + 8 Son Likert & Gelişim Karnesi"]
        MEZUN["Mezuniyet Merkezi (/mezuniyet) — PNG/Yazdırılabilir Ehliyet Belgesi + Tam Karakter Kartı"]
        AI["Sokratik Rehber AI (/rehber-ai) — 3 Koçluk Modu · Günlük 15 Mesaj"]
    end

    subgraph ADMIN_ZONE ["Araştırmacı ve Jüri Analiz Alanı (admin / jury_demo)"]
        ADMIN["Araştırmacı Analiz Paneli (/admin) — Grafikler, Davet Kodları, Modül Kilitleri, 8 SPSS CSV, JSON Yedek"]
    end

    ROOT --> GIRIS
    ROOT --> EGITIM
    ROOT --> PROJE
    ROOT --> VELI
    ROOT --> ETIK
    GIRIS --> PANEL
    PANEL --> M0
    M0 --> M1
    M1 --> M2
    M2 --> M3
    M3 --> M4
    M4 --> M5
    M5 --> MEZUN
    M5 --> SON
    PANEL --> AI
    PANEL --> ADMIN
    ROOT -.->|"Bilinmeyen rota (*)"| ROOT
```

### 7.2 Tüm 18 Rotanın Eksiksiz Döküm Tablosu

| # | Rota (URL) | Sayfa Dosyası | Yetki | Sayfa İçeriği ve Öne Çıkan Bileşenler |
|---|---|---|---|---|
| 1 | `/` | `src/pages/home-page.jsx` | Herkese Açık | Hero + 30 sn Mini Otopsi Deneyi (2 vaka) + Çifte Kalkan sahne banner’ı (`hero-cifte-kalkan.jpg`) + Çifte Kalkan özeti + *Karakterinle Geliş* (`showcase-savunma-gelisimi.jpg`, Kız/Erkek Seviye 0 portreleri, 5 savunma ekipmanı) + 5 duraklı yolculuk haritası + 5 değer sütunu. |
| 2 | `/giris` | `src/pages/auth-page.jsx` | Herkese Açık | Sekmeli kayıt/giriş: 6/7/8. sınıf seçimi, davet kodu, 4 haneli PIN, Kız/Erkek başlangıç karakter seçici, 2 onam kutusu, PNG/PDF indirilebilir Anonim Kimlik Kartı, başlangıç `StudentCharacterCard`, Tek Tıkla Jüri Demo ve 4 hızlı test hesabı. |
| 3 | `/panel` | `src/pages/dashboard-page.jsx` | Girişli | Üst profil özeti + `XpBar` (toplam XP ve % ilerleme + Savunma X/5) + `StudentCharacterCard` (anlık Kız/Erkek geçişi ve 5 ekipman yuvası) + `Algoritmik Göz Kamaşması Karnesi` (Radar/Çubuk grafik) + 5 `BadgeCard` + 6 kilit mantıklı modül kartı. |
| 4 | `/egitim` | `src/pages/education-page.jsx` | Herkese Açık | 4 sekme: 4 Temel Ders (`Web2EmbedCard`), 14 kavramlı aranabilir/kategorili 11 Yaş Sözlüğü, A5 yazdırılabilir/PDF indirilebilir 4 Korunma Rehberi, 6 APA 7 bilimsel kaynakça. |
| 5 | `/proje` | `src/pages/project-page.jsx` | Herkese Açık | Çifte Kalkan mimari özeti, 6 alt problem, 4 haftalık deneysel takvim, aranabilir ve öğrenci/kategori filtreli 9 kayıtlı Geliştirici İstem Günlüğü (`Prompt Logbook`). |
| 6 | `/veli-ogretmen` | `src/pages/parent-teacher-page.jsx` | Herkese Açık | Veliler için 3 dedektif iletişim sorusu, Bilişsel Sıkışma belirtileri, 4 haftalık öğretmen uygulama takvimi, 5 modüllü TYMM Erdem–Değer–Eylem eşleşme tablosu (mobilde kartlar). |
| 7 | `/etik` | `src/pages/ethics-page.jsx` | Herkese Açık | MEB izni, 40 öğrencilik örneklem ve KVKK özet kartları, toplanan vs. toplanmayan veriler tablosu, 10 maddelik SSS akordeonu. |
| 8 | `/modul-0` | `src/pages/modul-0-page.jsx` | Girişli | `AssessmentFlow` (`mode="pre"`): 12 maddelik Ön Test + 8 maddelik Göreli Yoksunluk Likert bataryası (Modül 1 kilidini açar). |
| 9 | `/on-test` | `src/pages/on-test-page.jsx` | Girişli | `/modul-0` ile aynı başlangıç tanı ölçümü ekranı (doğrudan erişim kısayolu). |
| 10 | `/modul-1` | `src/pages/modul-1-page.jsx` | Girişli | 4 adımlı laboratuvar: 1.1 Abant Gölü ısınma + 3 kural slaytı, 1.2 Tarih (4 vaka) ve 1.3 Coğrafya (4 vaka) `EvidenceMagnifier` (`2,5x` büyüteç, tam ekran modu), 1.4 6 kartlık sınıflandırma + değer/yansıtma + Dijital Gözlük kutlaması. |
| 11 | `/modul-2` | `src/pages/modul-2-page.jsx` | Girişli | 4 adımlı laboratuvar: Kedi ısınması + 3 ışık slaytı, 5 çekirdek senaryoda `TripleContextCurtain` (Soğuk–Ham–Sıcak sürgü + sıfat/sahte bellek), Çapraz Sorgu Matrisi, kapanış + Holografik Kask kutlaması. |
| 12 | `/modul-3` | `src/pages/modul-3-page.jsx` | Girişli | 4 adımlı laboratuvar: 4 görsel-işitsel kanca dersi, 6 kısa dikey videoda `ThreeSReelSimulator` (`[S]ABİTLE`/`[S]ESSİZE AL`/`[S]ORGULA` + ses sentezi + safsata seçimi), 6’lı eşleştirme, kapanış + Dijital Kalkan kutlaması. |
| 13 | `/modul-4` | `src/pages/modul-4-page.jsx` | Girişli | 4 adımlı laboratuvar: Kusursuz Köşe ısınması + 4 mutfak hilesi, 5 sahnede `ScratchRealityCanvas` (HTML5 Kazı-Kazan + yoksunluk barometresi), 6’lı eşleştirme, kapanış + Dijital Yelek kutlaması (`1000 XP`). |
| 14 | `/modul-5` | `src/pages/modul-5-page.jsx` | Girişli (1000 XP / İlk 4 Modül) | `DigitalDrivingExam` (Model 2C): 10 duraklı karma şehir parkuru (8 tuzak + 2 güvenilir kontrol, D5–D6 canlı video freni, 3 Değer Filtresi Pusulası) + ≥ 70 puanla Koruma Aurası ve Dijital Ehliyet kazanımı. |
| 15 | `/son-test` | `src/pages/son-test-page.jsx` | Girişli (Modül 5 sonrası / Kontrol) | `AssessmentFlow` (`mode="post"`): 12 eşdeğer Son Test + 8 Son Likert ve başlangıç–sonuç karşılaştırma çıktısı. |
| 16 | `/mezuniyet` | `src/pages/mezuniyet-page.jsx` | Girişli (Modül 5 geçen / Demo) | `DigitalLicenseCertificate` (kalıcı anonim belge, PNG indir & yazdır) + `StudentCharacterCard` (5/5 tam savunma görünümü). |
| 17 | `/rehber-ai` | `src/pages/rehber-ai-page.jsx` | Girişli | KVKK uyarı şeridi, 3 koçluk modu sekmesi, hazır başlangıç soruları, günlük `15` mesaj sayacı ve bulut/yerel motor durum göstergeli Sokratik sohbet ekranı. |
| 18 | `/admin` | `src/pages/admin-page.jsx` | `admin` / `jury_demo` | 4 özet KPI, Deney–Kontrol Ön/Son grafik, davet kodları ve 6 modül kilit anahtarı + Kontrol telafi açılışı, Faz 7 bilimsel karşılaştırma, Modül 2–5 özetleri ve Recharts grafiği, öğrenci sonuçları (mobilde kartlar), 8 SPSS CSV indirme ve JSON yedek/geri yükleme. |

*(Not: Tanımlanmamış tüm URL yolları `<Route path="*" element={<Navigate to="/" replace />} />` ile ana sayfaya yönlendirilir.)*

### 7.3 Kod ve Medya Klasör Haritası
```text
PORTAL CODE/
├── api/
│   └── chat.js                              # Vercel Serverless proxy (gemini-2.5-flash)
├── supabase/
│   └── schema.sql                           # 9 tablo, indeksler ve KVKK uyumlu RLS politikaları
├── scripts/
│   ├── generate-nanobanana3-assets.mjs      # 19 Nanobanana 3 görseli için manifest & üretim betiği
│   └── verify-media-assets.mjs              # 19 görsel için format (magic-byte), oran & boyut doğrulayıcı
├── tests/
│   ├── character-progression.test.mjs       # 8 birim ve sıfır-şiddet / marka uyum testi
│   ├── corrupted-storage-regression.mjs     # Bozuk localStorage kurtarma regresyon testi
│   └── e2e-showcase.mjs                     # Headless Edge CDP uçtan uca 4 akış testi (A, B, C, D)
├── src/
│   ├── App.jsx                              # 18 rota ve küresel iskelet (DemoBanner, Navbar, Footer)
│   ├── context/AuthContext.jsx              # Oturum, PIN/rol, kilit mantığı, 25 dk otomatik çıkış
│   ├── services/
│   │   ├── dataAdapter.js                   # Hibrit Supabase + localStorage veri motoru + seed verileri
│   │   ├── csvExporter.js                   # 8 ayrı UTF-8 BOM SPSS/Excel CSV üreticisi
│   │   ├── aiService.js                     # /api/chat istemcisi, günlük 15 kota ve yerel Sokratik yedek
│   │   └── supabaseClient.js                # İsteğe bağlı Supabase istemcisi
│   ├── components/
│   │   ├── layout/                          # navbar, demo-banner, footer, auth-guard, scroll-to-top
│   │   ├── common/                          # student-character-card, xp-bar, badge-card, smart-module-image,
│   │   │                                    # web2-embed-card, activity-fullscreen-shell, dual-layer-hook-video
│   │   ├── assessment/                      # AssessmentFlow.jsx (Ön Test & Son Test bataryası)
│   │   └── modul1..modul5/                  # EvidenceMagnifier, TripleContextCurtain, ThreeSReelSimulator,
│   │                                        # ScratchRealityCanvas, DigitalDrivingExam, DigitalLicenseCertificate
│   ├── data/                                # contentConfig, character-gear-data, assessmentData/Items,
│   │                                        # modul1..5Data, drivingEthicsData, educationData, glossaryData, promptLogbookData
│   ├── hooks/ & utils/                      # useFullscreenActivity, useScrollTopOnChange, hookAudioEngine, scene-art
│   └── pages/                               # 18 sayfa bileşeni (yukarıdaki tablo)
└── public/media/                            # Toplam 123 medya dosyası (114 JPG + 9 MP4, ~219,0 MB)
    ├── showcase/                            # 2 JPG (0,51 MB) — Ana sayfa Çifte Kalkan & Savunma Koleksiyonu
    ├── characters/                          # 12 JPG (1,88 MB) — Kız & Erkek Seviye 0..5 karakter portreleri
    ├── equipment/                           # 5 JPG (0,43 MB) — 5 savaşsız savunma ekipmanı madalyon ikonu
    ├── modul1/                              # 16 JPG (12,73 MB) — Kapak, ısınma, 3 slayt, 8 vaka, rozet, kutlama
    ├── modul2/                              # 24 JPG (14,56 MB) — Kapak, ısınma (3), 5 senaryo×3 ışık (15), 3 slayt, rozet, kutlama
    ├── modul3/                              # 13 JPG + 6 MP4 (117,37 MB) — 6 kısa dikey video, posterler, 4 kanca, rozet
    ├── modul4/                              # 19 JPG (13,19 MB) — 5 vitrin + 5 gerçek katman, ısınma, 4 malzeme, rozet
    └── modul5/                              # 26 dosya: 23 JPG + 3 MP4 (58,30 MB) — 10 durak, 12 test görseli, belge fonu, mühür
```

---

## 8. Kalite Güvencesi ve Doğrulama Durumu

Son derleme ve canlı tarayıcı denetimlerinde aşağıdaki tüm kapılar **sıfır hata** ile geçilmiştir:

| Doğrulama Komutu / Test | Kapsam | Durum |
|---|---|---|
| `npm run verify:assets` | 19 Nanobanana 3 görseli (gerçek JPEG magic-byte, `16:9`/`3:4`/`1:1` oran, boyut) | **GEÇTİ** (`19/19`) |
| `npm run build` | Vite üretim derlemesi (`dist/`) | **GEÇTİ** (`0` hata) |
| `npm test` | 8 birim & uyum testi (karakter gelişimi, sıfır silah/savaş terimi, sıfır ticari marka) | **GEÇTİ** (`8/8`) |
| `npm run test:regression` | Bozuk/eksik `localStorage` kurtarma ve geri uyumluluk | **GEÇTİ** |
| `REQUIRE_RASTER_ASSETS=1 npm run test:e2e` | Kayıt, karakter seçimi, Modül 1 → Gözlük, Modül 5 → Aura, Mezuniyet, cinsiyet geçişi kalıcılığı | **GEÇTİ** (`4/4` akış) |
| Canlı Tarayıcı QA (`1280×800` & `375×812`) | 18 rotanın tamamında konsol, ağ, kırık medya, yatay taşma, dokunma hedefleri ve görsel ergonomi | **GEÇTİ** (`0` konsol/ağ/görsel hatası, `0` taşma) |
