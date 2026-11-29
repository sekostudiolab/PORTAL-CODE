import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eraser, Lock, Sparkles, TrendingDown } from 'lucide-react';
import { drawModule4GlareOnCanvas, getModule4RealityDataUrl } from '../../utils/scene-art';
import { saveModuleInteraction } from '../../services/dataAdapter';

export default function ScratchRealityCanvas({
  caseItem,
  detectiveCode,
  isCompleted,
  onCaseComplete,
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);

  const [envyBefore, setEnvyBefore] = useState(6);
  const [beforeLockedIn, setBeforeLockedIn] = useState(false);
  const [scratchedPct, setScratchedPct] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const [envyAfter, setEnvyAfter] = useState(2);
  const [afterSaved, setAfterSaved] = useState(isCompleted);

  const realitySrc = caseItem.realityImageUrl?.trim()
    ? caseItem.realityImageUrl
    : getModule4RealityDataUrl(caseItem.id);

  // Canvas üst katmanını çiz
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = 800;
    const height = 420;
    canvas.width = width;
    canvas.height = height;

    if (caseItem.glareImageUrl?.trim()) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => ctx.drawImage(img, 0, 0, width, height);
      img.onerror = () => drawModule4GlareOnCanvas(ctx, width, height, caseItem.id);
      img.src = caseItem.glareImageUrl;
    } else {
      drawModule4GlareOnCanvas(ctx, width, height, caseItem.id);
    }
  }, [caseItem.id, caseItem.glareImageUrl]);

  const computeScratchedPercent = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    const step = 16; // Örnekleme ile yüksek performans
    let sampled = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      sampled += 1;
      if (data[i] < 40) transparentPixels += 1;
    }
    return sampled > 0 ? Math.round((transparentPixels / sampled) * 100) : 0;
  };

  const scratchAtClientPos = (clientX, clientY) => {
    if (!beforeLockedIn || revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const finalizeStroke = () => {
    if (!beforeLockedIn || revealed) return;
    const pct = computeScratchedPercent();
    setScratchedPct(pct);
    if (pct >= 60) {
      setRevealed(true);
    }
  };

  const handleSaveAfter = async () => {
    const envyDelta = envyBefore - envyAfter;
    setAfterSaved(true);
    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-4',
      interaction_type: 'scratch_reality_completed',
      score: Math.max(0, envyDelta),
      payload: {
        caseId: caseItem.id,
        envy_before: envyBefore,
        envy_after: envyAfter,
        envy_delta: envyDelta,
        scratched_percent: Math.max(60, scratchedPct),
      },
    });
    onCaseComplete(caseItem.id, envyDelta);
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
            <Eraser className="w-4 h-4" />
            Kazı-Kazan Gerçeklik Tuvali
          </span>
          <h2 className="mt-1 font-display font-bold text-xl text-slate-900">{caseItem.title}</h2>
          <p className="text-xs sm:text-sm text-slate-600 italic mt-0.5">{caseItem.glareCaption}</p>
        </div>
        <span className="font-mono text-xs font-bold bg-slate-100 text-slate-800 px-3 py-1.5 rounded-xl">
          Kazınan Alan: %{revealed ? 100 : scratchedPct} / %60 Hedef
        </span>
      </div>

      {/* Adım 1: Kazıma Öncesi Kıyaslama Puanı (envy_before) */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-bold text-amber-950">
            1. Önce dürüstçe işaretle: Bu parlak vitrin paylaşımı sende "Keşke benimki de böyle olsaydı" hissi uyandırıyor mu? (1–10)
          </p>
          <span className="font-mono text-base font-extrabold text-glare-amber">{envyBefore} / 10</span>
        </div>
        <input
          type="range"
          min={1}
          max={10}
          disabled={beforeLockedIn}
          value={envyBefore}
          onChange={(e) => setEnvyBefore(Number(e.target.value))}
          className="w-full accent-amber-600 cursor-pointer"
        />
        {!beforeLockedIn && (
          <button
            type="button"
            onClick={() => setBeforeLockedIn(true)}
            className="rounded-xl bg-lab-navy text-white px-4 py-2 text-xs font-bold hover:bg-shield-blue transition"
          >
            Puanı Kaydet ve Kazıma Kilidini Aç
          </button>
        )}
      </div>

      {/* Adım 2: HTML5 Canvas Kazı-Kazan Alanı */}
      <div className="relative w-full aspect-[800/420] rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-100 select-none touch-none">
        {/* Alt Katman: Sıradan Gerçeklik */}
        <img src={realitySrc} alt={caseItem.realityTitle} className="w-full h-full object-fill" />

        {/* Üst Katman: Kazınabilir Parlak Filtre Canvas */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            onMouseDown={(e) => {
              isDrawingRef.current = true;
              scratchAtClientPos(e.clientX, e.clientY);
            }}
            onMouseMove={(e) => {
              if (isDrawingRef.current) scratchAtClientPos(e.clientX, e.clientY);
            }}
            onMouseUp={() => {
              isDrawingRef.current = false;
              finalizeStroke();
            }}
            onMouseLeave={() => {
              if (isDrawingRef.current) {
                isDrawingRef.current = false;
                finalizeStroke();
              }
            }}
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) {
                isDrawingRef.current = true;
                scratchAtClientPos(t.clientX, t.clientY);
              }
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (t && isDrawingRef.current) scratchAtClientPos(t.clientX, t.clientY);
            }}
            onTouchEnd={() => {
              isDrawingRef.current = false;
              finalizeStroke();
            }}
            className={`absolute inset-0 w-full h-full ${beforeLockedIn ? 'cursor-grab active:cursor-grabbing' : ''}`}
          />
        )}

        {/* Kilit Perdesi */}
        {!beforeLockedIn && (
          <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6 text-center">
            <Lock className="w-9 h-9 text-amber-300 mb-2" />
            <p className="font-display font-bold text-base">Kazıma Tuvali Kilitli</p>
            <p className="mt-1 text-xs text-slate-300 max-w-md">
              Önce yukarıdaki 1–10 sürgüsünden başlangıç puanını (envy_before) seçip kilidi açmalısın.
            </p>
          </div>
        )}
      </div>

      {/* Adım 3: %60 Kazınınca Açılan Gerçeklik + envy_after */}
      {revealed && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5 space-y-3">
            <div className="flex items-center gap-2 font-display font-bold text-base text-teal-950">
              <Sparkles className="w-5 h-5 text-immune-teal" />
              {caseItem.realityTitle}
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-teal-900">
              {caseItem.realityFacts.map((fact) => (
                <li key={fact}>• {fact}</li>
              ))}
            </ul>
            <p className="text-xs font-semibold text-shield-blue pt-1">Değer Notu: {caseItem.tymmHint}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                2. Perde arkasındaki gerçeği gördükten sonra şimdi kendini kaç puan kıyaslamış hissediyorsun? (1–10)
              </p>
              <span className="font-mono text-base font-extrabold text-immune-teal">{envyAfter} / 10</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              disabled={afterSaved}
              value={envyAfter}
              onChange={(e) => setEnvyAfter(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />

            {!afterSaved ? (
              <button
                type="button"
                onClick={handleSaveAfter}
                className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-5 py-2.5 text-xs font-bold hover:bg-teal-700 transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                Sonucu Kaydet ve Farkı Gör
              </button>
            ) : (
              <div className="rounded-xl bg-emerald-100 border border-emerald-300 px-4 py-3 text-xs sm:text-sm text-emerald-950 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  Önce: <strong>{envyBefore}</strong> → Sonra: <strong>{envyAfter}</strong> (Değişim:{' '}
                  <strong className="font-mono">{envyBefore - envyAfter >= 0 ? `-${envyBefore - envyAfter}` : `+${Math.abs(envyBefore - envyAfter)}`}</strong>{' '}
                  puan kıyaslama baskısı azalması).
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
