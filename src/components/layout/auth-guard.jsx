import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, Lock, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AuthGuard({ children, allowedRoles = null }) {
  const { isAuthenticated, loading, role, enterJuryDemo } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-full border-4 border-shield-blue border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-slate-600 font-medium">Dedektif oturumun kontrol ediliyor...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-xl mx-auto my-16 px-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center lab-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-shield-blue flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900">Dedektif Girişi Gerekli</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Bu laboratuvar alanını görmek için anonim Dedektif Kodunla giriş yapabilir ya da TÜBİTAK Jüri Demo
            Modu ile tüm ekranları tek tıkla inceleyebilirsin.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/giris"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-2.5 text-sm font-semibold hover:bg-blue-800 transition"
            >
              <LogIn className="w-4 h-4" />
              Giriş / Kayıt Merkezi
            </Link>
            <button
              type="button"
              onClick={async () => {
                await enterJuryDemo();
                navigate('/panel');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-100 text-amber-950 border border-amber-300 px-5 py-2.5 text-sm font-semibold hover:bg-amber-200 transition"
            >
              <Award className="w-4 h-4 text-glare-amber" />
              TÜBİTAK Jüri Demo
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return (
      <div className="max-w-xl mx-auto my-16 px-4">
        <div className="bg-white rounded-2xl border border-rose-200 p-8 text-center">
          <h2 className="font-display text-xl font-bold text-slate-900">Bu Alan Rolüne Açık Değil</h2>
          <p className="mt-2 text-sm text-slate-600">
            Mevcut rolün bu sayfa için yetkili değil. Yolculuk Paneline geri dönebilirsin.
          </p>
          <Link
            to="/panel"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-5 py-2.5 text-sm font-semibold"
          >
            Panele Dön
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
