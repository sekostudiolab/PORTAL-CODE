import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
  XCircle,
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
  getModuleInteractions,
  getPortalSettings,
  getVibeCards,
  importAllLocalDataJson,
  reviewVibeCard,
  updatePortalSettings,
} from '../services/dataAdapter';
import {
  exportInteractionsCsv,
  exportLikertCsv,
  exportPixelMemoryCsv,
  exportPrePostCsv,
} from '../services/csvExporter';
import { useAuth } from '../context/AuthContext';

const RUBRIC_CRITERIA = [
  { key: 'originality', label: 'Kurgu Özgünlüğü' },
  { key: 'visualTextFit', label: 'Görsel-Metin Uyumu' },
  { key: 'scientificAccuracy', label: 'Bilimsel Doğruluk' },
  { key: 'interactivity', label: 'Etkileşim Kalitesi' },
];

const LOCK_LABELS = [
  { key: 'modul-1', label: 'Modül 1 (Büyüteç)' },
  { key: 'modul-2', label: 'Modül 2 (Üçlü Perde)' },
  { key: 'modul-3', label: 'Modül 3 (3S Simülatör)' },
  { key: 'modul-4', label: 'Modül 4 (Kazı-Kazan)' },
  { key: 'modul-5', label: 'Modül 5 (Kalkan Atölyesi)' },
  { key: 'son-test', label: 'Son Test & Mezuniyet' },
];

