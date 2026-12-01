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
  getAllStudents,
  getAssessmentResults,
  getDrivingEthicsLogs,
  getModuleInteractions,
  getPortalSettings,
  importAllLocalDataJson,
  updatePortalSettings,
} from '../services/dataAdapter';
import {
  exportDeprivationScratchCsv,
  exportDrivingEthicsCsv,
  exportInteractionsCsv,
  exportLikertCsv,
  exportPixelMemoryCsv,
  exportPrePostCsv,
} from '../services/csvExporter';
import { useAuth } from '../context/AuthContext';

const LOCK_LABELS = [
  { key: 'modul-1', label: 'Modül 1 (Büyüteç)' },
  { key: 'modul-2', label: 'Modül 2 (Üçlü Perde)' },
  { key: 'modul-3', label: 'Modül 3 (3S Simülatör)' },
  { key: 'modul-4', label: 'Modül 4 (Kazı-Kazan)' },
  { key: 'modul-5', label: 'Modül 5 (Dijital Direksiyon)' },
  { key: 'son-test', label: 'Son Test & Mezuniyet' },
];

function AdminContent() {
  const { refreshPortalSettings } = useAuth();

  const [students, setStudents] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [drivingLogs, setDrivingLogs] = useState([]);
  const [settings, setSettings] = useState(() => getPortalSettings());
  const [notice, setNotice] = useState('');

  const loadAll = async () => {
    const [st, asm, inter, drv] = await Promise.all([
      getAllStudents(),
      getAssessmentResults(),
      getModuleInteractions(),
      getDrivingEthicsLogs(),
    ]);
    setStudents(st);
    setAssessments(asm);
    setInteractions(inter);
    setDrivingLogs(drv);
    setSettings(getPortalSettings());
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
      const denom = Number(l.feed_total_manipulative || 4);
      return sum + (denom > 0 ? (Number(l.feed_true_positive || 0) / denom) * 100 : 0);
    }, 0);
    const falseAlarmSum = drivingLogs.reduce((sum, l) => {
      const denom = Number(l.feed_total_real || 2);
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
      const totalManip = Number(log.feed_total_manipulative || 4);
      const totalReal = Number(log.feed_total_real || 2);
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
    const updated = updatePortalSettings(nextPatch);
    setSettings(updated);
    refreshPortalSettings();
    setNotice('Portal kilit ve davet kodu ayarları güncellendi.');
  };

  const handleExportJsonBackup = () => {
    const data = exportAllLocalDataJson();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dijital-ehliyet-101-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonBackup = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        importAllLocalDataJson(parsed);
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
            Dedektif Kodu bazlıdır ve Excel/SPSS uyumlu 6 ayrı UTF-8 BOM dışa aktarımını destekler.
          </p>
        </div>
      </div>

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
                value={settings.inviteCodeDeney}
                onChange={(e) =>
                  handleSaveSettings({ inviteCodeDeney: e.target.value.toUpperCase() })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kontrol Grubu Davet Kodu</label>
              <input
                type="text"
                value={settings.inviteCodeKontrol}
                onChange={(e) =>
                  handleSaveSettings({ inviteCodeKontrol: e.target.value.toUpperCase() })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> Modül Erişim Anahtarları
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LOCK_LABELS.map((item) => {
                const isOpen = settings.moduleLocks?.[item.key] !== false;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      handleSaveSettings({
                        moduleLocks: { [item.key]: !isOpen },
                      })
                    }
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition ${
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
              onClick={() =>
                handleSaveSettings({
                  unlockControlAfterPostTest: !settings.unlockControlAfterPostTest,
                })
              }
              className={`w-full mt-2 flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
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
            <span className="text-[11px] text-slate-600">4 manipülatif karttaki doğru fren oranı</span>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4">
            <span className="text-xs font-bold text-glare-amber block">
              Ortalama Yanlış Alarm (Dijital Paranoya)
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

        {/* Öğrenci Bazlı Sade Sonuç Tablosu */}
        <div className="overflow-x-auto">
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
                      {log.feed_true_positive ?? 0} / {log.feed_total_manipulative || 4}
                    </td>
                    <td className="py-3 px-4 font-mono text-amber-700 font-semibold">
                      {log.feed_false_positive ?? 0} / {log.feed_total_real || 2}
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
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
            <FileSpreadsheet className="w-4 h-4" />
            SPSS / Jamovi / Excel Uyumlu UTF-8 BOM Dışa Aktarım
          </span>
          <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
            6 Ayrı Bilimsel Veri Seti ve Tam JSON Yedekleme
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => exportPrePostCsv(students, assessments)}
            className="text-left rounded-2xl border border-slate-200 hover:border-shield-blue hover:bg-blue-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-shield-blue" />
            <span className="font-mono text-xs font-bold text-slate-900 block">on_son_test_verileri.csv</span>
            <span className="text-xs text-slate-600 block">10+10 madde, 100 puan, 5 boyut ve tepki süresi (ms)</span>
          </button>

          <button
            type="button"
            onClick={() => exportLikertCsv(students, assessments, interactions)}
            className="text-left rounded-2xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-rose-600" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreceli_yoksunluk_likert.csv</span>
            <span className="text-xs text-slate-600 block">8 madde (M7–M8 ters çevrilmiş) ve 8–40 toplam puan</span>
          </button>

          <button
            type="button"
            onClick={() => exportInteractionsCsv(interactions)}
            className="text-left rounded-2xl border border-slate-200 hover:border-immune-teal hover:bg-teal-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-immune-teal" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul_1_4_etkilesim_loglari.csv</span>
            <span className="text-xs text-slate-600 block">Büyüteç, Üçlü Perde, 3S ve Kazı-Kazan envy_delta</span>
          </button>

          <button
            type="button"
            onClick={() => exportPixelMemoryCsv(students, interactions)}
            className="text-left rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-glare-amber" />
            <span className="font-mono text-xs font-bold text-slate-900 block">piksel_sifat_ve_sahte_bellek.csv</span>
            <span className="text-xs text-slate-600 block">Modül 2 ışık çerçevesi, önyargılı sıfat ve sahte bellek</span>
          </button>

          <button
            type="button"
            onClick={() => exportDeprivationScratchCsv(students, interactions)}
            className="text-left rounded-2xl border border-rose-300 bg-rose-50/40 hover:border-rose-500 hover:bg-rose-50 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-rose-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreli_yoksunluk_kazi_kazan.csv</span>
            <span className="text-xs text-slate-600 block">Modül 4 kazıma öncesi/sonrası yoksunluk düşüşü ve mutfak hilesi</span>
          </button>

          <button
            type="button"
            onClick={() => exportDrivingEthicsCsv(students, drivingLogs)}
            className="text-left rounded-2xl border border-emerald-300 bg-emerald-50/40 hover:border-emerald-500 hover:bg-emerald-50 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-emerald-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul5_direksiyon_ve_etik.csv</span>
            <span className="text-xs text-slate-600 block">Doğru tespit, yanlış alarm, etik puan ve filtre kullanımı</span>
          </button>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportJsonBackup}
            className="inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-4 py-2.5 text-xs font-bold hover:bg-slate-800 transition"
          >
            <Download className="w-4 h-4" />
            Yerel JSON Yedek İndir
          </button>

          <label className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 cursor-pointer hover:bg-slate-50 transition">
            <Upload className="w-4 h-4" />
            Yerel JSON Yedek Yükle
            <input
              type="file"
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
