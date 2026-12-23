import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Glasses,
  Globe,
  History,
  Lock,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import SmartModuleImage from '../components/common/smart-module-image';
import Web2EmbedCard from '../components/common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../components/common/activity-fullscreen-shell';
import { DefenseGearIcon } from '../components/common/student-character-card';
import EvidenceMagnifier from '../components/modul1/evidence-magnifier';
import { getDefenseGearForModule } from '../data/character-gear-data';
import {
  MODUL1_BANNER,
  MODUL1_CLOSING,
  MODUL1_GEOGRAPHY_CASES,
  MODUL1_GLASSES_SLIDES,
  MODUL1_HISTORY_CASES,
  MODUL1_WARMUP,
} from '../data/modul1Data';
import { saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';
import { useScrollTopOnChange } from '../hooks/useScrollTopOnChange';
import { clearActiveMeasurementAiLock } from '../utils/aiAccessPolicy';

const STEP_ITEMS = [
  { id: 1, title: 'Etkinlik 1.1', subtitle: 'Isınma ve Dedektif Gözlüğü' },
  { id: 2, title: 'Etkinlik 1.2', subtitle: 'Sentetik Bellek (4 Tarih Vakası)' },
  { id: 3, title: 'Etkinlik 1.3', subtitle: 'Eko-Serap (4 Coğrafya Vakası)' },
  { id: 4, title: 'Etkinlik 1.4', subtitle: 'Kapanış Oyunu ve Rozet' },
];

function Module1Content() {
  const { user, role, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-1');
  useEffect(() => {
    clearActiveMeasurementAiLock();
  }, []);
  const isPrivileged =
    role === 'admin' || role === 'jury_demo' || role === 'demo' || user?.group_type === 'demo';

  const [step, setStep] = useState(1);

  // Etkinlik 1.1 State
  const warmupStartRef = useRef(performance.now());
  const [countdown, setCountdown] = useState(MODUL1_WARMUP.countdownSeconds);
  const [warmupChoice, setWarmupChoice] = useState(null); // kare_a | kare_b
  const [viewedSlides, setViewedSlides] = useState([0]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  // Etkinlik 1.2 & 1.3 State
  const [historyIdx, setHistoryIdx] = useState(0);
  const [geoIdx, setGeoIdx] = useState(0);
  const [completedCases, setCompletedCases] = useState({}); // { m1_t1: true, ... }

  useScrollTopOnChange([step, historyIdx, geoIdx]);

  // Etkinlik 1.4 State
  const [dragCardId, setDragCardId] = useState(null);
  const [selectedCardId, setSelectedCardId] = useState(MODUL1_CLOSING.classificationCards[0].id);
  const [placedCards, setPlacedCards] = useState({}); // { K1: { boxId, correct, feedback } }
  const [classificationAttempts, setClassificationAttempts] = useState(0);
  const [classNotice, setClassNotice] = useState('');
  const [selectedValues, setSelectedValues] = useState([]);
  const [valueWarning, setValueWarning] = useState('');
  const [reflectionText, setReflectionText] = useState('');
  const [closingCompleted, setClosingCompleted] = useState(false);

  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-1') : false
  );

  useEffect(() => {
    if (step !== 1 || warmupChoice) return undefined;
    warmupStartRef.current = performance.now();
    setCountdown(MODUL1_WARMUP.countdownSeconds);
    const timer = window.setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, warmupChoice]);

  const historyCompletedCount = useMemo(
    () => MODUL1_HISTORY_CASES.filter((c) => completedCases[c.id]).length,
    [completedCases]
  );
  const geoCompletedCount = useMemo(
    () => MODUL1_GEOGRAPHY_CASES.filter((c) => completedCases[c.id]).length,
    [completedCases]
  );
  const totalEvidenceCount = (historyCompletedCount + geoCompletedCount) * 3;

  const canAccessStep = (targetStep) => {
    if (isPrivileged || moduleAwarded) return true;
    if (targetStep === 1) return true;
    if (targetStep === 2) return Boolean(warmupChoice);
    if (targetStep === 3) return historyCompletedCount >= MODUL1_HISTORY_CASES.length;
    if (targetStep === 4) return geoCompletedCount >= MODUL1_GEOGRAPHY_CASES.length;
    return false;
  };

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 1 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-0"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 0 Başlangıç Ölçümüne Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleWarmupPick = async (frame) => {
    if (warmupChoice) return;
    const ms = Math.max(150, Math.round(performance.now() - warmupStartRef.current));
    setWarmupChoice(frame.id);
    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-1',
      module_no: 1,
      item_id: 'm1_warmup',
      interaction_type: 'modul1_warmup',
      score: frame.isTrap ? 0 : 1,
      payload: {
        chosen_frame: frame.id,
        fooled_in_warmup: frame.isTrap,
        decision_ms: ms,
      },
    });
  };

  const handleSelectSlide = (idx) => {
    setActiveSlideIdx(idx);
    setViewedSlides((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleMarkCaseCompleted = (caseId) => {
    setCompletedCases((prev) => ({ ...prev, [caseId]: true }));
  };

  const handlePlaceCardInBox = (cardId, boxId) => {
    const card = MODUL1_CLOSING.classificationCards.find((c) => c.id === cardId);
    if (!card || placedCards[card.id]?.correct) return;

    setClassificationAttempts((prev) => prev + 1);
    const isCorrect = card.correctBox === boxId;

    if (isCorrect) {
      setPlacedCards((prev) => ({
        ...prev,
        [card.id]: { boxId, correct: true, feedback: card.feedback },
      }));
      setClassNotice(`Doğru Kutu! ${card.feedback}`);
      const nextUnplaced = MODUL1_CLOSING.classificationCards.find(
        (c) => c.id !== card.id && !placedCards[c.id]?.correct
      );
      if (nextUnplaced) setSelectedCardId(nextUnplaced.id);
    } else {
      setClassNotice('Bu kanıt o kutuya ait değil; Zaman, İklim veya Fizik ipucuna tekrar bak!');
    }
  };

  const correctClassCount = Object.values(placedCards).filter((p) => p.correct).length;
  const allClassified = correctClassCount >= MODUL1_CLOSING.classificationCards.length;

  const handleToggleValueOption = (opt) => {
    if (!opt.isCorrect) {
      setValueWarning(opt.warning || 'Hatırla! Güzel görünmesi doğru olduğu anlamına gelmez.');
      return;
    }
    setValueWarning('');
    setSelectedValues((prev) => (prev.includes(opt.id) ? prev.filter((i) => i !== opt.id) : [...prev, opt.id]));
  };

  const valuesValid = selectedValues.length === 2;
  const reflectionValid = reflectionText.trim().length >= 10;

  const handleFinishModule1 = async () => {
    if (!allClassified || !valuesValid || !reflectionValid || closingCompleted) return;
    setClosingCompleted(true);

    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-1',
      module_no: 1,
      item_id: 'm1_closing',
      interaction_type: 'modul1_closing',
      score: correctClassCount,
      payload: {
        classification_score: correctClassCount,
        classification_attempts: classificationAttempts,
        selected_values: selectedValues,
        reflection_text: reflectionText.trim(),
      },
    });

    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule(
        'modul-1',
        MODUL1_CLOSING.celebration.xp,
        'kanit-gozu',
        { modul1: 92, gorselSuphe: 92 },
        { rank_title: MODUL1_CLOSING.celebration.rankTitle }
      );
    }
  };

  const activeHistoryCase = MODUL1_HISTORY_CASES[historyIdx] || MODUL1_HISTORY_CASES[0];
  const activeGeoCase = MODUL1_GEOGRAPHY_CASES[geoIdx] || MODUL1_GEOGRAPHY_CASES[0];
  const activeSlide = MODUL1_GLASSES_SLIDES[activeSlideIdx] || MODUL1_GLASSES_SLIDES[0];
  const unlockedGear = getDefenseGearForModule('modul-1');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 16:9 Kapak Banner */}
      <div className="rounded-3xl bg-lab-navy text-white overflow-hidden lab-card-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-auto bg-slate-900">
            <SmartModuleImage
              src={MODUL1_BANNER.imageUrl}
              alt={MODUL1_BANNER.title}
              title="Modül 1: Sentetik Bellek & Eko-Serap"
              subtitle="8 Vaka • 24 Gizli Kanıt"
              badge="MODÜL 1 LABORATUVARI"
              variant="banner"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
                <Compass className="w-4 h-4" />
                Modül 1 • Algoritmik Göz Kamaşması Büyüteci
              </span>
              <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">{MODUL1_BANNER.title}</h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{MODUL1_BANNER.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Bulunan Kanıt</span>
                <span className="font-mono font-bold text-amber-300 text-sm">{totalEvidenceCount} / 24</span>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Tamamlanan Vaka</span>
                <span className="font-mono font-bold text-teal-300 text-sm">
                  {historyCompletedCount + geoCompletedCount} / 8
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Aşamalı Stepper */}
      <div className="rounded-2xl bg-white border border-slate-200 p-3 shadow-sm">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {STEP_ITEMS.map((item) => {
            const unlocked = canAccessStep(item.id);
            const active = step === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                onClick={() => setStep(item.id)}
                className={`text-left rounded-xl border px-3.5 py-2.5 transition ${
                  active
                    ? 'bg-lab-navy text-white border-lab-navy'
                    : unlocked
                      ? 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                      : 'bg-slate-100 text-slate-400 border-slate-200 opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                  <span>{item.title}</span>
                  {!unlocked && <Lock className="w-3 h-3" />}
                </div>
                <span className="text-xs font-bold block mt-0.5">{item.subtitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ETKİNLİK 1.1 — ISINMA VE DEDEKTİF GÖZLÜĞÜ */}
      {step === 1 && (
        <div className="space-y-8">
          {/* Bölüm A: İki Kare, Bir Tuzak */}
          <ActivityFullscreenShell
            badge="1.1A"
            title="İki Kare, Bir Tuzak"
            statusText={warmupChoice ? 'Seçildi' : `${countdown}s`}
            resetScrollKey={warmupChoice}
            normalWrapperClassName="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5"
            normalBodyClassName="space-y-5"
            renderNormalHeader={({ isFullscreen, toggleFullscreen }) => (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                      Bölüm A • Mini Deney: "İki Kare, Bir Tuzak"
                    </span>
                    <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                      İlk 5 Saniyede Hangisini Beğenip Paylaşırdın?
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="rounded-xl bg-slate-900 text-white px-4 py-2 min-h-[44px] text-xs font-mono font-bold flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-300" />
                      {warmupChoice ? 'Seçim Kaydedildi' : `5 Sn Sayaç: ${countdown}s`}
                    </div>
                    {!isFullscreen && (
                      <FullscreenTriggerButton
                        isFullscreen={isFullscreen}
                        onClick={toggleFullscreen}
                      />
                    )}
                  </div>
                </div>

                {/* 5 Saniyelik Geri Sayım Çubuğu */}
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-glare-amber transition-all duration-700"
                    style={{
                      width: `${warmupChoice ? 100 : (countdown / MODUL1_WARMUP.countdownSeconds) * 100}%`,
                    }}
                  />
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{MODUL1_WARMUP.instruction}</p>
              </div>
            )}
            renderStage={({ isFullscreen }) => (
              <div className={`relative w-full ${isFullscreen ? 'h-full flex items-center justify-center' : ''}`}>
                <div
                  className={`grid w-full ${
                    isFullscreen ? 'grid-cols-2 gap-3 max-w-4xl' : 'grid-cols-1 md:grid-cols-2 gap-5'
                  }`}
                >
                  {[MODUL1_WARMUP.frameA, MODUL1_WARMUP.frameB].map((frame) => {
                    const picked = warmupChoice === frame.id;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        disabled={Boolean(warmupChoice)}
                        onClick={() => handleWarmupPick(frame)}
                        className={`text-left rounded-2xl border-2 overflow-hidden transition bg-white ${
                          picked
                            ? frame.isTrap
                              ? 'border-amber-500 ring-2 ring-amber-200'
                              : 'border-emerald-500 ring-2 ring-emerald-200'
                            : 'border-slate-200 hover:border-shield-blue'
                        }`}
                      >
                        <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                          <SmartModuleImage
                            src={frame.imageUrl}
                            alt={frame.label}
                            title={frame.label}
                            subtitle="Abant Gölü Karşılaştırması"
                            badge={frame.id === 'kare_a' ? 'KARE A' : 'KARE B'}
                            variant={frame.isTrap ? 'warmup-trap' : 'warmup-natural'}
                            aspect="16/10"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className={`${isFullscreen ? 'p-2.5' : 'p-4'} bg-white flex items-center justify-between gap-2`}>
                          <span className="font-display font-bold text-xs sm:text-sm text-slate-900">{frame.label}</span>
                          <span className="rounded-lg bg-slate-100 text-slate-700 px-2.5 py-1 text-[11px] font-bold shrink-0">
                            {picked ? 'Seçildi' : 'Bunu Seç'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            renderControls={({ isFullscreen, exitFullscreen }) => (
              <div className="space-y-3">
                {isFullscreen && (
                  <div className="space-y-2.5">
                    <div className="rounded-xl bg-slate-900 text-white px-3 py-2 text-xs font-mono font-bold flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-amber-300" />
                        {warmupChoice ? 'Seçim Kaydedildi' : `5 Sn Sayaç: ${countdown}s`}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-glare-amber transition-all duration-700"
                        style={{
                          width: `${warmupChoice ? 100 : (countdown / MODUL1_WARMUP.countdownSeconds) * 100}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{MODUL1_WARMUP.instruction}</p>
                  </div>
                )}

                {warmupChoice && (
                  <div
                    className={`rounded-2xl border p-4 text-xs sm:text-sm leading-relaxed space-y-3 ${
                      warmupChoice === 'kare_b'
                        ? 'bg-amber-50 border-amber-300 text-amber-950'
                        : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    }`}
                  >
                    <div>
                      <strong className="block mb-1 font-display">
                        {warmupChoice === 'kare_b' ? 'Algoritmik Göz Kamaşması Yakalandı!' : 'Doğru Doğa Gözü!'}
                      </strong>
                      {warmupChoice === 'kare_b' ? MODUL1_WARMUP.frameB.feedback : MODUL1_WARMUP.frameA.feedback}
                    </div>
                    {isFullscreen && (
                      <button
                        type="button"
                        onClick={exitFullscreen}
                        className="w-full rounded-xl bg-lab-navy text-white px-4 py-2 text-xs font-bold hover:bg-shield-blue transition"
                      >
                        Tam Ekrandan Çık &amp; Devam Et
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          />

          {/* Bölüm B: Dedektif Gözlüğü 3 Altın Kural Slaytları */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-immune-teal">
                  <Glasses className="w-4 h-4" />
                  Bölüm B • Dedektif Gözlüğü: 3 Altın Kural Slaytları
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Zaman, Doğa ve Fizik Dedektifliği
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-slate-500">
                İncelenen Slayt: {viewedSlides.length} / {MODUL1_GLASSES_SLIDES.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {MODUL1_GLASSES_SLIDES.map((sl, idx) => (
                <button
                  key={sl.id}
                  type="button"
                  onClick={() => handleSelectSlide(idx)}
                  className={`min-h-[44px] rounded-xl border px-4 py-2 text-xs font-bold transition ${
                    activeSlideIdx === idx
                      ? 'border-shield-blue bg-blue-50 text-shield-blue'
                      : viewedSlides.includes(idx)
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {sl.title}
                </button>
              ))}
            </div>

            {activeSlide.web2EmbedUrl ? (
              <Web2EmbedCard
                title={activeSlide.title}
                description={activeSlide.text}
                toolLabel="Etkileşimli Web 2.0 Kartları"
                embedUrl={activeSlide.web2EmbedUrl}
                fallbackSlides={[activeSlide]}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <div className="md:col-span-5 aspect-[16/10] rounded-xl overflow-hidden bg-slate-200">
                  <SmartModuleImage
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title}
                    title={activeSlide.title}
                    subtitle={activeSlide.tip}
                    badge={activeSlide.boxLabel}
                    variant={activeSlide.boxId === 'ekoserap' ? 'nature' : 'history'}
                    aspect="16/10"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-3">
                  <span className="inline-block rounded-full bg-teal-100 text-teal-900 px-3 py-1 text-xs font-bold">
                    {activeSlide.tip}
                  </span>
                  <h3 className="font-display font-extrabold text-lg text-slate-900">{activeSlide.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{activeSlide.text}</p>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!canAccessStep(2)}
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition disabled:opacity-40"
              >
                Etkinlik 1.2: Sentetik Bellek (4 Tarih Vakası) Bölümüne Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ETKİNLİK 1.2 — 4 TARİH VAKASI */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <History className="w-5 h-5 text-shield-blue" />
              Etkinlik 1.2 — Sentetik Bellek: 4 Tarih Vakası ({historyCompletedCount} / 4 Tamamlandı)
            </div>
            <div className="flex flex-wrap gap-2">
              {MODUL1_HISTORY_CASES.map((c, idx) => {
                const done = Boolean(completedCases[c.id]);
                const active = historyIdx === idx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setHistoryIdx(idx)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition ${
                      active
                        ? 'border-shield-blue bg-blue-50 text-shield-blue'
                        : done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    {c.code} ({c.difficulty})
                  </button>
                );
              })}
            </div>
          </div>

          <EvidenceMagnifier
            caseItem={activeHistoryCase}
            detectiveCode={user.detective_code}
            isPrivileged={isPrivileged}
            onCaseCompleted={handleMarkCaseCompleted}
            hasNextCase={historyIdx + 1 < MODUL1_HISTORY_CASES.length}
            nextButtonLabel="Sıradaki Tarih Vakasına Geç"
            onNextCase={() => {
              if (historyIdx + 1 < MODUL1_HISTORY_CASES.length) {
                setHistoryIdx((prev) => prev + 1);
              } else {
                setStep(3);
              }
            }}
          />

          {(isPrivileged || historyCompletedCount >= MODUL1_HISTORY_CASES.length) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition"
              >
                Etkinlik 1.3: Eko-Serap (4 Coğrafya Vakası) Bölümüne Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ETKİNLİK 1.3 — 4 COĞRAFYA VAKASI */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Globe className="w-5 h-5 text-immune-teal" />
              Etkinlik 1.3 — Eko-Serap: 4 Coğrafya Vakası ({geoCompletedCount} / 4 Tamamlandı)
            </div>
            <div className="flex flex-wrap gap-2">
              {MODUL1_GEOGRAPHY_CASES.map((c, idx) => {
                const done = Boolean(completedCases[c.id]);
                const active = geoIdx === idx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setGeoIdx(idx)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition ${
                      active
                        ? 'border-immune-teal bg-teal-50 text-immune-teal'
                        : done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    {c.code} ({c.difficulty})
                  </button>
                );
              })}
            </div>
          </div>

          <EvidenceMagnifier
            caseItem={activeGeoCase}
            detectiveCode={user.detective_code}
            isPrivileged={isPrivileged}
            onCaseCompleted={handleMarkCaseCompleted}
            hasNextCase={geoIdx + 1 < MODUL1_GEOGRAPHY_CASES.length}
            nextButtonLabel="Sıradaki Coğrafya Vakasına Geç"
            onNextCase={() => {
              if (geoIdx + 1 < MODUL1_GEOGRAPHY_CASES.length) {
                setGeoIdx((prev) => prev + 1);
              } else {
                setStep(4);
              }
            }}
          />

          {(isPrivileged || geoCompletedCount >= MODUL1_GEOGRAPHY_CASES.length) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition"
              >
                Etkinlik 1.4: Kapanış Oyunu ve Rozet Bölümüne Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ETKİNLİK 1.4 — KAPANIŞ OYUNU, DEĞER YANSITMASI VE ROZET */}
      {step === 4 && (
        <div className="space-y-8">
          {/* Adım 1: 6 Kart -> 3 Kutu Hızlı Kanıt Sınıflandırma Oyunu */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                  Adım 1 • Hızlı Kanıt Sınıflandırma Oyunu (6 Kart → 3 Kutu)
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Dedektiflik eğitimini tamamlamak üzeresin!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Karşına çıkan 6 kısa ipucunu doğru kanıt kutusuna yerleştir (kartı seçip kutuya tıkla veya sürükleyip
                  bırak).
                </p>
              </div>
              <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3.5 py-2 rounded-xl">
                {correctClassCount} / {MODUL1_CLOSING.classificationCards.length} Yerleştirildi
              </span>
            </div>

            {classNotice && (
              <div
                className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium ${
                  classNotice.startsWith('Doğru')
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                {classNotice}
              </div>
            )}

            {/* 6 Kart Havuzu */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {MODUL1_CLOSING.classificationCards.map((card) => {
                const done = placedCards[card.id]?.correct;
                const active = selectedCardId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    draggable={!done}
                    onDragStart={() => {
                      setDragCardId(card.id);
                      setSelectedCardId(card.id);
                    }}
                    onClick={() => !done && setSelectedCardId(card.id)}
                    className={`text-left rounded-2xl border p-4 text-xs sm:text-sm transition ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 opacity-80'
                        : active
                          ? 'border-shield-blue bg-blue-50 text-slate-900 font-semibold ring-2 ring-blue-200'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold text-shield-blue block mb-1">
                      {card.id} {done ? '• Yerleştirildi ✓' : active ? '• Seçili Kart' : ''}
                    </span>
                    {card.text}
                  </button>
                );
              })}
            </div>

            {/* 3 Kutu (Slayt 1/2/3 küçük başlık görseli ile) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MODUL1_CLOSING.classificationBoxes.map((box) => {
                const cardsHere = MODUL1_CLOSING.classificationCards.filter(
                  (c) => placedCards[c.id]?.correct && placedCards[c.id]?.boxId === box.id
                );
                return (
                  <div
                    key={box.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragCardId) handlePlaceCardInBox(dragCardId, box.id);
                      setDragCardId(null);
                    }}
                    onClick={() => selectedCardId && handlePlaceCardInBox(selectedCardId, box.id)}
                    className="rounded-2xl border-2 border-dashed border-slate-300 hover:border-shield-blue bg-slate-50/70 p-4 cursor-pointer transition space-y-3"
                  >
                    <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-200">
                      <SmartModuleImage
                        src={box.slideImage}
                        alt={box.title}
                        title={box.title}
                        badge="KANIT KUTUSU"
                        variant={box.id === 'ekoserap' ? 'nature' : 'history'}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-sm text-slate-900">{box.title}</h3>
                      <span className="font-mono text-xs font-bold bg-white border border-slate-200 px-2 py-0.5 rounded-lg">
                        {cardsHere.length}/2
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {cardsHere.map((ch) => (
                        <div key={ch.id} className="rounded-lg bg-emerald-100 text-emerald-950 px-2.5 py-1.5 text-[11px] font-semibold">
                          ✓ {ch.id}: {ch.feedback}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Adım 2: Değerler Eğitimi Mini Yansıtması */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
                Adım 2 • Değerler Eğitimi Mini Yansıtması
              </span>
              <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                Kanıta ve Mirasımıza Değer Vermek
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{MODUL1_CLOSING.valuesQuestion}</p>
            </div>

            {valueWarning && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{valueWarning}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {MODUL1_CLOSING.valuesOptions.map((opt) => {
                const picked = selectedValues.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleToggleValueOption(opt)}
                    className={`w-full text-left rounded-2xl border p-4 text-xs sm:text-sm transition flex items-start gap-3 ${
                      picked
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${picked ? 'text-emerald-600' : 'text-slate-300'}`} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-2">
              <label className="block text-sm font-bold text-slate-900">{MODUL1_CLOSING.reflectionPrompt}</label>
              <textarea
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Örn: 1890 Osmanlı çarşısında klima ve plastik duba görmek beni çok şaşırttı..."
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
              />
              <span className="text-xs text-slate-500 block">
                Nitel veri kaydı için en az 10 karakter ({reflectionText.trim().length}/10)
              </span>
            </div>

            {!closingCompleted && (
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!allClassified || !valuesValid || !reflectionValid}
                  onClick={handleFinishModule1}
                  className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
                >
                  <Trophy className="w-4 h-4" />
                  Modül 1’i Tamamla ve Rozetini Al (+250 XP)
                </button>
              </div>
            )}
          </section>

          {/* Adım 3: Ödül ve Rütbe Ekranı */}
          {(closingCompleted || moduleAwarded) && (
            <section className="rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-2 border-emerald-300 p-6 sm:p-8 lab-card-shadow space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-emerald-900">
                  <SmartModuleImage
                    src={MODUL1_CLOSING.celebration.imageUrl}
                    alt="Modül 1 Kapanış Kutlaması"
                    title="Modül 1 Başarıyla Tamamlandı!"
                    subtitle="24 Kanıtın Tamamı Çözüldü"
                    badge="+250 XP"
                    variant="celebration"
                    aspect="16/10"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-emerald-400 shrink-0 bg-lab-navy">
                      <SmartModuleImage
                        src={MODUL1_CLOSING.celebration.badgeImageUrl}
                        alt={MODUL1_CLOSING.celebration.badgeTitle}
                        title={MODUL1_CLOSING.celebration.badgeTitle}
                        badge="ROZET 1"
                        variant="badge"
                        aspect="1/1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200/80 text-emerald-950 px-3 py-0.5 text-xs font-bold">
                        <Award className="w-3.5 h-3.5" />
                        +{MODUL1_CLOSING.celebration.xp} XP • Yeni Rütbe: {MODUL1_CLOSING.celebration.rankTitle}
                      </span>
                      <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                        Kazanılan Rozet: {MODUL1_CLOSING.celebration.badgeTitle}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{MODUL1_CLOSING.celebration.message}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/modul-2"
                      className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
                    >
                      <Sparkles className="w-4 h-4" />
                      Modül 2’ye Geç: Piksel Önyargısı
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {unlockedGear && (
                <div className="rounded-2xl bg-white border-2 border-teal-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <DefenseGearIcon gear={unlockedGear} unlocked={true} sizeClass="w-14 h-14 shrink-0" />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 text-teal-900 px-2.5 py-0.5 text-[11px] font-bold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Yeni Savunma Ekipmanı Karakterine Eklendi!
                        </span>
                        <span className="rounded-full bg-slate-100 text-slate-700 px-2.5 py-0.5 text-[10px] font-bold">
                          Sadece Savunma • Şiddet/Silah Yok
                        </span>
                      </div>
                      <h3 className="font-display font-extrabold text-base text-slate-900">{unlockedGear.title}</h3>
                      <p className="text-xs text-slate-700 leading-relaxed">{unlockedGear.defenseRole}</p>
                    </div>
                  </div>
                  <Link
                    to="/panel"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white px-4 py-2.5 min-h-[44px] text-xs font-bold hover:bg-shield-blue transition shrink-0"
                  >
                    Karakter Kartını Gör
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}

export default function Modul1Page() {
  return (
    <AuthGuard>
      <Module1Content />
    </AuthGuard>
  );
}
