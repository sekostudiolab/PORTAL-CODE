import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  DEFENSE_GEAR_CATALOG,
  STARTER_CHARACTERS,
  getCharacterDefenseLevel,
  getCharacterStageImage,
  getDefenseGearForModule,
  getUnlockedDefenseGear,
  normalizeAvatarGender,
} from '../src/data/character-gear-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const WEAPON_VIOLENCE_PATTERN =
  /(?<![\p{L}\p{N}])(silah|kılıç|kilic|tabanca|tüfek|tufek|bomba|saldırı|saldiri|savaş|savas|bıçak|bicak|ok|yay|lazer|weapon|sword|gun|rifle|combat|attack)(?![\p{L}\p{N}])/giu;

const COMMERCIAL_BRAND_PATTERN =
  /\b(Nanobanana|Pixar|TikTok|Instagram|YouTube|Reels|Shorts|Canva|Gemini)\b/gi;

function walkFiles(dirPath, exts) {
  const results = [];
  if (!fs.existsSync(dirPath)) return results;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, exts));
    } else if (!exts || exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

function stripAllowedNonViolentNegations(text) {
  return text
    .replace(/şiddet\s*\/\s*silah\s+yok/giu, '')
    .replace(/savaşsız/giu, '')
    .replace(/savaş\s+içermeyen/giu, '');
}

test('STARTER_CHARACTERS defines girl and boy with red school uniform and navy pants', () => {
  assert.deepEqual(Object.keys(STARTER_CHARACTERS).sort(), ['erkek', 'kiz']);

  for (const gender of ['kiz', 'erkek']) {
    const starter = STARTER_CHARACTERS[gender];
    assert.equal(starter.id, gender);
    assert.match(starter.subtitle, /Kırmızı Okul Forması/i);
    assert.match(starter.subtitle, /Lacivert Pantolon/i);
    assert.equal(starter.starterImage, `/media/characters/karakter-${gender}-seviye-0.jpg`);
  }
});

test('DEFENSE_GEAR_CATALOG has 5 defense-only items mapped 1:1 to modul-1..modul-5 with zero weapon keywords', () => {
  assert.equal(DEFENSE_GEAR_CATALOG.length, 5);

  const expectedIds = [
    'dijital-gozluk',
    'holografik-kask',
    'dijital-kalkan',
    'dijital-yelek',
    'ehliyet-aurasi',
  ];

  DEFENSE_GEAR_CATALOG.forEach((gear, idx) => {
    const expectedModule = `modul-${idx + 1}`;
    assert.equal(gear.order, idx + 1);
    assert.equal(gear.moduleId, expectedModule);
    assert.equal(gear.id, expectedIds[idx]);
    assert.ok(gear.title.length > 0);
    assert.ok(gear.defenseRole.length > 0);
    assert.match(gear.iconPath, /^\/media\/equipment\/ekipman-\d+-[a-z]+\.jpg$/);

    const serialized = [
      gear.id,
      gear.title,
      gear.shortLabel,
      gear.defenseRole,
      gear.shieldLayer,
      gear.valueFilterLink,
      gear.unlockHint,
    ].join(' ');
    const matches = serialized.match(WEAPON_VIOLENCE_PATTERN);
    assert.equal(matches, null, `Found forbidden weapon/combat keyword in ${gear.id}: ${matches}`);
  });
});

test('normalizeAvatarGender normalizes valid and fallback values deterministically', () => {
  assert.equal(normalizeAvatarGender('kiz'), 'kiz');
  assert.equal(normalizeAvatarGender('erkek'), 'erkek');
  assert.equal(normalizeAvatarGender(undefined), 'kiz');
  assert.equal(normalizeAvatarGender(null), 'kiz');
  assert.equal(normalizeAvatarGender('other'), 'kiz');
});

test('character progression helpers handle empty, partial, unordered/duplicate, and full module arrays', () => {
  // Empty & invalid
  for (const emptyInput of [[], undefined, null, ['modul-0']]) {
    assert.equal(getCharacterDefenseLevel(emptyInput), 0);
    assert.deepEqual(getUnlockedDefenseGear(emptyInput), []);
    assert.equal(getCharacterStageImage('kiz', emptyInput), '/media/characters/karakter-kiz-seviye-0.jpg');
    assert.equal(getCharacterStageImage('erkek', emptyInput), '/media/characters/karakter-erkek-seviye-0.jpg');
  }

  // Partial
  const partial = ['modul-0', 'modul-1'];
  assert.equal(getCharacterDefenseLevel(partial), 1);
  assert.deepEqual(
    getUnlockedDefenseGear(partial).map((g) => g.id),
    ['dijital-gozluk']
  );
  assert.equal(getCharacterStageImage('erkek', partial), '/media/characters/karakter-erkek-seviye-1.jpg');

  // Unordered & duplicates & non-catalog modules
  const messy = ['modul-3', 'modul-1', 'modul-1', 'modul-0', 'bilinmeyen-modul'];
  assert.equal(getCharacterDefenseLevel(messy), 2);
  assert.deepEqual(
    getUnlockedDefenseGear(messy).map((g) => g.id),
    ['dijital-gozluk', 'dijital-kalkan']
  );
  assert.equal(getCharacterStageImage('kiz', messy), '/media/characters/karakter-kiz-seviye-2.jpg');

  // Full 5/5 progression
  const full = ['modul-0', 'modul-1', 'modul-2', 'modul-3', 'modul-4', 'modul-5'];
  assert.equal(getCharacterDefenseLevel(full), 5);
  assert.equal(getUnlockedDefenseGear(full).length, 5);
  assert.equal(getCharacterStageImage('kiz', full), '/media/characters/karakter-kiz-seviye-5.jpg');
  assert.equal(getCharacterStageImage('erkek', full), '/media/characters/karakter-erkek-seviye-5.jpg');

  // Module lookup
  assert.equal(getDefenseGearForModule('modul-1')?.id, 'dijital-gozluk');
  assert.equal(getDefenseGearForModule('modul-5')?.id, 'ehliyet-aurasi');
  assert.equal(getDefenseGearForModule('modul-0'), null);
  assert.equal(getDefenseGearForModule(null), null);
});

test('static compliance: zero prohibited "narkoz" references across src, design doc, and generator script', () => {
  const targets = [
    ...walkFiles(path.join(PROJECT_ROOT, 'src'), ['.js', '.jsx', '.css']),
    path.join(PROJECT_ROOT, 'TASARIM_VE_OYUNLASTIRMA_ONERILERI.md'),
    path.join(PROJECT_ROOT, 'scripts', 'generate-nanobanana3-assets.mjs'),
  ];

  const forbiddenWord = ['nar', 'koz'].join('');
  for (const filePath of targets) {
    const content = fs.readFileSync(filePath, 'utf8');
    assert.equal(
      content.toLowerCase().includes(forbiddenWord),
      false,
      `Prohibited term found in ${path.relative(PROJECT_ROOT, filePath)}`
    );
  }
});

test('static compliance: zero commercial brand names in student-facing UI files', () => {
  const uiFiles = [
    ...walkFiles(path.join(PROJECT_ROOT, 'src', 'pages'), ['.js', '.jsx']),
    ...walkFiles(path.join(PROJECT_ROOT, 'src', 'components'), ['.js', '.jsx']),
  ];

  for (const filePath of uiFiles) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Internal API response mode identifier (not rendered to student UI)
    content = content.replace(/res\.mode\s*===\s*'gemini-2\.5-flash'/g, '');
    const matches = content.match(COMMERCIAL_BRAND_PATTERN);
    assert.equal(
      matches,
      null,
      `Commercial brand name(s) ${JSON.stringify(matches)} found in ${path.relative(PROJECT_ROOT, filePath)}`
    );
  }
});

