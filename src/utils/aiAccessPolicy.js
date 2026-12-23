// Ölçüm ve sınav rotalarında Sokratik AI Rehber erişim politikası (ER-06)

export const AI_BLOCKED_ROUTES = ['/modul-0', '/on-test', '/son-test', '/modul-5'];
export const AI_ALLOWED_TRAINING_ROUTES = ['/modul-1', '/modul-2', '/modul-3', '/modul-4'];
export const MEASUREMENT_AI_LOCK_KEY = 'de101_measurement_ai_lock_v1';

function normalizePathname(pathname = '') {
  const cleaned = String(pathname || '').trim().toLowerCase().replace(/\/+$/, '');
  return cleaned || '/';
}

export function isAiGuideBlockedRoute(pathname = '') {
  const normalized = normalizePathname(pathname);
  return AI_BLOCKED_ROUTES.includes(normalized);
}

export function setActiveMeasurementAiLock(pathname = '') {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  const normalized = normalizePathname(pathname);
  if (!AI_BLOCKED_ROUTES.includes(normalized)) return;
  try {
    window.sessionStorage.setItem(MEASUREMENT_AI_LOCK_KEY, normalized);
  } catch {
    // Depolama erişilemiyorsa sessiz geç
  }
}

export function clearActiveMeasurementAiLock() {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    window.sessionStorage.removeItem(MEASUREMENT_AI_LOCK_KEY);
  } catch {
    // Depolama erişilemiyorsa sessiz geç
  }
}

export function getActiveMeasurementAiLock() {
  if (typeof window === 'undefined' || !window.sessionStorage) return '';
  try {
    const val = normalizePathname(window.sessionStorage.getItem(MEASUREMENT_AI_LOCK_KEY) || '');
    return AI_BLOCKED_ROUTES.includes(val) ? val : '';
  } catch {
    return '';
  }
}

export function isAiGuideBlocked({ pathname = '', activeLockRoute = '', role = null } = {}) {
  const normPath = normalizePathname(pathname);
  const normLock = normalizePathname(activeLockRoute);
  const routeBlocked = AI_BLOCKED_ROUTES.includes(normPath);
  const lockBlocked = role !== 'admin' && AI_BLOCKED_ROUTES.includes(normLock);

  if (routeBlocked || lockBlocked) {
    const sourceRoute = routeBlocked ? normPath : normLock;
    return {
      blocked: true,
      route: sourceRoute,
      reason:
        'Ölçme ve değerlendirme güvenliği gereği Ön Test (/modul-0, /on-test), Son Test (/son-test) ve Modül 5 sınavı (/modul-5) sırasında Sokratik AI Rehber erişimi kapalıdır. Rehber, M1–M4 eğitim modüllerinde açıktır.',
    };
  }

  return {
    blocked: false,
    route: '',
    reason: '',
  };
}
