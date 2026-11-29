import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  GraduationCap,
  Lock,
  Play,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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
  POST_TEST_ITEMS,
  scoreLikertAnswers,
} from '../data/assessmentItems';
import { BADGES } from '../data/contentConfig';
import { getAssessmentResults, saveAssessmentResult, saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';

function MezuniyetContent() {
  const { user, role, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('son-test');
  const certRef = useRef(null);

  const [stage, setStage] = useState('intro'); // intro | posttest | likert | certificate
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [postAnswers, setPostAnswers] = useState([]);
  const [likertAnswers, setLikertAnswers] = useState({});
  const [saving, setSaving] = useState(false);

  const [preResult, setPreResult] = useState(null);
  const [postResult, setPostResult] = useState(null);
  const [likertPostSummary, setLikertPostSummary] = useState(null);

  const questionStartRef = useRef(performance.now());
  const testStartRef = useRef(performance.now());

  useEffect(() => {
    async function loadHistory() {
      if (!user?.detective_code) return;
      const results = await getAssessmentResults(user.detective_code);
      const onTest = [...results].reverse().find((r) => r.test_type === 'on_test') || null;
      const sonTest = [...results].reverse().find((r) => r.test_type === 'son_test') || null;
      const lSon = [...results].reverse().find((r) => r.test_type === 'likert_son') || null;
      setPreResult(onTest);
      setPostResult(sonTest);
      if (lSon) {
        setLikertPostSummary({
          total: lSon.total_score,
          max: lSon.max_score || 40,
          average: lSon.subscores?.relative_deprivation_avg,
        });
      }
    }
    loadHistory();
  }, [user?.detective_code]);

  useEffect(() => {
    if (stage === 'posttest') {
      questionStartRef.current = performance.now();
    }
  }, [stage, qIndex]);

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Son Test Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link to="/panel" className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold">
            Panele Dön
          </Link>
        </div>
      </div>
    );
  }

  const currentQuestion = POST_TEST_ITEMS[qIndex];
  const likertCompletedCount = Object.keys(likertAnswers).length;

  const handleStartPostTest = () => {
    testStartRef.current = performance.now();
    questionStartRef.current = performance.now();
    setQIndex(0);
    setSelectedOption(null);
    setPostAnswers([]);
    setStage('posttest');
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) return;
    const reactionMs = Math.max(120, Math.round(performance.now() - questionStartRef.current));
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    const nextAnswers = [
      ...postAnswers,
      {
        questionId: currentQuestion.id,
        domain: currentQuestion.domain,
        selectedIndex: selectedOption,
        correctIndex: currentQuestion.correctIndex,
        isCorrect,
        reaction_time_ms: reactionMs,
      },
    ];
    setPostAnswers(nextAnswers);
    setSelectedOption(null);

    if (qIndex + 1 < POST_TEST_ITEMS.length) {
      setQIndex((prev) => prev + 1);
    } else {
      setStage('likert');
    }
  };

  const handleFinishGraduation = async () => {
    if (likertCompletedCount < LIKERT_ITEMS.length || saving) return;
    setSaving(true);
    try {
      const totalDurationSec = Math.max(10, Math.round((performance.now() - testStartRef.current) / 1000));
      const correctCount = postAnswers.filter((a) => a.isCorrect).length;
      const totalScore = correctCount * ASSESSMENT_META.pointsPerQuestion;

      const domainTotals = {
        modul1: 0,
        modul2: 0,
        modul3: 0,
        modul4: 0,
        modul5: 0,
      };
      postAnswers.forEach((ans) => {
        if (ans.isCorrect && domainTotals[ans.domain] !== undefined) {
          domainTotals[ans.domain] += 50; // 2 soru -> her doğru %50 (20 puan / %100 ölçeği)
        }
      });

      const avgReactionMs = Math.round(
        postAnswers.reduce((sum, a) => sum + a.reaction_time_ms, 0) / Math.max(1, postAnswers.length)
      );

      const { scoredMap: likertScored, total: likertSum, max: likertMax, average: likertAverage } =
        scoreLikertAnswers(likertAnswers);

      const savedPost = await saveAssessmentResult({
        detective_code: user.detective_code,
        test_type: 'son_test',
        total_score: totalScore,
        max_score: 100,
        subscores: {
          ...domainTotals,
          avg_reaction_time_ms: avgReactionMs,
        },
        answers: { items: postAnswers },
        duration_seconds: totalDurationSec,
      });

      await saveAssessmentResult({
        detective_code: user.detective_code,
        test_type: 'likert_son',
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
        module_id: 'son-test',
        module_no: 5,
        item_id: 'son_test_graduation',
        interaction_type: 'graduation_completed',
        score: totalScore,
        payload: {
          avg_reaction_time_ms: avgReactionMs,
          likert_son_total: likertSum,
          likert_son_avg: likertAverage,
          domainTotals,
        },
      });

      await completeModule('son-test', 0, null, {
        modul1: Math.max(40, domainTotals.modul1),
        modul2: Math.max(40, domainTotals.modul2),
        modul3: Math.max(40, domainTotals.modul3),
        modul4: Math.max(40, domainTotals.modul4),
        modul5: Math.max(40, domainTotals.modul5),
        gorselSuphe: Math.max(40, domainTotals.modul1),
        baglamKontrolu: Math.max(40, domainTotals.modul2),
        ucSaniyeFreni: Math.max(40, domainTotals.modul3),
        kanitUretimi: Math.max(40, Math.round((domainTotals.modul4 + domainTotals.modul5) / 2)),
      });

      setPostResult(savedPost);
      setLikertPostSummary({ total: likertSum, max: likertMax, average: likertAverage });
      setStage('certificate');
    } finally {
      setSaving(false);
    }
  };

  // Jüri Demo veya mevcut sonuç önizlemesi için örnek/mevcut Son Test
  const effectivePre = preResult || {
    total_score: 50,
    subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 4800 },
  };
  const effectivePost = postResult || {
    total_score: 90,
    subscores: { modul1: 100, modul2: 100, modul3: 100, modul4: 50, modul5: 100, avg_reaction_time_ms: 3250 },
  };

  const comparisonData = useMemo(() => {
    return ASSESSMENT_SUBSCALES.map((sub) => ({
      domain: sub.label,
      OnTest: effectivePre.subscores?.[sub.id] ?? 40,
      SonTest: effectivePost.subscores?.[sub.id] ?? 85,
    }));
  }, [effectivePre, effectivePost]);

  const earnedBadges = Array.isArray(user?.badges) ? user.badges : [];
  const scoreDelta = (effectivePost.total_score || 0) - (effectivePre.total_score || 0);
  const verificationCode = `DE101-2027-${user.detective_code.replace(/[^A-Z0-9]/g, '')}-${(effectivePost.total_score || 90)}`;
  const graduationDate = new Date().toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const handleDownloadPng = async () => {
    if (!certRef.current) return;
    const canvas = await html2canvas(certRef.current, { scale: 2, backgroundColor: '#ffffff' });
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${user.detective_code}-dijital-ehliyet.png`;
    a.click();
  };

  const handleDownloadPdf = async () => {
    if (!certRef.current) return;
    const canvas = await html2canvas(certRef.current, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const pdfW = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfH = (imgProps.height * (pdfW - 20)) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 10, 14, pdfW - 20, pdfH);
    pdf.save(`${user.detective_code}-dijital-ehliyet.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <GraduationCap className="w-4 h-4" />
            Son Test ve Mezuniyet Merkezi
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            15 Yaş Öncesi Dijital Ehliyet Sınavı ve Sertifika
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            10 soruluk eşdeğer Son Test ve 8 maddelik algı ölçeğini tamamlayarak gelişim grafiğini ve resmî Dijital Ehliyetini al.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs">
          <span className="text-slate-300 block">Dedektif Kodu</span>
          <span className="font-mono font-bold text-amber-300 text-sm">{user.detective_code}</span>
        </div>
      </div>

      {/* GİRİŞ */}
      {stage === 'intro' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4">
              <span className="font-mono text-xs font-bold text-shield-blue">10 Eşdeğer Soru (100 Puan)</span>
              <h2 className="mt-1 font-display font-bold text-base text-slate-900">Son Test Bataryası</h2>
              <p className="mt-1 text-xs text-slate-600">
                Ön Testten farklı senaryolarla 5 bilişsel ve değer alanını (2×5 = 10 soru) ölçer.
              </p>
            </div>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4">
              <span className="font-mono text-xs font-bold text-immune-teal">Öncesi / Sonrası</span>
              <h2 className="mt-1 font-display font-bold text-base text-slate-900">Kişisel Gelişim Grafiği</h2>
              <p className="mt-1 text-xs text-slate-600">
                İlk günkü Ön Test puanın ile Son Test puanın 5 boyutta yan yana karşılaştırılır.
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <span className="font-mono text-xs font-bold text-glare-amber">PNG & PDF Sertifika</span>
              <h2 className="mt-1 font-display font-bold text-base text-slate-900">Dijital Ehliyet Kartı</h2>
              <p className="mt-1 text-xs text-slate-600">
                Anonim Dedektif Kodun, 5 rozetin ve doğrulama kodunla yatay sertifika üretilir.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {(postResult || role === 'jury_demo' || role === 'admin') && (
              <button
                type="button"
                onClick={() => setStage('certificate')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400 bg-emerald-50 text-emerald-900 px-5 py-3 text-sm font-bold hover:bg-emerald-100 transition"
              >
                <Award className="w-4 h-4" />
                {postResult ? 'Mevcut Mezuniyet Karnemi & Ehliyetimi Gör' : 'Örnek Mezuniyet Sertifikasını İncele (Demo)'}
              </button>
            )}
            <button
              type="button"
              onClick={handleStartPostTest}
              className="ml-auto inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition"
            >
              <Play className="w-4 h-4" />
              10 Soruluk Son Testi Başlat
            </button>
          </div>
        </div>
      )}

      {/* BÖLÜM 1: 10 SORULUK SON TEST */}
      {stage === 'posttest' && currentQuestion && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-blue-50 text-shield-blue px-3 py-1 text-xs font-bold">
              {currentQuestion.domainLabel}
            </span>
            <span className="font-mono text-xs font-bold text-slate-600">
              Soru {qIndex + 1} / {POST_TEST_ITEMS.length}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-immune-teal transition-all duration-300"
              style={{ width: `${Math.round(((qIndex + 1) / POST_TEST_ITEMS.length) * 100)}%` }}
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

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left rounded-2xl border p-4 text-sm transition flex items-start gap-3 ${
                  selectedOption === idx
                    ? 'border-shield-blue bg-blue-50 text-slate-900 font-semibold'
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
              Karar hızın kaydediliyor
            </span>
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-2.5 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-40"
            >
              {qIndex + 1 === POST_TEST_ITEMS.length ? 'Son Ölçek Bölümüne Geç' : 'Sonraki Soru'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* BÖLÜM 2: 8 MADDELİK SON TEST LİKERT ÖLÇEĞİ */}
      {stage === 'likert' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">Son Ölçüm • Bölüm 2 / 2</span>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Göreceli Yoksunluk Son Ölçeği (8 Madde)
              </h2>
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

          <div className="flex justify-end">
            <button
              type="button"
              disabled={likertCompletedCount < LIKERT_ITEMS.length || saving}
              onClick={handleFinishGraduation}
              className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4" />
              {saving ? 'Sertifika Üretiliyor...' : 'Mezuniyet Karnemi ve Ehliyetimi Oluştur'}
            </button>
          </div>
        </div>
      )}

      {/* BÖLÜM 3: ÖN TEST vs SON TEST GELİŞİM GRAFİĞİ + DİJİTAL EHLİYET SERTİFİKASI */}
      {stage === 'certificate' && (
        <div className="space-y-8">
          {/* Gelişim Özeti */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
              <span className="text-xs font-bold text-slate-500 uppercase">Ön Test Puanın</span>
              <span className="mt-1 font-mono text-3xl font-extrabold text-slate-700 block">
                {effectivePre.total_score} / 100
              </span>
            </div>
            <div className="rounded-2xl bg-white border border-emerald-200 p-5 lab-card-shadow">
              <span className="text-xs font-bold text-emerald-700 uppercase">Son Test Puanın</span>
              <span className="mt-1 font-mono text-3xl font-extrabold text-emerald-700 block">
                {effectivePost.total_score} / 100
              </span>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-teal-600 text-white p-5 shadow-md">
              <span className="text-xs font-bold uppercase opacity-90 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Bilişsel Bağışıklık Artışı
              </span>
              <span className="mt-1 font-mono text-3xl font-extrabold block">
                {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta} Puan
              </span>
              {likertPostSummary && (
                <span className="text-xs opacity-90 block mt-1">
                  Son Yoksunluk: {likertPostSummary.total}/{likertPostSummary.max} (Ort: {likertPostSummary.average}/5)
                </span>
              )}
            </div>
          </div>

          {/* Ön Test vs Son Test Recharts Grafikleri */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
              <h2 className="font-display font-bold text-base text-slate-900 mb-3">
                Ön Test vs. Son Test Kişisel Gelişim (Çubuk)
              </h2>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="domain" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="OnTest" name="Ön Test" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="SonTest" name="Son Test" fill="#0d9488" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
              <h2 className="font-display font-bold text-base text-slate-900 mb-3">
                Bilişsel Kalkan Genişlemesi (Radar)
              </h2>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={comparisonData}>
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="domain" tick={{ fill: '#0f172a', fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar name="Ön Test" dataKey="OnTest" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.25} />
                    <Radar name="Son Test" dataKey="SonTest" stroke="#1d4ed8" fill="#1d4ed8" fillOpacity={0.45} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 15 Yaş Öncesi Dijital Ehliyet Sertifikası */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                15 Yaş Öncesi Dijital Ehliyet Sertifikası
              </h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
                >
                  <Download className="w-4 h-4" />
                  PNG İndir
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-blue-800 transition shadow-sm"
                >
                  <FileText className="w-4 h-4" />
                  Resmî PDF İndir
                </button>
              </div>
            </div>

            {/* Yatay Resmî Ehliyet Kartı */}
            <div
              ref={certRef}
              className="rounded-3xl border-4 border-lab-navy bg-gradient-to-br from-white via-blue-50/40 to-teal-50/50 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-slate-200 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-lab-navy text-white flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8 text-teal-400" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-shield-blue block">
                      TÜBİTAK 2204-B • Değerler Eğitimi & Medya Okuryazarlığı
                    </span>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-lab-navy">
                      15 YAŞ ÖNCESİ DİJİTAL EHLİYET SERTİFİKASI
                    </h3>
                  </div>
                </div>

                <div className="rounded-xl bg-lab-navy text-white px-4 py-2 text-right">
                  <span className="text-[10px] text-teal-300 uppercase font-bold block">Doğrulama Kodu</span>
                  <span className="font-mono text-xs font-bold">{verificationCode}</span>
                </div>
              </div>

              <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-3">
                  <p className="text-sm text-slate-600">
                    Bu resmî Bilişsel Bağışıklık Ehliyeti, aşağıda anonim kodu yer alan dedektifin Algoritmik Göz
                    Kamaşması ve Bilişsel Sıkışma tuzaklarına karşı medya otopsisi eğitimini başarıyla tamamladığını
                    belgeler:
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <div className="rounded-2xl bg-white border-2 border-shield-blue px-5 py-3">
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">Anonim Dedektif Kodu</span>
                      <span className="font-mono text-2xl font-extrabold text-lab-navy">{user.detective_code}</span>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3">
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">Sınıf / Puan</span>
                      <span className="font-display text-lg font-extrabold text-immune-teal">
                        {user.grade}. Sınıf • {effectivePost.total_score}/100
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3">
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">Mezuniyet Rütbesi</span>
                      <span className="font-display text-sm sm:text-base font-extrabold text-shield-blue">
                        15 Yaş Öncesi Dijital Ehliyet Sahibi
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3">
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">Mezuniyet Tarihi</span>
                      <span className="font-semibold text-sm text-slate-900">{graduationDate}</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-2xl bg-white/90 border border-slate-200 p-4 space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Kazanılan Bilişsel Kalkan Rozetleri ({earnedBadges.length}/5)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BADGES.map((b) => {
                      const hasBadge = earnedBadges.includes(b.id) || role === 'jury_demo';
                      return (
                        <span
                          key={b.id}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold border ${
                            hasBadge
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : 'bg-slate-100 border-slate-200 text-slate-400'
                          }`}
                        >
                          <Award className="w-3.5 h-3.5" />
                          {b.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>Dijital Ehliyet 101: Bilişsel Bağışıklık ve Medya Otopsisi Portalı</span>
                <span>%100 Anonim KVKK Uyumlu Resmî Mezuniyet Belgesi</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MezuniyetPage() {
  return (
    <AuthGuard>
      <MezuniyetContent />
    </AuthGuard>
  );
}
