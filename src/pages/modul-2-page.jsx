import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
} from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import SmartModuleImage from '../components/common/smart-module-image';
import Web2EmbedCard from '../components/common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../components/common/activity-fullscreen-shell';
import { DefenseGearIcon } from '../components/common/student-character-card';
import TripleContextCurtain from '../components/modul2/triple-context-curtain';
import { getDefenseGearForModule } from '../data/character-gear-data';
import {
  MODUL2_BANNER,
  MODUL2_CLOSING,
  MODUL2_CROSS_EXAM,
  MODUL2_LIGHT_SLIDES,
  MODUL2_WARMUP,
  MODULE2_CASES,
} from '../data/modul2Data';
import { saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';
import { useScrollTopOnChange } from '../hooks/useScrollTopOnChange';
import { clearActiveMeasurementAiLock } from '../utils/aiAccessPolicy';

const STEP_ITEMS = [
  { id: 1, title: 'Etkinlik 2.1', subtitle: 'Isınma ve Işığın Dili (3 Slayt)' },
  { id: 2, title: 'Etkinlik 2.2', subtitle: 'Üçlü Bağlam Perdesi (5 Senaryo)' },
  { id: 3, title: 'Etkinlik 2.3', subtitle: 'Çapraz Sorgu Matrisi' },
  { id: 4, title: 'Etkinlik 2.4', subtitle: 'Adil Yargı Yansıtması ve Rozet' },
];

function Module2Content() {
  const { user, role, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-2');
  useEffect(() => {
    clearActiveMeasurementAiLock();
  }, []);
  const isPrivileged =
    role === 'admin' || role === 'jury_demo' || role === 'demo' || user?.group_type === 'demo';

  const [step, setStep] = useState(1);

  // Etkinlik 2.1 State
  const warmupStartRef = useRef(performance.now());
  const [warmupChoice, setWarmupChoice] = useState(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [viewedSlides, setViewedSlides] = useState([0]);

  // Etkinlik 2.2 State
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState({}); // { m2_s1: payload }

  useScrollTopOnChange([step, scenarioIdx]);

  // Etkinlik 2.3 State
  const [selectedCrossCard, setSelectedCrossCard] = useState(MODUL2_CROSS_EXAM.cards[0].id);
  const [dragCardId, setDragCardId] = useState(null);
  const [placedCrossCards, setPlacedCrossCards] = useState({});
  const [crossAttempts, setCrossAttempts] = useState(0);
  const [crossNotice, setCrossNotice] = useState('');
  const [crossSaved, setCrossSaved] = useState(false);

  // Etkinlik 2.4 State
  const [selectedValues, setSelectedValues] = useState([]);
  const [valueWarning, setValueWarning] = useState('');
  const [reflectionText, setReflectionText] = useState('');
  const [closingCompleted, setClosingCompleted] = useState(false);

  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-2') : false
  );

  const scenariosDoneCount = useMemo(
    () => MODULE2_CASES.filter((s) => Boolean(completedScenarios[s.id])).length,
    [completedScenarios]
  );

  const correctCrossCount = Object.values(placedCrossCards).filter((c) => c.correct).length;
  const allCrossDone = correctCrossCount >= MODUL2_CROSS_EXAM.cards.length;

  const canAccessStep = (target) => {
    if (isPrivileged || moduleAwarded) return true;
    if (target === 1) return true;
    if (target === 2) return Boolean(warmupChoice);
    if (target === 3) return scenariosDoneCount >= MODULE2_CASES.length;
    if (target === 4) return allCrossDone;
    return false;
  };

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 2 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-1"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 1’e Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleWarmupOption = async (opt) => {
    if (warmupChoice) return;
    const ms = Math.max(150, Math.round(performance.now() - warmupStartRef.current));
    setWarmupChoice(opt.id);
    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_warmup',
      interaction_type: 'modul2_warmup',
      score: opt.id === 'ayni_kedi' ? 1 : 0,
      payload: { chosen_option: opt.id, decision_ms: ms },
    });
  };

  const handleSelectSlide = (idx) => {
    setActiveSlideIdx(idx);
    setViewedSlides((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleScenarioComplete = (scenarioId, payload) => {
    setCompletedScenarios((prev) => ({ ...prev, [scenarioId]: payload }));
  };

  const handlePlaceCrossCard = async (cardId, boxId) => {
    const card = MODUL2_CROSS_EXAM.cards.find((c) => c.id === cardId);
    if (!card || placedCrossCards[card.id]?.correct) return;

    const nextAttempts = crossAttempts + 1;
    setCrossAttempts(nextAttempts);

    if (card.correctBox === boxId) {
      const nextPlaced = {
        ...placedCrossCards,
        [card.id]: { boxId, correct: true, feedback: card.feedback },
      };
      setPlacedCrossCards(nextPlaced);
      setCrossNotice(`Doğru Kutu! ${card.feedback}`);

      const nextUnplaced = MODUL2_CROSS_EXAM.cards.find((c) => c.id !== card.id && !nextPlaced[c.id]?.correct);
      if (nextUnplaced) setSelectedCrossCard(nextUnplaced.id);

      const newCount = Object.values(nextPlaced).filter((x) => x.correct).length;
      if (newCount >= MODUL2_CROSS_EXAM.cards.length && !crossSaved) {
        setCrossSaved(true);
        await saveModuleInteraction({
          detective_code: user.detective_code,
          module_id: 'modul-2',
          module_no: 2,
          item_id: 'm2_cross_exam',
          interaction_type: 'modul2_cross_exam',
          score: newCount,
          payload: { cross_exam_score: newCount, attempts: nextAttempts },
        });
      }
    } else {
      setCrossNotice('Tekrar dene! Bu cümle doğrudan metinde yazılı bir olgu mu yoksa ışığın ürettiği bir yorum mu?');
    }
  };

  const handleToggleValue = (opt) => {
    if (!opt.isCorrect) {
      setValueWarning(opt.warning || 'Dikkat! Işığa bakarak acele hüküm verme.');
      return;
    }
    setValueWarning('');
    setSelectedValues((prev) => (prev.includes(opt.id) ? prev.filter((i) => i !== opt.id) : [...prev, opt.id]));
  };

  const valuesValid = selectedValues.length === 2;
  const reflectionValid = reflectionText.trim().length >= 10;

  const handleFinishModule2 = async () => {
    if (!valuesValid || !reflectionValid || closingCompleted) return;
    setClosingCompleted(true);

    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_closing',
      interaction_type: 'modul2_closing',
      score: correctCrossCount,
      payload: {
        selected_values: selectedValues,
        reflection_text: reflectionText.trim(),
      },
    });

    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule(
        'modul-2',
        MODUL2_CLOSING.celebration.xp,
        'baglam-dedektifi',
        { modul2: 92, baglamKontrolu: 92 },
        { rank_title: MODUL2_CLOSING.celebration.rankTitle }
      );
    }
  };

  const activeSlide = MODUL2_LIGHT_SLIDES[activeSlideIdx] || MODUL2_LIGHT_SLIDES[0];
  const activeScenario = MODULE2_CASES[scenarioIdx] || MODULE2_CASES[0];
  const unlockedGear = getDefenseGearForModule('modul-2');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 16:9 Kapak Banner */}
      <div className="rounded-3xl bg-lab-navy text-white overflow-hidden lab-card-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-auto bg-slate-900">
            <SmartModuleImage
              src={MODUL2_BANNER.imageUrl}
              alt={MODUL2_BANNER.title}
              title={MODUL2_BANNER.title}
              subtitle="5 Senaryo • Sahte Bellek & Üçlü Bağlam Perdesi"
              badge="MODÜL 2 LABORATUVARI"
              tone="cold"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
                <Layers className="w-4 h-4" />
                Modül 2 • Piksel Önyargısı ve Sahte Bellek Kalkanı
              </span>
              <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">{MODUL2_BANNER.title}</h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{MODUL2_BANNER.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Senaryo İlerlemesi</span>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {scenariosDoneCount} / {MODULE2_CASES.length} Senaryo
                </span>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Çapraz Sorgu Matrisi</span>
                <span className="font-mono font-bold text-teal-300 text-sm">
                  {correctCrossCount} / {MODUL2_CROSS_EXAM.cards.length}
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

      {/* ETKİNLİK 2.1 — ISINMA ("AYNI KEDİ, İKİ HİKÂYE") + IŞIĞIN DİLİ (3 SLAYT) */}
      {step === 1 && (
        <div className="space-y-8">
          <ActivityFullscreenShell
            badge="2.1A"
            title="Aynı Kedi, İki Hikâye"
            statusText={warmupChoice ? 'Seçildi' : 'İlk Bakış'}
            resetScrollKey={warmupChoice}
            normalWrapperClassName="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5"
            normalBodyClassName="space-y-5"
            renderNormalHeader={() => (
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                  Bölüm A • Mini Deney: "Aynı Kedi, İki Hikâye"
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Işık Değişince Hikâye Nasıl Değişir?
                </h2>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{MODUL2_WARMUP.instruction}</p>
              </div>
            )}
            renderStage={({ isFullscreen, toggleFullscreen }) => (
              <div className={`relative w-full ${isFullscreen ? 'h-full flex items-center justify-center' : ''}`}>
                {!isFullscreen && (
                  <FullscreenTriggerButton
                    isFullscreen={isFullscreen}
                    onClick={toggleFullscreen}
                    className="absolute top-3 right-3 z-20"
                  />
                )}

                {isFullscreen && warmupChoice ? (
                  <div className="grid grid-cols-3 gap-2.5 w-full max-w-5xl">
                    {[
                      { src: MODUL2_WARMUP.images.a, label: 'A: Soğuk / Tekinsiz', tone: 'cold' },
                      { src: MODUL2_WARMUP.images.c, label: 'C: Ham Gün Işığı', tone: 'neutral' },
                      { src: MODUL2_WARMUP.images.b, label: 'B: Sıcak / Halo', tone: 'warm' },
                    ].map((tile) => (
                      <div key={tile.label} className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                        <div className="aspect-[16/10]">
                          <SmartModuleImage
                            src={tile.src}
                            alt={tile.label}
                            title="Aynı Kedi"
                            subtitle={tile.label}
                            badge={tile.label}
                            tone={tile.tone}
                            aspect="16/10"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="px-2 py-1.5 text-[11px] font-bold text-white text-center">{tile.label}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className={`grid w-full ${
                      isFullscreen ? 'grid-cols-2 gap-3 max-w-4xl' : 'grid-cols-1 md:grid-cols-2 gap-5'
                    }`}
                  >
                    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-900">
                      <div className="aspect-[16/10]">
                        <SmartModuleImage
                          src={MODUL2_WARMUP.images.a}
                          alt="Soğuk ve Tekinsiz Işık Kedisi"
                          title="Kare A — Bahçe Duvarındaki Kedi"
                          subtitle="Soğuk / Tekinsiz Çerçeve"
                          badge="SOL KARE • SOĞUK IŞIK"
                          tone="cold"
                          aspect="16/10"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-900">
                      <div className="aspect-[16/10]">
                        <SmartModuleImage
                          src={MODUL2_WARMUP.images.b}
                          alt="Sıcak ve Halo Işıklı Kedi"
                          title="Kare B — Bahçe Duvarındaki Kedi"
                          subtitle="Sıcak / Halo Çerçevesi"
                          badge="SAĞ KARE • SICAK HALO"
                          tone="warm"
                          aspect="16/10"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            renderControls={({ isFullscreen, exitFullscreen }) => (
              <div className="space-y-4">
                {isFullscreen && (
                  <p className="text-xs text-slate-700 leading-relaxed">{MODUL2_WARMUP.instruction}</p>
                )}

                <div className={`grid grid-cols-1 ${isFullscreen ? '' : 'md:grid-cols-3'} gap-2.5`}>
                  {MODUL2_WARMUP.options.map((opt) => {
                    const picked = warmupChoice === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(warmupChoice)}
                        onClick={() => handleWarmupOption(opt)}
                        className={`text-left rounded-2xl border p-3.5 text-xs sm:text-sm font-semibold transition ${
                          picked
                            ? 'border-immune-teal bg-teal-50 text-teal-950 ring-2 ring-teal-200'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white disabled:opacity-60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Seçim sonrası Ham Referans Kare (2.1C) ile 3'lü önizleme ve geri bildirim */}
                {warmupChoice && (
                  <div className="space-y-4 pt-1">
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-xs sm:text-sm text-emerald-950 leading-relaxed space-y-3">
                      <div>
                        <strong className="block mb-1 font-display">Büyük Keşif: Piksel Önyargısı!</strong>
                        {MODUL2_WARMUP.feedback}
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

                    {!isFullscreen && (
                      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                          Mini 3’lü Geçiş Önizlemesi (Soğuk A • Ham Gün Işığı C • Sıcak Halo B)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { src: MODUL2_WARMUP.images.a, label: 'A: Soğuk / Tekinsiz', tone: 'cold' },
                            { src: MODUL2_WARMUP.images.c, label: 'C: Ham Gün Işığı (Referans)', tone: 'neutral' },
                            { src: MODUL2_WARMUP.images.b, label: 'B: Sıcak / Halo', tone: 'warm' },
                          ].map((tile) => (
                            <div key={tile.label} className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                              <div className="aspect-[16/10]">
                                <SmartModuleImage
                                  src={tile.src}
                                  alt={tile.label}
                                  title="Aynı Kedi"
                                  subtitle={tile.label}
                                  badge={tile.label}
                                  tone={tile.tone}
                                  aspect="16/10"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="px-3 py-2 text-xs font-bold text-slate-800 text-center">{tile.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          />

          {/* Bölüm B: Işığın Dili — 3 Altın Kural Slaytları */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-immune-teal">
                  <Sun className="w-4 h-4" />
                  Bölüm B • Işığın Dili: 3 Altın Kural Slaytları
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Halo Etkisi, Tekinsiz Işık ve Sahte Bellek
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-slate-500">
                Slayt: {viewedSlides.length} / {MODUL2_LIGHT_SLIDES.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {MODUL2_LIGHT_SLIDES.map((sl, idx) => (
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
                    badge={activeSlide.tip}
                    tone={activeSlide.tone}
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
                Etkinlik 2.2: Üçlü Bağlam Perdesi Laboratuvarına Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ETKİNLİK 2.2 — ÜÇLÜ BAĞLAM PERDESİ LABORATUVARI (5 SENARYO) */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-bold text-slate-900">
              5 Çekirdek Senaryo ({scenariosDoneCount} / {MODULE2_CASES.length} Tamamlandı)
            </span>
            <div className="flex flex-wrap gap-2">
              {MODULE2_CASES.map((sc, idx) => {
                const done = Boolean(completedScenarios[sc.id]);
                const active = scenarioIdx === idx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-shield-blue bg-blue-50 text-shield-blue'
                        : done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    {sc.code}
                  </button>
                );
              })}
            </div>
          </div>

          <TripleContextCurtain
            scenario={activeScenario}
            detectiveCode={user.detective_code}
            onScenarioComplete={handleScenarioComplete}
            hasNextScenario={scenarioIdx + 1 < MODULE2_CASES.length}
            onNextScenario={() => {
              if (scenarioIdx + 1 < MODULE2_CASES.length) {
                setScenarioIdx((prev) => prev + 1);
              } else {
                setStep(3);
              }
            }}
          />

          {(isPrivileged || scenariosDoneCount >= MODULE2_CASES.length) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition"
              >
                Etkinlik 2.3: Çapraz Sorgu Matrisine Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ETKİNLİK 2.3 — ÇAPRAZ SORGU MATRİSİ ("PİKSEL Mİ, KANIT MI?") */}
      {step === 3 && (
        <div className="space-y-6">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                  Etkinlik 2.3 • Çapraz Sorgu Matrisi: "Piksel mi, Kanıt mı?"
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Nesnel Kanıt ile Piksel Yorumunu Ayır
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{MODUL2_CROSS_EXAM.instruction}</p>
              </div>
              <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3.5 py-2 rounded-xl">
                {correctCrossCount} / {MODUL2_CROSS_EXAM.cards.length} Tamamlandı
              </span>
            </div>

            {crossNotice && (
              <div
                className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium ${
                  crossNotice.startsWith('Doğru')
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                {crossNotice}
              </div>
            )}

            {/* 6 İfade Kartı */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MODUL2_CROSS_EXAM.cards.map((card) => {
                const done = placedCrossCards[card.id]?.correct;
                const active = selectedCrossCard === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    draggable={!done}
                    onDragStart={() => {
                      setDragCardId(card.id);
                      setSelectedCrossCard(card.id);
                    }}
                    onClick={() => !done && setSelectedCrossCard(card.id)}
                    className={`text-left rounded-2xl border p-4 text-xs sm:text-sm transition ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 opacity-85'
                        : active
                          ? 'border-shield-blue bg-blue-50 text-slate-900 font-semibold ring-2 ring-blue-200'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold text-shield-blue block mb-1">
                      {card.id.toUpperCase()} {done ? '• Yerleştirildi ✓' : active ? '• Seçili İfade' : ''}
                    </span>
                    “{card.text}”
                  </button>
                );
              })}
            </div>

            {/* 2 Kutu */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {MODUL2_CROSS_EXAM.boxes.map((box) => {
                const here = MODUL2_CROSS_EXAM.cards.filter(
                  (c) => placedCrossCards[c.id]?.correct && placedCrossCards[c.id]?.boxId === box.id
                );
                return (
                  <div
                    key={box.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragCardId) handlePlaceCrossCard(dragCardId, box.id);
                      setDragCardId(null);
                    }}
                    onClick={() => selectedCrossCard && handlePlaceCrossCard(selectedCrossCard, box.id)}
                    className="rounded-2xl border-2 border-dashed border-slate-300 hover:border-shield-blue bg-slate-50 p-5 cursor-pointer transition space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-shield-blue">
                        {box.badge}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-600">{here.length} / 3</span>
                    </div>
                    <div className="aspect-[16/7] rounded-xl overflow-hidden bg-slate-200">
                      <SmartModuleImage
                        src={box.imageUrl}
                        alt={box.title}
                        title={box.title}
                        badge={box.badge}
                        tone={box.id === 'kanit' ? 'neutral' : 'cold'}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900">{box.title}</h3>
                    <div className="space-y-1.5">
                      {here.map((item) => (
                        <div key={item.id} className="rounded-xl bg-emerald-100 text-emerald-950 px-3 py-2 text-xs font-semibold">
                          ✓ {item.feedback}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {(isPrivileged || allCrossDone) && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition"
                >
                  Etkinlik 2.4: Adil Yargı Yansıtması ve Rozete Geç
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ETKİNLİK 2.4 — ADİL YARGI YANSITMASI VE ROZET EKRANI */}
      {step === 4 && (
        <div className="space-y-8">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
                Adım 1 • Değerler Eğitimi Mini Yansıtması
              </span>
              <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                Adalet, Akılcılık ve Öz Denetim
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{MODUL2_CLOSING.valuesQuestion}</p>
            </div>

            {valueWarning && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{valueWarning}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {MODUL2_CLOSING.valuesOptions.map((opt) => {
                const picked = selectedValues.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleToggleValue(opt)}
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
              <label className="block text-sm font-bold text-slate-900">{MODUL2_CLOSING.reflectionPrompt}</label>
              <textarea
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Örn: Merdivende tiyatro provası yapan arkadaşlar soğuk ışıkta kavga ediyormuş gibi görünüyordu..."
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
                  disabled={!valuesValid || !reflectionValid}
                  onClick={handleFinishModule2}
                  className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
                >
                  <Trophy className="w-4 h-4" />
                  Modül 2’yi Tamamla ve Piksel Kalkanı Rozetini Al (+250 XP)
                </button>
              </div>
            )}
          </section>

          {(closingCompleted || moduleAwarded) && (
            <section className="rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-2 border-emerald-300 p-6 sm:p-8 lab-card-shadow space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-emerald-900">
                  <SmartModuleImage
                    src={MODUL2_CLOSING.celebration.imageUrl}
                    alt="Modül 2 Kapanış Kutlaması"
                    title="Modül 2 Başarıyla Tamamlandı!"
                    subtitle="500 / 1000 XP • Piksel Müfettişi"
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
                        src={MODUL2_CLOSING.celebration.badgeImageUrl}
                        alt={MODUL2_CLOSING.celebration.badgeTitle}
                        title={MODUL2_CLOSING.celebration.badgeTitle}
                        badge="ROZET 2"
                        variant="badge"
                        aspect="1/1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200/80 text-emerald-950 px-3 py-0.5 text-xs font-bold">
                        <Award className="w-3.5 h-3.5" />
                        +{MODUL2_CLOSING.celebration.xp} XP • Yeni Rütbe: {MODUL2_CLOSING.celebration.rankTitle}
                      </span>
                      <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                        Kazanılan Rozet: {MODUL2_CLOSING.celebration.badgeTitle}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{MODUL2_CLOSING.celebration.message}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/modul-3"
                      className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
                    >
                      <Sparkles className="w-4 h-4" />
                      Modül 3’e Geç: İlk 3 Saniye Kancası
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

export default function Modul2Page() {
  return (
    <AuthGuard>
      <Module2Content />
    </AuthGuard>
  );
}
