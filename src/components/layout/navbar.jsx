import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Award, LogIn, LogOut, Menu, Shield, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  getCharacterDefenseLevel,
  getCharacterStageImage,
  normalizeAvatarGender,
} from '../../data/character-gear-data';

const NAV_LINKS = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/panel', label: 'Panel', mobileLabel: 'Yolculuk Paneli' },
  { to: '/egitim', label: 'Eğitim', mobileLabel: 'Eğitim Merkezi' },
  { to: '/proje', label: 'Proje', mobileLabel: 'Proje & İstem Günlüğü' },
  { to: '/veli-ogretmen', label: 'Veli & Öğretmen' },
  { to: '/etik', label: 'Etik & SSS' },
];

function NavbarCharacterAvatar({ gender, completedModules }) {
  const normalizedGender = normalizeAvatarGender(gender);
  const avatarSrc = getCharacterStageImage(normalizedGender, completedModules);
  const defenseLevel = getCharacterDefenseLevel(completedModules);
  const [failedSrc, setFailedSrc] = useState('');
  const showFallback = !avatarSrc || failedSrc === avatarSrc;

  return (
    <span
      className={`relative w-7 h-7 rounded-full overflow-hidden shrink-0 border-2 bg-lab-navy flex items-center justify-center ${
        defenseLevel > 0 ? 'border-immune-teal ring-2 ring-teal-400/30' : 'border-rose-400'
      }`}
      title={`Savunma Seviyesi ${defenseLevel}/5`}
    >
      {showFallback ? (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" fill="#0f172a" />
          {defenseLevel > 0 && (
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
          )}
          {/* Hair */}
          {normalizedGender === 'kiz' ? (
            <path d="M10 17 C10 8, 26 8, 26 17 L27 24 L9 24 Z" fill="#3b261d" />
          ) : (
            <path d="M11 14 C11 8, 25 8, 25 14 C23 11, 13 11, 11 14 Z" fill="#271914" />
          )}
          {/* Head */}
          <circle cx="18" cy="14.5" r="5.5" fill="#fde68a" />
          {/* Red school uniform */}
          <path d="M7 33 C8 23, 28 23, 29 33 Z" fill="#dc2626" />
          {/* White collar */}
          <path d="M14 23 L18 27 L22 23 Z" fill="#ffffff" />
          {/* Navy pants / lower accent */}
          <rect x="9" y="31.5" width="18" height="4.5" fill="#1e3a8a" />
          {/* Defense level shield dot */}
          {defenseLevel > 0 && <circle cx="28.5" cy="8.5" r="3" fill="#2dd4bf" stroke="#0f172a" strokeWidth="1" />}
        </svg>
      ) : (
        <img
          src={avatarSrc}
          alt={normalizedGender === 'erkek' ? 'Erkek Dedektif Avatarı' : 'Kız Dedektif Avatarı'}
          onError={() => setFailedSrc(avatarSrc)}
          className="w-full h-full object-cover object-top"
        />
      )}
    </span>
  );
}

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink sm:shrink-0 group min-h-[44px]">
          <div className="w-9 h-9 rounded-xl bg-lab-navy text-white flex items-center justify-center shadow-sm shrink-0 group-hover:bg-shield-blue transition">
            <Shield className="w-5 h-5 text-teal-400" />
          </div>
          <div className="min-w-0">
            <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-slate-900 block leading-none truncate sm:whitespace-nowrap">
              DİJİTAL EHLİYET 101
            </span>
            <span className="text-[11px] font-medium text-slate-500 block mt-0.5 truncate sm:whitespace-nowrap">
              Bilişsel Bağışıklık Laboratuvarı
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium whitespace-nowrap transition ${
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
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 pl-1.5 pr-3 py-1 min-h-[44px] hover:bg-slate-100 hover:border-teal-300 transition"
              >
                <NavbarCharacterAvatar
                  gender={user?.avatar_gender}
                  completedModules={user?.completed_modules}
                />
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 px-3 py-2 text-xs font-semibold whitespace-nowrap hover:bg-rose-100 transition"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 px-3 py-2 text-xs font-semibold whitespace-nowrap hover:bg-amber-100 transition"
              >
                <Award className="w-4 h-4 text-glare-amber" />
                Jüri Demo
              </button>
              <Link
                to="/giris"
                className="inline-flex items-center gap-1.5 rounded-xl bg-shield-blue text-white px-4 py-2 text-xs font-semibold whitespace-nowrap hover:bg-blue-800 transition shadow-sm"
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
              {item.mobileLabel || item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/panel"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between gap-2 px-3 py-2 min-h-[44px] rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 transition"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <NavbarCharacterAvatar
                      gender={user?.avatar_gender}
                      completedModules={user?.completed_modules}
                    />
                    <span className="font-mono text-xs font-bold text-slate-900 truncate">{user.detective_code}</span>
                  </span>
                  <span className="text-xs font-semibold text-immune-teal shrink-0">{user.xp || 0} XP</span>
                </Link>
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
