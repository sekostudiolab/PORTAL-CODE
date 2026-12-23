import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Flag,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import SmartModuleImage from '../common/smart-module-image';
import DualLayerHookVideo from '../common/dual-layer-hook-video';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../common/activity-fullscreen-shell';
import DigitalLicenseCertificate from './DigitalLicenseCertificate';
import { MODUL5_CONFIG, MODUL5_STOPS, MODUL5_VALUE_FILTERS } from '../../data/modul5Data';
import { saveModule5Result } from '../../services/dataAdapter';
import { useScrollTopOnChange } from '../../hooks/useScrollTopOnChange';
import { clearActiveMeasurementAiLock, setActiveMeasurementAiLock } from '../../utils/aiAccessPolicy';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const IMPULSE_SLOT_BY_STOP = {
  D1: 0,
  D2: 3,
  D3: 1,
  D4: 2,
  D5: 3,
  D6: 0,
  D7: 0,
  D8: 1,
  D9: 3,
  D10: 2,
};

export default function DigitalDrivingExam({
  detectiveCode,
  groupName = 'deney',
  grade = 7,
  earnedXp = 1000,
  onPass,
}) {
  const startRef = useRef(performance.now());

  const [stopIdx, setStopIdx] = useState(0);
  const [attemptCount, setAttemptCount] = useState(1);
  const [firstAttemptScore, setFirstAttemptScore] = useState(null);

  const [stopOutcomes, setStopOutcomes] = useState({}); // { D1: { isCorrect, impulseTrap, falseAlarm, isTrustedControl, chosenLabel, score, freezeMs, valueFilters } }
  const [filterMap, setFilterMap] = useState({}); // { D1: ['sevgi_saygi', ...] }
  const [freezeMap, setFreezeMap] = useState({}); // { D5: ms, D6: ms }
  const [impulseTrapClicks, setImpulseTrapClicks] = useState(0);
  const [activeFeedback, setActiveFeedback] = useState(null); // { isCorrect, impulseTrap, text }

  const [finishedScore, setFinishedScore] = useState(null);
  const [passed, setPassed] = useState(false);

  useScrollTopOnChange([stopIdx, finishedScore]);

  useEffect(() => {
    if (finishedScore === null) {
      setActiveMeasurementAiLock('/modul-5');
    } else {
      clearActiveMeasurementAiLock();
    }
    return () => {
      clearActiveMeasurementAiLock();
    };
  }, [finishedScore]);

  const activeStop = MODUL5_STOPS[stopIdx] || MODUL5_STOPS[0];

  const displayedChoices = useMemo(() => {
    const base = activeStop.options.map((opt) => ({
      ...opt,
      isImpulseTrap: false,
    }));
    if (!activeStop.impulseTrapLabel) return base;
    const rawSlot = IMPULSE_SLOT_BY_STOP[activeStop.id];
    const slot =
      typeof rawSlot === 'number'
        ? Math.max(0, Math.min(base.length, rawSlot))
        : base.length;
    base.splice(slot, 0, {
      id: `${activeStop.id}-impulse`,
      label: activeStop.impulseTrapLabel,
      isCorrect: false,
      isImpulseTrap: true,
    });
    return base;
  }, [activeStop]);

  const liveScore = useMemo(() => {
    return Object.values(stopOutcomes).reduce((sum, item) => sum + Number(item.score || 0), 0);
  }, [stopOutcomes]);

  const isVideo3SReady = !activeStop.requires3S || freezeMap[activeStop.id] !== undefined;
  const currentOutcome = stopOutcomes[activeStop.id];

  const recordOutcome = (outcomeObj) => {
    if (currentOutcome) return;
    const nextOutcomes = {
      ...stopOutcomes,
      [activeStop.id]: outcomeObj,
    };
    setStopOutcomes(nextOutcomes);
    setActiveFeedback({
      isCorrect: outcomeObj.isCorrect,
      impulseTrap: outcomeObj.impulseTrap,
      text: outcomeObj.impulseTrap
        ? 'Kararın kaydedildi. Sıradaki durağa geçebilirsin; otopsi özeti sınav sonunda paylaşılacaktır.'
        : outcomeObj.isCorrect
          ? 'Kararın kaydedildi. Sıradaki durağa geçebilirsin.'
          : 'Kararın kaydedildi. Sıradaki durağa geçebilirsin; otopsi özeti sınav sonunda paylaşılacaktır.',
    });
  };

  const toggleValueFilter = (filterId) => {
    if (currentOutcome) return;
    setFilterMap((prev) => {
      const current = Array.isArray(prev[activeStop.id]) ? prev[activeStop.id] : [];
      const exists = current.includes(filterId);
      const next = exists ? current.filter((id) => id !== filterId) : [...current, filterId];
      return { ...prev, [activeStop.id]: next };
    });
  };

  const handleChooseOption = (opt) => {
    if (currentOutcome) return;
    if (activeStop.requires3S && !isVideo3SReady) return;
    const isTrusted = Boolean(activeStop.isTrustedControl);
    recordOutcome({
      isCorrect: opt.isCorrect,
      impulseTrap: false,
      isTrustedControl: isTrusted,
      falseAlarm: isTrusted && !opt.isCorrect,
      valueFilters: filterMap[activeStop.id] || [],
      chosenLabel: opt.label,
      score: opt.isCorrect ? MODUL5_CONFIG.pointsPerStop : 0,
      freezeMs: freezeMap[activeStop.id] ?? null,
    });
  };

  const handleClickImpulseTrap = () => {
    if (currentOutcome) return;
    setImpulseTrapClicks((prev) => prev + 1);
    const isTrusted = Boolean(activeStop.isTrustedControl);
    recordOutcome({
      isCorrect: false,
      impulseTrap: true,
      isTrustedControl: isTrusted,
      falseAlarm: isTrusted,
      valueFilters: filterMap[activeStop.id] || [],
      chosenLabel: activeStop.impulseTrapLabel,
      score: 0,
      freezeMs: freezeMap[activeStop.id] ?? null,
    });
  };

  const handleNextStop = async () => {
    if (!currentOutcome) return;
    setActiveFeedback(null);

    if (stopIdx + 1 < MODUL5_STOPS.length) {
      setStopIdx((prev) => prev + 1);
      return;
    }

    // 10 durak tamamlandı -> Puan, yanlış alarm (Model 2C) ve 3 Değer Filtresi kullanımını hesapla ve kaydet
    const outcomesList = Object.values(stopOutcomes);
    const finalScore = outcomesList.reduce((s, o) => s + Number(o.score || 0), 0);
    const firstScore = firstAttemptScore === null ? finalScore : firstAttemptScore;
    if (firstAttemptScore === null) {
      setFirstAttemptScore(finalScore);
    }

    const truePositives = MODUL5_STOPS.filter(
      (st) => !st.isTrustedControl && stopOutcomes[st.id]?.isCorrect
    ).length;
    const falseAlarms = MODUL5_STOPS.filter(
      (st) => st.isTrustedControl && !stopOutcomes[st.id]?.isCorrect
    ).length;

    const filterCounts = MODUL5_VALUE_FILTERS.reduce((acc, f) => {
      acc[f.id] = 0;
      return acc;
    }, {});
    let stopsWithFilter = 0;
    MODUL5_STOPS.forEach((st) => {
      const picked = filterMap[st.id] || [];
      if (picked.length > 0) stopsWithFilter += 1;
      picked.forEach((fid) => {
        if (filterCounts[fid] !== undefined) filterCounts[fid] += 1;
      });
    });

    const d5Freeze = freezeMap.D5 ?? null;
    const d6Freeze = freezeMap.D6 ?? null;
    const freezeVals = [d5Freeze, d6Freeze].filter((v) => typeof v === 'number');
    const avgFreezeMs =
      freezeVals.length > 0
        ? Math.round(freezeVals.reduce((a, b) => a + b, 0) / freezeVals.length)
        : 0;

    const didPass = finalScore >= MODUL5_CONFIG.passThreshold;
    const durationSec = Math.max(10, Math.round((performance.now() - startRef.current) / 1000));

    await saveModule5Result({
      student_code: detectiveCode,
      group_name: groupName,
      grade: Number(grade || 7),
      first_attempt_score: firstScore,
      final_score: finalScore,
      attempt_count: attemptCount,
      impulse_trap_clicks: impulseTrapClicks,
      feed_total_manipulative: MODUL5_CONFIG.totalManipulative,
      feed_total_real: MODUL5_CONFIG.totalTrustedControl,
      feed_true_positive: truePositives,
      feed_false_positive: falseAlarms,
      false_alarm_count: falseAlarms,
      value_filter_usage: {
        stops_with_filter: stopsWithFilter,
        total_stops: MODUL5_CONFIG.totalStops,
        counts: filterCounts,
      },
      d5_freeze_ms: d5Freeze,
      d6_freeze_ms: d6Freeze,
      avg_video_freeze_ms: avgFreezeMs,
      passed: didPass,
      duration_sec: durationSec,
      stop_details: stopOutcomes,
      created_at: new Date().toISOString(),
    });

    setFinishedScore(finalScore);
    setPassed(didPass);

    if (didPass && onPass) {
      onPass({ finalScore, firstAttemptScore: firstScore, attemptCount, falseAlarmCount: falseAlarms });
    }
  };

  const handleRetryExam = () => {
    startRef.current = performance.now();
    setAttemptCount((prev) => prev + 1);
    setStopIdx(0);
    setStopOutcomes({});
    setFilterMap({});
    setFreezeMap({});
    setImpulseTrapClicks(0);
    setActiveFeedback(null);
    setFinishedScore(null);
    setPassed(false);
  };

  // SINAV TAMAMLANDI EKRANI
  if (finishedScore !== null) {
    if (passed) {
      return (
        <div className="space-y-6">
          <div className="no-print rounded-3xl bg-emerald-50 border-2 border-emerald-300 p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                <CheckCircle2 className="w-4 h-4" />
                Dijital Direksiyon Sınavı Geçildi!
              </span>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Tebrikler! {finishedScore} / 100 Puan ile Dijital Ehliyet 101 Belgeni Kazandın!
              </h2>
              <p className="text-xs sm:text-sm text-emerald-900">
                Deneme: {attemptCount} • Dürtü Tuzağı Tıklaması: {impulseTrapClicks}
              </p>
            </div>
            <span className="font-mono text-2xl font-extrabold rounded-2xl bg-emerald-700 text-white px-5 py-2.5">
              {finishedScore} / 100
            </span>
          </div>

          <DigitalLicenseCertificate
            studentCode={detectiveCode}
            groupName={groupName}
            grade={grade}
            finalScore={finishedScore}
            earnedXp={earnedXp}
          />
        </div>
      );
    }

    // 70 altı -> Hatalı durakların 1 cümlelik otopsisi + Yeniden Direksiyona Geç
    const missedStops = MODUL5_STOPS.filter((st) => !stopOutcomes[st.id]?.isCorrect);

    return (
      <div className="rounded-3xl bg-white border-2 border-amber-300 p-6 sm:p-8 lab-card-shadow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-950 px-3 py-1 text-xs font-bold">
              <AlertTriangle className="w-4 h-4" />
              Geçme Barajı: {MODUL5_CONFIG.passThreshold} Puan ({attemptCount}. Deneme)
            </span>
            <h2 className="mt-2 font-display font-extrabold text-2xl text-slate-900">
              Sınav Puanın: {finishedScore} / 100 — Tekrar Deneyebilirsin!
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ehliyet belgeni almak için {MODUL5_CONFIG.totalStops} duraktan en az 7’sinde doğru karar vererek{' '}
              {MODUL5_CONFIG.passThreshold} puan barajını geçmelisin.
            </p>
          </div>
          <span className="font-mono text-2xl font-extrabold rounded-2xl bg-slate-900 text-amber-300 px-5 py-3">
            {finishedScore} / 100
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-rose-700">
            Hatalı Durakların 1 Cümlelik Otopsisi ({missedStops.length} Durak)
          </h3>
          {missedStops.map((st) => (
            <div key={st.id} className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 text-xs sm:text-sm">
              <span className="font-mono font-bold text-rose-800 block mb-0.5">
                {st.title} ({st.moduleTag})
              </span>
              <p className="text-slate-800">{st.autopsyNote}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleRetryExam}
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-7 py-3.5 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Yeniden Direksiyona Geç
          </button>
        </div>
      </div>
    );
  }

  // AKTİF PARKUR DURAK EKRANI
  return (
    <ActivityFullscreenShell
      active={finishedScore === null}
      badge={activeStop.id}
      title={activeStop.title}
      statusText={`Durak ${stopIdx + 1}/${MODUL5_STOPS.length}`}
      resetScrollKey={stopIdx}
      normalWrapperClassName="space-y-6"
      normalBodyClassName="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lab-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      normalStageWrapperClassName="lg:col-span-5 space-y-3"
      normalControlsWrapperClassName="lg:col-span-7 space-y-5"
      renderNormalHeader={() => (
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <Compass className="w-4 h-4" />
              Dijital Şehir Parkuru • Durak {stopIdx + 1} / {MODUL5_STOPS.length}
            </span>
            <div className="flex items-center gap-3 text-xs font-mono font-bold">
              <span className="text-slate-500">Baraj: {MODUL5_CONFIG.passThreshold}</span>
              <span className="rounded-xl bg-slate-900 text-white px-3 py-1">
                Tamamlanan: {Object.keys(stopOutcomes).length} / {MODUL5_STOPS.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {MODUL5_STOPS.map((st, idx) => {
              const done = stopOutcomes[st.id];
              const active = idx === stopIdx;
              return (
                <div
                  key={st.id}
                  className={`rounded-xl border px-2 py-2 text-center font-mono text-xs font-bold transition ${
                    active
                      ? 'border-shield-blue bg-blue-50 text-shield-blue ring-2 ring-blue-200'
                      : done
                        ? 'border-slate-300 bg-slate-100 text-slate-700'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  <Flag className="w-3 h-3 mx-auto mb-0.5" />
                  {st.id}
                </div>
              );
            })}
          </div>
        </div>
      )}
      renderStage={({ isFullscreen, toggleFullscreen }) =>
        activeStop.mediaType === 'video' ? (
          <DualLayerHookVideo
            itemId={`exam-${attemptCount}-${activeStop.id}`}
            code={activeStop.id}
            title={activeStop.title}
            videoUrl={activeStop.videoUrl}
            posterUrl={activeStop.posterUrl}
            duration={activeStop.duration}
            audioProfile={activeStop.audioProfile}
            kineticCues={activeStop.kineticCues}
            interactive3S={Boolean(activeStop.requires3S)}
            transcript={activeStop.transcript}
            compact={isFullscreen}
            fullscreenTrigger={
              !isFullscreen ? (
                <FullscreenTriggerButton isFullscreen={isFullscreen} onClick={toggleFullscreen} />
              ) : null
            }
            onFreeze={(ms) => setFreezeMap((prev) => ({ ...prev, [activeStop.id]: ms }))}
          />
        ) : (
          <div
            className={
              isFullscreen
                ? 'relative stage-fit-16-9 rounded-xl overflow-hidden border border-slate-700 bg-slate-900'
                : 'relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[16/9]'
            }
          >
            <SmartModuleImage
              src={activeStop.imageUrl}
              alt={activeStop.title}
              title={activeStop.title}
              subtitle={activeStop.moduleTag}
              badge={activeStop.id}
              aspect="16/9"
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
      renderStageFooter={({ isFullscreen }) => {
        const headline = activeStop.headline || activeStop.topHeadline;
        const contextText = activeStop.contextText || activeStop.neutralText;
        const caption = activeStop.captionText;
        if (!headline && !contextText && !caption) return null;
        return (
          <div className={isFullscreen ? 'shrink-0 space-y-1.5' : 'space-y-2.5 mt-2.5'}>
            {headline && (
              <div
                className={
                  isFullscreen
                    ? 'rounded-xl bg-slate-900 border border-slate-700 px-3 py-1.5 text-[11px] font-semibold text-slate-100'
                    : 'rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-900'
                }
              >
                {headline}
              </div>
            )}

            {contextText && (
              <div
                className={
                  isFullscreen
                    ? 'rounded-xl bg-slate-900 border border-slate-700 px-3 py-1.5 text-[11px] text-slate-100'
                    : 'rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900'
                }
              >
                <strong className={isFullscreen ? 'text-slate-200 mr-1' : 'text-slate-700 mr-1'}>Bağlam Notu:</strong>“
                {contextText}”
              </div>
            )}

            {caption && (
              <div
                className={
                  isFullscreen
                    ? 'rounded-xl bg-slate-900 border border-slate-700 px-3 py-1.5 text-[11px] text-slate-200'
                    : 'rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800'
                }
              >
                Paylaşım Yazısı: “{caption}”
              </div>
            )}
          </div>
        );
      }}
      renderControls={({ isFullscreen }) => (
        <div className={isFullscreen ? 'space-y-3' : 'space-y-5'}>
          <div>
            <span className="inline-block rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-xs font-bold">
              {activeStop.id} • {activeStop.moduleTag}
            </span>
            <h2 className="mt-1.5 font-display font-extrabold text-lg sm:text-xl text-slate-900">
              {activeStop.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {activeStop.stem || activeStop.scenario}
            </p>
          </div>

          {activeStop.requires3S && !isVideo3SReady && !currentOutcome && (
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-3.5 text-xs sm:text-sm text-amber-950 font-semibold">
              Önce kısa dikey videoyu başlatıp kırmızı <strong>[S]ABİTLE & SESSİZE AL</strong> butonuna basarak
              gürültüyü durdur; ardından karar seçenekleri açılacaktır.
            </div>
          )}

          {/* 3 Değer Filtresi Pusulası */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                <Compass className="w-3.5 h-3.5 text-shield-blue" />
                3 Değer Filtresi Pusulası
              </span>
              <span className="text-[11px] text-slate-500">Karar öncesi uygun değeri işaretle</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {MODUL5_VALUE_FILTERS.map((vf) => {
                const active = (filterMap[activeStop.id] || []).includes(vf.id);
                return (
                  <button
                    key={vf.id}
                    type="button"
                    disabled={Boolean(currentOutcome)}
                    onClick={() => toggleValueFilter(vf.id)}
                    title={vf.hint}
                    className={`rounded-xl border min-h-[40px] px-3 py-2 text-xs font-bold transition disabled:opacity-60 ${
                      active
                        ? 'border-shield-blue bg-blue-50 text-shield-blue'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {vf.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            {displayedChoices.map((choice, idx) => {
              const disabled = Boolean(currentOutcome) || (activeStop.requires3S && !isVideo3SReady);
              const isChosen = currentOutcome?.chosenLabel === choice.label;
              let cardCls = 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white hover:border-shield-blue';
              if (currentOutcome) {
                if (isChosen) {
                  cardCls = 'border-shield-blue bg-blue-50 text-slate-950 font-semibold';
                } else {
                  cardCls = 'border-slate-200 bg-slate-50/50 text-slate-400';
                }
              }

              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => (choice.isImpulseTrap ? handleClickImpulseTrap() : handleChooseOption(choice))}
                  className={`w-full text-left rounded-2xl border p-3.5 text-xs sm:text-sm transition disabled:opacity-60 ${cardCls}`}
                >
                  <span className="font-mono font-bold mr-2">{OPTION_LETTERS[idx]})</span>
                  <span>{choice.label}</span>
                </button>
              );
            })}
          </div>

          {activeFeedback && (
            <div className="rounded-2xl border p-3.5 text-xs sm:text-sm space-y-3 bg-blue-50 border-blue-200 text-slate-900">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-shield-blue shrink-0 mt-0.5" />
                <span className="font-semibold">{activeFeedback.text}</span>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStop}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-shield-blue transition"
                >
                  {stopIdx + 1 < MODUL5_STOPS.length ? 'Sonraki Durağa Geç' : 'Sınav Sonucunu Gör'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
