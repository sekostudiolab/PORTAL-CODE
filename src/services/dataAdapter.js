import { supabase, isSupabaseConfigured } from './supabaseClient';
import { PROMPT_LOGBOOK_ENTRIES } from '../data/promptLogbookData';
import { RANKS } from '../data/contentConfig';
import { getModule1SceneDataUrl, getModule2SceneDataUrl, getModule4RealityDataUrl } from '../utils/scene-art';

const STORAGE_KEYS = {
  STUDENTS: 'de101_students_v1',
  ASSESSMENTS: 'de101_assessments_v2',
  INTERACTIONS: 'de101_interactions_v2',
  VIBE_CARDS: 'de101_vibe_cards_v2',
  PORTAL_SETTINGS: 'de101_portal_settings_v1',
  AI_LOGS: 'de101_ai_logs_v1',
};

const DEFAULT_SETTINGS = {
  inviteCodeDeney: (import.meta.env.VITE_INVITE_CODE_DENEY || 'DENEY2027').trim().toUpperCase(),
  inviteCodeKontrol: (import.meta.env.VITE_INVITE_CODE_KONTROL || 'KONTROL2027').trim().toUpperCase(),
  unlockControlAfterPostTest: false,
  moduleLocks: {
    'modul-1': true,
    'modul-2': true,
    'modul-3': true,
    'modul-4': true,
    'modul-5': true,
    'son-test': true,
  },
};

export function hashPin(pin) {
  const normalized = String(pin || '').trim();
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `pin_${(hash >>> 0).toString(16)}`;
}

export function calculateRankFromXp(xp = 0) {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    }
  }
  return current.title;
}

