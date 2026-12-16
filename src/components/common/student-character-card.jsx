import React, { useEffect, useId, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Eye,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DEFENSE_GEAR_CATALOG,
  STARTER_CHARACTERS,
  getCharacterDefenseLevel,
  getCharacterStageImage,
  getUnlockedDefenseGear,
  normalizeAvatarGender,
} from '../../data/character-gear-data';

const GEAR_COLOR_CLASSES = {
  blue: {
    ring: 'border-sky-400 bg-sky-50/90 text-sky-950',
    badge: 'bg-sky-100 text-sky-900',
    glow: 'ring-2 ring-sky-300',
  },
  teal: {
    ring: 'border-teal-400 bg-teal-50/90 text-teal-950',
    badge: 'bg-teal-100 text-teal-900',
    glow: 'ring-2 ring-teal-300',
  },
  amber: {
    ring: 'border-amber-400 bg-amber-50/90 text-amber-950',
    badge: 'bg-amber-100 text-amber-900',
    glow: 'ring-2 ring-amber-300',
  },
  rose: {
    ring: 'border-rose-400 bg-rose-50/90 text-rose-950',
    badge: 'bg-rose-100 text-rose-900',
    glow: 'ring-2 ring-rose-300',
  },
  emerald: {
    ring: 'border-emerald-400 bg-emerald-50/90 text-emerald-950',
    badge: 'bg-emerald-100 text-emerald-900',
    glow: 'ring-2 ring-emerald-300',
  },
};

