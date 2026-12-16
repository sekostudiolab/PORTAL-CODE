#!/usr/bin/env node
/**
 * Dijital Ehliyet 101 — 19 Nanobanana 3 Medya Varligi Dogrulama Betigi
 * Sifir harici bagimlilikla varlik mevcudiyeti, boyut sinirlari, magic-byte formati
 * ve yerel JPEG (SOF0/SOF1/SOF2) / PNG (IHDR) cozunurluk + en-boy orani denetimi yapar.
 *
 * Kullanim:
 *   node scripts/verify-media-assets.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_MANIFEST } from './generate-nanobanana3-assets.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const MIN_BYTES = 10 * 1024; // 10 KiB
const MAX_HARD_BYTES = 4 * 1024 * 1024; // 4 MiB
const ASPECT_RATIO_TOLERANCE = 0.10; // %10 goreli tolerans

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

export function detectImageFormat(buffer) {
  if (!buffer || buffer.length < 4) return null;

  if (
    buffer.length >= 8 &&
    PNG_SIGNATURE.every((byte, idx) => buffer[idx] === byte)
  ) {
    return 'image/png';
  }

  // Bazi bozuk veya kisaltilmis PNG basliklarini da yakalamak icin ilk 4 bayt kontrolu
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return 'image/png-corrupt';
  }

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }

  return null;
}

export function parsePngDimensions(buffer) {
  if (!buffer || buffer.length < 24) return null;
  if (!PNG_SIGNATURE.every((byte, idx) => buffer[idx] === byte)) return null;

  const chunkType = buffer.toString('ascii', 12, 16);
  if (chunkType !== 'IHDR') return null;

  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (!width || !height) return null;

  return { width, height, codec: 'PNG/IHDR' };
}

export function parseJpegDimensions(buffer) {
  if (!buffer || buffer.length < 4) return null;
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) return null;

  let offset = 2;
  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      return null;
    }
    while (offset < buffer.length && buffer[offset] === 0xff) {
      offset += 1;
    }
    if (offset >= buffer.length) break;

    const marker = buffer[offset];
    offset += 1;

    // Bagimsiz isaretciler (byte-stuffing, TEM, RST0..RST7)
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      continue;
    }
    // EOI veya SOS: SOF her zaman SOS oncesinde yer alir
    if (marker === 0xd9 || marker === 0xda) {
      break;
    }

    if (offset + 2 > buffer.length) break;
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) {
      return null;
    }

    // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2)
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      if (segmentLength < 7) return null;
      const height = buffer.readUInt16BE(offset + 3);
      const width = buffer.readUInt16BE(offset + 5);
      if (!width || !height) return null;
      const sofName = marker === 0xc0 ? 'SOF0' : marker === 0xc1 ? 'SOF1' : 'SOF2';
      return { width, height, codec: `JPEG/${sofName}` };
    }

    offset += segmentLength;
  }

  return null;
}

export function parseExpectedRatio(aspectRatioStr) {
  const parts = String(aspectRatioStr || '').split(':').map(Number);
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  return parts[0] / parts[1];
}

export function formatKiB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

export function verifyAsset(asset, rootDir = PROJECT_ROOT) {
  const absPath = path.join(rootDir, asset.outputPath);
  const expectedFormatLabel = asset.mimeType === 'image/png' ? 'PNG' : 'JPG';

  if (!fs.existsSync(absPath)) {
    return {
      asset,
      status: 'MISSING',
      sizeBytes: 0,
      dimensions: null,
      warning: null,
      message: `Dosya eksik (${expectedFormatLabel}, ${asset.aspectRatio})`,
    };
  }

  let stat;
  try {
    stat = fs.statSync(absPath);
  } catch (err) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes: 0,
      dimensions: null,
      warning: null,
      message: `Dosya okunamadi: ${err?.message || err}`,
    };
  }

  if (!stat.isFile()) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes: 0,
      dimensions: null,
      warning: null,
      message: 'Hedef yol normal bir dosya degil',
    };
  }

  const sizeBytes = stat.size;
  if (sizeBytes < MIN_BYTES) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions: null,
      warning: null,
      message: `Cok kucuk veya bos (${formatKiB(sizeBytes)} < 10.0 KiB)`,
    };
  }

  if (sizeBytes > MAX_HARD_BYTES) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions: null,
      warning: null,
      message: `4 MiB ust sinirini asiyor (${(sizeBytes / (1024 * 1024)).toFixed(2)} MiB > 4.00 MiB)`,
    };
  }

  const buffer = fs.readFileSync(absPath);
  const detectedFormat = detectImageFormat(buffer);

  if (detectedFormat === 'image/png-corrupt') {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions: null,
      warning: null,
      message: 'Bozuk PNG basligi (gecersiz magic bytes)',
    };
  }

  if (!detectedFormat) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions: null,
      warning: null,
      message: `Gecersiz/bozuk dosya formati (beklenen ${expectedFormatLabel} magic bytes bulunamadi)`,
    };
  }

  if (detectedFormat !== asset.mimeType) {
    const actualLabel = detectedFormat === 'image/png' ? 'PNG' : 'JPEG';
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions: null,
      warning: null,
      message: `Yanlis format: beklenen ${expectedFormatLabel}, gercek icerik ${actualLabel}`,
    };
  }

  const dimensions =
    asset.mimeType === 'image/png'
      ? parsePngDimensions(buffer)
      : parseJpegDimensions(buffer);

  if (!dimensions) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions: null,
      warning: null,
      message: `Bozuk ${expectedFormatLabel} dosyasi (IHDR/SOF cozunurluk bilgisi okunamadi)`,
    };
  }

  const expectedRatio = parseExpectedRatio(asset.aspectRatio);
  const actualRatio = dimensions.width / dimensions.height;
  const relativeDiff = expectedRatio
    ? Math.abs(actualRatio - expectedRatio) / expectedRatio
    : 0;

  if (expectedRatio && relativeDiff > ASPECT_RATIO_TOLERANCE) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions,
      warning: null,
      message: `En-boy orani uyumsuz: ${dimensions.width}x${dimensions.height} (oran ${actualRatio.toFixed(2)}, beklenen ${asset.aspectRatio} = ${expectedRatio.toFixed(2)})`,
    };
  }

  if (asset.aspectRatio === '16:9' && dimensions.width <= dimensions.height) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions,
      warning: null,
      message: `Yatay (16:9) olmali, dikey/kare bulundu (${dimensions.width}x${dimensions.height})`,
    };
  }

  if (asset.aspectRatio === '3:4' && dimensions.height <= dimensions.width) {
    return {
      asset,
      status: 'FAIL',
      sizeBytes,
      dimensions,
      warning: null,
      message: `Dikey portre (3:4) olmali, yatay/kare bulundu (${dimensions.width}x${dimensions.height})`,
    };
  }

  const warning =
    sizeBytes > asset.maxBytes
      ? `Hedef boyut (${Math.round(asset.maxBytes / 1024)} KiB) asildi: ${formatKiB(sizeBytes)}`
      : null;

  return {
    asset,
    status: 'PASS',
    sizeBytes,
    dimensions,
    warning,
    message: warning ? `UYARI: ${warning}` : 'Uygun',
  };
}

export function verifyAllAssets(manifest = ASSET_MANIFEST, rootDir = PROJECT_ROOT) {
  const results = manifest.map((asset) => verifyAsset(asset, rootDir));
  const passCount = results.filter((r) => r.status === 'PASS').length;
  const missingCount = results.filter((r) => r.status === 'MISSING').length;
  const failCount = results.filter((r) => r.status === 'FAIL').length;
  const warnCount = results.filter((r) => Boolean(r.warning)).length;

  return {
    results,
    total: manifest.length,
    passCount,
    missingCount,
    failCount,
    warnCount,
    allPassed: passCount === manifest.length,
  };
}

function printReport(report) {
  const colStatus = 9;
  const colId = 26;
  const colSpec = 9;
  const colSize = 11;
  const colDim = 13;

  const header = [
    'DURUM'.padEnd(colStatus),
    'VARLIK ID'.padEnd(colId),
    'HEDEF'.padEnd(colSpec),
    'BOYUT'.padEnd(colSize),
    'COZUNURLUK'.padEnd(colDim),
    'ACIKLAMA / YOL',
  ].join(' | ');

  console.log('');
  console.log('=== Dijital Ehliyet 101 — Medya Varligi Dogrulama Raporu (19 Gorsel) ===');
  console.log(header);
  console.log('-'.repeat(header.length + 28));

  for (const row of report.results) {
    const tag = `[${row.status}]`.padEnd(colStatus);
    const id = row.asset.id.padEnd(colId);
    const fmt = row.asset.mimeType === 'image/png' ? 'PNG' : 'JPG';
    const spec = `${row.asset.aspectRatio} ${fmt}`.padEnd(colSpec);
    const sizeStr = (row.sizeBytes > 0 ? formatKiB(row.sizeBytes) : '-').padEnd(colSize);
    const dimStr = (
      row.dimensions ? `${row.dimensions.width}x${row.dimensions.height}` : '-'
    ).padEnd(colDim);
    const detail =
      row.status === 'PASS' && !row.warning
        ? row.asset.outputPath
        : `${row.message} (${row.asset.outputPath})`;

    console.log(`${tag} | ${id} | ${spec} | ${sizeStr} | ${dimStr} | ${detail}`);
  }

  console.log('-'.repeat(header.length + 28));
  console.log(
    `Özet: ${report.passCount} / ${report.total} hazır | Eksik: ${report.missingCount} | Hatalı: ${report.failCount} | Boyut Uyarısı: ${report.warnCount}`
  );

  if (!report.allPassed) {
    console.log('');
    console.log('Sonraki Adim:');
    console.log('  1. Eksik veya hatali gorselleri ilgili klasorlere yerlestirin:');
    console.log('     - public/media/showcase/*.jpg (16:9 yatay JPEG, >= 10 KiB, hedef <= 3072 KiB)');
    console.log('     - public/media/characters/*.jpg (3:4 dikey portre JPEG, >= 10 KiB, hedef <= 3072 KiB)');
    console.log('     - public/media/equipment/*.jpg (1:1 kare JPEG, >= 10 KiB, hedef <= 3072 KiB)');
    console.log('  2. Gercek dosya uzantisi ile icerik formatinin (JPEG/PNG) eslestiginden emin olun.');
    console.log('  3. Kontrol icin tekrar calistirin: node scripts/verify-media-assets.mjs');
  }
  console.log('');
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const report = verifyAllAssets();
  printReport(report);
  process.exit(report.allPassed ? 0 : 1);
}
