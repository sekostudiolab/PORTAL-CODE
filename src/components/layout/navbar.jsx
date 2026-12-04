import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Award, LogIn, LogOut, Menu, Shield, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/panel', label: 'Yolculuk Paneli' },
  { to: '/egitim', label: 'Eğitim Merkezi' },
  { to: '/proje', label: 'Proje & İstem Günlüğü' },
  { to: '/veli-ogretmen', label: 'Veli & Öğretmen' },
  { to: '/etik', label: 'Etik & SSS' },
];

export default function Navbar() {
  const { user, isAuthenticated, role, logout, enterJuryDemo } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleJuryDemo = async () => {
    await enterJuryDemo();
    setMobileOpen(false);
    navigate('/panel');
  };

  const handleLogout = () => {
    logout('manual');
    setMobileOpen(false);
    navigate('/');
  };

  const roleBadgeLabel =
    role === 'jury_demo'
      ? 'Jüri Demo'
      : role === 'admin'
        ? 'Yönetici'
        : role === 'kontrol'
          ? 'Kontrol'
          : 'Deney';

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group min-h-[44px]">
          <div className="w-9 h-9 rounded-xl bg-lab-navy text-white flex items-center justify-center shadow-sm group-hover:bg-shield-blue transition">
            <Shield className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-slate-900 block leading-none">
              DİJİTAL EHLİYET 101
            </span>
            <span className="text-[11px] font-medium text-slate-500 block mt-0.5">
              Bilişsel Bağışıklık Laboratuvarı
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-50 text-shield-blue font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          {isAuthenticated ? (
            <>
              <Link
                to="/panel"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 hover:bg-slate-100 transition"
              >
                <span className="font-mono text-xs font-bold text-lab-navy">{user.detective_code}</span>
                <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-blue-100 text-shield-blue">
                  {roleBadgeLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-immune-teal">
                  <Sparkles className="w-3.5 h-3.5" />
                  {user.xp || 0} XP
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 px-3 py-2 text-xs font-semibold hover:bg-rose-100 transition"
                title="Ortak bilgisayarda oturumunu güvenle kapat"
              >
                <LogOut className="w-4 h-4" />
                Güvenli Çıkış
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleJuryDemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 px-3 py-2 text-xs font-semibold hover:bg-amber-100 transition"
              >
                <Award className="w-4 h-4 text-glare-amber" />
                Jüri Demo
              </button>
              <Link
                to="/giris"
                className="inline-flex items-center gap-1.5 rounded-xl bg-shield-blue text-white px-4 py-2 text-xs font-semibold hover:bg-blue-800 transition shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                Dedektif Girişi / Kayıt
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Menüyü aç veya kapat"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-blue-50 text-shield-blue font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-mono text-xs font-bold text-slate-900">{user.detective_code}</span>
                  <span className="text-xs font-semibold text-immune-teal">{user.xp || 0} XP</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 text-white px-4 py-2.5 text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Güvenli Çıkış
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleJuryDemo}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-amber-100 text-amber-950 px-4 py-2.5 text-sm font-semibold"
                >
                  <Award className="w-4 h-4" />
                  TÜBİTAK Jüri Demo Modu
                </button>
                <Link
                  to="/giris"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-shield-blue text-white px-4 py-2.5 text-sm font-semibold"
                >
                  <LogIn className="w-4 h-4" />
                  Dedektif Girişi / Kayıt
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
