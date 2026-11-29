import { supabase, isSupabaseConfigured } from './supabaseClient';
import { PROMPT_LOGBOOK_ENTRIES } from '../data/promptLogbookData';
import { RANKS } from '../data/contentConfig';

const STORAGE_KEYS = {
  STUDENTS: 'de101_students_v1',
  ASSESSMENTS: 'de101_assessments_v1',
  INTERACTIONS: 'de101_interactions_v1',
  VIBE_CARDS: 'de101_vibe_cards_v1',
};

const INVITE_CODE_DENEY = (import.meta.env.VITE_INVITE_CODE_DENEY || 'DENEY2027').trim().toUpperCase();
const INVITE_CODE_KONTROL = (import.meta.env.VITE_INVITE_CODE_KONTROL || 'KONTROL2027').trim().toUpperCase();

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
    { detective_code: 'DK-K201', grade: 6, pre: { gorselSuphe: 34, baglamKontrolu: 31, ucSaniyeFreni: 29, kanitUretimi: 28 }, completed_modules: ['modul-0'], xp: 50 },
    { detective_code: 'DK-K202', grade: 7, pre: { gorselSuphe: 38, baglamKontrolu: 36, ucSaniyeFreni: 33, kanitUretimi: 30 }, completed_modules: ['modul-0'], xp: 50 },
    { detective_code: 'DK-K203', grade: 6, pre: { gorselSuphe: 29, baglamKontrolu: 27, ucSaniyeFreni: 26, kanitUretimi: 25 }, completed_modules: ['modul-0'], xp: 50 },
    { detective_code: 'DK-K204', grade: 8, pre: { gorselSuphe: 42, baglamKontrolu: 39, ucSaniyeFreni: 35, kanitUretimi: 34 }, completed_modules: ['modul-0'], xp: 50 },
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
    { id: 'asm-1', detective_code: 'DK-D101', test_type: 'on_test', total_score: 45, max_score: 100, subscores: { gorselSuphe: 32, baglamKontrolu: 30, ucSaniyeFreni: 28, kanitUretimi: 26 }, duration_seconds: 540, created_at: now },
    { id: 'asm-2', detective_code: 'DK-D102', test_type: 'on_test', total_score: 50, max_score: 100, subscores: { gorselSuphe: 38, baglamKontrolu: 34, ucSaniyeFreni: 30, kanitUretimi: 32 }, duration_seconds: 510, created_at: now },
    { id: 'asm-3', detective_code: 'DK-D102', test_type: 'son_test', total_score: 90, max_score: 100, subscores: { gorselSuphe: 92, baglamKontrolu: 88, ucSaniyeFreni: 86, kanitUretimi: 90 }, duration_seconds: 460, created_at: now },
    { id: 'asm-4', detective_code: 'DK-K201', test_type: 'on_test', total_score: 40, max_score: 100, subscores: { gorselSuphe: 34, baglamKontrolu: 31, ucSaniyeFreni: 29, kanitUretimi: 28 }, duration_seconds: 580, created_at: now },
    { id: 'asm-5', detective_code: 'DK-JURI', test_type: 'on_test', total_score: 42, max_score: 100, subscores: { gorselSuphe: 34, baglamKontrolu: 30, ucSaniyeFreni: 28, kanitUretimi: 26 }, duration_seconds: 495, created_at: now },
  ];
}

function buildSeedVibeCards() {
  const now = new Date().toISOString();
  return [
    {
      id: 'vc-1',
      detective_code: 'DK-D102',
      title: 'Altın Işık Tuzağına Karşı 3 Adım Kalkanı',
      target_trap: 'Algoritmik Göz Kamaşması (Aşırı Parlak Doğa Görselleri)',
      verification_steps: [
        'Gölge yönlerini tek tek kontrol et',
        'Su yansıması ile gökyüzünü karşılaştır',
        'Bilimsel doğa ansiklopedisinden mekânı doğrula',
      ],
      prompt_used: '11 yaş düzeyinde aşırı parlak sentetik manzaralardaki gölge hatalarını anlatan kalkan kartı üret.',
      values_tag: 'Dürüstlük',
      approved_for_showcase: true,
      created_at: now,
    },
    {
      id: 'vc-2',
      detective_code: 'DK-D101',
      title: 'Siren Sesinde Duraklama Freni',
      target_trap: 'Bilişsel Darbe (İlk 3 Saniye Aciliyet Başlıkları)',
      verification_steps: [
        'Videonun sesini kapat ve 3 saniye nefes al',
        'Aciliyet uyandıran dev kırmızı yazıyı görmezden gel',
        'Resmî kurum duyurusu olup olmadığına bak',
      ],
      prompt_used: 'Kısa dikey video akışlarındaki panik başlıklarına karşı öz-denetim kartı tasarla.',
      values_tag: 'Öz-Denetim',
      approved_for_showcase: true,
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
    writeLocal(STORAGE_KEYS.INTERACTIONS, []);
  }
  const existingCards = readLocal(STORAGE_KEYS.VIBE_CARDS, null);
  if (!existingCards) {
    writeLocal(STORAGE_KEYS.VIBE_CARDS, buildSeedVibeCards());
  }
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
  if (cleanInvite === INVITE_CODE_DENEY) {
    groupType = 'deney';
  } else if (cleanInvite === INVITE_CODE_KONTROL) {
    groupType = 'kontrol';
  } else {
    throw new Error('Davet kodu geçersiz. Öğretmeninden aldığın Deney (DENEY2027) veya Kontrol (KONTROL2027) kodunu gir.');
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
      const { error } = await supabase.from('students').insert(dbPayload);
      if (error) {
        // Bulut yazımı başarısız olursa yerelde sakla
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
  if (isSupabaseConfigured && navigator.onLine) {
    try {
      const { data, error } = await supabase.from('vibe_cards').select('*').order('created_at', { ascending: false });
      if (!error && Array.isArray(data) && data.length > 0) return data;
    } catch {
      // Yerel yedek
    }
  }
  return readLocal(STORAGE_KEYS.VIBE_CARDS, []);
}

export async function saveVibeCard(card) {
  ensureSeeded();
  const entry = {
    id: `vc-${Date.now()}`,
    approved_for_showcase: true,
    created_at: new Date().toISOString(),
    ...card,
  };
  const list = readLocal(STORAGE_KEYS.VIBE_CARDS, []);
  writeLocal(STORAGE_KEYS.VIBE_CARDS, [entry, ...list]);
  return entry;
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
