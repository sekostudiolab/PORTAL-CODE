import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe, HardDrive, Layers, RefreshCw } from 'lucide-react';

export default function Web2EmbedCard({
  title,
  description,
  toolLabel = 'Etkileşimli Web 2.0 Tasarım Aracı',
  embedUrl = '',
  fallbackSlides = [],
  timeoutMs = 6000,
}) {
  const hasUrl = Boolean(embedUrl && embedUrl.trim().length > 0);
  const [mode, setMode] = useState(hasUrl ? 'loading' : 'fallback');
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!hasUrl) {
      setMode('fallback');
      return undefined;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setMode('fallback');
      return undefined;
    }

    setMode('loading');
    const timer = setTimeout(() => {
      setMode((prev) => (prev === 'loading' ? 'fallback' : prev));
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [embedUrl, hasUrl, timeoutMs]);

  const activeSlide = fallbackSlides[slideIndex] || {
    heading: title,
    body: description || 'Bu etkinlik için yerel etkileşimli bilgi kartı görüntüleniyor.',
    tip: 'MEB Fatih Ağı Uyumlu Yerel Mod',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden lab-card-shadow">
      <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <Layers className="w-4 h-4 text-teal-400" />
          <span>{toolLabel}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-200 font-normal">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          {mode === 'fallback' && hasUrl && (
            <button
              type="button"
              onClick={() => setMode('loading')}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-xs text-slate-200 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Dış Bağlantıyı Dene
            </button>
          )}
          {mode !== 'fallback' && (
            <button
              type="button"
              onClick={() => setMode('fallback')}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-500/20 text-amber-200 hover:bg-amber-500/30 px-2.5 py-1 text-xs font-medium transition"
            >
              <HardDrive className="w-3.5 h-3.5" />
              MEB Ağı / Yerel Yedek Modu
            </button>
          )}
        </div>
      </div>

      {mode !== 'fallback' && hasUrl ? (
        <div className="relative bg-slate-100 min-h-[300px]">
          {mode === 'loading' && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50/95 p-6 text-center">
              <div className="w-9 h-9 rounded-full border-4 border-shield-blue border-t-transparent animate-spin" />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                Etkileşimli Web 2.0 içerik yükleniyor...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Okul ağı engellerse 6 saniye içinde otomatik olarak yerel etkileşimli kartlara geçecektir.
              </p>
            </div>
          )}
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-[320px] border-0"
            loading="lazy"
            onLoad={() => setMode('iframe')}
            onError={() => setMode('fallback')}
          />
        </div>
      ) : (
        <div className="p-5 sm:p-6 bg-gradient-to-br from-slate-50 via-blue-50/40 to-teal-50/40">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 text-teal-800 px-3 py-1 text-xs font-semibold">
              <HardDrive className="w-3.5 h-3.5" />
              Çevrimdışı / MEB Ağı Uyumlu Etkileşimli Kart
            </span>
            {fallbackSlides.length > 0 && (
              <span className="font-mono text-xs text-slate-500">
                Kart {slideIndex + 1} / {fallbackSlides.length}
              </span>
            )}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
            <h4 className="font-display font-bold text-base sm:text-lg text-slate-900">{activeSlide.heading}</h4>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">{activeSlide.body}</p>
            {activeSlide.tip && (
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-blue-50 text-shield-blue px-3 py-1.5 text-xs font-semibold">
                <Globe className="w-3.5 h-3.5" />
                {activeSlide.tip}
              </div>
            )}
          </div>

          {fallbackSlides.length > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSlideIndex((i) => (i - 1 + fallbackSlides.length) % fallbackSlides.length)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 sm:px-3 py-2 min-h-[40px] text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 transition"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                Önceki Kart
              </button>
              <div className="flex items-center">
                {fallbackSlides.map((s, idx) => (
                  <button
                    key={s.heading}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Kart ${idx + 1}`}
                    className="group min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        idx === slideIndex ? 'w-5 sm:w-6 bg-shield-blue' : 'w-2 bg-slate-300 group-hover:bg-slate-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSlideIndex((i) => (i + 1) % fallbackSlides.length)}
                className="inline-flex items-center gap-1 rounded-lg bg-shield-blue text-white px-2.5 sm:px-3 py-2 min-h-[40px] text-xs font-semibold whitespace-nowrap hover:bg-blue-800 transition"
              >
                Sonraki Kart
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
