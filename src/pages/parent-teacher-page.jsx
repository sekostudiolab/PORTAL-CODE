import React from 'react';
import { BookMarked, CalendarClock, CheckCircle2, HeartHandshake, MessageCircleHeart, ShieldAlert } from 'lucide-react';

const WEEKLY_PLAN = [
  {
    week: '1. Hafta',
    title: 'Tanı, Anonim Kimlik ve Algoritmik Göz Kamaşması',
    duration: '1 Ders Saati (40 dk)',
    modules: 'Giriş + Modül 0 (Ön Test) + Modül 1',
    objectives: [
      'Öğrenci gerçek ad paylaşmadan anonim Dedektif Kodunu oluşturur.',
      'Başlangıç Ön Testi ile öz-farkındalık puanını görür.',
      'Büyüteç aracıyla sentetik görsellerde ışık, gölge ve doku hatalarını işaretler.',
    ],
    mebNote: 'MEB Fatih ağı kısıtında ders kartları yerel çevrimdışı sunum modunda sorunsuz açılır.',
  },
  {
    week: '2. Hafta',
    title: 'Bağlam Kayması ve 3 Saniye Kanca Freni',
    duration: '1 Ders Saati (40 dk)',
    modules: 'Modül 2 (Üçlü Bağlam Perdesi) + Modül 3 (3S Simülatörü)',
    objectives: [
      'Kırpılmış bir görselin tam kadraj ve tarihle nasıl anlam değiştirdiğini deneyimler.',
      'Kısa dikey video akışlarındaki Bilişsel Darbe ve Bilişsel Sıkışma anını fark eder.',
      'Sesi kısma ve 3 saniye nefes alma frenini uygular.',
    ],
    mebNote: 'Video simülasyonu düşük boyutlu yerel MP4 veya slayt yedeğiyle çalışır.',
  },
  {
    week: '3. Hafta',
    title: 'Hakikat Kazısı ve Değerler Süzgeci',
    duration: '1 Ders Saati (40 dk)',
    modules: 'Modül 4 (Gerçeği Kazı) + Eğitim Merkezi Kartları',
    objectives: [
      'Aşırı süslenmiş sentetik katmanı kazıyarak ham belge ve ölçüm verisine ulaşır.',
      'Dürüstlük, Öz-Denetim ve Sorumluluk değerlerini dijital paylaşım kurallarına bağlar.',
    ],
    mebNote: 'Yazdırılabilir 4 Korunma Rehberi bilgisayar olmayan ortamlarda sınıf panosuna asılabilir.',
  },
  {
    week: '4. Hafta',
    title: 'Dijital Direksiyon ve Etik Karar Simülasyonu + Mezuniyet',
    duration: '1 Ders Saati (40 dk)',
    modules: 'Modül 5 (Model 2C: Dijital Direksiyon) + Son Test & Dijital Ehliyet',
    objectives: [
      'Karma bir medya akışında gerçek ile manipülasyonu Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) tuzağına düşmeden ayırır.',
      '3 Değer Filtresi (Sevgi & Saygı, Adalet & Merhamet, Sorumluluk & Tasarruf) ile etik karar verip Son Testi tamamlar ve Dijital Ehliyet alır.',
    ],
    mebNote: 'Kontrol grubuna bilimsel ölçüm sonrası tüm modüller bekleme listesi adaletiyle açılır.',
  },
];

