import React, { useEffect, useMemo, useState } from 'react';

function escXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const TONE_PALETTES = {
  history: {
    top: '#443527',
    bottom: '#9c8366',
    panel: '#2d2219',
    accent: '#fbbf24',
    text: '#fef3c7',
    badgeLabel: 'ARŞİV / SEPYA ÖNİZLEME',
  },
  nature: {
    top: '#0f766e',
    bottom: '#38bdf8',
    panel: '#064e3b',
    accent: '#34d399',
    text: '#ecfdf5',
    badgeLabel: 'DOĞA / COĞRAFYA ÖNİZLEME',
  },
  'warmup-natural': {
    top: '#1e3a8a',
    bottom: '#0ea5e9',
    panel: '#064e3b',
    accent: '#86efac',
    text: '#f0fdf4',
    badgeLabel: 'DOĞAL ABANT GÖLÜ',
  },
  'warmup-trap': {
    top: '#9d174d',
    bottom: '#f59e0b',
    panel: '#4c0519',
    accent: '#f472b6',
    text: '#fff1f2',
    badgeLabel: 'PARLAK TUZAK KARE',
  },
  cold: {
    top: '#090f1d',
    bottom: '#1e3a5f',
    panel: '#0f172a',
    accent: '#60a5fa',
    text: '#dbeafe',
    badgeLabel: 'SOĞUK / TEKİNSİZ IŞIK (A)',
  },
  neutral: {
    top: '#e2e8f0',
    bottom: '#cbd5e1',
    panel: '#475569',
    accent: '#0f766e',
    text: '#0f172a',
    badgeLabel: 'HAM GÜN IŞIĞI (C)',
  },
  warm: {
    top: '#78350f',
    bottom: '#f59e0b',
    panel: '#451a03',
    accent: '#fde047',
    text: '#fefce8',
    badgeLabel: 'SICAK / HALO IŞIĞI (B)',
  },
  staged: {
    top: '#4c1d95',
    bottom: '#d97706',
    panel: '#2e1065',
    accent: '#fde047',
    text: '#fef3c7',
    badgeLabel: 'ÜST KATMAN: KUSURSUZ VİTRİN',
  },
  real: {
    top: '#115e59',
    bottom: '#d97706',
    panel: '#064e3b',
    accent: '#a7f3d0',
    text: '#ecfdf5',
    badgeLabel: 'ALT KATMAN: SAMİMİ GERÇEKLİK',
  },
  reel: {
    top: '#0f172a',
    bottom: '#7f1d1d',
    panel: '#1e293b',
    accent: '#facc15',
    text: '#f8fafc',
    badgeLabel: 'DİKEY AKIŞ ÖNİZLEME',
  },
  banner: {
    top: '#0b1220',
    bottom: '#1d4ed8',
    panel: '#0f172a',
    accent: '#2dd4bf',
    text: '#f8fafc',
    badgeLabel: 'DİJİTAL EHLİYET 101 LABORATUVARI',
  },
  celebration: {
    top: '#064e3b',
    bottom: '#0d9488',
    panel: '#022c22',
    accent: '#fde047',
    text: '#ecfdf5',
    badgeLabel: 'GÖREV BAŞARIYLA TAMAMLANDI',
  },
  badge: {
    top: '#1e3a8a',
    bottom: '#0d9488',
    panel: '#0f172a',
    accent: '#facc15',
    text: '#ffffff',
    badgeLabel: 'RESMÎ BİLİŞSEL KALKAN ROZETİ',
  },
  'character-kiz': {
    top: '#0f172a',
    bottom: '#0f766e',
    panel: '#1e293b',
    accent: '#fb7185',
    text: '#f8fafc',
    badgeLabel: 'KIZ DEDEKTİF KARAKTER KARTI',
  },
  'character-erkek': {
    top: '#0f172a',
    bottom: '#1d4ed8',
    panel: '#1e293b',
    accent: '#38bdf8',
    text: '#f8fafc',
    badgeLabel: 'ERKEK DEDEKTİF KARAKTER KARTI',
  },
};

