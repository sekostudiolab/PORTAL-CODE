import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Crosshair,
  Eye,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import SmartModuleImage from '../common/smart-module-image';
import Web2EmbedCard from '../common/web2-embed-card';
import ActivityFullscreenShell, { FullscreenTriggerButton } from '../common/activity-fullscreen-shell';
import { saveModuleInteraction } from '../../services/dataAdapter';

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function findBestMatchedFlaw(flawsList, xPct, yPct, pointerType) {
  const touchBonus = pointerType === 'touch' || pointerType === 'pen' ? 2.0 : 0.5;
  const edgeBonus = xPct <= 10 || xPct >= 90 || yPct <= 10 || yPct >= 90 ? 1.5 : 0;

  let bestFlaw = null;
  let bestScore = Infinity;

  for (const flaw of flawsList) {
    const zones =
      Array.isArray(flaw.hitZones) && flaw.hitZones.length > 0
        ? flaw.hitZones
        : [{ x: flaw.x, y: flaw.y, r: flaw.radius || 10 }];

    for (const z of zones) {
      const effR = (z.r || flaw.radius || 10) + touchBonus + edgeBonus;
      const dist = Math.hypot(xPct - z.x, yPct - z.y);
      if (dist <= effR) {
        const norm = dist / effR;
        if (norm < bestScore) {
          bestScore = norm;
          bestFlaw = flaw;
        }
      }
    }
  }

  return bestFlaw;
}

