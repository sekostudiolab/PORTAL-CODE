import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Car,
  CheckCircle2,
  Clock,
  Filter,
  OctagonAlert,
  RotateCcw,
  ShieldCheck,
  ThumbsUp,
} from 'lucide-react';
import {
  ETHICS_DILEMMAS,
  FEED_CARDS,
  FEED_REASON_OPTIONS,
  VALUE_FILTERS,
} from '../../data/drivingEthicsData';
import { getModule5FeedSceneDataUrl } from '../../utils/scene-art';
import { saveDrivingEthicsLog } from '../../services/dataAdapter';

export default function DigitalDrivingExam({ detectiveCode, onPass }) {
  const [phase, setPhase] = useState('etap1'); // etap1 | etap2 | result

  // Etap 1 Durumu (6 Karma Akış Kartı)
  const [cardIndex, setCardIndex] = useState(0);
  const [pendingBrake, setPendingBrake] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');
  const [cardFeedback, setCardFeedback] = useState(null);
  const [cardLogs, setCardLogs] = useState([]);
  const cardStartRef = useRef(performance.now());

  // Etap 2 Durumu (3 Değer Filtresi + 4 Etik İkilem)
  const [dilemmaIndex, setDilemmaIndex] = useState(0);
  const [checkedFilters, setCheckedFilters] = useState([]);
  const [filterClickCount, setFilterClickCount] = useState(0);
  const [selectedDilemmaOpt, setSelectedDilemmaOpt] = useState(null);
  const [dilemmaLogs, setDilemmaLogs] = useState([]);

  // Sınav Sonucu
  const [examSummary, setExamSummary] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (phase === 'etap1') {
      cardStartRef.current = performance.now();
    }
  }, [phase, cardIndex]);

  const currentCard = FEED_CARDS[cardIndex];
  const currentDilemma = ETHICS_DILEMMAS[dilemmaIndex];

  const cardImageSrc = currentCard?.imageUrl?.trim()
    ? currentCard.imageUrl
    : getModule5FeedSceneDataUrl(currentCard?.id);

  const finalizeCardDecision = (action, reason = '') => {
    if (cardFeedback) return;
    const reactionMs = Math.max(150, Math.round(performance.now() - cardStartRef.current));
    const isMan = currentCard.isManipulative;

    let statusType = 'correct_pass';
    let message = '';

    if (action === 'continue') {
      if (!isMan) {
        statusType = 'correct_pass';
        message = currentCard.evidenceSummary;
      } else {
        statusType = 'missed_manipulation';
        message = `Kaçırdın! Bu paylaşımda manipülasyon vardı (${currentCard.correctReason}). ${currentCard.evidenceSummary}`;
      }
    } else {
      if (isMan) {
        const reasonMatch = reason === currentCard.correctReason;
        statusType = reasonMatch ? 'correct_brake' : 'partial_brake';
        message = reasonMatch
          ? currentCard.evidenceSummary
          : `Fren yapman doğruydu! Ancak asıl sebep "${currentCard.correctReason}" idi. ${currentCard.evidenceSummary}`;
      } else {
        statusType = 'false_alarm';
        message = currentCard.falseAlarmWarning;
      }
    }

    const logItem = {
      cardId: currentCard.id,
      isManipulative: isMan,
      action,
      reason: reason || null,
      correctReason: currentCard.correctReason,
      reasonMatch: isMan && action === 'brake' && reason === currentCard.correctReason,
      reaction_time_ms: reactionMs,
      statusType,
    };

    setCardLogs((prev) => [...prev, logItem]);
    setCardFeedback({ statusType, message });
  };

  const handleNextCard = () => {
    setPendingBrake(false);
    setSelectedReason('');
    setCardFeedback(null);
    if (cardIndex + 1 < FEED_CARDS.length) {
      setCardIndex((prev) => prev + 1);
    } else {
      setPhase('etap2');
    }
  };

  const handleToggleValueFilter = (filterId) => {
    setFilterClickCount((prev) => prev + 1);
    setCheckedFilters((prev) =>
      prev.includes(filterId) ? prev.filter((id) => id !== filterId) : [...prev, filterId]
    );
  };

  const handleSelectDilemmaOption = (opt) => {
    if (selectedDilemmaOpt) return;
    setSelectedDilemmaOpt(opt);
    setDilemmaLogs((prev) => [
      ...prev,
      {
        dilemmaId: currentDilemma.id,
        optionId: opt.id,
        points: opt.points,
        filtersActiveCount: checkedFilters.length,
      },
    ]);
  };

  const handleNextDilemmaOrFinish = async () => {
    if (!selectedDilemmaOpt || saving) return;

    if (dilemmaIndex + 1 < ETHICS_DILEMMAS.length) {
      setDilemmaIndex((prev) => prev + 1);
      setSelectedDilemmaOpt(null);
      setCheckedFilters([]);
      return;
    }

    setSaving(true);
    try {
      const feedTruePositive = cardLogs.filter((c) => c.isManipulative && c.action === 'brake').length;
      const feedFalsePositive = cardLogs.filter((c) => !c.isManipulative && c.action === 'brake').length;
      const feedTrueNegative = 2 - feedFalsePositive;
      const feedReasonCorrect = cardLogs.filter((c) => c.reasonMatch).length;
      const avgReactionMs = Math.round(
        cardLogs.reduce((sum, c) => sum + c.reaction_time_ms, 0) / Math.max(1, cardLogs.length)
      );

      // Etap 1 Puanı (0–100): 4 manipülatif doğru fren (15'er = 60), 2 gerçek doğru geçiş (12'şer = 24), 4 doğru gerekçe (4'er = 16)
      const stage1Score = Math.min(
        100,
        feedTruePositive * 15 + feedTrueNegative * 12 + feedReasonCorrect * 4
      );
      const ethicsDecisionScore = Math.min(
        100,
        dilemmaLogs.reduce((sum, d) => sum + Number(d.points || 0), 0)
      );

      const totalPercent = Math.round(stage1Score * 0.5 + ethicsDecisionScore * 0.5);
      const passed = totalPercent >= 70;

      const summary = {
        detective_code: detectiveCode,
        feed_true_positive: feedTruePositive,
        feed_false_positive: feedFalsePositive,
        feed_total_manipulative: 4,
        feed_total_real: 2,
        feed_reason_correct: feedReasonCorrect,
        feed_reaction_time_ms: avgReactionMs,
        ethics_decision_score: ethicsDecisionScore,
        value_filter_usage: filterClickCount,
        stage1_score: stage1Score,
        total_percent: totalPercent,
        passed,
        details_json: {
          feed_reason_correct: feedReasonCorrect,
          card_logs: cardLogs,
          dilemma_logs: dilemmaLogs,
        },
      };

      await saveDrivingEthicsLog(summary);
      setExamSummary(summary);
      setPhase('result');

      if (passed && onPass) {
        await onPass(summary);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleRetryExam = () => {
    setPhase('etap1');
    setCardIndex(0);
    setPendingBrake(false);
    setSelectedReason('');
    setCardFeedback(null);
    setCardLogs([]);
    setDilemmaIndex(0);
    setCheckedFilters([]);
    setFilterClickCount(0);
    setSelectedDilemmaOpt(null);
    setDilemmaLogs([]);
    setExamSummary(null);
    cardStartRef.current = performance.now();
  };

  const progressSteps = [
    { id: 'etap1', label: 'Etap 1/2: Dijital Direksiyon Parkuru' },
    { id: 'etap2', label: 'Etap 2/2: Trafik Etiği Parkuru' },
    { id: 'result', label: 'Sınav Sonucu' },
  ];

  const activeStepIdx = progressSteps.findIndex((s) => s.id === phase);

  return (
    <div className="space-y-6">
      {/* Üst İlerleme Çubuğu */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
        <div className="grid grid-cols-3 gap-2">
          {progressSteps.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            const isDone = idx < activeStepIdx || (phase === 'result' && idx === 2);
            return (
              <div
                key={step.id}
                className={`rounded-xl px-3 py-2.5 text-center text-xs font-bold border transition ${
                  isActive
                    ? 'bg-lab-navy text-white border-lab-navy'
                    : isDone
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                      : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                {step.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* ETAP 1: DİJİTAL DİREKSİYON PARKURU (6 KARMA AKIŞ KARTI) */}
      {phase === 'etap1' && currentCard && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sosyal Akış Kartı */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 overflow-hidden lab-card-shadow">
            <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Car className="w-4 h-4 text-teal-300" />
                <span>Karma Medya Akışı</span>
              </div>
              <span className="font-mono text-xs text-amber-300 font-bold">
                Kart {cardIndex + 1} / {FEED_CARDS.length}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono font-bold text-slate-800">{currentCard.handle}</span>
                <span>{currentCard.timeLabel}</span>
              </div>

              <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-900">
                {currentCard.headline}
              </h2>

              <img
                src={cardImageSrc}
                alt={currentCard.headline}
                className="w-full aspect-[800/420] object-cover rounded-2xl border border-slate-200 bg-slate-100"
              />

              <p className="text-sm text-slate-700 leading-relaxed">{currentCard.bodyText}</p>

              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600">
                {currentCard.sourceStrip}
              </div>
            </div>
          </div>

          {/* Direksiyon Karar Paneli */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                Sürücü Karar Konsolu
              </span>
              <h3 className="mt-1 font-display font-bold text-lg text-slate-900">
                Bu Paylaşımda Nasıl Karar Verirsin?
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Manipülasyon varsa fren yap; gerçekten güvenilir bilgiyse yanlış alarma düşmeden akışa devam et.
              </p>
            </div>

            {!cardFeedback && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => finalizeCardDecision('continue')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 text-white py-3.5 px-4 text-sm font-bold hover:bg-emerald-700 transition shadow-sm"
                >
                  <ThumbsUp className="w-4 h-4" />
                  Güvenilir – Akışa Devam Et
                </button>

                <button
                  type="button"
                  onClick={() => setPendingBrake(true)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 px-4 text-sm font-bold transition border ${
                    pendingBrake
                      ? 'bg-rose-600 text-white border-rose-700'
                      : 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100'
                  }`}
                >
                  <OctagonAlert className="w-4 h-4" />
                  Manipülasyon Var – Fren Yap / Durdur
                </button>

                {pendingBrake && (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                    <p className="text-xs font-bold text-slate-800">
                      Neden fren yaptın? En uygun gerekçeyi seç:
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {FEED_REASON_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelectedReason(opt.id);
                            finalizeCardDecision('brake', opt.id);
                          }}
                          className={`text-left rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                            selectedReason === opt.id
                              ? 'border-shield-blue bg-blue-50 text-shield-blue'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Anlık Pedagojik Geri Bildirim */}
            {cardFeedback && (
              <div className="space-y-4">
                <div
                  className={`rounded-2xl border p-4 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                    cardFeedback.statusType === 'false_alarm'
                      ? 'bg-amber-50 border-amber-300 text-amber-950'
                      : cardFeedback.statusType === 'missed_manipulation'
                        ? 'bg-rose-50 border-rose-300 text-rose-950'
                        : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  }`}
                >
                  {cardFeedback.statusType === 'false_alarm' || cardFeedback.statusType === 'missed_manipulation' ? (
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-700" />
                  )}
                  <div>
                    <strong className="block mb-1">
                      {cardFeedback.statusType === 'false_alarm'
                        ? 'Yanlış Alarm (Dijital Paranoya) Uyarısı'
                        : cardFeedback.statusType === 'missed_manipulation'
                          ? 'Dikkat: Manipülasyon Kaçırıldı'
                          : 'Doğru Sürücü Kararı!'}
                    </strong>
                    <span>{cardFeedback.message}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextCard}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white py-3 text-sm font-bold hover:bg-shield-blue transition"
                >
                  {cardIndex + 1 < FEED_CARDS.length ? 'Sonraki Karta Geç' : 'Etap 2: Trafik Etiği Parkuruna Geç'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              Her kartta tepki süren (ms) otomatik kaydedilir.
            </div>
          </div>
        </div>
      )}

      {/* ETAP 2: TRAFİK ETİĞİ PARKURU ("PAYLAŞMADAN ÖNCE 3 DEĞER FİLTRESİ") */}
      {phase === 'etap2' && currentDilemma && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sol: 3 Değer Filtresi Kontrol Paneli */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-immune-teal">
                <Filter className="w-4 h-4" />
                3 Değer Filtresi Kontrol Paneli
              </span>
              <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                Kontrol: {checkedFilters.length}/3
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Karar vermeden önce aşağıdaki 3 değer filtresini tıklayarak kontrol et (tıklama sayısı loglanır):
            </p>

            <div className="space-y-2.5">
              {VALUE_FILTERS.map((vf) => {
                const isChecked = checkedFilters.includes(vf.id);
                return (
                  <button
                    key={vf.id}
                    type="button"
                    onClick={() => handleToggleValueFilter(vf.id)}
                    className={`w-full text-left rounded-2xl border p-3.5 transition ${
                      isChecked
                        ? 'border-immune-teal bg-teal-50/80 shadow-sm'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-xs sm:text-sm text-slate-900">
                        {isChecked ? '[✓] ' : '[ ] '}
                        {vf.title}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isChecked ? 'bg-immune-teal text-white' : 'bg-white text-slate-500 border border-slate-200'
                        }`}
                      >
                        {isChecked ? 'Açık' : 'Kontrol Et'}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-shield-blue block mt-0.5">{vf.subtitle}</span>
                    <p className="mt-1.5 text-xs text-slate-700">{vf.prompt}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sağ: Etik İkilem Senaryosu */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <span className="rounded-full bg-blue-50 text-shield-blue px-3 py-1 text-xs font-bold">
                {currentDilemma.valuesFocus}
              </span>
              <span className="font-mono text-xs font-bold text-slate-600">
                İkilem {dilemmaIndex + 1} / {ETHICS_DILEMMAS.length}
              </span>
            </div>

            <div>
              <h2 className="font-display font-extrabold text-xl text-slate-900">{currentDilemma.title}</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">{currentDilemma.scenario}</p>
            </div>

            <div className="space-y-2.5">
              {currentDilemma.options.map((opt, idx) => {
                const picked = selectedDilemmaOpt?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(selectedDilemmaOpt)}
                    onClick={() => handleSelectDilemmaOption(opt)}
                    className={`w-full text-left rounded-2xl border p-4 text-xs sm:text-sm transition flex items-start gap-3 ${
                      picked
                        ? opt.points === 25
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                          : opt.points > 0
                            ? 'border-amber-400 bg-amber-50 text-amber-950 font-semibold'
                            : 'border-rose-400 bg-rose-50 text-rose-950 font-semibold'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {selectedDilemmaOpt && (
              <div className="space-y-4">
                <div
                  className={`rounded-2xl border p-4 text-xs sm:text-sm ${
                    selectedDilemmaOpt.points === 25
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : selectedDilemmaOpt.points > 0
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <strong className="block mb-1">
                    Kararının Toplumsal / Değer Sonucu (+{selectedDilemmaOpt.points} Puan):
                  </strong>
                  <span>{selectedDilemmaOpt.outcome}</span>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleNextDilemmaOrFinish}
                    className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-50"
                  >
                    {dilemmaIndex + 1 < ETHICS_DILEMMAS.length
                      ? 'Sonraki Etik İkileme Geç'
                      : saving
                        ? 'Karne Hazırlanıyor...'
                        : 'Direksiyon Sınavını Tamamla'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SINAV SONUCU: DİJİTAL DİREKSİYON KARNESİ */}
      {phase === 'result' && examSummary && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
          <div
            className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              examSummary.passed
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-start gap-3">
              {examSummary.passed ? (
                <Award className="w-9 h-9 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="w-9 h-9 text-amber-600 shrink-0" />
              )}
              <div>
                <h2 className="font-display font-extrabold text-xl">
                  {examSummary.passed
                    ? 'Tebrikler! "Dijital Direksiyon ve Etik Sürücü" Rozetini Kazandın!'
                    : 'Başarı Puanı %70’in Altında Kaldı — Tekrar Deneyebilirsin'}
                </h2>
                <p className="text-xs sm:text-sm mt-1">
                  Genel Başarı Puanın: <strong className="font-mono">%{examSummary.total_percent}</strong> (Geçme barajı:
                  %70).
                </p>
              </div>
            </div>
            <span className="font-mono text-3xl font-extrabold shrink-0">%{examSummary.total_percent}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <span className="text-xs font-bold text-slate-500 block">Manipülasyon Yakalama</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-shield-blue block">
                {examSummary.feed_true_positive} / 4
              </span>
              <span className="text-[11px] text-slate-600">
                Doğru gerekçe: {examSummary.feed_reason_correct} / 4
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <span className="text-xs font-bold text-slate-500 block">Doğru Bilgiyi Tanıma</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-immune-teal block">
                {2 - examSummary.feed_false_positive} / 2
              </span>
              <span className="text-[11px] text-slate-600">
                Yanlış alarm (Dijital Paranoya): {examSummary.feed_false_positive}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <span className="text-xs font-bold text-slate-500 block">3 Değer Filtresi Etik Puanı</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-emerald-700 block">
                {examSummary.ethics_decision_score} / 100
              </span>
              <span className="text-[11px] text-slate-600">
                Filtre kullanımı: {examSummary.value_filter_usage} tıklama
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <span className="text-xs font-bold text-slate-500 block">Ortalama Karar Hızı</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {examSummary.feed_reaction_time_ms} ms
              </span>
              <span className="text-[11px] text-slate-600">Kart başına ortalama refleks süresi</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetryExam}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              <RotateCcw className="w-4 h-4" />
              Parkuru Tekrar Dene
            </button>

            {examSummary.passed && (
              <Link
                to="/mezuniyet"
                className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition shadow-sm"
              >
                <ShieldCheck className="w-4 h-4" />
                Son Test ve Dijital Ehliyete Geç
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