function buildSeedStudents() {
  const defaultPinHash = hashPin('1234');
  const adminPinHash = hashPin(import.meta.env.VITE_ADMIN_PIN || '2204');
  const juryPinHash = hashPin('2027');
  const now = new Date().toISOString();

  const deneySamples = [
    {
      detective_code: 'DK-D101',
      grade: 6,
      xp: 750,
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3'],
      glare_profile: { gorselSuphe: 78, baglamKontrolu: 74, ucSaniyeFreni: 72, kanitUretimi: 55 },
      baseline_profile: { gorselSuphe: 32, baglamKontrolu: 30, ucSaniyeFreni: 28, kanitUretimi: 26 },
    },
    {
      detective_code: 'DK-D102',
      grade: 7,
      xp: 1250,
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi', 'bilissel-mimar'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'],
      glare_profile: { gorselSuphe: 92, baglamKontrolu: 88, ucSaniyeFreni: 86, kanitUretimi: 90 },
      baseline_profile: { gorselSuphe: 38, baglamKontrolu: 34, ucSaniyeFreni: 30, kanitUretimi: 32 },
    },
    {
      detective_code: 'DK-D103',
      grade: 6,
      xp: 250,
      badges: ['kanit-gozu'],
      completed_modules: ['modul-0', 'modul-1'],
      glare_profile: { gorselSuphe: 64, baglamKontrolu: 42, ucSaniyeFreni: 38, kanitUretimi: 35 },
      baseline_profile: { gorselSuphe: 28, baglamKontrolu: 32, ucSaniyeFreni: 25, kanitUretimi: 30 },
    },
    {
      detective_code: 'DK-D104',
      grade: 8,
      xp: 500,
      badges: ['kanit-gozu', 'baglam-dedektifi'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2'],
      glare_profile: { gorselSuphe: 74, baglamKontrolu: 70, ucSaniyeFreni: 48, kanitUretimi: 44 },
      baseline_profile: { gorselSuphe: 36, baglamKontrolu: 33, ucSaniyeFreni: 35, kanitUretimi: 31 },
    },
    {
      detective_code: 'DK-D105',
      grade: 7,
      xp: 0,
      badges: [],
      completed_modules: ['modul-0'],
      glare_profile: { gorselSuphe: 40, baglamKontrolu: 36, ucSaniyeFreni: 34, kanitUretimi: 32 },
      baseline_profile: { gorselSuphe: 40, baglamKontrolu: 36, ucSaniyeFreni: 34, kanitUretimi: 32 },
    },
  ].map((s) => ({
    ...s,
    pin_hash: defaultPinHash,
    role: 'deney',
    group_type: 'deney',
    consent_confirmed: true,
    rank_title: calculateRankFromXp(s.xp),
    created_at: now,
    updated_at: now,
  }));

  const kontrolSamples = [
    { detective_code: 'DK-K201', grade: 6, pre: { gorselSuphe: 34, baglamKontrolu: 31, ucSaniyeFreni: 29, kanitUretimi: 28 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K202', grade: 7, pre: { gorselSuphe: 38, baglamKontrolu: 36, ucSaniyeFreni: 33, kanitUretimi: 30 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K203', grade: 6, pre: { gorselSuphe: 29, baglamKontrolu: 27, ucSaniyeFreni: 26, kanitUretimi: 25 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K204', grade: 8, pre: { gorselSuphe: 42, baglamKontrolu: 39, ucSaniyeFreni: 35, kanitUretimi: 34 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K205', grade: 7, pre: { gorselSuphe: 31, baglamKontrolu: 30, ucSaniyeFreni: 28, kanitUretimi: 27 }, completed_modules: [], xp: 0 },
  ].map((s) => ({
    detective_code: s.detective_code,
    pin_hash: defaultPinHash,
    role: 'kontrol',
    grade: s.grade,
    group_type: 'kontrol',
    consent_confirmed: true,
    xp: s.xp,
    rank_title: calculateRankFromXp(s.xp),
    badges: [],
    completed_modules: s.completed_modules,
    glare_profile: s.pre,
    baseline_profile: s.pre,
    created_at: now,
    updated_at: now,
  }));

  const specialProfiles = [
    {
      detective_code: 'DK-JURI',
      pin_hash: juryPinHash,
      role: 'jury_demo',
      grade: 7,
      group_type: 'demo',
      consent_confirmed: true,
      xp: 1000,
      rank_title: calculateRankFromXp(1000),
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4'],
      glare_profile: { gorselSuphe: 88, baglamKontrolu: 84, ucSaniyeFreni: 82, kanitUretimi: 76 },
      baseline_profile: { gorselSuphe: 34, baglamKontrolu: 30, ucSaniyeFreni: 28, kanitUretimi: 26 },
      created_at: now,
      updated_at: now,
    },
    {
      detective_code: 'DK-A001',
      pin_hash: adminPinHash,
      role: 'admin',
      grade: 8,
      group_type: 'admin',
      consent_confirmed: true,
      xp: 1250,
      rank_title: 'Dijital Ehliyet Ustası',
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi', 'bilissel-mimar'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'],
      glare_profile: { gorselSuphe: 95, baglamKontrolu: 95, ucSaniyeFreni: 95, kanitUretimi: 95 },
      baseline_profile: { gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
      created_at: now,
      updated_at: now,
    },
  ];

  return [...deneySamples, ...kontrolSamples, ...specialProfiles];
}

function buildSeedAssessments() {
  const now = new Date().toISOString();
  return [
    { id: 'asm-1', detective_code: 'DK-D101', test_type: 'on_test', total_score: 45, max_score: 100, subscores: { tarihCografya: 40, piksel: 40, videoSafsata: 60, kusursuzluk: 40, avg_reaction_time_ms: 4850 }, duration_seconds: 540, created_at: now },
    { id: 'asm-2', detective_code: 'DK-D101', test_type: 'son_test', total_score: 85, max_score: 100, subscores: { tarihCografya: 80, piksel: 80, videoSafsata: 100, kusursuzluk: 80, avg_reaction_time_ms: 3420 }, duration_seconds: 440, created_at: now },
    { id: 'asm-3', detective_code: 'DK-D102', test_type: 'on_test', total_score: 50, max_score: 100, subscores: { tarihCografya: 60, piksel: 40, videoSafsata: 40, kusursuzluk: 60, avg_reaction_time_ms: 5120 }, duration_seconds: 510, created_at: now },
    { id: 'asm-4', detective_code: 'DK-D102', test_type: 'son_test', total_score: 95, max_score: 100, subscores: { tarihCografya: 100, piksel: 100, videoSafsata: 80, kusursuzluk: 100, avg_reaction_time_ms: 3180 }, duration_seconds: 420, created_at: now },
    { id: 'asm-5', detective_code: 'DK-D103', test_type: 'on_test', total_score: 40, max_score: 100, subscores: { tarihCografya: 40, piksel: 40, videoSafsata: 40, kusursuzluk: 40, avg_reaction_time_ms: 5600 }, duration_seconds: 580, created_at: now },
    { id: 'asm-6', detective_code: 'DK-K201', test_type: 'on_test', total_score: 45, max_score: 100, subscores: { tarihCografya: 40, piksel: 40, videoSafsata: 60, kusursuzluk: 40, avg_reaction_time_ms: 5200 }, duration_seconds: 570, created_at: now },
    { id: 'asm-7', detective_code: 'DK-K201', test_type: 'son_test', total_score: 50, max_score: 100, subscores: { tarihCografya: 40, piksel: 60, videoSafsata: 60, kusursuzluk: 40, avg_reaction_time_ms: 5050 }, duration_seconds: 545, created_at: now },
    { id: 'asm-8', detective_code: 'DK-K202', test_type: 'on_test', total_score: 40, max_score: 100, subscores: { tarihCografya: 40, piksel: 40, videoSafsata: 40, kusursuzluk: 40, avg_reaction_time_ms: 5340 }, duration_seconds: 560, created_at: now },
    { id: 'asm-9', detective_code: 'DK-K202', test_type: 'son_test', total_score: 45, max_score: 100, subscores: { tarihCografya: 40, piksel: 40, videoSafsata: 60, kusursuzluk: 40, avg_reaction_time_ms: 5180 }, duration_seconds: 535, created_at: now },
    { id: 'asm-10', detective_code: 'DK-JURI', test_type: 'on_test', total_score: 45, max_score: 100, subscores: { tarihCografya: 40, piksel: 40, videoSafsata: 60, kusursuzluk: 40, avg_reaction_time_ms: 4720 }, duration_seconds: 495, created_at: now },
    { id: 'asm-11', detective_code: 'DK-D101', test_type: 'likert_olcek', total_score: 56, max_score: 75, subscores: { relative_deprivation_avg: 3.73 }, answers: {}, duration_seconds: 180, created_at: now },
    { id: 'asm-12', detective_code: 'DK-D102', test_type: 'likert_son', total_score: 29, max_score: 75, subscores: { relative_deprivation_avg: 1.93 }, answers: {}, duration_seconds: 150, created_at: now },
    { id: 'asm-13', detective_code: 'DK-K201', test_type: 'likert_olcek', total_score: 54, max_score: 75, subscores: { relative_deprivation_avg: 3.6 }, answers: {}, duration_seconds: 190, created_at: now },
    { id: 'asm-14', detective_code: 'DK-K201', test_type: 'likert_son', total_score: 52, max_score: 75, subscores: { relative_deprivation_avg: 3.47 }, answers: {}, duration_seconds: 185, created_at: now },
  ];
}

function buildSeedInteractions() {
  const now = new Date().toISOString();
  return [
    {
      id: 'int-seed-1',
      detective_code: 'DK-D101',
      module_id: 'modul-2',
      interaction_type: 'triple_context_stage1',
      score: 2,
      payload: { caseId: 'm2-vaka-1', assignedTone: 'cold', selectedAdjectives: ['Gizemli', 'Ürkütücü', 'Düzenli'], biasedCount: 2, falseMemoryErrorCount: 1 },
      created_at: now,
    },
    {
      id: 'int-seed-2',
      detective_code: 'DK-D102',
      module_id: 'modul-2',
      interaction_type: 'triple_context_stage1',
      score: 3,
      payload: { caseId: 'm2-vaka-2', assignedTone: 'warm', selectedAdjectives: ['Büyülü', 'Bilimsel', 'Planlı'], biasedCount: 1, falseMemoryErrorCount: 0 },
      created_at: now,
    },
    {
      id: 'int-seed-3',
      detective_code: 'DK-D101',
      module_id: 'modul-3',
      interaction_type: '3s_sabitle',
      score: 1,
      payload: { caseId: 'm3-vaka-1', freeze_time_s: 2.4, selectedHook: 'Sahte Aciliyet + Siren Sesi + Kırmızı Dev Yazı', hookCorrect: true },
      created_at: now,
    },
    {
      id: 'int-seed-4',
      detective_code: 'DK-D102',
      module_id: 'modul-4',
      interaction_type: 'scratch_reality_completed',
      score: 5,
      payload: { caseId: 'm4-vaka-1', envy_before: 7, envy_after: 2, envy_delta: 5, scratched_percent: 78 },
      created_at: now,
    },
    {
      id: 'int-seed-5',
      detective_code: 'DK-D104',
      module_id: 'modul-4',
      interaction_type: 'scratch_reality_completed',
      score: 4,
      payload: { caseId: 'm4-vaka-2', envy_before: 6, envy_after: 2, envy_delta: 4, scratched_percent: 69 },
      created_at: now,
    },
  ];
}

function buildSeedVibeCards() {
  const now = new Date().toISOString();
  return [
    {
      id: 'vc-1',
      detective_code: 'DK-D102',
      mode: 'vibe_coding',
      card_type: 'Algoritmik Göz Kamaşması',
      title: 'Tuz Gölünde Palmiye Tuzağını Yakala',
      target_trap: 'Algoritmik Göz Kamaşması (Eko-Serap)',
      prompt_used:
        '11 yaş düzeyinde kışın Tuz Gölünde tropik palmiye ve kutup ışığı gösteren sentetik görseli test eden 3 şıklı kanıt kartı üret.',
      values_tag: 'Dürüstlük',
      image_a_url: getModule1SceneDataUrl('m1-cog-1'),
      image_a_label: 'Şüpheli Eko-Serap Görseli',
      image_b_url: getModule4RealityDataUrl('m4-vaka-2'),
      image_b_label: 'Gerçek İklim & Kadraj Karşılaştırması',
      web2_url: '',
      question: 'Bu görselin sentetik olduğunu kanıtlayan en güçlü coğrafi çelişki nedir?',
      options: [
        'Karlı İç Anadolu tuz düzlüğünde tropik palmiye ve öğle vakti kutup ışığı bulunamaz.',
        'Fotoğrafın köşesinde tarih yazmıyor.',
        'Suyun rengi çok açık mavi görünüyor.',
      ],
      correct_index: 0,
      evidence_note: 'İklim kuşağı, bitki örtüsü ve enlem bilgisi değişmez doğa ölçütleridir.',
      verification_steps: [
        'Bölgenin gerçek iklim ve bitki örtüsünü kontrol et',
        'Su yansımasının gökyüzü ile tutarlılığına bak',
      ],
      status: 'approved',
      reactions: { harika_kanit: 14, cok_sasirticiydi: 9, dikkatimi_gelistirdi: 11 },
      rubric: { originality: 4, visualTextFit: 4, scientificAccuracy: 4, interactivity: 4, total: 16 },
      created_at: now,
    },
    {
      id: 'vc-2',
      detective_code: 'DK-D101',
      mode: 'vibe_coding',
      card_type: 'Üçlü Bağlam / Piksel',
      title: 'Aynı Parka İki Farklı Işık Çerçevesi',
      target_trap: 'Işık Çerçeveleme ve Sahte Bellek',
      prompt_used:
        'Soğuk karanlık ışık ile sıcak altın ışık çerçevesinin aynı park haberini nasıl farklı hissettirdiğini gösteren ikili kart hazırla.',
      values_tag: 'Öz-Denetim',
      image_a_url: getModule2SceneDataUrl('m2-vaka-1', 'cold'),
      image_a_label: 'Soğuk / Tekinsiz Çerçeve',
      image_b_url: getModule2SceneDataUrl('m2-vaka-1', 'warm'),
      image_b_label: 'Sıcak / Halo Işık Çerçevesi',
      web2_url: '',
      question: 'İki görsel arasındaki farkı gördüğünde haberi doğrulamak için neye güvenmelisin?',
      options: [
        'Renk filtresinin yarattığı ilk heyecana',
        'Işık tonunu görmezden gelip düz metindeki saat, yer ve katılımcı bilgisine',
        'Karanlık olan görseli hemen tehlikeli saymaya',
      ],
      correct_index: 1,
      evidence_note: 'Işık sıcaklığı duygumuzu yönetebilir; değişmeyen kanıt somut olgulardır.',
      verification_steps: ['Işık filtresini yok say', 'Düz metindeki tarih ve sayıları oku'],
      status: 'approved',
      reactions: { harika_kanit: 10, cok_sasirticiydi: 12, dikkatimi_gelistirdi: 8 },
      rubric: { originality: 4, visualTextFit: 4, scientificAccuracy: 4, interactivity: 3, total: 15 },
      created_at: now,
    },
    {
      id: 'vc-3',
      detective_code: 'DK-D104',
      mode: 'vibe_coding',
      card_type: 'Kusursuzluk İllüzyonu',
      title: '10 Santimetrelik Masa Vitrinine Kanma',
      target_trap: 'Kusursuzluk İllüzyonu ve Göreceli Yoksunluk',
      prompt_used:
        'Parlak çalışma masası vitriniyle gerçek öğrenci masasını karşılaştıran mütevazılık odaklı doğrulama kartı oluştur.',
      values_tag: 'Tasarruf',
      image_a_url: getModule2SceneDataUrl('m2-vaka-4', 'warm'),
      image_a_label: 'Parlak Vitrin Işığı',
      image_b_url: getModule4RealityDataUrl('m4-vaka-1'),
      image_b_label: 'Kadraj Dışı Doğal Gerçeklik',
      web2_url: '',
      question: 'Vitrin fotoğraflarını gördüğümüzde kendi çalışma ortamımız için nasıl düşünmeliyiz?',
      options: [
        'Aynı ekipmanları almadan başarılı olamayacağımızı düşünmeliyiz.',
        'Fotoğrafın yalnızca seçilmiş küçük bir köşe olduğunu bilip kendi emeğimize değer vermeliyiz.',
        'Masamızı hiç temizlememeliyiz.',
      ],
      correct_index: 1,
      evidence_note: 'Gerçek başarı dekorasyonla değil, düzenli emekle ve tasarrufla kazanılır.',
      verification_steps: ['Kadraj dışını düşün', 'Kendi gerçek çabanı vitrinle kıyaslama'],
      status: 'approved',
      reactions: { harika_kanit: 16, cok_sasirticiydi: 7, dikkatimi_gelistirdi: 15 },
      rubric: { originality: 4, visualTextFit: 3, scientificAccuracy: 4, interactivity: 4, total: 15 },
      created_at: now,
    },
    {
      id: 'vc-pending-1',
      detective_code: 'DK-D103',
      mode: 'vibe_coding',
      card_type: 'Algoritmik Göz Kamaşması',
      title: '1920 Meydanında LED Saat Otopsisi',
      target_trap: 'Anakronizm (Zaman Hatası)',
      prompt_used: 'Tarihi meydan görselindeki dijital LED saat hatasını soran mini test kartı üret.',
      values_tag: 'Sorumluluk',
      image_a_url: getModule1SceneDataUrl('m1-tarih-1'),
      image_a_label: '1920 İddialı Meydan Sahnesi',
      image_b_url: getModule1SceneDataUrl('m1-tarih-3'),
      image_b_label: 'Benzer Zaman Hatası Örneği',
      web2_url: '',
      question: 'Bu görselde 1920 yılına ait olamayacak nesne hangisidir?',
      options: [
        'Taş kemer üzerindeki kırmızı dijital LED saat',
        'Meydanın taş zemini',
        'Dükkânın ahşap kapısı',
      ],
      correct_index: 0,
      evidence_note: 'Dijital LED ekranlar 20. yüzyılın ikinci yarısında yaygınlaşmıştır.',
      verification_steps: ['Nesnelerin icat tarihini kontrol et'],
      status: 'pending',
      reactions: { harika_kanit: 0, cok_sasirticiydi: 0, dikkatimi_gelistirdi: 0 },
      rubric: null,
      created_at: now,
    },
  ];
}

function readLocal(key, fallback = []) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Depolama kotası aşılırsa sessizce geç
  }
}

