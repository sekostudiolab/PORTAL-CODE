import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { MODULES, RANKS } from '../data/contentConfig';
import {
  ensureSeeded,
  fetchPortalSettingsFromCloud,
  getPortalSettings,
  getStorageMode,
  getStudentByCode,
  loginStudent,
  registerStudent,
  updateStudentProgress,
} from '../services/dataAdapter';

const SESSION_KEY = 'de101_active_session_v1';
const IDLE_TIMEOUT_MS = 25 * 60 * 1000; // 25 dakika hareketsizlik otomatik çıkışı
const IDLE_WARNING_MS = 24 * 60 * 1000; // 24. dakikada uyarı

const AuthContext = createContext(null);

export function calculateRank(xp = 0) {
  let currentRank = RANKS[0];
  let nextRank = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i += 1) {
    if (xp >= RANKS[i].minXp) {
      currentRank = RANKS[i];
      nextRank = RANKS[i + 1] || null;
    }
  }
  const prevMin = currentRank.minXp;
  const nextMin = nextRank ? nextRank.minXp : currentRank.minXp;
  const progressPercent = nextRank
    ? Math.min(100, Math.max(0, Math.round(((xp - prevMin) / (nextMin - prevMin)) * 100)))
    : 100;
  return {
    currentRank,
    nextRank,
    progressPercent,
    xpToNext: nextRank ? Math.max(0, nextRank.minXp - xp) : 0,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionNotice, setSessionNotice] = useState('');
  const [idleWarning, setIdleWarning] = useState(false);
  const [storageInfo, setStorageInfo] = useState(() => getStorageMode());
  const [portalSettings, setPortalSettings] = useState(() => getPortalSettings());

  const refreshPortalSettings = useCallback(() => {
    setPortalSettings(getPortalSettings());
  }, []);

  const idleTimerRef = useRef(null);
  const warningTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
  }, []);

  const logout = useCallback(
    (reason = 'manual') => {
      clearTimers();
      window.sessionStorage.removeItem(SESSION_KEY);
      setUser(null);
      setIdleWarning(false);
      if (reason === 'idle_timeout') {
        setSessionNotice(
          'Ortak bilgisayar güvenliği için 25 dakika işlem yapılmadığı için oturumun otomatik olarak kapatıldı.'
        );
      } else if (reason === 'manual') {
        setSessionNotice('Güvenli çıkış tamamlandı. Verilerin koruma altında.');
      }
    },
    [clearTimers]
  );

  const resetIdleTimers = useCallback(() => {
    if (!user) return;
    clearTimers();
    setIdleWarning(false);

    warningTimerRef.current = setTimeout(() => {
      setIdleWarning(true);
    }, IDLE_WARNING_MS);

    idleTimerRef.current = setTimeout(() => {
      logout('idle_timeout');
    }, IDLE_TIMEOUT_MS);
  }, [user, clearTimers, logout]);

  // İlk açılışta tohumlama ve aktif sessionStorage oturumunu geri yükleme
  useEffect(() => {
    let mounted = true;
    async function bootstrap() {
      ensureSeeded();
      try {
        const cloudSettings = await fetchPortalSettingsFromCloud().catch(() => null);
        if (mounted && cloudSettings) {
          setPortalSettings(cloudSettings);
        }
        const raw = window.sessionStorage.getItem(SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.detective_code) {
            const fresh = await getStudentByCode(parsed.detective_code);
            if (mounted && fresh) {
              setUser(fresh);
            } else if (mounted) {
              setUser(parsed);
            }
          }
        }
      } catch {
        window.sessionStorage.removeItem(SESSION_KEY);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    bootstrap();

    const handleOnlineChange = () => setStorageInfo(getStorageMode());
    window.addEventListener('online', handleOnlineChange);
    window.addEventListener('offline', handleOnlineChange);
    return () => {
      mounted = false;
      window.removeEventListener('online', handleOnlineChange);
      window.removeEventListener('offline', handleOnlineChange);
    };
  }, []);

  // 25 dk hareketsizlik dinleyicisi
  useEffect(() => {
    if (!user) {
      clearTimers();
      return undefined;
    }

    resetIdleTimers();
    let lastReset = Date.now();
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    const onActivity = () => {
      const now = Date.now();
      if (now - lastReset > 5000) {
        lastReset = now;
        resetIdleTimers();
      }
    };

    events.forEach((evt) => window.addEventListener(evt, onActivity, { passive: true }));
    return () => {
      clearTimers();
      events.forEach((evt) => window.removeEventListener(evt, onActivity));
    };
  }, [user, resetIdleTimers, clearTimers]);

  const persistSessionUser = useCallback((student) => {
    setUser(student);
    setSessionNotice('');
    if (student) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(student));
    } else {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  }, []);

  const register = useCallback(
    async ({ grade, inviteCode, pin, consentConfirmed, avatarGender = 'kiz' }) => {
      const created = await registerStudent({
        grade,
        inviteCode,
        pin,
        consentConfirmed,
        avatarGender,
      });
      persistSessionUser(created);
      return created;
    },
    [persistSessionUser]
  );

  const login = useCallback(
    async ({ detectiveCode, pin }) => {
      const loggedIn = await loginStudent({ detectiveCode, pin });
      persistSessionUser(loggedIn);
      return loggedIn;
    },
    [persistSessionUser]
  );

  const enterJuryDemo = useCallback(async () => {
    const demoUser = await getStudentByCode('DK-JURI');
    if (demoUser) {
      persistSessionUser(demoUser);
      return demoUser;
    }
    const fallbackDemo = {
      detective_code: 'DK-JURI',
      role: 'jury_demo',
      grade: 7,
      group_type: 'demo',
      avatar_gender: 'kiz',
      consent_confirmed: true,
      xp: 1000,
      rank_title: calculateRank(1000).currentRank.title,
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4'],
      glare_profile: { gorselSuphe: 88, baglamKontrolu: 84, ucSaniyeFreni: 82, kanitUretimi: 76 },
      baseline_profile: { gorselSuphe: 34, baglamKontrolu: 30, ucSaniyeFreni: 28, kanitUretimi: 26 },
    };
    persistSessionUser(fallbackDemo);
    return fallbackDemo;
  }, [persistSessionUser]);

  const addXp = useCallback(
    async (amount) => {
      if (!user || !amount) return user;
      const newXp = Math.max(0, (user.xp || 0) + amount);
      const rankTitle = calculateRank(newXp).currentRank.title;
      const updated = await updateStudentProgress(user.detective_code, {
        xp: newXp,
        rank_title: rankTitle,
      });
      const nextUser = updated || { ...user, xp: newXp, rank_title: rankTitle };
      persistSessionUser(nextUser);
      return nextUser;
    },
    [user, persistSessionUser]
  );

  const awardBadge = useCallback(
    async (badgeId) => {
      if (!user || !badgeId) return user;
      const currentBadges = Array.isArray(user.badges) ? user.badges : [];
      if (currentBadges.includes(badgeId)) return user;
      const nextBadges = [...currentBadges, badgeId];
      const updated = await updateStudentProgress(user.detective_code, { badges: nextBadges });
      const nextUser = updated || { ...user, badges: nextBadges };
      persistSessionUser(nextUser);
      return nextUser;
    },
    [user, persistSessionUser]
  );

  const completeModule = useCallback(
    async (moduleId, xpReward = 100, badgeId = null, glarePatch = null, extraPatch = null) => {
      if (!user) return null;
      const completed = Array.isArray(user.completed_modules) ? user.completed_modules : [];
      const alreadyDone = completed.includes(moduleId);
      const nextCompleted = alreadyDone ? completed : [...completed, moduleId];
      const nextXp = alreadyDone ? user.xp || 0 : (user.xp || 0) + xpReward;
      const rankTitle = calculateRank(nextXp).currentRank.title;
      const currentBadges = Array.isArray(user.badges) ? user.badges : [];
      const nextBadges = badgeId && !currentBadges.includes(badgeId) ? [...currentBadges, badgeId] : currentBadges;
      const nextProfile = glarePatch ? { ...(user.glare_profile || {}), ...glarePatch } : user.glare_profile;

      const patchPayload = {
        completed_modules: nextCompleted,
        xp: nextXp,
        rank_title: rankTitle,
        badges: nextBadges,
        glare_profile: nextProfile,
        ...(extraPatch || {}),
      };

      const updated = await updateStudentProgress(user.detective_code, patchPayload);
      const nextUser = updated || {
        ...user,
        ...patchPayload,
      };
      persistSessionUser(nextUser);
      return nextUser;
    },
    [user, persistSessionUser]
  );

  const updateGlareProfile = useCallback(
    async (glarePatch) => {
      if (!user) return null;
      const nextProfile = { ...(user.glare_profile || {}), ...glarePatch };
      const updated = await updateStudentProgress(user.detective_code, { glare_profile: nextProfile });
      const nextUser = updated || { ...user, glare_profile: nextProfile };
      persistSessionUser(nextUser);
      return nextUser;
    },
    [user, persistSessionUser]
  );

  const updateAvatarGender = useCallback(
    async (gender) => {
      if (!user) return null;
      const normalizedGender = gender === 'erkek' ? 'erkek' : 'kiz';
      const updated = await updateStudentProgress(user.detective_code, {
        avatar_gender: normalizedGender,
      });
      const nextUser = { ...(updated || user), avatar_gender: normalizedGender };
      persistSessionUser(nextUser);
      return nextUser;
    },
    [user, persistSessionUser]
  );

  const role = user?.role || 'guest';

  const getModuleLockStatus = useCallback(
    (moduleId) => {
      if (role === 'guest') {
        return { status: 'auth_required', unlocked: false, reason: 'Devam etmek için Dedektif Kodunla giriş yap.' };
      }
      if (role === 'jury_demo' || role === 'admin') {
        return { status: 'unlocked', unlocked: true, reason: 'Jüri Demo / Yönetici erişimiyle açık.' };
      }

      const locks = portalSettings?.moduleLocks || {};
      if (moduleId !== 'modul-0' && locks[moduleId] === false) {
        return {
          status: 'admin_locked',
          unlocked: false,
          reason: 'Bu modül öğretmen/araştırmacı tarafından geçici olarak kilitlenmiştir.',
        };
      }

      if (role === 'kontrol') {
        if (moduleId === 'modul-0' || moduleId === 'son-test') {
          return { status: 'unlocked', unlocked: true, reason: 'Başlangıç ve Son Ölçüm modülü açık.' };
        }
        if (portalSettings?.unlockControlAfterPostTest) {
          if (moduleId === 'modul-5') {
            const completedList = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
            const firstFourDone = ['modul-1', 'modul-2', 'modul-3', 'modul-4'].every((m) => completedList.includes(m));
            if (!firstFourDone || (user?.xp || 0) < 1000) {
              return {
                status: 'locked_xp_required',
                unlocked: false,
                reason: `Dijital Direksiyon sınavı için ilk 4 modülü tamamlayıp 1000 XP toplamalısın (Mevcut: ${user?.xp || 0} / 1000 XP).`,
              };
            }
          }
          return {
            status: 'unlocked',
            unlocked: true,
            reason: 'Son Test sonrası bekleme listesi adaleti kapsamında erişim açıldı.',
          };
        }
        return {
          status: 'control_waitlist',
          unlocked: false,
          reason:
            'Kontrol grubu öğrencileri önce Ön Testi tamamlar; etkileşimli eğitim modülleri ve Modül 5 son test sonrasında bekleme listesi adaletiyle açılır.',
        };
      }
      const completed = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
      if (moduleId === 'son-test') {
        if (completed.includes('modul-5') || completed.includes('son-test')) {
          return { status: 'unlocked', unlocked: true, reason: 'Modül 5 tamamlandığı için Son Test ve Mezuniyet ölçümü açık.' };
        }
        return {
          status: 'locked_sequence',
          unlocked: false,
          reason: 'Son Test ekranını açmak için önce Modül 5 (Dijital Direksiyon Sınavı) görevini tamamlamalısın.',
        };
      }
      if (moduleId === 'modul-5') {
        const firstFourDone = ['modul-1', 'modul-2', 'modul-3', 'modul-4'].every((m) => completed.includes(m));
        const hasEnoughXp = (user?.xp || 0) >= 1000;
        if ((firstFourDone && hasEnoughXp) || Boolean(user?.module5Unlocked || user?.module5_unlocked) || completed.includes('modul-5')) {
          return { status: 'unlocked', unlocked: true, reason: 'İlk 4 modül ve 1000 XP tamamlandığı için açık.' };
        }
        return {
          status: 'locked_xp_required',
          unlocked: false,
          reason: `Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonunu açmak için ilk 4 modülü tamamlayıp en az 1000 XP toplamalısın (Mevcut: ${user?.xp || 0} / 1000 XP).`,
        };
      }
      const mod = MODULES.find((m) => m.id === moduleId);
      if (!mod || !mod.prerequisite) {
        return { status: 'unlocked', unlocked: true, reason: 'Başlangıç modülü açık.' };
      }
      if (completed.includes(mod.prerequisite) || completed.includes(moduleId)) {
        return { status: 'unlocked', unlocked: true, reason: 'Önceki modül tamamlandığı için açık.' };
      }
      const prereqMod = MODULES.find((m) => m.id === mod.prerequisite);
      return {
        status: 'locked_sequence',
        unlocked: false,
        reason: `Bu görevi açmak için önce "${prereqMod?.shortTitle || mod.prerequisite}" modülünü tamamlamalısın.`,
      };
    },
    [role, user, portalSettings]
  );

  const value = useMemo(
    () => ({
      user,
      role,
      loading,
      isAuthenticated: Boolean(user),
      sessionNotice,
      clearSessionNotice: () => setSessionNotice(''),
      idleWarning,
      dismissIdleWarning: resetIdleTimers,
      storageInfo,
      portalSettings,
      refreshPortalSettings,
      register,
      login,
      logout,
      enterJuryDemo,
      addXp,
      awardBadge,
      completeModule,
      updateGlareProfile,
      updateAvatarGender,
      getModuleLockStatus,
      rankInfo: calculateRank(user?.xp || 0),
    }),
    [
      user,
      role,
      loading,
      sessionNotice,
      idleWarning,
      resetIdleTimers,
      storageInfo,
      portalSettings,
      refreshPortalSettings,
      register,
      login,
      logout,
      enterJuryDemo,
      addXp,
      awardBadge,
      completeModule,
      updateGlareProfile,
      updateAvatarGender,
      getModuleLockStatus,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth yalnızca AuthProvider içinde kullanılabilir.');
  }
  return ctx;
}
