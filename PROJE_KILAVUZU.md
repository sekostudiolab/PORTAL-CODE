# DİJİTAL EHLİYET 101: BİLİŞSEL BAĞIŞIKLIK VE MEDYA OTOPSİSİ PORTALI
## Antigravity Teknik Mimari ve Geliştirme Kılavuzu (v1.0)

---

## 1. PROJE KİMLİĞİ, BİLİMSEL ÇERÇEVE VE KESİN KURALLAR

### 1.1. Proje Özeti ve Kuramsal Temel
- **Proje Adı:** Dijital Ehliyet 101: Bilişsel Bağışıklık Portalı
- **Yarışma ve Kapsam:** TÜBİTAK 2204-B Ortaokul Öğrencileri Araştırma Projeleri Yarışması (2027)
- **Başvuru Ana Alanı:** Değerler Eğitimi
- **Tematik Alan:** Medya Okuryazarlığı (Destekleyici: Siber Psikoloji, Oyun ve Oyunlaştırma, Yapay Zekâ)
- **Hedef Kitle:** 10-14 yaş arası ortaokul öğrencileri (5, 6, 7 ve 8. sınıflar)
- **Kuramsal İkili Mekanizma:**
  1. **15 Yaş Uçurumu:** Çocukların 15 yaşına kadar sosyal medyadan yalnızca pasif yasaklarla korunup, 15. yaş gününde hiçbir bilişsel savunma becerisi kazanmadan sentetik medya ekosistemine bırakılması riski.
  2. **Algoritmik Göz Kamaşması (Duyusal Tetikleyici):** Hiper-estetik yapay zekâ görsellerinin, ışık/doku çerçevelemelerinin (Halo etkisi) ve kusursuzluk filtrelerinin öğrencinin görsel algısını büyüleyerek kanıt sorgulama refleksini köreltmesi.
  3. **Bilişsel Darbe ve Bilişsel Sıkışma (Zihinsel Sonuç):** Kısa dikey videolardaki ilk 3 saniye kancalarının (görsel şok, ritmik ses, kinetik kelimeler, korku/öfke çerçevelemesi) çalışma belleğine ani baskı (bilişsel darbe) uygulayarak bilgi işleme kanalını daraltması (bilişsel sıkışma) ve eleştirel düşünme/öz-değer filtrelerini geçici olarak devre dışı bırakması.
  4. **Bilişsel Bağışıklık (Çözüm):** Öğrencinin güvenli, oyunlaştırılmış bir ortamda sentetik illüzyonlara bizzat "otopsi" yapması ve kendi doğrulama kartlarını üreterek kalıcı zihinsel kalkan kazanması.

### 1.2. Kesin Yasaklar ve TÜBİTAK Etik Kuralları (İhlal Edilemez)
1. **Yasaklı Kavram:** Arayüzde, kod yorumlarında veya örnek metinlerde ASLA "Dijital Narkoz" veya "narkoz" kelimesi kullanılmayacaktır. Daima **"Algoritmik Göz Kamaşması"** ve **"Bilişsel Sıkışma / Bilişsel Darbe"** kavramları kullanılacaktır.
2. **Anonimlik (KVKK ve TÜBİTAK Kuralı):** Öğrencilerden ASLA gerçek ad, soyad, e-posta, telefon numarası veya profil fotoğrafı istenmeyecektir. Sitede okul adı, danışman adı veya proje öğrencilerinin gerçek adları yer almayacaktır. Her kullanıcı anonim **Dedektif Kodu** (ör. `DK-D104`, `DK-K208`) ve 4 haneli sayısal PIN ile giriş yapar.
3. **Ticari Marka Yasağı (Arayüz Metinleri):** Kullanıcıya görünen Türkçe metinlerde "TikTok, Instagram, Reels, YouTube Shorts, Canva, Genially, Magnific AI" gibi ticari marka isimleri kullanılmayacaktır. Yerine şu bilimsel ifadeler kullanılacaktır:
   - *kısa dikey video akışları*
   - *etkileşimli Web 2.0 tasarım araçları*
   - *üretken yapay zekâ görüntü sentezi*
