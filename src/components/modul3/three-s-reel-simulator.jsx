import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Heart,
  HelpCircle,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  VolumeX,
} from 'lucide-react';
import SmartModuleImage from '../common/smart-module-image';
import Web2EmbedCard from '../common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../common/activity-fullscreen-shell';
import { hookAudioEngine } from '../../utils/hookAudioEngine';
import { saveModuleInteraction } from '../../services/dataAdapter';

export default function ThreeSReelSimulator({
  caseItem,
  detectiveCode,
  onCaseComplete,
  onNextCase,
  hasNextCase = true,
}) {
  const videoRef = useRef(null);
  const startWallRef = useRef(performance.now());
  const caseStartRef = useRef(performance.now());

  // stage: 'ready' | 'playing' | 'frozen' | 'muted' | 'question' | 'debunk'
  const [stage, setStage] = useState('ready');
  const [currentTime, setCurrentTime] = useState(0);
  const [usedFallback, setUsedFallback] = useState(false);

  const [freezeTimeMs, setFreezeTimeMs] = useState(null);
  const [endedWithoutFreeze, setEndedWithoutFreeze] = useState(false);

  const [hitIds, setHitIds] = useState([]);
  const [distractorErrors, setDistractorErrors] = useState(0);
  const [distractorNotice, setDistractorNotice] = useState('');
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(null);
  const [savedCase, setSavedCase] = useState(false);

  const totalFallacies = useMemo(
    () => caseItem.segments.filter((s) => s.isFallacy).length,
    [caseItem.segments]
  );

  // Video değişince her şeyi sıfırla ve ses motorunu durdur
  useEffect(() => {
    hookAudioEngine.stop();
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    caseStartRef.current = performance.now();
    setStage('ready');
    setCurrentTime(0);
    setUsedFallback(false);
    setFreezeTimeMs(null);
    setEndedWithoutFreeze(false);
    setHitIds([]);
    setDistractorErrors(0);
    setDistractorNotice('');
    setSelectedQuestionIdx(null);
    setSavedCase(false);
    return () => {
      hookAudioEngine.stop();
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, [caseItem.id]);

  // Oynatma zamanlayıcısı (Katman 1 gerçek MP4 ve Katman 2 yedek modu ile senkron 12–15 sn akış)
  useEffect(() => {
    if (stage !== 'playing') return undefined;

    startWallRef.current = performance.now();
    const interval = window.setInterval(() => {
      const elapsed = (performance.now() - startWallRef.current) / 1000;

      if (elapsed >= caseItem.duration) {
        setCurrentTime(caseItem.duration);
        hookAudioEngine.stop();
        if (videoRef.current) {
          videoRef.current.pause();
        }
        setEndedWithoutFreeze(true);
        setStage('ready');
        window.clearInterval(interval);
        return;
      }
      setCurrentTime(elapsed);
    }, 80);

    return () => window.clearInterval(interval);
  }, [stage, caseItem.duration]);

  const activeCue = useMemo(() => {
    return (
      caseItem.kineticCues.find((cue) => currentTime >= cue.start && currentTime <= cue.end) ||
      caseItem.kineticCues[0]
    );
  }, [caseItem.kineticCues, currentTime]);

  const handleStart = () => {
    setEndedWithoutFreeze(false);
    setCurrentTime(0);
    startWallRef.current = performance.now();
    setStage('playing');

    // Arka plan MP4 klipleri sessiz kanal içerdiğinden Web Audio kanca ses profilini her başlatmada eşzamanlı çalıştır
    hookAudioEngine.start(caseItem.audioProfile);

    if (!usedFallback && videoRef.current && videoRef.current.src) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setUsedFallback(true);
        });
      }
    } else {
      setUsedFallback(true);
    }
  };

  // Aşama 1: Kırmızı Buton [S]ABİTLE
  const handleSabitle = () => {
    if (stage !== 'playing' && !endedWithoutFreeze) return;
    const ms = Math.max(
      200,
      Math.round(endedWithoutFreeze ? caseItem.duration * 1000 : currentTime * 1000)
    );
    hookAudioEngine.stop();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setFreezeTimeMs(ms);
    setStage('frozen');
  };

  // Aşama 2: Sarı Buton [S]ESSİZE AL
  const handleSessizeAl = () => {
    if (stage !== 'frozen') return;
    hookAudioEngine.stop();
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.pause();
    }
    setStage('muted');
  };

  // Aşama 3: Yeşil Buton [S]ORGULA
  const handleSorgulaStart = () => {
    if (stage !== 'muted') return;
    setStage('question');
  };

  const handleSegmentClick = (seg) => {
    if (stage !== 'question') return;
    if (seg.isFallacy) {
      if (!hitIds.includes(seg.id)) {
        setHitIds((prev) => [...prev, seg.id]);
      }
      setDistractorNotice('');
    } else {
      setDistractorErrors((prev) => prev + 1);
      setDistractorNotice(
        'Dikkat! Bu cümle zararsız ve doğru bir bilgi. Her şeye yalan demeden sadece abartılı/kanıtsız iddiaları seç!'
      );
    }
  };

  const allFallaciesFound = hitIds.length >= totalFallacies;

  const handleAnswerFallacyQuestion = async (optIdx) => {
    if (!allFallaciesFound || selectedQuestionIdx !== null) return;
    setSelectedQuestionIdx(optIdx);
    const typeCorrect = optIdx === caseItem.fallacyQuestion.correctIndex;
    setStage('debunk');

    if (!savedCase) {
      setSavedCase(true);
      const durationSec = Math.max(3, Math.round((performance.now() - caseStartRef.current) / 1000));
      const payload = {
        caseId: caseItem.id,
        videoCode: caseItem.code,
        freeze_time_ms: freezeTimeMs ?? caseItem.duration * 1000,
        early_freeze: (freezeTimeMs ?? caseItem.duration * 1000) <= 3500,
        mute_used: true,
        fallacy_hits: hitIds.length,
        distractor_errors: distractorErrors,
        fallacy_type_correct: typeCorrect,
        used_video_fallback: usedFallback,
        duration_sec: durationSec,
      };

      await saveModuleInteraction({
        detective_code: detectiveCode,
        module_id: 'modul-3',
        module_no: 3,
        item_id: caseItem.id,
        interaction_type: 'modul3_reel_completed',
        score: (payload.early_freeze ? 2 : 1) + (typeCorrect ? 2 : 0),
        payload,
      });

      if (onCaseComplete) {
        onCaseComplete(caseItem.id, payload);
      }
    }
  };

  const isGrayscale = stage === 'muted' || stage === 'question' || stage === 'debunk';
  const showKinetics = stage === 'playing' || stage === 'frozen';

  const cueColorClass =
    activeCue?.color === 'red'
      ? 'bg-rose-600 text-white border-rose-300'
      : activeCue?.color === 'cyan'
        ? 'bg-cyan-400 text-slate-950 border-white'
        : 'bg-amber-300 text-slate-950 border-white';

  return (
    <ActivityFullscreenShell
      badge={caseItem.code}
      title={caseItem.title}
      statusText={freezeTimeMs !== null ? `Fren: ${freezeTimeMs} ms` : `${currentTime.toFixed(1)}s / ${caseItem.duration}s`}
      resetScrollKey={`${caseItem.id}-${stage}`}
      normalWrapperClassName=""
      normalBodyClassName="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      normalStageWrapperClassName="lg:col-span-5 flex flex-col items-center"
      normalControlsWrapperClassName="lg:col-span-7 space-y-5"
      renderStage={({ isFullscreen, toggleFullscreen }) => (
        <div
          className={
            isFullscreen
              ? 'h-full w-full max-h-full flex flex-col items-center justify-center gap-2'
              : 'w-full max-w-[330px] rounded-[2.4rem] bg-slate-950 p-3 shadow-2xl border-4 border-slate-800'
          }
        >
          <div
            className={
              isFullscreen
                ? 'relative flex-1 min-h-0 aspect-[9/16] max-w-full rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-700'
                : 'relative aspect-[9/16] rounded-[1.8rem] overflow-hidden bg-slate-900'
            }
          >
            {/* Katman 1: Gerçek MP4 (hata verirse otomatik Katman 2 yedeğe düşer) */}
            {!usedFallback && (
              <video
                key={caseItem.id}
                ref={videoRef}
                src={caseItem.videoUrl}
                poster={caseItem.posterUrl}
                preload="metadata"
                loop
                playsInline
                onLoadedData={() => setUsedFallback(false)}
                onError={() => {
                  setUsedFallback(true);
                  if (stage === 'playing') {
                    hookAudioEngine.start(caseItem.audioProfile);
                  }
                }}
                className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
                  isGrayscale ? 'grayscale opacity-50' : ''
                }`}
              />
            )}

            {/* Katman 2: Poster + CSS Hareket / Flaş */}
            {usedFallback && (
              <div
                style={{ animationPlayState: stage === 'playing' ? 'running' : 'paused' }}
                className={`absolute inset-0 transition duration-500 ${
                  stage === 'playing' ? 'animate-hook-kenburns' : ''
                } ${isGrayscale ? 'grayscale opacity-45' : ''}`}
              >
                <SmartModuleImage
                  src={caseItem.posterUrl}
                  alt={caseItem.title}
                  title={caseItem.title}
                  subtitle={`${caseItem.duration} sn Dikey Akış`}
                  badge={`${caseItem.code} • 9:16 AKIŞ`}
                  variant="reel"
                  aspect="9/16"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Görsel Şok Flaş Katmanı */}
            {stage === 'playing' && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-rose-600/35 animate-hook-flash pointer-events-none" />
            )}

            {/* Üst Bilgi Barı */}
            <div
              className={`relative z-10 flex items-center gap-1.5 flex-wrap px-3 pt-2.5 text-[10px] font-mono text-white ${
                !isFullscreen ? 'pr-24 justify-start' : 'justify-between'
              }`}
            >
              <span className="rounded-full bg-black/65 px-2 py-0.5 font-bold">
                {caseItem.code} • {currentTime.toFixed(1)}s / {caseItem.duration}s
              </span>
              <span className="rounded-full bg-black/65 px-2 py-0.5 text-teal-300 font-bold">
                {usedFallback ? 'Simülasyon' : 'Video'}
              </span>
            </div>

            {!isFullscreen && (
              <FullscreenTriggerButton
                isFullscreen={isFullscreen}
                onClick={toggleFullscreen}
                className="absolute top-2.5 right-2.5 z-20"
              />
            )}

            {/* Zıplayan Türkçe Kinetik Yazılar (orta görsel odak alanını kapatmaması için alt bantta gösterilir) */}
            {showKinetics && activeCue && (
              <div className="relative z-10 h-[72%] flex flex-col items-center justify-end pb-14 px-4 text-center pointer-events-none">
                <div
                  style={{ animationPlayState: stage === 'playing' ? 'running' : 'paused' }}
                  className={`rounded-2xl border-2 px-4 py-3 font-display font-extrabold text-base sm:text-lg shadow-2xl ${cueColorClass} ${
                    stage === 'playing' ? 'animate-hook-bounce' : ''
                  }`}
                >
                  {activeCue.text}
                </div>
              </div>
            )}

            {/* Sessize Alındı Sakin Ekran Bilgisi */}
            {isGrayscale && (
              <div className="relative z-10 h-[72%] flex flex-col items-center justify-center px-5 text-center pointer-events-none">
                <div className="rounded-2xl bg-slate-950/85 border border-slate-500 px-4 py-3 text-white space-y-1">
                  <VolumeX className="w-6 h-6 text-amber-300 mx-auto" />
                  <span className="text-xs font-bold block">GÜRÜLTÜ VE EFEKT TEMİZLENDİ</span>
                  <span className="text-[11px] text-slate-300 block">Sağdaki siyah-beyaz düz metni incele.</span>
                </div>
              </div>
            )}

            {/* Sağ Kenar Dekoratif Sosyal Akış Süsleri */}
            {!isGrayscale && (
              <div className="absolute right-3 bottom-20 z-10 flex flex-col items-center gap-3 text-white/90 pointer-events-none">
                <div className="flex flex-col items-center text-[10px] font-mono">
                  <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                  <span>94.2B</span>
                </div>
                <div className="flex flex-col items-center text-[10px] font-mono">
                  <MessageCircle className="w-5 h-5" />
                  <span>3.8B</span>
                </div>
                <div className="flex flex-col items-center text-[10px] font-mono">
                  <Share2 className="w-5 h-5" />
                  <span>12.1B</span>
                </div>
              </div>
            )}

            {/* Video Alt İlerleme Çubuğu */}
            <div className="absolute bottom-4 left-3.5 right-3.5 z-10 space-y-2">
              <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-75"
                  style={{ width: `${Math.min(100, Math.round((currentTime / caseItem.duration) * 100))}%` }}
                />
              </div>
            </div>
          </div>

          {/* Alt Oynatıcı Başlat Butonu */}
          <div className={isFullscreen ? 'w-full max-w-[260px] shrink-0' : 'pt-3 px-2 flex items-center justify-between gap-2'}>
            {stage === 'ready' ? (
              <button
                type="button"
                onClick={handleStart}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-immune-teal text-white py-2.5 text-xs font-bold hover:bg-teal-600 transition"
              >
                <Play className="w-4 h-4" />
                {endedWithoutFreeze ? 'Videoyu Tekrar Başlat' : 'Videoyu Başlat'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  hookAudioEngine.stop();
                  if (videoRef.current) {
                    videoRef.current.pause();
                    videoRef.current.currentTime = 0;
                  }
                  setStage('ready');
                  setCurrentTime(0);
                  setFreezeTimeMs(null);
                  setEndedWithoutFreeze(false);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 text-slate-200 py-2 text-xs font-semibold hover:bg-slate-700 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Başa Al
              </button>
            )}
          </div>
        </div>
      )}
      renderControls={({ isFullscreen }) => (
        <div className="space-y-4">
          <div className={`rounded-3xl bg-white border border-slate-200 ${isFullscreen ? 'p-3.5 space-y-3.5' : 'p-5 sm:p-6 lab-card-shadow space-y-5'}`}>
            {!isFullscreen && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="rounded-full bg-amber-100 text-amber-950 px-3 py-0.5 text-xs font-bold">
                    {caseItem.code} • Zorluk: {caseItem.difficulty}
                  </span>
                  <h2 className="mt-1.5 font-display font-extrabold text-xl text-slate-900">{caseItem.title}</h2>
                </div>
                {freezeTimeMs !== null && (
                  <span className="rounded-xl bg-slate-900 text-amber-300 px-3 py-1.5 font-mono text-xs font-bold">
                    Fren: {freezeTimeMs} ms ({freezeTimeMs <= 3500 ? 'İlk 3 Sn!' : 'Durduruldu'})
                  </span>
                )}
              </div>
            )}

            {endedWithoutFreeze && stage === 'ready' && (
              <div className="rounded-2xl bg-amber-50 border border-amber-300 p-3.5 text-xs sm:text-sm text-amber-950 font-semibold">
                Video bitti! Kancayı kaçırmamak için şimdi aşağıdaki kırmızı <strong>[S]ABİTLE</strong> butonuna basarak
                incelemeye geçebilir veya videoyu tekrar başlatabilirsin.
              </div>
            )}

            {/* Trafik Işığı 3S Butonları */}
            <div className={`grid ${isFullscreen ? 'grid-cols-3 gap-2' : 'grid-cols-1 sm:grid-cols-3 gap-3'}`}>
              <button
                type="button"
                disabled={stage !== 'playing' && !endedWithoutFreeze}
                onClick={handleSabitle}
                className={`rounded-2xl border-2 ${isFullscreen ? 'p-2.5' : 'p-4'} text-left transition ${
                  stage === 'playing' || endedWithoutFreeze
                    ? 'border-rose-500 bg-rose-600 text-white shadow-lg ring-2 ring-rose-300 animate-pulse'
                    : freezeTimeMs !== null
                      ? 'border-rose-200 bg-rose-50 text-rose-900'
                      : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs font-extrabold">
                  <span>1. [S]ABİTLE</span>
                  <Pause className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="block text-[10px] sm:text-[11px] mt-0.5 opacity-90">Videoyu Dondur</span>
              </button>

              <button
                type="button"
                disabled={stage !== 'frozen'}
                onClick={handleSessizeAl}
                className={`rounded-2xl border-2 ${isFullscreen ? 'p-2.5' : 'p-4'} text-left transition ${
                  stage === 'frozen'
                    ? 'border-amber-500 bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-200'
                    : stage === 'muted' || stage === 'question' || stage === 'debunk'
                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs font-extrabold">
                  <span>2. [S]ESSİZE AL</span>
                  <VolumeX className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="block text-[10px] sm:text-[11px] mt-0.5 opacity-90">Sesi Kapat</span>
              </button>

              <button
                type="button"
                disabled={stage !== 'muted'}
                onClick={handleSorgulaStart}
                className={`rounded-2xl border-2 ${isFullscreen ? 'p-2.5' : 'p-4'} text-left transition ${
                  stage === 'muted'
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-md ring-2 ring-emerald-200'
                    : stage === 'question' || stage === 'debunk'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs font-extrabold">
                  <span>3. [S]ORGULA</span>
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                </div>
                <span className="block text-[10px] sm:text-[11px] mt-0.5 opacity-90">Safsata Seç</span>
              </button>
            </div>

            {/* Aşama 1 Geri Bildirimi */}
            {freezeTimeMs !== null && (
              <div
                className={`rounded-2xl border p-3 text-xs sm:text-sm ${
                  freezeTimeMs <= 3500
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                {freezeTimeMs <= 3500
                  ? 'Hızlı Fren! İlk 3 saniyedeki bilişsel darbeyi harika bir öz denetimle yakaladın!'
                  : 'Kanca seni biraz hızlandırdı ama durdurmayı başardın! Şimdi gürültüyü soyalım.'}
              </div>
            )}

            {/* Aşama 2 & 3: Siyah-Beyaz Düz Metin ve Safsata Avı */}
            {isGrayscale && (
              <div className="rounded-2xl bg-slate-50 border border-slate-300 p-3.5 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Sade Siyah-Beyaz Konuşma Metni
                  </span>
                  {stage === 'question' && (
                    <span className="font-mono text-xs font-bold text-shield-blue">
                      Bulunan Safsata: {hitIds.length} / {totalFallacies}
                    </span>
                  )}
                </div>

                {stage === 'muted' && (
                  <p className="text-xs sm:text-sm font-semibold text-teal-900 bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2">
                    Müzik, flaş ve zıplayan harfler gidince sözler ne kadar yalın kaldı, değil mi? Şimdi{' '}
                    <strong>SORGULA</strong> adımına geç!
                  </p>
                )}

                {distractorNotice && (
                  <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-xs text-amber-950 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>{distractorNotice}</span>
                  </div>
                )}

                <div className="space-y-2">
                  {caseItem.segments.map((seg) => {
                    const found = hitIds.includes(seg.id);
                    const clickable = stage === 'question' && !found;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        disabled={!clickable && stage !== 'question'}
                        onClick={() => handleSegmentClick(seg)}
                        className={`w-full text-left rounded-xl border p-3 text-xs sm:text-sm transition ${
                          found
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold'
                            : stage === 'question'
                              ? 'border-slate-300 bg-white text-slate-900 hover:border-shield-blue hover:bg-blue-50/40 cursor-pointer'
                              : 'border-slate-200 bg-white text-slate-800 cursor-default'
                        }`}
                      >
                        <span className="block">“{seg.text}”</span>
                        {found && (
                          <span className="block mt-1.5 text-xs text-emerald-800 font-normal">
                            ✓ {seg.reason}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 4 Seçenekli Safsata Türü Sorusu */}
                {stage === 'question' && allFallaciesFound && (
                  <div className="pt-3 border-t border-slate-200 space-y-2.5">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">
                      Bu videoda kullanılan ana mantık safsatası hangisidir?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {caseItem.fallacyQuestion.options.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleAnswerFallacyQuestion(idx)}
                          className="text-left rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:border-shield-blue hover:bg-blue-50 transition"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Aşama 4: "Kanca Kırıldı!" Kanıt ve Değer Kartı */}
          {stage === 'debunk' && (
            <div className={`rounded-3xl bg-white border-2 border-emerald-300 ${isFullscreen ? 'p-4 space-y-3' : 'p-6 lab-card-shadow space-y-4'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  Kanca Kırıldı! • Safsata Türü:{' '}
                  {selectedQuestionIdx === caseItem.fallacyQuestion.correctIndex ? 'Doğru ✓' : 'İncelendi'}
                </span>
              </div>

              {selectedQuestionIdx !== caseItem.fallacyQuestion.correctIndex && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-950">
                  Doğru safsata türü:{' '}
                  <strong>{caseItem.fallacyQuestion.options[caseItem.fallacyQuestion.correctIndex]}</strong>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {caseItem.weapons.map((w) => (
                  <span key={w} className="rounded-lg bg-rose-50 border border-rose-200 text-rose-900 px-2.5 py-1 text-xs font-bold">
                    Silah: {w}
                  </span>
                ))}
              </div>

              {caseItem.web2EmbedUrl ? (
                <Web2EmbedCard
                  title={caseItem.debunkCard.title}
                  description={caseItem.debunkCard.fact}
                  toolLabel="Etkileşimli Web 2.0 Kartları"
                  embedUrl={caseItem.web2EmbedUrl}
                  fallbackSlides={[
                    {
                      heading: caseItem.debunkCard.title,
                      body: caseItem.debunkCard.fact,
                      tip: caseItem.debunkCard.valueTitle,
                    },
                  ]}
                />
              ) : (
                <>
                  <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900">{caseItem.debunkCard.title}</h3>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {caseItem.debunkCard.fact}
                  </div>
                  <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-3.5 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-emerald-900">
                        Değerler Eğitimi Notu ({caseItem.debunkCard.valueTitle}):
                      </strong>
                      <span>{caseItem.debunkCard.valueNote}</span>
                    </div>
                  </div>
                </>
              )}

              {onNextCase && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onNextCase}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-emerald-800 transition"
                  >
                    {hasNextCase ? 'Sıradaki Videoya Geç' : 'Etkinlik 3.3: Safsata Eşleştirmeye Geç'}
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
