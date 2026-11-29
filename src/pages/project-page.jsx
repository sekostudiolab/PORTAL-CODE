import React, { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, Calendar, Filter, FlaskConical, Search, Sparkles, Terminal } from 'lucide-react';
import { getPromptLogbook } from '../services/dataAdapter';

const STUDENT_FILTERS = ['Tümü', 'Öğrenci 1', 'Öğrenci 2', 'Öğrenci 3'];
const CATEGORY_FILTERS = ['Tümü', 'Vibe Coding', 'Web 2.0', 'Bilimsel Tasarım'];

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
          TÜBİTAK 2204-B Bilimsel Proje Mimari Özeti
        </div>
        <h1 className="font-display font-extrabold text-2xl sm:text-4xl">
          Proje Hakkında ve Geliştirici Öğrenci İstem Günlüğü
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Bu araştırma, 10–14 yaş arası ortaokul öğrencilerinde yalnızca pasif yasaklara dayanan korumanın yarattığı{' '}
          <strong className="text-white">15 Yaş Uçurumu</strong> riskini aşmak için geliştirilmiştir. Öğrenciler{' '}
          <strong className="text-amber-300">Algoritmik Göz Kamaşması</strong> ve{' '}
          <strong className="text-rose-300">Bilişsel Darbe / Bilişsel Sıkışma</strong> mekanizmalarına bizzat otopsi
          yaparak kalıcı <strong className="text-teal-300">Bilişsel Bağışıklık</strong> kazanır.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <h2 className="font-display font-bold text-sm text-teal-300">Araştırma Deseni</h2>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              Ön test – Son test kontrol gruplu yarı deneysel desen. Kontrol grubu bilimsel ölçüm sonrası bekleme
              listesi adaletiyle tüm modüllere erişir.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <h2 className="font-display font-bold text-sm text-amber-300">Anonim Geliştirme İlkesi</h2>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              Proje ekibi yarışma kuralları gereği anonim olarak <strong>Öğrenci 1, Öğrenci 2 ve Öğrenci 3</strong>{' '}
              şeklinde kodlanmıştır; okul ve kişi adı içermez.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <h2 className="font-display font-bold text-sm text-sky-300">Şeffaf İstem Günlüğü</h2>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              Öğrencilerin üretken yapay zekâya verdiği her istem (prompt) ve çıktıyı nasıl eleştirel biçimde düzelttiği
              tarih sırasıyla aşağıda belgelenmiştir.
            </p>
          </div>
        </div>
      </section>

      {/* İstem Günlüğü (Prompt Logbook) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <Terminal className="w-4 h-4" />
              Süreç Şeffaflığı (Prompt Logbook)
            </span>
            <h2 className="mt-1 font-display font-extrabold text-2xl text-slate-900">
              Geliştirici Öğrenci İstem Günlüğü ({filtered.length} Kayıt)
            </h2>
          </div>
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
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