4. **Dil Düzeyi:** Öğrenciye hitap eden tüm arayüz metinleri 11 yaş düzeyine uygun, sade, cesaretlendirici ve anlaşılır Türkçe olmalıdır. Bilimsel terimlerin ilk geçtiği yerlerde parantez içinde kolay açıklaması bulunmalıdır.
5. **Dosya Adlandırma ve GitHub Kuralı:** Tüm klasör, kod ve medya dosya adları küçük İngilizce harf ve tire (`-`) içermelidir (Türkçe karakter ve boşluk yasaktır; ör. `modul1-tuz-golu.webp`). Görseller WebP/JPG, videolar sıkıştırılmış MP4 formatında (her dosya < 20 MB) planlanacaktır.
6. **API ve Gizli Anahtar Güvenliği:** `.env`, `.env.local` dosyaları mutlaka `.gitignore` içinde yer alacaktır. Google AI Studio API anahtarı ASLA istemci (frontend) koduna yazılmayacak, yalnızca `/api/chat.js` serverless uç noktasında sunucu ortam değişkeninden (`process.env.GEMINI_API_KEY`) okunacaktır.

---

## 2. TEKNOLOJİ YIĞINI VE KLASÖR MİMARİSİ

### 2.1. Teknoloji Seçimi
- **Framework:** React 18+ (Vite ile)
- **Stil:** Tailwind CSS
- **Yönlendirme:** React Router DOM (v6+)
- **İkonlar:** Lucide React
- **Grafikler:** Recharts (Öğrenci Göz Kamaşması Karnesi, Öncesi/Sonrası Gelişim Grafiği ve Admin Analiz Grafikleri)
- **PDF/PNG Sertifika Üretimi:** `html2canvas` ve `jspdf` (Dijital Ehliyet indirme)
- **Veri Tabanı (Hibrit):** `@supabase/supabase-js` + Çevrimdışı `localStorage` / JSON Fallback (`DataAdapter` deseni)
- **Yapay Zekâ Proxy:** Vercel Serverless Function (`/api/chat.js` – `@google/genai` veya doğrudan Gemini REST API ile `gemini-2.5-flash` modeli)

### 2.2. Hedef Klasör Yapısı
```text
dijital-ehliyet-101/
├── api/
│   └── chat.js                     # Vercel Serverless Google AI Studio API Proxy
├── public/
│   └── media/                      # Yerel görsel/video/PDF yedekleri (MEB ağı fallback)
│       ├── modul0/
│       ├── modul1/
│       ├── modul2/
│       ├── modul3/
│       ├── modul4/
│       └── kaynaklar/
├── supabase/
│   └── schema.sql                  # Supabase PostgreSQL kurulum ve RLS kuralları
├── src/
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, AuthGuard, DemoBanner
│   │   ├── common/                 # Web2EmbedCard (Fallback'li), BadgeCard, XpBar, GlossaryTooltip
│   │   ├── modul1/                 # EvidenceMagnifier (Kanıt Büyüteci)
│   │   ├── modul2/                 # TripleContextSlider (Üçlü Bağlam Perdesi)
│   │   ├── modul3/                 # ThreeSSimulator (Dikey Video + 3S Paneli)
│   │   ├── modul4/                 # ScratchRealityCanvas (HTML5 Kazı-Kazan Tuvali)
│   │   └── modul5/                 # VibeCardBuilder (Kodsuz Türkçe İstem Üreticisi)
│   ├── context/
│   │   └── AuthContext.jsx         # Oturum, Rol, Demo Modu ve 25 dk otomatik çıkış
│   ├── data/
│   │   ├── contentConfig.js        # Tüm modül soruları, koordinatlar, Web 2.0 embed URL'leri
│   │   ├── assessmentItems.js      # 20 Ön Test + 20 Eşdeğer Son Test + 15 Likert Ölçek maddesi
│   │   ├── glossaryData.js         # 11 yaş düzeyinde kavram sözlüğü
│   │   ├── educationData.js        # Eğitim dersleri, indirilebilir kontrol listeleri, APA kaynaklar
│   │   └── promptLogbookData.js    # Geliştirici Öğrenci İstem Günlüğü örnek ve gerçek kayıtları
│   ├── services/
│   │   ├── dataAdapter.js          # Hibrit Veri Motoru (Supabase <-> LocalStorage otomatik geçiş)
│   │   ├── supabaseClient.js       # Supabase istemci başlatıcı
│   │   ├── csvExporter.js          # SPSS/Jamovi/Excel uyumlu 4 ayrı CSV dışa aktarıcı
│   │   └── aiService.js            # /api/chat istemcisi + çevrimdışı/demo simülasyon yedeği
│   ├── pages/                      # 16 sayfanın her biri ayrı bileşen dosyası
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example                    # Örnek ortam değişkenleri şablonu
├── .gitignore                      # .env, .env.local, node_modules, dist hariç
├── vercel.json                     # SPA yönlendirme + API route yapılandırması
└── PROJE_KILAVUZU.md
