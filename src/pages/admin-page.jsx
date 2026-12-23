import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Car,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  KeyRound,
  Lock,
  Upload,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AuthGuard from '../components/layout/auth-guard';
import {
  exportAllLocalDataJson,
  fetchPortalSettingsFromCloud,
  getAllStudents,
  getAssessmentResults,
  getDrivingEthicsLogs,
  getModule5Results,
  getModuleInteractions,
  getPhase7Assessments,
  getPortalSettings,
  importAllLocalDataJson,
  updatePortalSettings,
} from '../services/dataAdapter';
import {
  exportDeprivationScratchCsv,
  exportDrivingEthicsCsv,
  exportInteractionsCsv,
  exportLikertCsv,
  exportModul5ExamCsv,
  exportPixelMemoryCsv,
  exportPrePostCsv,
  exportPrePostSpssCsv,
} from '../services/csvExporter';
import { useAuth } from '../context/AuthContext';

const LOCK_LABELS = [
  { key: 'modul-1', label: 'Modül 1 (Büyüteç)' },
  { key: 'modul-2', label: 'Modül 2 (Üçlü Perde)' },
  { key: 'modul-3', label: 'Modül 3 (3S Simülatör)' },
  { key: 'modul-4', label: 'Modül 4 (Kazı-Kazan)' },
  { key: 'modul-5', label: 'Modül 5 (Dijital Direksiyon)' },
  { key: 'son-test', label: 'Son Test Penceresi' },
];

