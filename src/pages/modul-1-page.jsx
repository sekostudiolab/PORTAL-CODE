import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Compass, Globe, History, Lock } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import EvidenceMagnifier from '../components/modul1/evidence-magnifier';
import { MODULE1_CASES } from '../data/contentConfig';
import { useAuth } from '../context/AuthContext';

function Module1Content() {
  const { user, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-1');

  const [activeTab, setActiveTab] = useState('tarih');
  const [selectedCaseId, setSelectedCaseId] = useState(MODULE1_CASES[0].id);
  const [foundMap, setFoundMap] = useState({});
  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-1') : false
  );

  const tabCases = useMemo(() => MODULE1_CASES.filter((c) => c.tab === activeTab), [activeTab]);
  const activeCase = MODULE1_CASES.find((c) => c.id === selectedCaseId) || tabCases[0];

  const completedCasesCount = useMemo(() => {
    return MODULE1_CASES.filter((c) => (foundMap[c.id]?.length || 0) >= c.flaws.length).length;
  }, [foundMap]);

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 1 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-0"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 0 Başlangıç Ölçümüne Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    const first = MODULE1_CASES.find((c) => c.tab === tab);
    if (first) setSelectedCaseId(first.id);
  };

  const handleFlawFound = async (caseId, flawId) => {
    setFoundMap((prev) => {
      const current = prev[caseId] || [];
      if (current.includes(flawId)) return prev;
      const nextMap = { ...prev, [caseId]: [...current, flawId] };
      const doneCount = MODULE1_CASES.filter((c) => (nextMap[c.id]?.length || 0) >= c.flaws.length).length;
      if (doneCount === MODULE1_CASES.length && !moduleAwarded) {
        setModuleAwarded(true);
        completeModule('modul-1', 250, 'kanit-gozu', { gorselSuphe: 82 });
      }
      return nextMap;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Üst Başlık */}
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Compass className="w-4 h-4" />
            Modül 1 • Algoritmik Göz Kamaşması Büyüteci
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Sentetik Bellek ve Eko-Serap Otopsisi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
            Tarih ve Coğrafya sekmelerindeki 6 vakanın her birinde 3 gizli hata saklı. Büyüteci gezdirip tıkla!
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs shrink-0">
          <span className="text-slate-300 block">Modül İlerlemesi</span>
          <span className="font-mono text-lg font-bold text-amber-300">
            {completedCasesCount} / {MODULE1_CASES.length} Vaka
          </span>
        </div>
      </div>

      {moduleAwarded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base text-emerald-950">
                +250 XP ve "Zaman ve Mekân Dedektifi" Rozeti Kazanıldı!
              </h2>
              <p className="text-xs text-emerald-800">
                Modül 2: Üçlü Bağlam Perdesi kilidi açıldı. Yolculuğa devam edebilirsin.
              </p>
            </div>
          </div>
          <Link
            to="/modul-2"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-sm font-bold hover:bg-emerald-800 transition"
          >
            Modül 2’ye Geç
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Tarih ve Coğrafya Sekmeleri + Vaka Seçici */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex rounded-2xl bg-white border border-slate-200 p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => handleTabChange('tarih')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'tarih' ? 'bg-lab-navy text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <History className="w-4 h-4" />
            Tarih: Sentetik Bellek (3 Vaka)
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('cografya')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'cografya' ? 'bg-lab-navy text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Globe className="w-4 h-4" />
            Coğrafya: Eko-Serap (3 Vaka)
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabCases.map((c, idx) => {
            const count = foundMap[c.id]?.length || 0;
            const isDone = count >= c.flaws.length;
            const isSelected = c.id === activeCase.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  isSelected
                    ? 'border-shield-blue bg-blue-50 text-shield-blue'
                    : isDone
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                Vaka {idx + 1} ({count}/{c.flaws.length})
              </button>
            );
          })}
        </div>
      </div>

      {/* Büyüteç Aracı */}
      <EvidenceMagnifier
        caseItem={activeCase}
        detectiveCode={user.detective_code}
        foundFlawIds={foundMap[activeCase.id] || []}
        onFlawFound={handleFlawFound}
      />
    </div>
  );
}

export default function Modul1Page() {
  return (
    <AuthGuard>
      <Module1Content />
    </AuthGuard>
  );
}
