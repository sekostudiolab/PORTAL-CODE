import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass, Lock, Sparkles, Unlock } from 'lucide-react';
import { UPCOMING_ROUTES_META } from '../data/contentConfig';
import { useAuth } from '../context/AuthContext';

export default function UpcomingModulePage() {
  const { pathname } = useLocation();
  const { isAuthenticated, getModuleLockStatus } = useAuth();
  const meta = UPCOMING_ROUTES_META[pathname] || {
    title: 'Laboratuvar Modülü',
    phase: 'Sonraki Faz Rotası',
    summary: 'Bu modül rotası portal mimarisinde tanımlıdır ve sıradaki geliştirme fazında etkileşimli görevlerle doldurulacaktır.',
    moduleId: null,
  };

  const lockInfo = meta.moduleId ? getModuleLockStatus(meta.moduleId) : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 lab-card-shadow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-shield-blue px-3 py-1 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            {meta.phase}
          </span>
          {lockInfo && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                lockInfo.unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {lockInfo.unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              {lockInfo.unlocked ? 'Erişime Açık' : 'Kilitli Durumda'}
            </span>
          )}
        </div>

        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">{meta.title}</h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{meta.summary}</p>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-sm text-slate-700 space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Compass className="w-4 h-4 text-immune-teal" />
            Faz 1 İskelet ve Yönlendirme Durumu
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Rota <code className="font-mono font-semibold text-shield-blue">{pathname}</code> aktif olarak tanımlandı.
            {lockInfo ? ` Kilit durumu: ${lockInfo.reason}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to={isAuthenticated ? '/panel' : '/giris'}
            className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-5 py-2.5 text-sm font-bold hover:bg-slate-800 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            {isAuthenticated ? 'Yolculuk Paneline Dön' : 'Giriş Merkezine Git'}
          </Link>
          <Link
            to="/egitim"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition"
          >
            <BookOpen className="w-4 h-4" />
            Eğitim ve Kaynaklar Merkezi
          </Link>
        </div>
      </div>
    </div>
  );
}
