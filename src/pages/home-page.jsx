import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  LogIn,
  Microscope,
  PauseCircle,
  SearchCheck,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  HOME_GLARE_CARD_SCENARIOS,
  MODULES,
  VALUES_PILLARS,
} from '../data/contentConfig';
import {
  DEFENSE_GEAR_CATALOG,
  STARTER_CHARACTERS,
  getDefenseGearForModule,
} from '../data/character-gear-data';
import SmartModuleImage from '../components/common/smart-module-image';
import { useAuth } from '../context/AuthContext';

const VALUE_ICONS = {
  Compass,
  PauseCircle,
  ShieldCheck,
  HeartHandshake,
  Microscope,
};

const GEAR_ACCENT_STYLES = {
  blue: 'bg-blue-50 text-shield-blue border-blue-200',
  teal: 'bg-teal-50 text-immune-teal border-teal-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

function StarterCharacterPreview({ character }) {
  const [failedSrc, setFailedSrc] = useState('');
  const showFallback = !character?.starterImage || failedSrc === character.starterImage;
  const isGirl = character?.id !== 'erkek';

  return (
    <div className="rounded-2xl bg-slate-900 text-white border border-slate-700/80 p-4 showcase-card-hover flex flex-col">
      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-teal-950 border border-slate-700">
        {showFallback ? (
          <svg
            viewBox="0 0 300 400"
            className="w-full h-full"
            role="img"
            aria-label={`${character.label} — ${character.subtitle}`}
          >
            <defs>
              <linearGradient id={`bg-${character.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor={isGirl ? '#134e4a' : '#1e3a8a'} />
              </linearGradient>
            </defs>
            <rect width="300" height="400" fill={`url(#bg-${character.id})`} />
            {/* Pedestal */}
            <ellipse
              cx="150"
              cy="356"
              rx="86"
              ry="16"
              fill="#2dd4bf"
              fillOpacity="0.18"
              stroke="#2dd4bf"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            {/* Hair */}
            {isGirl ? (
              <path d="M98 122 C98 58, 202 58, 202 122 L212 182 L88 182 Z" fill="#3b261d" />
            ) : (
              <path d="M104 114 C104 60, 196 60, 196 114 C180 94, 120 94, 104 114 Z" fill="#271914" />
            )}
            {/* Head */}
            <circle cx="150" cy="116" r="38" fill="#fde68a" />
            {/* Eyes & Friendly Smile */}
            <circle cx="136" cy="114" r="4" fill="#0f172a" />
            <circle cx="164" cy="114" r="4" fill="#0f172a" />
            <path d="M138 130 Q150 140 162 130" fill="none" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
            {/* Red School Uniform Top */}
            <path d="M94 174 Q150 156 206 174 L218 258 L82 258 Z" fill="#dc2626" />
            {/* White School Collar */}
            <path d="M128 164 L150 190 L172 164 L160 158 L150 172 L140 158 Z" fill="#ffffff" />
            {/* Arms (Red Uniform Sleeves) */}
            <path d="M94 176 L68 238 L86 244 L104 196 Z" fill="#b91c1c" />
            <path d="M206 176 L232 238 L214 244 L196 196 Z" fill="#b91c1c" />
            {/* Navy School Pants */}
            <rect x="104" y="258" width="40" height="88" rx="10" fill="#1e3a8a" />
            <rect x="156" y="258" width="40" height="88" rx="10" fill="#1e3a8a" />
            <rect x="104" y="254" width="92" height="16" rx="4" fill="#172554" />
            {/* Detective Emblem */}
            <circle cx="176" cy="204" r="10" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2" />
            <path d="M172 204 L175 207 L181 201" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <img
            src={character.starterImage}
            alt={`${character.label} — ${character.subtitle}`}
            onError={() => setFailedSrc(character.starterImage)}
            className="w-full h-full object-cover object-top"
          />
        )}
      </div>
      <div className="mt-3 space-y-1">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
            isGirl
              ? 'bg-rose-500/20 border-rose-300/40 text-rose-100'
              : 'bg-sky-500/20 border-sky-300/40 text-sky-100'
          }`}
        >
          Başlangıç Seviye 0
        </span>
        <h3 className="font-display font-bold text-sm text-white">{character.label}</h3>
        <p className="text-xs text-teal-300 font-medium">{character.subtitle}</p>
      </div>
    </div>
  );
}

function GearIconPreview({ item }) {
  const [failedSrc, setFailedSrc] = useState('');
  const showFallback = !item?.iconPath || failedSrc === item.iconPath;

  if (!showFallback) {
    return (
      <img
        src={item.iconPath}
        alt={item.title}
        onError={() => setFailedSrc(item.iconPath)}
        className="w-12 h-12 rounded-xl object-cover border border-slate-700 bg-lab-navy shrink-0"
      />
    );
  }

  return (
    <div className="w-12 h-12 rounded-xl bg-lab-navy border border-teal-400/35 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#0f172a" stroke="#2dd4bf" strokeOpacity="0.45" strokeWidth="1.5" />
        {item.id === 'dijital-gozluk' && (
          <g fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round">
            <rect x="8" y="18" width="13" height="10" rx="3" fill="#38bdf8" fillOpacity="0.2" />
            <rect x="27" y="18" width="13" height="10" rx="3" fill="#38bdf8" fillOpacity="0.2" />
            <line x1="21" y1="22" x2="27" y2="22" />
          </g>
        )}
        {item.id === 'holografik-kask' && (
          <g fill="none" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round">
            <path d="M12 27 C12 16, 36 16, 36 27" fill="#2dd4bf" fillOpacity="0.2" />
            <rect x="14" y="24" width="20" height="7" rx="3.5" fill="#38bdf8" fillOpacity="0.35" />
          </g>
        )}
        {item.id === 'dijital-kalkan' && (
          <g fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinejoin="round">
            <path d="M24 10 L36 15 V25 C36 32, 30 37, 24 39 C18 37, 12 32, 12 25 V15 Z" fill="#2dd4bf" fillOpacity="0.22" />
            <line x1="21" y1="20" x2="21" y2="28" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="27" y1="20" x2="27" y2="28" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
        {item.id === 'dijital-yelek' && (
          <g fill="none" stroke="#fb7185" strokeWidth="2.2" strokeLinejoin="round">
            <path d="M15 13 L20 13 L24 18 L28 13 L33 13 L36 22 L33 36 L15 36 L12 22 Z" fill="#14b8a6" fillOpacity="0.25" />
            <circle cx="24" cy="26" r="3" fill="#fde047" />
          </g>
        )}
        {item.id === 'ehliyet-aurasi' && (
          <g fill="none" stroke="#34d399" strokeWidth="2.2">
            <circle cx="24" cy="24" r="13" strokeDasharray="4 3" stroke="#fbbf24" />
            <circle cx="24" cy="24" r="8" fill="#34d399" fillOpacity="0.25" />
            <path d="M20 24 L23 27 L29 21" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function HomePage() {
  const { enterJuryDemo, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [guess, setGuess] = useState(null);
  const [curtainOpen, setCurtainOpen] = useState(false);

  const activeScenario = HOME_GLARE_CARD_SCENARIOS[scenarioIdx];
  const journeyStops = MODULES.filter((m) => m.order >= 1);

  const handleSelectScenario = (idx) => {
    setScenarioIdx(idx);
    setGuess(null);
    setCurtainOpen(false);
  };

  const handleJuryDemo = async () => {
    await enterJuryDemo();
    navigate('/panel');
  };

  return (
    <div className="space-y-16 pb-8">
      {/* 1. Hero Bölümü */}
      <section className="relative overflow-hidden bg-lab-navy text-white border-b border-slate-800">
        <div className="absolute inset-0 opacity-20 lab-grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 border border-teal-400/30 px-3.5 py-1.5 text-xs font-semibold text-teal-300">
                <ShieldCheck className="w-4 h-4" />
                TÜBİTAK 2204-B Değerler Eğitimi & Medya Okuryazarlığı Portalı
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">
                Çifte Kalkanla Güçlen:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-400">
                  15 Yaş Öncesi Dijital Ehliyet
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Türkiye’de <strong className="text-white">15 yaş altı çocukların sosyal medya hesabı açması yasaklanmış ve
                girişler e-Devlet kimlik doğrulamasına bağlanmıştır</strong>. Bu yasal düzenleme dışsal bir koruma
                kalkanı (1. Kalkan) sunarken; <strong className="text-teal-300">Dijital Ehliyet 101 portalı</strong>,
                ilgili kanunun çıkmasına yol açan dijital tehlikelere karşı öğrencinin zihnini ve değer sistemini
                içeriden güçlendiren önleyici bir eğitim kalkanı (2. Kalkan / Çifte Kalkan Modeli) olarak
                geliştirilmiştir.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {isAuthenticated ? (
                  <Link
                    to="/panel"
                    className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3 min-h-[44px] text-sm font-bold hover:bg-teal-600 transition shadow-lg shadow-teal-900/30"
                  >
                    Yolculuk Paneline Git
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/giris"
                      className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3 min-h-[44px] text-sm font-bold hover:bg-blue-600 transition shadow-lg shadow-blue-900/40"
                    >
                      <LogIn className="w-4 h-4" />
                      Anonim Dedektif Girişi / Kayıt
                    </Link>
                    <button
                      type="button"
                      onClick={handleJuryDemo}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 text-slate-950 px-5 py-3 min-h-[44px] text-sm font-bold hover:bg-amber-300 transition shadow-lg"
                    >
                      <Award className="w-4 h-4" />
                      TÜBİTAK Jüri Demo Modu
                    </button>
                  </>
                )}
                <Link
                  to="/egitim"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/70 text-slate-100 px-5 py-3 min-h-[44px] text-sm font-semibold hover:bg-slate-800 transition"
                >
                  Eğitim Merkezi
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 max-w-xl text-xs">
                <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-3">
                  <span className="font-mono text-teal-300 font-bold text-base block">%100 Anonim</span>
                  <span className="text-slate-400">Gerçek ad/e-posta yok</span>
                </div>
                <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-3">
                  <span className="font-mono text-sky-300 font-bold text-base block">6 Modül</span>
                  <span className="text-slate-400">Oyunlaştırılmış otopsi</span>
                </div>
                <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-3">
                  <span className="font-mono text-amber-300 font-bold text-base block">5 Rozet</span>
                  <span className="text-slate-400">Dijital Ehliyet sertifikası</span>
                </div>
              </div>
            </div>

            {/* 2. Mini Etkileşimli Algoritmik Göz Kamaşması Kartı */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white text-slate-900 p-5 sm:p-6 shadow-2xl border border-slate-200">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
                    <Eye className="w-4 h-4" />
                    Mini Otopsi Deneyi (30 Sn)
                  </span>
                  <div className="flex items-center gap-1">
                    {HOME_GLARE_CARD_SCENARIOS.map((sc, idx) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => handleSelectScenario(idx)}
                        className={`px-3 min-h-[44px] sm:min-h-[32px] rounded-lg text-xs font-bold transition ${
                          idx === scenarioIdx
                            ? 'bg-lab-navy text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        Vaka {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-0.5 text-xs font-semibold">
                    {activeScenario.badge}
                  </span>
                  <h2 className="mt-2 font-display font-bold text-base text-slate-900 leading-snug">
                    {activeScenario.headline}
                  </h2>

                  <div
                    className={`mt-3 rounded-xl border border-slate-200 bg-gradient-to-br ${activeScenario.visualTheme} p-4`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <Sparkles className="w-4 h-4 text-glare-amber" />
                      {activeScenario.sceneTitle}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeScenario.sceneDescription}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <p className="text-xs font-semibold text-slate-600">İlk izlenimin nedir? Önce tahminini seç:</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setGuess('gercek')}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          guess === 'gercek'
                            ? 'border-shield-blue bg-blue-50 text-shield-blue'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Gerçek bir kare görünüyor
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuess('algoritmik-goz-kamasmasi')}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          guess === 'algoritmik-goz-kamasmasi'
                            ? 'border-shield-blue bg-blue-50 text-shield-blue'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Düzenlenmiş veya kurgu olabilir
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurtainOpen((prev) => !prev)}
                    className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white px-4 py-2.5 text-sm font-bold hover:bg-slate-800 transition"
                  >
                    <SearchCheck className="w-4 h-4 text-teal-400" />
                    {curtainOpen ? 'Otopsi Perdesini Kapat' : 'Otopsi Perdesini Aç'}
                  </button>

                  {curtainOpen && (
                    <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                      {guess && (
                        <p className="text-xs font-bold text-shield-blue">
                          {guess === activeScenario.correctAnswer
                            ? 'Harika dedektif sezisi! Şüphe refleksin hemen çalıştı.'
                            : 'Tam da bu yüzden otopsi yapıyoruz! Parlak ilk izlenim beynimizi hızlıca etkileyebilir.'}
                        </p>
                      )}
                      <p className="text-xs text-slate-700 leading-relaxed">{activeScenario.trapReason}</p>
                      <div className="space-y-1.5 pt-1">
                        {activeScenario.clues.map((clue) => (
                          <div key={clue.title} className="rounded-lg bg-white border border-slate-200 p-2.5">
                            <span className="text-xs font-bold text-slate-900 block">{clue.title}</span>
                            <span className="text-xs text-slate-600">{clue.detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Hero Çifte Kalkan Görsel Sunum Şeridi */}
          <div className="mt-10 rounded-3xl bg-slate-900/80 border border-slate-700/80 p-4 sm:p-6 backdrop-blur-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-video w-full rounded-2xl overflow-hidden border border-teal-400/30 bg-slate-950 shadow-xl animate-defense-float motion-reduce:animate-none">
                  <SmartModuleImage
                    src="/media/showcase/hero-cifte-kalkan.jpg"
                    alt="Çifte Kalkan Dijital Medya Laboratuvarı Görsel Sunumu"
                    title="Çifte Kalkan Dijital Savunma Laboratuvarı"
                    subtitle="1. Kalkan (Yasal Koruma) + 2. Kalkan (Bilişsel ve Değer Kalkanı)"
                    badge="ÇİFTE KALKAN MODELİ"
                    variant="banner"
                    aspect="16/9"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 px-3 py-1 text-xs font-bold text-teal-300">
                  <Shield className="w-3.5 h-3.5" />
                  Bilişsel Bağışıklık & Değerler Eğitimi Sahnesi
                </span>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  Yasaklar Kapıyı Korur, Bilinçli Zihin Geleceği İnşa Eder
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Laboratuvarımızdaki her etkileşimli vaka, öğrencilerin hızlı dijital akışlarda durup kanıt aramasını ve
                  kendi savunma karakterini geliştirerek etik karar verme refleksi kazanmasını sağlar.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                    <span className="font-mono text-[11px] font-bold text-sky-300 block">1. KALKAN • DIŞSAL</span>
                    <span className="text-xs text-slate-200">15 yaş altı yasal koruma ve güvenli zaman penceresi</span>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                    <span className="font-mono text-[11px] font-bold text-teal-300 block">2. KALKAN • İÇSEL</span>
                    <span className="text-xs text-slate-200">5 modüllü medya otopsisi ve 3 Değer Filtresi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Çifte Kalkan Modeli Özeti */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
              Yasal Düzenleme + Bilişsel Eğitim Bütünleşmesi
            </span>
            <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              Çifte Kalkan Modeli Nasıl Çalışır?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Yasal koruma dışarıdan kapıyı güvene alır; değer temelli medya otopsisi eğitimi ise senin zihnini içeriden güçlendirir.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-5 showcase-card-hover">
              <span className="font-mono text-xs font-bold text-shield-blue">1. KALKAN • DIŞSAL YASAL KALKAN</span>
              <h3 className="mt-1 font-display font-bold text-lg text-slate-900">
                15 Yaş Altı Sosyal Medya Yasağı & e-Devlet Doğrulama
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                Türkiye’de yürürlüğe giren yasal düzenleme, 15 yaş altı çocukların sosyal medya hesabı açmasını e-Devlet
                kimlik doğrulaması ile engelleyerek algoritmik risklere karşı zaman kazandırır.
              </p>
            </div>
            <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-5 showcase-card-hover">
              <span className="font-mono text-xs font-bold text-immune-teal">2. KALKAN • İÇSEL BİLİŞSEL & DEĞER KALKANI</span>
              <h3 className="mt-1 font-display font-bold text-lg text-slate-900">
                Dijital Ehliyet 101 & 3 Değer Filtresi
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                Öğrenci 15 yaşına gelmeden önce güvenli laboratuvarda sentetik görselleri ve hızlı akış kancalarını çözer;
                <strong> Sevgi &amp; Saygı, Adalet &amp; Merhamet ve Sorumluluk &amp; Tasarruf</strong> filtreleriyle etik karar becerisi kazanır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2C. Karakterinle Geliş: Savaşsız Savunma Koleksiyonu */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-lab-navy to-slate-900 text-white border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-xs font-bold text-emerald-300">
                  <ShieldCheck className="w-4 h-4" />
                  Sadece Savunma • Şiddet/Silah Yok
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-400/30 px-3 py-1 text-xs font-semibold text-rose-200">
                  Kırmızı Okul Forması • Lacivert Pantolon
                </span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Karakterinle Geliş: Savaşsız Savunma Koleksiyonu
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Üyeliğini oluşturduğunda başlangıç karakterini seçersin. Her modülü başarıyla tamamladıkça
                karakter kartına tamamen algı koruması ve öz-denetim odaklı yeni bir dijital savunma eşyası eklenir.
              </p>
            </div>

            <Link
              to={isAuthenticated ? '/panel' : '/giris'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-immune-teal text-white px-5 py-3 min-h-[44px] text-xs sm:text-sm font-bold hover:bg-teal-600 transition shrink-0 shadow-lg shadow-teal-950/50"
            >
              {isAuthenticated ? 'Karakter Kartımı Aç' : 'Karakterini Seç ve Başla'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sol: Showcase Banner + Başlangıç Kız & Erkek Karakterleri */}
            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-lg">
                <SmartModuleImage
                  src="/media/showcase/showcase-savunma-gelisimi.jpg"
                  alt="Karakterinle Geliş — 5 Aşamalı Savunma Ekipmanı Gelişimi"
                  title="5 Aşamalı Dijital Savunma Gelişimi"
                  subtitle="Her modül sonunda yeni bir koruyucu ekipman karakterine eklenir"
                  badge="SAVUNMA KOLEKSİYONU"
                  variant="banner"
                  aspect="16/9"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <StarterCharacterPreview character={STARTER_CHARACTERS.kiz} />
                <StarterCharacterPreview character={STARTER_CHARACTERS.erkek} />
              </div>
            </div>

            {/* Sağ: 5 Modül Sonu Savunma Ekipmanı Adımları */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                  5 Modül • 5 Dijital Savunma Ekipmanı
                </span>
                <span className="font-mono text-xs text-slate-400">Seviye 0 → Seviye 5</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DEFENSE_GEAR_CATALOG.map((gear) => (
                  <div
                    key={gear.id}
                    className={`rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm showcase-card-hover ${
                      gear.order === 5 ? 'sm:col-span-2 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 border-teal-400/30' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <GearIconPreview item={gear} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-mono text-[11px] font-bold text-teal-300">
                            Modül {gear.order} Ödülü
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                            {gear.shortLabel}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display font-bold text-sm text-white leading-snug">
                          {gear.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed">{gear.defenseRole}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 5 Duraklı Yolculuk Haritası */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">Adım Adım Dedektif Eğitim Rotası</span>
            <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              5 Duraklı Bilişsel Bağışıklık Yolculuğu
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Ön Test ile başlangıç puanını gördükten sonra 5 etkileşimli laboratuvar durağını tamamlayıp kendi Dijital Ehliyet sertifikanı kazanırsın.
            </p>
          </div>
          <Link
            to="/on-test"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-50 text-shield-blue px-4 py-2.5 min-h-[44px] text-xs font-bold hover:bg-blue-100 transition shrink-0"
          >
            Başlangıç: Modül 0 Ön Test
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {journeyStops.map((stop) => {
            const gear = getDefenseGearForModule(stop.id);
            const pillColor = gear ? GEAR_ACCENT_STYLES[gear.accentColor] || GEAR_ACCENT_STYLES.teal : '';
            return (
              <Link
                key={stop.id}
                to={stop.route}
                className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-shield-blue showcase-card-hover transition flex flex-col justify-between min-h-[44px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-shield-blue">
                      Durak {stop.order}
                    </span>
                    <span className="font-mono text-xs font-bold text-immune-teal">+{stop.xpReward} XP</span>
                  </div>
                  <h3 className="mt-3 font-display font-bold text-base text-slate-900">
                    {stop.order === 5 ? 'Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu' : stop.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {stop.order === 5
                      ? 'Gerçek ile manipülasyonu karma akışta ayır ve 3 Değer Filtresiyle etik karar ver.'
                      : stop.description}
                  </p>
                  {gear && (
                    <div
                      className={`mt-3 inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold leading-tight ${pillColor}`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>+ {gear.title}</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between min-h-[44px] text-xs font-semibold text-shield-blue">
                  <span>{stop.duration}</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                    İncele <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Değerler Eğitimi Şeridi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-lab-navy to-blue-950 text-white p-6 sm:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
              <CheckCircle2 className="w-4 h-4" />
              Değerler Eğitimi & Türkiye Yüzyılı Maarif Modeli
            </span>
            <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl">
              Kanıt Aramak Bir Karakter Duruşudur
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Dijital Ehliyet 101 yalnızca görsel analiz öğretmez; her modülde dürüstlük, öz-denetim, sorumluluk ve empati değerlerini günlük ekran alışkanlıklarına dönüştürür.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VALUES_PILLARS.map((pillar) => {
              const Icon = VALUE_ICONS[pillar.icon] || ShieldCheck;
              return (
                <div
                  key={pillar.id}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm showcase-card-hover"
                >
                  <Icon className="w-6 h-6 text-teal-300" />
                  <h3 className="mt-3 font-display font-bold text-sm text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
