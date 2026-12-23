import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  Lock,
  Send,
  ShieldAlert,
  Sparkles,
  Wand2,
} from 'lucide-react';
import AuthGuard from '../components/layout/auth-guard';
import { askSocraticGuide, getDailyAiQuota } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import { getActiveMeasurementAiLock, isAiGuideBlocked } from '../utils/aiAccessPolicy';

const AI_MODES = [
  {
    id: 'kavram',
    title: 'Kavram Kılavuzu',
    icon: BookOpen,
    description:
      'Algoritmik Göz Kamaşması, Bilişsel Sıkışma, Çifte Kalkan ve 3 Değer Filtresi gibi kavramları 11 yaş düzeyinde kolay örneklerle sor.',
    starters: [
      'Çifte Kalkan Modeli ve e-Devlet 15 yaş düzenlemesi nasıl birlikte çalışır?',
      '3 Değer Filtresi ve Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) ne demektir?',
      'Algoritmik Göz Kamaşması ile Bilişsel Sıkışma arasındaki fark nedir?',
    ],
  },
  {
    id: '3s_kocu',
    title: 'Şüpheli İçerik 3S Koçu',
    icon: ShieldAlert,
    description: 'Karşılaştığın şüpheli bir görsel veya kısa video başlığını yaz; hazır cevap yerine Sokratik 3S dedektif soruları al.',
    starters: [
      'Kısa bir videoda "Yarın okullar kapanıyor, hemen paylaş!" yazıyor, nasıl kontrol etmeliyim?',
      'Çok parlak bir doğa fotoğrafında gölgeler farklı yöne düşüyor gibi, neye bakayım?',
      'Herkes beğendi diye bir bilgi doğru sayılır mı?',
    ],
  },
  {
    id: 'etik_koc',
    title: '3 Değer Filtresi ve Dijital Direksiyon Koçu',
    icon: Wand2,
    description:
      'Dijital direksiyon kararlarında (gerçek–manipülasyon ayrımı) ve paylaşım, mahremiyet veya kıyaslama ikilemlerinde 3 Değer Filtresiyle kendi kararını bul.',
    starters: [
      'Arkadaşımın fotoğrafını yapay zekâyla komikleştirip grupta paylaşmak istiyorlar, ne yapmalıyım?',
      'Sınıf grubunda kaynaksız tatil söylentisi yayılıyor, 3 Değer Filtresini nasıl uygularım?',
      'Güvenilir bir habere yanlışlıkla "sahte" dememek için Dijital Direksiyonda nelere bakmalıyım?',
    ],
  },
];

