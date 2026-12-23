import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Eraser,
  HeartHandshake,
  Lightbulb,
  Lock,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import SmartModuleImage from '../common/smart-module-image';
import Web2EmbedCard from '../common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../common/activity-fullscreen-shell';
import {
  MODUL4_DEPRIVATION_POST,
  MODUL4_DEPRIVATION_PRE,
  MODULE4_INGREDIENTS,
} from '../../data/modul4Data';
import { saveModuleInteraction } from '../../services/dataAdapter';

function drawCoverImage(ctx, img, w, h) {
  const iw = img.naturalWidth || img.width || w;
  const ih = img.naturalHeight || img.height || h;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawFallbackStagedCanvas(ctx, w, h, caseItem) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#4c1d95');
  grad.addColorStop(0.55, '#be185d');
  grad.addColorStop(1, '#d97706');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Dekoratif vitrin parıltı halkaları
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w * 0.82, h * 0.25, 76, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fillRect(28, 26, 330, 38);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('ÜST KATMAN: KUSURSUZ VİTRİN', 44, 51);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(caseItem.title, w / 2, h / 2 - 12);

  ctx.fillStyle = '#fef3c7';
  ctx.font = '18px sans-serif';
  ctx.fillText(`“${caseItem.stagedCaption}”`.slice(0, 74), w / 2, h / 2 + 28);
  ctx.textAlign = 'start';
}

