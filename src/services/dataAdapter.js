import { supabase, isSupabaseConfigured } from './supabaseClient';
import { PROMPT_LOGBOOK_ENTRIES } from '../data/promptLogbookData';
import { RANKS } from '../data/contentConfig';

const STORAGE_KEYS = {
  STUDENTS: 'de101_students_v3',
  ASSESSMENTS: 'de101_assessments_v3',
  INTERACTIONS: 'de101_interactions_v5',
  PORTAL_SETTINGS: 'de101_portal_settings_v1',
  AI_LOGS: 'de101_ai_logs_v1',
  DRIVING_ETHICS: 'de101_driving_ethics_v3',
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
  const inferredModuleNo =
    interaction.module_no ??
    (interaction.module_id?.startsWith('modul-')
      ? Number(interaction.module_id.replace('modul-', '')) || null
      : null);

  const entry = {
    id: `int-${Date.now()}`,
    created_at: new Date().toISOString(),
    module_no: inferredModuleNo,
    item_id: interaction.item_id || interaction.payload?.caseId || interaction.interaction_type || 'item',
    ...interaction,
  };
  const list = readLocal(STORAGE_KEYS.INTERACTIONS, []);
  writeLocal(STORAGE_KEYS.INTERACTIONS, [...list, entry]);

  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const dbRow = {
        detective_code: entry.detective_code,
        module_id: entry.module_id,
        interaction_type: entry.interaction_type,
        score: entry.score || 0,
        payload: entry.payload || {},
      };
      if (entry.module_no >= 1 && entry.module_no <= 5) {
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
