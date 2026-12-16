# Dijital Ehliyet 101 — Görsel Yükleme ve Bağımsız Değerlendirme Kontrol Listesi

Bu kontrol listesi, **Nanobanana 3 (`gemini-nano-banana-3`)** ile üretilen **19 adet görselin** manuel olarak `public/media/{showcase,characters,equipment}/` klasörlerine yerleştirilmesinin ardından hem teknik doğrulamayı hem de bağımsız pedagojik/görsel rubrik kontrolünü eksiksiz tamamlamak için hazırlanmıştır.

> **Not:** Tüm görsellerin üzerinde **sıfır metin, sıfır harf, sıfır filigran** bulunmalı; yalnızca **savaşsız, şiddet içermeyen eğitsel savunma** teması kullanılmalıdır. Tüm 19 varlık, kalite kaybına yol açan yeniden sıkıştırma yapılmadan özgün **Nanobanana 3 2K JPEG (`~2.0–2.5 MiB`)** formatında saklanır (`ekipman-1-gozluk..jpg` dosya adı `ekipman-1-gozluk.jpg` olarak normalize edilmiştir).

---

## 1. Yüklenecek 19 Dosya Envanteri (Tam Yol, Oran, Format ve Boyut Tablosu)

### A. Vitrin Görselleri (`public/media/showcase/` — 2 Dosya)