function RehberAiContent() {
  const { user, role } = useAuth();
  const [activeLockRoute, setActiveLockRoute] = useState(() => getActiveMeasurementAiLock());

  useEffect(() => {
    setActiveLockRoute(getActiveMeasurementAiLock());
  }, []);
  const aiBlock = isAiGuideBlocked({
    pathname: '/rehber-ai',
    activeLockRoute,
    role,
  });
  const [activeMode, setActiveMode] = useState('kavram');
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [quota, setQuota] = useState(() => getDailyAiQuota(user.detective_code));
  const [lastEngine, setLastEngine] = useState('Sokratik Rehber Hazır');

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Merhaba Dedektif ${user.detective_code}! Ben Sokratik Bilişsel Rehberin. Sana doğrudan hazır cevap vermek yerine kanıtları kendi gözlerinle yakalaman için sorularla eşlik edeceğim. Yukarıdan bir mod seç veya sorunu yaz!`,
    },
  ]);

  const currentModeObj = AI_MODES.find((m) => m.id === activeMode) || AI_MODES[0];

  if (aiBlock.blocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-amber-300 p-8 text-center space-y-4 lab-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
            Ölçüm Güvenliği Aktif
          </span>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            Ölçme ve Sınav Sırasında Sokratik AI Rehber Kapalıdır
          </h1>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">{aiBlock.reason}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {aiBlock.route && (
              <Link
                to={aiBlock.route}
                className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-bold hover:bg-blue-800 transition"
              >
                Aktif Oturuma Dön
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

  const handleSend = async (textOverride = null) => {
    const content = (textOverride ?? input).trim();
    if (!content || busy || quota.remaining <= 0) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: content };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (textOverride === null) setInput('');
    setBusy(true);

    try {
      const res = await askSocraticGuide({
        message: content,
        mode: activeMode,
        detectiveCode: user.detective_code,
        history: nextHistory,
        role,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: res.reply,
        },
      ]);
      if (res.quota) setQuota(res.quota);
      setLastEngine(
        res.mode === 'gemini-2.5-flash'
          ? 'Akıllı Sokratik Rehber (Bulut)'
          : res.mode === 'quota-exceeded'
            ? 'Günlük Limit Doldu'
            : 'Türkçe Demo / Çevrimdışı Simülasyon'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Sabit KVKK Kişisel Veri Uyarısı */}
      <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
        <AlertTriangle className="w-5 h-5 text-glare-amber shrink-0 mt-0.5" />
        <div>
          <strong>KVKK ve Güvenlik Hatırlatması:</strong> Sohbette asla gerçek adını, soyadını, okul adını, telefon
          numaranı veya e-posta adresini yazma. Yalnızca anonim Dedektif Kodun (<code className="font-mono font-bold">{user.detective_code}</code>) ile güvenli soru sor.
        </div>
      </div>

      {/* Üst Başlık & Günlük 15 Mesaj Sayacı */}
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Bot className="w-4 h-4" />
            Sokratik Yapay Zekâ Bilişsel Rehberi
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">Dedektif Koçunla Düşün</h1>
          <p className="mt-1 text-xs text-slate-300">Motor Durumu: {lastEngine}</p>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/15 px-5 py-3 text-center shrink-0">
          <span className="text-[11px] uppercase tracking-wider text-teal-300 font-bold block">
            Günlük Mesaj Hakkı
          </span>
          <span className="font-mono text-2xl font-extrabold text-white">
            {quota.remaining} / {quota.limit}
          </span>
        </div>
      </div>

      {/* 3 Mod Sekmesi */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {AI_MODES.map((m) => {
          const Icon = m.icon;
          const active = activeMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveMode(m.id)}
              className={`text-left rounded-2xl border p-4 transition ${
                active
                  ? 'border-shield-blue bg-blue-50/70 shadow-sm'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-bold text-sm text-slate-900">
                <Icon className={`w-4 h-4 ${active ? 'text-shield-blue' : 'text-slate-500'}`} />
                {m.title}
              </div>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{m.description}</p>
            </button>
          );
        })}
      </div>

      {/* Sohbet Penceresi */}
      <div className="rounded-3xl bg-white border border-slate-200 lab-card-shadow overflow-hidden flex flex-col">
        <div className="p-5 sm:p-6 space-y-4 max-h-[420px] overflow-y-auto bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-shield-blue text-white rounded-br-sm'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-white border border-slate-200 px-4 py-2.5 text-xs text-slate-500">
                Sokratik Rehber düşünüyor...
              </div>
            </div>
          )}
        </div>

        {/* Hazır Başlangıç Soruları */}
        <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-white flex flex-wrap gap-2">
          {currentModeObj.starters.map((st) => (
            <button
              key={st}
              type="button"
              disabled={busy || quota.remaining <= 0}
              onClick={() => handleSend(st)}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-shield-blue px-3.5 py-2.5 min-h-[44px] text-xs font-medium text-slate-700 transition disabled:opacity-40 text-left"
            >
              <Sparkles className="w-3.5 h-3.5 text-immune-teal shrink-0" />
              {st}
            </button>
          ))}
        </div>

        {/* Mesaj Gönderme Formu */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 sm:p-4 border-t border-slate-200 bg-white flex items-center gap-2 sm:gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={busy || quota.remaining <= 0}
            placeholder={
              quota.remaining > 0
                ? `${currentModeObj.title} modunda sorunu yaz...`
                : 'Günlük 15 mesaj limitine ulaştın.'
            }
            className="min-w-0 flex-1 min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-shield-blue"
          />
          <button
            type="submit"
            disabled={busy || !input.trim() || quota.remaining <= 0}
            className="shrink-0 min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-lab-navy text-white px-4 sm:px-5 py-2.5 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
            Gönder
          </button>
        </form>
      </div>
    </div>
  );
}

export default function RehberAiPage() {
  return (
    <AuthGuard>
      <RehberAiContent />
    </AuthGuard>
  );
}
