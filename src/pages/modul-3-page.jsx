import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Lock, ShieldAlert, Zap } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import ThreeSSimulator from '../components/modul3/three-s-simulator';
import { MODULE3_CASES, MODULE3_WEAPONS } from '../data/contentConfig';
import { useAuth } from '../context/AuthContext';

function Module3Content() {
  const { user, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-3');

  const [selectedCaseId, setSelectedCaseId] = useState(MODULE3_CASES[0].id);
  const [completedCases, setCompletedCases] = useState([]);
  const [activeWeaponId, setActiveWeaponId] = useState(MODULE3_WEAPONS[0].id);
  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-3') : false
  );

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 3 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-2"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 2’ye Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const activeCase = MODULE3_CASES.find((c) => c.id === selectedCaseId) || MODULE3_CASES[0];

  const handleCaseComplete = (caseId) => {
    setCompletedCases((prev) => {
      if (prev.includes(caseId)) return prev;
      const next = [...prev, caseId];
      if (next.length === MODULE3_CASES.length && !moduleAwarded) {
        setModuleAwarded(true);
        completeModule('modul-3', 250, 'uc-saniye-kalkani', { ucSaniyeFreni: 86 });
      }
      return next;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <ShieldAlert className="w-4 h-4" />
            Modül 3 • 3 Saniye Kancası ve Bilişsel Sıkışma
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Kısa Dikey Akış Simülatörü (3S Freni)
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
            İlk 3 saniyedeki görsel-işitsel silahları tanı; sonra 4 dikey video vakasını [S]ABİTLE, [S]ESSİZE AL, [S]ORGULA adımlarıyla çöz.
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs shrink-0">
          <span className="text-slate-300 block">Modül İlerlemesi</span>
          <span className="font-mono text-lg font-bold text-amber-300">
            {completedCases.length} / {MODULE3_CASES.length} Vaka
          </span>
        </div>
      </div>

      {/* Üst Kartlar: İlk 3 Saniyenin 4 Görsel-İşitsel Silahı */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-shield-blue">
          <Zap className="w-4 h-4" />
          İlk 3 Saniyenin 4 Görsel-İşitsel Silahı (Kartlara Tıkla)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MODULE3_WEAPONS.map((w) => {
            const active = activeWeaponId === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setActiveWeaponId(w.id)}
                className={`text-left rounded-2xl border p-4 transition ${
                  active
                    ? 'border-shield-blue bg-blue-50/70 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="inline-block rounded-full bg-rose-100 text-rose-800 px-2.5 py-0.5 text-[11px] font-bold">
                  {w.badge}
                </span>
                <h2 className="mt-2 font-display font-bold text-sm text-slate-900">{w.title}</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{w.description}</p>
                {active && (
                  <div className="mt-3 rounded-lg bg-teal-100 text-teal-950 px-2.5 py-1.5 text-[11px] font-bold">
                    Kalkan: {w.defense}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {moduleAwarded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base text-emerald-950">
                +250 XP ve "Kanca Kırıcı" Rozeti Kazanıldı!
              </h2>
              <p className="text-xs text-emerald-800">Modül 4: Gerçeği Kazı Laboratuvarı kilidi açıldı.</p>
            </div>
          </div>
          <Link
            to="/modul-4"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-sm font-bold hover:bg-emerald-800 transition"
          >
            Modül 4’e Geç
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Vaka Seçici */}
      <div className="flex flex-wrap gap-2">
        {MODULE3_CASES.map((item, idx) => {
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

      <ThreeSSimulator
        key={activeCase.id}
        caseItem={activeCase}
        detectiveCode={user.detective_code}
        isCompleted={completedCases.includes(activeCase.id)}
        onCaseComplete={handleCaseComplete}
      />
    </div>
  );
}

export default function Modul3Page() {
  return (
    <AuthGuard>
      <Module3Content />
    </AuthGuard>
  );
}
