import test from 'node:test';
import assert from 'node:assert/strict';

import { scoreDeprivationLikert } from '../src/data/assessmentData.js';
import { MODULES } from '../src/data/contentConfig.js';
import { DEFAULT_MODULE_LOCKS, resolveModuleLockStatus } from '../src/utils/moduleLocks.js';
import {
  exportAllLocalDataJson,
  getDrivingEthicsLogs,
  getModule5Results,
  getPhase7Assessments,
  saveAssessmentResult,
  saveModule5Result,
  savePhase7Assessment,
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
} from '../src/services/csvExporter.js';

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

// --- VER-01 ---
test('VER-01: empty Likert map returns null total/avg, isComplete=false, 8 missingIds', () => {
  const res = scoreDeprivationLikert({});
  assert.equal(res.total, null);
  assert.equal(res.average, null);
  assert.equal(res.isComplete, false);
  assert.equal(res.missingIds.length, 8);
});

test('VER-01: single item y1=3 returns null total and 7 missingIds', () => {
  const res = scoreDeprivationLikert({ y1: 3 });
  assert.equal(res.total, null);
  assert.equal(res.isComplete, false);
  assert.equal(res.missingIds.length, 7);
});

test('VER-01: invalid values (0, 6, "abc", true, "") never produce NaN or 24', () => {
  const base = { y1: 3, y2: 3, y3: 3, y4: 3, y5: 3, y6: 3, y7: 3, y8: 3 };
  for (const bad of [0, 6, 'abc', true, false, '']) {
    const res = scoreDeprivationLikert({ ...base, y1: bad });
    assert.equal(res.total, null, `Failed for value ${JSON.stringify(bad)}`);
    assert.equal(res.average, null);
    assert.equal(res.isComplete, false);
    assert.equal(Number.isNaN(res.total), false);
    assert.notEqual(res.total, 24);
  }
});

test('VER-01: boundary scoring and non-mutating reverse coding for y6 and y8', () => {
  const all1 = scoreDeprivationLikert({ y1: 1, y2: 1, y3: 1, y4: 1, y5: 1, y6: 1, y7: 1, y8: 1 });
  assert.equal(all1.total, 16);

  const all5 = scoreDeprivationLikert({ y1: 5, y2: 5, y3: 5, y4: 5, y5: 5, y6: 5, y7: 5, y8: 5 });
  assert.equal(all5.total, 32);

  const all3 = scoreDeprivationLikert({ y1: 3, y2: 3, y3: 3, y4: 3, y5: 3, y6: 3, y7: 3, y8: 3 });
  assert.equal(all3.total, 24);

  const minRaw = { y1: 1, y2: 1, y3: 1, y4: 1, y5: 1, y6: 5, y7: 1, y8: 5 };
  const minRes = scoreDeprivationLikert(minRaw);
  assert.equal(minRes.total, 8);
  assert.equal(minRes.rawItems.y6, 5);
  assert.equal(minRes.scoredItems.y6, 1);
  assert.equal(minRes.rawItems.y8, 5);
  assert.equal(minRes.scoredItems.y8, 1);

  const maxRaw = { y1: 5, y2: 5, y3: 5, y4: 5, y5: 5, y6: 1, y7: 5, y8: 1 };
  const maxRes = scoreDeprivationLikert(maxRaw);
  assert.equal(maxRes.total, 40);
  assert.equal(maxRes.rawItems.y6, 1);
  assert.equal(maxRes.scoredItems.y6, 5);
  assert.equal(maxRes.rawItems.y8, 1);
  assert.equal(maxRes.scoredItems.y8, 5);
});

// --- VER-03: first_attempt_score preservation & driving_ethics_logs separation ---
test('VER-03: Module 5 retries never overwrite first_attempt_score and keep separate attempt logs', async () => {
  await withMockBrowserStorage(async () => {
    await saveModule5Result({
      student_code: 'DK-TEST-M5',
      group_name: 'deney',
      grade: 7,
      first_attempt_score: 50,
      final_score: 50,
      attempt_count: 1,
      impulse_trap_clicks: 2,
      false_alarm_count: 1,
      passed: false,
    });

    await saveModule5Result({
      student_code: 'DK-TEST-M5',
      group_name: 'deney',
      grade: 7,
      first_attempt_score: 90,
      final_score: 90,
      attempt_count: 2,
      impulse_trap_clicks: 0,
      false_alarm_count: 0,
      passed: true,
    });

    const results = await getModule5Results('DK-TEST-M5');
    assert.equal(results.length, 1);
    assert.equal(results[0].first_attempt_score, 50);
    assert.equal(results[0].final_score, 90);
    assert.equal(results[0].attempt_count, 2);

    const logs = await getDrivingEthicsLogs('DK-TEST-M5');
    assert.ok(logs.length >= 2);
    const attemptScores = logs.map((l) => l.attempt_score).sort((a, b) => a - b);
    assert.deepEqual(attemptScores, [50, 90]);
  });
});

