import { supabase, isSupabaseConfigured } from './supabaseClient.js';
import { PROMPT_LOGBOOK_ENTRIES } from '../data/promptLogbookData.js';
import { RANKS } from '../data/contentConfig.js';
import { DEFAULT_MODULE_LOCKS } from '../utils/moduleLocks.js';

const ENV = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
const ACTIVE_SESSION_KEY = 'de101_active_session_v1';
const DEMO_PROFILE_SESSION_KEY = 'de101_demo_profile_v1';

let explicitDemoSessionOverride = null;

function isOnlineBrowser() {
  return typeof navigator !== 'undefined' && Boolean(navigator.onLine);
}

export function setDemoSessionActive(flag) {
  if (flag === null || flag === undefined) {
    explicitDemoSessionOverride = null;
    return;
  }
  explicitDemoSessionOverride = Boolean(flag);
}

export function isJuryDemoSession(options = {}) {
  if (options?.role === 'jury_demo' || options?.isDemo === true) return true;
  if (options?.role && options.role !== 'jury_demo' && options?.isDemo !== true) return false;
  if (explicitDemoSessionOverride !== null) return explicitDemoSessionOverride;
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      const raw = window.sessionStorage.getItem(ACTIVE_SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.role === 'jury_demo' || parsed?.detective_code === 'DK-JURI') {
          return true;
        }
      }
    } catch {
      return false;
    }
  }
  return false;
}

