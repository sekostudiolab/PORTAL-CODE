import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { COGNITIVE_TEST_ITEMS, DEPRIVATION_LIKERT_ITEMS } from '../src/data/assessmentData.js';
import { MODULE2_CASES } from '../src/data/modul2Data.js';
import { MODULE3_CASES } from '../src/data/modul3Data.js';
import { MODUL5_STOPS } from '../src/data/modul5Data.js';
import { PROMPT_LOGBOOK_ENTRIES } from '../src/data/promptLogbookData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function computeLengthStats(items, getOptionTexts, getCorrectIdx) {
  let uniqueLongest = 0;
  let firstShortest = 0;
  for (const item of items) {
    const texts = getOptionTexts(item);
    const lens = texts.map((t) => String(t).length);
    const maxLen = Math.max(...lens);
    const minLen = Math.min(...lens);
    const correctIdx = getCorrectIdx(item);
    const correctLen = lens[correctIdx];
    const maxCount = lens.filter((l) => l === maxLen).length;
    if (correctLen === maxLen && maxCount === 1) {
      uniqueLongest += 1;
    }
    if (correctLen === minLen) {
      firstShortest += 1;
    }
  }
  return { uniqueLongest, firstShortest };
}

test('KT-02 (T01-T12): 12 items, 4 options, no embedded letter prefixes, 3/3/3/3 key balance, length guards', () => {
  assert.equal(COGNITIVE_TEST_ITEMS.length, 12);

  const counts = [0, 0, 0, 0];
  for (const item of COGNITIVE_TEST_ITEMS) {
    assert.equal(item.options.length, 4, `${item.id} must have 4 options`);
    assert.ok(item.correctIndex >= 0 && item.correctIndex <= 3, `${item.id} correctIndex out of range`);
    counts[item.correctIndex] += 1;

    for (const opt of item.options) {
      assert.equal(/^[A-D]\)\s/.test(opt), false, `${item.id} option contains embedded letter prefix: ${opt}`);
    }
  }

  assert.deepEqual(counts, [3, 3, 3, 3], `Expected 3/3/3/3 distribution, got ${JSON.stringify(counts)}`);

  const stats = computeLengthStats(
    COGNITIVE_TEST_ITEMS,
    (it) => it.options,
    (it) => it.correctIndex
  );
  console.log(`[KT-02 T01-T12] keyDist=${counts.join('/')} uniqueLongest=${stats.uniqueLongest}/12 firstShortest=${stats.firstShortest}/12`);
  assert.ok(stats.uniqueLongest <= 3, `uniqueLongest too high: ${stats.uniqueLongest}`);
  assert.ok(stats.firstShortest <= 3, `firstShortest too high: ${stats.firstShortest}`);
});

test('KT-02 (D1-D10): 10 stops, 3 options, single correct, 4/3/3 key balance, explicit flags, length guards', () => {
  assert.equal(MODUL5_STOPS.length, 10);

  const counts = [0, 0, 0];
  let trustedCount = 0;
  let empathyCount = 0;

  for (const stop of MODUL5_STOPS) {
    assert.equal(stop.options.length, 3, `${stop.id} must have 3 options`);
    assert.equal(typeof stop.isTrustedControl, 'boolean', `${stop.id} must have boolean isTrustedControl`);
    assert.equal(typeof stop.isValueEmpathyStop, 'boolean', `${stop.id} must have boolean isValueEmpathyStop`);

    if (stop.isTrustedControl) trustedCount += 1;
    if (stop.isValueEmpathyStop) empathyCount += 1;

    const correctIndices = stop.options
      .map((o, i) => (o.isCorrect ? i : -1))
      .filter((i) => i !== -1);
    assert.equal(correctIndices.length, 1, `${stop.id} must have exactly 1 correct option`);
    counts[correctIndices[0]] += 1;

    for (const opt of stop.options) {
      assert.equal(/^[A-C]\)\s/.test(opt.label), false, `${stop.id} option contains embedded letter prefix: ${opt.label}`);
    }
  }

  assert.equal(trustedCount, 2);
  assert.equal(empathyCount, 1);
  assert.equal(MODUL5_STOPS.find((s) => s.id === 'D8')?.isValueEmpathyStop, true);
  assert.equal(MODUL5_STOPS.find((s) => s.id === 'D9')?.isTrustedControl, true);
  assert.equal(MODUL5_STOPS.find((s) => s.id === 'D10')?.isTrustedControl, true);
  assert.deepEqual(counts, [4, 3, 3], `Expected 4/3/3 distribution, got ${JSON.stringify(counts)}`);

  const stats = computeLengthStats(
    MODUL5_STOPS,
    (st) => st.options.map((o) => o.label),
    (st) => st.options.findIndex((o) => o.isCorrect)
  );
  console.log(`[KT-02 D1-D10] keyDist=${counts.join('/')} uniqueLongest=${stats.uniqueLongest}/10 firstShortest=${stats.firstShortest}/10`);
  assert.ok(stats.uniqueLongest <= 3, `uniqueLongest too high: ${stats.uniqueLongest}`);
  assert.ok(stats.firstShortest <= 3, `firstShortest too high: ${stats.firstShortest}`);
});

