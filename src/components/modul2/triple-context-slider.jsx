import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Eye, Layers, SlidersHorizontal } from 'lucide-react';
import Web2EmbedCard from '../common/web2-embed-card';
import { getModule2SceneDataUrl } from '../../utils/scene-art';
import { saveModuleInteraction } from '../../services/dataAdapter';

export default function TripleContextSlider({
  caseItem,
  detectiveCode,
  isCompleted,
  onCaseComplete,
}) {
  const [assignedTone] = useState(() => (Math.random() < 0.5 ? 'cold' : 'warm'));
  const [stage, setStage] = useState(1); // 1: Tek Çerçeve + Sahte Bellek | 2: Üçlü Perde | 3: Çapraz Sorgu
  const [selectedAdjectives, setSelectedAdjectives] = useState([]);
  const [memoryAnswers, setMemoryAnswers] = useState({});
  const [sliderValue, setSliderValue] = useState(50);
  const [matrixChecked, setMatrixChecked] = useState([]);

  const coldSrc = caseItem.coldImageUrl?.trim() ? caseItem.coldImageUrl : getModule2SceneDataUrl(caseItem.id, 'cold');
  const neutralSrc = caseItem.neutralImageUrl?.trim()
    ? caseItem.neutralImageUrl
    : getModule2SceneDataUrl(caseItem.id, 'neutral');
  const warmSrc = caseItem.warmImageUrl?.trim() ? caseItem.warmImageUrl : getModule2SceneDataUrl(caseItem.id, 'warm');

  const assignedSrc = assignedTone === 'cold' ? coldSrc : warmSrc;
  const assignedLabel = assignedTone === 'cold' ? 'Soğuk / Tekinsiz Çerçeve' : 'Sıcak / Halo Işık Çerçevesi';

  const toggleAdjective = (word) => {
    setSelectedAdjectives((prev) => {
      if (prev.includes(word)) return prev.filter((w) => w !== word);
      if (prev.length >= 3) return prev;
      return [...prev, word];
    });
  };

  const memoryCount = Object.keys(memoryAnswers).length;
  const canGoStage2 = selectedAdjectives.length === 3 && memoryCount === caseItem.falseMemoryQuestions.length;

  const biasedAdjectives = useMemo(() => {
    return selectedAdjectives.filter((word) => {
      const obj = caseItem.adjectives.find((a) => a.word === word);
      return obj && obj.tone !== 'neutral';
    });
  }, [selectedAdjectives, caseItem.adjectives]);

  const falseMemoryMistakes = useMemo(() => {
    return caseItem.falseMemoryQuestions.filter((q) => {
      const chosenIdx = memoryAnswers[q.id];
      return chosenIdx !== undefined && q.options[chosenIdx]?.isFalseMemory;
    });
  }, [caseItem.falseMemoryQuestions, memoryAnswers]);

  const handleStage2Start = async () => {
    if (!canGoStage2) return;
    setStage(2);
    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-2',
      interaction_type: 'triple_context_stage1',
      score: Math.max(0, 3 - falseMemoryMistakes.length),
      payload: {
        caseId: caseItem.id,
        assignedTone,
        selectedAdjectives,
        biasedCount: biasedAdjectives.length,
        falseMemoryErrorCount: falseMemoryMistakes.length,
      },
    });
  };

  const handleCompleteCase = async () => {
    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-2',
      interaction_type: 'triple_context_completed',
      score: 100,
      payload: {
        caseId: caseItem.id,
        assignedTone,
        biasedAdjectives,
        falseMemoryErrorCount: falseMemoryMistakes.length,
      },
    });
    onCaseComplete(caseItem.id);
  };

  // Üçlü perde katman oranları (0 = Soğuk, 50 = Nötr, 100 = Sıcak)
  const coldClip = sliderValue <= 50 ? 100 - sliderValue * 2 : 0;
  const warmClip = sliderValue >= 50 ? (sliderValue - 50) * 2 : 0;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-immune-teal">
            <Layers className="w-4 h-4" />
            Aşama {stage} / 3 • Üçlü Bağlam Perdesi
          </span>
          <h2 className="mt-1 font-display font-bold text-xl text-slate-900">{caseItem.title}</h2>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-bold">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className={`px-3 py-1 rounded-lg ${
                stage === step
                  ? 'bg-lab-navy text-white'
                  : stage > step
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-500'
              }`}
            >
              Aşama {step}
            </span>
          ))}
        </div>
      </div>

      {/* AŞAMA 1: Tek Işık Çerçevesi + Sabit Nötr Metin + 3 Sıfat + 3 Sahte Bellek Sorusu */}
      {stage === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-2">
              <span className="inline-block rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-xs font-semibold">
                Sana Rastgele Atanan İlk Çerçeve: {assignedLabel}
              </span>
              <img
                src={assignedSrc}
                alt={caseItem.title}
                className="w-full rounded-2xl border border-slate-200 shadow-sm"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Sabit Haber Metni
                </span>
                <p className="text-sm text-slate-800 leading-relaxed">{caseItem.neutralText}</p>
              </div>

              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 mb-2">
                  1. Bu sahne sana en çok hangi <strong>3 sıfatı</strong> hissettiriyor? ({selectedAdjectives.length}/3)
                </p>
                <div className="flex flex-wrap gap-2">
                  {caseItem.adjectives.map((adj) => {
                    const active = selectedAdjectives.includes(adj.word);
                    return (
                      <button
                        key={adj.word}
                        type="button"
                        onClick={() => toggleAdjective(adj.word)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                          active
                            ? 'bg-shield-blue text-white border-shield-blue'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {adj.word}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="font-display font-bold text-base text-slate-900">
              2. Hızlı Bellek Kontrolü (Metne ve görüntüye göre 3 soruyu yanıtla)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {caseItem.falseMemoryQuestions.map((q, qIdx) => (
                <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                  <p className="text-xs font-bold text-slate-900">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setMemoryAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left rounded-xl border px-3 py-2 text-xs transition ${
                          memoryAnswers[q.id] === optIdx
                            ? 'border-shield-blue bg-blue-50 text-shield-blue font-bold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!canGoStage2}
              onClick={handleStage2Start}
              className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-3 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-40"
            >
              Üçlü Bağlam Perdesini Aç
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* AŞAMA 2: Üçlü Bağlam Perdesi Sürgüsü + Kırmızı Önyargı/Sahte Bellek Vurgusu */}
      {stage === 2 && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-slate-900 text-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-teal-300">
                <SlidersHorizontal className="w-4 h-4" />
                Perdeyi Kaydır: Aynı sahneyi Soğuk – Nötr – Sıcak ışıkta üst üste karşılaştır
              </span>
              <div className="flex gap-1.5 text-xs">
                {[
                  { val: 0, label: 'Soğuk (0)' },
                  { val: 50, label: 'Nötr (50)' },
                  { val: 100, label: 'Sıcak/Halo (100)' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setSliderValue(preset.val)}
                    className={`px-2.5 py-1 rounded-lg font-semibold ${
                      sliderValue === preset.val ? 'bg-teal-500 text-slate-950' : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Üst Üste Kaydırmalı Görsel Perde */}
            <div className="relative w-full aspect-[16/9] max-h-[360px] rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
              <img src={neutralSrc} alt="Nötr Katman" className="absolute inset-0 w-full h-full object-fill" />
              {coldClip > 0 && (
                <img
                  src={coldSrc}
                  alt="Soğuk Katman"
                  style={{ clipPath: `inset(0 ${100 - coldClip}% 0 0)` }}
                  className="absolute inset-0 w-full h-full object-fill"
                />
              )}
              {warmClip > 0 && (
                <img
                  src={warmSrc}
                  alt="Sıcak Katman"
                  style={{ clipPath: `inset(0 0 0 ${100 - warmClip}%)` }}
                  className="absolute inset-0 w-full h-full object-fill"
                />
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-sky-300 shrink-0">Soğuk</span>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
              <span className="text-xs font-mono text-amber-300 shrink-0">Sıcak/Halo</span>
            </div>
          </div>

          {/* Kırmızı Vurgulu Önyargı ve Sahte Bellek Analizi */}
          <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/70 p-5 space-y-4">
            <div className="flex items-center gap-2 text-rose-900 font-display font-bold text-base">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              Işık Çerçevesinin Zihnine Etkisi (Otopsi Sonucu)
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">Seçtiğin 3 Sıfat:</p>
              <div className="flex flex-wrap gap-2">
                {selectedAdjectives.map((word) => {
                  const adjObj = caseItem.adjectives.find((a) => a.word === word);
                  const isBiased = adjObj && adjObj.tone !== 'neutral';
                  return (
                    <span
                      key={word}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                        isBiased
                          ? 'bg-rose-600 text-white border-rose-700'
                          : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                      }`}
                    >
                      {word} {isBiased ? '(Işık Kaynaklı Önyargı)' : '(Nötr Olgu)'}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">Sahte Bellek Testi Değerlendirmesi:</p>
              {falseMemoryMistakes.length === 0 ? (
                <div className="rounded-xl bg-emerald-100 text-emerald-900 px-3.5 py-2.5 text-xs font-semibold">
                  Harika! Işık tonuna rağmen metinde yazmayan hiçbir sahte ayrıntıya kanmadın.
                </div>
              ) : (
                falseMemoryMistakes.map((errQ) => (
                  <div key={errQ.id} className="rounded-xl bg-rose-100 border border-rose-300 px-3.5 py-2.5 text-xs text-rose-950">
                    <strong className="block">Sahte Bellek Yanılgısı Yakalandı: {errQ.question}</strong>
                    <span>{errQ.explanation}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage(3)}
              className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 text-sm font-bold hover:bg-teal-700 transition"
            >
              Aşama 3: Çapraz Sorgu Matrisine Geç
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* AŞAMA 3: Web 2.0 Çapraz Sorgu Matrisi */}
      {stage === 3 && (
        <div className="space-y-6">
          <Web2EmbedCard
            title={`${caseItem.title} • Çapraz Sorgu Matrisi`}
            description="Görsel çerçeve ile ham haber metnini karşılaştıran etkileşimli doğrulama matrisi"
            toolLabel="Web 2.0 Çapraz Sorgu Matrisi"
            embedUrl={caseItem.web2EmbedUrl}
            fallbackSlides={caseItem.crossCheckMatrix.map((row, idx) => ({
              heading: `Sorgu ${idx + 1}: ${row.question}`,
              body: row.answer,
              tip: 'Piksel Kalkanı İlkesi',
            }))}
            timeoutMs={6000}
          />

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
            <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
              <Eye className="w-4 h-4 text-shield-blue" />
              Vaka Çapraz Sorgu Onay Kutuları (3 maddeyi kontrol et)
            </h3>
            {caseItem.crossCheckMatrix.map((item, idx) => {
              const checked = matrixChecked.includes(idx);
              return (
                <label
                  key={item.question}
                  className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setMatrixChecked((prev) =>
                        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                      )
                    }
                    className="mt-0.5 rounded border-slate-300 text-shield-blue"
                  />
                  <div>
                    <strong className="text-slate-900 block">{item.question}</strong>
                    <span className="text-slate-600">{item.answer}</span>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={matrixChecked.length < caseItem.crossCheckMatrix.length || isCompleted}
              onClick={handleCompleteCase}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-6 py-3 text-sm font-bold hover:bg-emerald-700 transition disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Bu Vaka Tamamlandı' : 'Vakayı Tamamla'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
