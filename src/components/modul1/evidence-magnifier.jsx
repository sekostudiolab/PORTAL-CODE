import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Crosshair, Search, Sparkles } from 'lucide-react';
import Web2EmbedCard from '../common/web2-embed-card';
import { getModule1SceneDataUrl } from '../../utils/scene-art';
import { saveModuleInteraction } from '../../services/dataAdapter';

export default function EvidenceMagnifier({
  caseItem,
  detectiveCode,
  foundFlawIds = [],
  onFlawFound,
}) {
  const stageRef = useRef(null);
  const [lensPos, setLensPos] = useState({ active: false, xPct: 50, yPct: 50, pxX: 0, pxY: 0 });
  const [missMarker, setMissMarker] = useState(null);
  const [feedback, setFeedback] = useState('');

  const sceneSrc = caseItem.imageUrl?.trim() ? caseItem.imageUrl : getModule1SceneDataUrl(caseItem.id);
  const allFound = foundFlawIds.length >= caseItem.flaws.length;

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

  const handlePointerInspect = async (clientX, clientY) => {
    const coords = computeRelativeCoords(clientX, clientY);
    if (!coords) return;

    const matched = caseItem.flaws.find((flaw) => {
      const dx = coords.xPct - flaw.x;
      const dy = coords.yPct - flaw.y;
      return Math.hypot(dx, dy) <= flaw.radius;
    });

    if (matched) {
      if (!foundFlawIds.includes(matched.id)) {
        onFlawFound(caseItem.id, matched.id);
        await saveModuleInteraction({
          detective_code: detectiveCode,
          module_id: 'modul-1',
          interaction_type: 'magnifier_hit',
          score: 1,
          payload: {
            caseId: caseItem.id,
            flawId: matched.id,
            xPct: Number(coords.xPct.toFixed(1)),
            yPct: Number(coords.yPct.toFixed(1)),
          },
        });
      }
      setMissMarker(null);
      setFeedback(`Kanıt Yakalandı: ${matched.title}`);
    } else {
      setMissMarker({ xPct: coords.xPct, yPct: coords.yPct });
      setFeedback('Burada sentetik hata görünmüyor. Büyüteci ışık, uzuv veya tabela ayrıntılarına kaydır!');
      await saveModuleInteraction({
        detective_code: detectiveCode,
        module_id: 'modul-1',
        interaction_type: 'magnifier_miss',
        score: 0,
        payload: {
          caseId: caseItem.id,
          xPct: Number(coords.xPct.toFixed(1)),
          yPct: Number(coords.yPct.toFixed(1)),
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <Search className="w-4 h-4" />
              2,5x Dairesel Büyüteç Lensi • Koordinat Otopsisi
            </span>
            <h2 className="mt-1 font-display font-bold text-xl text-slate-900">{caseItem.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600">{caseItem.subtitle}</p>
          </div>
          <div className="rounded-xl bg-slate-900 text-white px-3.5 py-2 text-xs font-mono font-bold">
            Bulunan Kanıt: {foundFlawIds.length} / {caseItem.flaws.length}
          </div>
        </div>

        {/* İnteraktif Büyüteç Sahnesi */}
        <div
          ref={stageRef}
          role="button"
          tabIndex={0}
          onMouseMove={(e) => {
            const c = computeRelativeCoords(e.clientX, e.clientY);
            if (c) setLensPos({ active: true, ...c });
          }}
          onMouseLeave={() => setLensPos((prev) => ({ ...prev, active: false }))}
          onClick={(e) => handlePointerInspect(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            if (!touch) return;
            const c = computeRelativeCoords(touch.clientX, touch.clientY);
            if (c) setLensPos({ active: true, ...c });
          }}
          onTouchMove={(e) => {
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
            if (e.key === 'Enter') {
              setFeedback('Lütfen sahne üzerinde büyüteç ile şüpheli noktaya tıkla veya dokun.');
            }
          }}
          className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-slate-300 bg-slate-900 cursor-crosshair select-none touch-none"
        >
          <img
            src={sceneSrc}
            alt={caseItem.title}
            draggable={false}
            className="w-full h-full object-fill pointer-events-none"
          />

          {/* Bulunan Hatalar için Yeşil Onay Halkaları */}
          {caseItem.flaws.map((flaw) => {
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
          {lensPos.active && (
            <div
              style={{
                left: `${lensPos.pxX}px`,
                top: `${lensPos.pxY}px`,
                backgroundImage: `url("${sceneSrc}")`,
                backgroundSize: '250% 250%',
                backgroundPosition: `${lensPos.xPct}% ${lensPos.yPct}%`,
                backgroundRepeat: 'no-repeat',
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full border-4 border-white shadow-2xl pointer-events-none ring-2 ring-shield-blue"
            >
              <Crosshair className="w-4 h-4 text-sky-400/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-slate-900/80 text-white font-mono text-[10px] px-1.5 py-0.5 rounded">
                2,5x
              </span>
            </div>
          )}
        </div>

        {/* Anlık Geri Bildirim */}
        {feedback && (
          <div
            className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2 ${
              feedback.startsWith('Kanıt')
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border border-amber-200 text-amber-950'
            }`}
          >
            {feedback.startsWith('Kanıt') ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span>{feedback}</span>
          </div>
        )}

        {/* Bulunan Kanıt Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {caseItem.flaws.map((flaw, idx) => {
            const isFound = foundFlawIds.includes(flaw.id);
            return (
              <div
                key={flaw.id}
                className={`rounded-2xl border p-4 transition ${
                  isFound ? 'bg-emerald-50/80 border-emerald-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="font-mono text-[11px] font-bold text-slate-500">Kanıt #{idx + 1}</span>
                <h3 className="mt-1 font-display font-bold text-sm text-slate-900">
                  {isFound ? flaw.title : 'Henüz Keşfedilmedi'}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {isFound ? flaw.evidence : 'Sahne üzerinde büyüteçle gezerek şüpheli detaya tıkla.'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Vaka Sonu Web2EmbedCard Doğrulama Kartı */}
      {allFound && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-teal-50 border border-teal-200 px-4 py-3 text-sm font-semibold text-teal-950 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-immune-teal" />
            Tebrikler! Bu vakadaki tüm sentetik hataları yakaladın. Şimdi vaka doğrulama kartını incele:
          </div>
          <Web2EmbedCard
            title={`${caseItem.title} • Doğrulama Özeti`}
            description="Etkileşimli Web 2.0 vaka doğrulama kartı"
            toolLabel="Vaka Sonu Doğrulama Kartı"
            embedUrl={caseItem.web2EmbedUrl}
            fallbackSlides={caseItem.verificationSlides}
            timeoutMs={6000}
          />
        </div>
      )}
    </div>
  );
}
