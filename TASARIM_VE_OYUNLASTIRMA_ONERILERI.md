# Dijital Ehliyet 101 — Tasarım, Görselleştirme ve Savunma Temalı Oyunlaştırma Önerileri (TÜBİTAK 2204-B Sunum Raporu)

> **Hedef Kitle:** TÜBİTAK 2204-B Jüri Üyeleri, Danışman Öğretmenler, Eğitim Tasarımcıları  
> **Kapsam:** Mevcut web portalının yarışma gösterimi (showcase) açısından güçlendirilmesi, kullanıcı deneyimi akışının akıcı hale getirilmesi ve şiddetten uzak, tamamen koruma/savunma odaklı dijital karakter gelişim sisteminin kurgulanması.

---

## 1. Mevcut Arayüz Analizi ve İyileştirme Fırsatları

Mevcut Dijital Ehliyet 101 portalı güçlü bir pedagojik omurgaya (Modül 0–5, **Çifte Kalkan Modeli** ve **3 Değer Filtresi**) sahiptir; ancak yarışma jürisi ve 10–14 yaş grubu öğrenciler açısından ilk bakışta fark edilen dört görsel/deneyimsel gelişim alanı bulunmaktadır:

1. **Ana Sayfa (`/`) Kahraman Alanında Odak Görsel Eksikliği:**  
   Üst bölüm metin ve hızlı otopsi widget'ı bakımından zengindir; ancak "15 Yaş Öncesi Çifte Kalkan" kavramını tek bakışta somutlaştıran yüksek etki gücüne sahip bir vitrin illüstrasyonu eksik kalmaktadır.
2. **Öğrenci Kimliği ve Görsel Sahiplenme Eksikliği (`/giris` ve `/panel`):**  
   Öğrenciler anonim `DK-D101` gibi dedektif kodları ile kayıt olup XP ve rozet kazanmaktadır; fakat profillerinde kendilerini temsil eden, kıyafet ve ekipmanlarıyla gelişen bir **görsel karakter kartı** yer almamaktadır.
3. **Modül Sonu Ödül Anının Pasif Kalması (`/modul-1` – `/modul-5`):**  
   Modüller tamamlandığında +250 XP ve rozet verilmektedir; ancak karakterin üzerinde somut bir koruyucu dijital ekipmanın açıldığını gösteren kutlama kartı ve doğrudan profile yönlendiren görsel köprü henüz yoktur.
4. **Statik Kart Yoğunluğu ve Mikro Etkileşim Eksikliği:**  
   Yolculuk haritası, modül kartları ve rozet ızgaraları temiz bir Tailwind düzenine sahip olsa da, yarışma sunumunda canlılığı artıran hafif yüzme (`defenseFloat`), kalkan parıltısı (`shieldShimmer`) ve kart yükselme mikro animasyonları sınırlıdır.

---

## 2. Görsel ve Etkileşimli Tasarım Önerileri (Showcase Paketi)

### 2.1. Görsel Odak ve Kart Hiyerarşisi
- **Hero Vitrin İllüstrasyonu:** Ana sayfada Çifte Kalkan metaforunu anlatan geniş formatlı bir laboratuvar illüstrasyonu (`hero-cifte-kalkan.jpg`) kullanılarak öğrencinin ilk 3 saniyede projenin koruyucu misyonunu kavraması sağlanır.
- **Karakterinle Geliş Vitrin Bandı:** Ana sayfada kırmızı okul formalı ve lacivert pantolonlu kız/erkek başlangıç karakterlerini ve 5 adımlı koruyucu dijital ekipman koleksiyonunu sergileyen özel bir **"Karakterinle Geliş: Koruyucu Savunma Koleksiyonu"** bölümü eklenir.
- **Modül Bazlı Renk Semantiği:** Portal genelindeki beş eğitim durağı için tutarlı renk kimliği korunur:
  - Modül 1: Mavi (`shield-blue`) — *Kanıt Gözü*
  - Modül 2: Turkuaz (`immune-teal`) — *Bağlam Kalkanı*
  - Modül 3: Kehribar (`glare-amber`) — *3S Dürtü Freni*
  - Modül 4: Gül/Mercan (`alert-rose`) — *Öz-Değer Zırhı*
  - Modül 5: Zümrüt (`emerald`) — *Dijital Ehliyet Aurası*

### 2.2. Mikro Animasyonlar ve Erişilebilirlik
- **CSS Mikro Animasyonları (`src/index.css`):**  
  - `@keyframes defenseFloat`: Karakter ve ekipman rozetlerine sakin, dikkat dağıtmayan dikey salınım verir.
  - `@keyframes shieldShimmer`: Açılan yeni koruma katmanları üzerinde yumuşak ışık geçişi sağlar.
  - `.showcase-card-hover`: Masaüstü sunumlarında kartlara dengeli yükselme ve gölge derinliği ekler.