export function DefenseGearSvg({ gearId, unlocked = true, className = 'w-10 h-10' }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `med-${gearId}-${uid}`;
  const opacity = unlocked ? 1 : 0.45;
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={gearId}
      style={{ opacity }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill={`url(#${gradId})`} stroke={unlocked ? '#2dd4bf' : '#64748b'} strokeWidth="2.5" />

      {gearId === 'dijital-gozluk' && (
        <g>
          <rect x="11" y="24" width="18" height="12" rx="4" fill="#0ea5e9" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="35" y="24" width="18" height="12" rx="4" fill="#0ea5e9" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M29 29 Q32 26 35 29" fill="none" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="30" r="3" fill="#bae6fd" />
          <circle cx="44" cy="30" r="3" fill="#bae6fd" />
          <line x1="14" y1="27" x2="18" y2="27" stroke="#e0f2fe" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {gearId === 'holografik-kask' && (
        <g>
          <path d="M15 35 C15 20, 49 20, 49 35 L47 41 L17 41 Z" fill="#0d9488" fillOpacity="0.35" stroke="#2dd4bf" strokeWidth="2.5" />
          <path d="M18 32 Q32 26 46 32 L45 38 Q32 42 19 38 Z" fill="#38bdf8" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.8" />
          <circle cx="15" cy="34" r="3.5" fill="#2dd4bf" />
          <circle cx="49" cy="34" r="3.5" fill="#2dd4bf" />
        </g>
      )}

      {gearId === 'dijital-kalkan' && (
        <g>
          <polygon
            points="32,12 48,20 48,37 32,51 16,37 16,20"
            fill="#14b8a6"
            fillOpacity="0.35"
            stroke="#5eead4"
            strokeWidth="2.5"
          />
          <polygon
            points="32,18 42,23 42,35 32,45 22,35 22,23"
            fill="#0284c7"
            fillOpacity="0.35"
            stroke="#fde047"
            strokeWidth="1.5"
          />
          <path d="M26 31 L30 35 L39 25" fill="none" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {gearId === 'dijital-yelek' && (
        <g>
          <path
            d="M21 16 L27 16 L32 22 L37 16 L43 16 L48 25 L44 47 L20 47 L16 25 Z"
            fill="#0f766e"
            fillOpacity="0.65"
            stroke="#2dd4bf"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M26 24 L26 44 M38 24 L38 44" stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="32,27 36,31 32,35 28,31" fill="#fde047" />
        </g>
      )}

      {gearId === 'ehliyet-aurasi' && (
        <g>
          <circle cx="32" cy="32" r="19" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="32" cy="32" r="13" fill="#10b981" fillOpacity="0.32" stroke="#34d399" strokeWidth="2" />
          <path d="M26 32 L30 36 L38 27" fill="none" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="13" r="3" fill="#fde047" />
          <circle cx="15" cy="41" r="2.2" fill="#34d399" />
          <circle cx="49" cy="41" r="2.2" fill="#34d399" />
        </g>
      )}
    </svg>
  );
}

export function DefenseGearIcon({ gear, unlocked = true, sizeClass = 'w-11 h-11' }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [gear?.iconPath]);

  if (!gear) return null;

  if (imgFailed || !gear.iconPath) {
    return <DefenseGearSvg gearId={gear.id} unlocked={unlocked} className={sizeClass} />;
  }

  return (
    <img
      src={gear.iconPath}
      alt={gear.title}
      onError={() => setImgFailed(true)}
      className={`${sizeClass} rounded-full object-cover ${unlocked ? '' : 'grayscale opacity-50'}`}
    />
  );
}

export function CharacterPortraitSvg({
  gender = 'kiz',
  completedModules = [],
  className = 'w-full h-full',
}) {
  const uid = useId().replace(/:/g, '');
  const normalizedGender = normalizeAvatarGender(gender);
  const doneSet = new Set(Array.isArray(completedModules) ? completedModules : []);
  const hasGlasses = doneSet.has('modul-1');
  const hasHelmet = doneSet.has('modul-2');
  const hasShield = doneSet.has('modul-3');
  const hasVest = doneSet.has('modul-4');
  const hasAura = doneSet.has('modul-5');

  const isGirl = normalizedGender === 'kiz';

  const bgGradId = `bg-${normalizedGender}-${uid}`;
  const pedestalGlowId = `pedestalGlow-${uid}`;
  const redUniformId = `redUniform-${uid}`;
  const navyPantsId = `navyPants-${uid}`;
  const shieldHexId = `shieldHex-${uid}`;
  const auraGoldId = `auraGold-${uid}`;

  return (
    <svg
      viewBox="0 0 300 400"
      className={className}
      role="img"
      aria-label={`${isGirl ? 'Kız' : 'Erkek'} Dedektif Karakter Portresi — Kırmızı Okul Forması ve Lacivert Pantolon`}
    >
      <defs>
        <linearGradient id={bgGradId} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#0b132b" />
          <stop offset="55%" stopColor="#12264f" />
          <stop offset="100%" stopColor="#0f5b61" />
        </linearGradient>
        <radialGradient id={pedestalGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={redUniformId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id={navyPantsId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={shieldHexId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={auraGoldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Dijital Laboratuvar Arka Planı */}
      <rect width="300" height="400" fill={`url(#${bgGradId})`} />
      <g opacity="0.16" stroke="#38bdf8" strokeWidth="1">
        <line x1="0" y1="70" x2="300" y2="70" />
        <line x1="0" y1="140" x2="300" y2="140" />
        <line x1="0" y1="210" x2="300" y2="210" />
        <line x1="0" y1="280" x2="300" y2="280" />
        <line x1="60" y1="0" x2="60" y2="400" />
        <line x1="150" y1="0" x2="150" y2="400" />
        <line x1="240" y1="0" x2="240" y2="400" />
      </g>

      {/* Modül 5: Dijital Ehliyet Koruma Aurası (arkada) */}
      {hasAura && (
        <g>
          <circle cx="150" cy="175" r="122" fill="none" stroke={`url(#${auraGoldId})`} strokeWidth="4" strokeDasharray="10 6" opacity="0.88" />
          <circle cx="150" cy="175" r="106" fill="#10b981" fillOpacity="0.12" stroke="#fde047" strokeWidth="2" opacity="0.8" />
          {/* Altın-zümrüt defne/koruma yıldızları */}
          <circle cx="150" cy="52" r="7" fill="#fde047" />
          <circle cx="48" cy="122" r="4.5" fill="#34d399" />
          <circle cx="252" cy="122" r="4.5" fill="#34d399" />
          <circle cx="38" cy="215" r="4.5" fill="#fde047" />
          <circle cx="262" cy="215" r="4.5" fill="#fde047" />
        </g>
      )}

      {/* Işıklı Laboratuvar Platformu */}
      <ellipse cx="150" cy="364" rx="108" ry="24" fill={`url(#${pedestalGlowId})`} />
      <ellipse cx="150" cy="362" rx="84" ry="14" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2.5" opacity="0.92" />

      {/* Arka saç (kız karakter için omuz arkası) */}
      {isGirl && (
        <path
          d="M100 105 C92 140, 92 175, 102 192 L198 192 C208 175, 208 140, 200 105 Z"
          fill="#3b2314"
        />
      )}

      {/* Ayakkabılar */}
      <ellipse cx="126" cy="356" rx="18" ry="9" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
      <ellipse cx="174" cy="356" rx="18" ry="9" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />

      {/* LACİVERT PANTOLON (bacaklar + bel) */}
      <g>
        <rect x="114" y="254" width="72" height="24" rx="6" fill="#1e3a8a" />
        <rect x="115" y="270" width="28" height="82" rx="9" fill={`url(#${navyPantsId})`} />
        <rect x="157" y="270" width="28" height="82" rx="9" fill={`url(#${navyPantsId})`} />
        <line x1="150" y1="258" x2="150" y2="278" stroke="#0f172a" strokeWidth="2" />
        {/* Kemer detayı */}
        <rect x="113" y="250" width="74" height="7" rx="3" fill="#0f172a" />
        <rect x="144" y="249" width="12" height="9" rx="2" fill="#cbd5e1" />
      </g>

      {/* Kollar (Kırmızı okul forması kolları) */}
      <g>
        <path d="M105 170 L78 232 L96 240 L116 188 Z" fill={`url(#${redUniformId})`} stroke="#991b1b" strokeWidth="1.5" />
        <path d="M195 170 L222 232 L204 240 L184 188 Z" fill={`url(#${redUniformId})`} stroke="#991b1b" strokeWidth="1.5" />
        {/* Eller */}
        <circle cx="85" cy="240" r="10" fill="#f5cba7" />
        <circle cx="215" cy="240" r="10" fill="#f5cba7" />
      </g>

      {/* KIRMIZI OKUL FORMASI (Gövde + Beyaz Yaka) */}
      <g>
        <path
          d="M106 168 Q150 154 194 168 L188 253 L112 253 Z"
          fill={`url(#${redUniformId})`}
          stroke="#991b1b"
          strokeWidth="2"
        />
        {/* Beyaz polo okul yakası */}
        <polygon points="130,162 150,182 138,184" fill="#ffffff" />
        <polygon points="170,162 150,182 162,184" fill="#ffffff" />
        {/* Okul rozeti */}
        <circle cx="171" cy="196" r="7" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />
      </g>

      {/* Modül 4: Gerçeklik Zırhı Dijital Yelek (Kırmızı forma üzerine, kollar & yaka görünür kalır) */}
      {hasVest && (
        <g>
          <path
            d="M111 168 L131 168 L150 190 L169 168 L189 168 L192 246 L108 246 Z"
            fill="#0f766e"
            fillOpacity="0.88"
            stroke="#2dd4bf"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Omuz koruma panelleri */}
          <path d="M103 168 Q116 158 128 168 L122 182 L104 180 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <path d="M197 168 Q184 158 172 168 L178 182 L196 180 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          {/* Göğüs koruma çekirdeği */}
          <polygon points="150,196 160,206 150,216 140,206" fill="#38bdf8" stroke="#fef08a" strokeWidth="1.8" />
          <line x1="126" y1="190" x2="126" y2="238" stroke="#5eead4" strokeWidth="2" strokeLinecap="round" />
          <line x1="174" y1="190" x2="174" y2="238" stroke="#5eead4" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {/* Boyun & Kafa */}
      <rect x="139" y="144" width="22" height="22" rx="8" fill="#f5cba7" />
      <circle cx="150" cy="116" r="39" fill="#fad7b8" />

      {/* Kulaklar */}
      <circle cx="110" cy="118" r="7" fill="#f5cba7" />
      <circle cx="190" cy="118" r="7" fill="#f5cba7" />

      {/* Yüz ifadeleri */}
      <circle cx="135" cy="115" r="4.2" fill="#0f172a" />
      <circle cx="165" cy="115" r="4.2" fill="#0f172a" />
      <circle cx="136.5" cy="113.5" r="1.4" fill="#ffffff" />
      <circle cx="166.5" cy="113.5" r="1.4" fill="#ffffff" />
      <path d="M126 105 Q135 101 143 105" fill="none" stroke="#3b2314" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M157 105 Q165 101 174 105" fill="none" stroke="#3b2314" strokeWidth="2.4" strokeLinecap="round" />
      {/* Dostça gülümseme */}
      <path d="M138 132 Q150 141 162 132" fill="none" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="126" cy="126" r="4.5" fill="#fb7185" opacity="0.32" />
      <circle cx="174" cy="126" r="4.5" fill="#fb7185" opacity="0.32" />

      {/* Saç (Kız vs Erkek ayrımı) */}
      {isGirl ? (
        <g>
          <path
            d="M108 112 C108 74, 192 74, 192 112 C180 96, 160 92, 150 94 C138 92, 120 96, 108 112 Z"
            fill="#4a2c18"
          />
          {/* Yan tokalar / saç bandı detayı */}
          <circle cx="117" cy="94" r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="183" cy="94" r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <path
            d="M110 110 C110 72, 190 72, 190 110 C180 94, 168 88, 152 90 C136 86, 122 92, 110 110 Z"
            fill="#1e293b"
          />
          <path d="M126 84 Q146 72 164 82" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {/* Modül 1: Kanıt Büyüteçli Dijital Gözlük */}
      {hasGlasses && (
        <g>
          <rect x="119" y="106" width="26" height="17" rx="5" fill="#38bdf8" fillOpacity="0.28" stroke="#22d3ee" strokeWidth="2.5" />
          <rect x="155" y="106" width="26" height="17" rx="5" fill="#38bdf8" fillOpacity="0.28" stroke="#22d3ee" strokeWidth="2.5" />
          <line x1="145" y1="113" x2="155" y2="113" stroke="#22d3ee" strokeWidth="2.5" />
          <line x1="123" y1="110" x2="131" y2="110" stroke="#e0f2fe" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="159" y1="110" x2="167" y2="110" stroke="#e0f2fe" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {/* Modül 2: Piksel Kalkanı Holografik Kask (Yüz ve gözlük net görünür) */}
      {hasHelmet && (
        <g>
          <path
            d="M104 110 C104 60, 196 60, 196 110 L190 96 C174 82, 126 82, 110 96 Z"
            fill="#0ea5e9"
            fillOpacity="0.35"
            stroke="#2dd4bf"
            strokeWidth="2.8"
          />
          <path
            d="M108 100 Q150 86 192 100 L190 120 Q150 130 110 120 Z"
            fill="#38bdf8"
            fillOpacity="0.16"
            stroke="#7dd3fc"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx="105" cy="112" r="6" fill="#0f766e" stroke="#5eead4" strokeWidth="2" />
          <circle cx="195" cy="112" r="6" fill="#0f766e" stroke="#5eead4" strokeWidth="2" />
        </g>
      )}

      {/* Modül 3: 3S Fren Dijital Kalkanı (Sol kolda altıgen saydam enerji kalkanı) */}
      {hasShield && (
        <g transform="translate(36, 184)">
          <polygon
            points="44,4 82,24 82,68 44,90 6,68 6,24"
            fill={`url(#${shieldHexId})`}
            stroke="#5eead4"
            strokeWidth="3"
          />
          <polygon
            points="44,14 72,29 72,63 44,79 16,63 16,29"
            fill="none"
            stroke="#fde047"
            strokeWidth="1.6"
            opacity="0.85"
          />
          {/* Duraklat / Kalkan işareti (tamamen savunma) */}
          <rect x="35" y="34" width="6" height="24" rx="2" fill="#ffffff" />
          <rect x="47" y="34" width="6" height="24" rx="2" fill="#ffffff" />
        </g>
      )}
    </svg>
  );
}

export default function StudentCharacterCard({
  student,
  compact = false,
  allowGenderSwitch = false,
  onChangeGender,
  highlightModuleId = null,
}) {
  const completedModules = Array.isArray(student?.completed_modules) ? student.completed_modules : [];
  const gender = normalizeAvatarGender(student?.avatar_gender);
  const defenseLevel = getCharacterDefenseLevel(completedModules);
  const unlockedGear = getUnlockedDefenseGear(completedModules);
  const stageImageSrc = getCharacterStageImage(gender, completedModules);
  const starterInfo = STARTER_CHARACTERS[gender] || STARTER_CHARACTERS.kiz;

  const [failedImageSrc, setFailedImageSrc] = useState('');
  const [selectedGearId, setSelectedGearId] = useState(() => {
    if (highlightModuleId) {
      const highlighted = DEFENSE_GEAR_CATALOG.find((g) => g.moduleId === highlightModuleId);
      if (highlighted) return highlighted.id;
    }
    return unlockedGear[unlockedGear.length - 1]?.id || DEFENSE_GEAR_CATALOG[0].id;
  });
  const [switchingGender, setSwitchingGender] = useState(false);

  useEffect(() => {
    setFailedImageSrc('');
  }, [stageImageSrc]);

  useEffect(() => {
    if (highlightModuleId) {
      const highlighted = DEFENSE_GEAR_CATALOG.find((g) => g.moduleId === highlightModuleId);
      if (highlighted) setSelectedGearId(highlighted.id);
    }
  }, [highlightModuleId]);

  const showRasterPortrait = Boolean(stageImageSrc) && failedImageSrc !== stageImageSrc;
  const activeGear = DEFENSE_GEAR_CATALOG.find((g) => g.id === selectedGearId) || DEFENSE_GEAR_CATALOG[0];
  const unlockedIds = new Set(unlockedGear.map((g) => g.id));
  const activeGearUnlocked = unlockedIds.has(activeGear.id);

  const handleGenderToggle = async (nextGender) => {
    if (!allowGenderSwitch || !onChangeGender || nextGender === gender || switchingGender) return;
    setSwitchingGender(true);
    try {
      await onChangeGender(nextGender);
    } finally {
      setSwitchingGender(false);
    }
  };

  return (
    <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-5">
      {/* Üst Bilgi Çubuğu */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 px-3 py-1 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-immune-teal" />
              Sadece Savunma • Şiddet/Silah Yok
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 text-amber-300 px-3 py-1 font-mono text-[11px] font-bold">
              Savunma Seviyesi: {defenseLevel} / 5
            </span>
          </div>
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-900">
            Dedektif Karakter Kartı
          </h2>
        </div>

        {allowGenderSwitch && (
          <div
            className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200"
            role="group"
            aria-label="Başlangıç Karakteri Seçimi"
          >
            <button
              type="button"
              disabled={switchingGender}
              aria-pressed={gender === 'kiz'}
              onClick={() => handleGenderToggle('kiz')}
              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                gender === 'kiz'
                  ? 'bg-white text-rose-700 shadow-sm border border-rose-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kız Karakter
            </button>
            <button
              type="button"
              disabled={switchingGender}
              aria-pressed={gender === 'erkek'}
              onClick={() => handleGenderToggle('erkek')}
              className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                gender === 'erkek'
                  ? 'bg-white text-shield-blue shadow-sm border border-blue-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Erkek Karakter
            </button>
          </div>
        )}
      </div>

      {/* Ana Grid: Sol 3:4 Karakter Portresi + Sağ İstatistikler & 5 Savunma Ekipmanı Slotu */}
      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-12' : 'lg:grid-cols-12'} gap-5 items-start`}>
        {/* Sol: 3:4 Portre */}
        <div className={`${compact ? 'md:col-span-5' : 'lg:col-span-4'} space-y-2.5`}>
          <div className="relative aspect-[3/4] w-full max-w-[280px] mx-auto rounded-2xl overflow-hidden border-2 border-slate-900 bg-slate-950 shadow-lg">
            {showRasterPortrait ? (
              <img
                src={stageImageSrc}
                alt={`${starterInfo.label} • Savunma Seviyesi ${defenseLevel}/5`}
                onError={() => setFailedImageSrc(stageImageSrc)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <CharacterPortraitSvg
                gender={gender}
                completedModules={completedModules}
                className="w-full h-full"
              />
            )}

            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
              <span className="rounded-lg bg-slate-950/85 border border-white/15 px-2.5 py-1 font-mono text-[11px] font-bold text-teal-300">
                {student?.detective_code || 'DK-YENI'}
              </span>
              <span className="rounded-lg bg-slate-950/85 border border-white/15 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-300">
                Seviye {defenseLevel}/5
              </span>
            </div>

            <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-slate-950/85 border border-white/15 px-3 py-2 text-white pointer-events-none">
              <div className="text-xs font-display font-bold truncate">{starterInfo.label}</div>
              <div className="text-[11px] text-teal-200 truncate">{starterInfo.subtitle}</div>
            </div>
          </div>
        </div>

        {/* Sağ: Kimlik Bilgileri + 5 Savunma Ekipmanı Slotu */}
        <div className={`${compact ? 'md:col-span-7' : 'lg:col-span-8'} space-y-4`}>
          {/* Rütbe & XP Şeridi */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-mono font-bold text-slate-900">{student?.detective_code || 'DK-YENI'}</span>
                <span>•</span>
                <span className="font-semibold">{student?.grade || 6}. Sınıf</span>
                {student?.rank_title && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-bold text-shield-blue">
                      <Award className="w-3.5 h-3.5" />
                      {student.rank_title}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-600">
                Başlangıç kostümü: <strong className="text-slate-900">Kırmızı Okul Forması • Lacivert Pantolon</strong>
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-lab-navy text-amber-300 px-3.5 py-1.5 font-mono text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              {Number(student?.xp || 0)} XP
            </span>
          </div>

          {/* 5 Savunma Ekipmanı Slotu */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-shield-blue">
                <Shield className="w-4 h-4" />
                5 Savunma Ekipmanı Slotu
              </span>
              <span className="font-mono text-slate-600">
                {unlockedGear.length} / {DEFENSE_GEAR_CATALOG.length} Açık
              </span>
            </div>

            <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-5'} gap-2.5`}>
              {DEFENSE_GEAR_CATALOG.map((gear) => {
                const isUnlocked = unlockedIds.has(gear.id);
                const isSelected = activeGear.id === gear.id;
                const isHighlighted = highlightModuleId === gear.moduleId;
                const toneStyle = GEAR_COLOR_CLASSES[gear.accentColor] || GEAR_COLOR_CLASSES.teal;

                return (
                  <button
                    key={gear.id}
                    type="button"
                    onClick={() => setSelectedGearId(gear.id)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-2xl border p-3 transition flex flex-col justify-between gap-2 min-h-[44px] ${
                      isUnlocked
                        ? `${toneStyle.ring} ${isSelected || isHighlighted ? toneStyle.glow : ''}`
                        : `border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 ${
                            isSelected ? 'ring-2 ring-slate-300' : ''
                          }`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <DefenseGearIcon gear={gear} unlocked={isUnlocked} sizeClass="w-10 h-10 shrink-0" />
                      {isUnlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </div>
                    <div>
                      <span className="font-display font-bold text-xs block leading-snug text-slate-900">
                        {gear.shortLabel}
                      </span>
                      <span className="text-[11px] font-semibold block mt-0.5">
                        {isUnlocked ? 'Aktif Savunma' : gear.unlockHint}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Seçili Ekipman Detay Notu */}
          <div
            className={`rounded-2xl border p-4 text-xs sm:text-sm transition ${
              activeGearUnlocked
                ? 'bg-emerald-50/70 border-emerald-200 text-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2 font-display font-bold text-slate-900">
                <Eye className="w-4 h-4 text-immune-teal shrink-0" />
                <span>{activeGear.title}</span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  activeGearUnlocked
                    ? 'bg-emerald-200/80 text-emerald-950'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {activeGearUnlocked ? 'Karakterde Aktif' : activeGear.unlockHint}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{activeGear.defenseRole}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600">
              <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1">
                Katman: {activeGear.shieldLayer}
              </span>
              <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1">
                Değer Filtresi: {activeGear.valueFilterLink}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
