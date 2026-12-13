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
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  HOME_GLARE_CARD_SCENARIOS,
  MODULES,
  VALUES_PILLARS,
} from '../data/contentConfig';
import { useAuth } from '../context/AuthContext';

const VALUE_ICONS = {
  Compass,
  PauseCircle,
  ShieldCheck,
  HeartHandshake,
  Microscope,
};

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
                    className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-3.5 text-sm font-bold hover:bg-teal-600 transition shadow-lg shadow-teal-900/30"
                  >
                    Yolculuk Paneline Git
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/giris"
                      className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-6 py-3.5 text-sm font-bold hover:bg-blue-600 transition shadow-lg shadow-blue-900/40"
                    >
                      <LogIn className="w-4 h-4" />
                      Anonim Dedektif Girişi / Kayıt
                    </Link>
                    <button
                      type="button"
                      onClick={handleJuryDemo}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 text-slate-950 px-5 py-3.5 text-sm font-bold hover:bg-amber-300 transition shadow-lg"
                    >
                      <Award className="w-4 h-4" />
                      TÜBİTAK Jüri Demo Modu
                    </button>
                  </>
                )}
                <Link
                  to="/egitim"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/70 text-slate-100 px-5 py-3.5 text-sm font-semibold hover:bg-slate-800 transition"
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
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          guess === 'gercek'
                            ? 'border-rose-500 bg-rose-50 text-rose-800'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Kesin Gerçek Görünüyor
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuess('algoritmik-goz-kamasmasi')}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          guess === 'algoritmik-goz-kamasmasi'
                            ? 'border-teal-600 bg-teal-50 text-teal-900'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        Algoritmik Göz Kamaşması Olabilir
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
            <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-5">
              <span className="font-mono text-xs font-bold text-shield-blue">1. KALKAN • DIŞSAL YASAL KALKAN</span>
              <h3 className="mt-1 font-display font-bold text-lg text-slate-900">
                15 Yaş Altı Sosyal Medya Yasağı & e-Devlet Doğrulama
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                Türkiye’de yürürlüğe giren yasal düzenleme, 15 yaş altı çocukların sosyal medya hesabı açmasını e-Devlet
                kimlik doğrulaması ile engelleyerek algoritmik risklere karşı zaman kazandırır.
              </p>
            </div>
            <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-5">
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
          {journeyStops.map((stop) => (
            <Link
              key={stop.id}
              to={stop.route}
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-shield-blue hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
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
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-shield-blue">
                <span>{stop.duration}</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                  İncele <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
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
                <div key={pillar.id} className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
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
