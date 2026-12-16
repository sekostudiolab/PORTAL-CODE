import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, Clock, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function DemoBanner() {
  const { role, idleWarning, dismissIdleWarning, logout } = useAuth();
  const navigate = useNavigate();

  const handleDemoLogout = () => {
    logout('manual');
    navigate('/');
  };

  return (
    <>
      {role === 'jury_demo' && (
        <div className="no-print bg-amber-500 text-slate-950 border-b border-amber-600/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 shrink-0" />
              <span>
                <strong>TÜBİTAK 2204-B Jüri Demo Modu Aktif:</strong> Tüm modüller, Göz Kamaşması Karnesi ve rozetler kilitsiz olarak incelenebilir.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/panel"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white px-3 py-2 min-h-[44px] sm:min-h-0 sm:py-1.5 text-xs font-semibold hover:bg-slate-800 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Yolculuk Paneli
              </Link>
              <button
                type="button"
                onClick={handleDemoLogout}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100/90 text-slate-900 px-3 py-2 min-h-[44px] sm:min-h-0 sm:py-1.5 text-xs font-semibold hover:bg-white transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Demo Çıkışı
              </button>
            </div>
          </div>
        </div>
      )}

      {idleWarning && (
        <div className="no-print bg-rose-600 text-white border-b border-rose-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              <span>24 dakikadır işlem yapmadın. Ortak bilgisayar güvenliği için 1 dakika içinde otomatik çıkış yapılacaktır.</span>
            </div>
            <button
              type="button"
              onClick={dismissIdleWarning}
              className="rounded-md bg-white text-rose-700 px-3 py-1 text-xs font-bold hover:bg-rose-50 transition"
            >
              Oturumu Sürdür
            </button>
          </div>
        </div>
      )}
    </>
  );
}
