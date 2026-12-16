export const STARTER_CHARACTERS = {
  kiz: {
    id: 'kiz',
    label: 'Kız Dedektif',
    subtitle: 'Kırmızı Okul Forması • Lacivert Pantolon',
    starterImage: '/media/characters/karakter-kiz-seviye-0.jpg',
    accentColor: 'rose',
  },
  erkek: {
    id: 'erkek',
    label: 'Erkek Dedektif',
    subtitle: 'Kırmızı Okul Forması • Lacivert Pantolon',
    starterImage: '/media/characters/karakter-erkek-seviye-0.jpg',
    accentColor: 'blue',
  },
};

export const DEFENSE_GEAR_CATALOG = [
  {
    order: 1,
    id: 'dijital-gozluk',
    moduleId: 'modul-1',
    title: 'Kanıt Büyüteçli Dijital Gözlük',
    shortLabel: 'Dijital Gözlük',
    defenseRole: 'Zaman, mekân ve gölge tutarsızlıklarını süzen koruyucu analiz gözlüğü',
    shieldLayer: 'Çifte Kalkan — Görsel Şüphe ve Kanıt Filtresi',
    valueFilterLink: 'Dürüstlük ve Hakikat Arayışı',
    iconPath: '/media/equipment/ekipman-1-gozluk.jpg',
    accentColor: 'blue',
    unlockHint: 'Modül 1 ile Açılır',
  },
  {
    order: 2,
    id: 'holografik-kask',
    moduleId: 'modul-2',
    title: 'Piksel Kalkanı Holografik Kask',
    shortLabel: 'Holografik Kask',
    defenseRole: 'Işık çerçevesi önyargılarına ve sahte belleğe karşı algı koruma kaskı',
    shieldLayer: 'Çifte Kalkan — Bağlam ve Bellek Koruması',
    valueFilterLink: 'Eleştirel Merak ve Adalet',
    iconPath: '/media/equipment/ekipman-2-kask.jpg',
    accentColor: 'teal',
    unlockHint: 'Modül 2 ile Açılır',
  },
  {
    order: 3,
    id: 'dijital-kalkan',
    moduleId: 'modul-3',
    title: '3S Fren Dijital Kalkanı',
    shortLabel: 'Dijital Kalkan',
    defenseRole: 'İlk 3 saniye şokunu ve bilişsel darbeyi durduran saydam enerji kalkanı',
    shieldLayer: 'Çifte Kalkan — 3S Dürtü Freni Bariyeri',
    valueFilterLink: 'Öz-Denetim (Zihinsel Fren)',
    iconPath: '/media/equipment/ekipman-3-kalkan.jpg',
    accentColor: 'amber',
    unlockHint: 'Modül 3 ile Açılır',
  },
  {
    order: 4,
    id: 'dijital-yelek',
    moduleId: 'modul-4',
    title: 'Gerçeklik Zırhı Dijital Yelek',
    shortLabel: 'Dijital Yelek',
    defenseRole: 'Kusursuzluk filtrelerinin kıyaslama baskısını engelleyen koruyucu yelek',
    shieldLayer: 'Çifte Kalkan — Öz-Değer Koruma Katmanı',
    valueFilterLink: 'Saygı, Empati ve Kanaat',
    iconPath: '/media/equipment/ekipman-4-yelek.jpg',
    accentColor: 'rose',
    unlockHint: 'Modül 4 ile Açılır',
  },
  {
    order: 5,
    id: 'ehliyet-aurasi',
    moduleId: 'modul-5',
    title: 'Dijital Ehliyet Koruma Aurası',
    shortLabel: 'Ehliyet Aurası',
    defenseRole: '3 Değer Filtresi ve etik sürüş ustalığını simgeleyen ışık halkası ve mühür',
    shieldLayer: 'Tam Çifte Kalkan ve 3 Değer Filtresi Bütünlüğü',
    valueFilterLink: 'Dijital Sorumluluk ve Etik Karar',
    iconPath: '/media/equipment/ekipman-5-aura.jpg',
    accentColor: 'emerald',
    unlockHint: 'Modül 5 ile Açılır',
  },
];

const TRAINING_MODULE_IDS = DEFENSE_GEAR_CATALOG.map((item) => item.moduleId);

export function normalizeAvatarGender(avatarGender = 'kiz') {
  return avatarGender === 'erkek' ? 'erkek' : 'kiz';
}

export function getUnlockedDefenseGear(completedModules = []) {
  const completedSet = new Set(Array.isArray(completedModules) ? completedModules : []);
  return DEFENSE_GEAR_CATALOG.filter((item) => completedSet.has(item.moduleId));
}

export function getCharacterDefenseLevel(completedModules = []) {
  const completedSet = new Set(Array.isArray(completedModules) ? completedModules : []);
  return TRAINING_MODULE_IDS.filter((moduleId) => completedSet.has(moduleId)).length;
}

export function getCharacterStageImage(avatarGender = 'kiz', completedModules = []) {
  const gender = normalizeAvatarGender(avatarGender);
  const level = getCharacterDefenseLevel(completedModules);
  return `/media/characters/karakter-${gender}-seviye-${level}.jpg`;
}

export function getDefenseGearForModule(moduleId) {
  if (!moduleId) return null;
  return DEFENSE_GEAR_CATALOG.find((item) => item.moduleId === moduleId) || null;
}