export function ensureSeeded() {
  if (typeof window === 'undefined') return;
  const existingStudents = readLocal(STORAGE_KEYS.STUDENTS, null);
  if (!existingStudents || existingStudents.length === 0) {
    writeLocal(STORAGE_KEYS.STUDENTS, buildSeedStudents());
  }
  const existingAssessments = readLocal(STORAGE_KEYS.ASSESSMENTS, null);
  if (!existingAssessments) {
    writeLocal(STORAGE_KEYS.ASSESSMENTS, buildSeedAssessments());
  }
  const existingInteractions = readLocal(STORAGE_KEYS.INTERACTIONS, null);
  if (!existingInteractions) {
    writeLocal(STORAGE_KEYS.INTERACTIONS, buildSeedInteractions());
  }
  const existingCards = readLocal(STORAGE_KEYS.VIBE_CARDS, null);
  if (!existingCards) {
    writeLocal(STORAGE_KEYS.VIBE_CARDS, buildSeedVibeCards());
  }
  const existingSettings = readLocal(STORAGE_KEYS.PORTAL_SETTINGS, null);
  if (!existingSettings) {
    writeLocal(STORAGE_KEYS.PORTAL_SETTINGS, DEFAULT_SETTINGS);
  }
}

export function getPortalSettings() {
  ensureSeeded();
  const stored = readLocal(STORAGE_KEYS.PORTAL_SETTINGS, DEFAULT_SETTINGS);
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    moduleLocks: {
      ...DEFAULT_SETTINGS.moduleLocks,
      ...(stored?.moduleLocks || {}),
    },
  };
}

