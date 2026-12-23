import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Filter,
  FlaskConical,
  HelpCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { getPromptLogbook } from '../services/dataAdapter';

const STUDENT_FILTERS = ['Tümü', '1. Araştırmacı Öğrenci', '2. Araştırmacı Öğrenci'];
const CATEGORY_FILTERS = ['Tümü', 'Vibe Coding', 'Web 2.0', 'Bilimsel Tasarım'];

const SUB_PROBLEMS = [
  {
    no: '1. Alt Problem',
    title: 'Başlangıç Durumu ve Karar Hızı',
    text: 'Ortaokul öğrencilerinin Algoritmik Göz Kamaşması ve Bilişsel Sıkışma karşısındaki ön test puanları, göreceli yoksunluk düzeyleri ve milisaniyelik karar süreleri nasıldır?',
  },
  {
    no: '2. Alt Problem',
    title: 'Görsel Otopsi ve Anakronizm Tespiti (Modül 1)',
    text: '2,5x büyüteçle yapılan Tarih (Sentetik Bellek) ve Coğrafya (Eko-Serap) incelemeleri öğrencilerin sentetik görsel hatalarını yakalama becerisini nasıl etkiler?',
  },
  {
    no: '3. Alt Problem',
    title: 'Işık Çerçevesi ve Sahte Bellek Direnci (Modül 2)',
    text: 'Üçlü Bağlam Perdesi uygulaması, soğuk/sıcak ışık çerçevelerinin tetiklediği önyargılı sıfat seçimini ve sahte bellek yanılgılarını azaltmada etkili midir?',
  },
  {
    no: '4. Alt Problem',
    title: '3 Saniye Kanca Freni ve Bilişsel Sıkışma (Modül 3)',
    text: 'Kısa dikey akışlarda [S]abitle, [S]essize Al, [S]orgula adımları öğrencilerin sözel mantık safsatalarını fark etme başarısını nasıl değiştirir?',
  },
  {
    no: '5. Alt Problem',
    title: 'Kusursuzluk İllüzyonu ve Göreceli Yoksunluk (Modül 4)',
    text: 'Kazı-Kazan Gerçeklik Tuvali ile vitrin arkasını görmek öğrencilerin kıyaslama baskısını (envy_delta) ve öz-değer algısını nasıl etkiler?',
  },
  {
    no: '6. Alt Problem (V2 • Model 2C)',
    title: 'Dijital Direksiyon, Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) Dengesi ve 3 Değer Filtresi (Modül 5)',
    text: 'Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu, öğrencilerin karma akışta gerçek ile manipülasyonu ayırma, Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) tuzağına düşmeme ve 3 Değer Filtresiyle etik karar verme becerilerini nasıl geliştirir?',
  },
];

const PROJECT_TIMELINE = [
  {
    week: '1. Hafta',
    scope: 'Anonim Kayıt + Modül 0 (12 Ön Test & 8 Likert) + Modül 1 (Büyüteç)',
    detail: 'Çifte Kalkan Modeli tanıtımı, başlangıç karar süresi ölçümü ve Tarih/Coğrafya sentetik ipuçları.',
  },
  {
    week: '2. Hafta',
    scope: 'Modül 2 (Üçlü Bağlam Perdesi) + Modül 3 (3S Simülatörü)',
    detail: 'Soğuk–Nötr–Sıcak ışık çerçevelerinde sahte bellek otopsisi ve ilk 3 saniye kanca freni.',
  },
  {
    week: '3. Hafta',
    scope: 'Modül 4 (Gerçeği Kazı Laboratuvarı) + TYMM Değer Yansıtma',
    detail: 'Parlak vitrin katmanını kazıma, envy_delta ölçümü ve Mütevazılık, Tasarruf, Aile Bütünlüğü yansıtması.',
  },
  {
    week: '4. Hafta',
    scope: 'Modül 5 (Dijital Direksiyon ve Etik Karar Simülasyonu) + Son Test & Dijital Ehliyet',
    detail: 'Karma akışta gerçek/manipülasyon ayrımı, 3 Değer Filtresiyle etik karar sınavı, Son Test (Ön Test ile Aynı Ölçme Aracı) ve mezuniyet.',
  },
];

