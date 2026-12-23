import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  ChefHat,
  Eraser,
  Expand,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trophy,
} from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import SmartModuleImage from '../components/common/smart-module-image';
import Web2EmbedCard from '../components/common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../components/common/activity-fullscreen-shell';
import { DefenseGearIcon } from '../components/common/student-character-card';
import ScratchRealityCanvas from '../components/modul4/scratch-reality-canvas';
import { getDefenseGearForModule } from '../data/character-gear-data';
import {
  MODUL4_BANNER,
  MODUL4_CLOSING,
  MODUL4_MATCHING,
  MODUL4_WARMUP,
  MODULE4_CASES,
  MODULE4_INGREDIENTS,
} from '../data/modul4Data';
import { saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';
import { useScrollTopOnChange } from '../hooks/useScrollTopOnChange';
import { clearActiveMeasurementAiLock } from '../utils/aiAccessPolicy';

const STEP_ITEMS = [
  { id: 1, title: 'Etkinlik 4.1', subtitle: 'Isınma ve 4 Gizli Malzeme' },
  { id: 2, title: 'Etkinlik 4.2', subtitle: 'Kazı-Kazan Tuvali (5 Sahne)' },
  { id: 3, title: 'Etkinlik 4.3', subtitle: 'Vitrin mi, Gerçek Değer mi?' },
  { id: 4, title: 'Etkinlik 4.4', subtitle: '1000 XP ve Modül 5 Kilidi' },
];

function Module4Content() {
  const { user, role, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-4');
  useEffect(() => {
    clearActiveMeasurementAiLock();
  }, []);
  const isPrivileged =
    role === 'admin' || role === 'jury_demo' || role === 'demo' || user?.group_type === 'demo';

  const [step, setStep] = useState(1);

  // Etkinlik 4.1: Isınma & 4 Gizli Malzeme
  const warmupStartRef = useRef(performance.now());
  const [warmupGuess, setWarmupGuess] = useState(null);
  const [warmupRevealPct, setWarmupRevealPct] = useState(100); // 100 = Gerçek Kadraj, 0 = Vitrin Köşesi
  const [activeIngIdx, setActiveIngIdx] = useState(0);

  // Etkinlik 4.2: 5 Kazı-Kazan Sahnesi
  const [sceneIdx, setSceneIdx] = useState(0);
  const [completedScenes, setCompletedScenes] = useState({});

  useScrollTopOnChange([step, sceneIdx]);

  // Etkinlik 4.3: Vitrin mi, Gerçek Değer mi? (6 Kart -> 2 Kutu)
  const [selectedMatchCard, setSelectedMatchCard] = useState(MODUL4_MATCHING.cards[0].id);
  const [dragCardId, setDragCardId] = useState(null);
  const [placedMatchCards, setPlacedMatchCards] = useState({});
  const [matchingAttempts, setMatchingAttempts] = useState(0);
  const [matchNotice, setMatchNotice] = useState('');
  const [matchSaved, setMatchSaved] = useState(false);

  // Etkinlik 4.4: Öz Değer Yansıtması, 1000 XP & Modül 5 Kilidi
  const [selectedValues, setSelectedValues] = useState([]);
  const [valueWarning, setValueWarning] = useState('');
  const [reflectionText, setReflectionText] = useState('');
  const [closingCompleted, setClosingCompleted] = useState(false);

  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-4') : false
  );

  const scenesDoneCount = useMemo(
    () => MODULE4_CASES.filter((c) => Boolean(completedScenes[c.id])).length,
    [completedScenes]
  );

  const matchCorrectCount = Object.values(placedMatchCards).filter((m) => m.correct).length;
  const allMatched = matchCorrectCount >= MODUL4_MATCHING.cards.length;

  const canAccessStep = (target) => {
    if (isPrivileged || moduleAwarded) return true;
    if (target === 1) return true;
    if (target === 2) return Boolean(warmupGuess);
    if (target === 3) return scenesDoneCount >= MODULE4_CASES.length;
    if (target === 4) return allMatched;
    return false;
  };

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 4 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-3"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 3’e Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleWarmupOption = async (opt) => {
    if (warmupGuess) return;
    const ms = Math.max(150, Math.round(performance.now() - warmupStartRef.current));
    setWarmupGuess(opt.id);
    setWarmupRevealPct(100);

    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-4',
      module_no: 4,
      item_id: 'm4_warmup',
      interaction_type: 'modul4_warmup',
      score: 1,
      payload: { initial_guess: opt.id, decision_ms: ms },
    });
  };

  const handleSceneComplete = (caseId, payload) => {
    setCompletedScenes((prev) => ({ ...prev, [caseId]: payload }));
  };

  const handlePlaceMatchCard = async (cardId, boxId) => {
    const card = MODUL4_MATCHING.cards.find((c) => c.id === cardId);
    if (!card || placedMatchCards[card.id]?.correct) return;

    const nextAttempts = matchingAttempts + 1;
    setMatchingAttempts(nextAttempts);

    if (card.correctBox === boxId) {
      const nextPlaced = {
        ...placedMatchCards,
        [card.id]: { boxId, correct: true, feedback: card.feedback },
      };
      setPlacedMatchCards(nextPlaced);
      setMatchNotice(`Doğru! ${card.feedback}`);

      const nextCard = MODUL4_MATCHING.cards.find((c) => c.id !== card.id && !nextPlaced[c.id]?.correct);
      if (nextCard) setSelectedMatchCard(nextCard.id);

      const doneCount = Object.values(nextPlaced).filter((x) => x.correct).length;
      if (doneCount >= MODUL4_MATCHING.cards.length && !matchSaved) {
        setMatchSaved(true);
        await saveModuleInteraction({
          detective_code: user.detective_code,
          module_id: 'modul-4',
          module_no: 4,
          item_id: 'm4_matching',
          interaction_type: 'modul4_matching',
          score: doneCount,
          payload: { matching_score: doneCount, attempts: nextAttempts },
        });
      }
    } else {
      setMatchNotice('Bu cümle diğer kutuya ait; vitrin baskısı mı yoksa gerçek değer mi tekrar düşün!');
    }
  };

  const handleToggleValue = (opt) => {
    if (!opt.isCorrect) {
      setValueWarning(opt.warning || 'Unutma! Kusursuzluk yarışı göreli yoksunluk üretir.');
      return;
    }
    setValueWarning('');
    setSelectedValues((prev) => (prev.includes(opt.id) ? prev.filter((i) => i !== opt.id) : [...prev, opt.id]));
  };

  const valuesValid = selectedValues.length === 2;
  const reflectionValid = reflectionText.trim().length >= 10;

  const handleFinishModule4 = async () => {
    if (!valuesValid || !reflectionValid || closingCompleted) return;
    setClosingCompleted(true);

    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-4',
      module_no: 4,
      item_id: 'm4_closing',
      interaction_type: 'modul4_closing',
      score: matchCorrectCount,
      payload: {
        selected_values: selectedValues,
        reflection_text: reflectionText.trim(),
        total_xp_reached: MODUL4_CLOSING.celebration.totalXp,
      },
    });

    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule(
        'modul-4',
        MODUL4_CLOSING.celebration.xp,
        'hakikat-kaziyicisi',
        { modul4: 94, kanitUretimi: 94 },
        {
          rank_title: MODUL4_CLOSING.celebration.rankTitle,
          module5Unlocked: true,
        }
      );
    }
  };

  const activeIngredient = MODULE4_INGREDIENTS[activeIngIdx] || MODULE4_INGREDIENTS[0];
  const activeScene = MODULE4_CASES[sceneIdx] || MODULE4_CASES[0];
  const unlockedGear = getDefenseGearForModule('modul-4');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 16:9 Kapak Banner */}
      <div className="rounded-3xl bg-lab-navy text-white overflow-hidden lab-card-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-auto bg-slate-900">
            <SmartModuleImage
              src={MODUL4_BANNER.imageUrl}
              alt={MODUL4_BANNER.title}
              title={MODUL4_BANNER.title}
              subtitle="5 Sahne • HTML5 Kazı-Kazan & Göreli Yoksunluk Barometresi"
              badge="MODÜL 4 LABORATUVARI"
              tone="staged"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
                <Eraser className="w-4 h-4" />
                Modül 4 • Kurgulanmış Kusursuzluk ve Tersine İllüzyon Mutfağı
              </span>
              <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">{MODUL4_BANNER.title}</h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{MODUL4_BANNER.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Kazı-Kazan İlerlemesi</span>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {scenesDoneCount} / {MODULE4_CASES.length} Sahne
                </span>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Değer Eşleştirme</span>
                <span className="font-mono font-bold text-teal-300 text-sm">
                  {matchCorrectCount} / {MODUL4_MATCHING.cards.length} Kart
                </span>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Modül Sonu Hedefi</span>
                <span className="font-mono font-bold text-emerald-300 text-sm">1000 XP • Modül 5 Açılır</span>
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

      {/* ETKİNLİK 4.1 — ISINMA ("KUSURSUZ KÖŞE, GİZLİ KADRAJ") + 4 GİZLİ MALZEME */}
      {step === 1 && (
        <div className="space-y-8">
          {/* Bölüm A: Kusursuz Köşe, Gizli Kadraj */}
          <ActivityFullscreenShell
            badge="4.1A"
            title="Kusursuz Köşe, Gizli Kadraj"
            statusText={warmupGuess ? 'Keşfedildi' : 'Tahmin'}
            resetScrollKey={Boolean(warmupGuess)}
            normalWrapperClassName="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5"
            normalBodyClassName="space-y-5"
            renderNormalHeader={() => (
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  Bölüm A • {MODUL4_WARMUP.title}
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Kadrajın Dışında Ne Saklanıyor?
                </h2>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{MODUL4_WARMUP.instruction}</p>
              </div>
            )}
            renderStage={({ isFullscreen, toggleFullscreen }) => (
              <div
                className={`relative rounded-2xl overflow-hidden border-2 bg-slate-900 ${
                  isFullscreen
                    ? 'stage-fit-16-9 border-slate-700'
                    : `aspect-[16/9] max-w-3xl mx-auto w-full ${warmupGuess ? 'border-emerald-400' : 'border-slate-200'}`
                }`}
              >
                <SmartModuleImage
                  src={MODUL4_WARMUP.stagedImage}
                  alt="Kusursuz Çalışma Köşesi Vitrini"
                  title="Kusursuz Köşe (Vitrin)"
                  subtitle={MODUL4_WARMUP.stagedCaption}
                  badge="4.1A • VİTRİN KARESİ"
                  tone="staged"
                  aspect="16/9"
                  className="w-full h-full object-cover"
                />

                {warmupGuess && (
                  <>
                    <div
                      className="absolute inset-0 transition-opacity duration-200"
                      style={{ opacity: warmupRevealPct / 100 }}
                    >
                      <SmartModuleImage
                        src={MODUL4_WARMUP.realImage}
                        alt="Gerçek Kadraj (Açık Kitaplar ve Tost Tabağı)"
                        title="4.1B • Gerçek Kadraj"
                        subtitle={MODUL4_WARMUP.realCaption}
                        badge="4.1B • GERÇEK KADRAJ"
                        tone="real"
                        aspect="16/9"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute top-3 left-3 z-10 rounded-full bg-slate-950/85 text-white px-3 py-1 text-xs font-bold">
                      {warmupRevealPct >= 50 ? 'Açılan Kare: Gerçek Kadraj (4.1B)' : 'İlk Kare: Vitrin Köşesi (4.1A)'}
                    </div>
                  </>
                )}

                {!isFullscreen && (
                  <FullscreenTriggerButton
                    isFullscreen={isFullscreen}
                    onClick={toggleFullscreen}
                    className="absolute top-3 right-3 z-20"
                  />
                )}
              </div>
            )}
            renderStageFooter={({ isFullscreen }) =>
              warmupGuess ? (
                <div
                  className={
                    isFullscreen
                      ? 'shrink-0 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-white space-y-1.5'
                      : 'max-w-3xl mx-auto w-full mt-3 rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5'
                  }
                >
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${
                      isFullscreen ? 'text-slate-100' : 'text-slate-800'
                    }`}
                  >
                    <span className={`inline-flex items-center gap-1.5 ${isFullscreen ? 'text-cyan-300' : 'text-shield-blue'}`}>
                      <SlidersHorizontal className="w-4 h-4" />
                      Kadrajı Genişlet / Gerçeği Gör Sürgüsü
                    </span>
                    <button
                      type="button"
                      onClick={() => setWarmupRevealPct((p) => (p >= 50 ? 0 : 100))}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-lab-navy text-white px-3 py-1.5 text-xs font-bold hover:bg-shield-blue transition"
                    >
                      <Expand className="w-3.5 h-3.5" />
                      {warmupRevealPct >= 50 ? 'Vitrini Tekrar Gör' : 'Kadrajı Genişlet / Gerçeği Gör'}
                    </button>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={warmupRevealPct}
                    onChange={(e) => setWarmupRevealPct(Number(e.target.value))}
                    className={`w-full cursor-pointer ${isFullscreen ? 'accent-cyan-400' : 'accent-shield-blue'}`}
                  />
                  <div
                    className={`flex justify-between text-[11px] font-bold ${
                      isFullscreen ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    <span>4.1A • Vitrin Köşesi</span>
                    <span>4.1B • Gerçek Kadraj</span>
                  </div>
                </div>
              ) : null
            }
            renderControls={({ isFullscreen, exitFullscreen }) => (
              <div className="space-y-4">
                {isFullscreen && (
                  <p className="text-xs text-slate-700 leading-relaxed">{MODUL4_WARMUP.instruction}</p>
                )}

                {!warmupGuess ? (
                  <div className="space-y-3">
                    <div className="max-w-3xl mx-auto rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-950 font-medium text-center">
                      Sahte Paylaşım Metni: “{MODUL4_WARMUP.stagedCaption}”
                    </div>
                    <div className={`grid grid-cols-1 ${isFullscreen ? '' : 'md:grid-cols-3 max-w-4xl mx-auto'} gap-2.5`}>
                      {MODUL4_WARMUP.options.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleWarmupOption(opt)}
                          className="text-left rounded-2xl border border-slate-200 bg-slate-50 hover:border-shield-blue hover:bg-blue-50 p-3.5 text-xs sm:text-sm font-semibold text-slate-800 transition"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-xs sm:text-sm text-emerald-950 leading-relaxed space-y-3">
                    <div>
                      <strong className="block mb-1 font-display">Büyük Keşif: Kurgulanmış Kusursuzluk!</strong>
                      {MODUL4_WARMUP.feedback}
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

          {/* Bölüm B: Kusursuzluk Mutfağının 4 Gizli Malzemesi */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <ChefHat className="w-4 h-4" />
              Bölüm B • Kusursuzluk Mutfağının 4 Gizli Malzemesi
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {MODULE4_INGREDIENTS.map((ing, idx) => (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => setActiveIngIdx(idx)}
                  className={`text-left rounded-2xl border p-3.5 transition ${
                    activeIngIdx === idx
                      ? 'border-shield-blue bg-blue-50 text-shield-blue font-bold'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold block">{ing.badge}</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 block">{ing.shortTitle}</span>
                </button>
              ))}
            </div>

            {activeIngredient.web2EmbedUrl ? (
              <Web2EmbedCard
                title={activeIngredient.title}
                description={activeIngredient.description}
                toolLabel="Etkileşimli Web 2.0 Kartları"
                embedUrl={activeIngredient.web2EmbedUrl}
                fallbackSlides={[
                  {
                    heading: activeIngredient.title,
                    body: activeIngredient.description,
                    tip: activeIngredient.tip,
                  },
                ]}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <div className="md:col-span-5 aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <SmartModuleImage
                    src={activeIngredient.imageUrl}
                    alt={activeIngredient.title}
                    title={activeIngredient.title}
                    subtitle={activeIngredient.tip}
                    badge={activeIngredient.badge}
                    tone="staged"
                    aspect="16/10"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-3">
                  <h3 className="font-display font-extrabold text-lg text-slate-900">{activeIngredient.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{activeIngredient.description}</p>
                  <div className="rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-xs font-bold text-teal-950">
                    {activeIngredient.tip}
                  </div>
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
                Etkinlik 4.2: Kazı-Kazan Gerçeklik Tuvaline Geç (5 Sahne)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ETKİNLİK 4.2 — HTML5 CANVAS KAZI-KAZAN GERÇEKLİK TUVALİ (5 SAHNE) */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-bold text-slate-900">
              5 Kazı-Kazan Sahnesi ({scenesDoneCount} / {MODULE4_CASES.length} Tamamlandı)
            </span>
            <div className="flex flex-wrap gap-2">
              {MODULE4_CASES.map((sc, idx) => {
                const done = Boolean(completedScenes[sc.id]);
                const active = sceneIdx === idx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSceneIdx(idx)}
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

          <ScratchRealityCanvas
            caseItem={activeScene}
            detectiveCode={user.detective_code}
            onCaseComplete={handleSceneComplete}
            hasNextCase={sceneIdx + 1 < MODULE4_CASES.length}
            onNextCase={() => {
              if (sceneIdx + 1 < MODULE4_CASES.length) {
                setSceneIdx((prev) => prev + 1);
              } else {
                setStep(3);
              }
            }}
          />

          {(isPrivileged || scenesDoneCount >= MODULE4_CASES.length) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition"
              >
                Etkinlik 4.3: Vitrin mi, Gerçek Değer mi? Oyununa Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ETKİNLİK 4.3 — "VİTRİN Mİ, GERÇEK DEĞER Mİ?" EŞLEŞTİRME OYUNU (6 İFADE -> 2 KUTU) */}
      {step === 3 && (
        <div className="space-y-6">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                  Etkinlik 4.3 • "Vitrin mi, Gerçek Değer mi?" (6 İfade → 2 Kutu)
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Göreli Yoksunluk Tuzağını Öz Değerden Ayır
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{MODUL4_MATCHING.instruction}</p>
              </div>
              <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3.5 py-2 rounded-xl">
                {matchCorrectCount} / {MODUL4_MATCHING.cards.length} Tamamlandı
              </span>
            </div>

            {matchNotice && (
              <div
                className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium ${
                  matchNotice.startsWith('Doğru')
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                {matchNotice}
              </div>
            )}

            {/* 6 İfade Kartı */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MODUL4_MATCHING.cards.map((card) => {
                const done = placedMatchCards[card.id]?.correct;
                const active = selectedMatchCard === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    draggable={!done}
                    onDragStart={() => {
                      setDragCardId(card.id);
                      setSelectedMatchCard(card.id);
                    }}
                    onClick={() => !done && setSelectedMatchCard(card.id)}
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
              {MODUL4_MATCHING.boxes.map((box) => {
                const here = MODUL4_MATCHING.cards.filter(
                  (c) => placedMatchCards[c.id]?.correct && placedMatchCards[c.id]?.boxId === box.id
                );
                const isVitrin = box.id === 'vitrin';
                return (
                  <div
                    key={box.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragCardId) handlePlaceMatchCard(dragCardId, box.id);
                      setDragCardId(null);
                    }}
                    onClick={() => selectedMatchCard && handlePlaceMatchCard(selectedMatchCard, box.id)}
                    className={`rounded-2xl border-2 border-dashed p-5 cursor-pointer transition space-y-3 ${
                      isVitrin
                        ? 'border-rose-300 hover:border-rose-500 bg-rose-50/40'
                        : 'border-emerald-300 hover:border-emerald-500 bg-emerald-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border ${
                          isVitrin ? 'border-rose-200 text-rose-800' : 'border-emerald-200 text-emerald-800'
                        }`}
                      >
                        {box.badge}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-700">{here.length} / 3</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900">{box.title}</h3>
                    <div className="space-y-1.5">
                      {here.map((item) => (
                        <div key={item.id} className="rounded-xl bg-white border border-slate-200 text-slate-800 px-3 py-2 text-xs font-semibold">
                          ✓ {item.feedback}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {(isPrivileged || allMatched) && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition"
                >
                  Etkinlik 4.4: Öz Değer Yansıtması ve 1000 XP Ekranına Geç
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ETKİNLİK 4.4 — ÖZ DEĞER YANSITMASI, 1000 XP VE MODÜL 5 KİLİT AÇMA */}
      {step === 4 && (
        <div className="space-y-8">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
                Adım 1 • Değerler Eğitimi Mini Yansıtması
              </span>
              <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                Mütevazılık, Tasarruf ve Öz Saygı
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{MODUL4_CLOSING.valuesQuestion}</p>
            </div>

            {valueWarning && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{valueWarning}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {MODUL4_CLOSING.valuesOptions.map((opt) => {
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
              <label className="block text-sm font-bold text-slate-900">{MODUL4_CLOSING.reflectionPrompt}</label>
              <textarea
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Örn: Parlak vitrinin dışında kalan dağınık otoparkı ve kabloları görünce gerçek hayatımın değerini fark ettim..."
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
                  onClick={handleFinishModule4}
                  className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
                >
                  <Trophy className="w-4 h-4" />
                  Modül 4’ü Tamamla ve 1000 XP ile Modül 5 Kilidini Aç (+250 XP)
                </button>
              </div>
            )}
          </section>

          {(closingCompleted || moduleAwarded) && (
            <section className="rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-2 border-emerald-400 p-6 sm:p-8 lab-card-shadow space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-emerald-900">
                  <SmartModuleImage
                    src={MODUL4_CLOSING.celebration.imageUrl}
                    alt="Modül 4 Kapanış Kutlaması"
                    title="1000 / 1000 XP • Eğitim Tamamlandı!"
                    subtitle="Modül 5: Dijital Direksiyon Kilidi Açıldı"
                    badge="1000 / 1000 XP"
                    variant="celebration"
                    aspect="16/10"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-emerald-400 shrink-0 bg-lab-navy">
                      <SmartModuleImage
                        src={MODUL4_CLOSING.celebration.badgeImageUrl}
                        alt={MODUL4_CLOSING.celebration.badgeTitle}
                        title={MODUL4_CLOSING.celebration.badgeTitle}
                        badge="ROZET 4"
                        variant="badge"
                        aspect="1/1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200/80 text-emerald-950 px-3 py-0.5 text-xs font-bold">
                        <Award className="w-3.5 h-3.5" />
                        +{MODUL4_CLOSING.celebration.xp} XP ({MODUL4_CLOSING.celebration.totalXp} / 1000 XP) • Yeni Rütbe:{' '}
                        {MODUL4_CLOSING.celebration.rankTitle}
                      </span>
                      <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                        Kazanılan Rozet: {MODUL4_CLOSING.celebration.badgeTitle}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{MODUL4_CLOSING.celebration.message}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/modul-5"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-6 py-3.5 text-sm font-extrabold hover:bg-emerald-800 transition shadow-md"
                    >
                      <Sparkles className="w-4 h-4" />
                      Modül 5: Dijital Direksiyon Sınavına Geç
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

export default function Modul4Page() {
  return (
    <AuthGuard>
      <Module4Content />
    </AuthGuard>
  );
}
