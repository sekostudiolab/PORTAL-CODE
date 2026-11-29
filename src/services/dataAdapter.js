import { supabase, isSupabaseConfigured } from './supabaseClient';
import { PROMPT_LOGBOOK_ENTRIES } from '../data/promptLogbookData';
import { RANKS } from '../data/contentConfig';

const STORAGE_KEYS = {
  STUDENTS: 'de101_students_v1',
  ASSESSMENTS: 'de101_assessments_v2',
  INTERACTIONS: 'de101_interactions_v2',
  PORTAL_SETTINGS: 'de101_portal_settings_v1',
  AI_LOGS: 'de101_ai_logs_v1',
  DRIVING_ETHICS: 'de101_driving_ethics_v2',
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
      rank_title: '15 Yaş Öncesi Dijital Ehliyet Sahibi',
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

function buildSeedDrivingEthicsLogs() {
  const now = new Date().toISOString();
  return [
    {
      id: 'drv-seed-1',
      detective_code: 'DK-D101',
      feed_true_positive: 3,
      feed_false_positive: 0,
      feed_total_manipulative: 4,
      feed_total_real: 2,
      feed_reaction_time_ms: 4120,
      ethics_decision_score: 85,
      value_filter_usage: 9,
      total_percent: 82,
      passed: true,
      details_json: { feed_reason_correct: 3 },
      created_at: now,
    },
    {
      id: 'drv-seed-2',
      detective_code: 'DK-D102',
      feed_true_positive: 4,
      feed_false_positive: 0,
      feed_total_manipulative: 4,
      feed_total_real: 2,
      feed_reaction_time_ms: 3480,
      ethics_decision_score: 100,
      value_filter_usage: 12,
      total_percent: 100,
      passed: true,
      details_json: { feed_reason_correct: 4 },
      created_at: now,
    },
    {
      id: 'drv-seed-3',
      detective_code: 'DK-D103',
      feed_true_positive: 2,
      feed_false_positive: 1,
      feed_total_manipulative: 4,
      feed_total_real: 2,
      feed_reaction_time_ms: 4890,
      ethics_decision_score: 70,
      value_filter_usage: 6,
      total_percent: 62,
      passed: false,
      details_json: { feed_reason_correct: 2 },
      created_at: now,
    },
    {
      id: 'drv-seed-4',
      detective_code: 'DK-D104',
      feed_true_positive: 4,
      feed_false_positive: 1,
      feed_total_manipulative: 4,
      feed_total_real: 2,
      feed_reaction_time_ms: 3910,
      ethics_decision_score: 85,
      value_filter_usage: 10,
      total_percent: 85,
      passed: true,
      details_json: { feed_reason_correct: 3 },
      created_at: now,
    },
    {
      id: 'drv-seed-5',
      detective_code: 'DK-JURI',
      feed_true_positive: 4,
      feed_false_positive: 0,
      feed_total_manipulative: 4,
      feed_total_real: 2,
      feed_reaction_time_ms: 3250,
      ethics_decision_score: 100,
      value_filter_usage: 12,
      total_percent: 100,
      passed: true,
      details_json: { feed_reason_correct: 4 },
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
  const existingDriving = readLocal(STORAGE_KEYS.DRIVING_ETHICS, null);
  if (!existingDriving) {
    writeLocal(STORAGE_KEYS.DRIVING_ETHICS, buildSeedDrivingEthicsLogs());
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

export async function saveDrivingEthicsLog(logData) {
  ensureSeeded();
  const entry = {
    id: `drv-${Date.now()}`,
    created_at: new Date().toISOString(),
    feed_total_manipulative: 4,
    feed_total_real: 2,
    details_json: {
      feed_reason_correct: logData.feed_reason_correct ?? 0,
      card_logs: logData.card_logs || [],
      dilemma_logs: logData.dilemma_logs || [],
    },
    ...logData,
  };
  const list = readLocal(STORAGE_KEYS.DRIVING_ETHICS, []);
  writeLocal(STORAGE_KEYS.DRIVING_ETHICS, [entry, ...list]);

  await saveModuleInteraction({
    detective_code: entry.detective_code,
    module_id: 'modul-5',
    interaction_type: 'driving_ethics_exam',
    score: Math.round(entry.total_percent || 0),
    payload: {
      feed_true_positive: entry.feed_true_positive,
      feed_false_positive: entry.feed_false_positive,
      feed_total_manipulative: entry.feed_total_manipulative,
      feed_total_real: entry.feed_total_real,
      feed_reaction_time_ms: entry.feed_reaction_time_ms,
      ethics_decision_score: entry.ethics_decision_score,
      value_filter_usage: entry.value_filter_usage,
      passed: entry.passed,
    },
  });

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data: studentRow } = await supabase
        .from('students')
        .select('id')
        .eq('detective_code', entry.detective_code)
        .maybeSingle();

      await supabase.from('driving_ethics_logs').insert({
        student_id: studentRow?.id || null,
        detective_code: entry.detective_code,
        feed_true_positive: entry.feed_true_positive,
        feed_false_positive: entry.feed_false_positive,
        feed_total_manipulative: entry.feed_total_manipulative,
        feed_total_real: entry.feed_total_real,
        feed_reaction_time_ms: entry.feed_reaction_time_ms,
        ethics_decision_score: entry.ethics_decision_score,
        value_filter_usage: entry.value_filter_usage,
        passed: Boolean(entry.passed),
        details_json: entry.details_json || {},
      });
    } catch {
      // Yerel kayıt yeterli
    }
  }

  return entry;
}

export async function getDrivingEthicsLogs(detectiveCode = null) {
  ensureSeeded();
  if (isSupabaseConfigured && navigator.onLine) {
    try {
      let query = supabase.from('driving_ethics_logs').select('*').order('created_at', { ascending: false });
      if (detectiveCode) query = query.eq('detective_code', detectiveCode);
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Yerel yedeğe dön
    }
  }
  const list = readLocal(STORAGE_KEYS.DRIVING_ETHICS, []);
  return detectiveCode ? list.filter((item) => item.detective_code === detectiveCode) : list;
}

export function exportAllLocalDataJson() {
  ensureSeeded();
  return {
    exportedAt: new Date().toISOString(),
    students: readLocal(STORAGE_KEYS.STUDENTS, []),
    assessments: readLocal(STORAGE_KEYS.ASSESSMENTS, []),
    interactions: readLocal(STORAGE_KEYS.INTERACTIONS, []),
    drivingEthicsLogs: readLocal(STORAGE_KEYS.DRIVING_ETHICS, []),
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
  if (Array.isArray(payload.drivingEthicsLogs)) writeLocal(STORAGE_KEYS.DRIVING_ETHICS, payload.drivingEthicsLogs);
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