function AdminContent() {
  const { role, refreshPortalSettings } = useAuth();
  const isJuryDemo = role === 'jury_demo';

  const [students, setStudents] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [phase7Assessments, setPhase7Assessments] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [drivingLogs, setDrivingLogs] = useState([]);
  const [m5Results, setM5Results] = useState([]);
  const [settings, setSettings] = useState(() => getPortalSettings({ role }));
  const [includeDemoInCsv, setIncludeDemoInCsv] = useState(false);
  const [notice, setNotice] = useState('');

  const loadAll = async () => {
    const queryOpts = { role };
    const [st, asm, p7Asm, inter, drv, m5Res, cloudSettings] = await Promise.all([
      getAllStudents(queryOpts),
      getAssessmentResults(null, queryOpts),
      getPhase7Assessments(null, queryOpts),
      getModuleInteractions(null, queryOpts),
      getDrivingEthicsLogs(null, queryOpts),
      getModule5Results(null, queryOpts),
      fetchPortalSettingsFromCloud(queryOpts),
    ]);
    setStudents(st);
    setAssessments(asm);
    setPhase7Assessments(p7Asm);
    setInteractions(inter);
    setDrivingLogs(drv);
    setM5Results(m5Res);
    setSettings(cloudSettings || getPortalSettings(queryOpts));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const deneyStudents = useMemo(() => students.filter((s) => s.group_type === 'deney'), [students]);
  const kontrolStudents = useMemo(() => students.filter((s) => s.group_type === 'kontrol'), [students]);

  // Modül 5: Dijital Direksiyon & Etik Karar Özet Metrikleri
  const drivingMetrics = useMemo(() => {
    if (drivingLogs.length === 0) {
      return {
        avgCapturePct: 0,
        avgFalseAlarmPct: 0,
        avgEthicsScore: 0,
        avgFilterUsage: 0,
        passRatePct: 0,
      };
    }

    const totalLogs = drivingLogs.length;
    const captureSum = drivingLogs.reduce((sum, l) => {
      const denom = Number(l.feed_total_manipulative ?? 8);
      return sum + (denom > 0 ? (Number(l.feed_true_positive || 0) / denom) * 100 : 0);
    }, 0);
    const falseAlarmSum = drivingLogs.reduce((sum, l) => {
      const denom = Number(l.feed_total_real ?? 2);
      return sum + (denom > 0 ? (Number(l.feed_false_positive || 0) / denom) * 100 : 0);
    }, 0);
    const ethicsSum = drivingLogs.reduce((sum, l) => sum + Number(l.ethics_decision_score || 0), 0);
    const filterSum = drivingLogs.reduce((sum, l) => sum + Number(l.value_filter_usage || 0), 0);
    const passCount = drivingLogs.filter((l) => Boolean(l.passed)).length;

    return {
      avgCapturePct: Math.round(captureSum / totalLogs),
      avgFalseAlarmPct: Math.round(falseAlarmSum / totalLogs),
      avgEthicsScore: Math.round(ethicsSum / totalLogs),
      avgFilterUsage: Number((filterSum / totalLogs).toFixed(1)),
      passRatePct: Math.round((passCount / totalLogs) * 100),
    };
  }, [drivingLogs]);

  const drivingChartData = useMemo(() => {
    return drivingLogs.map((log) => {
      const totalManip = Number(log.feed_total_manipulative ?? 8);
      const totalReal = Number(log.feed_total_real ?? 2);
      return {
        code: log.detective_code,
        DogruTespitYuzde: totalManip > 0 ? Math.round((Number(log.feed_true_positive || 0) / totalManip) * 100) : 0,
        YanlisAlarmYuzde: totalReal > 0 ? Math.round((Number(log.feed_false_positive || 0) / totalReal) * 100) : 0,
        EtikPuan: Number(log.ethics_decision_score || 0),
      };
    });
  }, [drivingLogs]);

  // Modül 2 & Modül 3 özet göstergeleri (40 öğrencilik deney verisi üzerinden)
  const module23Summary = useMemo(() => {
    const m2Logs = interactions.filter(
      (i) => i.module_id === 'modul-2' && (i.interaction_type === 'modul2_curtain_scenario' || String(i.item_id || '').startsWith('m2_s'))
    );
    const byStudentFm = new Map();
    let initialPolSum = 0;
    let shiftSum = 0;
    m2Logs.forEach((log) => {
      const p = log.payload || {};
      const code = log.detective_code;
      byStudentFm.set(code, (byStudentFm.get(code) || 0) + Number(p.false_memory_errors ?? 0));
      initialPolSum += Number(p.initial_polarized_count ?? 0);
      shiftSum += Number(p.polarized_bias_shift ?? 0);
    });
    const avgFalseMemory =
      byStudentFm.size > 0
        ? Number((Array.from(byStudentFm.values()).reduce((a, b) => a + b, 0) / byStudentFm.size).toFixed(1))
        : 0;
    const polarizedDropPct = initialPolSum > 0 ? Math.round((shiftSum / initialPolSum) * 100) : 0;

    const m3Logs = interactions.filter(
      (i) => i.module_id === 'modul-3' && (i.interaction_type === 'modul3_reel_completed' || String(i.item_id || '').startsWith('m3_v'))
    );
    const avgFreezeMs =
      m3Logs.length > 0
        ? Math.round(m3Logs.reduce((s, l) => s + Number(l.payload?.freeze_time_ms ?? 0), 0) / m3Logs.length)
        : 0;
    const fallacyAccuracyPct =
      m3Logs.length > 0
        ? Math.round((m3Logs.filter((l) => Boolean(l.payload?.fallacy_type_correct)).length / m3Logs.length) * 100)
        : 0;

    const m4Logs = interactions.filter(
      (i) =>
        i.module_id === 'modul-4' &&
        (i.interaction_type === 'modul4_scratch_scene' ||
          i.interaction_type === 'scratch_reality_completed' ||
          String(i.item_id || '').startsWith('m4_k'))
    );
    const avgDeprivationDrop =
      m4Logs.length > 0
        ? Number(
            (
              m4Logs.reduce((s, l) => s + Number(l.payload?.deprivation_drop ?? l.payload?.envy_delta ?? 0), 0) /
              m4Logs.length
            ).toFixed(2)
          )
        : 0;
    const m4WithTricks = m4Logs.filter((l) => l.payload?.tricks_correct_count !== undefined);
    const tricksAccuracyPct =
      m4WithTricks.length > 0
        ? Math.round(
            (m4WithTricks.reduce((s, l) => s + Number(l.payload?.tricks_correct_count ?? 0), 0) /
              (m4WithTricks.length * 2)) *
              100
          )
        : 0;

    return {
      m2Count: m2Logs.length,
      avgFalseMemory,
      polarizedDropPct,
      m3Count: m3Logs.length,
      avgFreezeMs,
      fallacyAccuracyPct,
      m4Count: m4Logs.length,
      avgDeprivationDrop,
      tricksAccuracyPct,
    };
  }, [interactions]);

  // Faz 7: Ön Test vs. Son Test Bilimsel Karşılaştırma Özeti (Deney & Kontrol)
  const phase7Comparison = useMemo(() => {
    const calcGroup = (group) => {
      const pre = phase7Assessments.filter((a) => a.group_name === group && a.assessment_type === 'pre');
      const post = phase7Assessments.filter((a) => a.group_name === group && a.assessment_type === 'post');
      const avgField = (arr, field) =>
        arr.length > 0 ? Number((arr.reduce((s, r) => s + Number(r[field] ?? 0), 0) / arr.length).toFixed(2)) : null;

      return {
        preCount: pre.length,
        postCount: post.length,
        cogPre: avgField(pre, 'total_cognitive_score'),
        cogPost: avgField(post, 'total_cognitive_score'),
        depPre: avgField(pre, 'deprivation_total'),
        depPost: avgField(post, 'deprivation_total'),
      };
    };
    return {
      deney: calcGroup('deney'),
      kontrol: calcGroup('kontrol'),
    };
  }, [phase7Assessments]);

  // Faz 7: Modül 5 Direksiyon Sınavı Özeti (10 Durak, 100 Puan, >=70 Geçti)
  const m5ExamSummary = useMemo(() => {
    if (m5Results.length === 0) {
      return { count: 0, passRatePct: 0, avgFinalScore: 0, avgImpulseTraps: 0, avgFreezeMs: 0 };
    }
    const passCount = m5Results.filter((r) => Boolean(r.passed)).length;
    const avgScore = Number(
      (m5Results.reduce((s, r) => s + Number(r.final_score || 0), 0) / m5Results.length).toFixed(1)
    );
    const avgTraps = Number(
      (m5Results.reduce((s, r) => s + Number(r.impulse_trap_clicks || 0), 0) / m5Results.length).toFixed(2)
    );
    const withFreeze = m5Results.filter((r) => Number(r.avg_video_freeze_ms || 0) > 0);
    const avgFreeze =
      withFreeze.length > 0
        ? Math.round(withFreeze.reduce((s, r) => s + Number(r.avg_video_freeze_ms || 0), 0) / withFreeze.length)
        : 0;

    return {
      count: m5Results.length,
      passRatePct: Math.round((passCount / m5Results.length) * 100),
      avgFinalScore: avgScore,
      avgImpulseTraps: avgTraps,
      avgFreezeMs: avgFreeze,
    };
  }, [m5Results]);
  const groupChartData = useMemo(() => {
    const avgGroup = (groupType, testType) => {
      const codes = new Set(students.filter((s) => s.group_type === groupType).map((s) => s.detective_code));
      const matched = assessments.filter((a) => codes.has(a.detective_code) && a.test_type === testType);
      if (matched.length === 0) return 0;
      return Math.round(matched.reduce((sum, a) => sum + Number(a.total_score || 0), 0) / matched.length);
    };

    return [
      {
        grup: 'Deney Grubu',
        OnTest: avgGroup('deney', 'on_test'),
        SonTest: avgGroup('deney', 'son_test'),
      },
      {
        grup: 'Kontrol Grubu',
        OnTest: avgGroup('kontrol', 'on_test'),
        SonTest: avgGroup('kontrol', 'son_test'),
      },
    ];
  }, [students, assessments]);

  const handleSaveSettings = (nextPatch) => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; portal ayarları ve kilitler değiştirilemez.');
      return;
    }
    try {
      const updated = updatePortalSettings(nextPatch, { role });
      setSettings(updated);
      refreshPortalSettings();
      setNotice('Portal kilit ve davet kodu ayarları güncellendi.');
    } catch (err) {
      setNotice(err.message || 'Ayarlar güncellenemedi.');
    }
  };

  const handleRunCsvExport = (fn) => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; gerçek CSV dışa aktarımı engellenmiştir.');
      return;
    }
    try {
      fn();
    } catch (err) {
      setNotice(err.message || 'CSV dışa aktarma engellendi.');
    }
  };

  const handleExportJsonBackup = () => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; JSON yedek dışa aktarımı engellenmiştir.');
      return;
    }
    const data = exportAllLocalDataJson({ role });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dijital-ehliyet-101-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonBackup = (file) => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; JSON yedek yükleme engellenmiştir.');
      return;
    }
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        importAllLocalDataJson(parsed, { role });
        refreshPortalSettings();
        await loadAll();
        setNotice('Yerel JSON yedeği başarıyla geri yüklendi.');
      } catch (err) {
        setNotice(err.message || 'JSON yedeği okunamadı.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Üst Başlık */}
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <BarChart3 className="w-4 h-4" />
            Araştırmacı & Danışman Veri Kontrol Paneli (V2)
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Bilimsel Analiz, Direksiyon Sınavı ve SPSS/CSV Merkezi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Hedef Örneklem: <strong>40 Öğrenci (20 Deney + 20 Kontrol; 8 nitel görüşme)</strong> • Tüm veriler anonim
            Dedektif Kodu bazlıdır ve Excel/SPSS uyumlu 8 ayrı UTF-8 BOM dışa aktarımını destekler.
          </p>
        </div>
      </div>

      {isJuryDemo && (
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3.5 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
          <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <span>
            <strong>Salt-Okunur Jüri Demo İzolasyonu Aktif:</strong> Bu görünüm yalnızca yalıtılmış örnek (seed)
            verileri gösterir. Gerçek katılımcı kayıtları okunmaz; CSV/JSON dışa aktarma ve portal kilit ayarlarını
            değiştirme işlemleri devre dışıdır.
          </span>
        </div>
      )}

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Özet İstatistik Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-shield-blue" /> Deney Grubu
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-slate-900 block">
            {deneyStudents.length} <span className="text-sm font-normal text-slate-400">/ 20 hedef</span>
          </span>
          <span className="text-xs text-slate-500">Aktif anonim deney dedektifi</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-slate-600" /> Kontrol Grubu
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-slate-900 block">
            {kontrolStudents.length} <span className="text-sm font-normal text-slate-400">/ 20 hedef</span>
          </span>
          <span className="text-xs text-slate-500">Bekleme listeli grup (40 öğrenci)</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Database className="w-4 h-4 text-immune-teal" /> Etkileşim Logu
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-immune-teal block">{interactions.length}</span>
          <span className="text-xs text-slate-500">Kaydedilen otopsi eylemi</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Car className="w-4 h-4 text-glare-amber" /> Direksiyon Sınavı
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-glare-amber block">
            {drivingLogs.length} (%{drivingMetrics.passRatePct})
          </span>
          <span className="text-xs text-slate-500">Tamamlanan sınav ve geçme oranı</span>
        </div>
      </div>

      {/* Grafik + Davet Kodu ve Modül Kilit Yönetimi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-3">
            Deney vs. Kontrol Grubu Ön/Son Test Ortalamaları
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={groupChartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="grup" tick={{ fontSize: 12, fontWeight: 600 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="OnTest" name="Ön Test Ort." fill="#94a3b8" radius={[8, 8, 0, 0]} />
                <Bar dataKey="SonTest" name="Son Test Ort." fill="#1d4ed8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-5">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900">
            <KeyRound className="w-5 h-5 text-shield-blue" />
            Davet Kodları ve Modül Kilit Anahtarları
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Deney Grubu Davet Kodu</label>
              <input
                type="text"
                disabled={isJuryDemo}
                value={settings.inviteCodeDeney}
                onChange={(e) =>
                  handleSaveSettings({ inviteCodeDeney: e.target.value.toUpperCase() })
                }
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kontrol Grubu Davet Kodu</label>
              <input
                type="text"
                disabled={isJuryDemo}
                value={settings.inviteCodeKontrol}
                onChange={(e) =>
                  handleSaveSettings({ inviteCodeKontrol: e.target.value.toUpperCase() })
                }
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> Modül Erişim Anahtarları
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LOCK_LABELS.map((item) => {
                const isOpen =
                  item.key === 'son-test'
                    ? settings.moduleLocks?.[item.key] === true
                    : settings.moduleLocks?.[item.key] !== false;
                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={isJuryDemo}
                    onClick={() =>
                      handleSaveSettings({
                        moduleLocks: { [item.key]: !isOpen },
                      })
                    }
                    className={`min-h-[44px] flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition disabled:opacity-60 disabled:cursor-not-allowed ${
                      isOpen
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-rose-300 bg-rose-50 text-rose-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span>{isOpen ? 'AÇIK' : 'KİLİTLİ'}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={isJuryDemo}
              onClick={() =>
                handleSaveSettings({
                  unlockControlAfterPostTest: !settings.unlockControlAfterPostTest,
                })
              }
              className={`w-full min-h-[44px] mt-2 flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs font-bold transition disabled:opacity-60 disabled:cursor-not-allowed ${
                settings.unlockControlAfterPostTest
                  ? 'border-teal-400 bg-teal-50 text-teal-950'
                  : 'border-slate-300 bg-slate-50 text-slate-700'
              }`}
            >
              <span>Kontrol Grubu Son Test Sonrası Eğitim Modüllerini Aç (Etik Adalet)</span>
              <span>{settings.unlockControlAfterPostTest ? 'AKTİF' : 'BEKLEMEDE'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Faz 7: Bilimsel Karşılaştırma Özeti (Ön Test vs. Son Test) & Modül 5 Direksiyon Sınavı Özeti */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
              Faz 7 • 12 Madde (0–12) & 8 Likert (8–40)
            </span>
            <h2 className="font-display font-extrabold text-lg text-slate-900">
              Bilimsel Karşılaştırma Özeti (Ön Test vs. Son Test)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {[
              { key: 'deney', title: 'Deney Grubu', cls: 'bg-blue-50 border-blue-200', data: phase7Comparison.deney },
              { key: 'kontrol', title: 'Kontrol Grubu', cls: 'bg-slate-50 border-slate-200', data: phase7Comparison.kontrol },
            ].map((grp) => {
              const cogDelta =
                grp.data.cogPre !== null && grp.data.cogPost !== null
                  ? Number((grp.data.cogPost - grp.data.cogPre).toFixed(2))
                  : null;
              const depDelta =
                grp.data.depPre !== null && grp.data.depPost !== null
                  ? Number((grp.data.depPost - grp.data.depPre).toFixed(2))
                  : null;

              return (
                <div key={grp.key} className={`rounded-2xl border p-4 space-y-2 ${grp.cls}`}>
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{grp.title}</span>
                    <span className="font-mono text-[11px] text-slate-600">
                      Ön:{grp.data.preCount} / Son:{grp.data.postCount}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-600 block">Bilişsel Kalkan (0–12)</span>
                    <span className="font-mono font-bold text-slate-900 block">
                      Ön: {grp.data.cogPre ?? '-'} → Son: {grp.data.cogPost ?? '-'}{' '}
                      {cogDelta !== null && (
                        <strong className="text-emerald-700">({cogDelta >= 0 ? `+${cogDelta}` : cogDelta})</strong>
                      )}
                    </span>
                  </div>
                  <div className="space-y-1 pt-1 border-t border-slate-200/70">
                    <span className="text-slate-600 block">Göreli Yoksunluk (8–40)</span>
                    <span className="font-mono font-bold text-slate-900 block">
                      Ön: {grp.data.depPre ?? '-'} → Son: {grp.data.depPost ?? '-'}{' '}
                      {depDelta !== null && (
                        <strong className={depDelta < 0 ? 'text-emerald-700' : 'text-slate-700'}>
                          ({depDelta > 0 ? `+${depDelta}` : depDelta})
                        </strong>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Faz 7 • 10 Durak (100 Puan, ≥ 70 Ehliyet)
              </span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                Modül 5 Direksiyon Sınavı Özeti ({m5ExamSummary.count} Kayıt)
              </h2>
            </div>
            <Car className="w-6 h-6 text-emerald-700" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
              <span className="font-bold text-emerald-900 block">Geçme Oranı</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                %{m5ExamSummary.passRatePct}
              </span>
            </div>
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-3">
              <span className="font-bold text-shield-blue block">Ortalama Puan</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                {m5ExamSummary.avgFinalScore}
              </span>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
              <span className="font-bold text-amber-900 block">Dürtü Tuzağı Ort.</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                {m5ExamSummary.avgImpulseTraps}
              </span>
            </div>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3">
              <span className="font-bold text-immune-teal block">Video Fren Ort.</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                {m5ExamSummary.avgFreezeMs} ms
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Modül 2, Modül 3 & Modül 4 Özet Kartları */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">Modül 2 Özeti (40 Öğrenci Hedefi)</span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                Üçlü Bağlam Perdesi & Sahte Bellek ({module23Summary.m2Count} Kayıt)
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <span className="text-xs font-bold text-amber-900 block">Ortalama Sahte Bellek Hatası (0–10)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {module23Summary.avgFalseMemory}
              </span>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <span className="text-xs font-bold text-emerald-900 block">Perde Sonrası Kutuplu Sıfat Düşüşü (%)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                %{module23Summary.polarizedDropPct}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">Modül 3 Özeti (40 Öğrenci Hedefi)</span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                İlk 3 Saniye Freni & Safsata Avı ({module23Summary.m3Count} Kayıt)
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4">
              <span className="text-xs font-bold text-shield-blue block">Ortalama 3S Fren Süresi (ms)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {module23Summary.avgFreezeMs} ms
              </span>
            </div>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4">
              <span className="text-xs font-bold text-immune-teal block">Safsata Tespit Doğruluğu (%)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                %{module23Summary.fallacyAccuracyPct}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Modül 4 Özeti (40 Öğrenci Hedefi)</span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                Kazı-Kazan & Göreli Yoksunluk ({module23Summary.m4Count} Kayıt)
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <span className="text-xs font-bold text-rose-900 block">Ortalama Göreli Yoksunluk Düşüşü</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {module23Summary.avgDeprivationDrop} puan
              </span>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <span className="text-xs font-bold text-emerald-900 block">Mutfak Hilesi Tespit Doğruluğu (%)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                %{module23Summary.tricksAccuracyPct}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* YENİ V2 BÖLÜM: Modül 5: Dijital Direksiyon & Etik Karar Analizi */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
              Model 2C Performans Analizi
            </span>
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Modül 5: Dijital Direksiyon & Etik Karar Analizi ({drivingLogs.length} Kayıt)
            </h2>
          </div>
          <Car className="w-6 h-6 text-immune-teal" />
        </div>

        {/* 4 Özet Metrik Kartı */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-4">
            <span className="text-xs font-bold text-shield-blue block">Ortalama Manipülasyon Yakalama</span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              %{drivingMetrics.avgCapturePct}
            </span>
            <span className="text-[11px] text-slate-600">Manipülatif duraklardaki doğru fren oranı</span>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4">
            <span className="text-xs font-bold text-glare-amber block">
              Ortalama Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm)
            </span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              %{drivingMetrics.avgFalseAlarmPct}
            </span>
            <span className="text-[11px] text-slate-600">2 gerçek kontrol kartına haksız fren oranı</span>
          </div>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
            <span className="text-xs font-bold text-emerald-800 block">Ortalama Etik Karar Puanı</span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              {drivingMetrics.avgEthicsScore} / 100
            </span>
            <span className="text-[11px] text-slate-600">4 etik ikilem ortalama puanı</span>
          </div>

          <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-4">
            <span className="text-xs font-bold text-immune-teal block">3 Değer Filtresi Kullanım Ort.</span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              {drivingMetrics.avgFilterUsage}
            </span>
            <span className="text-[11px] text-slate-600">Sınav başına ortalama filtre tıklaması</span>
          </div>
        </div>

        {/* Modül 5 Recharts Karşılaştırma Grafiği */}
        {drivingChartData.length > 0 && (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <h3 className="font-display font-bold text-sm text-slate-900 mb-3">
              Öğrenci Bazlı Doğru Tespit (%), Yanlış Alarm (%) ve Etik Puan Grafiği
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={drivingChartData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="code" tick={{ fontSize: 11, fontWeight: 600 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="DogruTespitYuzde" name="Doğru Tespit (%)" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="YanlisAlarmYuzde" name="Yanlış Alarm (%)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="EtikPuan" name="Etik Karar Puanı" fill="#0d9488" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Öğrenci Bazlı Sade Sonuç Kartları (Mobil) & Tablo (Masaüstü) */}
        <div className="md:hidden space-y-3">
          {drivingLogs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 py-6 px-4 text-center text-slate-500 text-xs">
              Henüz Modül 5 Dijital Direksiyon kaydı bulunmuyor.
            </div>
          ) : (
            drivingLogs.map((log) => (
              <div key={log.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-slate-900">{log.detective_code}</span>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      log.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {log.passed ? 'Geçti' : 'Tekrar'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Doğru Tespit</span>
                    <span className="font-mono text-shield-blue font-bold whitespace-nowrap">
                      {log.feed_true_positive ?? 0} / {log.feed_total_manipulative ?? 8}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Yanlış Alarm</span>
                    <span className="font-mono text-amber-700 font-bold whitespace-nowrap">
                      {log.feed_false_positive ?? 0} / {log.feed_total_real ?? 2}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Etik Puan</span>
                    <span className="font-mono text-slate-900 font-bold whitespace-nowrap">
                      {log.ethics_decision_score ?? 0} / 100
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Tepki Süresi</span>
                    <span className="font-mono text-slate-700 font-bold whitespace-nowrap">
                      {log.feed_reaction_time_ms ?? 0} ms
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                <th className="py-3 px-4 font-bold">Dedektif Kodu</th>
                <th className="py-3 px-4 font-bold">Doğru Tespit</th>
                <th className="py-3 px-4 font-bold">Yanlış Alarm</th>
                <th className="py-3 px-4 font-bold">Etik Puan</th>
                <th className="py-3 px-4 font-bold">Ortalama Tepki Süresi</th>
                <th className="py-3 px-4 font-bold">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {drivingLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500 text-xs">
                    Henüz Modül 5 Dijital Direksiyon kaydı bulunmuyor.
                  </td>
                </tr>
              ) : (
                drivingLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{log.detective_code}</td>
                    <td className="py-3 px-4 font-mono text-shield-blue font-semibold">
                      {log.feed_true_positive ?? 0} / {log.feed_total_manipulative ?? 8}
                    </td>
                    <td className="py-3 px-4 font-mono text-amber-700 font-semibold">
                      {log.feed_false_positive ?? 0} / {log.feed_total_real ?? 2}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {log.ethics_decision_score ?? 0} / 100
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {log.feed_reaction_time_ms ?? 0} ms
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          log.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {log.passed ? 'Geçti' : 'Tekrar'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 Ayrı UTF-8 BOM CSV Dışa Aktarım + Yerel JSON Yedek */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <FileSpreadsheet className="w-4 h-4" />
              SPSS / Jamovi / Excel Uyumlu UTF-8 BOM Dışa Aktarım
            </span>
            <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
              8 Ayrı Bilimsel Veri Seti (SPSS Hazır) ve Tam JSON Yedekleme
            </h2>
          </div>

          <label className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 ${isJuryDemo ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-100'}`}>
            <input
              type="checkbox"
              disabled={isJuryDemo}
              checked={includeDemoInCsv}
              onChange={(e) => setIncludeDemoInCsv(e.target.checked)}
              className="rounded border-slate-400 text-shield-blue focus:ring-shield-blue"
            />
            Örnek / Demo verileri (seed) CSV&apos;ye dâhil et
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportPrePostSpssCsv(students, phase7Assessments, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border-2 border-shield-blue bg-blue-50/50 hover:bg-blue-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-shield-blue" />
            <span className="font-mono text-xs font-bold text-slate-900 block">on_son_test_ve_yoksunluk_spss.csv</span>
            <span className="text-xs text-slate-600 block">Faz 7 SPSS: 4 Boyut (0–12) + Y1–Y8 (8–40) + Süre</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportModul5ExamCsv(students, m5Results, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-emerald-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul5_direksiyon_sinavi.csv</span>
            <span className="text-xs text-slate-600 block">Faz 7 SPSS: 10 Durak, Yanlış Alarm, 3 Değer Filtresi, Video Fren (ms)</span>
          </button>
          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportPrePostCsv(students, assessments, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-shield-blue hover:bg-blue-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-shield-blue" />
            <span className="font-mono text-xs font-bold text-slate-900 block">on_son_test_verileri.csv</span>
            <span className="text-xs text-slate-600 block">12+12 madde, 100 puan, 4 boyut ve tepki süresi (ms)</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportLikertCsv(students, assessments, interactions, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-rose-600" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreceli_yoksunluk_likert.csv</span>
            <span className="text-xs text-slate-600 block">8 madde (Y6, Y8 ters çevrilmiş) ve 8–40 toplam puan</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportInteractionsCsv(interactions, students, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-immune-teal hover:bg-teal-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-immune-teal" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul_1_4_etkilesim_loglari.csv</span>
            <span className="text-xs text-slate-600 block">Büyüteç, Üçlü Perde, 3S ve Kazı-Kazan envy_delta</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportPixelMemoryCsv(students, interactions, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-glare-amber" />
            <span className="font-mono text-xs font-bold text-slate-900 block">piksel_sifat_ve_sahte_bellek.csv</span>
            <span className="text-xs text-slate-600 block">Modül 2 ışık çerçevesi, önyargılı sıfat ve sahte bellek</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportDeprivationScratchCsv(students, interactions, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-rose-300 bg-rose-50/40 hover:border-rose-500 hover:bg-rose-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-rose-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreli_yoksunluk_kazi_kazan.csv</span>
            <span className="text-xs text-slate-600 block">Modül 4 kazıma öncesi/sonrası yoksunluk düşüşü ve mutfak hilesi</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportDrivingEthicsCsv(students, drivingLogs, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-emerald-300 bg-emerald-50/40 hover:border-emerald-500 hover:bg-emerald-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-emerald-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul5_direksiyon_ve_etik.csv</span>
            <span className="text-xs text-slate-600 block">Doğru tespit, yanlış alarm, etik puan ve filtre kullanımı</span>
          </button>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isJuryDemo}
            onClick={handleExportJsonBackup}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-4 py-2.5 text-xs font-bold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Yerel JSON Yedek İndir
          </button>

          <label className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition ${isJuryDemo ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50'}`}>
            <Upload className="w-4 h-4" />
            Yerel JSON Yedek Yükle
            <input
              type="file"
              disabled={isJuryDemo}
              accept="application/json"
              className="hidden"
              onChange={(e) => handleImportJsonBackup(e.target.files?.[0])}
            />
          </label>
        </div>
      </section>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AuthGuard allowedRoles={['admin', 'jury_demo']}>
      <AdminContent />
    </AuthGuard>
  );
}