- **Erişilebilirlik Güvencesi:** Tüm hareketli efektler `@media (prefers-reduced-motion: reduce)` ve Tailwind `motion-reduce:animate-none` kurallarıyla korunur; dokunmatik hedefler en az `44x44px` (`min-h-[44px]`) ölçüsünde tutulur.

### 2.3. KVKK ve Anonimlik İlkeleriyle Tam Uyum
- Öğrenci profili hiçbir aşamada ad, soyad, e-posta, okul adı veya gerçek fotoğraf toplamaz.
- Karakter seçimi yalnızca çizimli anonim avatar tercihi (`avatar_gender: 'kiz' | 'erkek'`) üzerinden çalışır; veri tabanında yalnızca `kiz` veya `erkek` değeri saklanır.

---

## 3. Şiddet İçermeyen Savunma Temalı Oyunlaştırma Kurgusu

Bu oyunlaştırma sisteminin temel tasarım ilkesi **tamamen barışçıl, koruyucu ve algı güçlendirici** olmasıdır. Öğrenci ilerledikçe karakterine eklenen tüm parçalar yalnızca **"Algoritmik Göz Kamaşması"** ve **"Bilişsel Sıkışma / Bilişsel Darbe"** etkilerine karşı zihinsel koruma sağlayan dijital savunma ekipmanlarından oluşur.

### 3.1. Başlangıç Kimliği (Seviye 0)
- **Kız Dedektif (`kiz`)** ve **Erkek Dedektif (`erkek`)** olmak üzere iki başlangıç karakteri sunulur.
- İki karakter de Türkiye'deki ortaokul öğrencilerinin kolayca bağ kurabileceği biçimde **kırmızı okul forması (kırmızı süveter/tişört ve beyaz yaka)** ile **lacivert pantolon** giyer.
- Tüm modüller ilerledikçe bu okul forması korunur; yeni ekipmanlar okul formasının üzerine koruyucu katman olarak eklenir.

### 3.2. 5 Aşamalı Koruyucu Ekipman Evrimi

| Aşama | Modül | Kazanılan Savunma Ekipmanı | Çifte Kalkan & 3 Değer Filtresi Karşılığı | Görsel Katman |
|---|---|---|---|---|
| **Seviye 0** | Başlangıç (`/giris`) | **Kırmızı Okul Forması & Lacivert Pantolon** | Dedektiflik yolculuğuna hazır nötr başlangıç kimliği | Temel üniforma (`seviye-0`) |
| **Seviye 1** | Modül 1: Sentetik Bellek ve Eko-Serap | **Kanıt Büyüteçli Dijital Gözlük** (`dijital-gozluk`) | Zaman, mekân ve gölge tutarsızlıklarını süzen analiz merceği (*Dürüstlük ve Hakikat Arayışı*) | Forma üzerine camgöbeği akıllı gözlük (`seviye-1`) |
| **Seviye 2** | Modül 2: Piksel Önyargısı | **Piksel Kalkanı Holografik Kask** (`holografik-kask`) | Soğuk/sıcak ışık çerçevesi yanlılıklarını ve sahte belleği dengeleyen algı koruyucu (*Eleştirel Merak*) | Gözlüğü ve yüzü açıkta bırakan saydam vizörlü kask (`seviye-2`) |
| **Seviye 3** | Modül 3: İlk 3 Saniye Kancası | **3S Fren Dijital Kalkanı** (`dijital-kalkan`) | İlk 3 saniyedeki ani bilişsel darbeyi durdurup 3S kuralını çalıştıran enerji bariyeri (*Öz-Denetim*) | Sol kolda duraklatma simgeli altıgen saydam kalkan (`seviye-3`) |
| **Seviye 4** | Modül 4: Gerçeği Kazı Mutfağı | **Gerçeklik Zırhı Dijital Yelek** (`dijital-yelek`) | Kusursuzluk vitrinlerinin oluşturduğu kıyaslama baskısını engelleyen koruyucu yelek (*Saygı, Empati ve Kanaat*) | Kırmızı formanın üzerine oturan lacivert-turkuaz yelek (`seviye-4`) |
| **Seviye 5** | Modül 5: Dijital Direksiyon Sınavı | **Dijital Ehliyet Koruma Aurası** (`ehliyet-aurasi`) | 3 Değer Filtresi (*Doğruluk, İhtiyaç, Zarar*) ile etik sürüş ustalığı (*Dijital Sorumluluk*) | Karakterin arkasında altın-zümrüt ışık halkası ve defne mührü (`seviye-5`) |