export function updatePortalSettings(patch) {
  const current = getPortalSettings();
  const next = {
    ...current,
    ...patch,
    moduleLocks: {
      ...current.moduleLocks,
      ...(patch?.moduleLocks || {}),
    },
  };
  writeLocal(STORAGE_KEYS.PORTAL_SETTINGS, next);
  return next;
}

export function getStorageMode() {
  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;
  if (isSupabaseConfigured && isOnline) {
    return {
      mode: 'hybrid-cloud',
      label: 'Bulut (Supabase) + Yerel Yedek',
      isCloudActive: true,
    };
  }
  return {
    mode: 'local-fallback',
    label: 'Yerel Çevrimdışı Depolama (MEB/Demo Uyumlu)',
    isCloudActive: false,
  };
}

function sanitizeStudent(student) {
  if (!student) return null;
  const { pin_hash: _pinHash, ...safe } = student;
  return safe;
}

function generateNextDetectiveCode(students, groupType) {
  const prefix = groupType === 'deney' ? 'DK-D' : 'DK-K';
  const startNum = groupType === 'deney' ? 101 : 201;
  const existingNums = students
    .filter((s) => s.detective_code.startsWith(prefix))
    .map((s) => parseInt(s.detective_code.replace(prefix, ''), 10))
    .filter((n) => !Number.isNaN(n));
  const nextNum = existingNums.length > 0 ? Math.max(...existingNums) + 1 : startNum;
  return `${prefix}${nextNum}`;
}

