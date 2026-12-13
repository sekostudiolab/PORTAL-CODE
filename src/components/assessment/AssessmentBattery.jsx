import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import SmartModuleImage from '../common/smart-module-image';
import DualLayerHookVideo from '../common/dual-layer-hook-video';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../common/activity-fullscreen-shell';
import {
  ASSESSMENT_DIMENSIONS,
  COGNITIVE_TEST_ITEMS,
  DEPRIVATION_LIKERT_ITEMS,
  DEPRIVATION_LIKERT_OPTIONS,
  scoreDeprivationLikert,
} from '../../data/assessmentData';
import { getPhase7Assessments, savePhase7Assessment } from '../../services/dataAdapter';
import { useAuth } from '../../context/AuthContext';
import { useScrollTopOnChange } from '../../hooks/useScrollTopOnChange';

function DimAxisTick({ x, y, payload }) {
  const text = String(payload?.value || '');
  const lines = text.includes('&')
    ? text.split('&').map((p, i, arr) => (i < arr.length - 1 ? `${p.trim()} &` : p.trim()))
    : text.split(' ');

  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={10} textAnchor="middle" fill="#475569" fontSize={10} fontWeight={600}>
        {lines.map((line, idx) => (
          <tspan key={`${line}-${idx}`} x={0} dy={idx === 0 ? 0 : 12}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export default function AssessmentBattery({ mode = 'pre' }) {
  const isPost = mode === 'post';
  const { user, role, completeModule, getModuleLockStatus } = useAuth();

  // Son Test erişim kilidi: AuthContext üzerinden yönetici kilidi, Modül 5 ön şartı ve Kontrol/Jüri Demo haklarıyla eşzamanlı
  const postLock = useMemo(
    () => (isPost ? getModuleLockStatus('son-test') : { unlocked: Boolean(user), reason: '' }),
    [isPost, getModuleLockStatus, user]
  );
  const isUnlocked = postLock.unlocked;

  const [stage, setStage] = useState('intro'); // intro | cognitive | likert | report
  const [qIndex, setQIndex] = useState(0);

  useScrollTopOnChange([stage, qIndex]);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [itemAnswers, setItemAnswers] = useState([]);
  const [likertAnswers, setLikertAnswers] = useState({});
  const [saving, setSaving] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [showWrongDetails, setShowWrongDetails] = useState(true);

  const testStartRef = useRef(performance.now());
  const qStartRef = useRef(performance.now());

  useEffect(() => {
    if (stage === 'cognitive') {
      qStartRef.current = performance.now();
    }
  }, [stage, qIndex]);

  const currentItem = COGNITIVE_TEST_ITEMS[qIndex] || COGNITIVE_TEST_ITEMS[0];
  const likertCount = Object.keys(likertAnswers).length;

  if (!isUnlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
            Son Test Henüz Kilitli
          </span>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            Önce Modül 5: Dijital Direksiyon Sınavını Tamamlamalısın
          </h1>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            {postLock.reason ||
              'Son Test ve Gelişim Karnesi, Modül 5 Dijital Direksiyon Sınavını başarıyla tamamladıktan sonra erişime açılır.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/modul-5"
              className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
            >
              Modül 5’e Git
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/panel"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition"
            >
              Yolculuk Paneline Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleStart = () => {
    testStartRef.current = performance.now();
    qStartRef.current = performance.now();
    setQIndex(0);
    setSelectedIdx(null);
    setItemAnswers([]);
    setLikertAnswers({});
    setStage('cognitive');
  };

  const handleNextQuestion = () => {
    if (selectedIdx === null) return;
    const reactionMs = Math.max(120, Math.round(performance.now() - qStartRef.current));
    const isCorrect = selectedIdx === currentItem.correctIndex;

    const nextList = [
      ...itemAnswers,
      {
        id: currentItem.id,
        dimension: currentItem.dimension,
        question: currentItem.question,
        selectedIndex: selectedIdx,
        selectedLabel: currentItem.options[selectedIdx],
        correctIndex: currentItem.correctIndex,
        correctLabel: currentItem.options[currentItem.correctIndex],
        explanation: currentItem.explanation,
        isCorrect,
        reaction_time_ms: reactionMs,
      },
    ];
    setItemAnswers(nextList);
    setSelectedIdx(null);

    if (qIndex + 1 < COGNITIVE_TEST_ITEMS.length) {
      setQIndex((prev) => prev + 1);
    } else {
      setStage('likert');
    }
  };

  const handleSubmitAll = async () => {
    if (likertCount < DEPRIVATION_LIKERT_ITEMS.length || saving) return;
    setSaving(true);

    try {
      const durationSec = Math.max(10, Math.round((performance.now() - testStartRef.current) / 1000));
      const dimScores = { boyut1: 0, boyut2: 0, boyut3: 0, boyut4: 0 };
      itemAnswers.forEach((ans) => {
        if (ans.isCorrect && dimScores[ans.dimension] !== undefined) {
          dimScores[ans.dimension] += 1;
        }
      });

      const totalCognitive =
        dimScores.boyut1 + dimScores.boyut2 + dimScores.boyut3 + dimScores.boyut4;
      const avgReactionTimeMs =
        itemAnswers.length > 0
          ? Math.round(
              itemAnswers.reduce((sum, ans) => sum + Number(ans.reaction_time_ms || 0), 0) /
                itemAnswers.length
            )
          : 0;

      const likertSummary = scoreDeprivationLikert(likertAnswers);
      const record = {
        student_code: user.detective_code,
        group_name: user.group_type || role || 'deney',
        grade: Number(user.grade || 7),
        assessment_type: isPost ? 'post' : 'pre',
        dim1_score: dimScores.boyut1,
        dim2_score: dimScores.boyut2,
        dim3_score: dimScores.boyut3,
        dim4_score: dimScores.boyut4,
        total_cognitive_score: totalCognitive,
        avg_reaction_time_ms: avgReactionTimeMs,
        likert_raw_items: likertSummary.rawItems,
        likert_scored_items: likertSummary.scoredItems,
        deprivation_total: likertSummary.total,
        duration_sec: durationSec,
        item_answers: itemAnswers,
        created_at: new Date().toISOString(),
      };

      await savePhase7Assessment(record);

      const profilePatch = {
        modul1: Math.round((dimScores.boyut1 / 3) * 100),
        modul2: Math.round((dimScores.boyut2 / 3) * 100),
        modul3: Math.round((dimScores.boyut3 / 3) * 100),
        modul4: Math.round((dimScores.boyut4 / 3) * 100),
        gorselSuphe: Math.round((dimScores.boyut1 / 3) * 100),
        baglamKontrolu: Math.round((dimScores.boyut2 / 3) * 100),
        ucSaniyeFreni: Math.round((dimScores.boyut3 / 3) * 100),
        kanitUretimi: Math.round((dimScores.boyut4 / 3) * 100),
      };

      if (!isPost) {
        await completeModule('modul-0', 0, null, profilePatch, {
          baseline_profile: profilePatch,
          rank_title: 'Ekran Yolcusu',
        });
      } else {
        await completeModule('son-test', 0, null, profilePatch);
      }

      let preRecord = null;
      if (isPost) {
        const allUserAsm = await getPhase7Assessments(user.detective_code);
        preRecord = [...allUserAsm].reverse().find((r) => r.assessment_type === 'pre') || null;
      }

      const wrongItems = itemAnswers.filter((a) => !a.isCorrect);
      setReportData({
        postRecord: record,
        preRecord,
        wrongItems,
      });
      setStage('report');
    } finally {
      setSaving(false);
    }
  };

  // 1. GİRİŞ EKRANI
  if (stage === 'intro') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 lab-card-shadow space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 text-shield-blue px-3.5 py-1 text-xs font-bold">
              <Compass className="w-4 h-4" />
              {isPost ? 'Faz 7 • M0 Son Test & Gelişim Karnesi' : 'Faz 7 • M0 Ön Test (Körlemeli Başlangıç Ölçümü)'}
            </span>
            <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3 py-1 rounded-xl">
              Dedektif: {user?.detective_code}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              {isPost
                ? 'Son Test: Bilişsel Kalkan ve Göreli Yoksunluk Ölçümü'
                : 'Ön Test: Başlangıç Bilişsel Kalkan ve Göreli Yoksunluk Ölçümü'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {isPost
                ? 'Eğitim ve Dijital Direksiyon yolculuğunun ardından 12 soruluk Bilişsel Kalkan Testi ile 8 maddelik Göreli Yoksunluk Ölçeğini tamamlayarak Ön Test – Son Test gelişim karneni görüntüle.'
                : 'Yolculuğa başlamadan önce 12 görsel/video sorusu ve 8 kısa duygu-tutum cümlesi yanıtlayacaksın. Ön Testte doğru-yanlış açıklaması gösterilmez; amacımız başlangıç haritanı tarafsız ölçmektir.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1">
              <span className="font-mono text-xs font-bold text-shield-blue">BÖLÜM 1 (T01–T12)</span>
              <h2 className="font-display font-bold text-base text-slate-900">
                12 Maddelik Bilişsel Kalkan Testi
              </h2>
              <p className="text-xs text-slate-600">
                4 Boyut × 3 Soru = 12 Puan (Tarih/Coğrafya, Piksel Önyargısı, 3S Video Kancası ve Öz Değer).
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1">
              <span className="font-mono text-xs font-bold text-immune-teal">BÖLÜM 2 (Y1–Y8)</span>
              <h2 className="font-display font-bold text-base text-slate-900">
                8 Maddelik Dijital Göreli Yoksunluk Ölçeği
              </h2>
              <p className="text-xs text-slate-600">
                Ekran vitrinleri karşısındaki kıyaslama duygusunu ölçen 5’li Likert ölçeği (8–40 puan).
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>
              %100 Anonim Kayıt: Test boyunca gerçek ad-soyad veya okul bilgisi istenmez; veriler yalnızca anonim{' '}
              <strong>{user?.detective_code}</strong> koduyla kaydedilir.
            </span>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-7 py-3.5 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
            >
              <Play className="w-4 h-4" />
              {isPost ? 'Son Testi Başlat' : 'Ön Testi Başlat'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. BÖLÜM 1: 12 MADDELİK BİLİŞSEL KALKAN TESTİ
  if (stage === 'cognitive') {
    const progressPct = Math.round(((qIndex + 1) / COGNITIVE_TEST_ITEMS.length) * 100);
    const isVertical = currentItem.aspect === '9/16';

    return (
      <ActivityFullscreenShell
        active={stage === 'cognitive'}
        badge={currentItem.id}
        title={currentItem.dimensionTitle}
        statusText={`Madde ${qIndex + 1}/${COGNITIVE_TEST_ITEMS.length}`}
        resetScrollKey={qIndex}
        normalWrapperClassName="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"
        normalBodyClassName="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lab-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        normalStageWrapperClassName="lg:col-span-5 space-y-3"
        normalControlsWrapperClassName="lg:col-span-7 space-y-5"
        renderNormalHeader={() => (
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="text-shield-blue">Bölüm 1 • {currentItem.dimensionTitle}</span>
              <span className="font-mono text-slate-700">
                Madde {qIndex + 1} / {COGNITIVE_TEST_ITEMS.length} ({currentItem.id})
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-shield-blue transition-all duration-300" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        )}
        renderStage={({ isFullscreen, toggleFullscreen }) =>
          currentItem.mediaType === 'video' ? (
            <DualLayerHookVideo
              itemId={`${mode}-${currentItem.id}`}
              code={currentItem.id}
              title={currentItem.dimensionTitle}
              videoUrl={currentItem.videoUrl}
              posterUrl={currentItem.posterUrl}
              duration={currentItem.duration}
              audioProfile={currentItem.audioProfile}
              kineticCues={currentItem.kineticCues}
              interactive3S={false}
              compact={isFullscreen}
              fullscreenTrigger={
                !isFullscreen ? (
                  <FullscreenTriggerButton isFullscreen={isFullscreen} onClick={toggleFullscreen} />
                ) : null
              }
            />
          ) : (
            <div
              className={`relative rounded-2xl overflow-hidden border bg-slate-900 mx-auto ${
                isFullscreen
                  ? `border-slate-700 ${isVertical ? 'stage-fit-9-16' : 'stage-fit-16-9'}`
                  : `border-slate-200 ${isVertical ? 'max-w-[290px] aspect-[9/16]' : 'aspect-[16/9] w-full'}`
              }`}
            >
              <SmartModuleImage
                src={currentItem.imageUrl}
                alt={currentItem.id}
                title={`${currentItem.id} • ${currentItem.dimensionTitle}`}
                badge={currentItem.id}
                aspect={currentItem.aspect}
                className="w-full h-full object-cover"
              />
              {!isFullscreen && (
                <FullscreenTriggerButton
                  isFullscreen={isFullscreen}
                  onClick={toggleFullscreen}
                  className="absolute top-3 right-3 z-20"
                />
              )}
            </div>
          )
        }
        renderStageFooter={({ isFullscreen }) =>
          currentItem.neutralText || currentItem.scenarioText || currentItem.captionText ? (
            <div className={isFullscreen ? 'shrink-0 space-y-1.5' : 'space-y-2.5 mt-2.5'}>
              {currentItem.neutralText && (
                <div
                  className={
                    isFullscreen
                      ? 'rounded-xl bg-slate-900 border border-blue-500/40 px-3 py-1.5 text-[11px] text-slate-100'
                      : 'rounded-2xl bg-blue-50 border border-blue-200 p-3.5 text-xs sm:text-sm text-slate-900'
                  }
                >
                  <span
                    className={`font-bold text-[10px] uppercase block mb-0.5 ${
                      isFullscreen ? 'text-cyan-300' : 'text-shield-blue'
                    }`}
                  >
                    Sabit Nötr Metin / Etiket
                  </span>
                  “{currentItem.neutralText}”
                </div>
              )}

              {currentItem.scenarioText && (
                <div
                  className={
                    isFullscreen
                      ? 'rounded-xl bg-slate-900 border border-amber-500/40 px-3 py-1.5 text-[11px] text-amber-100'
                      : 'rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950'
                  }
                >
                  <span
                    className={`font-bold text-[10px] uppercase block mb-0.5 ${
                      isFullscreen ? 'text-amber-300' : 'text-amber-800'
                    }`}
                  >
                    Senaryo Metni
                  </span>
                  “{currentItem.scenarioText}”
                </div>
              )}

              {currentItem.captionText && (
                <div
                  className={
                    isFullscreen
                      ? 'rounded-xl bg-slate-900 border border-slate-700 px-3 py-1.5 text-[11px] text-slate-200 text-center'
                      : 'rounded-2xl bg-slate-100 border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 text-center'
                  }
                >
                  Paylaşım Yazısı: “{currentItem.captionText}”
                </div>
              )}
            </div>
          ) : null
        }
        renderControls={({ isFullscreen }) => (
          <div className={isFullscreen ? 'space-y-3' : 'space-y-5'}>
            <h2 className="font-display font-extrabold text-base sm:text-xl text-slate-900 leading-snug">
              {currentItem.question}
            </h2>

            <div className="space-y-2">
              {currentItem.options.map((opt, idx) => {
                const picked = selectedIdx === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left rounded-2xl border p-3.5 text-xs sm:text-sm transition ${
                      picked
                        ? 'border-shield-blue bg-blue-50 text-slate-950 font-semibold ring-2 ring-blue-200'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                disabled={selectedIdx === null}
                onClick={handleNextQuestion}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-shield-blue transition disabled:opacity-40"
              >
                {qIndex + 1 < COGNITIVE_TEST_ITEMS.length ? 'Sonraki Soru' : 'Bölüm 2: Göreli Yoksunluk Ölçeğine Geç'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      />
    );
  }

  // 3. BÖLÜM 2: 8 MADDELİK DİJİTAL GÖRELİ YOKSUNLUK ÖLÇEĞİ
  if (stage === 'likert') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
                Bölüm 2 • Çocuklar İçin Dijital Göreli Yoksunluk Ölçeği
              </span>
              <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                8 Kısa İfadeye Katılım Düzeyini İşaretle
              </h2>
            </div>
            <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3.5 py-2 rounded-xl">
              {likertCount} / {DEPRIVATION_LIKERT_ITEMS.length}
            </span>
          </div>

          <div className="space-y-4">
            {DEPRIVATION_LIKERT_ITEMS.map((item, idx) => (
              <div key={item.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  <span className="font-mono text-shield-blue mr-1.5">{idx + 1}.</span>
                  {item.text}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {DEPRIVATION_LIKERT_OPTIONS.map((opt) => {
                    const picked = likertAnswers[item.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setLikertAnswers((prev) => ({ ...prev, [item.id]: opt.value }))}
                        className={`rounded-xl border px-2.5 py-2 text-center text-[11px] font-semibold transition ${
                          picked
                            ? 'border-immune-teal bg-teal-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-shield-blue'
                        }`}
                      >
                        <span className="font-mono block text-xs font-extrabold">{opt.value}</span>
                        <span>{opt.label}</span>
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
              disabled={likertCount < DEPRIVATION_LIKERT_ITEMS.length || saving}
              onClick={handleSubmitAll}
              className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-7 py-3.5 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4" />
              {saving ? 'Kaydediliyor...' : isPost ? 'Son Testi Tamamla ve Gelişim Karnemi Gör' : 'Ön Testi Güvenle Gönder'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. BİTİM EKRANI
  // 4A. ÖN TEST (KÖRLEME — CEVAP ANAHTARI VEYA PUAN DÖKÜMÜ YOK!)
  if (!isPost) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl bg-white border-2 border-emerald-300 p-8 sm:p-10 text-center space-y-5 lab-card-shadow">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-block rounded-full bg-emerald-100 text-emerald-900 px-3.5 py-1 text-xs font-bold">
            Ön Test Kaydı Tamamlandı • {user?.detective_code}
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Ön Test Yanıtların Güvenle Kaydedildi!
          </h1>
          <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed">
            Tebrikler! Ön Test kaydın güvenli biçimde alındı. Artık Modül 1’den başlayarak Dijital Kalkan yolculuğuna
            geçebilirsin.
          </p>

          {role === 'kontrol' ? (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-xs sm:text-sm text-amber-950 max-w-lg mx-auto space-y-3">
              <p>
                <strong>Kontrol Grubu Bilgilendirmesi:</strong> Bilimsel araştırma takvimi gereği etkileşimli eğitim
                modülleri son test sonrasında bekleme listesi adaletiyle açılacaktır. Bu süreçte Eğitim Merkezini
                inceleyebilirsin.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Link
                  to="/egitim"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-lab-navy text-white px-5 py-2.5 text-xs font-bold"
                >
                  Eğitim Merkezine Git
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/panel"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-xs font-bold"
                >
                  Yolculuk Paneline Dön
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                to="/modul-1"
                className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-7 py-3.5 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                Modül 1: Sentetik Bellek ve Eko-Serap’a Başla
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/panel"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 px-6 py-3.5 text-sm font-semibold hover:bg-slate-50 transition"
              >
                Yolculuk Panelim
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 4B. SON TEST GELİŞİM KARNESİ (4 BOYUT ÖN/SON + GÖRELİ YOKSUNLUK + YANLIŞ AÇIKLAMALARI)
  const pre = reportData?.preRecord;
  const post = reportData?.postRecord;
  const wrongItems = reportData?.wrongItems || [];

  const dimChartData = ASSESSMENT_DIMENSIONS.map((d, idx) => {
    const key = `dim${idx + 1}_score`;
    return {
      boyut: d.shortTitle,
      OnTest: pre ? Number(pre[key] ?? 0) : 0,
      SonTest: post ? Number(post[key] ?? 0) : 0,
    };
  });

  const preCogTotal = pre ? Number(pre.total_cognitive_score ?? 0) : null;
  const postCogTotal = post ? Number(post.total_cognitive_score ?? 0) : 0;
  const preDep = pre ? Number(pre.deprivation_total ?? 0) : null;
  const postDep = post ? Number(post.deprivation_total ?? 0) : 0;
  const depDelta = preDep !== null ? preDep - postDep : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Award className="w-4 h-4" />
            Son Test Tamamlandı • {user?.detective_code}
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Ön Test vs. Son Test Gelişim Karnen
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            4 boyutlu Bilişsel Kalkan performansın ve Göreli Yoksunluk Ölçeğindeki değişim aşağıda özetlenmiştir.
          </p>
        </div>
        <Link
          to="/panel"
          className="inline-flex items-center gap-2 rounded-xl bg-immune-teal hover:bg-teal-600 px-5 py-2.5 text-xs font-bold transition"
        >
          Yolculuk Paneline Dön
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Üst Özet Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
            Bilişsel Kalkan Testi (0–12 Puan)
          </span>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500 block">Son Test Puanı</span>
              <span className="font-mono text-4xl font-extrabold text-slate-900">{postCogTotal} / 12</span>
            </div>
            {preCogTotal !== null && (
              <div className="text-right">
                <span className="text-xs text-slate-500 block">Ön Test Puanı: {preCogTotal} / 12</span>
                <span className="inline-block rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-xs font-mono font-bold mt-1">
                  {postCogTotal - preCogTotal >= 0
                    ? `+${postCogTotal - preCogTotal} puan gelişim`
                    : `${postCogTotal - preCogTotal} puan`}
                </span>
              </div>
            )}
          </div>
          <div className="space-y-2.5 pt-2">
            {ASSESSMENT_DIMENSIONS.map((d, idx) => {
              const key = `dim${idx + 1}_score`;
              const postV = post?.[key] ?? 0;
              const preV = pre ? pre[key] ?? 0 : null;
              return (
                <div key={d.id} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{d.title}</span>
                    <span className="font-mono">
                      {preV !== null ? `Ön: ${preV}/3 → ` : ''}
                      <strong>Son: {postV}/3</strong>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${Math.round((postV / 3) * 100)}%`, backgroundColor: d.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
            Dijital Göreli Yoksunluk Ölçeği (8–40 Puan)
          </span>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500 block">Son Test Yoksunluk Skoru</span>
              <span className="font-mono text-4xl font-extrabold text-slate-900">{postDep} / 40</span>
            </div>
            {preDep !== null && (
              <div className="text-right">
                <span className="text-xs text-slate-500 block">Ön Test Skoru: {preDep} / 40</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-mono font-bold mt-1 ${
                    depDelta > 0 ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <TrendingDown className="w-3.5 h-3.5" />
                  {depDelta > 0 ? `-${depDelta} puan düşüş` : depDelta === 0 ? 'Değişim yok' : `+${Math.abs(depDelta)} puan`}
                </span>
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm text-emerald-950 leading-relaxed">
            {depDelta !== null && depDelta > 0 ? (
              <span>
                <strong>Harika İlerleme!</strong> Göreli Yoksunluk puanındaki <strong>{depDelta} puanlık düşüş</strong>,
                ekran vitrinleri karşısında öz değerinin ve gerçeklik farkındalığının arttığını gösterir.
              </span>
            ) : (
              <span>
                Göreli Yoksunluk ölçeğinde puan ne kadar düşükse, kendini ekran vitrinleriyle kıyaslamama ve öz değer
                farkındalığın o kadar güçlü demektir.
              </span>
            )}
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%" debounce={50}>
              <BarChart data={dimChartData} margin={{ top: 8, right: 12, left: -16, bottom: 6 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="boyut" interval={0} height={38} tick={<DimAxisTick />} />
                <YAxis domain={[0, 3]} ticks={[0, 1, 2, 3]} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                {pre && <Bar dataKey="OnTest" name="Ön Test" fill="#94a3b8" radius={[6, 6, 0, 0]} />}
                <Bar dataKey="SonTest" name="Son Test" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Yanlış Yapılan Maddeler için Kısa Pedagojik Açıklama Açılır Listesi */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
        <button
          type="button"
          onClick={() => setShowWrongDetails((v) => !v)}
          className="w-full flex items-center justify-between text-left"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 block">
              Son Test Pedagojik Geri Bildirim
            </span>
            <h2 className="font-display font-bold text-lg text-slate-900">
              {wrongItems.length === 0
                ? '12 / 12 Tam İsabet! Tüm Maddeler Doğru'
                : `Yanlış Yanıtlanan Maddeler ve Açıklamaları (${wrongItems.length} Madde)`}
            </h2>
          </div>
          {wrongItems.length > 0 &&
            (showWrongDetails ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />)}
        </button>

        {wrongItems.length === 0 ? (
          <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            Harika! Bilişsel Kalkan Testindeki 12 maddenin tamamını doğru çözdün.
          </p>
        ) : (
          showWrongDetails && (
            <div className="space-y-3 pt-2">
              {wrongItems.map((w) => (
                <div key={w.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-shield-blue">{w.id}</span>
                    <span className="text-[11px] font-semibold text-rose-700">Seçimin: {w.selectedLabel}</span>
                  </div>
                  <p className="font-semibold text-slate-900">{w.question}</p>
                  <p className="text-emerald-800">
                    <strong>Doğru Yanıt:</strong> {w.correctLabel}
                  </p>
                  <p className="text-slate-700">{w.explanation}</p>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