function readSessionDemoProfile() {
  if (typeof window === 'undefined' || !window.sessionStorage) return null;
  try {
    const raw = window.sessionStorage.getItem(DEMO_PROFILE_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSessionDemoProfile(profile) {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    if (profile) {
      window.sessionStorage.setItem(DEMO_PROFILE_SESSION_KEY, JSON.stringify(profile));
    } else {
      window.sessionStorage.removeItem(DEMO_PROFILE_SESSION_KEY);
    }
  } catch {
    // Sessiz geç
  }
}

const STORAGE_KEYS = {
  STUDENTS: 'de101_students_v3',
  ASSESSMENTS: 'de101_assessments_v3',
  PHASE7_ASSESSMENTS: 'de101_phase7_assessments_v1',
  INTERACTIONS: 'de101_interactions_v5',
  PORTAL_SETTINGS: 'de101_portal_settings_v1',
  AI_LOGS: 'de101_ai_logs_v1',
  DRIVING_ETHICS: 'de101_driving_ethics_v3',
  MODULE5_RESULTS: 'de101_module5_results_v1',
};

const DEFAULT_SETTINGS = {
  inviteCodeDeney: (ENV.VITE_INVITE_CODE_DENEY || 'DENEY2027').trim().toUpperCase(),
  inviteCodeKontrol: (ENV.VITE_INVITE_CODE_KONTROL || 'KONTROL2027').trim().toUpperCase(),
  unlockControlAfterPostTest: false,
  moduleLocks: {
    ...DEFAULT_MODULE_LOCKS,
  },
};

function getIsolatedDefaultSettings() {
  return {
    ...DEFAULT_SETTINGS,
    moduleLocks: { ...DEFAULT_SETTINGS.moduleLocks },
  };
}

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

const SEED_AVATAR_GENDER_MAP = {
  'DK-D101': 'erkek',
  'DK-D102': 'kiz',
  'DK-D103': 'erkek',
  'DK-D104': 'kiz',
  'DK-D105': 'erkek',
  'DK-K201': 'kiz',
  'DK-K202': 'erkek',
  'DK-K203': 'kiz',
  'DK-K204': 'erkek',
  'DK-K205': 'kiz',
  'DK-JURI': 'kiz',
  'DK-A001': 'kiz',
};

function normalizeAvatarGender(gender) {
  return gender === 'erkek' ? 'erkek' : 'kiz';
}

function isMissingAvatarGenderColumnError(error) {
  if (!error) return false;
  const code = String(error.code || '');
  const message = String(error.message || '');
  const details = String(error.details || '');
  const hint = String(error.hint || '');
  return (
    code === 'PGRST204' ||
    code === '42703' ||
    /avatar_gender/i.test(message) ||
    /avatar_gender/i.test(details) ||
    /avatar_gender/i.test(hint)
  );
}

function buildSeedStudents() {
  const defaultPinHash = hashPin('1234');
  const adminPinRaw = String(ENV.VITE_ADMIN_PIN || '').trim();
  const adminPinHash = adminPinRaw ? hashPin(adminPinRaw) : null;
  const juryPinHash = hashPin('2027');
  const now = new Date().toISOString();

  const deneySamples = [
    {
      detective_code: 'DK-D101',
      grade: 6,
      xp: 750,
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3'],
      glare_profile: { modul1: 100, modul2: 100, modul3: 100, modul4: 50, modul5: 50, gorselSuphe: 100, baglamKontrolu: 100, ucSaniyeFreni: 100, kanitUretimi: 50 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
    },
    {
      detective_code: 'DK-D102',
      grade: 7,
      xp: 1250,
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi', 'bilissel-mimar'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'],
      glare_profile: { modul1: 100, modul2: 100, modul3: 100, modul4: 100, modul5: 100, gorselSuphe: 100, baglamKontrolu: 100, ucSaniyeFreni: 100, kanitUretimi: 100 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
    },
    {
      detective_code: 'DK-D103',
      grade: 6,
      xp: 250,
      badges: ['kanit-gozu'],
      completed_modules: ['modul-0', 'modul-1'],
      glare_profile: { modul1: 100, modul2: 50, modul3: 0, modul4: 50, modul5: 50, gorselSuphe: 100, baglamKontrolu: 50, ucSaniyeFreni: 0, kanitUretimi: 50 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 0, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 0, kanitUretimi: 50 },
    },
    {
      detective_code: 'DK-D104',
      grade: 8,
      xp: 500,
      badges: ['kanit-gozu', 'baglam-dedektifi'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2'],
      glare_profile: { modul1: 100, modul2: 100, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 100, baglamKontrolu: 100, ucSaniyeFreni: 50, kanitUretimi: 50 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
    },
    {
      detective_code: 'DK-D105',
      grade: 7,
      xp: 0,
      badges: [],
      completed_modules: ['modul-0'],
      glare_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
    },
  ].map((s) => ({
    ...s,
    pin_hash: defaultPinHash,
    role: 'deney',
    group_type: 'deney',
    avatar_gender: SEED_AVATAR_GENDER_MAP[s.detective_code] || 'kiz',
    consent_confirmed: true,
    rank_title: calculateRankFromXp(s.xp),
    created_at: now,
    updated_at: now,
  }));

  const kontrolSamples = [
    { detective_code: 'DK-K201', grade: 6, pre: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K202', grade: 7, pre: { modul1: 50, modul2: 0, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 0, ucSaniyeFreni: 50, kanitUretimi: 50 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K203', grade: 6, pre: { modul1: 50, modul2: 50, modul3: 0, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 0, kanitUretimi: 50 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K204', grade: 8, pre: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 0, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 25 }, completed_modules: ['modul-0'], xp: 0 },
    { detective_code: 'DK-K205', grade: 7, pre: { modul1: 50, modul2: 50, modul3: 0, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 0, kanitUretimi: 50 }, completed_modules: [], xp: 0 },
  ].map((s) => ({
    detective_code: s.detective_code,
    pin_hash: defaultPinHash,
    role: 'kontrol',
    grade: s.grade,
    group_type: 'kontrol',
    avatar_gender: SEED_AVATAR_GENDER_MAP[s.detective_code] || 'kiz',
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
      avatar_gender: SEED_AVATAR_GENDER_MAP['DK-JURI'],
      consent_confirmed: true,
      xp: 1000,
      rank_title: calculateRankFromXp(1000),
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4'],
      glare_profile: { modul1: 100, modul2: 100, modul3: 100, modul4: 50, modul5: 50, gorselSuphe: 100, baglamKontrolu: 100, ucSaniyeFreni: 100, kanitUretimi: 50 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
      created_at: now,
      updated_at: now,
    },
    {
      detective_code: 'DK-A001',
      pin_hash: adminPinHash,
      role: 'admin',
      grade: 8,
      group_type: 'admin',
      avatar_gender: SEED_AVATAR_GENDER_MAP['DK-A001'],
      consent_confirmed: true,
      xp: 1250,
      rank_title: '15 Yaş Öncesi Dijital Ehliyet Sahibi',
      badges: ['kanit-gozu', 'baglam-dedektifi', 'uc-saniye-kalkani', 'hakikat-kaziyicisi', 'bilissel-mimar'],
      completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'],
      glare_profile: { modul1: 100, modul2: 100, modul3: 100, modul4: 100, modul5: 100, gorselSuphe: 100, baglamKontrolu: 100, ucSaniyeFreni: 100, kanitUretimi: 100 },
      baseline_profile: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, gorselSuphe: 50, baglamKontrolu: 50, ucSaniyeFreni: 50, kanitUretimi: 50 },
      created_at: now,
      updated_at: now,
    },
  ];

  return [...deneySamples, ...kontrolSamples, ...specialProfiles];
}

function buildSeedAssessments() {
  const now = new Date().toISOString();
  return [
    {
      id: 'asm-1',
      detective_code: 'DK-D101',
      test_type: 'on_test',
      total_score: 50,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 4850 },
      duration_seconds: 410,
      created_at: now,
    },
    {
      id: 'asm-2',
      detective_code: 'DK-D101',
      test_type: 'son_test',
      total_score: 90,
      max_score: 100,
      subscores: { modul1: 100, modul2: 100, modul3: 100, modul4: 50, modul5: 100, avg_reaction_time_ms: 3420 },
      duration_seconds: 320,
      created_at: now,
    },
    {
      id: 'asm-3',
      detective_code: 'DK-D102',
      test_type: 'on_test',
      total_score: 50,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 5120 },
      duration_seconds: 395,
      created_at: now,
    },
    {
      id: 'asm-4',
      detective_code: 'DK-D102',
      test_type: 'son_test',
      total_score: 100,
      max_score: 100,
      subscores: { modul1: 100, modul2: 100, modul3: 100, modul4: 100, modul5: 100, avg_reaction_time_ms: 3180 },
      duration_seconds: 295,
      created_at: now,
    },
    {
      id: 'asm-5',
      detective_code: 'DK-D103',
      test_type: 'on_test',
      total_score: 40,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 0, modul4: 50, modul5: 50, avg_reaction_time_ms: 5600 },
      duration_seconds: 430,
      created_at: now,
    },
    {
      id: 'asm-6',
      detective_code: 'DK-K201',
      test_type: 'on_test',
      total_score: 50,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 5200 },
      duration_seconds: 425,
      created_at: now,
    },
    {
      id: 'asm-7',
      detective_code: 'DK-K201',
      test_type: 'son_test',
      total_score: 50,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 5050 },
      duration_seconds: 410,
      created_at: now,
    },
    {
      id: 'asm-8',
      detective_code: 'DK-K202',
      test_type: 'on_test',
      total_score: 40,
      max_score: 100,
      subscores: { modul1: 50, modul2: 0, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 5340 },
      duration_seconds: 440,
      created_at: now,
    },
    {
      id: 'asm-9',
      detective_code: 'DK-K202',
      test_type: 'son_test',
      total_score: 50,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 5180 },
      duration_seconds: 415,
      created_at: now,
    },
    {
      id: 'asm-10',
      detective_code: 'DK-JURI',
      test_type: 'on_test',
      total_score: 50,
      max_score: 100,
      subscores: { modul1: 50, modul2: 50, modul3: 50, modul4: 50, modul5: 50, avg_reaction_time_ms: 4720 },
      duration_seconds: 380,
      created_at: now,
    },
    // 8 Maddelik Likert (M1-M6 düz, M7-M8 ters puan: 6 - raw; aralık 8-40)
    {
      id: 'asm-11',
      detective_code: 'DK-D101',
      test_type: 'likert_olcek',
      total_score: 30,
      max_score: 40,
      subscores: { relative_deprivation_avg: 3.75 },
      answers: { M1: 4, M2: 4, M3: 3, M4: 4, M5: 4, M6: 3, M7: 2, M8: 2 },
      duration_seconds: 120,
      created_at: now,
    },
    {
      id: 'asm-12',
      detective_code: 'DK-D101',
      test_type: 'likert_son',
      total_score: 15,
      max_score: 40,
      subscores: { relative_deprivation_avg: 1.88 },
      answers: { M1: 2, M2: 2, M3: 2, M4: 2, M5: 2, M6: 2, M7: 5, M8: 4 },
      duration_seconds: 110,
      created_at: now,
    },
    {
      id: 'asm-13',
      detective_code: 'DK-D102',
      test_type: 'likert_olcek',
      total_score: 28,
      max_score: 40,
      subscores: { relative_deprivation_avg: 3.5 },
      answers: { M1: 4, M2: 4, M3: 3, M4: 3, M5: 4, M6: 3, M7: 2, M8: 3 },
      duration_seconds: 115,
      created_at: now,
    },
    {
      id: 'asm-14',
      detective_code: 'DK-D102',
      test_type: 'likert_son',
      total_score: 12,
      max_score: 40,
      subscores: { relative_deprivation_avg: 1.5 },
      answers: { M1: 1, M2: 2, M3: 1, M4: 2, M5: 2, M6: 1, M7: 5, M8: 4 },
      duration_seconds: 95,
      created_at: now,
    },
    {
      id: 'asm-15',
      detective_code: 'DK-K201',
      test_type: 'likert_olcek',
      total_score: 29,
      max_score: 40,
      subscores: { relative_deprivation_avg: 3.63 },
      answers: { M1: 4, M2: 4, M3: 4, M4: 3, M5: 4, M6: 3, M7: 2, M8: 3 },
      duration_seconds: 130,
      created_at: now,
    },
    {
      id: 'asm-16',
      detective_code: 'DK-K201',
      test_type: 'likert_son',
      total_score: 28,
      max_score: 40,
      subscores: { relative_deprivation_avg: 3.5 },
      answers: { M1: 4, M2: 3, M3: 4, M4: 3, M5: 4, M6: 3, M7: 2, M8: 3 },
      duration_seconds: 125,
      created_at: now,
    },
  ];
}

function buildSeedInteractions() {
  const now = new Date().toISOString();
  return [
    {
      id: 'int-seed-m1-1',
      detective_code: 'DK-D101',
      module_id: 'modul-1',
      module_no: 1,
      item_id: 'm1_t1',
      interaction_type: 'modul1_case_completed',
      score: 3,
      payload: { first_glance_choice: 'evet_gercek', first_glance_fooled: true, first_glance_ms: 3120, found_count: 3, wrong_clicks: 1, case_duration_sec: 46 },
      created_at: now,
    },
    {
      id: 'int-seed-m1-2',
      detective_code: 'DK-D101',
      module_id: 'modul-1',
      module_no: 1,
      item_id: 'm1_closing',
      interaction_type: 'modul1_closing',
      score: 6,
      payload: { classification_score: 6, classification_attempts: 7, selected_values: ['val-durustluk', 'val-miras'], reflection_text: '1890 Osmanlı çarşısında klima görmek beni çok şaşırttı.' },
      created_at: now,
    },
    {
      id: 'int-seed-m2-1',
      detective_code: 'DK-D101',
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_s1',
      interaction_type: 'modul2_curtain_scenario',
      score: 1,
      payload: { scenario_id: 'S1', caseId: 'm2_s1', initial_frame: 'A (Soğuk/Tekinsiz)', initial_adjectives: ['Şüpheli', 'Gizemli'], initial_polarized_count: 2, false_memory_errors: 1, final_adjectives: ['Sıradan', 'Dikkatli'], final_polarized_count: 0, polarized_bias_shift: 2, slider_interactions: 4, duration_sec: 52 },
      created_at: now,
    },
    {
      id: 'int-seed-m2-2',
      detective_code: 'DK-D101',
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_cross_exam',
      interaction_type: 'modul2_cross_exam',
      score: 6,
      payload: { cross_exam_score: 6, attempts: 6 },
      created_at: now,
    },
    {
      id: 'int-seed-m2-3',
      detective_code: 'DK-D101',
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_closing',
      interaction_type: 'modul2_closing',
      score: 6,
      payload: { selected_values: ['m2-val-adalet', 'm2-val-akil'], reflection_text: 'Merdivendeki tiyatro provası sahnesi ışığa göre tamamen değişti.' },
      created_at: now,
    },
    {
      id: 'int-seed-m2-4',
      detective_code: 'DK-D102',
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_s2',
      interaction_type: 'modul2_curtain_scenario',
      score: 2,
      payload: { scenario_id: 'S2', caseId: 'm2_s2', initial_frame: 'B (Sıcak/Halo)', initial_adjectives: ['Mucizevi', 'Lüks'], initial_polarized_count: 2, false_memory_errors: 0, final_adjectives: ['Plastik', 'Standart'], final_polarized_count: 0, polarized_bias_shift: 2, slider_interactions: 3, duration_sec: 41 },
      created_at: now,
    },
    {
      id: 'int-seed-m2-5',
      detective_code: 'DK-D102',
      module_id: 'modul-2',
      module_no: 2,
      item_id: 'm2_cross_exam',
      interaction_type: 'modul2_cross_exam',
      score: 6,
      payload: { cross_exam_score: 6, attempts: 6 },
      created_at: now,
    },
    {
      id: 'int-seed-m3-1',
      detective_code: 'DK-D101',
      module_id: 'modul-3',
      module_no: 3,
      item_id: 'm3_v1',
      interaction_type: 'modul3_reel_completed',
      score: 4,
      payload: { videoCode: 'V1', freeze_time_ms: 2400, early_freeze: true, mute_used: true, fallacy_hits: 3, distractor_errors: 0, fallacy_type_correct: true, used_video_fallback: true, duration_sec: 38 },
      created_at: now,
    },
    {
      id: 'int-seed-m3-2',
      detective_code: 'DK-D101',
      module_id: 'modul-3',
      module_no: 3,
      item_id: 'm3_matching',
      interaction_type: 'modul3_matching',
      score: 6,
      payload: { matching_score: 6, attempts: 7 },
      created_at: now,
    },
    {
      id: 'int-seed-m3-3',
      detective_code: 'DK-D101',
      module_id: 'modul-3',
      module_no: 3,
      item_id: 'm3_closing',
      interaction_type: 'modul3_closing',
      score: 6,
      payload: { selected_values: ['m3-val-ozdenetim', 'm3-val-sorumluluk'], reflection_text: 'Müzik ve zıplayan yazılar gidince cümlede kanıt olmadığını fark ettim.' },
      created_at: now,
    },
    {
      id: 'int-seed-m3-4',
      detective_code: 'DK-D102',
      module_id: 'modul-3',
      module_no: 3,
      item_id: 'm3_v2',
      interaction_type: 'modul3_reel_completed',
      score: 4,
      payload: { videoCode: 'V2', freeze_time_ms: 1950, early_freeze: true, mute_used: true, fallacy_hits: 2, distractor_errors: 0, fallacy_type_correct: true, used_video_fallback: true, duration_sec: 34 },
      created_at: now,
    },
    {
      id: 'int-seed-m4-1',
      detective_code: 'DK-D102',
      module_id: 'modul-4',
      module_no: 4,
      item_id: 'm4_k1',
      interaction_type: 'modul4_scratch_scene',
      score: 3,
      payload: {
        sceneCode: 'K1',
        caseId: 'm4_k1',
        domain: 'Çalışma Ortamı',
        pre_scratch_deprivation: 3,
        post_scratch_deprivation: 1,
        deprivation_drop: 2,
        scratch_percent: 78,
        scratch_duration_sec: 8,
        tricks_selected: ['dekor', 'isik'],
        tricks_correct_count: 2,
        duration_sec: 39,
      },
      created_at: now,
    },
    {
      id: 'int-seed-m4-2',
      detective_code: 'DK-D102',
      module_id: 'modul-4',
      module_no: 4,
      item_id: 'm4_k2',
      interaction_type: 'modul4_scratch_scene',
      score: 3,
      payload: {
        sceneCode: 'K2',
        caseId: 'm4_k2',
        domain: 'Beslenme ve Tüketim',
        pre_scratch_deprivation: 2,
        post_scratch_deprivation: 1,
        deprivation_drop: 1,
        scratch_percent: 72,
        scratch_duration_sec: 7,
        tricks_selected: ['dekor', 'isik'],
        tricks_correct_count: 2,
        duration_sec: 34,
      },
      created_at: now,
    },
    {
      id: 'int-seed-m4-3',
      detective_code: 'DK-D102',
      module_id: 'modul-4',
      module_no: 4,
      item_id: 'm4_matching',
      interaction_type: 'modul4_matching',
      score: 6,
      payload: { matching_score: 6, attempts: 6 },
      created_at: now,
    },
    {
      id: 'int-seed-m4-4',
      detective_code: 'DK-D102',
      module_id: 'modul-4',
      module_no: 4,
      item_id: 'm4_closing',
      interaction_type: 'modul4_closing',
      score: 6,
      payload: {
        selected_values: ['m4-val-mutevazilik', 'm4-val-tasarruf'],
        reflection_text: 'Kusursuz çalışma odasının aslında küçük bir köşe olduğunu görmek içimi rahatlattı.',
        total_xp_reached: 1000,
      },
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

function buildSeedPhase7Assessments() {
  const now = new Date().toISOString();
  return [
    {
      id: 'p7-pre-d101',
      student_code: 'DK-D101',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'pre',
      dim1_score: 2,
      dim2_score: 1,
      dim3_score: 1,
      dim4_score: 2,
      total_cognitive_score: 6,
      likert_raw_items: { y1: 4, y2: 4, y3: 3, y4: 4, y5: 4, y6: 2, y7: 4, y8: 2 },
      likert_scored_items: { y1: 4, y2: 4, y3: 3, y4: 4, y5: 4, y6: 4, y7: 4, y8: 4 },
      deprivation_total: 31,
      duration_sec: 410,
      item_answers: [],
      created_at: now,
    },
    {
      id: 'p7-post-d101',
      student_code: 'DK-D101',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'post',
      dim1_score: 3,
      dim2_score: 3,
      dim3_score: 3,
      dim4_score: 2,
      total_cognitive_score: 11,
      likert_raw_items: { y1: 2, y2: 2, y3: 2, y4: 2, y5: 2, y6: 5, y7: 2, y8: 4 },
      likert_scored_items: { y1: 2, y2: 2, y3: 2, y4: 2, y5: 2, y6: 1, y7: 2, y8: 2 },
      deprivation_total: 15,
      duration_sec: 320,
      item_answers: [],
      created_at: now,
    },
    {
      id: 'p7-pre-d102',
      student_code: 'DK-D102',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'pre',
      dim1_score: 1,
      dim2_score: 2,
      dim3_score: 1,
      dim4_score: 1,
      total_cognitive_score: 5,
      likert_raw_items: { y1: 4, y2: 4, y3: 3, y4: 3, y5: 4, y6: 2, y7: 3, y8: 2 },
      likert_scored_items: { y1: 4, y2: 4, y3: 3, y4: 3, y5: 4, y6: 4, y7: 3, y8: 4 },
      deprivation_total: 29,
      duration_sec: 395,
      item_answers: [],
      created_at: now,
    },
    {
      id: 'p7-post-d102',
      student_code: 'DK-D102',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'post',
      dim1_score: 3,
      dim2_score: 3,
      dim3_score: 3,
      dim4_score: 3,
      total_cognitive_score: 12,
      likert_raw_items: { y1: 1, y2: 2, y3: 1, y4: 2, y5: 2, y6: 5, y7: 1, y8: 5 },
      likert_scored_items: { y1: 1, y2: 2, y3: 1, y4: 2, y5: 2, y6: 1, y7: 1, y8: 1 },
      deprivation_total: 11,
      duration_sec: 290,
      item_answers: [],
      created_at: now,
    },
    {
      id: 'p7-pre-k201',
      student_code: 'DK-K201',
      group_name: 'kontrol',
      grade: 6,
      assessment_type: 'pre',
      dim1_score: 2,
      dim2_score: 1,
      dim3_score: 1,
      dim4_score: 2,
      total_cognitive_score: 6,
      likert_raw_items: { y1: 4, y2: 4, y3: 4, y4: 3, y5: 4, y6: 2, y7: 3, y8: 3 },
      likert_scored_items: { y1: 4, y2: 4, y3: 4, y4: 3, y5: 4, y6: 4, y7: 3, y8: 3 },
      deprivation_total: 29,
      duration_sec: 425,
      item_answers: [],
      created_at: now,
    },
    {
      id: 'p7-post-k201',
      student_code: 'DK-K201',
      group_name: 'kontrol',
      grade: 6,
      assessment_type: 'post',
      dim1_score: 2,
      dim2_score: 1,
      dim3_score: 2,
      dim4_score: 1,
      total_cognitive_score: 6,
      likert_raw_items: { y1: 4, y2: 3, y3: 4, y4: 3, y5: 4, y6: 2, y7: 3, y8: 3 },
      likert_scored_items: { y1: 4, y2: 3, y3: 4, y4: 3, y5: 4, y6: 4, y7: 3, y8: 3 },
      deprivation_total: 28,
      duration_sec: 405,
      item_answers: [],
      created_at: now,
    },
  ];
}

function buildSeedModule5Results() {
  const now = new Date().toISOString();
  return [
    {
      id: 'm5-seed-1',
      student_code: 'DK-D101',
      group_name: 'deney',
      grade: 7,
      first_attempt_score: 87.5,
      final_score: 87.5,
      attempt_count: 1,
      impulse_trap_clicks: 0,
      d5_freeze_ms: 2350,
      d6_freeze_ms: 1920,
      avg_video_freeze_ms: 2135,
      passed: true,
      duration_sec: 165,
      stop_details: {},
      created_at: now,
    },
    {
      id: 'm5-seed-2',
      student_code: 'DK-D102',
      group_name: 'deney',
      grade: 7,
      first_attempt_score: 100,
      final_score: 100,
      attempt_count: 1,
      impulse_trap_clicks: 0,
      d5_freeze_ms: 1840,
      d6_freeze_ms: 1690,
      avg_video_freeze_ms: 1765,
      passed: true,
      duration_sec: 142,
      stop_details: {},
      created_at: now,
    },
    {
      id: 'm5-seed-3',
      student_code: 'DK-D103',
      group_name: 'deney',
      grade: 8,
      first_attempt_score: 62.5,
      final_score: 75,
      attempt_count: 2,
      impulse_trap_clicks: 1,
      d5_freeze_ms: 2890,
      d6_freeze_ms: 2410,
      avg_video_freeze_ms: 2650,
      passed: true,
      duration_sec: 215,
      stop_details: {},
      created_at: now,
    },
    {
      id: 'm5-seed-4',
      student_code: 'DK-JURI',
      group_name: 'demo',
      grade: 7,
      first_attempt_score: 100,
      final_score: 100,
      attempt_count: 1,
      impulse_trap_clicks: 0,
      d5_freeze_ms: 1720,
      d6_freeze_ms: 1580,
      avg_video_freeze_ms: 1650,
      passed: true,
      duration_sec: 130,
      stop_details: {},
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

const DEMO_SEED_CODES = new Set([
  'DK-D101',
  'DK-D102',
  'DK-D103',
  'DK-D104',
  'DK-D105',
  'DK-K201',
  'DK-K202',
  'DK-K203',
  'DK-JURI',
  'ADMIN01',
]);

export function ensureSeeded() {
  if (typeof window === 'undefined') return;
  const tagDemo = (rows) => rows.map((r) => ({ ...r, is_demo: true }));

  const existingStudents = readLocal(STORAGE_KEYS.STUDENTS, null);
  if (!Array.isArray(existingStudents) || existingStudents.length === 0) {
    writeLocal(STORAGE_KEYS.STUDENTS, tagDemo(buildSeedStudents()));
  } else {
    const validStudents = existingStudents.filter((s) => s && typeof s === 'object' && !Array.isArray(s));
    if (validStudents.length === 0) {
      writeLocal(STORAGE_KEYS.STUDENTS, tagDemo(buildSeedStudents()));
    } else {
      let changed = validStudents.length !== existingStudents.length;
      const patchedStudents = validStudents.map((s) => {
        let next = s;
        if (DEMO_SEED_CODES.has(next.detective_code) && next.is_demo === undefined) {
          next = { ...next, is_demo: true };
          changed = true;
        }
        if (next.avatar_gender === undefined) {
          next = {
            ...next,
            avatar_gender: SEED_AVATAR_GENDER_MAP[next.detective_code] || 'kiz',
          };
          changed = true;
        }
        if (next.detective_code === 'DK-A001' && next.role === 'admin') {
          const envAdminPin = String(ENV.VITE_ADMIN_PIN || '').trim();
          const expectedAdminHash = envAdminPin ? hashPin(envAdminPin) : null;
          if (next.pin_hash !== expectedAdminHash) {
            next = { ...next, pin_hash: expectedAdminHash };
            changed = true;
          }
        }
        return next;
      });
      if (changed) {
        writeLocal(STORAGE_KEYS.STUDENTS, patchedStudents);
      }
    }
  }

  const seedMap = [
    [STORAGE_KEYS.ASSESSMENTS, buildSeedAssessments],
    [STORAGE_KEYS.INTERACTIONS, buildSeedInteractions],
    [STORAGE_KEYS.DRIVING_ETHICS, buildSeedDrivingEthicsLogs],
    [STORAGE_KEYS.PHASE7_ASSESSMENTS, buildSeedPhase7Assessments],
    [STORAGE_KEYS.MODULE5_RESULTS, buildSeedModule5Results],
  ];
  seedMap.forEach(([key, builder]) => {
    const existing = readLocal(key, null);
    if (!Array.isArray(existing)) {
      writeLocal(key, tagDemo(builder()));
    } else {
      const validRows = existing.filter((item) => item && typeof item === 'object' && !Array.isArray(item));
      if (validRows.length !== existing.length) {
        writeLocal(key, validRows);
      }
    }
  });

  const existingSettings = readLocal(STORAGE_KEYS.PORTAL_SETTINGS, null);
  if (!existingSettings || typeof existingSettings !== 'object' || Array.isArray(existingSettings)) {
    writeLocal(STORAGE_KEYS.PORTAL_SETTINGS, DEFAULT_SETTINGS);
  }
}

export function getIsolatedDemoDataset() {
  const tag = (rows) => rows.map((r) => ({ ...r, is_demo: true }));
  return {
    students: tag(buildSeedStudents()),
    assessments: tag(buildSeedAssessments()),
    phase7Assessments: tag(buildSeedPhase7Assessments()),
    interactions: tag(buildSeedInteractions()),
    drivingEthicsLogs: tag(buildSeedDrivingEthicsLogs()),
    module5Results: tag(buildSeedModule5Results()),
    portalSettings: getIsolatedDefaultSettings(),
  };
}

export function getPortalSettings(options = {}) {
  if (isJuryDemoSession(options)) {
    return getIsolatedDefaultSettings();
  }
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

export async function fetchPortalSettingsFromCloud(options = {}) {
  if (isJuryDemoSession(options)) {
    return getIsolatedDefaultSettings();
  }
  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      const { data, error } = await supabase
        .from('portal_settings')
        .select('*')
        .eq('id', 'global')
        .maybeSingle();
      if (!error && data) {
        const merged = {
          ...DEFAULT_SETTINGS,
          inviteCodeDeney: data.invite_code_deney || DEFAULT_SETTINGS.inviteCodeDeney,
          inviteCodeKontrol: data.invite_code_kontrol || DEFAULT_SETTINGS.inviteCodeKontrol,
          unlockControlAfterPostTest: Boolean(data.unlock_control_after_post_test),
          moduleLocks: {
            ...DEFAULT_SETTINGS.moduleLocks,
            ...(data.module_locks || {}),
          },
        };
        writeLocal(STORAGE_KEYS.PORTAL_SETTINGS, merged);
        return merged;
      }
    } catch {
      // Yerel ayarlara düş
    }
  }
  return getPortalSettings(options);
}

export function updatePortalSettings(patch, options = {}) {
  if (isJuryDemoSession(options)) {
    throw new Error('Jüri Demo modu salt-okunurdur; portal ayarları ve kilitler değiştirilemez.');
  }
  const current = getPortalSettings(options);
  const next = {
    ...current,
    ...patch,
    moduleLocks: {
      ...current.moduleLocks,
      ...(patch?.moduleLocks || {}),
    },
  };
  writeLocal(STORAGE_KEYS.PORTAL_SETTINGS, next);

  if (isSupabaseConfigured && isOnlineBrowser()) {
    supabase
      .from('portal_settings')
      .upsert(
        {
          id: 'global',
          invite_code_deney: next.inviteCodeDeney,
          invite_code_kontrol: next.inviteCodeKontrol,
          unlock_control_after_post_test: Boolean(next.unlockControlAfterPostTest),
          module_locks: next.moduleLocks,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )
      .then(() => {})
      .catch(() => {});
  }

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
  return {
    ...safe,
    avatar_gender: normalizeAvatarGender(safe.avatar_gender),
  };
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

export async function getAllStudents(options = {}) {
  if (isJuryDemoSession(options)) {
    return getIsolatedDemoDataset().students.map(sanitizeStudent);
  }
  ensureSeeded();
  const localStudents = readLocal(STORAGE_KEYS.STUDENTS, []);
  if (isSupabaseConfigured && isOnlineBrowser()) {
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

export async function getStudentByCode(detectiveCode, options = {}) {
  const code = String(detectiveCode || '').trim().toUpperCase();
  if (!code) return null;

  if (code === 'DK-JURI' || isJuryDemoSession(options)) {
    if (code === 'DK-JURI') {
      const sessionDemo = readSessionDemoProfile();
      if (sessionDemo && sessionDemo.detective_code === 'DK-JURI') {
        return sanitizeStudent(sessionDemo);
      }
    }
    const foundDemo = getIsolatedDemoDataset().students.find((s) => s.detective_code === code);
    return sanitizeStudent(foundDemo);
  }

  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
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

export async function registerStudent({ grade, inviteCode, pin, consentConfirmed, avatarGender = 'kiz' }) {
  ensureSeeded();
  const settings = getPortalSettings();
  const cleanInvite = String(inviteCode || '').trim().toUpperCase();
  const cleanPin = String(pin || '').trim();
  const parsedGrade = Number(grade);
  const rawGender = avatarGender === undefined || avatarGender === null || avatarGender === '' ? 'kiz' : String(avatarGender).trim();

  if (!['kiz', 'erkek'].includes(rawGender)) {
    throw new Error('Lütfen geçerli bir başlangıç karakteri seç (kiz veya erkek).');
  }
  const normalizedGender = normalizeAvatarGender(rawGender);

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
    avatar_gender: normalizedGender,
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
      const { error } = await supabase.from('students').insert(dbPayload);
      if (error && isMissingAvatarGenderColumnError(error)) {
        const { avatar_gender: _ag, ...compatPayload } = dbPayload;
        await supabase.from('students').insert(compatPayload);
      }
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

  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      const { data, error } = await supabase.from('students').select('*').eq('detective_code', code).maybeSingle();
      if (!error && data) {
        if (data.role === 'admin' && !data.pin_hash) {
          throw new Error(
            'Yönetici PIN kodu (VITE_ADMIN_PIN) bu ortamda tanımlanmamış. Lütfen .env dosyasında VITE_ADMIN_PIN değerini ayarlayıp uygulamayı yeniden başlatın.'
          );
        }
        if (!data.pin_hash || data.pin_hash !== expectedHash) {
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
  if (found.role === 'admin' && !found.pin_hash) {
    throw new Error(
      'Yönetici PIN kodu (VITE_ADMIN_PIN) bu ortamda tanımlanmamış. Lütfen .env dosyasında VITE_ADMIN_PIN değerini ayarlayıp uygulamayı yeniden başlatın.'
    );
  }
  if (!found.pin_hash || found.pin_hash !== expectedHash) {
    throw new Error('Girdiğin 4 haneli PIN kodu eşleşmedi. Tekrar dene.');
  }
  return sanitizeStudent(found);
}

export async function updateStudentProgress(detectiveCode, patch, options = {}) {
  const code = String(detectiveCode || '').trim().toUpperCase();
  const now = new Date().toISOString();
  const normalizedPatch = { ...(patch || {}) };
  if (normalizedPatch.avatar_gender !== undefined) {
    normalizedPatch.avatar_gender = normalizeAvatarGender(normalizedPatch.avatar_gender);
  }

  // ER-01: Jüri Demo oturumu gerçek Supabase / localStorage kayıtlarını asla değiştirmez
  if (code === 'DK-JURI' || isJuryDemoSession(options)) {
    const baseDemo =
      (code === 'DK-JURI' ? readSessionDemoProfile() : null) ||
      getIsolatedDemoDataset().students.find((s) => s.detective_code === code) || {
        detective_code: code,
        role: 'jury_demo',
        group_type: 'demo',
      };
    const nextDemo = {
      ...baseDemo,
      ...normalizedPatch,
      updated_at: now,
    };
    if (code === 'DK-JURI') {
      writeSessionDemoProfile(nextDemo);
    }
    return sanitizeStudent(nextDemo);
  }

  ensureSeeded();
  const students = readLocal(STORAGE_KEYS.STUDENTS, []);
  const idx = students.findIndex((s) => s.detective_code === code);

  let updated = null;
  if (idx !== -1) {
    updated = {
      ...students[idx],
      ...normalizedPatch,
      updated_at: now,
    };
    students[idx] = updated;
    writeLocal(STORAGE_KEYS.STUDENTS, students);
  }

  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      const source = updated || normalizedPatch;
      const dbPatch = {
        updated_at: now,
      };
      if (source.xp !== undefined) dbPatch.xp = Number(source.xp || 0);
      if (source.rank_title !== undefined) dbPatch.rank_title = source.rank_title || RANKS[0].title;
      if (source.badges !== undefined) dbPatch.badges = Array.isArray(source.badges) ? source.badges : [];
      if (source.completed_modules !== undefined) {
        dbPatch.completed_modules = Array.isArray(source.completed_modules) ? source.completed_modules : [];
      }
      if (source.module5Unlocked !== undefined || source.module5_unlocked !== undefined) {
        dbPatch.module5_unlocked = Boolean(source.module5Unlocked || source.module5_unlocked);
      }
      if (source.glare_profile !== undefined) dbPatch.glare_profile = source.glare_profile || {};
      if (source.baseline_profile !== undefined) dbPatch.baseline_profile = source.baseline_profile || {};
      if (normalizedPatch.avatar_gender !== undefined || source.avatar_gender !== undefined) {
        dbPatch.avatar_gender = normalizeAvatarGender(
          normalizedPatch.avatar_gender !== undefined ? normalizedPatch.avatar_gender : source.avatar_gender
        );
      }

      const { error } = await supabase.from('students').update(dbPatch).eq('detective_code', code);
      if (error && isMissingAvatarGenderColumnError(error)) {
        const { avatar_gender: _ag, ...compatPatch } = dbPatch;
        await supabase.from('students').update(compatPatch).eq('detective_code', code);
      }
    } catch {
      // Yerel güncelleme korundu
    }
  }

  return sanitizeStudent(updated);
}

export async function saveAssessmentResult(result, options = {}) {
  const entry = {
    id: `asm-${Date.now()}`,
    created_at: new Date().toISOString(),
    ...result,
  };
  if (isJuryDemoSession(options) || entry.detective_code === 'DK-JURI') {
    return { ...entry, is_demo: true };
  }
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.ASSESSMENTS, []);
  const SINGLE_RECORD_TYPES = new Set(['on_test', 'son_test', 'likert_olcek', 'likert_son']);
  if (SINGLE_RECORD_TYPES.has(entry.test_type)) {
    const existing = list.find(
      (r) => r.detective_code === entry.detective_code && r.test_type === entry.test_type
    );
    if (existing) {
      return existing;
    }
  }
  writeLocal(STORAGE_KEYS.ASSESSMENTS, [...list, entry]);

  if (isSupabaseConfigured && isOnlineBrowser()) {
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

export async function getAssessmentResults(detectiveCode = null, options = {}) {
  if (isJuryDemoSession(options)) {
    const demoList = getIsolatedDemoDataset().assessments;
    return detectiveCode ? demoList.filter((item) => item.detective_code === detectiveCode) : demoList;
  }
  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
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

export async function saveModuleInteraction(interaction, options = {}) {
  let inferredModuleNo = interaction.module_no;
  if (inferredModuleNo === undefined || inferredModuleNo === null) {
    if (interaction.module_id?.startsWith('modul-')) {
      const parsedNo = Number(interaction.module_id.replace('modul-', ''));
      inferredModuleNo = Number.isFinite(parsedNo) ? parsedNo : null;
    } else {
      inferredModuleNo = null;
    }
  }

  const entry = {
    id: `int-${Date.now()}`,
    created_at: new Date().toISOString(),
    module_no: inferredModuleNo,
    item_id: interaction.item_id || interaction.payload?.caseId || interaction.interaction_type || 'item',
    ...interaction,
  };
  if (isJuryDemoSession(options) || entry.detective_code === 'DK-JURI') {
    return { ...entry, is_demo: true };
  }
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.INTERACTIONS, []);
  writeLocal(STORAGE_KEYS.INTERACTIONS, [...list, entry]);

  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      const dbRow = {
        detective_code: entry.detective_code,
        module_id: entry.module_id,
        interaction_type: entry.interaction_type,
        score: entry.score || 0,
        payload: entry.payload || {},
      };
      if (entry.module_no >= 0 && entry.module_no <= 5) {
        dbRow.module_no = entry.module_no;
      }
      if (entry.item_id) {
        dbRow.item_id = entry.item_id;
      }
      await supabase.from('module_interactions').insert(dbRow);
    } catch {
      // Yerel yedek
    }
  }
  return entry;
}

export async function getModuleInteractions(detectiveCode = null, options = {}) {
  if (isJuryDemoSession(options)) {
    const demoList = getIsolatedDemoDataset().interactions;
    return detectiveCode ? demoList.filter((item) => item.detective_code === detectiveCode) : demoList;
  }
  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      let query = supabase.from('module_interactions').select('*').order('created_at', { ascending: true });
      if (detectiveCode) query = query.eq('detective_code', detectiveCode);
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Yerel yedek
    }
  }
  const list = readLocal(STORAGE_KEYS.INTERACTIONS, []);
  return detectiveCode ? list.filter((item) => item.detective_code === detectiveCode) : list;
}

export async function saveAiChatLog(logItem, options = {}) {
  const entry = {
    id: `ai-${Date.now()}`,
    created_at: new Date().toISOString(),
    ...logItem,
  };
  if (isJuryDemoSession(options) || entry.detective_code === 'DK-JURI') {
    return { ...entry, is_demo: true };
  }
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.AI_LOGS, []);
  writeLocal(STORAGE_KEYS.AI_LOGS, [entry, ...list].slice(0, 200));

  if (isSupabaseConfigured && isOnlineBrowser() && entry.detective_code) {
    try {
      await supabase.from('ai_chat_logs').insert({
        detective_code: entry.detective_code,
        user_message: String(entry.user_message || '').slice(0, 1200),
        assistant_reply: String(entry.assistant_reply || '').slice(0, 2000),
        mode: entry.mode || 'cloud',
      });
    } catch {
      // Yerel yedek
    }
  }
  return entry;
}

export async function saveDrivingEthicsLog(logData, options = {}) {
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
  if (isJuryDemoSession(options) || entry.detective_code === 'DK-JURI') {
    return { ...entry, is_demo: true };
  }
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.DRIVING_ETHICS, []);
  writeLocal(STORAGE_KEYS.DRIVING_ETHICS, [entry, ...list]);

  await saveModuleInteraction(
    {
      detective_code: entry.detective_code,
      module_id: 'modul-5',
      module_no: 5,
      item_id: 'modul5_final_exam',
      interaction_type: 'driving_ethics_exam',
      score: Math.round(entry.total_percent || 0),
      payload: {
        feed_true_positive: entry.feed_true_positive,
        feed_false_positive: entry.feed_false_positive,
        feed_reaction_time_ms: entry.feed_reaction_time_ms,
        ethics_decision_score: entry.ethics_decision_score,
        value_filter_usage: entry.value_filter_usage,
        passed: entry.passed,
      },
    },
    options
  );

  if (isSupabaseConfigured && isOnlineBrowser()) {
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

export async function getDrivingEthicsLogs(detectiveCode = null, options = {}) {
  if (isJuryDemoSession(options)) {
    const demoList = getIsolatedDemoDataset().drivingEthicsLogs;
    return detectiveCode ? demoList.filter((item) => item.detective_code === detectiveCode) : demoList;
  }
  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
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

export async function savePhase7Assessment(record, options = {}) {
  const entry = {
    id: `p7-${Date.now()}`,
    created_at: record.created_at || new Date().toISOString(),
    ...record,
    deprivation_total: record.deprivation_total ?? null,
  };
  if (isJuryDemoSession(options) || entry.student_code === 'DK-JURI') {
    return { ...entry, is_demo: true };
  }
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.PHASE7_ASSESSMENTS, []);
  // AK-01 / AK-02: /modul-0 ile /on-test aynı ölçüm kaydına yazsın; çift kayıt oluşmasın
  const existingRecord = list.find(
    (r) => r.student_code === entry.student_code && r.assessment_type === entry.assessment_type
  );
  if (existingRecord) {
    return existingRecord;
  }
  writeLocal(STORAGE_KEYS.PHASE7_ASSESSMENTS, [...list, entry]);

  const isPost = entry.assessment_type === 'post';
  const subscoresCompat = {
    modul1: Math.round((Number(entry.dim1_score || 0) / 3) * 100),
    modul2: Math.round((Number(entry.dim2_score || 0) / 3) * 100),
    modul3: Math.round((Number(entry.dim3_score || 0) / 3) * 100),
    modul4: Math.round((Number(entry.dim4_score || 0) / 3) * 100),
    avg_reaction_time_ms: Number(entry.avg_reaction_time_ms || 0),
    dim1_score: entry.dim1_score,
    dim2_score: entry.dim2_score,
    dim3_score: entry.dim3_score,
    dim4_score: entry.dim4_score,
    total_cognitive_score: entry.total_cognitive_score,
  };

  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      await supabase.from('phase7_assessments').insert({
        student_code: entry.student_code,
        group_name: entry.group_name,
        grade: Number(entry.grade || 7),
        assessment_type: entry.assessment_type,
        dim1_score: Number(entry.dim1_score || 0),
        dim2_score: Number(entry.dim2_score || 0),
        dim3_score: Number(entry.dim3_score || 0),
        dim4_score: Number(entry.dim4_score || 0),
        total_cognitive_score: Number(entry.total_cognitive_score || 0),
        avg_reaction_time_ms: Number(entry.avg_reaction_time_ms || 0),
        likert_raw_items: entry.likert_raw_items || {},
        likert_scored_items: entry.likert_scored_items || {},
        deprivation_total: entry.deprivation_total ?? null,
        duration_sec: Number(entry.duration_sec || 0),
        item_answers: entry.item_answers || [],
      });
    } catch {
      // Yerel kayıt korundu
    }
  }

  await saveAssessmentResult(
    {
      detective_code: entry.student_code,
      test_type: isPost ? 'son_test' : 'on_test',
      total_score: Math.round((Number(entry.total_cognitive_score || 0) / 12) * 100),
      max_score: 100,
      subscores: subscoresCompat,
      answers: { items: entry.item_answers || [] },
      duration_seconds: entry.duration_sec || 0,
    },
    options
  );

  await saveAssessmentResult(
    {
      detective_code: entry.student_code,
      test_type: isPost ? 'likert_son' : 'likert_olcek',
      total_score: entry.deprivation_total ?? null,
      max_score: 40,
      subscores: {
        relative_deprivation_avg:
          entry.deprivation_total !== null && entry.deprivation_total !== undefined
            ? Number((entry.deprivation_total / 8).toFixed(2))
            : null,
        scored_items: entry.likert_scored_items || {},
      },
      answers: entry.likert_raw_items || {},
      duration_seconds: entry.duration_sec || 0,
    },
    options
  );

  await saveModuleInteraction(
    {
      detective_code: entry.student_code,
      module_id: isPost ? 'son-test' : 'modul-0',
      item_id: isPost ? 'm0_son_test' : 'm0_on_test',
      interaction_type: isPost ? 'phase7_post_completed' : 'phase7_pre_completed',
      score: entry.total_cognitive_score,
      payload: {
        dim1_score: entry.dim1_score,
        dim2_score: entry.dim2_score,
        dim3_score: entry.dim3_score,
        dim4_score: entry.dim4_score,
        deprivation_total: entry.deprivation_total ?? null,
        duration_sec: entry.duration_sec,
      },
    },
    options
  );

  return entry;
}

export async function getPhase7Assessments(studentCode = null, options = {}) {
  if (isJuryDemoSession(options)) {
    const demoList = getIsolatedDemoDataset().phase7Assessments;
    return studentCode ? demoList.filter((r) => r.student_code === studentCode) : demoList;
  }
  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      let query = supabase.from('phase7_assessments').select('*').order('created_at', { ascending: true });
      if (studentCode) query = query.eq('student_code', studentCode);
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Yerel yedek
    }
  }
  const list = readLocal(STORAGE_KEYS.PHASE7_ASSESSMENTS, []);
  return studentCode ? list.filter((r) => r.student_code === studentCode) : list;
}

export async function saveModule5Result(record, options = {}) {
  if (isJuryDemoSession(options) || record?.student_code === 'DK-JURI') {
    return {
      id: `m5-demo-${Date.now()}`,
      created_at: record?.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...record,
      is_demo: true,
    };
  }
  ensureSeeded();
  const list = readLocal(STORAGE_KEYS.MODULE5_RESULTS, []);
  const existingIdx = list.findIndex((r) => r.student_code === record.student_code);
  const existing = existingIdx !== -1 ? list[existingIdx] : null;

  const existingFirstScore =
    existing &&
    existing.first_attempt_score !== undefined &&
    existing.first_attempt_score !== null
      ? existing.first_attempt_score
      : record.first_attempt_score;
  const resolvedAttemptCount = existing
    ? Math.max(Number(record.attempt_count || 1), Number(existing.attempt_count || 1) + 1)
    : Number(record.attempt_count || 1);

  const entry = {
    id: existing?.id || `m5-${Date.now()}`,
    created_at: existing?.created_at || record.created_at || new Date().toISOString(),
    updated_at: new Date().toISOString(),
    ...record,
    first_attempt_score: existingFirstScore,
    attempt_count: resolvedAttemptCount,
  };

  if (existingIdx !== -1) {
    const nextList = [...list];
    nextList[existingIdx] = entry;
    writeLocal(STORAGE_KEYS.MODULE5_RESULTS, nextList);
  } else {
    writeLocal(STORAGE_KEYS.MODULE5_RESULTS, [...list, entry]);
  }

  // VER-03: Her sınav denemesini driving_ethics_logs içinde ayrı satır olarak sakla
  const attemptLog = {
    id: `drv-m5-${Date.now()}-${resolvedAttemptCount}`,
    detective_code: entry.student_code,
    attempt_number: resolvedAttemptCount,
    attempt_score: Number(record.final_score ?? 0),
    first_attempt_score: Number(entry.first_attempt_score ?? 0),
    is_first_attempt: resolvedAttemptCount === 1,
    feed_true_positive: Number(record.feed_true_positive ?? 0),
    feed_false_positive: Number(record.feed_false_positive ?? record.false_alarm_count ?? 0),
    feed_total_manipulative: Number(record.feed_total_manipulative ?? 8),
    feed_total_real: Number(record.feed_total_real ?? 2),
    feed_reaction_time_ms: Number(record.avg_video_freeze_ms ?? 0),
    ethics_decision_score: Math.round(Number(record.final_score ?? 0)),
    value_filter_usage: Number(record.value_filter_usage?.stops_with_filter ?? 0),
    passed: Boolean(record.passed),
    details_json: {
      attempt_number: resolvedAttemptCount,
      impulse_trap_clicks: Number(record.impulse_trap_clicks ?? 0),
      false_alarm_count: Number(record.false_alarm_count ?? 0),
      duration_sec: Number(record.duration_sec ?? 0),
    },
    created_at: new Date().toISOString(),
  };
  const drivingList = readLocal(STORAGE_KEYS.DRIVING_ETHICS, []);
  writeLocal(STORAGE_KEYS.DRIVING_ETHICS, [attemptLog, ...drivingList]);

  await saveModuleInteraction(
    {
      detective_code: entry.student_code,
      module_id: 'modul-5',
      module_no: 5,
      item_id: 'modul5_direksiyon_sinavi',
      interaction_type: 'modul5_direksiyon_sinavi',
      score: Math.round(entry.final_score || 0),
      payload: {
        first_attempt_score: entry.first_attempt_score,
        final_score: entry.final_score,
        attempt_count: entry.attempt_count,
        impulse_trap_clicks: entry.impulse_trap_clicks,
        false_alarm_count: entry.false_alarm_count ?? 0,
        value_filter_usage: entry.value_filter_usage || {},
        d5_freeze_ms: entry.d5_freeze_ms,
        d6_freeze_ms: entry.d6_freeze_ms,
        avg_video_freeze_ms: entry.avg_video_freeze_ms,
        passed: entry.passed,
        duration_sec: entry.duration_sec,
      },
    },
    options
  );

  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      const { data: studentRow } = await supabase
        .from('students')
        .select('id')
        .eq('detective_code', entry.student_code)
        .maybeSingle();

      const { data: existingCloudRow } = await supabase
        .from('module5_results')
        .select('first_attempt_score, attempt_count')
        .eq('student_code', entry.student_code)
        .maybeSingle();

      const cloudFirstScore =
        existingCloudRow &&
        existingCloudRow.first_attempt_score !== undefined &&
        existingCloudRow.first_attempt_score !== null
          ? Number(existingCloudRow.first_attempt_score)
          : Number(entry.first_attempt_score || 0);

      await supabase.from('module5_results').upsert(
        {
          student_code: entry.student_code,
          group_name: entry.group_name,
          grade: Number(entry.grade || 7),
          first_attempt_score: cloudFirstScore,
          final_score: Number(entry.final_score || 0),
          attempt_count: Number(entry.attempt_count || 1),
          impulse_trap_clicks: Number(entry.impulse_trap_clicks || 0),
          feed_total_manipulative: Number(entry.feed_total_manipulative ?? 8),
          feed_total_real: Number(entry.feed_total_real ?? 2),
          feed_true_positive: Number(entry.feed_true_positive ?? 0),
          feed_false_positive: Number(entry.feed_false_positive ?? entry.false_alarm_count ?? 0),
          false_alarm_count: Number(entry.false_alarm_count ?? 0),
          value_filter_usage: entry.value_filter_usage || {},
          d5_freeze_ms: entry.d5_freeze_ms ?? null,
          d6_freeze_ms: entry.d6_freeze_ms ?? null,
          avg_video_freeze_ms: Number(entry.avg_video_freeze_ms || 0),
          passed: Boolean(entry.passed),
          duration_sec: Number(entry.duration_sec || 0),
          stop_details: entry.stop_details || {},
          updated_at: entry.updated_at,
        },
        { onConflict: 'student_code' }
      );

      await supabase.from('driving_ethics_logs').insert({
        student_id: studentRow?.id || null,
        detective_code: entry.detective_code || entry.student_code,
        feed_true_positive: Number(entry.feed_true_positive ?? Math.round(Number(entry.final_score || 0) / 10)),
        feed_false_positive: Number(entry.feed_false_positive ?? entry.false_alarm_count ?? 0),
        feed_total_manipulative: Number(entry.feed_total_manipulative ?? 8),
        feed_total_real: Number(entry.feed_total_real ?? 2),
        feed_reaction_time_ms: entry.avg_video_freeze_ms || 0,
        ethics_decision_score: Math.round(entry.final_score || 0),
        value_filter_usage: Number(entry.value_filter_usage?.stops_with_filter ?? entry.attempt_count ?? 0),
        passed: Boolean(entry.passed),
        details_json: entry,
      });
    } catch {
      // Yerel kayıt yeterli
    }
  }

  return entry;
}

export async function getModule5Results(studentCode = null, options = {}) {
  if (isJuryDemoSession(options)) {
    const demoList = getIsolatedDemoDataset().module5Results;
    return studentCode ? demoList.filter((r) => r.student_code === studentCode) : demoList;
  }
  ensureSeeded();
  if (isSupabaseConfigured && isOnlineBrowser()) {
    try {
      let query = supabase.from('module5_results').select('*').order('created_at', { ascending: true });
      if (studentCode) query = query.eq('student_code', studentCode);
      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Yerel yedek
    }
  }
  const list = readLocal(STORAGE_KEYS.MODULE5_RESULTS, []);
  return studentCode ? list.filter((r) => r.student_code === studentCode) : list;
}

export function exportAllLocalDataJson(options = {}) {
  if (isJuryDemoSession(options)) {
    throw new Error('Jüri Demo modu salt-okunurdur; gerçek JSON verisi dışa aktarılamaz.');
  }
  ensureSeeded();
  return {
    exportedAt: new Date().toISOString(),
    students: readLocal(STORAGE_KEYS.STUDENTS, []),
    assessments: readLocal(STORAGE_KEYS.ASSESSMENTS, []),
    phase7Assessments: readLocal(STORAGE_KEYS.PHASE7_ASSESSMENTS, []),
    interactions: readLocal(STORAGE_KEYS.INTERACTIONS, []),
    drivingEthicsLogs: readLocal(STORAGE_KEYS.DRIVING_ETHICS, []),
    module5Results: readLocal(STORAGE_KEYS.MODULE5_RESULTS, []),
    portalSettings: getPortalSettings(options),
  };
}

export function importAllLocalDataJson(payload, options = {}) {
  if (isJuryDemoSession(options)) {
    throw new Error('Jüri Demo modu salt-okunurdur; veri içe aktarılamaz.');
  }
  if (!payload || typeof payload !== 'object') {
    throw new Error('Geçersiz JSON yedek dosyası.');
  }
  if (Array.isArray(payload.students)) writeLocal(STORAGE_KEYS.STUDENTS, payload.students);
  if (Array.isArray(payload.assessments)) writeLocal(STORAGE_KEYS.ASSESSMENTS, payload.assessments);
  if (Array.isArray(payload.phase7Assessments)) {
    writeLocal(STORAGE_KEYS.PHASE7_ASSESSMENTS, payload.phase7Assessments);
  }
  if (Array.isArray(payload.interactions)) writeLocal(STORAGE_KEYS.INTERACTIONS, payload.interactions);
  if (Array.isArray(payload.drivingEthicsLogs)) writeLocal(STORAGE_KEYS.DRIVING_ETHICS, payload.drivingEthicsLogs);
  if (Array.isArray(payload.module5Results)) writeLocal(STORAGE_KEYS.MODULE5_RESULTS, payload.module5Results);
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
