import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import SmartModuleImage from '../components/common/smart-module-image';
import Web2EmbedCard from '../components/common/web2-embed-card';
import { DefenseGearIcon } from '../components/common/student-character-card';
import ThreeSReelSimulator from '../components/modul3/three-s-reel-simulator';
import { getDefenseGearForModule } from '../data/character-gear-data';
import {
  MODUL3_BANNER,
  MODUL3_CLOSING,
  MODUL3_MATCHING,
  MODUL3_TRAFFIC_LIGHTS,
  MODUL3_WARMUP,
  MODULE3_CASES,
  MODULE3_WEAPONS,
} from '../data/modul3Data';
import { hookAudioEngine } from '../utils/hookAudioEngine';
import { saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';
import { useScrollTopOnChange } from '../hooks/useScrollTopOnChange';
import { clearActiveMeasurementAiLock } from '../utils/aiAccessPolicy';

const STEP_ITEMS = [
  { id: 1, title: 'Etkinlik 3.1', subtitle: 'Isınma ve İlk 3 Saniyenin 4 Silahı' },
  { id: 2, title: 'Etkinlik 3.2', subtitle: '3S Kanca Kırıcı (6 Dikey Video)' },
  { id: 3, title: 'Etkinlik 3.3', subtitle: 'Bilişsel Darbeyi Boz! (Eşleştirme)' },
  { id: 4, title: 'Etkinlik 3.4', subtitle: 'Öz Denetim Yansıtması ve Rozet' },
];

function Module3Content() {
  const { user, role, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-3');
  useEffect(() => {
    clearActiveMeasurementAiLock();
  }, []);
  const isPrivileged =
    role === 'admin' || role === 'jury_demo' || role === 'demo' || user?.group_type === 'demo';

  const [step, setStep] = useState(1);

  // Etkinlik 3.1: 6 sn Isınma Klibi
  const [clipState, setClipState] = useState('idle'); // idle | playing | done
  const [clipSec, setClipSec] = useState(0);
  const clipAskRef = useRef(performance.now());
  const [warmupFeeling, setWarmupFeeling] = useState(null);
  const [activeWeaponIdx, setActiveWeaponIdx] = useState(0);

  // Etkinlik 3.2: 6 Video
  const [videoIdx, setVideoIdx] = useState(0);
  const [completedVideos, setCompletedVideos] = useState({});

  useScrollTopOnChange([step, videoIdx]);

  // Etkinlik 3.3: 6 Kart -> 4 Kutu Safsata Eşleştirme
  const [selectedMatchCard, setSelectedMatchCard] = useState(MODUL3_MATCHING.cards[0].id);
  const [dragCardId, setDragCardId] = useState(null);
  const [placedMatchCards, setPlacedMatchCards] = useState({});
  const [matchingAttempts, setMatchingAttempts] = useState(0);
  const [matchNotice, setMatchNotice] = useState('');
  const [matchSaved, setMatchSaved] = useState(false);

  // Etkinlik 3.4: Yansıtma & Rozet
  const [selectedValues, setSelectedValues] = useState([]);
  const [valueWarning, setValueWarning] = useState('');
  const [reflectionText, setReflectionText] = useState('');
  const [closingCompleted, setClosingCompleted] = useState(false);

  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-3') : false
  );

  // 6 saniyelik ısınma klibi zamanlayıcısı
  useEffect(() => {
    if (clipState !== 'playing') return undefined;
    const started = performance.now();
    let switchedCalm = false;

    const timer = window.setInterval(() => {
      const elapsed = (performance.now() - started) / 1000;
      if (elapsed >= MODUL3_WARMUP.hookPhaseEndSec && !switchedCalm) {
        switchedCalm = true;
        hookAudioEngine.stop();
      }
      if (elapsed >= MODUL3_WARMUP.durationSec) {
        setClipSec(MODUL3_WARMUP.durationSec);
        setClipState('done');
        clipAskRef.current = performance.now();
        hookAudioEngine.stop();
        window.clearInterval(timer);
        return;
      }
      setClipSec(elapsed);
    }, 80);

    return () => {
      window.clearInterval(timer);
      hookAudioEngine.stop();
    };
  }, [clipState]);

  useEffect(() => {
    return () => hookAudioEngine.stop();
  }, [step]);

  const videosDoneCount = useMemo(
    () => MODULE3_CASES.filter((v) => Boolean(completedVideos[v.id])).length,
    [completedVideos]
  );

  const matchCorrectCount = Object.values(placedMatchCards).filter((m) => m.correct).length;
  const allMatched = matchCorrectCount >= MODUL3_MATCHING.cards.length;

  const canAccessStep = (target) => {
    if (isPrivileged || moduleAwarded) return true;
    if (target === 1) return true;
    if (target === 2) return Boolean(warmupFeeling);
    if (target === 3) return videosDoneCount >= MODULE3_CASES.length;
    if (target === 4) return allMatched;
    return false;
  };

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 3 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-2"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 2’ye Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleStartWarmupClip = () => {
    setClipSec(0);
    setClipState('playing');
    hookAudioEngine.start('countdown_alarm');
  };

  const handlePickWarmupFeeling = async (opt) => {
    if (warmupFeeling) return;
    const ms = Math.max(150, Math.round(performance.now() - clipAskRef.current));
    setWarmupFeeling(opt.id);
    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-3',
      module_no: 3,
      item_id: 'm3_warmup',
      interaction_type: 'modul3_warmup',
      score: 1,
      payload: { feeling: opt.id, decision_ms: ms },
    });
  };

  const handleVideoCompleted = (caseId, payload) => {
    setCompletedVideos((prev) => ({ ...prev, [caseId]: payload }));
  };

  const handlePlaceMatchCard = async (cardId, boxId) => {
    const card = MODUL3_MATCHING.cards.find((c) => c.id === cardId);
    if (!card || placedMatchCards[card.id]?.correct) return;

    const nextAttempts = matchingAttempts + 1;
    setMatchingAttempts(nextAttempts);

    if (card.box === boxId) {
      const nextPlaced = {
        ...placedMatchCards,
        [card.id]: { boxId, correct: true, feedback: card.feedback },
      };
      setPlacedMatchCards(nextPlaced);
      setMatchNotice(`Doğru Kutu! ${card.feedback}`);

      const nextCard = MODUL3_MATCHING.cards.find((c) => c.id !== card.id && !nextPlaced[c.id]?.correct);
      if (nextCard) setSelectedMatchCard(nextCard.id);

      const doneCount = Object.values(nextPlaced).filter((x) => x.correct).length;
      if (doneCount >= MODUL3_MATCHING.cards.length && !matchSaved) {
        setMatchSaved(true);
        await saveModuleInteraction({
          detective_code: user.detective_code,
          module_id: 'modul-3',
          module_no: 3,
          item_id: 'm3_matching',
          interaction_type: 'modul3_matching',
          score: doneCount,
          payload: { matching_score: doneCount, attempts: nextAttempts },
        });
      }
    } else {
      setMatchNotice('Bu cümle o kutuya ait değil; kanıta dayanmayan iddianın türünü tekrar kontrol et!');
    }
  };

  const handleToggleValue = (opt) => {
    if (!opt.isCorrect) {
      setValueWarning(opt.warning || 'Hatırla! İlk 3 saniyede acele ettiren ekranlara dur de.');
      return;
    }
    setValueWarning('');
    setSelectedValues((prev) => (prev.includes(opt.id) ? prev.filter((i) => i !== opt.id) : [...prev, opt.id]));
  };

  const valuesValid = selectedValues.length === 2;
  const reflectionValid = reflectionText.trim().length >= 10;

  const handleFinishModule3 = async () => {
    if (!valuesValid || !reflectionValid || closingCompleted) return;
    setClosingCompleted(true);

    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-3',
      module_no: 3,
      item_id: 'm3_closing',
      interaction_type: 'modul3_closing',
      score: matchCorrectCount,
      payload: {
        selected_values: selectedValues,
        reflection_text: reflectionText.trim(),
      },
    });

    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule(
        'modul-3',
        MODUL3_CLOSING.celebration.xp,
        'uc-saniye-kalkani',
        { modul3: 92, ucSaniyeFreni: 92 },
        { rank_title: MODUL3_CLOSING.celebration.rankTitle }
      );
    }
  };

  const activeWeapon = MODULE3_WEAPONS[activeWeaponIdx] || MODULE3_WEAPONS[0];
  const activeVideoCase = MODULE3_CASES[videoIdx] || MODULE3_CASES[0];
  const isWarmupHookPhase = clipState === 'playing' && clipSec < MODUL3_WARMUP.hookPhaseEndSec;
  const unlockedGear = getDefenseGearForModule('modul-3');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* 16:9 Kapak Banner */}
      <div className="rounded-3xl bg-lab-navy text-white overflow-hidden lab-card-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-auto bg-slate-900">
            <SmartModuleImage
              src={MODUL3_BANNER.imageUrl}
              alt={MODUL3_BANNER.title}
              title={MODUL3_BANNER.title}
              subtitle="6 Dikey Video • Çift Katmanlı 3S Protokolü"
              badge="MODÜL 3 LABORATUVARI"
              variant="banner"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <ShieldAlert className="w-4 h-4" />
                Modül 3 • İlk 3 Saniye Kancası ve 3S Protokolü
              </span>
              <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">{MODUL3_BANNER.title}</h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{MODUL3_BANNER.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Video Otopsisi</span>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {videosDoneCount} / {MODULE3_CASES.length} Video
                </span>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Safsata Eşleştirme</span>
                <span className="font-mono font-bold text-teal-300 text-sm">
                  {matchCorrectCount} / {MODUL3_MATCHING.cards.length} Kart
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

      {/* ETKİNLİK 3.1 — 6 SN CANLI ISINMA KLİBİ + 4 SİLAH KARTI */}
      {step === 1 && (
        <div className="space-y-8">
          {/* Bölüm A: 6 Saniyelik Canlı Isınma Klibi */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  Bölüm A • 6 Saniyelik Canlı Deney
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">{MODUL3_WARMUP.title}</h2>
              </div>
              <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3.5 py-2 rounded-xl">
                {clipSec.toFixed(1)}s / {MODUL3_WARMUP.durationSec}.0s
              </span>
            </div>

            <div
              className={`rounded-3xl border-4 p-8 sm:p-10 text-center transition-all duration-300 ${
                clipState === 'idle'
                  ? 'border-slate-300 bg-slate-900 text-white'
                  : isWarmupHookPhase
                    ? 'border-rose-500 bg-gradient-to-br from-rose-700 via-red-800 to-amber-700 text-white animate-pulse'
                    : 'border-emerald-400 bg-emerald-50 text-emerald-950'
              }`}
            >
              {clipState === 'idle' ? (
                <div className="space-y-4">
                  <p className="text-sm text-slate-300 max-w-lg mx-auto">
                    Başlata bastığında ilk 3,5 saniye yüksek alarm flaşı ve kinetik yazı açılır; ardından 6. saniyede
                    sakin kalkan moduna geçer.
                  </p>
                  <button
                    type="button"
                    onClick={handleStartWarmupClip}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-600 text-white px-6 py-3 text-sm font-bold hover:bg-rose-700 transition shadow-lg"
                  >
                    <Play className="w-4 h-4" />
                    Isınma Klibini Başlat
                  </button>
                </div>
              ) : isWarmupHookPhase ? (
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-amber-300 text-slate-950 px-3 py-1 font-mono text-xs font-extrabold">
                    0.0s – 3.5s • BİLİŞSEL DARBE ANI!
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-amber-300 animate-hook-bounce">
                    {MODUL3_WARMUP.hookHeadline}
                  </h3>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-emerald-200 text-emerald-950 px-3 py-1 font-mono text-xs font-bold">
                    3.5s – 6.0s • ZİHİN SAKİNLEŞTİ
                  </span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-emerald-950">
                    {MODUL3_WARMUP.calmHeadline}
                  </h3>
                </div>
              )}
            </div>

            {clipState === 'done' && (
              <div className="space-y-4 pt-2">
                <p className="text-sm font-bold text-slate-900">{MODUL3_WARMUP.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {MODUL3_WARMUP.options.map((opt) => {
                    const picked = warmupFeeling === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(warmupFeeling)}
                        onClick={() => handlePickWarmupFeeling(opt)}
                        className={`text-left rounded-2xl border p-4 text-xs sm:text-sm font-semibold transition ${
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

                {warmupFeeling && (
                  <div className="rounded-2xl bg-blue-50 border border-blue-200 p-5 text-sm text-slate-800 leading-relaxed">
                    <strong className="text-shield-blue block mb-1">Bilimsel Açıklama: Bilişsel Darbe ve Sıkışma</strong>
                    {MODUL3_WARMUP.feedback}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Bölüm B: İlk 3 Saniyenin 4 Görsel-İşitsel Silahı + 3S Trafik Işığı Özeti */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <Zap className="w-4 h-4" />
              Bölüm B • İlk 3 Saniyenin 4 Görsel-İşitsel Silahı
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {MODULE3_WEAPONS.map((w, idx) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setActiveWeaponIdx(idx)}
                  className={`text-left rounded-2xl border p-3.5 transition ${
                    activeWeaponIdx === idx
                      ? 'border-shield-blue bg-blue-50 text-shield-blue font-bold'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold block">{w.badge}</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 block">
                    {w.title.replace(/^Silah\s+\d+\s*[—-]\s*/i, '')}
                  </span>
                </button>
              ))}
            </div>

            {activeWeapon.web2EmbedUrl ? (
              <Web2EmbedCard
                title={activeWeapon.title}
                description={activeWeapon.description}
                toolLabel="Etkileşimli Web 2.0 Kartları"
                embedUrl={activeWeapon.web2EmbedUrl}
                fallbackSlides={[
                  {
                    heading: activeWeapon.title,
                    body: activeWeapon.description,
                    tip: activeWeapon.defense,
                  },
                ]}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <div className="md:col-span-5 aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <SmartModuleImage
                    src={activeWeapon.imageUrl}
                    alt={activeWeapon.title}
                    title={activeWeapon.title}
                    subtitle={activeWeapon.defense}
                    badge={activeWeapon.badge}
                    variant="banner"
                    aspect="16/10"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-3">
                  <h3 className="font-display font-extrabold text-lg text-slate-900">{activeWeapon.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{activeWeapon.description}</p>
                  <div className="rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-xs font-bold text-teal-950">
                    {activeWeapon.defense}
                  </div>
                </div>
              </div>
            )}

            {/* 3S Trafik Işığı Özet Şeridi */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {MODUL3_TRAFFIC_LIGHTS.map((tl) => {
                const cls =
                  tl.color === 'red'
                    ? 'bg-rose-50 border-rose-300 text-rose-950'
                    : tl.color === 'amber'
                      ? 'bg-amber-50 border-amber-300 text-amber-950'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-950';
                return (
                  <div key={tl.code} className={`rounded-2xl border p-4 ${cls}`}>
                    <span className="font-mono text-xs font-extrabold block mb-1">{tl.code}</span>
                    <p className="text-xs leading-relaxed">{tl.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!canAccessStep(2)}
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition disabled:opacity-40"
              >
                Etkinlik 3.2: 3S Kanca Kırıcı Simülatörüne Geç (6 Video)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ETKİNLİK 3.2 — 6 DİKEY VİDEO SİMÜLATÖRÜ */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-bold text-slate-900">
              6 Kısa Dikey Video ({videosDoneCount} / {MODULE3_CASES.length} Çözüldü)
            </span>
            <div className="flex flex-wrap gap-2">
              {MODULE3_CASES.map((v, idx) => {
                const done = Boolean(completedVideos[v.id]);
                const active = videoIdx === idx;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVideoIdx(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-shield-blue bg-blue-50 text-shield-blue'
                        : done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    {v.code}
                  </button>
                );
              })}
            </div>
          </div>

          <ThreeSReelSimulator
            caseItem={activeVideoCase}
            detectiveCode={user.detective_code}
            onCaseComplete={handleVideoCompleted}
            hasNextCase={videoIdx + 1 < MODULE3_CASES.length}
            onNextCase={() => {
              if (videoIdx + 1 < MODULE3_CASES.length) {
                setVideoIdx((prev) => prev + 1);
              } else {
                setStep(3);
              }
            }}
          />

          {(isPrivileged || videosDoneCount >= MODULE3_CASES.length) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition"
              >
                Etkinlik 3.3: Bilişsel Darbeyi Boz! Bölümüne Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ETKİNLİK 3.3 — SAFSATA EŞLEŞTİRME (6 KART -> 4 KUTU) */}
      {step === 3 && (
        <div className="space-y-6">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                  Etkinlik 3.3 • "Bilişsel Darbeyi Boz!" (6 Kart → 4 Kutu)
                </span>
                <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                  Mantık Safsatalarını Kutuyla Eşleştir
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{MODUL3_MATCHING.instruction}</p>
              </div>
              <span className="font-mono text-xs font-bold bg-slate-900 text-white px-3.5 py-2 rounded-xl">
                {matchCorrectCount} / {MODUL3_MATCHING.cards.length} Tamamlandı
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {MODUL3_MATCHING.cards.map((card) => {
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
                      {card.id.toUpperCase()} {done ? '• Yerleştirildi ✓' : active ? '• Seçili Cümle' : ''}
                    </span>
                    “{card.text}”
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MODUL3_MATCHING.boxes.map((box) => {
                const here = MODUL3_MATCHING.cards.filter(
                  (c) => placedMatchCards[c.id]?.correct && placedMatchCards[c.id]?.boxId === box.id
                );
                return (
                  <div
                    key={box.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragCardId) handlePlaceMatchCard(dragCardId, box.id);
                      setDragCardId(null);
                    }}
                    onClick={() => selectedMatchCard && handlePlaceMatchCard(selectedMatchCard, box.id)}
                    className="rounded-2xl border-2 border-dashed border-slate-300 hover:border-shield-blue bg-slate-50 p-5 cursor-pointer transition space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">{box.title}</h3>
                      <span className="font-mono text-xs font-bold bg-white border border-slate-200 px-2.5 py-0.5 rounded-lg">
                        {here.length}
                      </span>
                    </div>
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

            {(isPrivileged || allMatched) && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition"
                >
                  Etkinlik 3.4: Öz Denetim Yansıtması ve Rozete Geç
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ETKİNLİK 3.4 — ÖZ DENETİM & SABIR YANSITMASI VE ROZET EKRANI */}
      {step === 4 && (
        <div className="space-y-8">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
                Adım 1 • Değerler Eğitimi Mini Yansıtması
              </span>
              <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                Öz Denetim, Sabır ve Sorumluluk
              </h2>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{MODUL3_CLOSING.valuesQuestion}</p>
            </div>

            {valueWarning && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{valueWarning}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {MODUL3_CLOSING.valuesOptions.map((opt) => {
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
              <label className="block text-sm font-bold text-slate-900">{MODUL3_CLOSING.reflectionPrompt}</label>
              <textarea
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Örn: Siren sesi ve zıplayan yazılar gidince cümlede hiçbir kanıt olmadığını hemen gördüm..."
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
                  onClick={handleFinishModule3}
                  className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
                >
                  <Trophy className="w-4 h-4" />
                  Modül 3’ü Tamamla ve Kanca Kırıcı Rozetini Al (+250 XP)
                </button>
              </div>
            )}
          </section>

          {(closingCompleted || moduleAwarded) && (
            <section className="rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-2 border-emerald-300 p-6 sm:p-8 lab-card-shadow space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-emerald-900">
                  <SmartModuleImage
                    src={MODUL3_CLOSING.celebration.imageUrl}
                    alt="Modül 3 Kapanış Kutlaması"
                    title="Modül 3 Başarıyla Tamamlandı!"
                    subtitle="750 / 1000 XP • Kanca Uzmanı"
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
                        src={MODUL3_CLOSING.celebration.badgeImageUrl}
                        alt={MODUL3_CLOSING.celebration.badgeTitle}
                        title={MODUL3_CLOSING.celebration.badgeTitle}
                        badge="ROZET 3"
                        variant="badge"
                        aspect="1/1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200/80 text-emerald-950 px-3 py-0.5 text-xs font-bold">
                        <Award className="w-3.5 h-3.5" />
                        +{MODUL3_CLOSING.celebration.xp} XP • Yeni Rütbe: {MODUL3_CLOSING.celebration.rankTitle}
                      </span>
                      <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
                        Kazanılan Rozet: {MODUL3_CLOSING.celebration.badgeTitle}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{MODUL3_CLOSING.celebration.message}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/modul-4"
                      className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 text-sm font-bold hover:bg-blue-800 transition shadow-sm"
                    >
                      <Sparkles className="w-4 h-4" />
                      Modül 4’e Geç: Kurgulanmış Kusursuzluk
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

export default function Modul3Page() {
  return (
    <AuthGuard>
      <Module3Content />
    </AuthGuard>
  );
}
