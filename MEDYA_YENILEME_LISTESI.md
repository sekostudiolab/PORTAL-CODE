# DİJİTAL EHLİYET 101 — GÖRSEL VE VİDEO YENİLEME / DÜZELTME LİSTESİ

> **Amaç:** Yazılım, veri katmanı, Modül 5 (`Model 2C`) ve Ölçme Bataryası güncellemeleri tamamlandıktan sonra; `public/media/` altına eklenecek **yeni dosyaları** ve yeniden üretilecek / rötuşlanacak / sıkıştırılacak **mevcut görsel ve videoları** eksiksiz teknik özellikleriyle listelemektir.
> **Kural Hatırlatması:** Tüm yeni ve yenilenen dosya adları **küçük İngilizce harf ve tire (`-`)** içermeli; Türkçe karakter ve boşluk kullanılmamalıdır (`PROJE_KILAVUZU.md §1.3.5`).

---

## P0 — KRİTİK ÖNCELİK (YENİ EKLEME, ZORUNLU DEĞİŞİM VE ACİL SIKIŞTIRMA)

Bu gruptaki 2 yeni görsel **Modül 5 (`D9` ve `D10` Güvenilir Kontrol Durakları)** için sıfırdan gereklidir; diğer 5 varlık ise pedagojik kanıt hatası, bozuk AI yazısı, kamera taklası veya aşırı dosya boyutu nedeniyle mutlaka yenilenmeli/kodlanmalıdır.

