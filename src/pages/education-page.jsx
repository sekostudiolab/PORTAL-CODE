import React, { useMemo, useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Printer,
  Search,
  ShieldCheck,
} from 'lucide-react';
import Web2EmbedCard from '../components/common/web2-embed-card';
import { APA_REFERENCES, EDUCATION_LESSONS, PRINTABLE_GUIDES } from '../data/educationData';
import { GLOSSARY_CATEGORIES, GLOSSARY_ITEMS } from '../data/glossaryData';

export default function EducationPage() {
  const [activeTab, setActiveTab] = useState('lessons');
  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState('Tümü');
  const [selectedGuideId, setSelectedGuideId] = useState(PRINTABLE_GUIDES[0].id);

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const catMatch = glossaryCategory === 'Tümü' || item.category === glossaryCategory;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.simpleDefinition.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [searchQuery, glossaryCategory]);

  const activeGuide = PRINTABLE_GUIDES.find((g) => g.id === selectedGuideId) || PRINTABLE_GUIDES[0];

  const handlePrintGuide = () => {
    window.print();
  };

  const handleDownloadGuidePdf = (guide) => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    doc.setFontSize(16);
    doc.text(guide.title, 15, 20);
    doc.setFontSize(10);
    doc.text(`Hedef: ${guide.audience} | Dijital Ehliyet 101`, 15, 28);
    doc.setFontSize(11);
    const summaryLines = doc.splitTextToSize(guide.summary, 180);
    doc.text(summaryLines, 15, 38);

    let y = 54;
    guide.checklist.forEach((item, idx) => {
      const lines = doc.splitTextToSize(`${idx + 1}. ${item}`, 175);
      doc.text(lines, 18, y);
      y += lines.length * 6 + 4;
    });
    doc.save(`${guide.id}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="no-print rounded-3xl bg-gradient-to-br from-lab-navy to-blue-950 text-white p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
          <GraduationCap className="w-4 h-4" />
          Eğitim, Sözlük ve Korunma Rehberleri
        </span>
        <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl">
          Eğitim ve Kaynaklar Merkezi
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
          4 temel ders, MEB Fatih ağına uyumlu etkileşimli kartlar, {GLOSSARY_ITEMS.length} kavramlık 11 yaş sözlüğü,
          yazdırılabilir 4 korunma rehberi ve APA 7 bilimsel kaynakça burada yer alır.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: 'lessons', label: '4 Temel Ders' },
            { id: 'glossary', label: `11 Yaş Sözlüğü (${GLOSSARY_ITEMS.length} Kavram)` },
            { id: 'guides', label: 'Yazdırılabilir 4 Korunma Rehberi' },
            { id: 'references', label: 'Bilimsel Kaynaklar (APA 7)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === tab.id
                  ? 'bg-white text-lab-navy shadow'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sekme 1: 4 Temel Ders */}
      {activeTab === 'lessons' && (
        <div className="space-y-8">
          {EDUCATION_LESSONS.map((lesson) => (
            <article key={lesson.id} className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-shield-blue px-3 py-1 text-xs font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  Ders {lesson.order} • {lesson.duration}
                </span>
              </div>

              <div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">{lesson.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{lesson.summary}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Hikâye ile Anlayalım</h3>
                <p className="text-sm text-slate-800 leading-relaxed">{lesson.story}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {lesson.keyTakeaways.map((point) => (
                  <div key={point} className="rounded-xl bg-teal-50/70 border border-teal-200 p-3.5 text-xs text-teal-950 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-immune-teal shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <Web2EmbedCard
                title={lesson.title}
                description={lesson.summary}
                toolLabel={lesson.embedConfig.toolLabel}
                embedUrl={lesson.embedConfig.embedUrl}
                fallbackSlides={lesson.embedConfig.fallbackSlides}
                timeoutMs={6000}
              />

              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-950">
                <strong>Düşünme Sorusu:</strong> {lesson.reflectionQuestion}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Sekme 2: Aranabilir 11 Yaş Sözlüğü */}
      {activeTab === 'glossary' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Kavram ara... (ör. göz kamaşması, kanca, bağlam)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {GLOSSARY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGlossaryCategory(cat)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                    glossaryCategory === cat
                      ? 'bg-lab-navy text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredGlossary.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
              Aradığın kelimeyle eşleşen kavram bulunamadı. Farklı bir sözcük deneyebilirsin.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGlossary.map((item) => (
                <div key={item.id} className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-slate-900">{item.term}</h3>
                    <span className="rounded-full bg-blue-50 text-shield-blue px-2.5 py-0.5 text-[11px] font-bold shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.simpleDefinition}</p>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700">
                    <strong>Örnek:</strong> {item.example}
                  </div>
                  <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-xs text-teal-900 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-immune-teal shrink-0 mt-0.5" />
                    <span>
                      <strong>Dedektif İpucu:</strong> {item.shieldTip}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sekme 3: Yazdırılabilir 4 Korunma Rehberi */}
      {activeTab === 'guides' && (
        <div className="space-y-6">
          <div className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRINTABLE_GUIDES.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedGuideId(guide.id)}
                className={`text-left rounded-2xl border p-4 transition ${
                  guide.id === activeGuide.id
                    ? 'border-shield-blue bg-blue-50/70 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="font-mono text-[11px] font-bold text-immune-teal">{guide.badge}</span>
                <h3 className="mt-1 font-display font-bold text-sm text-slate-900">{guide.title}</h3>
                <span className="mt-1 block text-xs text-slate-500">{guide.audience}</span>
              </button>
            ))}
          </div>

          <div className="print-area rounded-3xl bg-white border-2 border-slate-200 p-6 sm:p-8 lab-card-shadow">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-immune-teal uppercase tracking-wider">
                  <FileText className="w-4 h-4" />
                  Dijital Ehliyet 101 • {activeGuide.badge}
                </span>
                <h2 className="mt-1 font-display font-extrabold text-2xl text-slate-900">{activeGuide.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{activeGuide.summary}</p>
              </div>
              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintGuide}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-lab-navy text-white px-4 py-2 text-xs font-bold hover:bg-slate-800 transition"
                >
                  <Printer className="w-4 h-4" />
                  Yazdır
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadGuidePdf(activeGuide)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white text-slate-800 px-4 py-2 text-xs font-bold hover:bg-slate-50 transition"
                >
                  <Download className="w-4 h-4" />
                  PDF İndir
                </button>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {activeGuide.checklist.map((item, idx) => (
                <li
                  key={item}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-3 text-sm text-slate-800"
                >
                  <span className="w-6 h-6 rounded-lg bg-shield-blue text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
              Hedef Kitle: {activeGuide.audience} • Bu kart okul panosuna asılabilir veya çalışma masasında kullanılabilir.
            </p>
          </div>
        </div>
      )}

      {/* Sekme 4: APA Kaynakça */}
      {activeTab === 'references' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-4">
          <h2 className="font-display font-extrabold text-xl text-slate-900">Bilimsel Dayanaklar ve Kaynakça (APA 7)</h2>
          <p className="text-sm text-slate-600">
            Portalın kuramsal çerçevesi, bilişsel yük, görsel algı ve aşılama temelli medya okuryazarlığı alanındaki
            hakemli bilimsel çalışmalara dayanmaktadır.
          </p>
          <div className="space-y-3 pt-2">
            {APA_REFERENCES.map((ref) => (
              <div key={ref.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-sm font-medium text-slate-900">{ref.citation}</p>
                <p className="mt-1 text-xs text-shield-blue font-semibold">Portal İlişkisi: {ref.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