test('static compliance: zero weapon or combat terms in new/updated character, doc, and showcase copy', () => {
  const homeContent = fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'pages', 'home-page.jsx'), 'utf8');
  const showcaseStart = homeContent.indexOf('{/* Hero Çifte Kalkan Görsel Sunum Şeridi */}');
  const showcaseEnd = homeContent.indexOf('{/* 3. 5 Duraklı Yolculuk Haritası */}');
  assert.ok(showcaseStart !== -1 && showcaseEnd > showcaseStart, 'Showcase section markers must exist in home-page.jsx');

  const filesToCheck = [
    {
      label: 'src/data/character-gear-data.js',
      text: fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'data', 'character-gear-data.js'), 'utf8'),
    },
    {
      label: 'src/components/common/student-character-card.jsx',
      text: fs.readFileSync(
        path.join(PROJECT_ROOT, 'src', 'components', 'common', 'student-character-card.jsx'),
        'utf8'
      ),
    },
    {
      label: 'TASARIM_VE_OYUNLASTIRMA_ONERILERI.md',
      text: fs.readFileSync(path.join(PROJECT_ROOT, 'TASARIM_VE_OYUNLASTIRMA_ONERILERI.md'), 'utf8'),
    },
    {
      label: 'src/pages/home-page.jsx (new showcase section)',
      text: homeContent.slice(showcaseStart, showcaseEnd),
    },
  ];

  for (const item of filesToCheck) {
    const cleaned = stripAllowedNonViolentNegations(item.text);
    const matches = cleaned.match(WEAPON_VIOLENCE_PATTERN);
    assert.equal(
      matches,
      null,
      `Weapon/combat term(s) ${JSON.stringify(matches)} found in ${item.label}`
    );
  }
});