export default function ProjectPage() {
  const [entries, setEntries] = useState([]);
  const [studentFilter, setStudentFilter] = useState('Tümü');
  const [categoryFilter, setCategoryFilter] = useState('Tümü');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getPromptLogbook().then(setEntries);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((item) => {
      const sMatch = studentFilter === 'Tümü' || item.studentSlot === studentFilter;
      const cMatch = categoryFilter === 'Tümü' || item.category === categoryFilter;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.goal.toLowerCase().includes(q) ||
        item.promptText.toLowerCase().includes(q) ||
        item.studentReviewNote.toLowerCase().includes(q);
      return sMatch && cMatch && qMatch;
    });
  }, [entries, studentFilter, categoryFilter, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Kuramsal Çerçeve Özeti */}
      <section className="rounded-3xl bg-lab-navy text-white p-6 sm:p-10 space-y-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
          <FlaskConical className="w-4 h-4" />
          TÜBİTAK 2204-B Bilimsel Proje Mimari Özeti (V2)
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-4xl">
          Dijital Ehliyet 101: Çifte Kalkan Modeli ve Proje Ekibi Geliştirme Günlüğü
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Türkiye’de 15 yaş altı çocukların sosyal medya hesabı açması yasaklanmış ve girişler e-Devlet kimlik
          doğrulamasına bağlanmıştır. Bu yasal düzenleme dışsal bir koruma kalkanı (1. Kalkan) sunarken;{' '}
          <strong className="text-white">Dijital Ehliyet 101 portalı</strong>, ilgili kanunun çıkmasına yol açan
          dijital tehlikelere karşı öğrencinin zihnini ve değer sistemini içeriden güçlendiren önleyici bir eğitim
          kalkanı (<strong className="text-teal-300">2. Kalkan / Çifte Kalkan Modeli</strong>) olarak geliştirilmiştir.
          Öğrenciler <strong className="text-amber-300">Algoritmik Göz Kamaşması</strong> ve{' '}
          <strong className="text-rose-300">Bilişsel Darbe / Bilişsel Sıkışma</strong> mekanizmalarına bizzat otopsi
          yaparak <strong className="text-teal-300">3 Değer Filtresi</strong> ve kalıcı{' '}
          <strong className="text-teal-300">Bilişsel Bağışıklık</strong> kazanır.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <h2 className="font-display font-bold text-sm text-teal-300">Örneklem ve Araştırma Deseni</h2>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              <strong>40 öğrenci (20 Deney + 20 Kontrol; 8 nitel görüşme)</strong> ile ön test – son test kontrol
              gruplu yarı deneysel desen. Kontrol grubu son test sonrası bekleme listesi adaletiyle modüllere erişir.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <h2 className="font-display font-bold text-sm text-amber-300">Anonim Geliştirme İlkesi</h2>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              Proje ekibi yarışma kuralları gereği anonim olarak{' '}
              <strong>2 Araştırmacı Öğrenci (1. Araştırmacı Öğrenci ve 2. Araştırmacı Öğrenci)</strong>{' '}
              şeklinde kodlanmıştır; okul ve kişi adı içermez.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <h2 className="font-display font-bold text-sm text-sky-300">Vibe Coding Sınırı</h2>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              Vibe Coding 40 deney ve kontrol öğrencisinin öğreneceği bir etkinlik değildir; yalnızca proje ekibindeki 2
              araştırmacı ortaokul öğrencisinin danışman rehberliğinde portalı ve etkileşimli oyunları geliştirme yöntemidir.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Alt Problem */}
      <section className="space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
            <HelpCircle className="w-4 h-4" />
            Araştırma Çerçevesi
          </span>
          <h2 className="mt-1 font-display font-extrabold text-2xl text-slate-900">
            Araştırmanın 6 Alt Problemi
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUB_PROBLEMS.map((sp) => (
            <div key={sp.no} className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow space-y-2">
              <span className="inline-block rounded-lg bg-blue-50 text-shield-blue font-mono text-xs font-bold px-2.5 py-1">
                {sp.no}
              </span>
              <h3 className="font-display font-bold text-sm text-slate-900">{sp.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{sp.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Haftalık Uygulama Planı */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-immune-teal">
          <CalendarClock className="w-4 h-4" />
          Süreç Akışı
        </div>
        <h2 className="font-display font-extrabold text-2xl text-slate-900">
          4 Haftalık Deneysel Uygulama Planı
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECT_TIMELINE.map((w) => (
            <div key={w.week} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <span className="font-mono text-xs font-bold text-shield-blue">{w.week}</span>
              <h3 className="font-display font-bold text-sm text-slate-900">{w.scope}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{w.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Proje Ekibinin Geliştirme Metodolojisi (İstem Günlüğü) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <Terminal className="w-4 h-4" />
              Süreç Şeffaflığı (Prompt Logbook)
            </span>
            <h2 className="mt-1 font-display font-extrabold text-2xl text-slate-900">
              Proje Ekibinin Geliştirme Metodolojisi (Geliştirici Öğrenci İstem Günlüğü • {filtered.length} Kayıt)
            </h2>
          </div>
        </div>

        <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4 text-xs sm:text-sm text-teal-950 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-immune-teal shrink-0 mt-0.5" />
          <span>
            <strong>Metodoloji Açıklaması:</strong> Aşağıdaki kayıtlar araştırmadaki 40 öğrencinin çözdüğü modül
            etkinliği değildir; yalnızca proje ekibindeki 2 araştırmacı öğrencinin (1. Araştırmacı Öğrenci ve 2. Araştırmacı Öğrenci) danışman
            rehberliğinde bu portalı ve etkileşimli otopsi oyunlarını <strong>Vibe Coding</strong> yöntemiyle nasıl
            tasarlayıp denetlediğini belgeler.
          </span>
        </div>

        {/* Filtreler */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 lab-card-shadow">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="İstem metni, tarih, amaç veya öğrenci düzeltme notunda ara..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
                <Filter className="w-3.5 h-3.5" />
                Öğrenci:
              </span>
              {STUDENT_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStudentFilter(st)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    studentFilter === st
                      ? 'bg-lab-navy text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
                <Sparkles className="w-3.5 h-3.5" />
                Kategori:
              </span>
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    categoryFilter === cat
                      ? 'bg-shield-blue text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kayıt Listesi */}
        <div className="space-y-4">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                    <Calendar className="w-3.5 h-3.5" />
                    {entry.date}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-shield-blue">
                    {entry.studentSlot}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-50 text-immune-teal">
                    {entry.category}
                  </span>
                </div>
              </div>

              <h3 className="font-display font-bold text-lg text-slate-900">{entry.title}</h3>
              <p className="text-sm text-slate-600">
                <strong>Amaç:</strong> {entry.goal}
              </p>

              <div className="rounded-xl bg-slate-900 text-slate-100 p-4 font-mono text-xs leading-relaxed">
                <span className="text-teal-300 block mb-1 font-bold">// Verilen Türkçe İstem:</span>
                {entry.promptText}
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
                <BookOpenCheck className="w-4 h-4 text-glare-amber shrink-0 mt-0.5" />
                <div>
                  <strong>Öğrenci Denetimi ve Düzeltme Notu:</strong> {entry.studentReviewNote}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