export default function ScratchRealityCanvas({
  caseItem,
  detectiveCode,
  onCaseComplete,
  onNextCase,
  hasNextCase = true,
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const lastSampleTsRef = useRef(0);
  const sceneStartRef = useRef(performance.now());
  const scratchUnlockRef = useRef(performance.now());

  // 1: Kıyaslama barometresi (tuval kilitli)
  // 2: Kazı-Kazan keşfi (%60'a kadar)
  // 3: Mutfaktaki 2 gizli hileyi yakala
  // 4: Kazıma sonrası barometre + "Gerçek Hayat Değerlidir" kartı
  const [microStep, setMicroStep] = useState(1);

  const [preDeprivation, setPreDeprivation] = useState(null);
  const [scratchedPct, setScratchedPct] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [scratchDurationSec, setScratchDurationSec] = useState(0);
  const [showAccessibilityBtn, setShowAccessibilityBtn] = useState(false);

  const [selectedTricks, setSelectedTricks] = useState([]);
  const [tricksChecked, setTricksChecked] = useState(false);
  const [tricksCorrectCount, setTricksCorrectCount] = useState(0);

  const [postDeprivation, setPostDeprivation] = useState(null);
  const [sceneSaved, setSceneSaved] = useState(false);

  // Sahne değiştiğinde state'i sıfırla
  useEffect(() => {
    sceneStartRef.current = performance.now();
    scratchUnlockRef.current = performance.now();
    isDrawingRef.current = false;
    lastPointRef.current = null;
    setMicroStep(1);
    setPreDeprivation(null);
    setScratchedPct(0);
    setRevealed(false);
    setScratchDurationSec(0);
    setShowAccessibilityBtn(false);
    setSelectedTricks([]);
    setTricksChecked(false);
    setTricksCorrectCount(0);
    setPostDeprivation(null);
    setSceneSaved(false);
  }, [caseItem.id]);

  // HTML5 Canvas üzerine Kusursuz Vitrin katmanını çiz
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const width = 960;
    const height = 540;
    canvas.width = width;
    canvas.height = height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    let cancelled = false;
    drawFallbackStagedCanvas(ctx, width, height, caseItem);

    if (caseItem.stagedImage?.trim()) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (!cancelled) {
          drawCoverImage(ctx, img, width, height);
        }
      };
      img.onerror = () => {
        if (!cancelled) {
          drawFallbackStagedCanvas(ctx, width, height, caseItem);
        }
      };
      img.src = caseItem.stagedImage;
    }

    return () => {
      cancelled = true;
    };
  }, [caseItem]);

  // Kazıma kilidi açıldıktan 5 sn sonra klavye/erişilebilirlik destek butonunu göster
  useEffect(() => {
    if (microStep !== 2 || revealed) return undefined;
    const timer = window.setTimeout(() => setShowAccessibilityBtn(true), 5000);
    return () => window.clearTimeout(timer);
  }, [microStep, revealed]);

  const computeScratchedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    let sampled = 0;
    const stride = 24;
    for (let i = 3; i < data.length; i += 4 * stride) {
      sampled += 1;
      if (data[i] < 40) transparentPixels += 1;
    }
    return sampled > 0 ? Math.round((transparentPixels / sampled) * 100) : 0;
  }, []);

  const revealCanvasCompletely = useCallback(
    (finalPct = 100) => {
      if (revealed) return;
      const dur = Math.max(1, Math.round((performance.now() - scratchUnlockRef.current) / 1000));
      setScratchedPct(finalPct);
      setScratchDurationSec(dur);
      setRevealed(true);
      setMicroStep((prev) => (prev < 3 ? 3 : prev));
    },
    [revealed]
  );

  const checkProgress = useCallback(
    (force = false) => {
      if (microStep !== 2 || revealed) return;
      const now = performance.now();
      if (!force && now - lastSampleTsRef.current < 90) return;
      lastSampleTsRef.current = now;

      const pct = computeScratchedPercent();
      setScratchedPct(pct);
      if (pct >= 60) {
        revealCanvasCompletely(pct);
      }
    },
    [microStep, revealed, computeScratchedPercent, revealCanvasCompletely]
  );

  const getCanvasCoords = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: ((clientX - rect.left) * canvas.width) / rect.width,
      y: ((clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const eraseLine = (from, to) => {
    const canvas = canvasRef.current;
    if (!canvas || !to) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const start = from || to;
    const dx = to.x - start.x;
    const dy = to.y - start.y;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(dist / 10));

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i <= steps; i += 1) {
      const px = start.x + (dx * i) / steps;
      const py = start.y + (dy * i) / steps;
      ctx.beginPath();
      ctx.arc(px, py, 38, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  // Mikro Adım 1 seçimi
  const handleSelectPre = (val) => {
    if (microStep !== 1) return;
    setPreDeprivation(val);
    scratchUnlockRef.current = performance.now();
    setMicroStep(2);
  };

  // Mikro Adım 3 seçimi (2 gizli hile)
  const toggleTrick = (trickId) => {
    if (tricksChecked) return;
    setSelectedTricks((prev) => {
      if (prev.includes(trickId)) return prev.filter((id) => id !== trickId);
      if (prev.length >= 2) return prev;
      return [...prev, trickId];
    });
  };

  const handleConfirmTricks = () => {
    if (selectedTricks.length !== 2 || tricksChecked) return;
    const hits = selectedTricks.filter((t) => caseItem.correctTricks.includes(t)).length;
    setTricksCorrectCount(hits);
    setTricksChecked(true);
    setMicroStep(4);
  };

  // Mikro Adım 4 seçimi + log kaydı
  const handleSelectPost = async (val) => {
    if (sceneSaved) return;
    setPostDeprivation(val);
    setSceneSaved(true);

    const drop = Number(preDeprivation ?? 2) - Number(val);
    const totalDur = Math.max(3, Math.round((performance.now() - sceneStartRef.current) / 1000));
    const payload = {
      sceneCode: caseItem.code,
      caseId: caseItem.id,
      domain: caseItem.domain,
      pre_scratch_deprivation: preDeprivation,
      post_scratch_deprivation: val,
      deprivation_drop: drop,
      scratch_percent: Math.max(60, scratchedPct),
      scratch_duration_sec: Math.max(1, scratchDurationSec),
      tricks_selected: selectedTricks,
      tricks_correct_count: tricksCorrectCount,
      duration_sec: totalDur,
    };

    await saveModuleInteraction({
      detective_code: detectiveCode,
      module_id: 'modul-4',
      module_no: 4,
      item_id: caseItem.id,
      interaction_type: 'modul4_scratch_scene',
      score: tricksCorrectCount + (drop > 0 ? 1 : 0),
      payload,
    });

    if (onCaseComplete) {
      onCaseComplete(caseItem.id, payload);
    }
  };

  return (
    <ActivityFullscreenShell
      badge={caseItem.code}
      title={caseItem.title}
      statusText={`Kazınan: %${revealed ? Math.max(60, scratchedPct) : scratchedPct}`}
      resetScrollKey={`${caseItem.id}-${microStep}`}
      normalWrapperClassName="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lab-card-shadow space-y-6"
      normalBodyClassName="space-y-6"
      renderNormalHeader={() => (
        <div className="space-y-5">
          {/* Başlık + 4 Mikro Adım Göstergesi */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-rose-50 text-rose-800 px-3 py-1 text-xs font-bold">
                  {caseItem.code} • Zorluk: {caseItem.difficulty}
                </span>
                <span className="rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-xs font-bold">
                  Alan: {caseItem.domain}
                </span>
              </div>
              <h2 className="mt-1.5 font-display font-extrabold text-xl text-slate-900">{caseItem.title}</h2>
            </div>

            <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
              {[
                { id: 1, label: '1. Ön Barometre' },
                { id: 2, label: '2. Kazı-Kazan' },
                { id: 3, label: '3. Mutfak Hilesi' },
                { id: 4, label: '4. Son Barometre' },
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

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
              <Eraser className="w-4 h-4 text-rose-600" />
              {revealed
                ? 'Gerçeklik Katmanı %100 Açıldı!'
                : microStep === 1
                  ? 'Vitrin Görseli İnceleniyor (Kazıma Kilidi Kapalı)'
                  : 'Parmağınla veya farenle parlak vitrini kazıyarak altındaki gerçeği ortaya çıkar!'}
            </span>
            <span className="font-mono font-bold bg-slate-900 text-amber-300 px-3 py-1 rounded-xl">
              Kazınan Alan: %{revealed ? Math.max(60, scratchedPct) : scratchedPct} / %60
            </span>
          </div>
        </div>
      )}
      renderStage={({ isFullscreen, toggleFullscreen }) => (
        <div
          className={
            isFullscreen
              ? 'relative stage-fit-16-9 rounded-xl overflow-hidden border border-slate-700 bg-slate-900 select-none touch-none'
              : 'relative w-full aspect-[16/9] rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-900 select-none touch-none'
          }
        >
          {/* Alt Katman: Samimi Gerçeklik (Mikro Adım 1 kilitliyken gizli kalır) */}
          <SmartModuleImage
            src={caseItem.realImage}
            alt={caseItem.realCaption}
            title={caseItem.title}
            subtitle={caseItem.realCaption}
            badge={`${caseItem.code} • SAMİMİ GERÇEKLİK`}
            tone="real"
            aspect="16/9"
            className={`w-full h-full object-cover ${microStep === 1 && !revealed ? 'opacity-0' : 'opacity-100'}`}
          />

          {/* Üst Katman: HTML5 Canvas Kusursuz Vitrin */}
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              if (e.target?.closest?.('button')) return;
              if (microStep !== 2 || revealed) return;
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // yoksay
              }
              isDrawingRef.current = true;
              const pt = getCanvasCoords(e.clientX, e.clientY);
              lastPointRef.current = pt;
              eraseLine(pt, pt);
              checkProgress(false);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current || microStep !== 2 || revealed) return;
              const pt = getCanvasCoords(e.clientX, e.clientY);
              eraseLine(lastPointRef.current, pt);
              lastPointRef.current = pt;
              checkProgress(false);
            }}
            onPointerUp={() => {
              if (!isDrawingRef.current) return;
              isDrawingRef.current = false;
              lastPointRef.current = null;
              checkProgress(true);
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
              lastPointRef.current = null;
              checkProgress(true);
            }}
            onPointerLeave={() => {
              if (!isDrawingRef.current) return;
              isDrawingRef.current = false;
              lastPointRef.current = null;
              checkProgress(true);
            }}
            className={`absolute inset-0 w-full h-full touch-none ${
              revealed
                ? 'transition-opacity duration-500 opacity-0 pointer-events-none'
                : microStep === 2
                  ? 'cursor-crosshair opacity-100'
                  : 'opacity-100'
            }`}
          />

          {!isFullscreen && (
            <FullscreenTriggerButton
              isFullscreen={isFullscreen}
              onClick={toggleFullscreen}
              className="absolute top-3 right-3 z-20"
            />
          )}

          {/* Mikro Adım 1 Kilit Şeridi (Sol üstte, Tam Ekran butonuyla çakışmaz) */}
          {microStep === 1 && (
            <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-slate-950/85 text-amber-300 px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 border border-amber-400/40">
              <Lock className="w-3.5 h-3.5" />
              Kazıma Kilitli • Önce Ön Barometre
            </div>
          )}

          {/* Erişilebilirlik için 5 sn sonra beliren destek butonu */}
          {microStep === 2 && !revealed && showAccessibilityBtn && (
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                revealCanvasCompletely(100);
              }}
              className="absolute bottom-3 right-3 z-20 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white border border-white/25 px-3 py-1.5 text-xs font-semibold shadow-md transition"
            >
              Tuvali Tamamen Kazı
            </button>
          )}
        </div>
      )}
      renderStageFooter={({ isFullscreen }) =>
        !revealed ? (
          <div
            className={
              isFullscreen
                ? 'shrink-0 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-[11px] text-slate-100 truncate'
                : 'mt-2.5 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-900'
            }
          >
            <strong className={`uppercase text-[11px] tracking-wider ${isFullscreen ? 'text-slate-300 mr-1.5' : 'text-slate-600 block mb-0.5'}`}>
              Paylaşım Yazısı{isFullscreen ? ':' : ''}
            </strong>
            “{caseItem.stagedCaption}”
          </div>
        ) : (
          <div
            className={
              isFullscreen
                ? 'shrink-0 rounded-xl bg-slate-900 border border-emerald-500/40 px-3 py-2 text-[11px] text-emerald-100 truncate'
                : 'mt-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-950'
            }
          >
            <strong className={`uppercase text-[11px] tracking-wider ${isFullscreen ? 'text-emerald-300 mr-1.5' : 'text-emerald-800 block mb-0.5'}`}>
              {isFullscreen ? 'Gerçeklik:' : 'Ortaya Çıkan Samimi Gerçeklik'}
            </strong>
            {caseItem.realCaption}
          </div>
        )
      }
      renderControls={({ isFullscreen }) => (
        <div className={isFullscreen ? 'space-y-3' : 'space-y-6'}>
          {/* MİKRO ADIM 1 — KIYASLAMA BAROMETRESİ (KAZIMA ÖNCESİ) */}
          {microStep === 1 && (
            <div className={`rounded-2xl bg-slate-50 border border-slate-200 ${isFullscreen ? 'p-3.5 space-y-2.5' : 'p-5 space-y-3'}`}>
              <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                Mikro Adım 1 • Kıyaslama Barometresi (Kazıma Öncesi)
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                Bu paylaşımı ekranında görsen kendi hayatınla kıyaslayıp eksiklik hisseder misin?
              </p>
              <div className={`grid grid-cols-1 ${isFullscreen ? '' : 'sm:grid-cols-3'} gap-2`}>
                {MODUL4_DEPRIVATION_PRE.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPre(opt.value)}
                    className="text-left rounded-xl border border-slate-200 bg-white hover:border-shield-blue hover:bg-blue-50 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition"
                  >
                    <span className="font-mono text-[11px] text-slate-500 block mb-0.5">Seviye {opt.value}/3</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* MİKRO ADIM 2 BİLGİ KUTUSU */}
          {microStep === 2 && !revealed && (
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-3.5 text-xs sm:text-sm text-slate-800 flex items-center justify-between gap-3">
              <span>
                <strong>Mikro Adım 2 • Kazı-Kazan Keşfi:</strong> Fotoğrafın üstünü parmağınla kazı. En az{' '}
                <strong>%60</strong> kazıdığında sahne tamamen açılacak!
              </span>
              <span className="font-mono font-bold text-shield-blue shrink-0">%{scratchedPct} / %60</span>
            </div>
          )}

          {/* MİKRO ADIM 3 — MUTFAKTAKİ 2 GİZLİ HİLEYİ YAKALA */}
          {microStep >= 3 && (
            <div className={`rounded-2xl bg-slate-50 border border-slate-200 ${isFullscreen ? 'p-3.5 space-y-3' : 'p-5 space-y-4'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
                    <ChefHat className="w-4 h-4" />
                    Mikro Adım 3 • Mutfaktaki 2 Gizli Hileyi Yakala
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1">
                    Bu sahneyi kusursuz göstermek için mutfakta kullanılan <strong>2 ana hileyi</strong> işaretle! (
                    {selectedTricks.length}/2)
                  </p>
                </div>
                {tricksChecked && (
                  <span className="rounded-xl bg-emerald-100 text-emerald-900 px-3 py-1 font-mono text-xs font-bold">
                    Doğru Hile: {tricksCorrectCount} / 2
                  </span>
                )}
              </div>

              <div className={`grid grid-cols-1 ${isFullscreen ? '' : 'sm:grid-cols-2'} gap-2`}>
                {MODULE4_INGREDIENTS.map((ing) => {
                  const picked = selectedTricks.includes(ing.id);
                  const isTrueTrick = caseItem.correctTricks.includes(ing.id);
                  let styleClass = 'border-slate-200 bg-white text-slate-800 hover:border-shield-blue';
                  if (tricksChecked) {
                    if (isTrueTrick) {
                      styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                    } else if (picked && !isTrueTrick) {
                      styleClass = 'border-rose-400 bg-rose-50 text-rose-900';
                    } else {
                      styleClass = 'border-slate-200 bg-white/60 text-slate-500';
                    }
                  } else if (picked) {
                    styleClass = 'border-shield-blue bg-blue-50 text-shield-blue font-bold ring-2 ring-blue-200';
                  }

                  return (
                    <button
                      key={ing.id}
                      type="button"
                      disabled={tricksChecked}
                      onClick={() => toggleTrick(ing.id)}
                      className={`text-left rounded-xl border p-3 text-xs sm:text-sm transition flex items-start justify-between gap-2 ${styleClass}`}
                    >
                      <span>{ing.shortTitle}</span>
                      {tricksChecked && isTrueTrick && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>

              {!tricksChecked ? (
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={selectedTricks.length !== 2}
                    onClick={handleConfirmTricks}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-blue-800 transition disabled:opacity-40"
                  >
                    Hile Seçimini Onayla
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-xs text-teal-950">
                  <strong>Mutfak Notu:</strong> {caseItem.tricksNote}
                </div>
              )}
            </div>
          )}

          {/* MİKRO ADIM 4 — KAZIMA SONRASI BAROMETRE + GERÇEK HAYAT DEĞERLİDİR KARTI */}
          {microStep === 4 && (
            <div className="space-y-4">
              <div className={`rounded-2xl bg-slate-50 border border-slate-200 ${isFullscreen ? 'p-3.5 space-y-2.5' : 'p-5 space-y-3'}`}>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                  Mikro Adım 4 • Kazıma Sonrası Barometre
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 font-medium">
                  Tüm sahneyi inceledikten sonra bu paylaşım karşısında şu an ne hissediyorsun?
                </p>
                <div className={`grid grid-cols-1 ${isFullscreen ? '' : 'sm:grid-cols-3'} gap-2`}>
                  {MODUL4_DEPRIVATION_POST.map((opt) => {
                    const picked = postDeprivation === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={sceneSaved}
                        onClick={() => handleSelectPost(opt.value)}
                        className={`text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-bold transition ${
                          picked
                            ? 'border-shield-blue bg-blue-50 text-shield-blue ring-2 ring-blue-200'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-shield-blue disabled:opacity-60'
                        }`}
                      >
                        <span className={`font-mono text-[11px] block mb-0.5 ${picked ? 'text-shield-blue' : 'text-slate-500'}`}>
                          Seviye {opt.value}/3
                        </span>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {sceneSaved && (
                <div className={`rounded-3xl bg-white border-2 border-emerald-300 ${isFullscreen ? 'p-4 space-y-3' : 'p-5 sm:p-6 space-y-4'}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-xs font-bold">
                      <Sparkles className="w-4 h-4" />
                      Gerçek Hayat Değerlidir!
                    </span>
                    <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-white px-3 py-1 text-xs font-mono font-bold">
                      <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
                      Önce: {preDeprivation}/3 → Sonra: {postDeprivation}/3 (Fark:{' '}
                      {preDeprivation - postDeprivation >= 0
                        ? `${preDeprivation - postDeprivation} azalma`
                        : `+${Math.abs(preDeprivation - postDeprivation)}`}
                      )
                    </div>
                  </div>

                  {caseItem.debunkCard.web2EmbedUrl ? (
                    <Web2EmbedCard
                      title={caseItem.debunkCard.title}
                      description={caseItem.debunkCard.fact}
                      toolLabel="Etkileşimli Web 2.0 Kartları"
                      embedUrl={caseItem.debunkCard.web2EmbedUrl}
                      fallbackSlides={[
                        {
                          heading: caseItem.debunkCard.title,
                          body: caseItem.debunkCard.fact,
                          tip: caseItem.debunkCard.tip,
                        },
                      ]}
                    />
                  ) : (
                    <>
                      <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900">{caseItem.debunkCard.title}</h3>
                      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {caseItem.debunkCard.fact}
                      </div>
                      <div className="rounded-2xl bg-blue-50 border border-blue-200 p-3 text-xs text-slate-800 flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-shield-blue shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-shield-blue">Mutfak İpucu:</strong> {caseItem.debunkCard.tip}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-3.5 text-xs text-emerald-950 flex items-start gap-2">
                        <HeartHandshake className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-emerald-900">
                            TYMM Değerler Notu ({caseItem.debunkCard.valueTitle}):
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
                        {hasNextCase ? 'Sıradaki Sahneye Geç' : 'Etkinlik 4.3: Vitrin mi, Gerçek Değer mi? Bölümüne Geç'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    />
  );
}
