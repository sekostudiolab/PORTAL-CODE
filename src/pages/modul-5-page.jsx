import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, Lock, ShieldCheck } from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import SmartModuleImage from '../components/common/smart-module-image';
import { DefenseGearIcon } from '../components/common/student-character-card';
import DigitalDrivingExam from '../components/modul5/DigitalDrivingExam';
import { MODULES } from '../data/contentConfig';
import { MODUL5_BANNER, MODUL5_CONFIG } from '../data/modul5Data';
import { getDefenseGearForModule } from '../data/character-gear-data';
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
    const nextMissingModule = firstFour.find((m) => !completedList.includes(m.id)) || firstFour[0];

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
                <span>Modül 1–4 İlerleme Durumun</span>
                <span className="font-mono text-shield-blue">{user?.xp || 0} / 1000 XP</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {firstFour.map((m) => {
                  const done = completedList.includes(m.id);
                  return (
                    <Link
                      key={m.id}
                      to={m.route}
                      className={`rounded-xl border px-3 py-2 text-xs flex items-center justify-between transition ${
                        done
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                          : 'bg-white border-amber-300 text-slate-800 hover:border-shield-blue font-semibold'
                      }`}
                    >
                      <span>{m.shortTitle}</span>
                      <span>{done ? 'Tamamlandı (+250 XP)' : 'Eksik → Git'}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            {role !== 'kontrol' && nextMissingModule ? (
              <Link
                to={nextMissingModule.route}
                className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
              >
                Eksik Modüle Git: {nextMissingModule.shortTitle}
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/egitim"
                className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
              >
                Eğitim Merkezine Göz At
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/panel"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition"
            >
              Yolculuk Paneline Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePass = async ({ finalScore } = {}) => {
    if (!moduleAwarded) {
      setModuleAwarded(true);
      await completeModule(
        'modul-5',
        250,
        'bilissel-mimar',
        { modul5: Math.round(Number(finalScore || 80)) },
        { rank_title: '15 Yaş Öncesi Dijital Ehliyet Sahibi' }
      );
    }
  };

  const unlockedGear = getDefenseGearForModule('modul-5');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 16:9 Üst Banner */}
      <div className="no-print rounded-3xl bg-lab-navy text-white overflow-hidden lab-card-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-auto bg-slate-900">
            <SmartModuleImage
              src={MODUL5_BANNER.imageUrl}
              alt={MODUL5_BANNER.title}
              title={MODUL5_BANNER.title}
              subtitle="10 Duraklık Karma Dijital Şehir Parkuru"
              badge="MODÜL 5 EHLİYET SINAVI"
              variant="banner"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
                <Car className="w-4 h-4" />
                Modül 5 • Dijital Direksiyon — Ehliyet Sınavı
              </span>
              <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">{MODUL5_BANNER.title}</h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{MODUL5_BANNER.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Parkur Yapısı</span>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  {MODUL5_CONFIG.totalStops} Durak × {MODUL5_CONFIG.pointsPerStop} Puan
                </span>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2">
                <span className="text-slate-300 block">Geçme Barajı</span>
                <span className="font-mono font-bold text-emerald-300 text-sm">
                  ≥ {MODUL5_CONFIG.passThreshold} Puan (En az 7/10)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {moduleAwarded && unlockedGear && (
        <section className="no-print rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50/40 border-2 border-emerald-400 p-5 sm:p-6 lab-card-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <DefenseGearIcon gear={unlockedGear} unlocked={true} sizeClass="w-16 h-16 shrink-0" />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200/80 text-emerald-950 px-3 py-0.5 text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Yeni Savunma Ekipmanı Karakterine Eklendi!
                  </span>
                  <span className="rounded-full bg-white border border-slate-200 text-slate-700 px-2.5 py-0.5 text-[10px] font-bold">
                    Sadece Savunma • Şiddet/Silah Yok
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-lg text-slate-900">{unlockedGear.title}</h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{unlockedGear.defenseRole}</p>
              </div>
            </div>
            <Link
              to="/panel"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white px-5 py-3 min-h-[44px] text-xs font-bold hover:bg-shield-blue transition shrink-0"
            >
              Karakter Kartını Gör
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      <DigitalDrivingExam
        detectiveCode={user.detective_code}
        groupName={user.group_type || role}
        grade={user.grade || 7}
        earnedXp={Math.max(moduleAwarded ? 1250 : 1000, Number(user?.xp || 1000))}
        onPass={handlePass}
      />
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