### 3.3. Sunum ve Kullanım Akışı
1. **Kayıt (`/giris`):** Öğrenci sınıf düzeyini, davet kodunu ve 4 haneli PIN'i girerken kız veya erkek başlangıç karakterini seçer; kimlik kartının hemen yanında görsel karakter kartını görür.
2. **Yolculuk Paneli (`/panel`):** Öğrenci karakter kartında mevcut savunma seviyesini (`X / 5 Savunma Ekipmanı`), kazandığı ekipmanların açıklamalarını ve kilitli yuvaların hangi modülde açılacağını inceler; jüri sunumu için tek tıkla kız/erkek görünümü arasında geçiş yapabilir.
3. **Modül Tamamlama (`/modul-1`..`/modul-5`):** Modül bittiğinde açılan kutlama kartı, o modülde kazanılan dijital ekipmanı büyütülmüş ikonuyla gösterir ve tek tıkla `/panel` sayfasına yönlendirir.
4. **Mezuniyet (`/mezuniyet`):** 5 ekipmanın tamamı açıldığında karakter `Seviye 5` koruma aurasına ulaşır ve Dijital Ehliyet belgesiyle birlikte sergilenir.

---

## 4. Görsel Üretim Stratejisi ve Dosya Envanteri (19 Varlık)

Tüm görseller **tekil marka veya ticari araç adı öğrenci arayüzüne yansıtılmadan**, okul laboratuvarı estetiğinde **2K JPEG (`~2.0–2.5 MiB` vitrin kalitesi, yeniden sıkıştırma olmadan)** olarak üretilmek üzere 3 ana klasörde planlanmıştır:

| Klasör | Adet | Format, Çözünürlük & Boyut | Pedagojik & Vitrin Rolü |
|---|---|---|---|
| `public/media/showcase/` | 2 | `.jpg` (2K JPEG), `16:9` (`2720x1530`), `~2.0–2.5 MiB` (`<= 3072 KiB`) | `hero-cifte-kalkan.jpg` (Ana sayfa kahraman görseli) ve `showcase-savunma-gelisimi.jpg` (5 aşamalı savunma koleksiyonu bandı) |
| `public/media/characters/` | 12 | `.jpg` (2K JPEG), `3:4` (`1752x2336`), `~2.0–2.5 MiB` (`<= 3072 KiB`) | `karakter-kiz-seviye-0..5.jpg` (6 aşama) ve `karakter-erkek-seviye-0..5.jpg` (6 aşama) |
| `public/media/equipment/` | 5 | `.jpg` (2K JPEG), `1:1` (`2048x2048`), `~2.0–2.5 MiB` (`<= 3072 KiB`) | `ekipman-1-gozluk.jpg`, `ekipman-2-kask.jpg`, `ekipman-3-kalkan.jpg`, `ekipman-4-yelek.jpg`, `ekipman-5-aura.jpg` |

### Çevrimdışı ve Anlık Yükleme Güvencesi
Okul ağı kısıtlamaları veya API anahtarı henüz girilmemiş sunum ortamları için `StudentCharacterCard` ve `SmartModuleImage` bileşenleri **özel vektörel SVG yedek katmanı** içerir. Bu sayede görseller diskte henüz üretilmemiş olsa bile kırmızı okul formalı, lacivert pantolonlu ve katmanlı savunma ekipmanlı karakterler sıfır kırık görselle (`naturalWidth > 0`) eksiksiz biçimde görüntülenir.

---

## Ek A — Teknik Görsel Üretim Notu (Geliştirici Rehberi)

- **Üretim Modeli:** Nanobanana 3 (`gemini-nano-banana-3`, `v1beta` `interactions.create` uç noktası).
- **Üretim Betiği:** `scripts/generate-nanobanana3-assets.mjs`
  - Doğrulama modu (API anahtarı gerektirmez): `node scripts/generate-nanobanana3-assets.mjs --dry-run`
  - Canlı üretim modu (Ücretli / Paid-tier `GEMINI_API_KEY` gerekir): `GEMINI_API_KEY=... node scripts/generate-nanobanana3-assets.mjs`
- **Referans Zinciri (Iterative Reference Chaining):** Yüz hatlarının, kırmızı okul formasının ve lacivert pantolonun 0'dan 5'e kadar birebir tutarlı kalması için her `seviye-(N)` görseli, bir önceki `seviye-(N-1)` görselini girdi referansı olarak kullanır.
