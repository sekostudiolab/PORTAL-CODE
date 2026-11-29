import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Eraser, HeartHandshake, Lock } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import Web2EmbedCard from '../components/common/web2-embed-card';
import ScratchRealityCanvas from '../components/modul4/scratch-reality-canvas';
import { MODULE4_ANATOMY_EMBED, MODULE4_CASES, MODULE4_TYMM_VALUES } from '../data/contentConfig';
import { saveModuleInteraction } from '../services/dataAdapter';
import { useAuth } from '../context/AuthContext';

function Module4Content() {
  const { user, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-4');

  const [selectedCaseId, setSelectedCaseId] = useState(MODULE4_CASES[0].id);
  const [completedCases, setCompletedCases] = useState([]);
  const [tymmSelections, setTymmSelections] = useState({});
  const [tymmSaved, setTymmSaved] = useState(false);
  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-4') : false
  );

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 4 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-3"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 3’e Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const activeCase = MODULE4_CASES.find((c) => c.id === selectedCaseId) || MODULE4_CASES[0];
  const allTymmChosen = Object.keys(tymmSelections).length === MODULE4_TYMM_VALUES.length;

  const tryAwardModule = (casesList, isTymmDone) => {
    if (casesList.length === MODULE4_CASES.length && isTymmDone && !moduleAwarded) {
      setModuleAwarded(true);
      completeModule('modul-4', 250, 'hakikat-kaziyicisi', { kanitUretimi: 88 });
    }
  };

  const handleCaseComplete = (caseId) => {
    setCompletedCases((prev) => {
      if (prev.includes(caseId)) return prev;
      const next = [...prev, caseId];
      tryAwardModule(next, tymmSaved);
      return next;
    });
  };

  const handleSaveTymm = async () => {
    if (!allTymmChosen) return;
    setTymmSaved(true);
    await saveModuleInteraction({
      detective_code: user.detective_code,
      module_id: 'modul-4',
      interaction_type: 'tymm_reflection',
      score: 100,
      payload: tymmSelections,
    });
    tryAwardModule(completedCases, true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
            <Eraser className="w-4 h-4" />
            Modül 4 • Gerçeği Kazı Laboratuvarı
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Kusursuzluk İllüzyonunu Kazı ve Gerçeğe Ulaş
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
            Parlak vitrin katmanını kazı, perde arkasındaki sıradan gerçeği gör ve kendi öz-değerini TYMM değerleriyle güçlendir.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs shrink-0">
          <span className="text-slate-300 block">Modül İlerlemesi</span>
          <span className="font-mono text-lg font-bold text-amber-300">
            {completedCases.length} / {MODULE4_CASES.length} Vaka
          </span>
        </div>
      </div>

      {/* Üstte Kusursuzluğun Anatomisi Web2EmbedCard */}
      <Web2EmbedCard
        title={MODULE4_ANATOMY_EMBED.title}
        description={MODULE4_ANATOMY_EMBED.description}
        toolLabel={MODULE4_ANATOMY_EMBED.toolLabel}
        embedUrl={MODULE4_ANATOMY_EMBED.web2EmbedUrl}
        fallbackSlides={MODULE4_ANATOMY_EMBED.fallbackSlides}
        timeoutMs={6000}
      />

      {moduleAwarded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base text-emerald-950">
                +250 XP (1000 XP) ve "Hakikat Aynası" Rozeti Kazanıldı!
              </h2>
              <p className="text-xs text-emerald-800">Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu kilidi açıldı.</p>
            </div>
          </div>
          <Link
            to="/modul-5"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-sm font-bold hover:bg-emerald-800 transition"
          >
            Modül 5’e Geç
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Vaka Seçici */}
      <div className="flex flex-wrap gap-2">
        {MODULE4_CASES.map((item, idx) => {
          const isDone = completedCases.includes(item.id);
          const isSelected = item.id === activeCase.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedCaseId(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                isSelected
                  ? 'border-shield-blue bg-blue-50 text-shield-blue'
                  : isDone
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              Vaka {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Kazı-Kazan Tuvali */}
      <ScratchRealityCanvas
        key={activeCase.id}
        caseItem={activeCase}
        detectiveCode={user.detective_code}
        isCompleted={completedCases.includes(activeCase.id)}
        onCaseComplete={handleCaseComplete}
      />

      {/* TYMM Değerler Yansıtma Köşesi */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-immune-teal">
          <HeartHandshake className="w-4 h-4" />
          TYMM Değerler Yansıtma Köşesi
        </div>
        <div>
          <h2 className="font-display font-extrabold text-xl text-slate-900">
            Mütevazılık, Tasarruf ve Aile Bütünlüğü Sözün
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Modülü tamamlamak için her üç değer için kendi cümleni seç ve kaydet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MODULE4_TYMM_VALUES.map((val) => (
            <div key={val.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <h3 className="font-display font-bold text-sm text-slate-900">{val.title}</h3>
              <p className="text-xs text-slate-600">{val.prompt}</p>
              <div className="space-y-1.5">
                {val.choices.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={tymmSaved}
                    onClick={() => setTymmSelections((prev) => ({ ...prev, [val.id]: choice }))}
                    className={`w-full text-left rounded-xl border p-2.5 text-xs transition ${
                      tymmSelections[val.id] === choice
                        ? 'border-immune-teal bg-teal-50 text-teal-950 font-bold'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end">
          <button
            type="button"
            disabled={!allTymmChosen || tymmSaved}
            onClick={handleSaveTymm}
            className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-6 py-2.5 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-40"
          >
            <CheckCircle2 className="w-4 h-4" />
            {tymmSaved ? 'Değer Yansıtması Kaydedildi' : 'Değer Yansıtmasını Kaydet'}
          </button>
        </div>
      </section>
    </div>
  );
}

export default function Modul4Page() {
  return (
    <AuthGuard>
      <Module4Content />
    </AuthGuard>
  );
}
