import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Lock, ShieldCheck, XCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: '1. Bu portala girerken neden adımı, soyadımı veya e-postamı yazmıyorum?',
    a: 'Çünkü 10–14 yaş arası öğrencilerin gizliliğini %100 korumak en önemli kuralımızdır. Gerçek kimlik bilgisi yerine sistem sana sadece DK-D106 gibi anonim bir Dedektif Kodu verir.',
  },
  {
    q: '2. "Algoritmik Göz Kamaşması" tam olarak ne demektir?',
    a: 'Bilgisayar yazılımlarının aşırı parlak, kusursuz ve büyüleyici görüntüler göstererek beynimizin "Acaba bu gerçek mi?" diye soru sormasını geçici olarak yavaşlatmasına denir.',
  },
  {
    q: '3. "Bilişsel Darbe" ve "Bilişsel Sıkışma" ne anlama gelir?',
    a: 'Kısa dikey video akışlarındaki ani ses, hızlı geçiş ve şok başlıkların beynimizin düşünme masasına bir anda yük bindirmesine Bilişsel Darbe; bu yük yüzünden doğruyu kontrol edemememize Bilişsel Sıkışma denir.',
  },
  {
    q: '4. "Çifte Kalkan Modeli" ve 15 yaş altı sosyal medya düzenlemesi nasıl birlikte çalışır?',
    a: 'Türkiye’de yürürlüğe giren 15 yaş altı sosyal medya hesabı açma yasağı ve e-Devlet kimlik doğrulaması çocuğumuzu dışarıdan koruyan 1. Kalkandır. Dijital Ehliyet 101 ise çocuğun 15 yaşına gelmeden önce sentetik medyayı tanımasını ve 3 Değer Filtresiyle karar vermesini sağlayan 2. İçsel Bilişsel Kalkandır.',
  },
  {
    q: '5. Kontrol grubundaki öğrenciler neden ilk başta Modül 1–5’i göremiyor?',
    a: 'Bilimsel araştırmada eğitim alan grup ile almayan grubun gelişimini adil biçimde karşılaştırabilmek için kontrol grubu önce Ön Testi tamamlar. Son test biter bitmez bekleme listesi adaletiyle tüm modüller kontrol grubuna da açılır.',
  },
  {
    q: '6. Dedektif Kodumu veya 4 haneli PIN’imi kaybedersem ne olur?',
    a: 'Kayıt olurken indirdiğin PNG/PDF Dedektif Kimlik Kartından kodunu tekrar görebilirsin. Anonimlik nedeniyle şifre sıfırlama e-postası gönderilmez; gerekirse öğretmeninden yeni kod alabilirsin.',
  },
  {
    q: '7. 25 dakika hareketsizlikte otomatik çıkış neden var?',
    a: 'Okul bilişim sınıflarında aynı bilgisayarı senden sonra başka bir arkadaşın kullanabilir. 25 dakika işlem yapmadığında sistem verilerini korumak için oturumunu otomatik kapatır.',
  },
  {
    q: '8. Okul internetinde (MEB Fatih ağı) dış içerikler yavaş açılırsa ders aksar mı?',
    a: 'Hayır. Etkileşimli Web 2.0 içerik yuvaları 6 saniye içinde açılmazsa otomatik olarak portalın içindeki çevrimdışı yerel bilgi kartlarına geçer.',
  },
  {
    q: '9. Araştırmadan istediğim zaman ayrılabilir miyim?',
    a: 'Evet. Katılım tamamen gönüllülük esasına dayanır. Hiçbir gerekçe göstermeden ve hiçbir ders notu kaybı yaşamadan istediğin an çalışmadan çekilebilirsin.',
  },
  {
    q: '10. Bilimsel veriler nasıl ve kimlerle paylaşılır?',
    a: 'Yalnızca anonim Dedektif Kodu bazlı test puanları ve modül etkileşim sayıları istatistiksel analiz için kullanılır. Hiçbir kişi, okul veya kimlik bilgisi raporlanmaz.',
  },
];

export default function EthicsPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <section className="rounded-3xl bg-lab-navy text-white p-6 sm:p-10">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
          <Lock className="w-4 h-4" />
          KVKK, Çocuk Gizliliği ve TÜBİTAK Etik İlkeleri
        </div>
        <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl">
          Etik İlkeler, Gizlilik ve Sıkça Sorulan Sorular
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Dijital Ehliyet 101, Türkiye’deki 15 yaş altı sosyal medya düzenlemesini tamamlayan Çifte Kalkan Modeli
          çerçevesinde "tasarımda mahremiyet" (privacy by design) ilkesiyle geliştirilmiştir; kişisel veri toplamaz.
        </p>
      </section>

      {/* Toplanan vs Toplanmayan Veriler */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-emerald-200 p-6 lab-card-shadow space-y-3">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Güvenle İşlenen Anonim Veriler
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>• Sistem tarafından üretilen anonim Dedektif Kodu (ör. DK-D104)</li>
            <li>• Sınıf düzeyi (6, 7 veya 8) ve grup bilgisi (Deney / Kontrol)</li>
            <li>• Ön test, son test ve modül etkileşim puanları (XP, rozetler)</li>
            <li>• Gönüllü katılım ve veli bilgilendirme onay bayrağı</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-rose-200 p-6 lab-card-shadow space-y-3">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-rose-900">
            <XCircle className="w-5 h-5 text-rose-600" />
            Asla İstenmeyen ve Toplanmayan Veriler
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>• Ad, soyad, T.C. kimlik numarası veya okul numarası</li>
            <li>• E-posta adresi, telefon numarası veya ev adresi</li>
            <li>• Profil fotoğrafı, kamera veya mikrofon kaydı</li>
            <li>• Kurum veya kişi kimliğini açık eden özel bilgiler</li>
          </ul>
        </div>
      </section>

      {/* 10 Maddelik SSS Akordeonu */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-shield-blue">
          <ShieldCheck className="w-4 h-4" />
          Öğrenci, Veli ve Jüri İçin
        </div>
        <h2 className="font-display font-extrabold text-2xl text-slate-900">
          10 Maddelik Sıkça Sorulan Sorular (SSS)
        </h2>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-shield-blue' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed bg-slate-50/70 border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