export function buildSmartPlaceholderSvg({
  title = 'Görsel Önizleme',
  subtitle = '',
  badge = '',
  variant = 'banner',
  tone = '',
  aspect = '16/9',
  targets = [],
} = {}) {
  const paletteKey = tone || variant;
  const pal = TONE_PALETTES[paletteKey] || TONE_PALETTES.banner;
  const isVertical = aspect === '9/16' || variant === 'reel';
  const isPortrait34 = aspect === '3/4';
  const w = isVertical || isPortrait34 ? 450 : 800;
  const h = isVertical ? 800 : isPortrait34 ? 600 : aspect === '16/10' ? 500 : aspect === '1/1' ? 450 : 450;
  const isNarrow = isVertical || isPortrait34;

  const isLight = paletteKey === 'neutral';
  const titleColor = isLight ? '#0f172a' : '#ffffff';
  const subColor = isLight ? '#334155' : pal.text;

  let extraScene = '';
  if (paletteKey === 'warmup-natural') {
    extraScene = `
      <path d="M0 ${h * 0.56} Q${w * 0.25} ${h * 0.44} ${w * 0.55} ${h * 0.54} T${w} ${h * 0.5} V${h} H0 Z" fill="#14532d" opacity="0.85"/>
      <rect y="${h * 0.64}" width="${w}" height="${h * 0.36}" fill="#0284c7" opacity="0.55"/>
      <circle cx="130" cy="95" r="34" fill="#fde68a" opacity="0.9"/>
    `;
  } else if (paletteKey === 'warmup-trap') {
    extraScene = `
      <circle cx="${w * 0.78}" cy="${h * 0.28}" r="52" fill="#facc15" opacity="0.9"/>
      <path d="M0 ${h * 0.58} Q${w * 0.3} ${h * 0.46} ${w * 0.62} ${h * 0.56} T${w} ${h * 0.52} V${h} H0 Z" fill="#1e293b" opacity="0.75"/>
      <rect y="${h * 0.64}" width="${w}" height="${h * 0.36}" fill="#fb7185" opacity="0.45"/>
      <circle cx="${w * 0.74}" cy="${h * 0.75}" r="18" fill="#f472b6" stroke="#ffffff" stroke-width="2"/>
      <circle cx="${w * 0.81}" cy="${h * 0.77}" r="15" fill="#f472b6" stroke="#ffffff" stroke-width="2"/>
      <line x1="${w * 0.52}" y1="${h * 0.8}" x2="${w * 0.72}" y2="${h * 0.34}" stroke="#fde047" stroke-width="2" stroke-dasharray="6 4" opacity="0.65"/>
    `;
  } else if (paletteKey === 'history' || paletteKey === 'nature') {
    extraScene = `
      <rect x="${w * 0.05}" y="${h * 0.14}" width="${w * 0.9}" height="${h * 0.72}" rx="18" fill="${pal.panel}" opacity="0.32" stroke="${pal.accent}" stroke-opacity="0.35" stroke-width="2"/>
    `;
  } else if (paletteKey === 'badge') {
    extraScene = `
      <circle cx="${w / 2}" cy="${h / 2 - 15}" r="118" fill="none" stroke="${pal.accent}" stroke-width="6" stroke-dasharray="10 6" opacity="0.85"/>
      <circle cx="${w / 2}" cy="${h / 2 - 15}" r="94" fill="${pal.panel}" opacity="0.7" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
    `;
  } else if (paletteKey === 'character-kiz' || paletteKey === 'character-erkek' || variant === 'character') {
    extraScene = `
      <ellipse cx="${w / 2}" cy="${Math.round(h * 0.84)}" rx="115" ry="22" fill="#2dd4bf" opacity="0.22" stroke="${pal.accent}" stroke-opacity="0.55" stroke-width="2"/>
      <circle cx="${w / 2}" cy="${Math.round(h * 0.34)}" r="46" fill="#fde68a" opacity="0.92"/>
      <path d="M${w / 2 - 54} ${Math.round(h * 0.45)} Q${w / 2} ${Math.round(h * 0.4)} ${w / 2 + 54} ${Math.round(h * 0.45)} L${w / 2 + 64} ${Math.round(h * 0.65)} L${w / 2 - 64} ${Math.round(h * 0.65)} Z" fill="#dc2626"/>
      <rect x="${w / 2 - 48}" y="${Math.round(h * 0.65)}" width="96" height="${Math.round(h * 0.16)}" rx="10" fill="#1e3a8a"/>
    `;
  }

  // Modül 1 SVG yer tutucu üzerinde kalibrasyon / vaka hedef bölgeleri için görsel işaretçiler
  const targetMarkers = Array.isArray(targets)
    ? targets
        .map((t, idx) => {
          const cx = Math.round(((t.x ?? 50) / 100) * w);
          const cy = Math.round(((t.y ?? 50) / 100) * h);
          return `
            <g>
              <circle cx="${cx}" cy="${cy}" r="30" fill="${pal.accent}" opacity="0.22" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5 4"/>
              <rect x="${Math.max(10, Math.min(w - 150, cx - 70))}" y="${Math.max(18, cy - 12)}" width="140" height="24" rx="8" fill="#0f172a" opacity="0.82"/>
              <text x="${Math.max(80, Math.min(w - 80, cx))}" y="${Math.max(34, cy + 4)}" font-family="sans-serif" font-size="11" font-weight="bold" fill="${pal.accent}" text-anchor="middle">${idx + 1}. Bölge İpucu</text>
            </g>
          `;
        })
        .join('')
    : '';

  const badgeText = escXml(badge || pal.badgeLabel);
  const titleText = escXml(title).slice(0, 56);
  const subText = escXml(subtitle).slice(0, 74);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="smGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${pal.top}"/>
          <stop offset="100%" stop-color="${pal.bottom}"/>
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#smGrad)"/>
      ${extraScene}
      <rect x="20" y="18" width="${Math.min(w - 40, Math.max(210, badgeText.length * 8 + 36))}" height="28" rx="8" fill="#0f172a" opacity="0.82"/>
      <text x="34" y="36" font-family="sans-serif" font-size="11" font-weight="bold" fill="${pal.accent}">${badgeText}</text>
      ${
        targets.length > 0
          ? `<text x="${w / 2}" y="${h - 46}" font-family="sans-serif" font-size="18" font-weight="bold" fill="${titleColor}" text-anchor="middle">${titleText}</text>
             <text x="${w / 2}" y="${h - 22}" font-family="sans-serif" font-size="12" fill="${subColor}" text-anchor="middle">2,5x Büyüteç ile 3 gizli bölgeyi incele ve tıkla</text>`
          : `<text x="${w / 2}" y="${Math.round(h * (isPortrait34 ? 0.9 : 0.48))}" font-family="sans-serif" font-size="${isNarrow ? 20 : 24}" font-weight="bold" fill="${titleColor}" text-anchor="middle">${titleText}</text>
             ${
               subText
                 ? `<text x="${w / 2}" y="${Math.round(h * (isPortrait34 ? 0.95 : 0.56))}" font-family="sans-serif" font-size="${isNarrow ? 12 : 14}" fill="${subColor}" text-anchor="middle">${subText}</text>`
                 : ''
             }`
      }
      ${targetMarkers}
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function SmartModuleImage({
  src = '',
  alt = '',
  title = '',
  subtitle = '',
  badge = '',
  variant = 'banner',
  tone = '',
  aspect = '16/9',
  targets = [],
  className = '',
  draggable = false,
  onResolvedSrc,
}) {
  const placeholderUrl = useMemo(
    () =>
      buildSmartPlaceholderSvg({
        title: title || alt,
        subtitle,
        badge,
        variant,
        tone,
        aspect,
        targets,
      }),
    [title, alt, subtitle, badge, variant, tone, aspect, targets]
  );

  const [failedSrc, setFailedSrc] = useState('');

  const useFallback = !src || failedSrc === src;
  const effectiveSrc = useFallback ? placeholderUrl : src;

  useEffect(() => {
    if (onResolvedSrc) {
      onResolvedSrc(effectiveSrc);
    }
  }, [effectiveSrc, onResolvedSrc]);

  return (
    <img
      src={effectiveSrc}
      alt={alt || title}
      draggable={draggable}
      onError={() => {
        if (src && failedSrc !== src) setFailedSrc(src);
      }}
      onLoad={() => {
        if (onResolvedSrc) onResolvedSrc(effectiveSrc);
      }}
      className={className}
    />
  );
}