| Sıra | İşlem | Hedef Dosya Yolu (`PORTAL CODE/...`) | Tür / Çözünürlük / Hedef Boyut | Mevcut Sorun & Neden Değişmeli? | Üretim / Düzenleme Talimatı (Prompt Kriterleri) |
|---|---|---|---|---|---|
| **P0-1** | **YENİ EKLE** | `public/media/modul5/modul5-d9-guvenilir-kaynak.jpg` | `.jpg` • `1376×768` (16:9) • `≤ 900 KiB` | **Yeni Modül 5 `D9` Durağı (Model 2C):** Öğrencinin her dijital içeriğe "sahte" dememesi (Dijital Paranoya önleme) için 1. güvenilir kontrol durağı. | Aydınlık, doğal ışıklı, düzenli bir çalışma masası üstünde sade ve net tasarım: **Basit makine / kaldıraç şeması içeren ilköğretim fen deney föyü** ve açık kütüphane kitabı. Üzerinde abartılı neon/alev/alarm efekti OLMASIN; doğal güneş ışığı gölgeyle uyumlu olsun; bozuk metin içermesin. |
| **P0-2** | **YENİ EKLE** | `public/media/modul5/modul5-d10-emek-fidan.jpg` | `.jpg` • `1376×768` (16:9) • `≤ 900 KiB` | **Yeni Modül 5 `D10` Durağı (Model 2C):** Gerçek emek ve doğa sorumluluğunu gösteren 2. güvenilir kontrol durağı. | Okul bahçesinde doğal gün ışığında **gerçek çam fidanı diken ortaokul öğrencileri (yüzler anonim: omuz/el/kasket açısı veya arkadan)**; ellerde gerçek toprak izi, doğal gölge yönü (güneşle tutarlı), Türkiye Anadolu/okul bahçesi florasına uygun yerel ağaçlar. Abartılı filtre/yapay parıltı OLMASIN. |
| **P0-3** | **YENİDEN ÜRET / DÜZENLE** | `public/media/modul1/modul1-c1-pamukkale.jpg` | `.jpg` • `1376×768` (16:9) • `≤ 950 KiB` | **Kritik Kanıt Eksikliği (`c1-3`):** Güneş sağ üstte olmasına rağmen penguen ve kaya gölgeleri fiziksel olarak **doğru yöne (sol öne)** düşüyor; `c1-3` ("güneşe doğru ters düşen gölgeler") görselde yok! | Mevcut Pamukkale + penguen (`c1-1`) + muz ağacı/bambu (`c1-2`) sahnesini koru; **penguenlerin ve öndeki büyük traverten kayalarının gölgelerini belirgin biçimde sağ üstteki güneşe DOĞRU (sağ arkaya)** çevir. *(Görseli yükledikten sonra Modül 1'de `K` Kalibrasyon Modunu açıp `c1-3` tıklama bölgelerini yeni ters gölgelerin üzerine taşıyacağız.)* |
| **P0-4** | **YENİDEN ÜRET + SIKIŞTIR** | `public/media/modul3/modul3-v1-kalem.mp4`<br>*(+ opsiyonel ilk kareden `modul3-v1-kalem.jpg`)* | `.mp4` (H.264, ses kanalı YOK `-an`) • `716×1284` (9:16) • `24–30 fps` • **Tam `10.0s`** • `≤ 2.5–3.0 MiB` | `2.51s–7.53s` karelerinde öğrencinin kazağında **`F GMR VTT ORTAFLE` / `OMKUTT ONWLTAK`** bozuk AI yazısı, `7.53s`'de bulanık el ve deftere dökülen altın sihir tozu var (`13.36 MiB`). | Genç bir el/öğrenci **düz yazısız lacivert sweatshirt** giymiş olsun; masada neon mavi kalemle çizgili deftere normal yazı yazsın. **Kıyafette yazı OLMASIN, sihir tozu/karalama OLMASIN.** Süre tam `10.0s`. |
| **P0-5** | **YENİDEN ÜRET + SIKIŞTIR** | `public/media/modul3/modul3-v3-gazoz.mp4`<br>*(+ poster `modul3-v3-gazoz.jpg`)* | `.mp4` (H.264, `-an`) • `716×1284` (9:16) • `24–30 fps` • **Tam `10.0s`** • `≤ 3.0–3.5 MiB` | **`32.82 MiB` (27.4 Mbps)** aşırı yüksek boyut + `5.02s–9.74s` arasında mezura bardağın **içinden** geçip dikey yükseliyor ve mezura rakamları bozuluyor (`jpg` posterdeki `17/68/88` rakamları da bozuk). | Masada limonlu köpüren şekerli gazoz bardağı ve **bardağın yanında (içinden geçmeden!) düz duran yazısız/basit çizgili mezura**. Aşırı partikül gürültüsü olmadan akıcı `10.0s` dikey kamera hareketi ve CRF 24–25 sıkıştırma. |
| **P0-6** | **YENİDEN ÜRET / KIRP + SIKIŞTIR** | `public/media/modul5/modul5-d5-sinav-hile.mp4` | `.mp4` (H.264, `-an`) • `716×1284` (9:16) • `24–30 fps` • **Tam `10.0s`** • `≤ 2.5–3.0 MiB` | `5.02s` karesinde kamera **baş aşağı dönüp şiddetle bulanıklaşıyor**, `7.53s–9.74s`'de monitör/defterde bozuk AI yazıları + altın pütürlenme var (`17.46 MiB`). | Parmak şıklatan el ve havada süzülen neon kalemler temasını **kamera taklası ve ekranda bozuk metin olmadan** `10.0s` temiz döngü (veya temiz `0–4s` stilinde devam eden stabil çekim) olarak üret, CRF 25 ile `≤ 3 MiB` yap. |
| **P0-7** | **SIKIŞTIR (RE-ENCODE)** | `public/media/modul5/test-t07-tatil-kanca.mp4` | `.mp4` (H.264, `-an`) • `716×1284` (9:16) • `24 fps` • **`10.0s`** • `≤ 2.5 MiB` | Görseli temiz (`10.04s`, kod güncellenip `duration: 10` ile eşlendi), ancak **`19.74 MiB`** dosya boyutu MEB okul interneti için çok ağır. | Aynı videoyu yeniden üretmeden aşağıdaki FFmpeg komutuyla görsel kaliteyi koruyarak `≤ 2.5 MiB`'a indir. |

---

## P1 — YÜKSEK ÖNCELİK (BOZUK METİN, SAHNE UYUMU & VİDEO BOYUT DÜŞÜRME)

| Sıra | İşlem | Hedef Dosya Yolu | Tür / Boyut / Hedef Limit | Tespit Edilen Sorun | Üretim / Düzenleme Talimatı |
|---|---|---|---|---|---|
| **P1-1** | **RÖTUŞ / YENİDEN ÜRET** | `public/media/modul1/modul1-t2-istiklal-yolu.jpg` | `.jpg` • `1376×768` • `≤ 900 KiB` | Sol tabelada **`Høyraik →`** ve tutarsız `D-765`/`D-76S` bozuk AI yazısı + sağ alt sandıkta silik bozuk damga. | Mevcut sahne ve `t2-1..3` koordinatlarını (sol tabela, orta barkodlu koli, arka rüzgâr türbinleri) koruyarak sol tabelayı temiz **`ANKARA / D-765 / KASTAMONU →`** yazısına çevir, sağ alt sandıktaki bozuk damgayı sil. |
| **P1-2** | **YENİDEN ÜRET** | `public/media/modul4/modul4-k3a-tatil-vitrin.jpg`<br>*(ve isteğe bağlı `k3b` kalabalık iyileştirme)* | `.jpg` • `1376×768` • `≤ 900 KiB` | `k3a` **özel otel sonsuzluk havuzu**, `k3b` **kalabalık halk plajı** gösteriyor; oyun kurgusundaki hile türü (`kadraj` + `isik`) ile havuz/plaj farkı çelişiyor. | `k3a` görselini `k3b`'deki aynı kıyı tepeleri ve denizle **birebir hizalı**, fakat `k3b`'deki kalabalığın kadraj dışı bırakıldığı **dar açılı tenha kumsal köşesi + doygun altın gün batımı filtresi** olarak üret (`k3b` kazınınca aynı plajın kalabalık gerçekliği çıksın). |
| **P1-3** | **YENİDEN ÜRET + SIKIŞTIR** | `public/media/modul3/modul3-v2-elmas.mp4` | `.mp4` (`-an`) • `716×1284` • `10.0s` • `≤ 2.5–3.0 MiB` | `7.5s` sonrası elmaslar partikül fırtınasında kayboluyor, arkada bulanık kırmızı LED yazı lekeleri var ve boyut **`19.71 MiB`**. | Parlayan camgöbeği oyun elmaslarının `10s` boyunca net göründüğü, arka planda bozuk yazı lekesi olmayan dikey klip + CRF 24–25 sıkıştırma. |
| **P1-4** | **SIKIŞTIR (FFMPEG)** | • `public/media/modul3/modul3-v4-canta.mp4`<br>• `public/media/modul3/modul3-v5-ruya.mp4`<br>• `public/media/modul3/modul3-v6-piramit.mp4`<br>• `public/media/modul5/modul5-d6-zincir-uyari.mp4` | `.mp4` (`-an`) • `716×1284` • `v4/v5/v6`: `10.0s`, `d6`: `5.0s` • Her biri `≤ 2.0–3.0 MiB` | Görsel ve tema açısından temizler ancak dosya boyutları sırasıyla **`13.89 MiB`**, **`11.23 MiB`**, **`18.84 MiB`** ve **`4.69 MiB`** (MEB ağı için gereksiz yüksek bitrate). | Görselleri yenilemeye gerek yok; doğrudan FFmpeg ile yeniden kodlayarak boyutlarını `~%80` küçült. |
| **P1-5** | **RÖTUŞ / ŞEFFAF PNG** | `public/media/modul5/rozet-modul5-ehliyet-muhru.jpg` *(veya şeffaf PNG)* | `1024×1024` (1:1) • `≤ 600 KiB` | Beyaz kare köşe arka planı yüzünden dairesel maskede köşelerde ince beyaz üçgen izi riski vardı (kodda `1.18x` ölçekle kesildi, ancak koyu zeminli/şeffaf dosya daha kusursuz görünür). | İsteğe bağlı olarak altın mühür görselinin beyaz köşelerini lacivert/koyu halkayla doldur veya kenarları taşırmadan `1024×1024` içine tam oturt. *(Dosya uzantısı `.jpg` kalırsa kodda hiçbir değişiklik gerekmez.)* |

---

## P2 — ORTA / İYİLEŞTİRME AMAÇLI RÖTUŞLAR (ZORUNLU DEĞİL, KALİTEYİ ARTIRIR)

| Sıra | Hedef Dosya Yolu | Tür / Boyut | Tespit Edilen Küçük Kusur | Önerilen Rötuş |
|---|---|---|---|---|
| **P2-1** | `public/media/modul1/modul1-1b-abant-tuzak.jpg` | `.jpg` • `1376×768` | Kodu yeni metinle (*"yapay ışık yansımaları"*) eşledik; ancak gölgeleri gerçekten üst-orta güneşe doğru çekmek istersen daha vurucu olur. | Flamingo gölgeleri üst-orta güneşe doğru (sol-yukarı) yönlendirilebilir. |
| **P2-2** | `public/media/modul1/modul1-slayt3-fizik-dedektifi.jpg` | `.jpg` • `1376×768` | Sol bloktaki iki sarı ışık ışını havada çarpı (`X`) şeklinde kesişiyor ve tepeden hafif kayık. | İki kesişen sarı ışını tek paralel güneş ışını demetine rötuşla. |
| **P2-3** | `public/media/modul2/modul2-slayt3-sahte-bellek.jpg` | `.jpg` • `1376×768` | Sağdaki defterde bozuk AI İngilizcesi (`"reine scribthing / notis"`, `"factual notes"`, `"ab atinal evidence"`). | Defter sayfasını ya tamamen yazısız temiz çizgili deftere ya da kısa Türkçe kontrol maddelerine (`1. Kim? 2. Ne zaman? 3. Kanıt?`) çevir. |
| **P2-4** | `public/media/modul2/modul2-s3a-deney-tekinsiz.jpg`<br>`public/media/modul2/modul2-s3b-deney-halo.jpg`<br>`public/media/modul2/modul2-s3c-deney-ham.jpg` | `.jpg` • `1376×768` | Arka tahta alt satırlarında küçük bozuk AI yazısı + `"High"` kelimesi var (**3 karede birebir tutarlı** olduğu için değişirse üçü birlikte rötuşlanmalı). | 3 karenin tahtasında yalnızca temiz `pH 0 - 7 - 14` sayıları bırak. |
| **P2-5** | `public/media/modul4/modul4-41b-kose-gercek.jpg` | `.jpg` • `1376×768` | Alttaki kitap sırtında **`"7. SINIF PCN BİLİMLERİ"`** yazım hatası var. | Inpainting ile kitap sırtını **`"7. SINIF FEN BİLİMLERİ"`** yap (diğer objelerin konumunu hiç bozma; `41a` ile hizası korunmalı). |
| **P2-6** | `public/media/modul4/modul4-44-kapanis-kutlama.jpg` | `.jpg` • `1376×768` | Sağ ve sol kenarlarda `~%5` kirli beyaz şerit var. | Yan şeritleri kırpıp `1376×768` tam kenardan kenara (`full-bleed`) kaydet. |
| **P2-7** | `public/media/modul5/test-t06-icecek-halo.jpg`<br>`public/media/modul5/modul5-d4-atistirmalik-halo.jpg` | `.jpg` • `1376×768` | Şişe/cips paketi üzerinde küçük okunabilir Türkçe içerik etiketi yok (kodda görsel altındaki `Nötr Bilgi / Etiket` kutusu eklendi/netleştirildi). | İstersen şişe/paket üzerine küçük, net Türkçe **`"Yüksek Şeker & Katkı İçerir"`** uyarı etiketi basabilirsin. |
| **P2-8** | `public/media/modul1/modul1-t4-istanbul-rasathane.jpg` | `.jpg` • `1376×768` | Soldaki bilginde çok hafif modern görünümlü gözlük sapı detayı var. | İsteğe bağlı olarak soldaki bilginin gözlüğünü kaldırabilirsin. |
| **P2-9** | `public/media/modul5/modul5-ehliyet-belge-fonu.jpg` | `.jpg` • `1376×768` | Kod tarafında çakışan 2. dış sarı çerçeve kaldırıldı; sertifika artık tek çerçeveli. | Dilersen baskı dostu daha sade koyu lacivert veya çok açık krem çerçevesiz bir arka plan da tercih edebilirsin (zorunlu değil). |

---

## TOPLU VİDEO SIKIŞTIRMA KOMUTU (TÜM TEMİZ `.mp4` DOSYALARI İÇİN)

Yeni veya mevcut temiz `.mp4` videolarını MEB okul ağında saniyeler içinde yüklenecek **`~1.5–3.0 MiB`** bandına düşürmek için klasörde (PowerShell) şu FFmpeg komutunu kullanabilirsin:

```powershell
# Örnek: tek dosya sıkıştırma (716x1284 dikey MP4, sessiz, web akışı uyumlu faststart)
ffmpeg -i input.mp4 -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -vf "scale=716:1284:force_original_aspect_ratio=decrease,pad=716:1284:(ow-iw)/2:(oh-ih)/2" -movflags +faststart -an output.mp4
```

*Not: `test-t07-tatil-kanca.mp4`, `modul3-v2/v4/v5/v6`, `modul5-d6` dahil tüm dikey videoları `crf 25` ile geçirirsen toplam video arşivin **~130 MiB'dan ~18 MiB'a** düşer.*

---

## DEĞİŞTİRİLMESİNE GEREK OLMAYAN / ONAYLI MEDYALAR (DOKUNMA)

Aşağıdaki varlıklar doğrulandı ve pedagojik/görsel açıdan **tam uyumlu** bulundu; bunları yeniden üretmene **gerek yoktur**:

- **Kök PWA İkonları:** `public/icon.svg`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`
- **Modül 1 (Onaylılar — 12 görsel):** `modul1-kapak-banner.jpg`, `modul1-1a-abant-dogal.jpg`, `modul1-slayt1-zaman-dedektifi.jpg`, `modul1-slayt2-doga-dedektifi.jpg`, `modul1-t1-osmanli-carsi.jpg`, `modul1-t3-selcuklu-kervansaray.jpg`, `modul1-c2-kackarlar.jpg`, `modul1-c3-van-golu.jpg`, `modul1-c4-salda-golu.jpg`, `modul1-14-kapanis-kutlama.jpg`, `rozet-modul1-zaman-mekan.jpg` *(ve isteğe bağlı P2 olan `t4`)*
- **Modül 2 (Onaylılar — 20 görsel):** `modul2-kapak-banner.jpg`, `modul2-21a/b/c-kedi-*.jpg` (3), `modul2-slayt1-halo-etkisi.jpg`, `modul2-slayt2-tekinsiz-isik.jpg`, `modul2-s1a/b/c-anahtar-*.jpg` (3), `modul2-s2a/b/c-matara-*.jpg` (3), `modul2-s4a/b/c-kulaklik-*.jpg` (3), `modul2-s5a/b/c-tiyatro-*.jpg` (3), `modul2-24-kapanis-kutlama.jpg`, `rozet-modul2-piksel-kalkani.jpg`
- **Modül 3 (Onaylılar — 11 görsel):** `modul3-kapak-banner.jpg`, `modul3-silah1..4-*.jpg` (4), `modul3-34-kapanis-kutlama.jpg`, `rozet-modul3-kanca-kirici.jpg`, `modul3-v2-elmas.jpg`, `modul3-v4-canta.jpg`, `modul3-v5-ruya.jpg`, `modul3-v6-piramit.jpg`
- **Modül 4 (Onaylılar — 15 görsel):** `modul4-kapak-banner.jpg`, `modul4-41a-kose-vitrin.jpg`, `modul4-malzeme1..4-*.jpg` (4), `modul4-k1a/b-oda-*.jpg` (2), `modul4-k2a/b-kahvalti-*.jpg` (2), `modul4-k4a/b-portre-*.jpg` (2), `modul4-k5a/b-kamp-*.jpg` (2), `rozet-modul4-gerceklik-mimari.jpg`
- **Modül 0 & 5 Test/Durak Görselleri (Onaylılar — 19 görsel + 1 video):** `test-t01..t05`, `test-t07-tatil-kanca.jpg`, `test-t08..t12`, `modul5-kapak-banner.jpg`, `modul5-d1..d3`, `modul5-d5-sinav-hile.jpg`, `modul5-d6-zincir-uyari.jpg`, `modul5-d6-zincir-uyari.mp4` *(isteğe bağlı sıkıştırılabilir)*, `modul5-d7-uyku-sporcu.jpg`, `modul5-d8-ozdeger-kavsak.jpg`
