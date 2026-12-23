// Saf modül erişim/kilit çözümleyici (React bağımsız, birim test edilebilir)

export const DEFAULT_MODULE_LOCKS = {
  'modul-1': true,
  'modul-2': true,
  'modul-3': true,
  'modul-4': true,
  'modul-5': true,
  'son-test': false,
};

export function resolveModuleLockStatus({
  moduleId,
  role = 'guest',
  user = null,
  portalSettings = null,
  modules = [],
} = {}) {
  if (role === 'guest' || !user) {
    return {
      status: 'auth_required',
      unlocked: false,
      reason: 'Devam etmek için Dedektif Kodunla giriş yap.',
    };
  }

  if (role === 'jury_demo' || role === 'admin') {
    return {
      status: 'unlocked',
      unlocked: true,
      reason: 'Jüri Demo / Yönetici erişimiyle açık.',
    };
  }

  const locks = portalSettings?.moduleLocks || {};

  // AK-01 & AK-02: Hem deney hem kontrol grubu için Son Test yalnızca /admin "Son Test Penceresi" kilidiyle yönetilir.
  // Pencere açıldığında Ön Testini (modul-0) tamamlamış tüm öğrenciler (1000 XP veya Modül 5 şartı olmadan) erişebilir.
  if (moduleId === 'son-test') {
    const sonTestOpen = locks['son-test'] === true || locks.son_test === true;
    if (!sonTestOpen) {
      return {
        status: 'post_test_window_locked',
        unlocked: false,
        reason:
          'Son Test Penceresi henüz kapalıdır. Öğretmen/araştırmacı tarafından /admin panelinden açıldığında erişebilirsin.',
      };
    }
    const completedList = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
    const hasCompletedPreTest =
      completedList.includes('modul-0') || completedList.includes('son-test');
    if (!hasCompletedPreTest) {
      return {
        status: 'pretest_required',
        unlocked: false,
        reason: 'Son Teste başlamadan önce Ön Test (Modül 0) ölçümünü tamamlamalısın.',
      };
    }
    return {
      status: 'unlocked',
      unlocked: true,
      reason: 'Son Test Penceresi yönetici tarafından açıldığı için erişime açık.',
    };
  }

  if (moduleId !== 'modul-0' && locks[moduleId] === false) {
    return {
      status: 'admin_locked',
      unlocked: false,
      reason: 'Bu modül öğretmen/araştırmacı tarafından geçici olarak kilitlenmiştir.',
    };
  }

  if (role === 'kontrol') {
    if (moduleId === 'modul-0') {
      return {
        status: 'unlocked',
        unlocked: true,
        reason: 'Başlangıç ölçüm modülü açık.',
      };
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

  if (moduleId === 'modul-5') {
    const firstFourDone = ['modul-1', 'modul-2', 'modul-3', 'modul-4'].every((m) => completed.includes(m));
    const hasEnoughXp = (user?.xp || 0) >= 1000;
    if (
      (firstFourDone && hasEnoughXp) ||
      Boolean(user?.module5Unlocked || user?.module5_unlocked) ||
      completed.includes('modul-5')
    ) {
      return {
        status: 'unlocked',
        unlocked: true,
        reason: 'İlk 4 modül ve 1000 XP tamamlandığı için açık.',
      };
    }
    return {
      status: 'locked_xp_required',
      unlocked: false,
      reason: `Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonunu açmak için ilk 4 modülü tamamlayıp en az 1000 XP toplamalısın (Mevcut: ${user?.xp || 0} / 1000 XP).`,
    };
  }

  const mod = modules.find((m) => m.id === moduleId);
  if (!mod || !mod.prerequisite) {
    return {
      status: 'unlocked',
      unlocked: true,
      reason: 'Başlangıç modülü açık.',
    };
  }
  if (completed.includes(mod.prerequisite) || completed.includes(moduleId)) {
    return {
      status: 'unlocked',
      unlocked: true,
      reason: 'Önceki modül tamamlandığı için açık.',
    };
  }
  const prereqMod = modules.find((m) => m.id === mod.prerequisite);
  return {
    status: 'locked_sequence',
    unlocked: false,
    reason: `Bu görevi açmak için önce "${prereqMod?.shortTitle || mod.prerequisite}" modülünü tamamlamalısın.`,
  };
}
