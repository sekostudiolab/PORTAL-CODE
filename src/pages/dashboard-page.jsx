import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  Shield,
  Unlock,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AuthGuard from '../components/layout/auth-guard';
import XpBar from '../components/common/xp-bar';
import BadgeCard from '../components/common/badge-card';
import SmartModuleImage from '../components/common/smart-module-image';
import StudentCharacterCard from '../components/common/student-character-card';
import { BADGES, MODULES } from '../data/contentConfig';
import {
  DEFENSE_GEAR_CATALOG,
  getCharacterDefenseLevel,
  getDefenseGearForModule,
} from '../data/character-gear-data';
import { useAuth } from '../context/AuthContext';
import { getActiveMeasurementAiLock } from '../utils/aiAccessPolicy';

function DashboardContent() {
  const { user, role, getModuleLockStatus, updateAvatarGender } = useAuth();
  const [chartType, setChartType] = useState('radar');
  const [activeMeasurementAiLock, setActiveMeasurementAiLock] = useState(() =>
    getActiveMeasurementAiLock()
  );

  useEffect(() => {
    setActiveMeasurementAiLock(getActiveMeasurementAiLock());
  }, []);
  const isAiBlockedForUser = Boolean(activeMeasurementAiLock && role !== 'admin');

  const completed = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
  const defenseLevel = getCharacterDefenseLevel(completed);
  const earnedBadges = Array.isArray(user?.badges) ? user.badges : [];
  const currentProfile = user?.glare_profile || {
    gorselSuphe: 30,
    baglamKontrolu: 30,
    ucSaniyeFreni: 30,
    kanitUretimi: 30,
  };
  const baselineProfile = user?.baseline_profile || {
    gorselSuphe: 25,
    baglamKontrolu: 25,
    ucSaniyeFreni: 25,
    kanitUretimi: 25,
  };

  const chartData = [
    {
      axis: 'Tarih/Coğ.',
      Baslangic: baselineProfile.modul1 ?? baselineProfile.gorselSuphe ?? 25,
      Guncel: currentProfile.modul1 ?? currentProfile.gorselSuphe ?? 25,
    },
    {
      axis: 'Piksel',
      Baslangic: baselineProfile.modul2 ?? baselineProfile.baglamKontrolu ?? 25,
      Guncel: currentProfile.modul2 ?? currentProfile.baglamKontrolu ?? 25,
    },
    {
      axis: '3S Freni',
      Baslangic: baselineProfile.modul3 ?? baselineProfile.ucSaniyeFreni ?? 25,
      Guncel: currentProfile.modul3 ?? currentProfile.ucSaniyeFreni ?? 25,
    },
    {
      axis: 'Öz Değer',
      Baslangic: baselineProfile.modul4 ?? baselineProfile.kanitUretimi ?? 25,
      Guncel: currentProfile.modul4 ?? currentProfile.kanitUretimi ?? 25,
    },
    {
      axis: 'Direksiyon',
      Baslangic: baselineProfile.modul5 ?? baselineProfile.kanitUretimi ?? 25,
      Guncel: currentProfile.modul5 ?? currentProfile.kanitUretimi ?? 25,
    },
  ];

  const averageCurrent = Math.round(
    (chartData.reduce((sum, d) => sum + d.Guncel, 0) / chartData.length) || 0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Üst Profil Özeti */}
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold rounded-lg bg-teal-500/20 text-teal-300 border border-teal-400/30 px-2.5 py-1">
              {user.detective_code}
            </span>
            <span className="text-xs font-semibold rounded-lg bg-white/10 px-2.5 py-1 text-slate-200">
              {user.grade}. Sınıf
            </span>
            <span className="text-xs font-semibold rounded-lg bg-blue-500/25 text-sky-200 px-2.5 py-1 uppercase">
              {role === 'jury_demo'
                ? 'TÜBİTAK Jüri Demo'
                : role === 'admin'
                  ? 'Yönetici'
                  : role === 'kontrol'
                    ? 'Kontrol Grubu'
                    : 'Deney Grubu'}
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            Bilişsel Bağışıklık Yolculuk Panelin
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Tamamladığın modül sayısı: <strong className="text-white">{completed.length} / {MODULES.length}</strong> •
            Savunma Ekipmanı Sayacı:{' '}
            <strong className="text-teal-300">
              {defenseLevel} / {DEFENSE_GEAR_CATALOG.length} Savunma Ekipmanı Açık
            </strong>
            . Her görevde yeni savunma ekipmanı ve XP kazanırsın.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {isAiBlockedForUser ? (
            <span
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-300 opacity-65 cursor-not-allowed"
              title="Aktif ölçme/sınav oturumu sırasında Sokratik AI Rehber kapalıdır."
            >
              <Lock className="w-4 h-4 text-amber-300" />
              Sokratik Rehber (Ölçümde Kapalı)
            </span>
          ) : (
            <Link
              to="/rehber-ai"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2.5 min-h-[44px] text-xs font-semibold transition"
            >
              <Bot className="w-4 h-4 text-sky-300" />
              Sokratik Rehber
            </Link>
          )}
          <Link
            to="/son-test"
            className="inline-flex items-center gap-1.5 rounded-xl bg-immune-teal hover:bg-teal-600 px-4 py-2.5 min-h-[44px] text-xs font-bold transition"
          >
            <GraduationCap className="w-4 h-4" />
            Son Test & Gelişim
          </Link>
          {(role === 'admin' || role === 'jury_demo') && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 px-4 py-2.5 min-h-[44px] text-xs font-bold transition"
            >
              <BarChart3 className="w-4 h-4" />
              Araştırmacı Analiz
            </Link>
          )}
        </div>
      </div>

      {/* XP Barı */}
      <XpBar xp={user?.xp || 0} />

      {/* Savunma Ekipmanı Sayacı & Öğrenci Karakter Kartı */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-gradient-to-r from-teal-50 via-sky-50 to-white border border-teal-200 px-4 py-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
            <Shield className="w-4 h-4 text-immune-teal shrink-0" />
            <span>
              Savunma Ekipmanı Sayacı: <strong className="text-immune-teal">{defenseLevel} / 5 Savunma Ekipmanı Açık</strong>
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-600">
            Her başarılı modül karakterine savaşsız yeni bir koruma katmanı ekler.
          </span>
        </div>

        <StudentCharacterCard
          student={user}
          allowGenderSwitch={true}
          onChangeGender={updateAvatarGender}
        />
      </div>

      {/* Göz Kamaşması Karnesi + Rozet Vitrini */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recharts Göz Kamaşması Karnesi */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">Canlı Beceri Haritası</span>
              <h2 className="font-display font-bold text-lg text-slate-900">Algoritmik Göz Kamaşması Karnesi</h2>
            </div>
            <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setChartType('radar')}
                className={`px-3.5 min-h-[44px] sm:min-h-[36px] rounded-lg transition ${
                  chartType === 'radar' ? 'bg-white text-shield-blue shadow-sm' : 'text-slate-600'
                }`}
              >
                Radar
              </button>
              <button
                type="button"
                onClick={() => setChartType('bar')}
                className={`px-3.5 min-h-[44px] sm:min-h-[36px] rounded-lg transition ${
                  chartType === 'bar' ? 'bg-white text-shield-blue shadow-sm' : 'text-slate-600'
                }`}
              >
                Çubuk
              </button>
            </div>
          </div>

          <div className="h-72 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'radar' ? (
                <RadarChart data={chartData} outerRadius="64%" margin={{ top: 16, right: 28, bottom: 10, left: 28 }}>
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="axis" tick={{ fill: '#0f172a', fontSize: 12, fontWeight: 700 }} />
                  <PolarRadiusAxis
                    angle={54}
                    domain={[0, 100]}
                    tickCount={5}
                    axisLine={false}
                    tick={{ fill: '#475569', fontSize: 10, fontWeight: 600 }}
                  />
                  <Radar name="Başlangıç" dataKey="Baslangic" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.25} />
                  <Radar name="Güncel Kalkan" dataKey="Guncel" stroke="#0d9488" fill="#0d9488" fillOpacity={0.45} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Tooltip />
                </RadarChart>
              ) : (
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="axis" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Baslangic" name="Başlangıç" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Guncel" name="Güncel Kalkan" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="mt-4 rounded-xl bg-teal-50 border border-teal-200 p-3.5 text-xs text-teal-950 flex items-center justify-between gap-2">
            <span>
              Ortalama Bilişsel Bağışıklık Puanın: <strong>{averageCurrent} / 100</strong>. Görevleri tamamladıkça yeşil
              alan dışa doğru genişler.
            </span>
            <Shield className="w-5 h-5 text-immune-teal shrink-0" />
          </div>
        </div>

        {/* 5 Rozet Vitrini */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-glare-amber">Başarı Koleksiyonu</span>
              <h2 className="font-display font-bold text-lg text-slate-900">
                5 Dedektif Rozeti ({earnedBadges.length} / {BADGES.length})
              </h2>
            </div>
            <Award className="w-6 h-6 text-glare-amber" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BADGES.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} earned={earnedBadges.includes(badge.id)} />
            ))}
          </div>
        </div>
      </div>

      {/* 6 Modül Kartı ve Kilit Mantığı */}
      <section>
        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">Modül Haritası</span>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">Laboratuvar Görevlerin</h2>
          {role === 'kontrol' && (
            <p className="mt-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-950">
              <strong>Kontrol Grubu Bilgilendirmesi:</strong> Önce Modül 0 Başlangıç Ölçümünü tamamlamalısın. Etkileşimli
              otopsi modülleri bilimsel araştırma takvimi gereği son testten sonra bekleme listesi adaletiyle açılacaktır.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map((mod) => {
            const isDone = completed.includes(mod.id);
            const lockInfo = getModuleLockStatus(mod.id);
            const moduleGear = getDefenseGearForModule(mod.id);

            return (
              <div
                key={mod.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition ${
                  isDone
                    ? 'bg-white border-emerald-300 shadow-sm'
                    : lockInfo.unlocked
                      ? 'bg-white border-slate-200 hover:border-shield-blue lab-card-shadow'
                      : 'bg-slate-50 border-slate-200 opacity-85'
                }`}
              >
                <div>
                  {mod.bannerImage && (
                    <div
                      className={`-mx-5 -mt-5 mb-4 aspect-[16/7] overflow-hidden rounded-t-2xl border-b border-slate-200 bg-slate-900 ${
                        lockInfo.unlocked ? '' : 'grayscale opacity-75'
                      }`}
                    >
                      <SmartModuleImage
                        src={mod.bannerImage}
                        alt={mod.title}
                        title={mod.title}
                        badge={`Modül ${mod.order}`}
                        variant="banner"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                      Modül {mod.order}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Tamamlandı
                      </span>
                    ) : lockInfo.unlocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 text-shield-blue px-2.5 py-0.5 text-xs font-bold">
                        <Unlock className="w-3.5 h-3.5" />
                        Açık
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 text-slate-700 px-2.5 py-0.5 text-xs font-semibold">
                        <Lock className="w-3.5 h-3.5" />
                        Kilitli
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display font-bold text-base text-slate-900">{mod.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-immune-teal">{mod.subtitle}</p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{mod.description}</p>
                  {moduleGear && (
                    <div
                      className={`mt-3 rounded-xl border px-3 py-2 text-[11px] font-semibold flex items-center justify-between gap-2 ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-sky-50/70 border-sky-200 text-sky-950'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Shield className="w-3.5 h-3.5 shrink-0 text-immune-teal" />
                        <span className="truncate">Ödül: {moduleGear.shortLabel}</span>
                      </span>
                      <span className="shrink-0 font-bold">
                        {isDone ? 'Açıldı ✓' : 'Savaşsız Savunma'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {mod.duration}
                    </span>
                    <span className="font-mono font-bold text-shield-blue">+{mod.xpReward} XP</span>
                  </div>

                  {lockInfo.unlocked ? (
                    <Link
                      to={mod.route}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-lab-navy text-white py-2.5 text-xs font-bold hover:bg-shield-blue transition"
                    >
                      {isDone ? 'Görevi Tekrar İncele' : 'Görevi Başlat'}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <div className="rounded-xl bg-slate-100 border border-slate-200 px-3 py-2 text-[11px] text-slate-600">
                      {lockInfo.reason}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