function AdminContent() {
  const { refreshPortalSettings } = useAuth();

  const [students, setStudents] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [vibeCards, setVibeCards] = useState([]);
  const [settings, setSettings] = useState(() => getPortalSettings());
  const [rubricDrafts, setRubricDrafts] = useState({});
  const [notice, setNotice] = useState('');

  const loadAll = async () => {
    const [st, asm, inter, vc] = await Promise.all([
      getAllStudents(),
      getAssessmentResults(),
      getModuleInteractions(),
      getVibeCards(),
    ]);
    setStudents(st);
    setAssessments(asm);
    setInteractions(inter);
    setVibeCards(vc);
    setSettings(getPortalSettings());
  };

  useEffect(() => {
    loadAll();
  }, []);

  const deneyStudents = useMemo(() => students.filter((s) => s.group_type === 'deney'), [students]);
  const kontrolStudents = useMemo(() => students.filter((s) => s.group_type === 'kontrol'), [students]);
  const pendingCards = useMemo(() => vibeCards.filter((c) => c.status === 'pending'), [vibeCards]);
  const approvedCardsCount = useMemo(
    () => vibeCards.filter((c) => c.status === 'approved' || c.approved_for_showcase).length,
    [vibeCards]
  );

  // Deney vs Kontrol Ön Test / Son Test Karşılaştırma Grafiği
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

  const getDraftRubric = (cardId) =>
    rubricDrafts[cardId] || {
      originality: 4,
      visualTextFit: 4,
      scientificAccuracy: 4,
      interactivity: 3,
    };

  const handleRubricChange = (cardId, key, val) => {
    const current = getDraftRubric(cardId);
    setRubricDrafts((prev) => ({
      ...prev,
      [cardId]: { ...current, [key]: Number(val) },
    }));
  };

  const handleReview = async (cardId, status) => {
    const r = getDraftRubric(cardId);
    const total = r.originality + r.visualTextFit + r.scientificAccuracy + r.interactivity;
    await reviewVibeCard(cardId, {
      status,
      rubric: { ...r, total },
    });
    await loadAll();
    setNotice(
      status === 'approved'
        ? `Kart ${total}/16 rubrik puanıyla onaylandı ve Akran Vitrinine yayımlandı.`
        : 'Kart reddedildi.'
    );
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
            Araştırmacı & Danışman Veri Kontrol Paneli
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            Bilimsel Analiz, Rubrik Onayı ve SPSS/CSV Merkezi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Tüm veriler anonim Dedektif Kodu bazlıdır; Excel/SPSS uyumlu UTF-8 BOM dışa aktarımı destekler.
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
          <span className="mt-2 font-mono text-3xl font-extrabold text-slate-900 block">{deneyStudents.length}</span>
          <span className="text-xs text-slate-500">Aktif anonim dedektif</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-slate-600" /> Kontrol Grubu
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-slate-900 block">{kontrolStudents.length}</span>
          <span className="text-xs text-slate-500">Bekleme listeli grup</span>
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
            <Sparkles className="w-4 h-4 text-glare-amber" /> Vitrin / Bekleyen
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-glare-amber block">
            {approvedCardsCount} / {pendingCards.length}
          </span>
          <span className="text-xs text-slate-500">Onaylı / İnceleme bekleyen</span>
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

      {/* Modül 5 Onay Kuyruğu + 4 Boyutlu Analitik Rubrik Puanlayıcı */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
              Modül 5 Değerlendirme
            </span>
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Onay Kuyruğu ve 4 Boyutlu Analitik Rubrik Puanlayıcı ({pendingCards.length} Bekleyen)
            </h2>
          </div>
          <ShieldCheck className="w-6 h-6 text-immune-teal" />
        </div>

        {pendingCards.length === 0 ? (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-600">
            Şu anda onay bekleyen yeni öğrenci kartı bulunmuyor.
          </div>
        ) : (
          <div className="space-y-4">
            {pendingCards.map((card) => {
              const r = getDraftRubric(card.id);
              const total = r.originality + r.visualTextFit + r.scientificAccuracy + r.interactivity;
              return (
                <div
                  key={card.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                >
                  <div className="lg:col-span-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                        {card.detective_code}
                      </span>
                      <span className="text-xs font-bold text-shield-blue bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {card.card_type}
                      </span>
                      <span className="text-xs font-bold text-immune-teal bg-teal-50 px-2.5 py-0.5 rounded-full">
                        {card.values_tag}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900">{card.title}</h3>
                    <p className="text-xs text-slate-600">
                      <strong>Türkçe İstem:</strong> {card.prompt_used}
                    </p>
                    <p className="text-xs text-slate-800">
                      <strong>Soru:</strong> {card.question}
                    </p>
                    <p className="text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-xl p-2.5">
                      <strong>Kanıt Notu:</strong> {card.evidence_note}
                    </p>
                  </div>

                  <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 uppercase">4 Boyutlu Rubrik (1–4 Puan)</span>
                      <span className="font-mono text-sm font-extrabold text-shield-blue">Toplam: {total} / 16</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {RUBRIC_CRITERIA.map((cr) => (
                        <div key={cr.key} className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1">
                            <span>{cr.label}</span>
                            <span className="font-mono font-bold">{r[cr.key]}/4</span>
                          </div>
                          <div className="grid grid-cols-4 gap-1">
                            {[1, 2, 3, 4].map((scoreVal) => (
                              <button
                                key={scoreVal}
                                type="button"
                                onClick={() => handleRubricChange(card.id, cr.key, scoreVal)}
                                className={`py-1 rounded text-xs font-mono font-bold ${
                                  r[cr.key] === scoreVal
                                    ? 'bg-shield-blue text-white'
                                    : 'bg-white border border-slate-200 text-slate-600'
                                }`}
                              >
                                {scoreVal}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleReview(card.id, 'approved')}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-white py-2.5 text-xs font-bold hover:bg-emerald-700 transition"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Onayla & Vitrinde Yayınla
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReview(card.id, 'rejected')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 text-xs font-bold hover:bg-rose-100 transition"
                      >
                        <XCircle className="w-4 h-4" />
                        Reddet
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4 Ayrı UTF-8 BOM CSV Dışa Aktarım + Yerel JSON Yedek */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
            <FileSpreadsheet className="w-4 h-4" />
            SPSS / Jamovi / Excel Uyumlu UTF-8 BOM Dışa Aktarım
          </span>
          <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
            4 Ayrı Bilimsel Veri Seti ve Tam JSON Yedekleme
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => exportPrePostCsv(students, assessments)}
            className="text-left rounded-2xl border border-slate-200 hover:border-shield-blue hover:bg-blue-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-shield-blue" />
            <span className="font-mono text-xs font-bold text-slate-900 block">on_son_test_verileri.csv</span>
            <span className="text-xs text-slate-600 block">Ön/Son test puanları, alt boyutlar ve reaksiyon süreleri</span>
          </button>

          <button
            type="button"
            onClick={() => exportInteractionsCsv(interactions)}
            className="text-left rounded-2xl border border-slate-200 hover:border-immune-teal hover:bg-teal-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-immune-teal" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul_etkilesim_loglari.csv</span>
            <span className="text-xs text-slate-600 block">Büyüteç tıklamaları, 3S dondurma saniyeleri ve kazıma</span>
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
            onClick={() => exportLikertCsv(students, assessments, interactions)}
            className="text-left rounded-2xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 p-4 transition space-y-1.5"
          >
            <Download className="w-5 h-5 text-rose-600" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreceli_yoksunluk_likert.csv</span>
            <span className="text-xs text-slate-600 block">15 maddelik Likert ön/son ortalamaları ve envy_delta</span>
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
