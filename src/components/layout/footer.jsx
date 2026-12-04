import React from 'react';
import { Link } from 'react-router-dom';
import { Database, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Footer() {
  const { storageInfo } = useAuth();

  return (
    <footer className="no-print bg-lab-navy text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-display font-bold text-base">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              Dijital Ehliyet 101
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              TÜBİTAK 2204-B Ortaokul Öğrencileri Araştırma Projeleri Yarışması — Değerler Eğitimi / Medya Okuryazarlığı
              kapsamında 10–14 yaş öğrencilere Bilişsel Bağışıklık kazandırmak için geliştirilmiştir.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">Portal Bağlantıları</h3>
            <ul className="mt-3 grid grid-cols-2 gap-1 text-sm">
              <li>
                <Link to="/panel" className="inline-flex items-center min-h-[44px] py-2 hover:text-white transition">
                  Yolculuk Paneli
                </Link>
              </li>
              <li>
                <Link to="/egitim" className="inline-flex items-center min-h-[44px] py-2 hover:text-white transition">
                  Eğitim Merkezi
                </Link>
              </li>
              <li>
                <Link to="/proje" className="inline-flex items-center min-h-[44px] py-2 hover:text-white transition">
                  İstem Günlüğü
                </Link>
              </li>
              <li>
                <Link to="/veli-ogretmen" className="inline-flex items-center min-h-[44px] py-2 hover:text-white transition">
                  Veli & Öğretmen
                </Link>
              </li>
              <li>
                <Link to="/etik" className="inline-flex items-center min-h-[44px] py-2 hover:text-white transition">
                  Etik & KVKK
                </Link>
              </li>
              <li>
                <Link to="/giris" className="inline-flex items-center min-h-[44px] py-2 hover:text-white transition">
                  Anonim Giriş
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-3.5 text-xs">
              <div className="flex items-center gap-2 text-teal-300 font-semibold">
                <Lock className="w-4 h-4" />
                %100 Anonim ve KVKK Uyumlu
              </div>
              <p className="mt-1 text-slate-400">
                Gerçek ad, soyad, e-posta, telefon veya fotoğraf asla toplanmaz. Yalnızca Dedektif Kodu ve 4 haneli PIN kullanılır.
              </p>
            </div>
            <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-3.5 text-xs flex items-center gap-2.5">
              <Database className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <span className="text-slate-400 block">Veri Motoru Durumu:</span>
                <span className="text-white font-medium">{storageInfo.label}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>2027 Dijital Ehliyet 101 — Bilişsel Bağışıklık ve Medya Otopsisi Portalı</span>
          <span>25 dakika hareketsizlikte otomatik güvenli çıkış aktiftir.</span>
        </div>
      </div>
    </footer>
  );
}