export async function getAllStudents() {
  ensureSeeded();
  const localStudents = readLocal(STORAGE_KEYS.STUDENTS, []);
  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data, error } = await supabase.from('students').select('*').order('created_at', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map(sanitizeStudent);
      }
    } catch {
      // Yerel yedek devam eder
    }
  }
  return localStudents.map(sanitizeStudent);
}

export async function getStudentByCode(detectiveCode) {
  ensureSeeded();
  const code = String(detectiveCode || '').trim().toUpperCase();
  if (!code) return null;

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data, error } = await supabase.from('students').select('*').eq('detective_code', code).maybeSingle();
      if (!error && data) {
        return sanitizeStudent(data);
      }
    } catch {
      // Yerel yedek devam eder
    }
  }

  const students = readLocal(STORAGE_KEYS.STUDENTS, []);
  const found = students.find((s) => s.detective_code === code);
  return sanitizeStudent(found);
}

export async function registerStudent({ grade, inviteCode, pin, consentConfirmed }) {
  ensureSeeded();
  const settings = getPortalSettings();
  const cleanInvite = String(inviteCode || '').trim().toUpperCase();
  const cleanPin = String(pin || '').trim();
  const parsedGrade = Number(grade);

  if (![6, 7, 8].includes(parsedGrade)) {
    throw new Error('Lütfen 6, 7 veya 8. sınıf düzeyini seç.');
  }
  if (!/^\d{4}$/.test(cleanPin)) {
    throw new Error('PIN kodu tam olarak 4 rakamdan oluşmalıdır (ör. 4829).');
  }
  if (!consentConfirmed) {
    throw new Error('Devam etmek için Gönüllü Katılım ve Veli Onam bilgisini onaylamalısın.');
  }

  let groupType = null;
  if (cleanInvite === settings.inviteCodeDeney) {
    groupType = 'deney';
  } else if (cleanInvite === settings.inviteCodeKontrol) {
    groupType = 'kontrol';
  } else {
    throw new Error(
      `Davet kodu geçersiz. Öğretmeninden aldığın Deney (${settings.inviteCodeDeney}) veya Kontrol (${settings.inviteCodeKontrol}) kodunu gir.`
    );
  }

  const localStudents = readLocal(STORAGE_KEYS.STUDENTS, []);
  let allKnownStudents = localStudents;

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data } = await supabase.from('students').select('detective_code');
      if (Array.isArray(data) && data.length > 0) {
        allKnownStudents = data;
      }
    } catch {
      // Yerel liste ile devam
    }
  }

  const detectiveCode = generateNextDetectiveCode(allKnownStudents, groupType);
  const now = new Date().toISOString();
  const defaultProfile = { gorselSuphe: 25, baglamKontrolu: 25, ucSaniyeFreni: 25, kanitUretimi: 25 };

  const newStudent = {
    detective_code: detectiveCode,
    pin_hash: hashPin(cleanPin),
    role: groupType,
    grade: parsedGrade,
    group_type: groupType,
    consent_confirmed: true,
    xp: 0,
    rank_title: RANKS[0].title,
    badges: [],
    completed_modules: [],
    glare_profile: defaultProfile,
    baseline_profile: defaultProfile,
    created_at: now,
    updated_at: now,
  };

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { baseline_profile: _bp, ...dbPayload } = newStudent;
      await supabase.from('students').insert(dbPayload);
    } catch {
      // Sessiz yerel yedek
    }
  }

  writeLocal(STORAGE_KEYS.STUDENTS, [...localStudents, newStudent]);
  return sanitizeStudent(newStudent);
}