| # | Dosya Yolu | En-Boy Oranı & Çözünürlük | Format | Min / Tipik (2K) / Hedef / Üst Sınır | İçerik Özeti |
|---|------------|---------------------------|--------|---------------------------------------|--------------|
| 1 | `public/media/showcase/hero-cifte-kalkan.jpg` | `16:9` yatay (`2720x1530`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Çifte Kalkan (yasal kalkan + içsel bilişsel kalkan) altında doğa ve tarih hologramlarını inceleyen iki ortaokul öğrencisi |
| 2 | `public/media/showcase/showcase-savunma-gelisimi.jpg` | `16:9` yatay (`2720x1530`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Laboratuvar sahnesinde kırmızı okul formalı öğrenci etrafında 5 barışçıl holografik savunma ekipmanı (gözlük, kask, kalkan, yelek, aura) |

### B. Kız Dedektif Kademeli Portreleri (`public/media/characters/` — 6 Dosya)

| # | Dosya Yolu | En-Boy Oranı & Çözünürlük | Format | Min / Tipik (2K) / Hedef / Üst Sınır | Kademe / Ekipman |
|---|------------|---------------------------|--------|---------------------------------------|------------------|
| 3 | `public/media/characters/karakter-kiz-seviye-0.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Başlangıç (Seviye 0): Kırmızı okul forması + beyaz yaka + lacivert pantolon, aksesuarsız |
| 4 | `public/media/characters/karakter-kiz-seviye-1.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 1 (Modül 1): + Kanıt Büyüteçli Dijital Gözlük |
| 5 | `public/media/characters/karakter-kiz-seviye-2.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 2 (Modül 2): + Piksel Kalkanı Holografik Algı Kaskı (yüz ve gözlük görünür) |
| 6 | `public/media/characters/karakter-kiz-seviye-3.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 3 (Modül 3): + Sol kolda altıgen saydam 3S Fren Dijital Kalkanı (duraklat simgeli) |
| 7 | `public/media/characters/karakter-kiz-seviye-4.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 4 (Modül 4): + Kırmızı forma üzerine Gerçeklik Zırhı Dijital Yelek (kırmızı kollar ve lacivert pantolon görünür) |
| 8 | `public/media/characters/karakter-kiz-seviye-5.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 5 (Modül 5): + Altın-zümrüt Dijital Ehliyet Koruma Aurası halkası ve defne mührü |

### C. Erkek Dedektif Kademeli Portreleri (`public/media/characters/` — 6 Dosya)

| # | Dosya Yolu | En-Boy Oranı & Çözünürlük | Format | Min / Tipik (2K) / Hedef / Üst Sınır | Kademe / Ekipman |
|---|------------|---------------------------|--------|---------------------------------------|------------------|
| 9 | `public/media/characters/karakter-erkek-seviye-0.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Başlangıç (Seviye 0): Kırmızı okul forması + beyaz yaka + lacivert pantolon, aksesuarsız |
| 10 | `public/media/characters/karakter-erkek-seviye-1.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 1 (Modül 1): + Kanıt Büyüteçli Dijital Gözlük |
| 11 | `public/media/characters/karakter-erkek-seviye-2.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 2 (Modül 2): + Piksel Kalkanı Holografik Algı Kaskı (yüz ve gözlük görünür) |
| 12 | `public/media/characters/karakter-erkek-seviye-3.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 3 (Modül 3): + Sol kolda altıgen saydam 3S Fren Dijital Kalkanı (duraklat simgeli) |
| 13 | `public/media/characters/karakter-erkek-seviye-4.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 4 (Modül 4): + Kırmızı forma üzerine Gerçeklik Zırhı Dijital Yelek (kırmızı kollar ve lacivert pantolon görünür) |
| 14 | `public/media/characters/karakter-erkek-seviye-5.jpg` | `3:4` dikey (`1752x2336`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Seviye 5 (Modül 5): + Altın-zümrüt Dijital Ehliyet Koruma Aurası halkası ve defne mührü |

### D. Savunma Ekipmanı Madalyon İkonları (`public/media/equipment/` — 5 Dosya)

| # | Dosya Yolu | En-Boy Oranı & Çözünürlük | Format | Min / Tipik (2K) / Hedef / Üst Sınır | İlgili Modül & Ekipman |
|---|------------|---------------------------|--------|---------------------------------------|------------------------|
| 15 | `public/media/equipment/ekipman-1-gozluk.jpg` | `1:1` kare (`2048x2048`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Modül 1 — Kanıt Büyüteçli Dijital Gözlük *(not: `ekipman-1-gozluk..jpg` adı `ekipman-1-gozluk.jpg` olarak normalize edilmiştir)* |
| 16 | `public/media/equipment/ekipman-2-kask.jpg` | `1:1` kare (`2048x2048`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Modül 2 — Piksel Kalkanı Holografik Kask |
| 17 | `public/media/equipment/ekipman-3-kalkan.jpg` | `1:1` kare (`2048x2048`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Modül 3 — 3S Fren Dijital Kalkanı |
| 18 | `public/media/equipment/ekipman-4-yelek.jpg` | `1:1` kare (`2048x2048`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Modül 4 — Gerçeklik Zırhı Dijital Yelek |
| 19 | `public/media/equipment/ekipman-5-aura.jpg` | `1:1` kare (`2048x2048`) | JPEG (`.jpg`) | `>= 10 KiB` / `~2.0–2.5 MiB` / `<= 3072 KiB` / `<= 4 MiB` | Modül 5 — Dijital Ehliyet Koruma Aurası |

---

## 2. Bağımsız Değerlendirme Rubriği (4 Kontrol Maddesi)

Görseller yerleştirildikten sonra aşağıdaki 4 bağımsız değerlendirme ölçütünü tek tek işaretleyin:

- [ ] **1. Görsel Bütünlük ve Stil Uyumu:** Tüm 19 görsel aynı sıcak 3D animasyon eğitim filmi estetiğine, koyu lacivert-turkuaz dijital laboratuvar aydınlatmasına ve temiz kompozisyona sahip; hiçbir görselde yazı, harf, logo veya filigran yok.
- [ ] **2. Kız ve Erkek Karakterlerde Kırmızı Okul Forması + Lacivert Pantolon Tutarlılığı:** Hem kız hem erkek karakter serisinde (`seviye-0` -> `seviye-5`) kırmızı okul forması, beyaz polo yaka ve lacivert pantolon net görünüyor; seviye ilerledikçe yüz, saç ve duruş sabit kalıyor; `object-top` hizalaması sayesinde portrelerde baş ve holografik kask üst kenardan kesilmiyor.
- [ ] **3. Sadece Savaşsız Savunma Ekipmanları (Sıfır Şiddet / Sıfır Silah):** Görsellerde kesinlikle hiçbir saldırı aracı, silah, kılıç, patlama veya çatışma ögesi bulunmuyor. Yalnızca 5 koruyucu ekipman (analiz gözlüğü, algı koruma kaskı, duraklatma simgeli kalkan, koruyucu yelek ve altın-zümrüt ehliyet aurası) yer alıyor.
- [ ] **4. Kesintisiz Vitrin ve Portal Akışı:** Ana sayfa (`/`) vitrini, kayıt ekranındaki (`/giris`) başlangıç karakter seçimi, Modül 1–5 sonundaki savunma ekipmanı açılış kartları, Yolculuk Paneli (`/panel`) ve Mezuniyet Belge Merkezi (`/mezuniyet`) ekranlarında kırık görsel (`naturalWidth === 0`) veya yatay taşma oluşmadan tüm raster görseller sorunsuz yükleniyor.

---

## 3. Yükleme Sonrası Doğrulama Komutları

Tüm 19 dosyayı `public/media/{showcase,characters,equipment}/` altına yerleştirdikten sonra proje kök dizininde (PowerShell) şu komutları sırasıyla çalıştırın:

```powershell
# 1) 19 görselin varlık, boyut, magic-byte (JPEG/PNG) ve IHDR/SOF en-boy oranı doğrulaması
npm.cmd run verify:assets
# (Alternatif doğrudan betik çağrısı: node scripts/verify-media-assets.mjs)

# 2) Üretim derlemesi (dist/ kontrolü)
npm.cmd run build

# 3) Karakter ilerleme ve savunma ekipmanı birim testleri
npm.cmd test

# 4) Bozuk depolama (localStorage/sessionStorage) regresyon testleri
npm.cmd run test:regression

# 5) Gerçek raster görselleri zorunlu kılan uçtan uca (E2E) tarayıcı testi
$env:REQUIRE_RASTER_ASSETS="1"
npm.cmd run test:e2e
```

### Beklenen Çıktı Özeti
- `verify-media-assets.mjs` çıktısında **`19 / 19 hazır`** ve çıkış kodu **`0`** görünmelidir.
- `npm.cmd run build`, `npm.cmd test`, `npm.cmd run test:regression` ve `REQUIRE_RASTER_ASSETS=1` ile `npm.cmd run test:e2e` komutlarının tamamı hatasız (`exit code 0`) tamamlanmalıdır.
