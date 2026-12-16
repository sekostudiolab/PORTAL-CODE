import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, GraduationCap, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getModule5Results } from '../services/dataAdapter';
import { getCharacterDefenseLevel } from '../data/character-gear-data';
import DigitalLicenseCertificate from '../components/modul5/DigitalLicenseCertificate';
import StudentCharacterCard from '../components/common/student-character-card';

export default function MezuniyetPage() {
  const { user, role } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const isPrivileged =
    role === 'admin' || role === 'jury_demo' || role === 'demo' || user?.group_type === 'demo';
  const completedMods = Array.isArray(user?.completed_modules) ? user.completed_modules : [];

  useEffect(() => {
    let mounted = true;
    async function loadResults() {
      if (!user?.detective_code) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const list = await getModule5Results(user.detective_code);
        if (mounted) {
          setResults(Array.isArray(list) ? list : []);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadResults();
    return () => {
      mounted = false;
    };
  }, [user?.detective_code]);

  const bestPassedResult = useMemo(() => {
    const passedList = results.filter((r) => Boolean(r.passed));
    if (passedList.length === 0) return null;
    return passedList[passedList.length - 1];
  }, [results]);

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <Lock className="w-10 h-10 text-slate-500 mx-auto" />
          <h1 className="font-display font-bold text-2xl text-slate-900">Mezuniyet Merkezi İçin Giriş Gerekir</h1>
          <p className="text-sm text-slate-600">
            Anonim Dijital Ehliyet 101 Belgeni görüntülemek ve PNG/PDF indirmek için Dedektif Kodunla giriş yap.
          </p>
          <Link
            to="/giris"
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold"
          >
            Dedektif Girişine Git
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const hasCertificate =
    Boolean(bestPassedResult) || completedMods.includes('modul-5') || isPrivileged;

  if (!loading && !hasCertificate) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 lab-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
            <Award className="w-7 h-7" />
          </div>
          <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
            Mezuniyet Belgesi Henüz Açılmadı
          </span>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            Önce Modül 5: Dijital Direksiyon Sınavını Tamamlamalısın
          </h1>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Kalıcı Dijital Ehliyet 101 Belgen, Modül 5: Dijital Direksiyon Sınavını en az 70 puanla geçtiğinde burada
            otomatik olarak oluşturulur.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/modul-5"
              className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
            >
              Modül 5 Direksiyon Sınavına Git
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/panel"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition"
            >
              Panelime Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayScore =
    bestPassedResult?.final_score ??
    (Number(user?.glare_profile?.modul5) > 0 ? Number(user.glare_profile.modul5) : 90);
  const displayXp = Math.max(1250, Number(user?.xp || 1250));
  const defenseLevel = getCharacterDefenseLevel(user?.completed_modules);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="no-print rounded-3xl bg-gradient-to-br from-lab-navy via-slate-900 to-emerald-950 text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <GraduationCap className="w-4 h-4" />
            Kalıcı Mezuniyet ve Sertifika Merkezi
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            Dijital Ehliyet 101 Belge Merkezi
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Anonim Dedektif Kodun ({user.detective_code}) adına düzenlenen kalıcı sertifikanı dilediğin zaman PNG
            olarak indirebilir, yazdırabilir ve Son Test adımına geçebilirsin.
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs space-y-1">
          <span className="text-slate-300 block">Güncel Rütbe &amp; Savunma Seviyesi</span>
          <strong className="text-amber-300 inline-flex items-center gap-1.5 text-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            {user.rank_title || '15 Yaş Öncesi Dijital Ehliyet Sahibi'}
          </strong>
          <span className="block font-mono text-[11px] text-teal-300 font-bold">
            Savunma Seviyesi: {defenseLevel} / 5
          </span>
        </div>
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
          Dijital Ehliyet belgen hazırlanıyor...
        </div>
      ) : (
        <>
          <DigitalLicenseCertificate
            studentCode={user.detective_code}
            groupName={user.group_type || role || 'deney'}
            grade={user.grade || 7}
            finalScore={displayScore}
            earnedXp={displayXp}
            issuedAt={bestPassedResult?.created_at}
          />
          <div className="no-print">
            <StudentCharacterCard
              student={user}
              highlightModuleId={completedMods.includes('modul-5') ? 'modul-5' : null}
            />
          </div>
        </>
      )}
    </div>
  );
}