export async function loginStudent({ detectiveCode, pin }) {
  ensureSeeded();
  const code = String(detectiveCode || '').trim().toUpperCase();
  const cleanPin = String(pin || '').trim();
  if (!code || !/^\d{4}$/.test(cleanPin)) {
    throw new Error('Dedektif Kodunu ve 4 haneli PIN kodunu eksiksiz girmelisin.');
  }
  const expectedHash = hashPin(cleanPin);

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data, error } = await supabase.from('students').select('*').eq('detective_code', code).maybeSingle();
      if (!error && data) {
        if (data.pin_hash !== expectedHash) {
          throw new Error('Girdiğin 4 haneli PIN kodu eşleşmedi. Tekrar dene.');
        }
        return sanitizeStudent(data);
      }
    } catch (err) {
      if (err.message?.includes('PIN')) throw err;
    }
  }

  const students = readLocal(STORAGE_KEYS.STUDENTS, []);
  const found = students.find((s) => s.detective_code === code);
  if (!found) {
    throw new Error('Bu Dedektif Kodu kayıtlı değil. Kodunu kontrol et veya yeni kayıt oluştur.');
  }
  if (found.pin_hash !== expectedHash) {
    throw new Error('Girdiğin 4 haneli PIN kodu eşleşmedi. Tekrar dene.');
  }
  return sanitizeStudent(found);
}

