import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, MessageCircle, Pause, Play, RotateCcw, Share2, VolumeX } from 'lucide-react';
import SmartModuleImage from './smart-module-image';
import { hookAudioEngine } from '../../utils/hookAudioEngine';

export default function DualLayerHookVideo({
  itemId,
  code = 'V',
  title = '',
  videoUrl = '',
  posterUrl = '',
  duration = 5,
  audioProfile = 'countdown_alarm',
  kineticCues = [],
  interactive3S = false,
  transcript = '',
  onFreeze,
  compact = false,
  fullscreenTrigger = null,
}) {
  const videoRef = useRef(null);
  const startWallRef = useRef(performance.now());

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoFailed, setVideoFailed] = useState(!videoUrl);
  const [frozenMuted, setFrozenMuted] = useState(false);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const [endedWithoutFreeze, setEndedWithoutFreeze] = useState(false);
  const [freezeMs, setFreezeMs] = useState(null);

  useEffect(() => {
    hookAudioEngine.stop();
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setPlaying(false);
    setCurrentTime(0);
    setVideoFailed(!videoUrl);
    setFrozenMuted(false);
    setHasStartedOnce(false);
    setEndedWithoutFreeze(false);
    setFreezeMs(null);
    return () => {
      hookAudioEngine.stop();
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, [itemId, videoUrl]);

  useEffect(() => {
    if (!playing) return undefined;
    startWallRef.current = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = (performance.now() - startWallRef.current) / 1000;
      if (elapsed >= duration) {
        setCurrentTime(duration);
        setPlaying(false);
        setEndedWithoutFreeze(true);
        hookAudioEngine.stop();
        if (videoRef.current) videoRef.current.pause();
        window.clearInterval(timer);
        return;
      }
      setCurrentTime(elapsed);
    }, 80);

    return () => window.clearInterval(timer);
  }, [playing, duration]);

  const activeCue = useMemo(() => {
    if (!kineticCues.length) return null;
    return (
      kineticCues.find((c) => currentTime >= c.start && currentTime <= c.end) ||
      kineticCues[0]
    );
  }, [kineticCues, currentTime]);

  const cueColorClass =
    activeCue?.color === 'red'
      ? 'bg-rose-600 text-white border-rose-300'
      : activeCue?.color === 'cyan'
        ? 'bg-cyan-400 text-slate-950 border-white'
        : 'bg-amber-300 text-slate-950 border-white';

  const handleStart = () => {
    if (frozenMuted) return;
    setEndedWithoutFreeze(false);
    setHasStartedOnce(true);
    setCurrentTime(0);
    startWallRef.current = performance.now();
    setPlaying(true);
    hookAudioEngine.start(audioProfile);

    if (!videoFailed && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => setVideoFailed(true));
      }
    }
  };

  const handleStopAndReset = () => {
    hookAudioEngine.stop();
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setPlaying(false);
    setCurrentTime(0);
    setEndedWithoutFreeze(false);
  };

  const handleFreezeAndMute = () => {
    if (!interactive3S || frozenMuted) return;
    if (!playing && !endedWithoutFreeze) return;

    const ms = Math.max(
      180,
      Math.round(endedWithoutFreeze ? duration * 1000 : currentTime * 1000)
    );
    hookAudioEngine.stop();
    if (videoRef.current) videoRef.current.pause();
    setPlaying(false);
    setFrozenMuted(true);
    setFreezeMs(ms);
    if (onFreeze) onFreeze(ms);
  };

  return (
    <div className={compact ? 'h-full w-full flex flex-col items-center justify-center gap-2' : 'space-y-3'}>
      <div
        className={
          compact
            ? 'flex-1 min-h-0 w-full flex flex-col items-center justify-center gap-2'
            : 'w-full max-w-[300px] mx-auto rounded-[2rem] bg-slate-950 p-2.5 shadow-xl border-4 border-slate-800'
        }
      >
        <div
          className={
            compact
              ? 'relative flex-1 min-h-0 aspect-[9/16] max-w-full rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-700'
              : 'relative aspect-[9/16] rounded-[1.5rem] overflow-hidden bg-slate-900'
          }
        >
          {/* Katman 1: Sessiz MP4 */}
          {!videoFailed && (
            <video
              key={`${itemId}-${videoUrl}`}
              ref={videoRef}
              src={videoUrl}
              poster={posterUrl}
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
                frozenMuted ? 'grayscale opacity-45' : ''
              }`}
            />
          )}

          {/* Katman 2: Poster + CSS Ken Burns / Flaş yedeği */}
          {videoFailed && (
            <div
              style={{ animationPlayState: playing ? 'running' : 'paused' }}
              className={`absolute inset-0 transition duration-500 ${
                playing ? 'animate-hook-kenburns' : ''
              } ${frozenMuted ? 'grayscale opacity-45' : ''}`}
            >
              <SmartModuleImage
                src={posterUrl}
                alt={title}
                title={title}
                subtitle={`${duration} sn Dikey Akış`}
                badge={`${code} • 9:16 AKIŞ`}
                variant="reel"
                aspect="9/16"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Görsel Şok Flaş Katmanı */}
          {playing && !frozenMuted && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-rose-600/35 animate-hook-flash pointer-events-none" />
          )}

          {/* Üst Bilgi Barı */}
          <div
            className={`relative z-10 flex items-center gap-1.5 flex-wrap px-2.5 pt-2.5 text-[10px] font-mono text-white ${
              fullscreenTrigger ? 'pr-24 justify-start' : 'justify-between'
            }`}
          >
            <span className="rounded-full bg-black/65 px-2 py-0.5 font-bold">
              {code} • {currentTime.toFixed(1)}s / {duration}s
            </span>
            <span className="rounded-full bg-black/65 px-2 py-0.5 text-teal-300 font-bold">
              {videoFailed ? 'Simülasyon' : 'MP4 + 3S'}
            </span>
          </div>

          {fullscreenTrigger && (
            <div className="absolute top-2.5 right-2.5 z-20">{fullscreenTrigger}</div>
          )}

          {/* Kinetik Türkçe Alt Yazılar (orta görsel odak alanını kapatmaması için alt bantta gösterilir) */}
          {!frozenMuted && (playing || endedWithoutFreeze) && activeCue && (
            <div className="relative z-10 h-[72%] flex flex-col items-center justify-end pb-12 px-3 text-center pointer-events-none">
              <div
                style={{ animationPlayState: playing ? 'running' : 'paused' }}
                className={`rounded-2xl border-2 px-3.5 py-2.5 font-display font-extrabold text-sm sm:text-base shadow-xl ${cueColorClass} ${
                  playing ? 'animate-hook-bounce' : ''
                }`}
              >
                {activeCue.text}
              </div>
            </div>
          )}

          {/* 3S Sabitle & Sessize Al Sonrası */}
          {frozenMuted && (
            <div className="relative z-10 h-[72%] flex flex-col items-center justify-center px-4 text-center pointer-events-none">
              <div className="rounded-2xl bg-slate-950/90 border border-slate-500 px-3.5 py-3 text-white space-y-1">
                <VolumeX className="w-6 h-6 text-amber-300 mx-auto" />
                <span className="text-xs font-bold block">SABİTLENDİ VE SESSİZE ALINDI</span>
                {freezeMs !== null && (
                  <span className="text-[11px] font-mono text-teal-300 block">Fren: {freezeMs} ms</span>
                )}
              </div>
            </div>
          )}

          {/* Dekoratif sosyal akış sayaçları (Sessize Al basılınca gizlenir) */}
          {!frozenMuted && (
            <div className="absolute right-2.5 bottom-14 z-10 flex flex-col items-center gap-2.5 text-white/90 pointer-events-none">
              <div className="flex flex-col items-center text-[9px] font-mono">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <span>82.4B</span>
              </div>
              <div className="flex flex-col items-center text-[9px] font-mono">
                <MessageCircle className="w-4 h-4" />
                <span>2.9B</span>
              </div>
              <div className="flex flex-col items-center text-[9px] font-mono">
                <Share2 className="w-4 h-4" />
                <span>11.5B</span>
              </div>
            </div>
          )}

          {/* Alt İlerleme Çubuğu */}
          <div className="absolute bottom-3 left-3 right-3 z-10">
            <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-75"
                style={{ width: `${Math.min(100, Math.round((currentTime / duration) * 100))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Alt Kontrol Çubuğu */}
        <div className={compact ? 'w-full max-w-[290px] shrink-0 flex flex-wrap gap-1.5' : 'pt-2.5 px-1 space-y-2'}>
          {!frozenMuted && (
            <div className={compact ? 'flex-1 flex gap-1.5' : 'flex gap-2'}>
              {!playing ? (
                <button
                  type="button"
                  onClick={handleStart}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-immune-teal text-white py-2 px-3 text-xs font-bold hover:bg-teal-600 transition"
                >
                  <Play className="w-3.5 h-3.5" />
                  {hasStartedOnce ? 'Tekrar' : 'Başlat'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStopAndReset}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 text-slate-200 py-2 px-3 text-xs font-semibold hover:bg-slate-700 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Başa Al
                </button>
              )}
            </div>
          )}

          {interactive3S && !frozenMuted && (
            <button
              type="button"
              disabled={!playing && !endedWithoutFreeze}
              onClick={handleFreezeAndMute}
              className={`${compact ? 'flex-1 px-2.5' : 'w-full'} inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold border-2 transition ${
                playing || endedWithoutFreeze
                  ? 'border-rose-400 bg-rose-600 text-white hover:bg-rose-700 animate-pulse shadow-md'
                  : 'border-slate-700 bg-slate-800/60 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Pause className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">[S]ABİTLE & SESSİZE AL</span>
            </button>
          )}
        </div>
      </div>

      {interactive3S && frozenMuted && transcript && (
        <div
          className={
            compact
              ? 'w-full shrink-0 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-[11px] text-slate-100'
              : 'rounded-2xl bg-slate-100 border border-slate-300 p-4 text-xs sm:text-sm text-slate-900'
          }
        >
          <span
            className={`font-mono text-[10px] font-bold uppercase tracking-wider block mb-0.5 ${
              compact ? 'text-teal-300' : 'text-slate-600'
            }`}
          >
            Siyah-Beyaz Yalın Metin (Gürültü Temizlendi)
          </span>
          <p className="font-semibold leading-snug">“{transcript}”</p>
        </div>
      )}
    </div>
  );
}
