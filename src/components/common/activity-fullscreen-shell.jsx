import React, { useEffect, useRef } from 'react';
import { Maximize2, Minimize2, Smartphone } from 'lucide-react';
import { useFullscreenActivity } from '../../hooks/useFullscreenActivity';

export function FullscreenTriggerButton({
  isFullscreen = false,
  onClick,
  className = '',
  label = 'Tam Ekran',
}) {
  return (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
      aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran yatay uygulama modunu aç'}
      title={isFullscreen ? 'Tam ekrandan çık' : 'Tam Ekran'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950/80 hover:bg-shield-blue text-white border border-white/25 backdrop-blur-sm px-3 py-2 min-h-[44px] min-w-[44px] text-[11px] font-bold shadow-lg transition ${className}`}
    >
      {isFullscreen ? (
        <>
          <Minimize2 className="w-3.5 h-3.5 shrink-0" />
          <span>Küçült</span>
        </>
      ) : (
        <>
          <Maximize2 className="w-3.5 h-3.5 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

/**
 * Tek DOM ağacını koruyarak (Zero-Unmount) etkinlikleri normal görünüm ile
 * yatay tam ekran uygulama modu arasında geçirir.
 */
export default function ActivityFullscreenShell({
  title = '',
  badge = '',
  statusText = '',
  resetScrollKey,
  active = true,
  lockLandscape = true,
  normalWrapperClassName = 'space-y-6',
  normalBodyClassName = 'space-y-6',
  normalStageWrapperClassName = '',
  normalControlsWrapperClassName = '',
  renderNormalHeader,
  renderStage,
  renderStageFooter,
  renderControls,
}) {
  const panelScrollRef = useRef(null);
  const {
    containerRef,
    isFullscreen,
    isPortraitMobile,
    portraitDismissed,
    dismissPortraitHint,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  } = useFullscreenActivity({ lockLandscape, active });

  useEffect(() => {
    if (isFullscreen && panelScrollRef.current) {
      panelScrollRef.current.scrollTop = 0;
    }
  }, [resetScrollKey, isFullscreen]);

  const helperProps = {
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  };

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? 'fixed inset-0 !m-0 z-[200] h-[100dvh] w-[100vw] bg-slate-950 flex flex-col overflow-hidden fullscreen-safe-pad'
          : normalWrapperClassName
      }
    >
      {!isFullscreen && renderNormalHeader ? renderNormalHeader(helperProps) : null}

      <div
        className={
          isFullscreen
            ? 'flex-1 min-h-0 min-w-0 flex flex-col landscape:flex-row overflow-hidden'
            : normalBodyClassName
        }
      >
        {/* SLOT A: Görsel / Video / Canvas Sahnesi (Her iki modda aynı fiber konumu) */}
        <div
          className={
            isFullscreen
              ? 'flex-1 min-w-0 min-h-0 flex flex-col bg-slate-950 p-2 sm:p-3 gap-2 relative overflow-hidden'
              : normalStageWrapperClassName
          }
        >
          <div
            className={
              isFullscreen
                ? 'flex-1 min-h-0 w-full flex items-center justify-center fullscreen-stage-box'
                : ''
            }
          >
            {renderStage(helperProps)}
          </div>
          {renderStageFooter ? renderStageFooter(helperProps) : null}
        </div>

        {/* SLOT B: Etkileşim & Kontrol Paneli (Her iki modda aynı fiber konumu) */}
        <div
          className={
            isFullscreen
              ? 'w-full h-[46%] landscape:h-full landscape:w-[340px] md:landscape:w-[380px] xl:landscape:w-[430px] shrink-0 bg-white border-t landscape:border-t-0 landscape:border-l border-slate-200 flex flex-col overflow-hidden'
              : normalControlsWrapperClassName
          }
        >
          {isFullscreen && (
            <div className="shrink-0 flex items-center justify-between gap-2 px-3 py-2 bg-lab-navy text-white border-b border-slate-800">
              <div className="min-w-0 flex items-center gap-2">
                {badge && (
                  <span className="shrink-0 rounded-md bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-300">
                    {badge}
                  </span>
                )}
                <span className="truncate font-display font-bold text-xs text-white">{title}</span>
              </div>
              <div className="shrink-0 flex items-center gap-1.5">
                {statusText && (
                  <span className="rounded-md bg-slate-800 border border-slate-700 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300 whitespace-nowrap">
                    {statusText}
                  </span>
                )}
                <button
                  type="button"
                  onClick={exitFullscreen}
                  aria-label="Tam ekrandan çık"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 min-h-[44px] min-w-[44px] text-[11px] font-bold transition shadow-sm"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Çık</span>
                </button>
              </div>
            </div>
          )}

          <div
            ref={panelScrollRef}
            className={isFullscreen ? 'flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 space-y-3' : ''}
          >
            {renderControls(helperProps)}
          </div>
        </div>
      </div>

      {/* iPhone / Dikey Mobil "Telefonu Yan Çevir" Yönlendirme Katmanı */}
      {isFullscreen && isPortraitMobile && !portraitDismissed && (
        <div className="absolute inset-0 z-[120] bg-slate-950/92 backdrop-blur-md text-white flex flex-col items-center justify-center p-6 text-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-shield-blue/25 border border-cyan-400/40 flex items-center justify-center">
            <Smartphone className="w-9 h-9 text-cyan-300 animate-phone-rotate" />
          </div>
          <div className="space-y-1.5 max-w-xs">
            <h3 className="font-display font-extrabold text-lg text-white">
              Daha Büyük Görünüm İçin Telefonu Yan Çevir
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Telefonunu yatay konuma çevirdiğinde görsel ve etkinlik kontrolleri otomatik olarak tam ekran yan yana
              yerleşir.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={dismissPortraitHint}
              className="rounded-xl bg-shield-blue hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-bold transition"
            >
              Dikeyde Devam Et
            </button>
            <button
              type="button"
              onClick={exitFullscreen}
              className="rounded-xl border border-slate-600 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2.5 text-xs font-semibold transition"
            >
              Tam Ekrandan Çık
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