const TYMM_ROWS = [
  {
    module: 'Modül 1: Göz Kamaşması Büyüteci',
    value: 'Dürüstlük ve Hakikat Arayışı',
    outcome: 'Görselin çekiciliğine kapılmadan ışık, gölge ve doku kanıtlarını inceler.',
    indicator: '8 görsel vakada (24 kanıt) sentetik ipuçlarını doğru işaretleme ve Zaman ve Mekân Dedektifi rozeti.',
  },
  {
    module: 'Modül 2: Üçlü Bağlam Perdesi',
    value: 'Sorumluluk ve Adalet',
    outcome: 'Bir bilgiyi veya görseli bağlamından koparmadan bütünüyle değerlendirir.',
    indicator: 'Kırpılmış kare ve ışık çerçevesinin sahte belleğe etkisini açıklama ve Piksel Kalkanı rozeti.',
  },
  {
    module: 'Modül 3: 3 Saniye Kancası Otopsisi',
    value: 'Öz-Denetim ve Sabır',
    outcome: 'Bilişsel Sıkışma yaratan hızlı akışlarda dürtüsel paylaşımı durdurur.',
    indicator: 'Aciliyet kancası altında 3S frenini uygulama ve Kanca Kırıcı rozeti.',
  },
  {
    module: 'Modül 4: Gerçeği Kazı Laboratuvarı',
    value: 'Mütevazılık, Tasarruf ve Aile Bütünlüğü',
    outcome: 'Kusursuzluk filtrelerinin altındaki ham gerçeği görerek öz-değerini korur.',
    indicator: 'Kazı-Kazan sonrası envy_delta azalması ve Gerçeklik Mimarı rozeti.',
  },
  {
    module: 'Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu (Model 2C)',
    value: 'Sevgi & Saygı, Adalet & Merhamet, Sorumluluk & Tasarruf (3 Değer Filtresi)',
    outcome: 'Karma akışta gerçek ile manipülasyonu yanlış alarma düşmeden ayırıp etik karar verir.',
    indicator: 'Model 2C simülasyonu başarısı ve Dijital Direksiyon ve Etik Sürücü rozeti.',
  },
];

