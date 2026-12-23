import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Lock, ShieldCheck, XCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: '1. Neden Dijital Ehliyet 101?',
    a: 'Trafiğe çıkmadan önce sürücü adaylarının trafik işaretlerini ve fren kurallarını öğrenmesi gibi, gençlerin de karmaşık dijital ekosisteme adım atmadan önce sentetik görselleri tanıma, bilişsel fren yapma ve değer süzgecinden geçirme becerisi kazanması gerekir.',
  },
  {
    q: '2. 15 yaş yasağı varken neden bu eğitim? (Çifte Kalkan)',
    a: 'Türkiye’de 15 yaş altı çocukların sosyal medya hesabı açması yasaklanmış ve girişler e-Devlet kimlik doğrulamasına bağlanmıştır (1. Dışsal Kalkan). Ancak çocuklar dolaylı ekran maruziyeti yaşamakta ve 15. yaşta "15 Yaş Uçurumu" ile karşılaşmaktadır. Dijital Ehliyet 101, öğrencinin zihnini ve değer sistemini içeriden güçlendiren önleyici bir 2. Kalkan (Çifte Kalkan Modeli) sunar.',
  },
  {
    q: '3. Gerçek adım kaydediliyor mu?',
    a: 'Hayır. Portalda ad, soyad, e-posta, telefon numarası, T.C. kimlik numarası, okul adı veya fotoğraf istenmez. Veriler portal içi kodlanmış/takma adlı (anonim Dedektif Kodlu, ör. DK-D106) veri kaydı olarak tutulur; kimlik eşleme anahtarı yalnızca danışmanda çevrimdışı saklanır.',
  },
  {
    q: '4. Katılım zorunlu mu?',
    a: 'Hayır. Araştırma ve eğitim uygulaması tamamen gönüllülük esasına dayanır; ayrıca 18 yaş altı tüm katılımcılar için imzalı Veli Onam Formu ve Öğrenci Gönüllü Katılım Formu alınır. İsteyen öğrenci hiçbir gerekçe göstermeden çalışmadan ayrılabilir.',
  },
  {
    q: '5. Kontrol grubu oyunlardan yararlanacak mı? (Telafi Eğitimi)',
    a: 'Evet. Bilimsel deney-kontrol karşılaştırması için 20 kontrol grubu öğrencisi başlangıçta Ön Testi ve süreç sonunda Son Testi tamamlar. Son Test hemen ardından bekleme listesi etik adaletiyle tüm etkileşimli modüller (telafi eğitimi) kontrol grubuna da açılır.',
  },
  {
    q: '6. Yapay Zekâ Bilişsel Rehberi cevapları söyler mi?',
    a: 'Hayır. Rehberimiz Sokratik yöntemle programlanmıştır ve yalnızca M1–M4 eğitim modüllerinde açıktır; ölçüm güvenliği gereği /modul-0, /on-test, /son-test ve /modul-5 rotalarında kapalıdır. Eğitim modüllerinde de doğru şıkkı söylemek yerine ışık/gölge yönü, 3S Protokolü ve 3 Değer Filtresi hakkında yönlendirici sorular sorar.',
  },
  {
    q: '7. Ortak okul bilgisayarında güvenlik nasıl sağlanır?',
    a: 'Ortak bilişim sınıfı bilgisayarlarında önceki öğrencinin oturumunun açık kalmaması için sistem 25 dakika hareketsizlik sonrasında otomatik çıkış yapar. Tüm veriler yalnızca ilgili Dedektif Kodu altında saklanır.',
  },
  {
    q: '8. Okul interneti (MEB Fatih ağı) filtresinde dış araçlar açılmazsa ders aksar mı?',
    a: 'Hayır. Tüm etkileşimli Web 2.0 tasarım araçları ve vaka görselleri sıfır dış bağımlılık ilkesiyle yerel SVG/Canvas sahnelerine ve 6 saniyelik otomatik çevrimdışı bilgi kartlarına sahiptir.',
  },
  {
    q: '9. Portalı kim geliştirdi?',
    a: 'Portal, proje ekibindeki 2 araştırmacı ortaokul öğrencisi tarafından danışman rehberliğinde Vibe Kodlama, etkileşimli Web 2.0 tasarım araçları ve Şeffaf İstem Günlüğü yöntemiyle geliştirilmiştir. Vibe Kodlama, araştırmadaki 40 öğrencinin yaptığı bir etkinlik değil; portalın geliştirme metodolojisidir.',
  },
  {
    q: '10. Başka öğretmen ve veliler bu portalı kullanabilir mi?',
    a: 'Evet. Eğitim Merkezi dersleri, 14 kavramlı 11 yaş sözlüğü, yazdırılabilir A5 cep kartları ve Veli/Öğretmen Rehberi tüm eğitim paydaşlarının ücretsiz incelemesine ve kullanımına açıktır.',
  },
];

export default function EthicsPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <section className="rounded-3xl bg-lab-navy text-white p-6 sm:p-10 space-y-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Lock className="w-4 h-4" />
            KVKK, Çocuk Gizliliği ve TÜBİTAK 2204-B Etik İlkeleri
          </div>
          <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl">
            Etik İlkeler, Gizlilik ve Sıkça Sorulan Sorular
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
            Türkiye’de 15 yaş altı çocukların sosyal medya hesabı açması yasaklanmış ve girişler e-Devlet kimlik
            doğrulamasına bağlanmıştır. Bu yasal düzenleme dışsal bir koruma kalkanı (1. Kalkan) sunarken; Dijital
            Ehliyet 101 portalı, ilgili kanunun çıkmasına yol açan dijital tehlikelere karşı öğrencinin zihnini ve değer
            sistemini içeriden güçlendiren önleyici bir eğitim kalkanı (2. Kalkan / Çifte Kalkan Modeli) olarak
            geliştirilmiştir.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs">
            <strong className="text-teal-300 block mb-1">Araştırma Örneklemi</strong>
            <span className="text-slate-200">40 Öğrenci (20 Deney + 20 Kontrol; 8 nitel görüşme)</span>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs">
            <strong className="text-amber-300 block mb-1">Resmî Kurum İzni</strong>
            <span className="text-slate-200">MEB Araştırma Uygulama İzni ile sınıf içi uygulama</span>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs">
            <strong className="text-sky-300 block mb-1">Gönüllü Onam Belgeleri</strong>
            <span className="text-slate-200">18 Yaş Altı İmzalı Veli Onam + Öğrenci Gönüllü Katılım Formu</span>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs">
            <strong className="text-emerald-300 block mb-1">KVKK &amp; Kodlanmış Veri Beyanı</strong>
            <span className="text-slate-200">
              Portal içi kodlanmış/takma adlı (anonim Dedektif Kodlu) veri kaydı; kimlik eşleme anahtarı yalnızca danışmanda çevrimdışı saklanır.
            </span>
          </div>
        </div>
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
            <li>• 12+12 Ön/Son test (4 boyut), 8 maddelik Likert ve Modül 1–5 etkileşim puanları</li>
            <li>• İmzalı veli onamı ve öğrenci gönüllü katılım onay bayrağı</li>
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