export async function updateStudentProgress(detectiveCode, patch) {
  ensureSeeded();
  const code = String(detectiveCode || '').trim().toUpperCase();
  const students = readLocal(STORAGE_KEYS.STUDENTS, []);
  const idx = students.findIndex((s) => s.detective_code === code);
  const now = new Date().toISOString();

  let updated = null;
  if (idx !== -1) {
    updated = {
      ...students[idx],
      ...patch,
      updated_at: now,
    };
    students[idx] = updated;
    writeLocal(STORAGE_KEYS.STUDENTS, students);
  }

  if (isSupabaseConfigured && navigator.onLine && updated) {
    try {
      const { baseline_profile: _bp, pin_hash: _ph, ...dbPatch } = updated;
      await supabase.from('students').update(dbPatch).eq('detective_code', code);
    } catch {
      // Yerel güncelleme korundu
    }
  }

  return sanitizeStudent(updated);
}

export async function saveAssessmentResult(result) {
  ensureSeeded();
  const entry = {
    id: `asm-${Date.now()}`,
    created_at: new Date().toISOString(),
    ...result,
  };
  const list = readLocal(STORAGE_KEYS.ASSESSMENTS, []);
  writeLocal(STORAGE_KEYS.ASSESSMENTS, [...list, entry]);

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      await supabase.from('assessment_results').insert({
        detective_code: entry.detective_code,
        test_type: entry.test_type,
        total_score: entry.total_score,
        max_score: entry.max_score || 100,
        subscores: entry.subscores || {},
        answers: entry.answers || {},
        duration_seconds: entry.duration_seconds || 0,
      });
    } catch {
      // Yerel kayıt yeterli
    }
  }
  return entry;
}

export async function getAssessmentResults(detectiveCode = null) {
  ensureSeeded();
  if (isSupabaseConfigured && navigator.onLine) {
    try {
      let query = supabase.from('assessment_results').select('*').order('created_at', { ascending: true });
      if (detectiveCode) query = query.eq('detective_code', detectiveCode);
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Yerel yedek
    }
  }
  const list = readLocal(STORAGE_KEYS.ASSESSMENTS, []);
  return detectiveCode ? list.filter((item) => item.detective_code === detectiveCode) : list;
}

export async function saveModuleInteraction(interaction) {
  ensureSeeded();
  const entry = {
    id: `int-${Date.now()}`,
    created_at: new Date().toISOString(),
    ...interaction,
  };
  const list = readLocal(STORAGE_KEYS.INTERACTIONS, []);
  writeLocal(STORAGE_KEYS.INTERACTIONS, [...list, entry]);

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      await supabase.from('module_interactions').insert({
        detective_code: entry.detective_code,
        module_id: entry.module_id,
        interaction_type: entry.interaction_type,
        score: entry.score || 0,
        payload: entry.payload || {},
      });
    } catch {
      // Yerel yedek
    }
  }
  return entry;
}

export async function getModuleInteractions(detectiveCode = null) {
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.INTERACTIONS, []);
  return detectiveCode ? list.filter((item) => item.detective_code === detectiveCode) : list;
}