export default function ParentTeacherPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-lab-navy via-slate-900 to-teal-950 text-white p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
          <HeartHandshake className="w-4 h-4" />
          Çifte Kalkan Modeli • Eğitim Ekosistemi Rehberi
        </span>
        <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl">
          Öğretmen ve Veli Rehberi
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Türkiye’de 15 yaş altı çocukların sosyal medya hesabı açması yasaklanmış ve girişler e-Devlet kimlik
          doğrulamasına bağlanmıştır. Bu yasal düzenleme dışsal bir koruma kalkanı (1. Kalkan) sunarken; Dijital
          Ehliyet 101 portalı, ilgili kanunun çıkmasına yol açan dijital tehlikelere karşı öğrencinin zihnini ve değer
          sistemini içeriden güçlendiren önleyici bir eğitim kalkanı (<strong>2. Kalkan / Çifte Kalkan Modeli</strong>)
          olarak geliştirilmiştir. Bu sayfada ev içi iletişim rehberini ve 4 haftalık TYMM uyumlu ders planını
          bulabilirsiniz.
        </p>
      </section>

      {/* Veli Kılavuzu */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-shield-blue">
            <MessageCircleHeart className="w-4 h-4" />
            Veliler İçin Pratik Kılavuz
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">
            Yasaklamak Yerine Birlikte Dedektiflik Yapın
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Çocuğunuz parlak bir yapay zekâ görseline veya hızlı bir video başlığına inandığında eleştirmek yerine merak
            uyandırıcı sorular sormak, <strong>Bilişsel Bağışıklık</strong> gelişimini hızlandırır.
          </p>

          <div className="space-y-3">
            {[
              {
                q: '"Bu görseli ilk gördüğünde sana hangi duyguyu hissettirdi?"',
                why: 'Algoritmik Göz Kamaşması ve Bilişsel Darbe önce duyguyu hedef alır; duyguyu adlandırmak zihni rahatlatır.',
              },
              {
                q: '"Sence bu fotoğrafta gölgeler ve arka plan yazıları mantıklı görünüyor mu?"',
                why: 'Çocuğu savunmaya geçirmeden kanıt avcısı rolüne davet eder.',
              },
              {
                q: '"Bunu sınıf arkadaşına göndermeden önce hangi iki yerden doğrulayabiliriz?"',
                why: 'Dürüstlük ve dijital sorumluluk değerini günlük alışkanlığa çevirir.',
              },
            ].map((item) => (
              <div key={item.q} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <p className="font-display font-bold text-sm text-slate-900">{item.q}</p>
                <p className="mt-1 text-xs text-slate-600">{item.why}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-amber-50 border border-amber-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-glare-amber">
            <ShieldAlert className="w-4 h-4" />
            Evde Gözlemlenebilecek İşaretler
          </div>
          <h3 className="font-display font-bold text-xl text-slate-900">
            Bilişsel Sıkışma Belirtileri Nelerdir?
          </h3>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-glare-amber shrink-0 mt-1" />
              <span>Kısa dikey video akışlarından sonra az önce izlediği içeriğin kaynağını hatırlayamama.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-glare-amber shrink-0 mt-1" />
              <span>Aşırı kusursuz, filtreli görüntülerle kendi günlük yaşamını kıyaslayıp yetersiz hissetme.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-glare-amber shrink-0 mt-1" />
              <span>"Yarın okul tatil oluyormuş!" gibi panik veya heyecan başlıklı iddiaları kaynağa bakmadan paylaşma.</span>
            </li>
          </ul>
          <div className="rounded-2xl bg-white border border-amber-200 p-4 text-xs text-slate-700 leading-relaxed">
            <strong>Güvenlik Güvencesi:</strong> Portalda çocuğunuzun gerçek adı veya hiçbir kişisel bilgisi tutulmaz.
            Gönüllü katılım ve veli bilgilendirme onayı kayıt aşamasında alınır.
          </div>
        </div>
      </section>

      {/* 4 Haftalık Ders Planı */}
      <section className="space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
            <CalendarClock className="w-4 h-4" />
            Öğretmen Uygulama Takvimi
          </span>
          <h2 className="mt-1 font-display font-extrabold text-2xl text-slate-900">
            4 Haftalık Sınıf İçi Uygulama Planı
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {WEEKLY_PLAN.map((week) => (
            <div key={week.week} className="rounded-2xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-shield-blue">
                  {week.week}
                </span>
                <span className="text-xs font-semibold text-slate-500">{week.duration}</span>
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900">{week.title}</h3>
              <p className="text-xs font-bold text-immune-teal">Kapsam: {week.modules}</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {week.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-immune-teal shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-600">
                <strong>Sınıf İçi Yedek Notu:</strong> {week.mebNote}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TYMM Eşleşme Tablosu */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-immune-teal">
          <BookMarked className="w-4 h-4" />
          Türkiye Yüzyılı Maarif Modeli (TYMM) Bütünleşik Yapısı
        </div>
        <h2 className="font-display font-extrabold text-2xl text-slate-900">
          TYMM Erdem–Değer–Eylem ve Öğrenme Çıktısı Eşleşme Tablosu
        </h2>

        <div className="md:hidden space-y-3">
          {TYMM_ROWS.map((row) => (
            <article key={row.module} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <h3 className="font-display font-bold text-sm text-slate-900">{row.module}</h3>
              <span className="inline-block rounded-lg bg-teal-50 border border-teal-200 text-teal-800 px-2.5 py-1 text-xs font-bold">
                {row.value}
              </span>
              <div className="space-y-1 text-xs">
                <p className="text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Hedef Öğrenme Çıktısı:</strong> {row.outcome}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Ölçme Göstergesi:</strong> {row.indicator}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                <th className="py-3 px-4 font-bold">Portal Modülü</th>
                <th className="py-3 px-4 font-bold">Erdem–Değer–Eylem</th>
                <th className="py-3 px-4 font-bold">Hedef Öğrenme Çıktısı</th>
                <th className="py-3 px-4 font-bold">Ölçme Göstergesi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {TYMM_ROWS.map((row) => (
                <tr key={row.module} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{row.module}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-block rounded-lg bg-teal-50 text-teal-800 px-2.5 py-1 text-xs font-bold">
                      {row.value}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 text-xs sm:text-sm">{row.outcome}</td>
                  <td className="py-3.5 px-4 text-slate-600 text-xs sm:text-sm">{row.indicator}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
