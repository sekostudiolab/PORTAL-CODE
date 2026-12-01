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
import { saveModuleInteraction } from '../../services/dataAdapter';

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

  const [firstGlance, setFirstGlance] = useState(null); // { choice, fooled, ms }
  const [foundFlawIds, setFoundFlawIds] = useState([]);
  const [wrongClicks, setWrongClicks] = useState(0);
  const [missMarker, setMissMarker] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [lensPos, setLensPos] = useState({ active: false, xPct: 50, yPct: 50, pxX: 0, pxY: 0 });
  const [resolvedImgSrc, setResolvedImgSrc] = useState('');
  const [caseSaved, setCaseSaved] = useState(false);

  // Admin / Demo Koordinat Kalibrasyon Modu
  const [calibrationMode, setCalibrationMode] = useState(false);
  const [calibratedCoord, setCalibratedCoord] = useState(null);
  const [copiedCoord, setCopiedCoord] = useState(false);

  // Vaka değiştiğinde mikro adımları sıfırla
  useEffect(() => {
    glanceStartRef.current = performance.now();
    caseStartRef.current = performance.now();
    setFirstGlance(null);
    setFoundFlawIds([]);
    setWrongClicks(0);
    setMissMarker(null);
    setFeedback('');
    setLensPos({ active: false, xPct: 50, yPct: 50, pxX: 0, pxY: 0 });
    setCaseSaved(false);
    setCalibratedCoord(null);
    setCopiedCoord(false);
  }, [caseItem.id]);

  const flaws = caseItem.flaws || [];
  const allFound = foundFlawIds.length >= flaws.length;
  const isMagnifierUnlocked = Boolean(firstGlance);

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

  const computeRelativeCoords = (clientX, clientY) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const pxX = Math.min(rect.width, Math.max(0, clientX - rect.left));
    const pxY = Math.min(rect.height, Math.max(0, clientY - rect.top));
    return {
      pxX,
      pxY,
      xPct: (pxX / rect.width) * 100,
      yPct: (pxY / rect.height) * 100,
    };
  };

  const handlePointerInspect = (clientX, clientY) => {
    const coords = computeRelativeCoords(clientX, clientY);
    if (!coords) return;

    if (calibrationMode && isPrivileged) {
      const next = { x: Math.round(coords.xPct), y: Math.round(coords.yPct) };
      setCalibratedCoord(next);
      setCopiedCoord(false);
      return;
    }

    if (!isMagnifierUnlocked || allFound) return;

    const matched = flaws.find((flaw) => {
      const dx = coords.xPct - flaw.x;
      const dy = coords.yPct - flaw.y;
      return Math.hypot(dx, dy) <= flaw.radius;
    });

    if (matched) {
      if (!foundFlawIds.includes(matched.id)) {
        setFoundFlawIds((prev) => [...prev, matched.id]);
      }
      setMissMarker(null);
      setFeedback(`Kanıt Yakalandı: ${matched.title}`);
    } else {
      setWrongClicks((prev) => prev + 1);
      setMissMarker({ xPct: coords.xPct, yPct: coords.yPct });
      setFeedback('Burada dönem/doğa hatası yok, büyüteçle başka bir bölgeyi incele!');
    }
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

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-5">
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
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  calibrationMode
                    ? 'border-amber-400 bg-amber-100 text-amber-950'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                Koordinat Kalibrasyon Modu: {calibrationMode ? 'AÇIK' : 'KAPALI'}
              </button>
            )}
            <div className="rounded-xl bg-slate-900 text-white px-3.5 py-2 text-xs font-mono font-bold">
              Bulunan Kanıt: {foundFlawIds.length} / {flaws.length}
            </div>
          </div>
        </div>

        {/* Admin/Demo Kalibrasyon Çubuğu */}
        {isPrivileged && calibrationMode && (
          <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950">
            <div>
              <strong>Kalibrasyon Aktif:</strong> Görselin üzerinde herhangi bir noktaya tıklayarak tam yüzdelik
              koordinatı alabilirsiniz. (Test sırasında büyüteci kilitlemez.)
            </div>
            {calibratedCoord && (
              <div className="flex items-center gap-2">
                <code className="rounded-lg bg-white border border-amber-300 px-2.5 py-1 font-mono font-bold text-slate-900">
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
        )}

        {/* Sahte Paylaşım Başlığı */}
        <div className="rounded-2xl bg-rose-50/80 border border-rose-200 px-4 py-3 flex items-start gap-2.5">
          <span className="rounded-md bg-rose-600 text-white px-2 py-0.5 font-mono text-[11px] font-bold shrink-0 mt-0.5">
            PAYLAŞIM BAŞLIĞI
          </span>
          <p className="text-sm font-bold text-slate-900">“{caseItem.fakeHeadline}”</p>
        </div>

        {/* MİKRO ADIM 1: 5 Saniyelik İlk Bakış Testi */}
        <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/60 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <Eye className="w-4 h-4" />
              Adım 1 • 5 Saniyelik İlk Bakış Testi (Algoritmik Göz Kamaşması Ölçümü)
            </span>
            {firstGlance ? (
              <span className="rounded-full bg-emerald-100 text-emerald-900 px-3 py-0.5 text-xs font-bold font-mono">
                Yanıtlandı ({firstGlance.ms} ms) — Büyüteç Açık!
              </span>
            ) : (
              <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-0.5 text-xs font-bold inline-flex items-center gap-1">
                <Lock className="w-3 h-3" />
                Seçim yapılınca 2,5x Büyüteç açılır
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-slate-900">{caseItem.firstGlanceQuestion}</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={Boolean(firstGlance)}
              onClick={() => handleFirstGlance('evet_gercek')}
              className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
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
              className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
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
                ? 'İlk bakışta gerçek gibi görünmesi normal! Parlak ışık ve bütünlük Algoritmik Göz Kamaşması yaratır. Şimdi aşağıdaki 2,5x Büyüteç ile 3 gizli kanıtı yakala!'
                : 'Harika şüphe refleksi! Şimdi aşağıdaki 2,5x Büyüteç ile görseli tarayıp 3 somut kanıtı işaretleyerek kanıtla!'}
            </p>
          )}
        </div>

        {/* MİKRO ADIM 2: Görsel + 2,5x Dairesel Büyüteç Sahnesi */}
        <div
          ref={stageRef}
          role="button"
          tabIndex={0}
          onMouseMove={(e) => {
            if (!isMagnifierUnlocked && !calibrationMode) return;
            const c = computeRelativeCoords(e.clientX, e.clientY);
            if (c) setLensPos({ active: true, ...c });
          }}
          onMouseLeave={() => setLensPos((prev) => ({ ...prev, active: false }))}
          onClick={(e) => handlePointerInspect(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            if (!isMagnifierUnlocked && !calibrationMode) return;
            const touch = e.touches[0];
            if (!touch) return;
            const c = computeRelativeCoords(touch.clientX, touch.clientY);
            if (c) setLensPos({ active: true, ...c });
          }}
          onTouchMove={(e) => {
            if (!isMagnifierUnlocked && !calibrationMode) return;
            const touch = e.touches[0];
            if (!touch) return;
            const c = computeRelativeCoords(touch.clientX, touch.clientY);
            if (c) setLensPos({ active: true, ...c });
          }}
          onTouchEnd={(e) => {
            const touch = e.changedTouches[0];
            if (touch) handlePointerInspect(touch.clientX, touch.clientY);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && isMagnifierUnlocked) {
              setFeedback('Lütfen görsel üzerinde şüpheli noktaya tıkla veya dokun.');
            }
          }}
          className={`relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-900 select-none touch-none ${
            isMagnifierUnlocked || calibrationMode ? 'cursor-crosshair' : 'cursor-default'
          }`}
        >
          <SmartModuleImage
            src={caseItem.imageUrl}
            alt={caseItem.title}
            title={caseItem.title}
            subtitle={caseItem.fakeHeadline}
            badge={`${caseItem.code} • ${caseItem.tabLabel}`}
            variant={variantTone}
            aspect="16/10"
            targets={flaws}
            onResolvedSrc={setResolvedImgSrc}
            className="w-full h-full object-fill pointer-events-none"
          />

          {/* Büyüteç Kilitli İken Şeffaf Bilgi Şeridi (Görsel Tam Net Görünür!) */}
          {!isMagnifierUnlocked && !calibrationMode && (
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-slate-950/80 text-white px-4 py-2.5 text-xs flex items-center justify-between gap-2 pointer-events-none">
              <span>Görseli tam netliğiyle incele; yukarıdaki İlk Bakış sorusunu yanıtlayınca 2,5x büyüteç açılacak.</span>
              <Lock className="w-4 h-4 text-amber-300 shrink-0" />
            </div>
          )}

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
                className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-4 border-emerald-400 bg-emerald-500/20 shadow-lg pointer-events-none flex items-center justify-center"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-200 drop-shadow" />
              </div>
            );
          })}

          {/* Yanlış Tıklama Halkası */}
          {missMarker && (
            <div
              style={{ left: `${missMarker.xPct}%`, top: `${missMarker.yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-rose-400 bg-rose-500/20 pointer-events-none animate-ping"
            />
          )}

          {/* 2,5x Dairesel Büyüteç Lensi */}
          {lensPos.active && (isMagnifierUnlocked || calibrationMode) && resolvedImgSrc && (
            <div
              style={{
                left: `${lensPos.pxX}px`,
                top: `${lensPos.pxY}px`,
                backgroundImage: `url("${resolvedImgSrc}")`,
                backgroundSize: '250% 250%',
                backgroundPosition: `${lensPos.xPct}% ${lensPos.yPct}%`,
                backgroundRepeat: 'no-repeat',
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full border-4 border-white shadow-2xl pointer-events-none ring-2 ring-shield-blue"
            >
              <Crosshair className="w-4 h-4 text-sky-400/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-slate-900/85 text-white font-mono text-[10px] px-1.5 py-0.5 rounded">
                2,5x
              </span>
            </div>
          )}
        </div>

        {/* Anlık Geri Bildirim & Yanlış Tıklama Sayacı */}
        {feedback && (
          <div
            className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-2 ${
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
              <span>{feedback}</span>
            </div>
            <span className="font-mono text-xs text-slate-500 shrink-0">Yanlış tıklama: {wrongClicks}</span>
          </div>
        )}

        {/* MİKRO ADIM 3: Anlık Bilimsel Kanıt Kutuları (3 Kart) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {flaws.map((flaw, idx) => {
            const found = foundFlawIds.includes(flaw.id);
            return (
              <div
                key={flaw.id}
                className={`rounded-2xl border p-4 transition ${
                  found ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Kanıt #{idx + 1}</span>
                  <span>{found ? 'Bulundu ✓' : isMagnifierUnlocked ? 'Aranıyor' : 'Kilitli'}</span>
                </div>
                {found ? (
                  <>
                    <h3 className="mt-1.5 font-display font-bold text-sm text-emerald-950">{flaw.title}</h3>
                    <span className="block text-[11px] font-semibold text-emerald-700 mt-0.5">{flaw.region}</span>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">{flaw.explanation}</p>
                  </>
                ) : (
                  <p className="mt-2 text-xs">
                    Bölge İpucu: <strong className="text-slate-700">{flaw.region}</strong>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* MİKRO ADIM 4: Vaka Sonu Doğrulama & Değer Kartı (3/3 bulununca açılır) */}
      {allFound && caseItem.verificationCard && (
        <div className="rounded-3xl bg-white border-2 border-emerald-300 p-6 sm:p-8 lab-card-shadow space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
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
            <div className="space-y-4">
              <h3 className="font-display font-extrabold text-xl text-slate-900">
                {caseItem.verificationCard.title}
              </h3>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-800 leading-relaxed">
                <strong className="text-xs uppercase tracking-wider text-shield-blue block mb-1">
                  Bilimsel Gerçek
                </strong>
                {caseItem.verificationCard.fact}
              </div>

              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950">
                <strong>Dedektif İpucu:</strong> {caseItem.verificationCard.tip}
              </div>

              {/* Zümrüt Yeşili Değerler Eğitimi Notu */}
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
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
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onNextCase}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-6 py-3 text-sm font-bold hover:bg-emerald-800 transition shadow-sm"
              >
                {hasNextCase ? nextButtonLabel : 'Bu Bölümü Tamamla ve Devam Et'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