export async function getVibeCards() {
  ensureSeeded();
  const localCards = readLocal(STORAGE_KEYS.VIBE_CARDS, []);
  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data, error } = await supabase.from('vibe_cards').select('*').order('created_at', { ascending: false });
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((c) => ({
          status: c.approved_for_showcase ? 'approved' : 'pending',
          reactions: { harika_kanit: 0, cok_sasirticiydi: 0, dikkatimi_gelistirdi: 0 },
          ...c,
        }));
      }
    } catch {
      // Yerel yedek
    }
  }
  return localCards;
}

export async function saveVibeCard(card) {
  ensureSeeded();
  const entry = {
    id: `vc-${Date.now()}`,
    status: 'pending',
    approved_for_showcase: false,
    reactions: { harika_kanit: 0, cok_sasirticiydi: 0, dikkatimi_gelistirdi: 0 },
    rubric: null,
    created_at: new Date().toISOString(),
    ...card,
  };
  const list = readLocal(STORAGE_KEYS.VIBE_CARDS, []);
  writeLocal(STORAGE_KEYS.VIBE_CARDS, [entry, ...list]);
  return entry;
}

export async function reviewVibeCard(cardId, { status, rubric = null }) {
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.VIBE_CARDS, []);
  const next = list.map((c) =>
    c.id === cardId
      ? {
          ...c,
          status,
          approved_for_showcase: status === 'approved',
          rubric: rubric || c.rubric,
          reviewed_at: new Date().toISOString(),
        }
      : c
  );
  writeLocal(STORAGE_KEYS.VIBE_CARDS, next);
  return next.find((c) => c.id === cardId) || null;
}

const ALLOWED_REACTIONS = ['harika_kanit', 'cok_sasirticiydi', 'dikkatimi_gelistirdi'];

export async function reactToVibeCard(cardId, reactionKey) {
  if (!ALLOWED_REACTIONS.includes(reactionKey)) return null;
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.VIBE_CARDS, []);
  const next = list.map((c) => {
    if (c.id !== cardId) return c;
    const baseReactions = c.reactions || { harika_kanit: 0, cok_sasirticiydi: 0, dikkatimi_gelistirdi: 0 };
    return {
      ...c,
      reactions: {
        ...baseReactions,
        [reactionKey]: (baseReactions[reactionKey] || 0) + 1,
      },
    };
  });
  writeLocal(STORAGE_KEYS.VIBE_CARDS, next);
  return next.find((c) => c.id === cardId) || null;
}

export async function saveAiChatLog(logItem) {
  ensureSeeded();
  const entry = {
    id: `ai-${Date.now()}`,
    created_at: new Date().toISOString(),
    ...logItem,
  };
  const list = readLocal(STORAGE_KEYS.AI_LOGS, []);
  writeLocal(STORAGE_KEYS.AI_LOGS, [entry, ...list].slice(0, 200));
  return entry;
}

export function exportAllLocalDataJson() {
  ensureSeeded();
  return {
    exportedAt: new Date().toISOString(),
    students: readLocal(STORAGE_KEYS.STUDENTS, []),
    assessments: readLocal(STORAGE_KEYS.ASSESSMENTS, []),
    interactions: readLocal(STORAGE_KEYS.INTERACTIONS, []),
    vibeCards: readLocal(STORAGE_KEYS.VIBE_CARDS, []),
    portalSettings: getPortalSettings(),
  };
}

export function importAllLocalDataJson(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Geçersiz JSON yedek dosyası.');
  }
  if (Array.isArray(payload.students)) writeLocal(STORAGE_KEYS.STUDENTS, payload.students);
  if (Array.isArray(payload.assessments)) writeLocal(STORAGE_KEYS.ASSESSMENTS, payload.assessments);
  if (Array.isArray(payload.interactions)) writeLocal(STORAGE_KEYS.INTERACTIONS, payload.interactions);
  if (Array.isArray(payload.vibeCards)) writeLocal(STORAGE_KEYS.VIBE_CARDS, payload.vibeCards);
  if (payload.portalSettings) writeLocal(STORAGE_KEYS.PORTAL_SETTINGS, payload.portalSettings);
  return true;
}

export async function getPromptLogbook() {
  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data, error } = await supabase.from('prompt_logbook').select('*').order('log_date', { ascending: false });
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((row) => ({
          id: row.id,
          date: row.log_date,
          studentSlot: row.student_slot,
          category: row.category,
          title: row.title,
          goal: row.goal,
          promptText: row.prompt_text,
          studentReviewNote: row.student_review_note,
        }));
      }
    } catch {
      // Yerel günlüğe dön
    }
  }
  return PROMPT_LOGBOOK_ENTRIES;
}
