import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import SmartModuleImage from '../common/smart-module-image';
import Web2EmbedCard from '../common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../common/activity-fullscreen-shell';
import { saveModuleInteraction } from '../../services/dataAdapter';

export default function TripleContextCurtain({
  scenario,
  detectiveCode,
  onScenarioComplete,
  onNextScenario,
  hasNextScenario = true,
}) {
  const startRef = useRef(performance.now());

  // 1: Perde Kapalı (İlk sıfat seçimi)
  // 2: Sahte Bellek Testi (Nötr metin GEÇİCİ OLARAK GİZLİ!)
  // 3: Üçlü Bağlam Perdesi Açık + Sahte Bellek Otopsi Raporu
  // 4: İkinci Yargı Güncellemesi & Adil Yargı Kartı
  const [microStep, setMicroStep] = useState(1);

  const [initialAdjectives, setInitialAdjectives] = useState([]);
  const [memoryAnswers, setMemoryAnswers] = useState({}); // { fmId: 'inText' | 'notInText' }
  const [sliderValue, setSliderValue] = useState(scenario.initialFrame === 'b' ? 100 : 0);
  const [sliderInteractions, setSliderInteractions] = useState(0);

  const [finalAdjectives, setFinalAdjectives] = useState([]);
  const [finalLocked, setFinalLocked] = useState(false);

  useEffect(() => {
    startRef.current = performance.now();
    setMicroStep(1);
    setInitialAdjectives([]);
    setMemoryAnswers({});
    setSliderValue(scenario.initialFrame === 'b' ? 100 : 0);
    setSliderInteractions(0);
    setFinalAdjectives([]);
    setFinalLocked(false);
  }, [scenario.id, scenario.initialFrame]);

  const initialFrameKey = scenario.initialFrame === 'b' ? 'b' : 'a';
  const initialTone = initialFrameKey === 'b' ? 'warm' : 'cold';

  const countPolarized = (labels) =>
    labels.filter((lbl) => scenario.adjectives.find((a) => a.label === lbl)?.isPolarized).length;

  const initialPolarizedCount = useMemo(
    () => countPolarized(initialAdjectives),
    [initialAdjectives, scenario.adjectives]
  );

  // Sahte Bellek hata puanı (her yanlış işaretlenen Sahte Bellek tuzağı +1 hata; 0–2)
  const memoryEvaluation = useMemo(() => {
    let errors = 0;
    const details = scenario.falseMemoryItems.map((item) => {
      const userChoice = memoryAnswers[item.id];
      const userSaidInText = userChoice === 'inText';
      const correct = userSaidInText === item.inText;
      if (item.isTrap && userSaidInText) {
        errors += 1;
      }
      return {
        id: item.id,
        statement: item.statement,
        userChoice,
        inText: item.inText,
        isTrap: item.isTrap,
        correct,
        explanation: item.explanation,
      };
    });
    return { errors, details };
  }, [memoryAnswers, scenario.falseMemoryItems]);

  const toggleAdj = (currentList, setFn, label) => {
    if (currentList.includes(label)) {
      setFn(currentList.filter((l) => l !== label));
    } else if (currentList.length < 2) {
      setFn([...currentList, label]);
    }
  };

  // Adım 3 & 4'te hangi görsel aktif
  const activeFrameFromSlider = sliderValue < 34 ? 'a' : sliderValue <= 66 ? 'c' : 'b';
  const displayedFrameKey = microStep < 3 ? initialFrameKey : activeFrameFromSlider;

  const framesByKey = {
    a: {
      key: 'a',
      val: 0,
      label: 'Soğuk / Tekinsiz (A)',
      shortTitle: 'Soğuk A',
      tone: 'cold',
      src: scenario.images.a,
    },
    c: {
      key: 'c',
      val: 50,
      label: 'Ham Gün Işığı (C)',
      shortTitle: 'Ham Gün Işığı C',
      tone: 'neutral',
      src: scenario.images.c,
    },
    b: {
      key: 'b',
      val: 100,
      label: 'Sıcak / Halo (B)',
      shortTitle: 'Sıcak Halo B',
      tone: 'warm',
      src: scenario.images.b,
    },
  };
  const frameMeta = framesByKey[displayedFrameKey];
  const orderedFrames = [framesByKey.a, framesByKey.c, framesByKey.b];

  const handleMoveCurtain = (nextVal) => {
    setSliderValue(nextVal);
    setSliderInteractions((prev) => prev + 1);
  };

  const handleOpenCurtain = () => {
    if (Object.keys(memoryAnswers).length < scenario.falseMemoryItems.length) return;
    setMicroStep(3);
  };

  const handleSaveFinalJudgment = async () => {
    if (finalAdjectives.length !== 2 || finalLocked) return;
    setFinalLocked(true);

    const finalPolarized = countPolarized(finalAdjectives);
    const shift = initialPolarizedCount - finalPolarized;
    const durationSec = Math.max(3, Math.round((performance.now() - startRef.current) / 1000));

    const payload = {
      scenario_id: scenario.code,
      caseId: scenario.id,
      initial_frame: initialFrameKey === 'b' ? 'B (Sıcak/Halo)' : 'A (Soğuk/Tekinsiz)',
      initial_adjectives: initialAdjectives,
      initial_polarized_count: initialPolarizedCount,
      false_memory_errors: memoryEvaluation.errors,
      false_memory_details: memoryEvaluation.details,
      final_adjectives: finalAdjectives,
      final_polarized_count: finalPolarized,
      polarized_bias_shift: shift,
      slider_interactions: sliderInteractions,
      duration_sec: durationSec,
    };

    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-2',
      module_no: 2,
      item_id: scenario.id,
      interaction_type: 'modul2_curtain_scenario',
      score: Math.max(0, 2 - memoryEvaluation.errors),
      payload,
    });

    if (onScenarioComplete) {
      onScenarioComplete(scenario.id, payload);
    }
  };

  const allMemoryAnswered = Object.keys(memoryAnswers).length >= scenario.falseMemoryItems.length;

  return (
    <ActivityFullscreenShell
      badge={scenario.code}
      title={scenario.title}
      statusText={`Adım ${microStep}/4`}
      resetScrollKey={`${scenario.id}-${microStep}`}
      normalWrapperClassName="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lab-card-shadow space-y-6"
      normalBodyClassName="space-y-6"
      renderNormalHeader={() => (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-teal-50 text-immune-teal px-3 py-1 text-xs font-bold">
                {scenario.code} • Zorluk: {scenario.difficulty}
              </span>
              <span className="rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-xs font-bold">
                İlk Işık: {initialFrameKey === 'b' ? 'Sıcak / Halo (B)' : 'Soğuk / Tekinsiz (A)'}
              </span>
            </div>
            <h2 className="mt-1.5 font-display font-extrabold text-xl text-slate-900">{scenario.title}</h2>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
            {[
              { id: 1, label: '1. İlk İzlenim' },
              { id: 2, label: '2. Sahte Bellek' },
              { id: 3, label: '3. Üçlü Perde' },
              { id: 4, label: '4. Adil Yargı' },
            ].map((st) => (
              <span
                key={st.id}
                className={`px-2.5 py-1 rounded-lg border ${
                  microStep === st.id
                    ? 'bg-lab-navy text-white border-lab-navy'
                    : microStep > st.id
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                }`}
              >
                {st.label}
              </span>
            ))}
          </div>
        </div>
      )}
      renderStage={({ isFullscreen, toggleFullscreen }) => (
        <div
          className={
            isFullscreen
              ? 'relative rounded-xl overflow-hidden border border-slate-700 bg-slate-900 stage-fit-16-9'
              : 'relative rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-900 aspect-[16/9] max-h-[380px] mx-auto w-full'
          }
        >
          {microStep < 3 ? (
            <>
              <SmartModuleImage
                src={frameMeta.src}
                alt={`${scenario.title} - ${frameMeta.label}`}
                title={scenario.title}
                subtitle={frameMeta.label}
                badge={`PERDE KAPALI • ${frameMeta.label}`}
                tone={frameMeta.tone}
                aspect="16/9"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 z-20 rounded-full bg-slate-950/85 text-amber-300 px-3 py-1 text-xs font-bold inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                Üçlü Perde Kilitli
              </div>
            </>
          ) : (
            <>
              {orderedFrames.map((fr) => {
                const isActive = displayedFrameKey === fr.key;
                return (
                  <div
                    key={`${scenario.id}-${fr.key}`}
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    <SmartModuleImage
                      src={fr.src}
                      alt={`${scenario.title} - ${fr.label}`}
                      title={scenario.title}
                      subtitle={fr.label}
                      badge={fr.label}
                      tone={fr.tone}
                      aspect="16/9"
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
              <div className="absolute top-3 left-3 z-20 rounded-full bg-slate-950/80 text-white px-3 py-1 text-xs font-bold border border-white/15">
                {frameMeta.label}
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
        microStep >= 3 ? (
          isFullscreen ? (
            <div className="shrink-0 bg-slate-900/95 border border-slate-700 rounded-xl px-3 py-2 text-white space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Üçlü Bağlam Perdesi
                </span>
                <span className="font-mono text-slate-400">Etkileşim: {sliderInteractions}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => handleMoveCurtain(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="grid grid-cols-3 gap-1.5">
                {orderedFrames.map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => handleMoveCurtain(btn.val)}
                    className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition truncate ${
                      displayedFrameKey === btn.key
                        ? 'border-cyan-400 bg-shield-blue text-white'
                        : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {btn.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3 mt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-800">
                <span className="inline-flex items-center gap-1.5 text-shield-blue">
                  <SlidersHorizontal className="w-4 h-4" />
                  Üçlü Bağlam Perdesi Açık (Sürgüyü Kaydır, Sekme veya Kare Seç)
                </span>
                <span className="font-mono text-slate-500">Perde etkileşimi: {sliderInteractions}</span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => handleMoveCurtain(Number(e.target.value))}
                className="w-full accent-shield-blue cursor-pointer"
              />

              <div className="grid grid-cols-3 gap-2">
                {orderedFrames.map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => handleMoveCurtain(btn.val)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      displayedFrameKey === btn.key
                        ? 'border-shield-blue bg-shield-blue text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {orderedFrames.map((thumb) => {
                  const isActive = displayedFrameKey === thumb.key;
                  return (
                    <button
                      key={`thumb-${scenario.id}-${thumb.key}`}
                      type="button"
                      onClick={() => handleMoveCurtain(thumb.val)}
                      className={`group text-left rounded-xl overflow-hidden border-2 transition bg-white ${
                        isActive
                          ? 'border-shield-blue ring-2 ring-blue-200 shadow-sm'
                          : 'border-slate-200 hover:border-slate-400 opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                        <SmartModuleImage
                          src={thumb.src}
                          alt={`${scenario.title} - ${thumb.shortTitle}`}
                          title={thumb.shortTitle}
                          badge={thumb.shortTitle}
                          tone={thumb.tone}
                          aspect="16/9"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                        />
                      </div>
                      <div
                        className={`px-2 py-1.5 text-[11px] font-bold text-center truncate ${
                          isActive ? 'bg-blue-50 text-shield-blue' : 'text-slate-700'
                        }`}
                      >
                        {thumb.shortTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )
        ) : null
      }
      renderControls={({ isFullscreen }) => (
        <div className={isFullscreen ? 'space-y-3' : 'space-y-6'}>
          {/* Sabit Nötr Türkçe Haber Cümlesi (Adım 2'de GEÇİCİ OLARAK GİZLİ!) */}
          {microStep === 2 ? (
            <div className="rounded-2xl bg-amber-50 border-2 border-dashed border-amber-300 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-center gap-2.5">
              <EyeOff className="w-5 h-5 text-amber-700 shrink-0" />
              <span>
                <strong>Deneysel Körleme Aktif:</strong> Haber metni bu adımda geçici olarak gizlendi! Fotoğrafa bakarak
                aşağıdaki cümlelerden hangilerinin az önce okuduğun metinde gerçekten geçtiğini hafızandan işaretle.
              </span>
            </div>
          ) : (
            <div className="rounded-2xl bg-blue-50/70 border border-blue-200 px-4 py-3 text-xs sm:text-sm text-slate-900 flex items-start gap-2.5">
              <Eye className="w-4 h-4 text-shield-blue shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-shield-blue block mb-0.5">
                  Sabit Nötr Haber Cümlesi
                </span>
                <p className="font-medium leading-relaxed">“{scenario.neutralText}”</p>
              </div>
            </div>
          )}

          {/* MİKRO ADIM 1: İlk İzlenim ve 9'lu Havuzdan 2 Sıfat Seçimi */}
          {microStep === 1 && (
            <div className="space-y-3 pt-1">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                  Mikro Adım 1 • İlk İzlenim ve Sıfat Seçimi
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Bu sahneyi tanımlamak için 9 kelimeden sana en uygun <strong>2 sıfatı</strong> seç (
                  {initialAdjectives.length}/2):
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {scenario.adjectives.map((adj) => {
                  const picked = initialAdjectives.includes(adj.label);
                  return (
                    <button
                      key={adj.id}
                      type="button"
                      onClick={() => toggleAdj(initialAdjectives, setInitialAdjectives, adj.label)}
                      className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                        picked
                          ? 'border-shield-blue bg-blue-50 text-shield-blue ring-2 ring-blue-200'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {adj.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={initialAdjectives.length !== 2}
                  onClick={() => setMicroStep(2)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-blue-800 transition disabled:opacity-40"
                >
                  Sahte Bellek Kontrolüne Geç
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* MİKRO ADIM 2: Sahte Bellek Testi */}
          {microStep === 2 && (
            <div className="space-y-3 pt-1">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                  Mikro Adım 2 • Sahte Bellek Testi ("Bu Bilgi Metinde Geçiyor muydu?")
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Her cümle için hafızana göre seçim yap ({Object.keys(memoryAnswers).length}/
                  {scenario.falseMemoryItems.length}):
                </p>
              </div>

              <div className="space-y-2.5">
                {scenario.falseMemoryItems.map((item, idx) => {
                  const ans = memoryAnswers[item.id];
                  return (
                    <div key={item.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900">
                        {idx + 1}. “{item.statement}”
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setMemoryAnswers((prev) => ({ ...prev, [item.id]: 'inText' }))}
                          className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                            ans === 'inText'
                              ? 'border-shield-blue bg-shield-blue text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          Metinde Vardı
                        </button>
                        <button
                          type="button"
                          onClick={() => setMemoryAnswers((prev) => ({ ...prev, [item.id]: 'notInText' }))}
                          className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                            ans === 'notInText'
                              ? 'border-immune-teal bg-immune-teal text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          Metinde Yoktu
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!allMemoryAnswered}
                  onClick={handleOpenCurtain}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-immune-teal text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
                >
                  Üçlü Bağlam Perdesini Aç!
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* MİKRO ADIM 3: Üçlü Bağlam Perdesi Keşfi & Sahte Bellek Otopsi Raporu */}
          {microStep >= 3 && (
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                  Mikro Adım 3 • Sahte Bellek Otopsi Raporu
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold font-mono ${
                    memoryEvaluation.errors === 0
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-100 text-amber-950'
                  }`}
                >
                  Sahte Bellek Hatası: {memoryEvaluation.errors} / 2
                </span>
              </div>

              <div className="space-y-2">
                {memoryEvaluation.details.map((d) => (
                  <div
                    key={d.id}
                    className={`rounded-2xl border p-3 text-xs ${
                      d.inText
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                      <span className="font-bold">“{d.statement}”</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          d.inText ? 'bg-emerald-200 text-emerald-950' : 'bg-amber-200 text-amber-950'
                        }`}
                      >
                        {d.inText ? 'Metinde Gerçekten Vardı' : 'Sahte Bellek Tuzağı'}
                      </span>
                    </div>
                    <p className="opacity-90">{d.explanation}</p>
                  </div>
                ))}
              </div>

              {microStep === 3 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      handleMoveCurtain(50);
                      setMicroStep(4);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-shield-blue transition"
                  >
                    Mikro Adım 4: İkinci Yargı Güncellemesine Geç
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MİKRO ADIM 4: İkinci Yargı Güncellemesi & Adil Yargı Kartı */}
          {microStep === 4 && (
            <div className="space-y-4 pt-3 border-t border-slate-200">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                  Mikro Adım 4 • İkinci Yargı Güncellemesi
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Gerçek gün ışığını ve kanıtları gördükten sonra şimdi hangi <strong>2 sıfatı</strong> seçersin? (
                  {finalAdjectives.length}/2) — İlk seçtiklerin:{' '}
                  <strong className="text-slate-800">{initialAdjectives.join(', ')}</strong>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {scenario.adjectives.map((adj) => {
                  const picked = finalAdjectives.includes(adj.label);
                  return (
                    <button
                      key={`final-${adj.id}`}
                      type="button"
                      disabled={finalLocked}
                      onClick={() => toggleAdj(finalAdjectives, setFinalAdjectives, adj.label)}
                      className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                        picked
                          ? 'border-immune-teal bg-teal-50 text-teal-950 ring-2 ring-teal-200'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-60'
                      }`}
                    >
                      {adj.label}
                    </button>
                  );
                })}
              </div>

              {!finalLocked && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={finalAdjectives.length !== 2}
                    onClick={handleSaveFinalJudgment}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-immune-teal text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-teal-700 transition disabled:opacity-40"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Yargıyı Güncelle ve Adil Yargı Kartını Aç
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Adil Yargı ve Kanıt Kartı */}
          {finalLocked && scenario.fairJudgmentCard && (
            <div
              className={`rounded-2xl bg-emerald-50/40 border-2 border-emerald-300 ${
                isFullscreen ? 'p-3.5 space-y-3' : 'p-6 sm:p-8 space-y-5'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                Senaryo Tamamlandı — Kutuplu Sıfat Farkı:{' '}
                {initialPolarizedCount - countPolarized(finalAdjectives) >= 0
                  ? `-${initialPolarizedCount - countPolarized(finalAdjectives)}`
                  : `+${Math.abs(initialPolarizedCount - countPolarized(finalAdjectives))}`}{' '}
                kutuplu sıfat
              </span>

              {scenario.web2EmbedUrl ? (
                <Web2EmbedCard
                  title={scenario.fairJudgmentCard.title}
                  description={scenario.fairJudgmentCard.fact}
                  toolLabel="Etkileşimli Web 2.0 Kartları"
                  embedUrl={scenario.web2EmbedUrl}
                  fallbackSlides={[
                    {
                      heading: scenario.fairJudgmentCard.title,
                      body: scenario.fairJudgmentCard.fact,
                      tip: scenario.fairJudgmentCard.tip,
                    },
                  ]}
                />
              ) : (
                <div className="space-y-3">
                  <h3 className="font-display font-extrabold text-base sm:text-xl text-slate-900">
                    {scenario.fairJudgmentCard.title}
                  </h3>
                  <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <strong className="text-[11px] uppercase tracking-wider text-shield-blue block mb-1">
                      Bilimsel Gerçek
                    </strong>
                    {scenario.fairJudgmentCard.fact}
                  </div>
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                    <strong>Dedektif İpucu:</strong> {scenario.fairJudgmentCard.tip}
                  </div>
                  <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-3.5 text-xs text-emerald-950 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-emerald-900">
                        Değerler Eğitimi Notu ({scenario.fairJudgmentCard.valueTitle}):
                      </strong>
                      <span>{scenario.fairJudgmentCard.valueNote}</span>
                    </div>
                  </div>
                </div>
              )}

              {onNextScenario && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onNextScenario}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-emerald-800 transition"
                  >
                    {hasNextScenario ? 'Sıradaki Senaryoya Geç' : 'Etkinlik 2.3: Çapraz Sorgu Matrisine Geç'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    />
  );
}
