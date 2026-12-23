import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { DEPRIVATION_LIKERT_ITEMS, scoreDeprivationLikert } from '../src/data/assessmentData.js';
import { MODUL5_STOPS } from '../src/data/modul5Data.js';
import { PROMPT_LOGBOOK_ENTRIES } from '../src/data/promptLogbookData.js';
import { MODULES } from '../src/data/contentConfig.js';
import { DEFAULT_MODULE_LOCKS, resolveModuleLockStatus } from '../src/utils/moduleLocks.js';
import {
  AI_ALLOWED_TRAINING_ROUTES,
  AI_BLOCKED_ROUTES,
  isAiGuideBlocked,
  isAiGuideBlockedRoute,
} from '../src/utils/aiAccessPolicy.js';
import {
  exportAllLocalDataJson,
  fetchPortalSettingsFromCloud,
  getAllStudents,
  getAssessmentResults,
  getDrivingEthicsLogs,
  getModule5Results,
  getModuleInteractions,
  getPhase7Assessments,
  importAllLocalDataJson,
  loginStudent,
  setDemoSessionActive,
  updatePortalSettings,
} from '../src/services/dataAdapter.js';
import {
  exportDeprivationScratchCsv,
  exportDrivingEthicsCsv,
  exportInteractionsCsv,
  exportLikertCsv,
  exportModul5ExamCsv,
  exportPixelMemoryCsv,
  exportPrePostCsv,
  exportPrePostSpssCsv,
  sanitizeCsvCell,
  toUtf8Csv,
} from '../src/services/csvExporter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    clear: () => map.clear(),
  };
}

function withMockBrowserStorage(fn) {
  const prevWindow = globalThis.window;
  const localStorage = createMemoryStorage();
  const sessionStorage = createMemoryStorage();
  globalThis.window = { localStorage, sessionStorage };
  return Promise.resolve()
    .then(() => fn({ localStorage, sessionStorage }))
    .finally(() => {
      setDemoSessionActive(null);
      if (prevWindow === undefined) {
        delete globalThis.window;
      } else {
        globalThis.window = prevWindow;
      }
    });
}

// --- VER-01: scoreDeprivationLikert ---
test('VER-01: empty Likert map returns null total/average and lists all 8 missing items', () => {
  const result = scoreDeprivationLikert({});
  assert.equal(result.isValid, false);
  assert.equal(result.total, null);
  assert.equal(result.average, null);
  assert.deepEqual(result.missingItems, DEPRIVATION_LIKERT_ITEMS.map((i) => i.id));
  assert.deepEqual(result.invalidItems, []);
  DEPRIVATION_LIKERT_ITEMS.forEach((item) => {
    assert.equal(result.scoredItems[item.id], null);
  });
});

test('VER-01: partial or invalid Likert inputs (0, 6, NaN, boolean, float, empty string) return null total/average', () => {
  const input = {
    y1: 0,
    y2: 6,
    y3: Number.NaN,
    y4: true,
    y5: false,
    y6: 2.5,
    y7: '   ',
    // y8 missing
  };
  const result = scoreDeprivationLikert(input);
  assert.equal(result.isValid, false);
  assert.equal(result.total, null);
  assert.equal(result.average, null);
  assert.deepEqual(result.missingItems, ['y7', 'y8']);
  assert.deepEqual(result.invalidItems, ['y1', 'y2', 'y3', 'y4', 'y5', 'y6']);
});