test('asset manifest dry-run exits 0 and reports on-disk Nanobanana 3 raster availability', () => {
  const scriptPath = path.join(PROJECT_ROOT, 'scripts', 'generate-nanobanana3-assets.mjs');
  const stdout = execFileSync(process.execPath, [scriptPath, '--dry-run'], {
    cwd: PROJECT_ROOT,
    encoding: 'utf8',
  });
  assert.match(stdout, /19\/19 varlik/i);

  const expectedAssetPaths = [
    'public/media/showcase/hero-cifte-kalkan.jpg',
    'public/media/showcase/showcase-savunma-gelisimi.jpg',
    'public/media/characters/karakter-kiz-seviye-0.jpg',
    'public/media/characters/karakter-kiz-seviye-1.jpg',
    'public/media/characters/karakter-kiz-seviye-2.jpg',
    'public/media/characters/karakter-kiz-seviye-3.jpg',
    'public/media/characters/karakter-kiz-seviye-4.jpg',
    'public/media/characters/karakter-kiz-seviye-5.jpg',
    'public/media/characters/karakter-erkek-seviye-0.jpg',
    'public/media/characters/karakter-erkek-seviye-1.jpg',
    'public/media/characters/karakter-erkek-seviye-2.jpg',
    'public/media/characters/karakter-erkek-seviye-3.jpg',
    'public/media/characters/karakter-erkek-seviye-4.jpg',
    'public/media/characters/karakter-erkek-seviye-5.jpg',
    'public/media/equipment/ekipman-1-gozluk.jpg',
    'public/media/equipment/ekipman-2-kask.jpg',
    'public/media/equipment/ekipman-3-kalkan.jpg',
    'public/media/equipment/ekipman-4-yelek.jpg',
    'public/media/equipment/ekipman-5-aura.jpg',
  ];

  const existing = expectedAssetPaths.filter((relPath) =>
    fs.existsSync(path.join(PROJECT_ROOT, relPath))
  );
  console.log(
    `[Nanobanana 3 Asset Status] ${existing.length} / ${expectedAssetPaths.length} raster assets present on disk.`
  );
  assert.equal(
    existing.length,
    expectedAssetPaths.length,
    `Expected all ${expectedAssetPaths.length} Nanobanana 3 raster assets on disk, found ${existing.length}`
  );
  // All 19 asset filenames must conform to lowercase ASCII + hyphen rule
  for (const relPath of expectedAssetPaths) {
    assert.match(path.basename(relPath), /^[a-z0-9-]+\.jpg$/);
  }
});
