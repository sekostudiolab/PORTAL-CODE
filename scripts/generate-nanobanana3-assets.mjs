#!/usr/bin/env node
/**
 * Nanobanana 3 (`gemini-nano-banana-3`) Gorsel Uretim Araci
 * Dijital Ehliyet 101 — Vitrin, Karakter ve Savunma Ekipmani Envanteri (19 Gorsel)
 *
 * Kullanim:
 *   node scripts/generate-nanobanana3-assets.mjs --dry-run
 *   GEMINI_API_KEY=... node scripts/generate-nanobanana3-assets.mjs
 *   GEMINI_API_KEY=... node scripts/generate-nanobanana3-assets.mjs --only=karakter-kiz --force
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const DEFAULT_MODEL = process.env.NANOBANANA_MODEL || 'gemini-nano-banana-3';

const FORBIDDEN_PROMPT_TERMS = [
  ['nar', 'koz'].join(''),
  'weapon',
  'sword',
  'gun',
  'rifle',
  'pistol',
  'blaster',
  'laser',
  'bomb',
  'spear',
  'blade',
  'combat',
  'battle',
  'attack',
  'fight',
  'kılıç',
  'silah',
  'bomba',
  'tüfek',
  'lazer',
  'saldırı',
  'savaş',
];

const STYLE_GUARD =
  'Stylized 3D animated educational film aesthetic, warm cinematic laboratory lighting, crisp textures, clean composition, zero text, zero letters, zero watermarks, strictly peaceful non-violent educational defense theme.';

const UNIFORM_BASE_GIRL =
  '11-year-old Turkish middle-school girl detective with friendly confident smile, wearing a bright red school uniform knit sweater over a neat white polo collar and tailored navy blue school pants, standing in a clean dark-navy-to-teal digital media laboratory pedestal backdrop, three-quarter full-body portrait clearly showing the red school uniform top and navy blue pants';

const UNIFORM_BASE_BOY =
  '11-year-old Turkish middle-school boy detective with friendly confident smile, wearing a bright red school uniform knit sweater over a neat white polo collar and tailored navy blue school pants, standing in a clean dark-navy-to-teal digital media laboratory pedestal backdrop, three-quarter full-body portrait clearly showing the red school uniform top and navy blue pants';

export const ASSET_MANIFEST = [
  // 1. Showcase Site Visuals (2 assets, 16:9 .jpg, 2K ~2.0–2.5 MiB, <= 3 MiB)
  {
    id: 'hero-cifte-kalkan',
    category: 'showcase',
    outputPath: 'public/media/showcase/hero-cifte-kalkan.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '16:9',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Wide futuristic yet warm Turkish middle-school digital media laboratory showcase scene. A glowing translucent blue and teal double energy shield dome gently protects two young students (wearing red school uniform sweaters and navy blue pants) examining floating holographic nature and history photographs with a magnifying glass. Luminous slate-navy studio atmosphere, hopeful educational mood.`,
  },
  {
    id: 'showcase-savunma-gelisimi',
    category: 'showcase',
    outputPath: 'public/media/showcase/showcase-savunma-gelisimi.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '16:9',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Cheerful educational showcase banner featuring a friendly young middle-school student in a bright red school uniform and navy blue pants standing calmly at the center of a glowing teal laboratory stage, surrounded in a balanced semi-circle by five floating peaceful holographic defense icons: glowing cyan smart glasses, a sleek translucent blue safety visor helmet, a hexagonal turquoise protection shield, a luminous teal protective vest, and a golden-emerald laurel seal.`,
  },

  // 2. Girl Starter & Progressive Character Portraits (6 assets, 3:4 .jpg, 2K ~2.0–2.5 MiB, <= 3 MiB)
  {
    id: 'karakter-kiz-seviye-0',
    category: 'character',
    gender: 'kiz',
    level: 0,
    outputPath: 'public/media/characters/karakter-kiz-seviye-0.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} ${UNIFORM_BASE_GIRL}. Starter stage level 0 with no digital accessories yet, calm upright posture, hands resting naturally.`,
  },
  {
    id: 'karakter-kiz-seviye-1',
    category: 'character',
    gender: 'kiz',
    level: 1,
    outputPath: 'public/media/characters/karakter-kiz-seviye-1.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-kiz-seviye-0.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same girl detective face, hairstyle, pose, bright red school uniform sweater with white collar, navy blue pants, and dark-navy-to-teal lab pedestal backdrop from the reference image. Add glowing cyan-teal holographic analytical smart glasses resting comfortably on her face with a subtle magnifying lens gleam.`,
  },
  {
    id: 'karakter-kiz-seviye-2',
    category: 'character',
    gender: 'kiz',
    level: 2,
    outputPath: 'public/media/characters/karakter-kiz-seviye-2.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-kiz-seviye-1.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same girl detective, glowing cyan-teal smart glasses, bright red school uniform sweater, navy blue pants, and lab backdrop from the reference image. Add a sleek lightweight translucent navy-and-cyan holographic safety visor helmet designed for perception protection, leaving her friendly face and smart glasses clearly visible.`,
  },
  {
    id: 'karakter-kiz-seviye-3',
    category: 'character',
    gender: 'kiz',
    level: 3,
    outputPath: 'public/media/characters/karakter-kiz-seviye-3.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-kiz-seviye-2.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same girl detective, smart glasses, holographic safety helmet, bright red school uniform sweater, navy blue pants, and lab backdrop from the reference image. Add a translucent hexagonal turquoise-amber digital protection shield gently held on her left forearm showing a peaceful pause-and-shield emblem.`,
  },
  {
    id: 'karakter-kiz-seviye-4',
    category: 'character',
    gender: 'kiz',
    level: 4,
    outputPath: 'public/media/characters/karakter-kiz-seviye-4.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-kiz-seviye-3.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same girl detective, smart glasses, holographic safety helmet, hexagonal digital shield, and lab backdrop from the reference image. Add a sleek luminous navy-and-teal digital protective vest worn cleanly over her bright red school uniform sweater so the red sleeves, red lower hem, white collar, and navy blue pants remain clearly visible.`,
  },
  {
    id: 'karakter-kiz-seviye-5',
    category: 'character',
    gender: 'kiz',
    level: 5,
    outputPath: 'public/media/characters/karakter-kiz-seviye-5.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-kiz-seviye-4.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same girl detective wearing all four defense items (smart glasses, holographic safety helmet, hexagonal digital shield, protective vest) over her bright red school uniform and navy blue pants from the reference image. Add a radiant golden-emerald holographic protection aura halo ring and gentle digital laurel emblem glowing behind her.`,
  },

  // 3. Boy Starter & Progressive Character Portraits (6 assets, 3:4 .jpg, 2K ~2.0–2.5 MiB, <= 3 MiB)
  {
    id: 'karakter-erkek-seviye-0',
    category: 'character',
    gender: 'erkek',
    level: 0,
    outputPath: 'public/media/characters/karakter-erkek-seviye-0.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} ${UNIFORM_BASE_BOY}. Starter stage level 0 with no digital accessories yet, calm upright posture, hands resting naturally.`,
  },
  {
    id: 'karakter-erkek-seviye-1',
    category: 'character',
    gender: 'erkek',
    level: 1,
    outputPath: 'public/media/characters/karakter-erkek-seviye-1.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-erkek-seviye-0.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same boy detective face, hairstyle, pose, bright red school uniform sweater with white collar, navy blue pants, and dark-navy-to-teal lab pedestal backdrop from the reference image. Add glowing cyan-teal holographic analytical smart glasses resting comfortably on his face with a subtle magnifying lens gleam.`,
  },
  {
    id: 'karakter-erkek-seviye-2',
    category: 'character',
    gender: 'erkek',
    level: 2,
    outputPath: 'public/media/characters/karakter-erkek-seviye-2.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-erkek-seviye-1.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same boy detective, glowing cyan-teal smart glasses, bright red school uniform sweater, navy blue pants, and lab backdrop from the reference image. Add a sleek lightweight translucent navy-and-cyan holographic safety visor helmet designed for perception protection, leaving his friendly face and smart glasses clearly visible.`,
  },
  {
    id: 'karakter-erkek-seviye-3',
    category: 'character',
    gender: 'erkek',
    level: 3,
    outputPath: 'public/media/characters/karakter-erkek-seviye-3.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-erkek-seviye-2.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same boy detective, smart glasses, holographic safety helmet, bright red school uniform sweater, navy blue pants, and lab backdrop from the reference image. Add a translucent hexagonal turquoise-amber digital protection shield gently held on his left forearm showing a peaceful pause-and-shield emblem.`,
  },
  {
    id: 'karakter-erkek-seviye-4',
    category: 'character',
    gender: 'erkek',
    level: 4,
    outputPath: 'public/media/characters/karakter-erkek-seviye-4.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-erkek-seviye-3.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same boy detective, smart glasses, holographic safety helmet, hexagonal digital shield, and lab backdrop from the reference image. Add a sleek luminous navy-and-teal digital protective vest worn cleanly over his bright red school uniform sweater so the red sleeves, red lower hem, white collar, and navy blue pants remain clearly visible.`,
  },
  {
    id: 'karakter-erkek-seviye-5',
    category: 'character',
    gender: 'erkek',
    level: 5,
    outputPath: 'public/media/characters/karakter-erkek-seviye-5.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '3:4',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: 'public/media/characters/karakter-erkek-seviye-4.jpg',
    prompt: `${STYLE_GUARD} Keep the exact same boy detective wearing all four defense items (smart glasses, holographic safety helmet, hexagonal digital shield, protective vest) over his bright red school uniform and navy blue pants from the reference image. Add a radiant golden-emerald holographic protection aura halo ring and gentle digital laurel emblem glowing behind him.`,
  },

  // 4. Individual Defense Equipment Icons (5 assets, 1:1 .jpg, 2K ~2.0–2.5 MiB, <= 3 MiB)
  {
    id: 'ekipman-1-gozluk',
    category: 'equipment',
    outputPath: 'public/media/equipment/ekipman-1-gozluk.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '1:1',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Stylized 3D isometric game medallion icon centered on a dark navy circular badge background: glowing cyan-and-teal analytical smart glasses with a subtle optical lens highlight.`,
  },
  {
    id: 'ekipman-2-kask',
    category: 'equipment',
    outputPath: 'public/media/equipment/ekipman-2-kask.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '1:1',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Stylized 3D isometric game medallion icon centered on a dark navy circular badge background: sleek lightweight futuristic translucent blue-and-teal perception safety visor helmet.`,
  },
  {
    id: 'ekipman-3-kalkan',
    category: 'equipment',
    outputPath: 'public/media/equipment/ekipman-3-kalkan.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '1:1',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Stylized 3D isometric game medallion icon centered on a dark navy circular badge background: translucent hexagonal turquoise-and-amber digital protection shield featuring a peaceful pause symbol in the center.`,
  },
  {
    id: 'ekipman-4-yelek',
    category: 'equipment',
    outputPath: 'public/media/equipment/ekipman-4-yelek.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '1:1',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Stylized 3D isometric game medallion icon centered on a dark navy circular badge background: sleek luminous navy-and-teal protective digital vest with subtle glowing safety seams.`,
  },
  {
    id: 'ekipman-5-aura',
    category: 'equipment',
    outputPath: 'public/media/equipment/ekipman-5-aura.jpg',
    mimeType: 'image/jpeg',
    aspectRatio: '1:1',
    maxBytes: 3 * 1024 * 1024,
    referenceFrom: null,
    prompt: `${STYLE_GUARD} Stylized 3D isometric game medallion icon centered on a dark navy circular badge background: radiant golden-emerald circular protection aura ring framing a digital graduation laurel seal.`,
  },
];

function loadDotEnvIfPresent() {
  const candidates = [
    path.join(PROJECT_ROOT, '.env.local'),
    path.join(PROJECT_ROOT, '.env'),
    path.join(os.homedir(), '.env'),
  ];

  for (const envPath of candidates) {
    if (!fs.existsSync(envPath)) continue;
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && !process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

export function validateManifest(manifest = ASSET_MANIFEST) {
  const errors = [];
  if (manifest.length !== 19) {
    errors.push(`Beklenen varlik sayisi 19 iken ${manifest.length} bulundu.`);
  }

  const seenIds = new Set();
  const seenPaths = new Set();

  for (let i = 0; i < manifest.length; i += 1) {
    const asset = manifest[i];
    if (seenIds.has(asset.id)) {
      errors.push(`Tekrarlanan id: ${asset.id}`);
    }
    seenIds.add(asset.id);

    if (seenPaths.has(asset.outputPath)) {
      errors.push(`Tekrarlanan outputPath: ${asset.outputPath}`);
    }

    const fileName = path.basename(asset.outputPath);
    if (!/^[a-z0-9-]+\.(jpg|png)$/.test(fileName)) {
      errors.push(`Dosya adi kucuk ASCII ve tire kuralina uymuyor: ${asset.outputPath}`);
    }

    if (!asset.outputPath.startsWith('public/media/')) {
      errors.push(`Gecersiz hedef klasor: ${asset.outputPath}`);
    }

    const lowerPrompt = String(asset.prompt || '').toLowerCase();
    for (const term of FORBIDDEN_PROMPT_TERMS) {
      if (lowerPrompt.includes(term)) {
        errors.push(`Yasakli terim ("${term}") bulundu -> ${asset.id}`);
      }
    }

    if (asset.category === 'character') {
      if (!lowerPrompt.includes('red school uniform') || !lowerPrompt.includes('navy blue')) {
        errors.push(`Kirmizi okul formasi / lacivert pantolon kurali eksik -> ${asset.id}`);
      }
      if (asset.aspectRatio !== '3:4') {
        errors.push(`Karakter en-boy orani 3:4 olmali -> ${asset.id}`);
      }
    }

    if (asset.referenceFrom) {
      if (!seenPaths.has(asset.referenceFrom)) {
        errors.push(`Referans zinciri hatali (${asset.id} -> ${asset.referenceFrom} daha once tanimlanmamis).`);
      }
    }

    seenPaths.add(asset.outputPath);
  }

  return errors;
}

function extractImageFromInteraction(interaction) {
  const candidates = [];

  if (Array.isArray(interaction?.outputs)) {
    for (const item of interaction.outputs) {
      candidates.push(item);
    }
  }
  if (Array.isArray(interaction?.steps)) {
    for (const step of interaction.steps) {
      if (Array.isArray(step?.content)) {
        for (const item of step.content) {
          candidates.push(item);
        }
      }
    }
  }

  for (const content of candidates) {
    if (content?.type === 'image' && content?.data) {
      return {
        base64: content.data,
        mimeType: content.mime_type || null,
      };
    }
  }
  return null;
}

function detectMimeFromBuffer(buffer) {
  if (!buffer || buffer.length < 8) return null;
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png';
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  return null;
}

async function generateSingleAsset(ai, model, asset) {
  const absOut = path.join(PROJECT_ROOT, asset.outputPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  const ext = path.extname(asset.outputPath).toLowerCase().replace('.', '');
  const expectedMime = ext === 'png' ? 'image/png' : 'image/jpeg';

  let inputPayload = asset.prompt;
  if (asset.referenceFrom) {
    const absRef = path.join(PROJECT_ROOT, asset.referenceFrom);
    if (!fs.existsSync(absRef)) {
      throw new Error(`Referans dosya bulunamadi: ${asset.referenceFrom}`);
    }
    const refBase64 = fs.readFileSync(absRef).toString('base64');
    inputPayload = [
      { type: 'text', text: asset.prompt },
      { type: 'image', data: refBase64, mime_type: 'image/jpeg' },
    ];
  }

  const interaction = await ai.interactions.create({
    model,
    response_modalities: ['image'],
    response_format: {
      type: 'image',
      aspect_ratio: asset.aspectRatio,
      mime_type: expectedMime,
    },
    input: inputPayload,
  });

  const img = extractImageFromInteraction(interaction);
  if (!img) {
    throw new Error(`Nanobanana 3 gorsel ciktisi bos dondu: ${asset.id}`);
  }

  const buffer = Buffer.from(img.base64, 'base64');
  const detectedMime = detectMimeFromBuffer(buffer);
  const reportedMime = img.mimeType ? String(img.mimeType).toLowerCase() : null;
  const resolvedMime = detectedMime || reportedMime || expectedMime;

  if (expectedMime === 'image/png' && resolvedMime !== 'image/png') {
    throw new Error(
      `PNG varligi (${asset.id}) icin beklenmeyen MIME turu dondu: raporlanan=${reportedMime || 'yok'}, tespit=${detectedMime || 'bilinmiyor'}.`
    );
  }
  if (reportedMime && reportedMime !== expectedMime) {
    console.warn(`[UYARI] ${asset.id} icin beklenen MIME ${expectedMime}, donen MIME ${reportedMime}.`);
  }

  fs.writeFileSync(absOut, buffer);

  const kb = (buffer.length / 1024).toFixed(1);
  const limitKb = Math.round(asset.maxBytes / 1024);
  const sizeNote = buffer.length > asset.maxBytes ? `UYARI: hedef <= ${limitKb} KiB asildi` : `hedef <= ${limitKb} KiB uygun`;
  console.log(`[OK] ${asset.outputPath} (${kb} KiB, ${sizeNote})`);
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes('--dry-run');
  const force = args.includes('--force');
  const onlyArg = args.find((a) => a.startsWith('--only='));
  const onlyFilter = onlyArg ? onlyArg.split('=')[1].trim() : '';

  const validationErrors = validateManifest(ASSET_MANIFEST);
  if (validationErrors.length > 0) {
    console.error('Manifest dogrulama hatasi:');
    validationErrors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }

  const targets = onlyFilter
    ? ASSET_MANIFEST.filter((item) => item.id.includes(onlyFilter) || item.outputPath.includes(onlyFilter))
    : ASSET_MANIFEST;

  if (isDryRun) {
    console.log(`[DRY-RUN] Nanobanana 3 Manifest Dogrulamasi Basarili (${ASSET_MANIFEST.length}/19 varlik).`);
    console.log(`[DRY-RUN] Model: ${DEFAULT_MODEL} (v1beta interactions.create)`);
    for (const item of targets) {
      const refLabel = item.referenceFrom ? ` <- ref:${path.basename(item.referenceFrom)}` : '';
      console.log(`  - ${item.id} [${item.aspectRatio}] -> ${item.outputPath}${refLabel}`);
    }
    process.exit(0);
  }

  loadDotEnvIfPresent();
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error(
      [
        'HATA: GEMINI_API_KEY bulunamadi.',
        'Nanobanana 3 (gemini-nano-banana-3) canli gorsel uretimi icin ucretli (Paid-tier) bir GEMINI_API_KEY gereklidir.',
        'Ornek kullanim (PowerShell):',
        '  $env:GEMINI_API_KEY="AIza..."',
        '  node scripts/generate-nanobanana3-assets.mjs',
        'Veya anahtari $HOME\\.env ya da .env.local dosyasina ekleyin.',
      ].join('\n')
    );
    process.exit(1);
  }

  let GoogleGenAI;
  try {
    ({ GoogleGenAI } = await import('@google/genai'));
  } catch {
    console.error(
      [
        'HATA: @google/genai paketi yuklu degil.',
        'Yuklemek icin: npm install --no-save @google/genai',
      ].join('\n')
    );
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey, apiVersion: 'v1beta' });
  console.log(`Nanobanana 3 gorsel uretimi baslatiliyor (Model: ${DEFAULT_MODEL}, Hedef: ${targets.length} dosya)...`);

  for (const asset of targets) {
    const absOut = path.join(PROJECT_ROOT, asset.outputPath);
    if (!force && fs.existsSync(absOut)) {
      console.log(`[ATLANDI] ${asset.outputPath} zaten mevcut (--force ile yeniden uretilebilir).`);
      continue;
    }
    await generateSingleAsset(ai, DEFAULT_MODEL, asset);
  }

  console.log('Tum hedeflenen Nanobanana 3 varliklari tamamlandi.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error('Gorsel uretim hatasi:', err?.message || err);
    process.exit(1);
  });
}