test('VER-01: complete valid Likert map scores Y6 and Y8 reverse once without mutating raw values', () => {
  const rawInput = { y1: 4, y2: 3, y3: 2, y4: 5, y5: 1, y6: 5, y7: 4, y8: 2 };
  const snapshot = { ...rawInput };
  const result = scoreDeprivationLikert(rawInput);

  assert.equal(result.isValid, true);
  assert.deepEqual(result.missingItems, []);
  assert.deepEqual(result.invalidItems, []);
  assert.deepEqual(rawInput, snapshot);
  assert.deepEqual(result.rawItems, snapshot);

  // Reverse scored ONLY in scoredItems: y6 -> 6 - 5 = 1, y8 -> 6 - 2 = 4
  assert.equal(result.scoredItems.y6, 1);
  assert.equal(result.scoredItems.y8, 4);
  assert.equal(result.rawItems.y6, 5);
  assert.equal(result.rawItems.y8, 2);

  // Total: 4 + 3 + 2 + 5 + 1 + 1 + 4 + 4 = 24, avg = 3
  assert.equal(result.total, 24);
  assert.equal(result.average, 3);
});

// --- ÖL-05: Modul 5 isTrustedControl & labels ---
test('ÖL-05: all 10 Module 5 stops explicitly define boolean isTrustedControl and D9/D10 hide answer labels', () => {
  assert.equal(MODUL5_STOPS.length, 10);
  MODUL5_STOPS.forEach((stop, idx) => {
    assert.equal(typeof stop.isTrustedControl, 'boolean', `${stop.id} must have boolean isTrustedControl`);
    assert.equal(stop.isTrustedControl, idx >= 8, `${stop.id} has unexpected isTrustedControl flag`);
  });

  const d9 = MODUL5_STOPS.find((s) => s.id === 'D9');
  const d10 = MODUL5_STOPS.find((s) => s.id === 'D10');
  for (const stop of [d9, d10]) {
    assert.equal(/doğrulanmış|güvenilir kontrol/i.test(stop.title), false, `${stop.id} title leaks answer`);
    assert.equal(/doğrulanmış|güvenilir kontrol/i.test(stop.moduleTag), false, `${stop.id} moduleTag leaks answer`);
  }
});

