import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, GraduationCap, LayoutGrid, Lock, Sparkles } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import VibeCardBuilder from '../components/modul5/vibe-card-builder';
import { useAuth } from '../context/AuthContext';

function Module5Content() {
  const { user, getModuleLockStatus, completeModule } = useAuth();
  const lockInfo = getModuleLockStatus('modul-5');
  const [moduleAwarded, setModuleAwarded] = useState(() =>
    Array.isArray(user?.completed_modules) ? user.completed_modules.includes('modul-5') : false
  );

  if (!lockInfo.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Modül 5 Henüz Kilitli</h1>
          <p className="text-sm text-slate-600">{lockInfo.reason}</p>
          <Link
            to="/modul-4"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Modül 4’e Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitted = async () => {
    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule('modul-5', 250, 'bilissel-mimar', { kanitUretimi: 94 });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Sparkles className="w-4 h-4" />
            Modül 5 • Bilişsel Kalkan Kartı Atölyesi
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Kendi Bilişsel Kalkan Kartını Tasarla
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
            Kodsuz Türkçe istemlerle veya Web 2.0 bağlantısıyla kendi doğrulama kartını üret. Gönderdiğin kart
            danışman onayından geçince Akran Vitrininde yayımlanır!
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/vitrin"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-bold transition"
          >
            <LayoutGrid className="w-4 h-4 text-teal-300" />
            Akran Vitrinine Bak
          </Link>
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
              <h2 className="font-display font-bold text-base text-emerald-950">
                +250 XP (1250 XP) ve "Bilişsel Mimar" Rozeti Kazanıldı!
              </h2>
              <p className="text-xs text-emerald-800">
                Tüm eğitim modüllerini tamamladın! Şimdi Son Testi çözerek 15 Yaş Öncesi Dijital Ehliyetini alabilirsin.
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

      <VibeCardBuilder detectiveCode={user.detective_code} onSubmitted={handleSubmitted} />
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
