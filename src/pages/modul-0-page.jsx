import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AuthGuard from '../components/layout/auth-guard';
import {
  ASSESSMENT_META,
  ASSESSMENT_SUBSCALES,
  LIKERT_ITEMS,
  PRE_TEST_ITEMS,
  scoreLikertAnswers,
} from '../data/assessmentItems';
import { saveAssessmentResult, saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';

function Module0Content() {
  const { user, role, completeModule } = useAuth();
  const [stage, setStage] = useState('intro'); // intro | pretest | likert | report
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [preAnswers, setPreAnswers] = useState([]);
  const [likertAnswers, setLikertAnswers] = useState({});
  const [reportData, setReportData] = useState(null);
  const [saving, setSaving] = useState(false);

  const questionStartRef = useRef(performance.now());
  const testStartRef = useRef(performance.now());

  useEffect(() => {
    if (stage === 'pretest') {
      questionStartRef.current = performance.now();
    }
  }, [stage, qIndex]);

  const currentQuestion = PRE_TEST_ITEMS[qIndex];

  const handleStart = () => {
    testStartRef.current = performance.now();
    questionStartRef.current = performance.now();
    setQIndex(0);
    setPreAnswers([]);
    setSelectedOption(null);
    setStage('pretest');
  };

  const handleNextPreQuestion = () => {
    if (selectedOption === null) return;
    const reactionMs = Math.max(120, Math.round(performance.now() - questionStartRef.current));
    const isCorrect = selectedOption === currentQuestion.correctIndex;

    const nextAnswers = [
      ...preAnswers,
      {
        questionId: currentQuestion.id,
        domain: currentQuestion.domain,
        selectedIndex: selectedOption,
        correctIndex: currentQuestion.correctIndex,
        isCorrect,
        reaction_time_ms: reactionMs,
      },
    ];
    setPreAnswers(nextAnswers);
    setSelectedOption(null);

    if (qIndex + 1 < PRE_TEST_ITEMS.length) {
      setQIndex((prev) => prev + 1);
    } else {
      setStage('likert');
    }
  };

  const likertCompletedCount = Object.keys(likertAnswers).length;

  const handleFinishAll = async () => {
    if (likertCompletedCount < LIKERT_ITEMS.length || saving) return;
    setSaving(true);

    try {
      const totalDurationSec = Math.max(10, Math.round((performance.now() - testStartRef.current) / 1000));
      const correctCount = preAnswers.filter((a) => a.isCorrect).length;
      const totalScore = correctCount * ASSESSMENT_META.pointsPerQuestion;

      const domainTotals = {
        modul1: 0,
        modul2: 0,
        modul3: 0,
        modul4: 0,
        modul5: 0,
      };
      preAnswers.forEach((ans) => {
        if (ans.isCorrect && domainTotals[ans.domain] !== undefined) {
          domainTotals[ans.domain] += 50; // 2 soru -> her doğru %50 (20 puan / %100 ölçeği)
        }
      });

      const avgReactionMs = Math.round(
        preAnswers.reduce((sum, a) => sum + a.reaction_time_ms, 0) / Math.max(1, preAnswers.length)
      );

      // Likert Göreceli Yoksunluk skoru (M1-M6 düz, M7-M8 ters: 6 - puan, toplam 8-40)
      const { scoredMap: likertScored, total: likertSum, max: likertMax, average: likertAverage } =
        scoreLikertAnswers(likertAnswers);

      const glareProfile = {
        modul1: Math.max(20, domainTotals.modul1),
        modul2: Math.max(20, domainTotals.modul2),
        modul3: Math.max(20, domainTotals.modul3),
        modul4: Math.max(20, domainTotals.modul4),
        modul5: Math.max(20, domainTotals.modul5),
        gorselSuphe: Math.max(20, domainTotals.modul1),
        baglamKontrolu: Math.max(20, domainTotals.modul2),
        ucSaniyeFreni: Math.max(20, domainTotals.modul3),
        kanitUretimi: Math.max(20, Math.round((domainTotals.modul4 + domainTotals.modul5) / 2)),
      };

      await saveAssessmentResult({
        detective_code: user.detective_code,
        test_type: 'on_test',
        total_score: totalScore,
        max_score: 100,
        subscores: {
          ...domainTotals,
          avg_reaction_time_ms: avgReactionMs,
        },
        answers: {
          items: preAnswers,
        },
        duration_seconds: totalDurationSec,
      });

      await saveAssessmentResult({
        detective_code: user.detective_code,
        test_type: 'likert_olcek',
        total_score: likertSum,
        max_score: likertMax,
        subscores: {
          relative_deprivation_avg: likertAverage,
          scored_items: likertScored,
        },
        answers: likertAnswers,
        duration_seconds: totalDurationSec,
      });

      await saveModuleInteraction({
        detective_code: user.detective_code,
        module_id: 'modul-0',
        module_no: 0,
        item_id: 'modul0_on_test',
        interaction_type: 'diagnostic_completed',
        score: totalScore,
        payload: {
          avg_reaction_time_ms: avgReactionMs,
          likert_total: likertSum,
          likert_avg: likertAverage,
          domainTotals,
        },
      });

      await completeModule('modul-0', 0, null, glareProfile, {
        baseline_profile: glareProfile,
        rank_title: 'Ekran Yolcusu',
      });

      setReportData({
        totalScore,
        correctCount,
        domainTotals,
        avgReactionMs,
        likertSum,
        likertMax,
        likertAverage,
        preAnswers,
      });
      setStage('report');
    } finally {
      setSaving(false);
    }
  };

  const chartData = useMemo(() => {
    if (!reportData) return [];
    return ASSESSMENT_SUBSCALES.map((sub) => ({
      subject: sub.label,
      Puan: reportData.domainTotals[sub.id] ?? 0,
      Tam: 100,
    }));
  }, [reportData]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Üst Başlık */}
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Compass className="w-4 h-4" />
            Modül 0 • Başlangıç Ölçümü ve Tanı
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Medya Otopsisi Ön Testi ve Algı Ölçeği
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            10 soruluk bilişsel bağışıklık testi (her soru 10 puan) + 8 maddelik göreceli yoksunluk ölçeği.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs">
          <span className="text-slate-300 block">Aktif Dedektif</span>
          <span className="font-mono font-bold text-amber-300 text-sm">{user.detective_code}</span>
        </div>
      </div>

      {/* Aşama 0: Giriş */}
      {stage === 'intro' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4">
              <span className="font-mono text-xs font-bold text-shield-blue">Bölüm 1 • 10 Soru (100 Puan)</span>
              <h2 className="mt-1 font-display font-bold text-base text-slate-900">5 Boyutlu Medya Testi</h2>
              <p className="mt-1 text-xs text-slate-600">
                Tarih/Coğrafya, Piksel Önyargısı, 3S Kancası, Kusursuzluk ve Dijital Direksiyon & Etik alanlarından 2’şer soru içerir.
              </p>
            </div>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4">
              <span className="font-mono text-xs font-bold text-immune-teal">Bölüm 2 • 8 Madde (8–40 Puan)</span>
              <h2 className="mt-1 font-display font-bold text-base text-slate-900">Göreceli Yoksunluk Ölçeği</h2>
              <p className="mt-1 text-xs text-slate-600">
                Parlatılmış sahnelere bakarken hissettiklerini 1–5 arası ölçekte içtenlikle işaretlersin.
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <span className="font-mono text-xs font-bold text-glare-amber">Bilimsel Ölçüm</span>
              <h2 className="mt-1 font-display font-bold text-base text-slate-900">Karar Süresi (ms)</h2>
              <p className="mt-1 text-xs text-slate-600">
                Her sorudaki düşünme hızın milisaniye cinsinden ölçülür; not değil, gelişim haritan çıkarılır.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-500">
              Tamamladığında 5 boyutlu kişisel <strong>Algoritmik Göz Kamaşması ve Bilişsel Sıkışma Karnen</strong>{' '}
              açılır ve <strong>Ekran Yolcusu</strong> rütbesini alırsın.
            </p>
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
            >
              <Play className="w-4 h-4" />
              Ön Testi Başlat (10 Soru)
            </button>
          </div>
        </div>
      )}

      {/* Aşama 1: 10 Soruluk Ön Test */}
      {stage === 'pretest' && currentQuestion && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-shield-blue px-3 py-1 text-xs font-bold">
              {currentQuestion.domainLabel}
            </span>
            <span className="font-mono text-xs font-bold text-slate-600">
              Soru {qIndex + 1} / {PRE_TEST_ITEMS.length}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-shield-blue transition-all duration-300"
              style={{ width: `${Math.round(((qIndex + 1) / PRE_TEST_ITEMS.length) * 100)}%` }}
            />
          </div>

          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl text-slate-900">{currentQuestion.title}</h2>
            {currentQuestion.mediaNote && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentQuestion.mediaNote}
              </div>
            )}
            <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">{currentQuestion.vignette}</p>
          </div>

          {currentQuestion.imageUrl && (
            <img
              src={currentQuestion.imageUrl}
              alt={currentQuestion.title}
              className="w-full max-h-64 object-cover rounded-2xl border border-slate-200"
            />
          )}

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left rounded-2xl border p-4 text-sm transition flex items-start gap-3 ${
                  selectedOption === idx
                    ? 'border-shield-blue bg-blue-50 text-slate-900 font-semibold shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                    selectedOption === idx ? 'bg-shield-blue text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Clock className="w-4 h-4" />
              Karar süren otomatik ölçülüyor
            </span>
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleNextPreQuestion}
              className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-2.5 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-40"
            >
              {qIndex + 1 === PRE_TEST_ITEMS.length ? '2. Bölüme Geç (Likert Ölçeği)' : 'Sonraki Soru'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Aşama 2: 8 Maddelik 5'li Likert Ölçeği */}
      {stage === 'likert' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">Bölüm 2 / 2</span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                Göreceli Yoksunluk ve Kıyaslama Ölçeği (8 Madde)
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Her cümlenin sana ne kadar uyduğunu 1 (Hiç Katılmıyorum) ile 5 (Tamamen Katılıyorum) arasında işaretle.
              </p>
            </div>
            <span className="font-mono text-sm font-bold text-shield-blue">
              {likertCompletedCount} / {LIKERT_ITEMS.length}
            </span>
          </div>

          <div className="space-y-4">
            {LIKERT_ITEMS.map((item, idx) => (
              <div key={item.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <p className="text-sm font-semibold text-slate-900">
                  {idx + 1}. {item.text}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {ASSESSMENT_META.likertScale.map((scale) => {
                    const active = likertAnswers[item.id] === scale.value;
                    return (
                      <button
                        key={scale.value}
                        type="button"
                        onClick={() => setLikertAnswers((prev) => ({ ...prev, [item.id]: scale.value }))}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition text-center ${
                          active
                            ? 'border-immune-teal bg-teal-600 text-white font-bold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="font-mono block text-[11px] opacity-80">{scale.value}</span>
                        {scale.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                // Hızlı test doldurma kolaylığı yalnızca demo/admin için değil, kullanıcı kendi doldurabilsin ama tüm şıkları doldurma uyarısı
                const missing = LIKERT_ITEMS.length - likertCompletedCount;
                if (missing > 0) {
                  alert(`Lütfen kalan ${missing} maddeyi de işaretle.`);
                }
              }}
              className="text-xs text-slate-500 underline"
            >
              Eksik madde kontrolü ({LIKERT_ITEMS.length - likertCompletedCount} kaldı)
            </button>
            <button
              type="button"
              disabled={likertCompletedCount < LIKERT_ITEMS.length || saving}
              onClick={handleFinishAll}
              className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4" />
              {saving ? 'Karnen Hesaplanıyor...' : 'Ölçümü Tamamla ve Karnemi Gör'}
            </button>
          </div>
        </div>
      )}

      {/* Aşama 3: Kişisel Algoritmik Göz Kamaşması ve Bilişsel Sıkışma Karnesi */}
      {stage === 'report' && reportData && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-200/70 text-emerald-950 px-3 py-1 text-xs font-bold">
                <Award className="w-4 h-4" />
                Yeni Rütbe Kazanıldı: Ekran Yolcusu
              </div>
              <h2 className="font-display font-extrabold text-2xl text-slate-900">
                Algoritmik Göz Kamaşması ve Bilişsel Sıkışma Karnen
              </h2>
              <p className="text-sm text-slate-700">
                10 soruda <strong>{reportData.correctCount}</strong> doğru (<strong>{reportData.totalScore} / 100</strong> puan).
                Ortalama karar süren: <strong className="font-mono">{reportData.avgReactionMs} ms</strong>.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-emerald-200 px-5 py-3 text-center shrink-0">
              <span className="text-xs text-slate-500 block">Göreceli Yoksunluk (8–40)</span>
              <span className="font-mono text-2xl font-extrabold text-shield-blue">
                {reportData.likertSum} / 40
              </span>
              <span className="text-[11px] text-slate-500 block">Ort: {reportData.likertAverage} / 5</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
              <h3 className="font-display font-bold text-base text-slate-900 mb-3">5 Boyutlu Başlangıç Radarı</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={chartData}>
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#0f172a', fontSize: 12, fontWeight: 600 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar name="Başlangıç Puanı" dataKey="Puan" stroke="#1d4ed8" fill="#1d4ed8" fillOpacity={0.4} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
              <h3 className="font-display font-bold text-base text-slate-900 mb-3">Alanlara Göre Başlangıç Puanları</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="Puan" fill="#0d9488" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <ShieldCheck className="w-6 h-6 text-immune-teal shrink-0" />
              <span>
                {role === 'kontrol'
                  ? 'Kontrol grubu başlangıç ölçümün kaydedildi. Panelinden durumunu takip edebilirsin.'
                  : 'Modül 1: Algoritmik Göz Kamaşması Büyüteci kilidi açıldı!'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/panel"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
              >
                Panele Dön
              </Link>
              {role !== 'kontrol' && (
                <Link
                  to="/modul-1"
                  className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  Modül 1’e Geç (+250 XP)
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Modul0Page() {
  return (
    <AuthGuard>
      <Module0Content />
    </AuthGuard>
  );
}
