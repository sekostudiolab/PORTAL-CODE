import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Layers, Lock } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import TripleContextSlider from '../components/modul2/triple-context-slider';
import { MODULE2_CASES } from '../data/contentConfig';
import { useAuth } from '../context/AuthContext';

function Module2Content() {
  const { user, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-2');

  const [selectedCaseId, setSelectedCaseId] = useState(MODULE2_CASES[0].id);
  const [completedCases, setCompletedCases] = useState([]);
  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-2') : false
  );

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 2 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-1"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 1’e Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const activeCase = MODULE2_CASES.find((c) => c.id === selectedCaseId) || MODULE2_CASES[0];

  const handleCaseComplete = async (caseId) => {
    setCompletedCases((prev) => {
      if (prev.includes(caseId)) return prev;
      const next = [...prev, caseId];
      if (next.length === MODULE2_CASES.length && !moduleAwarded) {
        setModuleAwarded(true);
        completeModule('modul-2', 250, 'baglam-dedektifi', { baglamKontrolu: 84 });
      }
      return next;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Layers className="w-4 h-4" />
            Modül 2 • Üçlü Bağlam Perdesi
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Işık Çerçevesi, Sahte Bellek ve Çapraz Sorgu
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
            4 vakada önce tek ışık çerçevesiyle haber oku, ardından Soğuk–Nötr–Sıcak perdeyi kaydırıp zihinsel yanılgıları gör.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs shrink-0">
          <span className="text-slate-300 block">Modül İlerlemesi</span>
          <span className="font-mono text-lg font-bold text-amber-300">
            {completedCases.length} / {MODULE2_CASES.length} Vaka
          </span>
        </div>
      </div>

      {moduleAwarded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base text-emerald-950">
                +250 XP ve "Piksel Kalkanı" Rozeti Kazanıldı!
              </h2>
              <p className="text-xs text-emerald-800">Modül 3: 3 Saniye Kancası Simülatörü kilidi açıldı.</p>
            </div>
          </div>
          <Link
            to="/modul-3"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-sm font-bold hover:bg-emerald-800 transition"
          >
            Modül 3’e Geç
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {MODULE2_CASES.map((item, idx) => {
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

      <TripleContextSlider
        key={activeCase.id}
        caseItem={activeCase}
        detectiveCode={user.detective_code}
        isCompleted={completedCases.includes(activeCase.id)}
        onCaseComplete={handleCaseComplete}
      />
    </div>
  );
}

export default function Modul2Page() {
  return (
    <AuthGuard>
      <Module2Content />
    </AuthGuard>
  );
}
