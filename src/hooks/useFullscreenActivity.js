import { useCallback, useEffect, useRef, useState } from 'react';

function checkIsPortraitMobile() {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth && Math.min(window.innerWidth, window.innerHeight) < 640;
}

/**
 * Etkinlik sahneleri için Tam Ekran + Mobil Yatay Kilit (Android) ve iOS uyumlu
 * uygulama içi tam ekran durum yönetimi.
 */
export function useFullscreenActivity({ lockLandscape = true, active = true } = {}) {
  const containerRef = useRef(null);
  const enteredNativeRef = useRef(false);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPortraitMobile, setIsPortraitMobile] = useState(checkIsPortraitMobile);
  const [portraitDismissed, setPortraitDismissed] = useState(false);

  const unlockOrientation = useCallback(() => {
    try {
      window.screen?.orientation?.unlock?.();
    } catch {
      // Desteklemeyen tarayıcılarda sessizce geç
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    unlockOrientation();
    enteredNativeRef.current = false;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } catch {
        // Yoksay
      }
    }
    setIsFullscreen(false);
  }, [unlockOrientation]);

  const enterFullscreen = useCallback(async () => {
    setPortraitDismissed(false);
    setIsFullscreen(true);

    const el = containerRef.current;
    const req = el?.requestFullscreen || el?.webkitRequestFullscreen;
    if (el && req) {
      try {
        await req.call(el);
        enteredNativeRef.current = true;
        if (lockLandscape && window.screen?.orientation?.lock) {
          try {
            await window.screen.orientation.lock('landscape');
          } catch {
            // Masaüstü ve bazı mobil tarayıcılar orientation lock'u desteklemez
          }
        }
      } catch {
        // iOS Safari vb. ortamlarda uygulama içi tam ekran katmanı açık kalır
        enteredNativeRef.current = false;
      }
    }
  }, [lockLandscape]);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  }, [isFullscreen, enterFullscreen, exitFullscreen]);

  const dismissPortraitHint = useCallback(() => {
    setPortraitDismissed(true);
  }, []);

  // Etkinlik pasifleştiğinde (ör. sınav sonucu veya Likert aşaması) tam ekrandan çık
  useEffect(() => {
    if (!active && isFullscreen) {
      exitFullscreen();
    }
  }, [active, isFullscreen, exitFullscreen]);

  // Ekran yönü ve boyut değişimlerini takip et
  useEffect(() => {
    const updateOrientation = () => {
      const nextPortrait = checkIsPortraitMobile();
      setIsPortraitMobile(nextPortrait);
      if (!nextPortrait) {
        setPortraitDismissed(false);
      }
    };
    window.addEventListener('resize', updateOrientation);
    window.addEventListener('orientationchange', updateOrientation);
    return () => {
      window.removeEventListener('resize', updateOrientation);
      window.removeEventListener('orientationchange', updateOrientation);
    };
  }, []);

  // Tarayıcı native fullscreen'den çıkılırsa (ör. Android geri tuşu) state'i senkronize et
  useEffect(() => {
    const handleFsChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl && enteredNativeRef.current) {
        enteredNativeRef.current = false;
        unlockOrientation();
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, [unlockOrientation]);

  // ESC tuşu ile çıkış
  useEffect(() => {
    if (!isFullscreen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        exitFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, exitFullscreen]);

  // Gövde kaydırmasını kilitle ve useScrollTopOnChange için işaretle
  useEffect(() => {
    if (isFullscreen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.dataset.activityFullscreen = 'true';
      return () => {
        document.body.style.overflow = prevOverflow;
        delete document.documentElement.dataset.activityFullscreen;
      };
    }
    delete document.documentElement.dataset.activityFullscreen;
    return undefined;
  }, [isFullscreen]);

  // Bileşen unmount olduğunda native fullscreen ve orientation kilidini temizle
  useEffect(() => {
    return () => {
      unlockOrientation();
      delete document.documentElement.dataset.activityFullscreen;
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl && enteredNativeRef.current) {
        try {
          if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          }
        } catch {
          // Yoksay
        }
      }
    };
  }, [unlockOrientation]);

  return {
    containerRef,
    isFullscreen,
    isPortraitMobile,
    portraitDismissed,
    dismissPortraitHint,
    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  };
}