export default function EvidenceMagnifier({
  caseItem,
  detectiveCode,
  isPrivileged = false,
  onCaseCompleted,
  onNextCase,
  hasNextCase = true,
  nextButtonLabel = 'Sıradaki Vakaya Geç',
}) {
  const stageRef = useRef(null);
  const glanceStartRef = useRef(performance.now());
  const caseStartRef = useRef(performance.now());
  const activePointerIdRef = useRef(null);
  const isAimingRef = useRef(false);
  const wrongTimerRef = useRef(null);

  const [firstGlance, setFirstGlance] = useState(null); // { choice, fooled, ms }
  const [foundFlawIds, setFoundFlawIds] = useState([]);
  const [wrongClicks, setWrongClicks] = useState(0);
  const [wrongMarker, setWrongMarker] = useState(null); // { x, y, id }
  const [feedback, setFeedback] = useState('');
  const [aimState, setAimState] = useState(null); // { xPct, yPct, pxX, pxY, stageW, stageH, rectTop, pointerType }
  const [resolvedImgSrc, setResolvedImgSrc] = useState('');
  const [caseSaved, setCaseSaved] = useState(false);

  // Admin / Demo Koordinat Kalibrasyon Modu
  const [calibrationMode, setCalibrationMode] = useState(false);
  const [calibratedCoord, setCalibratedCoord] = useState(null);
  const [copiedCoord, setCopiedCoord] = useState(false);

  // Vaka değiştiğinde tüm geçici durumları sıfırla
  useEffect(() => {
    glanceStartRef.current = performance.now();
    caseStartRef.current = performance.now();
    activePointerIdRef.current = null;
    isAimingRef.current = false;
    if (wrongTimerRef.current) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }

    setFirstGlance(null);
    setFoundFlawIds([]);
    setWrongClicks(0);
    setWrongMarker(null);
    setFeedback('');
    setAimState(null);
    setCaseSaved(false);
    setCalibratedCoord(null);
    setCopiedCoord(false);
  }, [caseItem.id]);

  useEffect(() => {
    return () => {
      if (wrongTimerRef.current) {
        window.clearTimeout(wrongTimerRef.current);
      }
    };
  }, []);

  const flaws = caseItem.flaws || [];
  const allFound = foundFlawIds.length >= flaws.length;
  const isMagnifierUnlocked = Boolean(firstGlance);
  const canInteractWithStage = (isMagnifierUnlocked && !allFound) || (calibrationMode && isPrivileged);

  // 3/3 kanıt bulunduğunda vaka logunu gönder ve üst bileşene bildir
  useEffect(() => {
    if (allFound && !caseSaved && firstGlance) {
      setCaseSaved(true);
      const durationSec = Math.max(2, Math.round((performance.now() - caseStartRef.current) / 1000));
      saveModuleInteraction({
        detective_code: detectiveCode,
        module_id: 'modul-1',
        module_no: 1,
        item_id: caseItem.id,
        interaction_type: 'modul1_case_completed',
        score: 3,
        payload: {
          first_glance_choice: firstGlance.choice,
          first_glance_fooled: firstGlance.fooled,
          first_glance_ms: firstGlance.ms,
          found_count: flaws.length,
          wrong_clicks: wrongClicks,
          case_duration_sec: durationSec,
        },
      });
      if (onCaseCompleted) {
        onCaseCompleted(caseItem.id, {
          first_glance_fooled: firstGlance.fooled,
          wrong_clicks: wrongClicks,
        });
      }
    }
  }, [allFound, caseSaved, firstGlance, detectiveCode, caseItem.id, flaws.length, wrongClicks, onCaseCompleted]);

  const handleFirstGlance = (choice) => {
    if (firstGlance) return;
    const ms = Math.max(150, Math.round(performance.now() - glanceStartRef.current));
    const fooled = choice === 'evet_gercek';
    setFirstGlance({ choice, fooled, ms });
  };

  const computePointerPoint = (clientX, clientY) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const pxX = clamp(clientX - rect.left, 0, rect.width);
    const pxY = clamp(clientY - rect.top, 0, rect.height);
    return {
      pxX,
      pxY,
      xPct: (pxX / rect.width) * 100,
      yPct: (pxY / rect.height) * 100,
      stageW: rect.width,
      stageH: rect.height,
      rectTop: rect.top,
    };
  };

  const evaluateAimRelease = (xPct, yPct, pointerType) => {
    if (calibrationMode && isPrivileged) {
      const next = { x: Math.round(xPct), y: Math.round(yPct) };
      setCalibratedCoord(next);
      setCopiedCoord(false);
      setFeedback(`Kalibrasyon koordinatı alındı: { x: ${next.x}, y: ${next.y} }`);
      return;
    }

    if (!isMagnifierUnlocked || allFound) return;

    const unfoundFlaws = flaws.filter((f) => !foundFlawIds.includes(f.id));
    const matchedUnfound = findBestMatchedFlaw(unfoundFlaws, xPct, yPct, pointerType);

    if (matchedUnfound) {
      setFoundFlawIds((prev) => [...prev, matchedUnfound.id]);
      setWrongMarker(null);
      setFeedback(`Kanıt Yakalandı: ${matchedUnfound.title}`);
      return;
    }

    const foundFlaws = flaws.filter((f) => foundFlawIds.includes(f.id));
    const matchedAlreadyFound = findBestMatchedFlaw(foundFlaws, xPct, yPct, pointerType);

    if (matchedAlreadyFound) {
      setWrongMarker(null);
      setFeedback('Bu kanıtı zaten tespit ettin! Büyüteç hedefini diğer gizli kanıtlara götür.');
      return;
    }

    setWrongClicks((prev) => prev + 1);
    const markerId = Date.now();
    setWrongMarker({ x: xPct, y: yPct, id: markerId });
    if (wrongTimerRef.current) {
      window.clearTimeout(wrongTimerRef.current);
    }
    wrongTimerRef.current = window.setTimeout(() => {
      setWrongMarker((cur) => (cur?.id === markerId ? null : cur));
    }, 900);
    setFeedback('Burada dönem veya doğa hatası yok! Görsele basılı tutup hedefi başka bölgeye sürükle.');
  };

  const handlePointerDown = (e) => {
    if (e.target?.closest?.('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!canInteractWithStage) return;

    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Bazı tarayıcı ortamlarında yoksay
    }

    activePointerIdRef.current = e.pointerId;
    isAimingRef.current = true;
    const pt = computePointerPoint(e.clientX, e.clientY);
    if (pt) {
      setAimState({ ...pt, pointerType: e.pointerType || 'mouse' });
    }
  };

  const handlePointerMove = (e) => {
    if (!isAimingRef.current || e.pointerId !== activePointerIdRef.current) return;
    e.preventDefault();
    const pt = computePointerPoint(e.clientX, e.clientY);
    if (pt) {
      setAimState({ ...pt, pointerType: e.pointerType || 'mouse' });
    }
  };

  const handlePointerUp = (e) => {
    if (!isAimingRef.current || e.pointerId !== activePointerIdRef.current) return;
    e.preventDefault();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Yoksay
    }

    isAimingRef.current = false;
    activePointerIdRef.current = null;
    const pt = computePointerPoint(e.clientX, e.clientY);
    setAimState(null);

    if (pt) {
      evaluateAimRelease(pt.xPct, pt.yPct, e.pointerType || 'mouse');
    }
  };

  const handlePointerCancel = (e) => {
    if (e.pointerId !== activePointerIdRef.current) return;
    isAimingRef.current = false;
    activePointerIdRef.current = null;
    setAimState(null);
  };

  const handleCopyCoord = async () => {
    if (!calibratedCoord) return;
    const snippet = `{ x: ${calibratedCoord.x}, y: ${calibratedCoord.y} }`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCoord(true);
    } catch {
      setCopiedCoord(false);
    }
  };

  const variantTone = caseItem.tab === 'tarih' ? 'history' : 'nature';
  const loupeBgSrc = resolvedImgSrc || caseItem.imageUrl;

  const buildLoupeGeo = (isFullscreen) => {
    if (!aimState || !loupeBgSrc) return null;
    const Z = 2.5;
    const L = aimState.stageW < 520 ? 136 : 156;
    let loupeX = clamp(aimState.pxX, L / 2 - 6, aimState.stageW - L / 2 + 6);
    let loupeY = aimState.pxY - (L / 2 + 44);
    const topClearance = isFullscreen ? 8 : 72;

    // Üst kenara veya üst menüye çok yaklaşırsa karşı yatay tarafa al
    if (aimState.rectTop + loupeY - L / 2 < topClearance) {
      if (aimState.pxX < aimState.stageW * 0.5) {
        loupeX = Math.min(aimState.stageW - L / 2 + 6, aimState.pxX + L / 2 + 42);
      } else {
        loupeX = Math.max(L / 2 - 6, aimState.pxX - L / 2 - 42);
      }
      loupeY = clamp(aimState.pxY + 12, L / 2 - 6, aimState.stageH - L / 2 + 6);
    }

    return {
      Z,
      L,
      loupeX,
      loupeY,
      bgWidth: aimState.stageW * Z,
      bgHeight: aimState.stageH * Z,
      bgPosX: L / 2 - aimState.pxX * Z,
      bgPosY: L / 2 - aimState.pxY * Z,
    };
  };

  const renderFirstGlanceBlock = (compact) => (
    <div
      className={`rounded-2xl border-2 border-blue-200 bg-blue-50/60 ${
        compact ? 'p-3 space-y-2' : 'p-4 sm:p-5 space-y-3'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-shield-blue">
          <Eye className="w-4 h-4 shrink-0" />
          Adım 1 • 5 Saniyelik İlk Bakış Testi
        </span>
        {firstGlance ? (
          <span className="rounded-full bg-emerald-100 text-emerald-900 px-2.5 py-0.5 text-[11px] font-bold font-mono">
            Yanıtlandı ({firstGlance.ms} ms) — Büyüteç Açık!
          </span>
        ) : (
          <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-[11px] font-bold inline-flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Seçim yapılınca 2,5x Büyüteç açılır
          </span>
        )}
      </div>
      {(!compact || !firstGlance) && (
        <>
          <p className="text-xs sm:text-sm font-semibold text-slate-900">{caseItem.firstGlanceQuestion}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={Boolean(firstGlance)}
              onClick={() => handleFirstGlance('evet_gercek')}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold border transition ${
                firstGlance?.choice === 'evet_gercek'
                  ? 'border-amber-500 bg-amber-100 text-amber-950'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-50'
              }`}
            >
              Evet, gerçek gibi
            </button>
            <button
              type="button"
              disabled={Boolean(firstGlance)}
              onClick={() => handleFirstGlance('hayir_supheli')}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold border transition ${
                firstGlance?.choice === 'hayir_supheli'
                  ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-50'
              }`}
            >
              Hayır, şüpheli
            </button>
          </div>
          {firstGlance && (
            <p className="text-xs text-slate-700 leading-relaxed">
              {firstGlance.fooled
                ? 'İlk bakışta gerçek gibi görünmesi normal! Parlak ışık ve bütünlük Algoritmik Göz Kamaşması yaratır. Şimdi görsele basılı tutup büyüteç hedefini 3 gizli kanıta götür ve bırak!'
                : 'Harika şüphe refleksi! Şimdi görsele basılı tutup büyüteçteki hedef işaretini 3 somut kanıtın üstüne götür ve parmağını çek!'}
            </p>
          )}
        </>
      )}
    </div>
  );

  const renderCalibrationBar = () =>
    isPrivileged && calibrationMode ? (
      <div className="rounded-2xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
        <div>
          <strong>Kalibrasyon Aktif:</strong> Görselin üzerinde basılı tutup büyüteçle hedefle ve bırak.
        </div>
        {calibratedCoord && (
          <div className="flex items-center gap-2">
            <code className="rounded-lg bg-white border border-amber-300 px-2 py-1 font-mono font-bold text-slate-900">
              {`{ x: ${calibratedCoord.x}, y: ${calibratedCoord.y} }`}
            </code>
            <button
              type="button"
              onClick={handleCopyCoord}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-500 text-slate-950 px-2.5 py-1 font-bold hover:bg-amber-400 transition"
            >
              {copiedCoord ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCoord ? 'Kopyalandı' : 'Kopyala'}
            </button>
          </div>
        )}
      </div>
    ) : null;

  return (
    <ActivityFullscreenShell
      badge={caseItem.code}
      title={caseItem.title}
      statusText={`Kanıt: ${foundFlawIds.length}/${flaws.length}`}
      resetScrollKey={caseItem.id}
      normalWrapperClassName="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-5"
      normalBodyClassName="space-y-5"
      renderNormalHeader={({ isFullscreen, toggleFullscreen }) => (
        <div className="space-y-4">
          {/* Üst Başlık ve İlerleme */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 text-shield-blue px-3 py-1 text-xs font-bold">
                  <Search className="w-3.5 h-3.5" />
                  {caseItem.tabLabel}
                </span>
                <span className="rounded-full bg-slate-100 text-slate-700 px-2.5 py-0.5 text-xs font-bold">
                  Zorluk: {caseItem.difficulty}
                </span>
              </div>
              <h2 className="mt-2 font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                {caseItem.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isPrivileged && (
                <button
                  type="button"
                  onClick={() => setCalibrationMode((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 min-h-[44px] text-xs font-bold transition ${
                    calibrationMode
                      ? 'border-amber-400 bg-amber-100 text-amber-950'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  Koordinat Kalibrasyon Modu: {calibrationMode ? 'AÇIK' : 'KAPALI'}
                </button>
              )}
              <div className="rounded-xl bg-slate-900 text-white px-3.5 py-2 min-h-[44px] flex items-center text-xs font-mono font-bold">
                Bulunan Kanıt: {foundFlawIds.length} / {flaws.length}
              </div>
              {!isFullscreen && (
                <FullscreenTriggerButton
                  isFullscreen={isFullscreen}
                  onClick={toggleFullscreen}
                />
              )}
            </div>
          </div>

          {renderCalibrationBar()}

          {/* Sahte Paylaşım Başlığı */}
          <div className="rounded-2xl bg-rose-50/80 border border-rose-200 px-4 py-3 flex items-start gap-2.5">
            <span className="rounded-md bg-rose-600 text-white px-2 py-0.5 font-mono text-[11px] font-bold shrink-0 mt-0.5">
              PAYLAŞIM BAŞLIĞI
            </span>
            <p className="text-sm font-bold text-slate-900">“{caseItem.fakeHeadline}”</p>
          </div>

          {renderFirstGlanceBlock(false)}

          {canInteractWithStage && !allFound && (
            <div className="rounded-xl bg-cyan-50 border border-cyan-200 px-3.5 py-2.5 text-xs text-cyan-950 flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-cyan-700 shrink-0" />
              <span>
                <strong>Nasıl Kullanılır:</strong> Görselin üzerinde <strong>basılı tut</strong> → parmağının üstünde
                açılan <strong>2,5x büyüteçteki hedef işaretini (+)</strong> kanıtın üzerine götür →{' '}
                <strong>bıraktığında</strong> taranır!
              </span>
            </div>
          )}
        </div>
      )}
      renderStage={({ isFullscreen }) => {
        const loupeGeo = buildLoupeGeo(isFullscreen);
        return (
          <div
            ref={stageRef}
            role="application"
            aria-label={`${caseItem.title} büyüteç inceleme sahnesi`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
            className={`relative select-none touch-none overflow-visible ${
              isFullscreen ? 'stage-fit-1376-768' : 'w-full aspect-[1376/768]'
            } ${canInteractWithStage ? 'cursor-crosshair' : 'cursor-default'}`}
          >
            {/* İç Görsel Çerçevesi (Köşe yuvarlatma & overflow-hidden sadece burada!) */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-900 shadow-sm">
              <SmartModuleImage
                src={caseItem.imageUrl}
                alt={caseItem.title}
                title={caseItem.title}
                subtitle={caseItem.fakeHeadline}
                badge={`${caseItem.code} • ${caseItem.tabLabel}`}
                variant={variantTone}
                aspect="16/9"
                targets={flaws}
                onResolvedSrc={setResolvedImgSrc}
                className="w-full h-full object-fill pointer-events-none select-none"
              />

              {/* Kalibrasyon Modu Hedef Önizleme Noktaları */}
              {calibrationMode &&
                flaws.map((flaw) => (
                  <div
                    key={`cal-${flaw.id}`}
                    style={{ left: `${flaw.x}%`, top: `${flaw.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-amber-400 bg-amber-400/20 pointer-events-none flex items-center justify-center"
                  >
                    <span className="font-mono text-[10px] font-bold text-amber-200">{flaw.id.split('-')[1]}</span>
                  </div>
                ))}

              {/* Bulunan Hatalar için Yeşil Dedektif Halkaları */}
              {flaws.map((flaw) => {
                if (!foundFlawIds.includes(flaw.id)) return null;
                return (
                  <div
                    key={flaw.id}
                    style={{ left: `${flaw.x}%`, top: `${flaw.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-4 border-emerald-400 bg-emerald-500/25 shadow-lg pointer-events-none flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-100 drop-shadow" />
                  </div>
                );
              })}

              {/* Yanlış Bırakma Darbesi (900ms) */}
              {wrongMarker && (
                <div
                  key={wrongMarker.id}
                  style={{ left: `${wrongMarker.x}%`, top: `${wrongMarker.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-rose-400 bg-rose-500/25 pointer-events-none flex items-center justify-center animate-ping"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                </div>
              )}
            </div>

            {/* Hedef Bağlantı Çizgisi ve Zemin İşaret Noktası */}
            {aimState && loupeGeo && canInteractWithStage && (
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-20"
              >
                <line
                  x1={aimState.pxX}
                  y1={aimState.pxY}
                  x2={loupeGeo.loupeX}
                  y2={loupeGeo.loupeY}
                  stroke="#22d3ee"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <circle
                  cx={aimState.pxX}
                  cy={aimState.pxY}
                  r="8"
                  fill="rgba(34, 211, 238, 0.22)"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle cx={aimState.pxX} cy={aimState.pxY} r="3" fill="#f43f5e" />
              </svg>
            )}

            {/* Yüzen 2,5x Hedefli Dairesel Büyüteç Lensi */}
            {aimState && loupeGeo && canInteractWithStage && (
              <div
                style={{
                  width: `${loupeGeo.L}px`,
                  height: `${loupeGeo.L}px`,
                  left: `${loupeGeo.loupeX - loupeGeo.L / 2}px`,
                  top: `${loupeGeo.loupeY - loupeGeo.L / 2}px`,
                  backgroundImage: `url("${loupeBgSrc}")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: `${loupeGeo.bgWidth}px ${loupeGeo.bgHeight}px`,
                  backgroundPosition: `${loupeGeo.bgPosX}px ${loupeGeo.bgPosY}px`,
                }}
                data-testid="evidence-loupe"
                className="absolute rounded-full border-4 border-white bg-slate-950 shadow-2xl pointer-events-none ring-2 ring-cyan-400 z-30 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-1/2 h-px bg-cyan-300/80 -translate-y-1/2 pointer-events-none" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-cyan-300/80 -translate-x-1/2 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-rose-500 shadow pointer-events-none flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 ring-1 ring-white" />
                </div>

                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-950/90 text-cyan-200 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border border-cyan-400/40">
                  {calibrationMode
                    ? `X:${aimState.xPct.toFixed(1)}% Y:${aimState.yPct.toFixed(1)}%`
                    : '2,5x • Bırak → Tara'}
                </span>
              </div>
            )}
          </div>
        );
      }}
      renderStageFooter={({ isFullscreen }) =>
        !isMagnifierUnlocked && !calibrationMode ? (
          <div
            className={`rounded-xl px-3.5 py-2 text-xs flex items-center justify-between gap-2 ${
              isFullscreen
                ? 'bg-slate-900 border border-slate-700 text-slate-100 shrink-0'
                : 'mt-2.5 bg-slate-900 text-white'
            }`}
          >
            <span>
              Görseli tam netliğiyle incele; İlk Bakış sorusunu yanıtlayınca 2,5x büyüteç açılacak.
            </span>
            <Lock className="w-4 h-4 text-amber-300 shrink-0" />
          </div>
        ) : null
      }
      renderControls={({ isFullscreen }) => (
        <div className={isFullscreen ? 'space-y-3' : 'space-y-5'}>
          {isFullscreen && (
            <>
              {isPrivileged && (
                <button
                  type="button"
                  onClick={() => setCalibrationMode((prev) => !prev)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition ${
                    calibrationMode
                      ? 'border-amber-400 bg-amber-100 text-amber-950'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  Kalibrasyon Modu: {calibrationMode ? 'AÇIK' : 'KAPALI'}
                </button>
              )}

              {renderCalibrationBar()}

              <div className="rounded-xl bg-rose-50/80 border border-rose-200 px-3 py-2 text-xs">
                <span className="rounded bg-rose-600 text-white px-1.5 py-0.5 font-mono text-[10px] font-bold mr-1.5">
                  BAŞLIK
                </span>
                <span className="font-bold text-slate-900">“{caseItem.fakeHeadline}”</span>
              </div>

              {renderFirstGlanceBlock(true)}

              {canInteractWithStage && !allFound && (
                <div className="rounded-xl bg-cyan-50 border border-cyan-200 px-3 py-2 text-[11px] text-cyan-950 flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-cyan-700 shrink-0" />
                  <span>
                    Görsele <strong>basılı tut</strong> → <strong>büyüteç hedefini (+)</strong> kanıta götür →{' '}
                    <strong>bırak</strong>!
                  </span>
                </div>
              )}
            </>
          )}

          {/* Anlık Geri Bildirim & Yanlış Deneme Sayacı */}
          {(feedback || wrongClicks > 0) && (
            <div
              className={`rounded-2xl border px-3.5 py-2.5 text-xs flex items-center justify-between gap-2 ${
                feedback.startsWith('Kanıt')
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {feedback.startsWith('Kanıt') ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>{feedback || 'Görsele basılı tutup büyüteçle kanıtları tara.'}</span>
              </div>
              <span data-testid="wrong-clicks-counter" className="font-mono text-[11px] text-slate-600 shrink-0">
                Yanlış: {wrongClicks}
              </span>
            </div>
          )}

          {/* MİKRO ADIM 3: Anlık Bilimsel Kanıt Kutuları (3 Kart) */}
          <div className={`grid grid-cols-1 ${isFullscreen ? '' : 'md:grid-cols-3'} gap-2.5`}>
            {flaws.map((flaw, idx) => {
              const found = foundFlawIds.includes(flaw.id);
              return (
                <div
                  key={flaw.id}
                  className={`rounded-2xl border ${isFullscreen ? 'p-3' : 'p-4'} transition ${
                    found
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Kanıt #{idx + 1}</span>
                    <span>{found ? 'Bulundu ✓' : isMagnifierUnlocked ? 'Aranıyor' : 'Kilitli'}</span>
                  </div>
                  {found ? (
                    <>
                      <h3 className="mt-1 font-display font-bold text-xs sm:text-sm text-emerald-950">{flaw.title}</h3>
                      <span className="block text-[11px] font-semibold text-emerald-700 mt-0.5">{flaw.region}</span>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-900">{flaw.explanation}</p>
                    </>
                  ) : (
                    <p className="mt-1.5 text-xs">
                      Bölge İpucu: <strong className="text-slate-700">{flaw.region}</strong>
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* MİKRO ADIM 4: Vaka Sonu Doğrulama & Değer Kartı (3/3 bulununca açılır) */}
          {allFound && caseItem.verificationCard && (
            <div
              className={`rounded-2xl bg-emerald-50/40 border-2 border-emerald-300 ${
                isFullscreen ? 'p-3.5 space-y-3' : 'p-6 sm:p-8 space-y-5'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  3/3 Kanıt Tamamlandı — Vaka Sonu Doğrulama & Değer Kartı
                </span>
              </div>

              {caseItem.web2EmbedUrl ? (
                <Web2EmbedCard
                  title={caseItem.verificationCard.title}
                  description={caseItem.verificationCard.fact}
                  toolLabel="Etkileşimli Web 2.0 Kartı"
                  embedUrl={caseItem.web2EmbedUrl}
                  fallbackSlides={[
                    {
                      heading: caseItem.verificationCard.title,
                      body: caseItem.verificationCard.fact,
                      tip: caseItem.verificationCard.tip,
                    },
                  ]}
                />
              ) : (
                <div className="space-y-3">
                  <h3 className="font-display font-extrabold text-base sm:text-xl text-slate-900">
                    {caseItem.verificationCard.title}
                  </h3>

                  <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <strong className="text-[11px] uppercase tracking-wider text-shield-blue block mb-1">
                      Bilimsel Gerçek
                    </strong>
                    {caseItem.verificationCard.fact}
                  </div>

                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                    <strong>Dedektif İpucu:</strong> {caseItem.verificationCard.tip}
                  </div>

                  <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-3.5 text-xs text-emerald-950 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-emerald-900">
                        Değerler Eğitimi Notu ({caseItem.verificationCard.valueTitle}):
                      </strong>
                      <span>{caseItem.verificationCard.valueNote}</span>
                    </div>
                  </div>
                </div>
              )}

              {onNextCase && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={onNextCase}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-xs sm:text-sm font-bold hover:bg-emerald-800 transition shadow-sm"
                  >
                    {hasNextCase ? nextButtonLabel : 'Bu Bölümü Tamamla ve Devam Et'}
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