// --- ER-01 ---
test('ER-01: jury_demo is blocked from writing settings, exporting JSON, and exporting all 8 CSVs', async () => {
  await withMockBrowserStorage(async () => {
    setDemoSessionActive(true);
    assert.throws(() => updatePortalSettings({ moduleLocks: { 'son-test': true } }, { role: 'jury_demo' }));
    assert.throws(() => exportAllLocalDataJson({ role: 'jury_demo' }));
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

// --- AK-01 & AK-02 ---
test('AK-01 & AK-02: son-test lock obeys portal_settings window without 1000 XP/M5 requirement and blocks duplicate pre-test', async () => {
  const kontrolPreDone = { detective_code: 'DK-K900', role: 'kontrol', xp: 0, completed_modules: ['modul-0'] };
  const deneyPreDoneNoXp = { detective_code: 'DK-D900', role: 'deney', xp: 0, completed_modules: ['modul-0'] };
  const deneyNoPre = { detective_code: 'DK-D901', role: 'deney', xp: 1000, completed_modules: [] };

  const closed = { moduleLocks: { ...DEFAULT_MODULE_LOCKS, 'son-test': false } };
  const open = { moduleLocks: { ...DEFAULT_MODULE_LOCKS, 'son-test': true } };

  // Locked by default for both kontrol & deney
  assert.equal(resolveModuleLockStatus({ moduleId: 'son-test', role: 'kontrol', user: kontrolPreDone, portalSettings: closed, modules: MODULES }).unlocked, false);
  assert.equal(resolveModuleLockStatus({ moduleId: 'son-test', role: 'deney', user: deneyPreDoneNoXp, portalSettings: closed, modules: MODULES }).unlocked, false);

  // Open window allows pre-test completed kontrol & 0 XP deney (no 1000 XP or M5 requirement)
  assert.equal(resolveModuleLockStatus({ moduleId: 'son-test', role: 'kontrol', user: kontrolPreDone, portalSettings: open, modules: MODULES }).unlocked, true);
  assert.equal(resolveModuleLockStatus({ moduleId: 'son-test', role: 'deney', user: deneyPreDoneNoXp, portalSettings: open, modules: MODULES }).unlocked, true);

  // Without pre-test, still blocked
  assert.equal(resolveModuleLockStatus({ moduleId: 'son-test', role: 'deney', user: deneyNoPre, portalSettings: open, modules: MODULES }).unlocked, false);

  // Deduplication across /modul-0 and /on-test
  await withMockBrowserStorage(async () => {
    await savePhase7Assessment({
      student_code: 'DK-DUP1',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'pre',
      total_cognitive_score: 5,
      deprivation_total: 24,
    });
    await savePhase7Assessment({
      student_code: 'DK-DUP1',
      group_name: 'deney',
      grade: 7,
      assessment_type: 'pre',
      total_cognitive_score: 11,
      deprivation_total: 12,
    });
    const preRows = await getPhase7Assessments('DK-DUP1');
    assert.equal(preRows.length, 1);
    assert.equal(preRows[0].total_cognitive_score, 5);

    await saveAssessmentResult({ detective_code: 'DK-DUP2', test_type: 'on_test', total_score: 40 });
    await saveAssessmentResult({ detective_code: 'DK-DUP2', test_type: 'on_test', total_score: 90 });
  });
});

// --- CSV-02 ---
test('CSV-02: formula injection prefixes including tab and CR are escaped safely', () => {
  assert.equal(sanitizeCsvCell('=SUM(A1)'), "'=SUM(A1)");
  assert.equal(sanitizeCsvCell('+cmd'), "'+cmd");
  assert.equal(sanitizeCsvCell('-1+1'), "'-1+1");
  assert.equal(sanitizeCsvCell('@test'), "'@test");
  assert.equal(sanitizeCsvCell('\t=1'), "'\t=1");
  assert.equal(sanitizeCsvCell('\r+1'), "'\r+1");
  assert.equal(sanitizeCsvCell(-12), '-12');
  assert.equal(sanitizeCsvCell('-3.25'), '-3.25');
});
