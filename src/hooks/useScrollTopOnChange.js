import { useEffect, useRef } from 'react';

/**
 * Bağımlılıklar her değiştiğinde (ilk açılış hariç) sayfayı otomatik olarak en üste kaydırır.
 */
export function useScrollTopOnChange(deps) {
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (document.documentElement.dataset.activityFullscreen === 'true') {
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    });

    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
