import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  FileText,
  KeyRound,
  Lock,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { STARTER_CHARACTERS } from '../data/character-gear-data';
import StudentCharacterCard, { CharacterPortraitSvg } from '../components/common/student-character-card';

function StarterCharacterThumb({ starter }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [starter?.starterImage]);

  if (imgFailed || !starter?.starterImage) {
    return <CharacterPortraitSvg gender={starter.id} completedModules={[]} className="w-full h-full" />;
  }

  return (
    <img
      src={starter.starterImage}
      alt={`${starter.label} — ${starter.subtitle}`}
      onError={() => setImgFailed(true)}
      className="w-full h-full object-cover object-top"
    />
  );
}

export default function AuthPage() {
  const { register, login, enterJuryDemo, sessionNotice, clearSessionNotice } = useAuth();
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [tab, setTab] = useState('register');
  const [grade, setGrade] = useState(6);
  const [inviteCode, setInviteCode] = useState('DENEY2027');
  const [pin, setPin] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [avatarGender, setAvatarGender] = useState('kiz');
  const [voluntaryConsent, setVoluntaryConsent] = useState(false);
  const [parentConsent, setParentConsent] = useState(false);

  const [loginCode, setLoginCode] = useState('');
  const [loginPin, setLoginPin] = useState('');

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [createdCard, setCreatedCard] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    clearSessionNotice();

    if (pin !== pinConfirm) {
      setError('Girdiğin iki 4 haneli PIN kodu birbiriyle aynı değil.');
      return;
    }
    if (!voluntaryConsent || !parentConsent) {
      setError('Devam etmek için Gönüllü Katılım ve Veli Onam kutularını işaretlemelisin.');
      return;
    }

    setBusy(true);
    try {
      const student = await register({
        grade,
        inviteCode,
        pin,
        consentConfirmed: true,
        avatarGender,
      });
      setCreatedCard(student);
    } catch (err) {
      setError(err.message || 'Kayıt sırasında bir hata oluştu.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    clearSessionNotice();
    setBusy(true);
    try {
      await login({ detectiveCode: loginCode, pin: loginPin });
      navigate('/panel');
    } catch (err) {
      setError(err.message || 'Giriş yapılamadı.');
    } finally {
      setBusy(false);
    }
  };

  const handleQuickFill = (code, testPin) => {
    setTab('login');
    setLoginCode(code);
    setLoginPin(testPin);
    setError('');
  };

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { scale: 2, backgroundColor: '#ffffff' });
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${createdCard.detective_code}-dedektif-karti.png`;
    a.click();
  };

  const handleDownloadPdf = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a5' });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 8, 12, pdfWidth - 16, pdfHeight - 16);
    pdf.save(`${createdCard.detective_code}-dedektif-karti.pdf`);
  };

  const handleJuryDemo = async () => {
    await enterJuryDemo();
    navigate('/panel');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {sessionNotice && (
        <div className="mb-6 rounded-2xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-shield-blue flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{sessionNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lab-card-shadow">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-immune-teal">
            <Lock className="w-4 h-4" />
            %100 Anonim Kimlik Sistemi (KVKK Uyumlu)
          </div>
          <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Dedektif Giriş ve Kayıt Merkezi
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Adın, soyadın, e-postan veya fotoğrafın asla istenmez. Sadece anonim Dedektif Kodu ve 4 haneli PIN ile giriş yaparsın.
          </p>

          {!createdCard && (
            <div className="mt-6 grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
              <button
                type="button"
                onClick={() => {
                  setTab('register');
                  setError('');
                }}
                className={`py-2.5 rounded-lg text-sm font-bold transition inline-flex items-center justify-center gap-2 ${
                  tab === 'register' ? 'bg-white text-shield-blue shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Yeni Dedektif Kaydı
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('login');
                  setError('');
                }}
                className={`py-2.5 rounded-lg text-sm font-bold transition inline-flex items-center justify-center gap-2 ${
                  tab === 'login' ? 'bg-white text-shield-blue shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <KeyRound className="w-4 h-4" />
                Kodumla Giriş Yap
              </button>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {createdCard ? (
            <div className="mt-6 space-y-6">
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="text-sm text-emerald-900">
                  <strong>Dedektif Kodun Oluşturuldu!</strong> Kodunu kaybetmemek için aşağıdaki kartı PNG veya PDF
                  olarak indirip saklayabilirsin.
                </div>
              </div>

              <div
                ref={cardRef}
                className="rounded-2xl border-2 border-lab-navy bg-gradient-to-br from-lab-navy via-slate-900 to-blue-950 text-white p-6 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-teal-300 font-bold">
                      Dijital Ehliyet 101 • Anonim Kimlik Kartı
                    </span>
                    <h2 className="font-display font-extrabold text-xl mt-0.5">Bilişsel Bağışıklık Dedektifi</h2>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-teal-400" />
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-slate-400 block">Dedektif Kodun</span>
                    <span className="font-mono text-2xl font-extrabold text-amber-300">{createdCard.detective_code}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Sınıf Düzeyi</span>
                    <span className="font-bold text-white">{createdCard.grade}. Sınıf</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Araştırma Grubu</span>
                    <span className="font-bold text-teal-300 uppercase">
                      {createdCard.group_type === 'deney' ? 'Deney Grubu' : 'Kontrol Grubu'}
                    </span>
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-white/10 text-xs text-slate-300">
                  Bu kart hiçbir kişisel veri içermez. Oturuma yalnızca Dedektif Kodun ve seçtiğin 4 haneli PIN ile girersin.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
                >
                  <Download className="w-4 h-4" />
                  PNG Kimlik Kartı İndir
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
                >
                  <FileText className="w-4 h-4" />
                  PDF Kimlik Kartı İndir
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/panel')}
                  className="ml-auto inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-6 py-2.5 text-sm font-bold hover:bg-teal-700 transition"
                >
                  Yolculuk Paneline Başla
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <StudentCharacterCard student={createdCard} compact={true} />
            </div>
          ) : tab === 'register' ? (
            <form onSubmit={handleRegister} className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">1. Sınıfını Seç</label>
                <div className="grid grid-cols-3 gap-3">
                  {[6, 7, 8].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrade(g)}
                      className={`py-3 rounded-xl border font-display font-bold text-sm transition ${
                        grade === g
                          ? 'border-shield-blue bg-blue-50 text-shield-blue'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {g}. Sınıf
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="invite-code" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  2. Grup Davet Kodu
                </label>
                <input
                  id="invite-code"
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                  placeholder="DENEY2027 veya KONTROL2027"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-sm focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
                  required
                />
                <p className="mt-1 text-xs text-slate-500">
                  Test için: Deney grubu <code className="font-mono font-bold">DENEY2027</code>, Kontrol grubu{' '}
                  <code className="font-mono font-bold">KONTROL2027</code>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pin-input" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    3. 4 Haneli PIN Oluştur
                  </label>
                  <input
                    id="pin-input"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="Örn. 4829"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-sm tracking-widest focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="pin-confirm" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    PIN Tekrarı
                  </label>
                  <input
                    id="pin-confirm"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={pinConfirm}
                    onChange={(e) => setPinConfirm(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="Aynı 4 rakam"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-sm tracking-widest focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    4. Başlangıç Karakterini Seç
                  </label>
                  <span className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                    Kırmızı Okul Forması • Lacivert Pantolon
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.values(STARTER_CHARACTERS).map((starter) => {
                    const selected = avatarGender === starter.id;
                    return (
                      <button
                        key={starter.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setAvatarGender(starter.id)}
                        className={`text-left rounded-2xl border-2 p-3 transition flex items-center gap-3.5 min-h-[44px] ${
                          selected
                            ? starter.id === 'kiz'
                              ? 'border-rose-500 bg-rose-50/70 ring-2 ring-rose-200'
                              : 'border-shield-blue bg-blue-50/70 ring-2 ring-blue-200'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="w-16 aspect-[3/4] rounded-xl overflow-hidden bg-slate-900 border border-slate-300 shrink-0">
                          <StarterCharacterThumb starter={starter} />
                        </div>
                        <div className="min-w-0">
                          <span className="font-display font-bold text-sm text-slate-900 block">
                            {starter.label}
                          </span>
                          <span className="text-[11px] text-slate-600 block mt-0.5">
                            {starter.subtitle}
                          </span>
                          <span
                            className={`inline-block mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              selected
                                ? 'bg-slate-900 text-amber-300'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {selected ? 'Seçili Başlangıç' : 'Seçmek için tıkla'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={voluntaryConsent}
                    onChange={(e) => setVoluntaryConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-shield-blue"
                  />
                  <span>
                    Bu çalışmaya tamamen gönüllü olarak katılıyorum; istediğim zaman hiçbir sonuç kaybı olmadan
                    ayrılabileceğimi biliyorum.
                  </span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={parentConsent}
                    onChange={(e) => setParentConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-shield-blue"
                  />
                  <span>
                    Velim/yasal temsilcim bilgilendirildi ve anonim Dedektif Kodu ile katılımıma onay verdi.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-shield-blue text-white py-3 text-sm font-bold hover:bg-blue-800 transition disabled:opacity-60"
              >
                {busy ? 'Anonim Kod Üretiliyor...' : 'Anonim Dedektif Kodumu Oluştur'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-5">
              <div>
                <label htmlFor="login-code" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Dedektif Kodun
                </label>
                <input
                  id="login-code"
                  type="text"
                  value={loginCode}
                  onChange={(e) => setLoginCode(e.target.value.toUpperCase())}
                  placeholder="Örn. DK-D101"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-sm focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="login-pin" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  4 Haneli PIN Kodun
                </label>
                <input
                  id="login-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="••••"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-sm tracking-widest focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-shield-blue text-white py-3 text-sm font-bold hover:bg-blue-800 transition disabled:opacity-60"
              >
                {busy ? 'Giriş Yapılıyor...' : 'Laboratuvara Giriş Yap'}
              </button>
            </form>
          )}
        </div>

        {/* Sağ Kolon: Jüri Demo & Hazır Test Hesapları */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-6 lab-card-shadow">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-200/70 text-amber-950 px-3 py-1 text-xs font-bold">
              <Award className="w-4 h-4" />
              Değerlendirme & Sunum Kısayolu
            </div>
            <h2 className="mt-3 font-display font-extrabold text-xl text-slate-900">TÜBİTAK 2204-B Jüri Demo Modu</h2>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              Kayıt veya şifre beklemeden tek tıkla <code className="font-mono font-bold">DK-JURI</code> profiline geçiş
              yapın. Tüm modüller, Göz Kamaşması Karnesi grafiği ve rozet vitrini açık gelir.
            </p>
            <button
              type="button"
              onClick={handleJuryDemo}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 text-slate-950 py-3 text-sm font-bold hover:bg-amber-400 transition shadow-sm"
            >
              <Award className="w-4 h-4" />
              Tek Tıkla Jüri Demo Moduna Geç
            </button>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-3">
            <h3 className="font-display font-bold text-base text-slate-900">Hızlı Test Hesapları (Yerel Örnek Veri)</h3>
            <p className="text-xs text-slate-600">
              Aşağıdaki örnek anonim profillerden birine tıklayarak giriş formunu otomatik doldurabilirsin:
            </p>
            <div className="space-y-2">
              {[
                { code: 'DK-D101', pin: '1234', label: 'Deney Grubu Örnek (6. Sınıf • 750 XP)' },
                { code: 'DK-D102', pin: '1234', label: 'Deney Grubu Mezun (7. Sınıf • 1250 XP)' },
                { code: 'DK-K201', pin: '1234', label: 'Kontrol Grubu Örnek (6. Sınıf • Ön Test)' },
                { code: 'DK-A001', pin: '2204', label: 'Araştırmacı / Öğretmen Yönetici' },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleQuickFill(item.code, item.pin)}
                  className="w-full text-left rounded-xl border border-slate-200 hover:border-shield-blue hover:bg-blue-50/40 px-3.5 py-2.5 transition flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-shield-blue block">{item.code}</span>
                    <span className="text-xs text-slate-600">{item.label}</span>
                  </div>
                  <span className="font-mono text-[11px] bg-slate-100 text-slate-700 px-2 py-1 rounded">
                    PIN: {item.pin}
                  </span>
                </button>
              ))}
            </div>
            <div className="pt-2 text-xs text-slate-500">
              Kişisel verilerin korunması hakkında detaylı bilgi için{' '}
              <Link
                to="/etik"
                className="inline-flex items-center min-h-[36px] px-1.5 text-shield-blue font-semibold underline underline-offset-2"
              >
                Etik & KVKK sayfamızı
              </Link>{' '}
              inceleyebilirsin.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