// --- ER-01: Jury Demo Isolation ---
test('ER-01: jury_demo cannot read real localStorage data, mutate settings, or export CSV/JSON', async () => {
  await withMockBrowserStorage(async ({ localStorage }) => {
    localStorage.setItem(
      'de101_students_v3',
      JSON.stringify([
        {
          detective_code: 'DK-REAL-999',
          role: 'deney',
          group_type: 'deney',
          grade: 7,
          is_demo: false,
        },
      ])
    );
    localStorage.setItem(
      'de101_assessments_v3',
      JSON.stringify([{ id: 'real-asm-1', detective_code: 'DK-REAL-999', test_type: 'on_test', total_score: 77 }])
    );
    localStorage.setItem(
      'de101_phase7_assessments_v1',
      JSON.stringify([{ id: 'real-p7-1', student_code: 'DK-REAL-999', group_name: 'deney', assessment_type: 'pre' }])
    );
    localStorage.setItem(
      'de101_interactions_v5',
      JSON.stringify([{ id: 'real-int-1', detective_code: 'DK-REAL-999', module_id: 'modul-1' }])
    );
    localStorage.setItem(
      'de101_driving_ethics_v3',
      JSON.stringify([{ id: 'real-drv-1', detective_code: 'DK-REAL-999', passed: true }])
    );
    localStorage.setItem(
      'de101_module5_results_v1',
      JSON.stringify([{ id: 'real-m5-1', student_code: 'DK-REAL-999', passed: true }])
    );
    localStorage.setItem(
      'de101_portal_settings_v1',
      JSON.stringify({ inviteCodeDeney: 'OZELKOD', moduleLocks: { 'son-test': true } })
    );

    setDemoSessionActive(true);

    const students = await getAllStudents({ role: 'jury_demo' });
    assert.equal(students.some((s) => s.detective_code === 'DK-REAL-999'), false);
    assert.ok(students.every((s) => s.is_demo === true));

    assert.equal((await getAssessmentResults(null, { role: 'jury_demo' })).some((r) => r.detective_code === 'DK-REAL-999'), false);
    assert.equal((await getPhase7Assessments(null, { role: 'jury_demo' })).some((r) => r.student_code === 'DK-REAL-999'), false);
    assert.equal((await getModuleInteractions(null, { role: 'jury_demo' })).some((r) => r.detective_code === 'DK-REAL-999'), false);
    assert.equal((await getDrivingEthicsLogs(null, { role: 'jury_demo' })).some((r) => r.detective_code === 'DK-REAL-999'), false);
    assert.equal((await getModule5Results(null, { role: 'jury_demo' })).some((r) => r.student_code === 'DK-REAL-999'), false);

    const demoSettings = await fetchPortalSettingsFromCloud({ role: 'jury_demo' });
    assert.notEqual(demoSettings.inviteCodeDeney, 'OZELKOD');
    assert.equal(demoSettings.moduleLocks['son-test'], false);

    assert.throws(() => updatePortalSettings({ moduleLocks: { 'son-test': true } }, { role: 'jury_demo' }));
    assert.throws(() => exportAllLocalDataJson({ role: 'jury_demo' }));
    assert.throws(() => importAllLocalDataJson({}, { role: 'jury_demo' }));

    // Ensure all 8 CSV exporters throw for jury_demo
    assert.throws(() => exportPrePostCsv([], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportLikertCsv([], [], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportInteractionsCsv([], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportPixelMemoryCsv([], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportDrivingEthicsCsv([], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportDeprivationScratchCsv([], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportPrePostSpssCsv([], [], { role: 'jury_demo', download: false }));
    assert.throws(() => exportModul5ExamCsv([], [], { role: 'jury_demo', download: false }));
  });
});

// --- AK-01 & AK-02: Son Test lock logic ---
test('AK-01 & AK-02: son-test is locked by default for both kontrol and deney and controlled solely by /admin window toggle', () => {
  assert.equal(DEFAULT_MODULE_LOCKS['son-test'], false);

  const kontrolUser = { detective_code: 'DK-K500', role: 'kontrol', xp: 0, completed_modules: ['modul-0'] };
  const deneyNoXp = { detective_code: 'DK-D500', role: 'deney', xp: 0, completed_modules: ['modul-0'] };
  const deneyFullXp = {
    detective_code: 'DK-D501',
    role: 'deney',
    xp: 1250,
    completed_modules: ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'],
  };

  const closedSettings = { moduleLocks: { ...DEFAULT_MODULE_LOCKS, 'son-test': false } };
  const openSettings = { moduleLocks: { ...DEFAULT_MODULE_LOCKS, 'son-test': true } };

  // Window closed -> BOTH groups locked (even deney with 1250 XP and modul-5)
  assert.equal(
    resolveModuleLockStatus({ moduleId: 'son-test', role: 'kontrol', user: kontrolUser, portalSettings: closedSettings, modules: MODULES }).unlocked,
    false
  );
  assert.equal(
    resolveModuleLockStatus({ moduleId: 'son-test', role: 'deney', user: deneyNoXp, portalSettings: closedSettings, modules: MODULES }).unlocked,
    false
  );
  assert.equal(
    resolveModuleLockStatus({ moduleId: 'son-test', role: 'deney', user: deneyFullXp, portalSettings: closedSettings, modules: MODULES }).unlocked,
    false
  );

  // Window open -> BOTH groups unlocked (even deney with 0 XP and without modul-5)
  assert.equal(
    resolveModuleLockStatus({ moduleId: 'son-test', role: 'kontrol', user: kontrolUser, portalSettings: openSettings, modules: MODULES }).unlocked,
    true
  );
  assert.equal(
    resolveModuleLockStatus({ moduleId: 'son-test', role: 'deney', user: deneyNoXp, portalSettings: openSettings, modules: MODULES }).unlocked,
    true
  );
});

// --- ER-06: AI guide blocked during measurement routes ---
test('ER-06: Socratic AI Guide is blocked on /modul-0, /on-test, /son-test, /modul-5 and allowed on M1-M4', () => {
  for (const route of ['/modul-0', '/on-test', '/son-test', '/modul-5']) {
    assert.ok(AI_BLOCKED_ROUTES.includes(route));
    assert.equal(isAiGuideBlockedRoute(route), true);
    assert.equal(isAiGuideBlocked({ pathname: route, role: 'deney' }).blocked, true);
    assert.equal(isAiGuideBlocked({ pathname: '/rehber-ai', activeLockRoute: route, role: 'deney' }).blocked, true);
  }
  for (const route of ['/modul-1', '/modul-2', '/modul-3', '/modul-4']) {
    assert.ok(AI_ALLOWED_TRAINING_ROUTES.includes(route));
    assert.equal(isAiGuideBlockedRoute(route), false);
    assert.equal(isAiGuideBlocked({ pathname: route, activeLockRoute: '', role: 'deney' }).blocked, false);
  }
});

// --- CSV-02: Formula injection protection + 8 CSV headers & demo exclusion ---
test('CSV-02: formula injection prefixes are neutralized without corrupting negative numbers', () => {
  assert.equal(sanitizeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.equal(sanitizeCsvCell('+cmd|calc'), "'+cmd|calc");
  assert.equal(sanitizeCsvCell('-2+3'), "'-2+3");
  assert.equal(sanitizeCsvCell('@HYPERLINK("x")'), "'@HYPERLINK(\"x\")");
  assert.equal(sanitizeCsvCell('  =1+1'), "'  =1+1");
  assert.equal(sanitizeCsvCell(-2), '-2');
  assert.equal(sanitizeCsvCell('-3.5'), '-3.5');

  const csv = toUtf8Csv(['kod', 'metin', 'fark'], [['DK-D1', '=MALICIOUS()', -4]]);
  assert.ok(csv.startsWith('\uFEFF'));
  assert.match(csv, /'=MALICIOUS\(\),-4/);
});

test('CSV-02: all 8 CSV exporters preserve headers, keep yanlis_alarm_dijital_paranoya, and exclude demo rows by default', () => {
  const students = [
    { detective_code: 'DK-REAL1', group_type: 'deney', grade: 7, is_demo: false },
    { detective_code: 'DK-DEMO1', group_type: 'deney', grade: 7, is_demo: true },
    { detective_code: 'DK-JURI', group_type: 'demo', grade: 7, is_demo: true },
  ];
  const assessments = [
    { detective_code: 'DK-REAL1', test_type: 'on_test', total_score: 60, subscores: { modul1: 60 } },
    { detective_code: 'DK-DEMO1', test_type: 'on_test', total_score: 90, is_demo: true },
    {
      detective_code: 'DK-REAL1',
      test_type: 'likert_olcek',
      answers: { y1: 4, y2: 3, y3: 2, y4: 5, y5: 1, y6: 5, y7: 4, y8: 2 },
      subscores: {},
    },
    {
      detective_code: 'DK-DEMO1',
      test_type: 'likert_olcek',
      is_demo: true,
      answers: { y1: 1, y2: 1, y3: 1, y4: 1, y5: 1, y6: 1, y7: 1, y8: 1 },
      subscores: {},
    },
  ];
  const interactions = [
    {
      id: 'i1',
      detective_code: 'DK-REAL1',
      module_id: 'modul-2',
      interaction_type: 'modul2_curtain_scenario',
      item_id: 'm2_s1',
      payload: { reflection_text: '=1+1' },
    },
    {
      id: 'i2',
      detective_code: 'DK-REAL1',
      module_id: 'modul-4',
      interaction_type: 'modul4_scratch_scene',
      item_id: 'm4_k1',
      payload: { pre_scratch_deprivation: 3, post_scratch_deprivation: 1, deprivation_drop: 2 },
    },
    {
      id: 'i3',
      detective_code: 'DK-DEMO1',
      module_id: 'modul-2',
      interaction_type: 'modul2_curtain_scenario',
      item_id: 'm2_s1',
      is_demo: true,
      payload: {},
    },
  ];
  const drivingLogs = [
    { id: 'd1', detective_code: 'DK-REAL1', feed_true_positive: 7, feed_false_positive: 0, passed: true },
    { id: 'd2', detective_code: 'DK-DEMO1', is_demo: true, passed: true },
  ];
  const phase7 = [
    {
      student_code: 'DK-REAL1',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'pre',
      dim1_score: 2,
      dim2_score: 2,
      dim3_score: 2,
      dim4_score: 2,
      total_cognitive_score: 8,
      likert_scored_items: { y1: 4, y2: 3, y3: 2, y4: 5, y5: 1, y6: 1, y7: 4, y8: 4 },
      deprivation_total: 24,
      duration_sec: 120,
    },
    { student_code: 'DK-DEMO1', group_name: 'deney', grade: 7, assessment_type: 'pre', is_demo: true },
  ];
  const m5 = [
    {
      student_code: 'DK-REAL1',
      group_name: 'deney',
      grade: 7,
      first_attempt_score: 80,
      final_score: 90,
      attempt_count: 1,
      false_alarm_count: 0,
      passed: true,
    },
    { student_code: 'DK-DEMO1', group_name: 'deney', grade: 7, is_demo: true, passed: true },
  ];

  const opts = { role: 'admin', includeDemo: false, download: false };
  const c1 = exportPrePostCsv(students, assessments, opts);
  const c2 = exportLikertCsv(students, assessments, interactions, opts);
  const c3 = exportInteractionsCsv(interactions, students, opts);
  const c4 = exportPixelMemoryCsv(students, interactions, opts);
  const c5 = exportDrivingEthicsCsv(students, drivingLogs, opts);
  const c6 = exportDeprivationScratchCsv(students, interactions, opts);
  const c7 = exportPrePostSpssCsv(students, phase7, opts);
  const c8 = exportModul5ExamCsv(students, m5, opts);

  for (const csv of [c1, c2, c3, c4, c5, c6, c7, c8]) {
    assert.ok(csv.startsWith('\uFEFF'));
    assert.equal(csv.includes('DK-REAL1'), true);
    assert.equal(csv.includes('DK-DEMO1'), false);
    assert.equal(csv.includes('DK-JURI'), false);
  }

  // Formula injection escaped inside exportInteractionsCsv
  assert.equal(c3.includes("'=1+1"), true);
  // Likert reverse-scoring preserved without default 3
  assert.match(c2, /DK-REAL1,deney,7,4,3,2,5,1,1,4,4,24,3\.00/);
  // Existing CSV column compatibility preserved
  assert.equal(c8.split('\r\n')[0].includes('yanlis_alarm_dijital_paranoya'), true);

  // includeDemo: true brings demo student back (still excludes DK-JURI system code)
  const c8WithDemo = exportModul5ExamCsv(students, m5, { role: 'admin', includeDemo: true, download: false });
  assert.equal(c8WithDemo.includes('DK-DEMO1'), true);
});

// --- ER-07 & BEL-01 static checks ---
test('ER-07 & BEL-01: no hardcoded Admin PIN 2204 in client code and logbook uses 2 researcher students', () => {
  const authPage = fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'pages', 'auth-page.jsx'), 'utf8');
  const dataAdapter = fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'services', 'dataAdapter.js'), 'utf8');
  assert.equal(authPage.includes("pin: '2204'"), false);
  assert.equal(authPage.includes('DK-A001'), false);
  assert.equal(dataAdapter.includes("VITE_ADMIN_PIN || '2204'"), false);

  const slots = new Set(PROMPT_LOGBOOK_ENTRIES.map((e) => e.studentSlot));
  assert.deepEqual([...slots].sort(), ['1. Araştırmacı Öğrenci', '2. Araştırmacı Öğrenci']);
});

test('ER-07: loginStudent explains missing VITE_ADMIN_PIN for DK-A001 instead of generic PIN mismatch', async () => {
  await withMockBrowserStorage(async () => {
    await assert.rejects(
      () => loginStudent({ detectiveCode: 'DK-A001', pin: '1234' }),
      /VITE_ADMIN_PIN/
    );
  });
});