test('KT-02: zero forbidden terms across T01-T12, Y1-Y8, D1-D10, and promptLogbookData.js', () => {
  const forbiddenTerms = [
    'narkoz',
    'dijital paranoya',
    'tiktok',
    'instagram',
    'reels',
    'shorts',
    'canva',
    'genially',
    'magnific',
    'seedance',
    'kling',
    'capcut',
    '%10',
    '%90',
    'doğrulanmış',
    'güvenilir kontrol',
  ];

  const payload = JSON.stringify({
    T: COGNITIVE_TEST_ITEMS,
    Y: DEPRIVATION_LIKERT_ITEMS,
    D: MODUL5_STOPS,
    L: PROMPT_LOGBOOK_ENTRIES,
  }).toLocaleLowerCase('tr-TR');

  const found = [];
  for (const term of forbiddenTerms) {
    if (payload.includes(term.toLocaleLowerCase('tr-TR'))) {
      found.push(term);
    }
  }
  assert.deepEqual(found, [], `Forbidden term(s) found: ${JSON.stringify(found)}`);
});

test('MED-01: all non-empty media references in assessmentData.js and modul5Data.js exist on disk', () => {
  const publicDir = path.join(PROJECT_ROOT, 'public');
  const referenced = new Set();

  for (const item of COGNITIVE_TEST_ITEMS) {
    for (const p of [item.media, item.imageUrl, item.videoUrl, item.poster, item.posterUrl, item.fallbackImage]) {
      if (p) referenced.add(p);
    }
  }
  for (const stop of MODUL5_STOPS) {
    for (const p of [stop.media, stop.imageUrl, stop.videoUrl, stop.poster, stop.posterUrl, stop.fallbackImage]) {
      if (p) referenced.add(p);
    }
  }

  const missing = [];
  for (const relUrl of referenced) {
    const absPath = path.join(publicDir, relUrl.replace(/^\//, ''));
    if (!fs.existsSync(absPath)) {
      missing.push(relUrl);
    }
  }
  const actualModul5Files = fs
    .readdirSync(path.join(publicDir, 'media', 'modul5'))
    .filter((f) => /\.(jpg|mp4)$/i.test(f));
  console.log(`[MED-01] modul5/ on disk: ${actualModul5Files.length} files | referenced active paths: ${referenced.size} | missing active paths: ${missing.length}`);
  assert.deepEqual(missing, [], `Missing media file(s): ${JSON.stringify(missing)}`);
});

test('Tarafsızlık: zero Unicode emojis across src/ directory', () => {
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });
  const srcFiles = walk(path.join(PROJECT_ROOT, 'src')).filter((f) => /\.(js|jsx)$/.test(f));
  const emojiRe = /\p{Extended_Pictographic}/gu;
  const hits = [];
  for (const file of srcFiles) {
    const text = fs.readFileSync(file, 'utf8');
    const matches = text.match(emojiRe);
    if (matches) {
      hits.push({ file: path.relative(PROJECT_ROOT, file), matches: [...new Set(matches)] });
    }
  }
  assert.deepEqual(hits, [], `Unexpected emojis in src/: ${JSON.stringify(hits)}`);
});

test('Tarafsızlık: Module 5 exam options are visually and linguistically uniform without Zap icon or exclamation cues', () => {
  const examSrc = fs.readFileSync(
    path.join(PROJECT_ROOT, 'src', 'components', 'modul5', 'DigitalDrivingExam.jsx'),
    'utf8'
  );
  assert.equal(/<Zap\b/.test(examSrc), false, 'DigitalDrivingExam must not render Zap lightning icon');
  assert.equal(/from-amber-50 to-rose-50/.test(examSrc), false, 'Choice buttons must not use amber/rose gradient');
  assert.equal(/border-amber-400/.test(examSrc), false, 'Choice buttons must not use distinct amber border');

  for (const stop of MODUL5_STOPS) {
    assert.equal(
      stop.impulseTrapLabel.includes('!'),
      false,
      `${stop.id} impulseTrapLabel must not contain exclamation mark`
    );
    for (const opt of stop.options) {
      assert.equal(
        opt.label.includes('!'),
        false,
        `${stop.id} option ${opt.id} must not contain exclamation mark`
      );
    }
  }
});

test('Tarafsızlık: Module 3 segments have no exclamation cues, balanced fallacy key, and Module 2 varies true-item position', () => {
  for (const v of MODULE3_CASES) {
    for (const seg of v.segments) {
      assert.equal(seg.text.includes('!'), false, `${v.id} segment ${seg.id} must not contain exclamation mark`);
    }
  }

  const m3Counts = [0, 0, 0, 0];
  for (const v of MODULE3_CASES) {
    m3Counts[v.fallacyQuestion.correctIndex] += 1;
  }
  assert.ok(m3Counts.every((c) => c >= 1 && c <= 2), `Module 3 key distribution unbalanced: ${JSON.stringify(m3Counts)}`);

  const m3Stats = computeLengthStats(
    MODULE3_CASES,
    (v) => v.fallacyQuestion.options,
    (v) => v.fallacyQuestion.correctIndex
  );
  assert.ok(m3Stats.uniqueLongest <= 2, `Module 3 uniqueLongest too high: ${m3Stats.uniqueLongest}`);

  const m2TruePositions = MODULE2_CASES.map((sc) => sc.falseMemoryItems.findIndex((it) => it.inText));
  assert.ok(new Set(m2TruePositions).size >= 3, `Module 2 inText positions should vary: ${JSON.stringify(m2TruePositions)}`);
});
