import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Car, CheckCircle2, GraduationCap, Lock } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import DigitalDrivingSimulator from '../components/modul5/DigitalDrivingSimulator';
import { MODULES } from '../data/contentConfig';
import { useAuth } from '../context/AuthContext';

function Module5Content() {
  const { user, role, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-5');
  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-5') : false
  );

  if (!lockInfo.unlocked) {
    const completedList = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
    const firstFour = MODULES.filter((m) => m.order >= 1 && m.order <= 4);

    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5 lab-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div className="text-center space-y-2">
            <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
              Modül 5 • Dijital Direksiyon Sınavı Kilitli
            </span>
            <h1 className="font-display font-extrabold text-2xl text-slate-900">
              Modül 5 Henüz Erişime Açık Değil
            </h1>
            <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">{lockInfo.reason}</p>
          </div>

          {role !== 'kontrol' && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Direksiyon Sınavı Ön Koşulu</span>
                <span className="font-mono text-shield-blue">{user?.xp || 0} / 1000 XP</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {firstFour.map((m) => {
                  const done = completedList.includes(m.id);
                  return (
                    <div
                      key={m.id}
                      className={`rounded-xl border px-3 py-2 text-xs flex items-center justify-between ${
                        done
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      <span>{m.shortTitle}</span>
                      <span>{done ? 'Tamamlandı (+250 XP)' : 'Bekliyor'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link
              to="/panel"
              className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
            >
              Yolculuk Paneline Dön
              <ArrowRight className="w-4 h-4" />
            </Link>
            {role === 'kontrol' && (
              <Link
                to="/egitim"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition"
              >
                Eğitim Merkezine Göz At
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const handlePass = async () => {
    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule('modul-5', 250, 'bilissel-mimar', { kanitUretimi: 96 }, {
        rank_title: '15 Yaş Öncesi Dijital Ehliyet Sahibi',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Car className="w-4 h-4" />
            Modül 5 • Dijital Direksiyon ve Etik Karar Simülasyonu (Model 2C)
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Dijital Direksiyon ve Etik Karar Sınavı
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
            Etap 1’de 6 karma akış kartında manipülasyon ile gerçek bilgiyi ayır; Etap 2’de 3 Değer Filtresini
            kullanarak 4 etik ikilemde doğru direksiyon kararını ver.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2 text-xs">
            <span className="text-slate-300 block">Geçme Barajı</span>
            <span className="font-mono font-bold text-amber-300 text-sm">%70 ve üzeri</span>
          </div>
          <Link
            to="/mezuniyet"
            className="inline-flex items-center gap-1.5 rounded-xl bg-immune-teal hover:bg-teal-600 px-4 py-2.5 text-xs font-bold transition"
          >
            <GraduationCap className="w-4 h-4" />
            Son Test & Mezuniyet
          </Link>
        </div>
      </div>

      {moduleAwarded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base text-emerald-950 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                +250 XP (1250 XP) ve "Dijital Direksiyon ve Etik Sürücü" Rozeti Aktif!
              </h2>
              <p className="text-xs text-emerald-800">
                Mezuniyet rütben: <strong>15 Yaş Öncesi Dijital Ehliyet Sahibi</strong>. Şimdi Son Testi tamamlayıp
                resmî sertifikanı indirebilirsin.
              </p>
            </div>
          </div>
          <Link
            to="/mezuniyet"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-5 py-2.5 text-sm font-bold hover:bg-emerald-800 transition"
          >
            Mezuniyete Geç
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      <DigitalDrivingSimulator detectiveCode={user.detective_code} onPass={handlePass} />
    </div>
  );
}

export default function Modul5Page() {
  return (
    <AuthGuard>
      <Module5Content />
    </AuthGuard>
  );
}
