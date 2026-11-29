import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SearchCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { saveModuleInteraction } from '../../services/dataAdapter';

export default function ThreeSSimulator({
  caseItem,
  detectiveCode,
  isCompleted,
  onCaseComplete,
}) {
  const videoRef = useRef(null);
  const hasRealVideo = Boolean(caseItem.videoUrl && caseItem.videoUrl.trim().length > 0);

  const [playing, setPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [frozenAt, setFrozenAt] = useState(null);
  const [selectedHook, setSelectedHook] = useState('');
  const [hookConfirmed, setHookConfirmed] = useState(false);

  const [mutedPlainMode, setMutedPlainMode] = useState(false);
  const [selectedSentenceId, setSelectedSentenceId] = useState(null);
  const [fallacyMessage, setFallacyMessage] = useState('');
  const [fallacyFound, setFallacyFound] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // 15 saniyelik HTML5 animasyonlu dikey akış sayacı
  useEffect(() => {
    if (hasRealVideo || !playing || mutedPlainMode) return undefined;
    const timer = setInterval(() => {
      setElapsedSec((prev) => {
        const next = Number((prev + 0.1).toFixed(1));
        return next >= caseItem.durationSec ? 0 : next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [hasRealVideo, playing, mutedPlainMode, caseItem.durationSec]);

  const activeFrame = useMemo(() => {
    let current = caseItem.frames[0];
    for (const f of caseItem.frames) {
      if (elapsedSec >= f.t) current = f;
    }
    return current;
  }, [caseItem.frames, elapsedSec]);

  const handleFreeze = () => {
    const t = hasRealVideo && videoRef.current ? Number(videoRef.current.currentTime.toFixed(1)) : elapsedSec;
    if (hasRealVideo && videoRef.current) {
      videoRef.current.pause();
    }
    setPlaying(false);
    setFrozenAt(t);
  };

  const handleConfirmHook = async () => {
    if (!selectedHook || frozenAt === null) return;
    setHookConfirmed(true);
    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-3',
      interaction_type: '3s_sabitle',
      score: selectedHook === caseItem.correctHook ? 1 : 0,
      payload: {
        caseId: caseItem.id,
        freeze_time_s: frozenAt,
        selectedHook,
        hookCorrect: selectedHook === caseItem.correctHook,
      },
    });
  };

  const handleMutePlain = async () => {
    if (!hookConfirmed) return;
    if (hasRealVideo && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.pause();
    }
    setPlaying(false);
    setMutedPlainMode(true);
    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-3',
      interaction_type: '3s_sessize_al',
      score: 1,
      payload: { caseId: caseItem.id },
    });
  };

  const handleSentenceCheck = async (sentence) => {
    if (!mutedPlainMode || fallacyFound) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedSentenceId(sentence.id);

    if (sentence.isFallacy) {
      setFallacyFound(true);
      setFallacyMessage(`${sentence.fallacyType}: ${sentence.explanation}`);
      await saveModuleInteraction({
        detective_code: detectiveCode,
        module_id: 'modul-3',
        interaction_type: '3s_sorgula_success',
        score: 100,
        payload: {
          caseId: caseItem.id,
          freeze_time_s: frozenAt,
          selectedHook,
          attempts: nextAttempts,
        },
      });
      onCaseComplete(caseItem.id);
    } else {
      setFallacyMessage('Bu cümle yalnızca giriş veya kapanış ifadesi. Kanıtsız iddia ya da aciliyet baskısı içeren cümleye tıkla!');
    }
  };

  const handleReset = () => {
    setPlaying(true);
    setElapsedSec(0);
    setFrozenAt(null);
    setSelectedHook('');
    setHookConfirmed(false);
    setMutedPlainMode(false);
    setSelectedSentenceId(null);
    setFallacyMessage('');
    setFallacyFound(false);
    setAttempts(0);
    if (hasRealVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = false;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* SOL SÜTUN: 9:16 Dikey Telefon Simülatörü */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[320px] rounded-[2.2rem] bg-slate-950 p-3 shadow-2xl border-4 border-slate-800">
          <div className="w-20 h-1.5 bg-slate-800 rounded-full mx-auto mb-2.5" />

          <div className="relative aspect-[9/16] rounded-[1.6rem] overflow-hidden bg-slate-900 text-white flex flex-col justify-between">
            {mutedPlainMode ? (
              /* SESSİZE ALINMIŞ SİYAH-BEYAZ DÜZ METİN EKRANI */
              <div className="h-full bg-white text-slate-950 p-4 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-300 pb-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase text-slate-700">
                      <VolumeX className="w-3.5 h-3.5" />
                      Sessiz & Düz Metin Modu
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">Filtresiz</span>
                  </div>

                  <p className="text-xs font-bold text-slate-500 mb-2">
                    [S]ORGULA: Mantık safsatasını içeren cümleye tıkla:
                  </p>
                  <div className="space-y-2.5">
                    {caseItem.plainTranscript.map((sentence) => {
                      const isPicked = selectedSentenceId === sentence.id;
                      return (
                        <button
                          key={sentence.id}
                          type="button"
                          onClick={() => handleSentenceCheck(sentence)}
                          className={`w-full text-left rounded-xl border p-3 text-xs sm:text-sm leading-relaxed transition ${
                            isPicked && sentence.isFallacy
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                              : isPicked
                                ? 'border-rose-400 bg-rose-50 text-rose-900'
                                : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900'
                          }`}
                        >
                          {sentence.text}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-200">
                  Müzik, renk ve zıplayan yazılar kaldırıldığında yalnızca cümlelerin kanıtı kalır.
                </p>
              </div>
            ) : hasRealVideo ? (
              <video
                ref={videoRef}
                src={caseItem.videoUrl}
                autoPlay
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              /* GERÇEKÇİ 15 SN ANİMASYONLU HTML5 SİMÜLASYONU */
              <div className={`h-full w-full bg-gradient-to-b ${activeFrame.bg} p-4 flex flex-col justify-between transition-colors duration-300`}>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="rounded-full bg-black/50 px-2.5 py-1 text-amber-300 font-bold flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" />
                    {playing ? 'Yüksek Ritim Aktif' : 'Donduruldu'}
                  </span>
                  <span className="rounded-full bg-black/50 px-2.5 py-1 text-white">
                    {elapsedSec.toFixed(1)}s / {caseItem.durationSec}s
                  </span>
                </div>

                <div className="text-center space-y-3 my-auto px-2">
                  <span className="inline-block rounded-lg bg-rose-600 px-3 py-1 text-[11px] font-mono font-bold tracking-wider uppercase shadow">
                    {activeFrame.sub}
                  </span>
                  <div
                    className={`font-display font-extrabold text-2xl sm:text-3xl leading-tight drop-shadow-lg ${
                      playing ? 'animate-bounce' : ''
                    }`}
                  >
                    {activeFrame.text}
                  </div>
                  <p className="text-xs text-white/80">
                    Kısa dikey video akışı simülasyonu • {caseItem.title}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all duration-100"
                      style={{ width: `${Math.min(100, (elapsedSec / caseItem.durationSec) * 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex items-center gap-1 rounded-lg bg-black/50 px-2.5 py-1 text-xs"
                    >
                      {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {playing ? 'Duraklat' : 'Oynat'}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 rounded-lg bg-black/50 px-2.5 py-1 text-xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Başa Sar
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SAĞ SÜTUN: 3S Kontrol Paneli */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">3S Kontrol Paneli</span>
            <h2 className="mt-1 font-display font-bold text-xl text-slate-900">{caseItem.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Adımları sırasıyla uygula: <strong>[S]ABİTLE → [S]ESSİZE AL → [S]ORGULA</strong>
            </p>
          </div>

          {/* 1. [S]ABİTLE */}
          <div className={`rounded-2xl border p-4 space-y-3 ${hookConfirmed ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-slate-50'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display font-bold text-sm text-slate-900">1. [S]ABİTLE (Anlık Dondurma)</span>
              {frozenAt !== null && (
                <span className="font-mono text-xs font-bold bg-lab-navy text-white px-2.5 py-1 rounded-lg">
                  Dondurulan An: {frozenAt.toFixed(1)} sn
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleFreeze}
              className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-4 py-2 text-xs font-bold hover:bg-shield-blue transition"
            >
              <Pause className="w-4 h-4" />
              Akışı Şimdi [S]ABİTLE
            </button>

            {frozenAt !== null && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-semibold text-slate-700">
                  Bu videoda izleyiciyi kilitleyen görsel-işitsel kanca hangisi?
                </p>
                <div className="space-y-1.5">
                  {caseItem.hookOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={hookConfirmed}
                      onClick={() => setSelectedHook(opt)}
                      className={`w-full text-left rounded-xl border px-3 py-2 text-xs transition ${
                        selectedHook === opt
                          ? 'border-shield-blue bg-blue-50 text-shield-blue font-bold'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {!hookConfirmed && (
                  <button
                    type="button"
                    disabled={!selectedHook}
                    onClick={handleConfirmHook}
                    className="rounded-xl bg-shield-blue text-white px-4 py-2 text-xs font-bold disabled:opacity-40"
                  >
                    Kanca Seçimini Kaydet
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 2. [S]ESSİZE AL */}
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              !hookConfirmed
                ? 'border-slate-200 bg-slate-50 opacity-60'
                : mutedPlainMode
                  ? 'border-emerald-300 bg-emerald-50/40'
                  : 'border-amber-300 bg-amber-50/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm text-slate-900">
                2. [S]ESSİZE AL (Sesi ve Kinetik Yazıyı Kapat)
              </span>
              {mutedPlainMode && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
            </div>
            <p className="text-xs text-slate-600">
              Dikkat dağıtıcı tüm sesleri ve zıplayan renkli yazıları kapatıp konuşmayı düz siyah-beyaz metne dök.
            </p>
            <button
              type="button"
              disabled={!hookConfirmed || mutedPlainMode}
              onClick={handleMutePlain}
              className="inline-flex items-center gap-2 rounded-xl bg-glare-amber text-slate-950 px-4 py-2 text-xs font-bold hover:bg-amber-400 transition disabled:opacity-40"
            >
              <VolumeX className="w-4 h-4" />
              {mutedPlainMode ? 'Düz Metin Modu Açık' : '[S]ESSİZE AL ve Metne Dök'}
            </button>
          </div>

          {/* 3. [S]ORGULA */}
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              !mutedPlainMode
                ? 'border-slate-200 bg-slate-50 opacity-60'
                : fallacyFound
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : 'border-blue-300 bg-blue-50/40'
            }`}
          >
            <div className="flex items-center gap-2">
              <SearchCheck className="w-4 h-4 text-shield-blue" />
              <span className="font-display font-bold text-sm text-slate-900">
                3. [S]ORGULA (Düz Metindeki Safsataya Tıkla)
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Sol taraftaki siyah-beyaz metinde mantık hatası veya kanıtsız iddia taşıyan cümleye tıkla.
            </p>

            {fallacyMessage && (
              <div
                className={`rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2 ${
                  fallacyFound
                    ? 'bg-emerald-100 border-emerald-300 text-emerald-950 font-medium'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {fallacyFound ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <span>{fallacyMessage}</span>
              </div>
            )}

            {isCompleted && (
              <p className="text-xs font-bold text-emerald-700">Bu vaka başarıyla tamamlandı!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
