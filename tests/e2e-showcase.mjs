import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { MODUL1_CLOSING, MODUL1_GEOGRAPHY_CASES, MODUL1_HISTORY_CASES } from '../src/data/modul1Data.js';
import { MODUL5_STOPS } from '../src/data/modul5Data.js';
import { DEFENSE_GEAR_CATALOG } from '../src/data/character-gear-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const requireRasterAssets =
  process.env.REQUIRE_RASTER_ASSETS === '1' || process.argv.includes('--require-assets');
const EQUIPMENT_ICON_PATHS = DEFENSE_GEAR_CATALOG.map((g) => g.iconPath);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : null;
      server.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

function findBrowserExecutable() {
  const candidates = [
    process.env.E2E_BROWSER_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error('Headless Edge or Chrome executable not found on this machine.');
}

async function waitForHttpReady(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Retry until ready
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for HTTP server: ${url}`);
}

async function waitForCdpTarget(cdpPort, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page;
      }
    } catch {
      // Retry until CDP ready
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for CDP page target on port ${cdpPort}`);
}

class CdpSession {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.consoleErrors = [];
    this.pageExceptions = [];

    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id !== undefined) {
        const handler = this.pending.get(msg.id);
        if (handler) {
          this.pending.delete(msg.id);
          if (msg.error) {
            handler.reject(new Error(`CDP ${handler.method}: ${msg.error.message}`));
          } else {
            handler.resolve(msg.result);
          }
        }
        return;
      }

      if (msg.method === 'Runtime.exceptionThrown') {
        const details = msg.params?.exceptionDetails;
        const text =
          details?.exception?.description || details?.text || 'Unknown uncaught exception';
        this.pageExceptions.push(text);
      } else if (msg.method === 'Runtime.consoleAPICalled') {
        if (msg.params?.type === 'error') {
          const text = (msg.params.args || [])
            .map((a) => a.value ?? a.description ?? '')
            .join(' ');
          this.consoleErrors.push(text);
        }
      }
    });
  }

  static async connect(wsUrl) {
    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve, { once: true });
      ws.addEventListener('error', reject, { once: true });
    });
    const session = new CdpSession(ws);
    await session.send('Page.enable');
    await session.send('Runtime.enable');
    await session.send('DOM.enable');
    return session;
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, method });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(
        `Runtime.evaluate exception: ${
          result.exceptionDetails.exception?.description || result.exceptionDetails.text
        }`
      );
    }
    return result.result?.value;
  }

  async setViewport(width, height, mobile = false) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile,
    });
  }

  async goto(url) {
    await this.send('Page.navigate', { url });
    await this.waitFor(
      `document.readyState === 'complete' && Boolean(document.body && document.body.innerText.trim().length > 0)`,
      15000,
      `page load for ${url}`
    );
    await sleep(250);
  }

  async reload() {
    await this.send('Page.reload', { ignoreCache: false });
    await this.waitFor(
      `document.readyState === 'complete' && Boolean(document.body && document.body.innerText.trim().length > 0)`,
      15000,
      'page reload'
    );
    await sleep(300);
  }

  async waitFor(predicateJs, timeoutMs = 10000, label = 'condition') {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      const ok = await this.eval(`Boolean(${predicateJs})`);
      if (ok) return true;
      await sleep(100);
    }
    const bodyPreview = await this.eval(`document.body?.innerText?.slice(0, 350) || ''`);
    throw new Error(`Timed out waiting for ${label}. Current page preview:\n${bodyPreview}`);
  }

  async waitForText(text, timeoutMs = 10000) {
    const json = JSON.stringify(text);
    return this.waitFor(
      `document.body && (document.body.innerText.includes(${json}) || document.body.textContent.includes(${json}))`,
      timeoutMs,
      `text ${json}`
    );
  }

  async clickButtonByText(substring, options = {}) {
    const { exact = false, timeoutMs = 8000 } = options;
    const subJson = JSON.stringify(substring);
    await this.waitFor(
      `Array.from(document.querySelectorAll('button, a')).some((el) => {
        if (el.disabled) return false;
        const txt = (el.innerText || el.textContent || '').replace(/\\s+/g, ' ').trim();
        return ${exact ? `txt === ${subJson}` : `txt.includes(${subJson})`};
      })`,
      timeoutMs,
      `clickable element matching ${subJson}`
    );

    const clicked = await this.eval(`(() => {
      const els = Array.from(document.querySelectorAll('button, a'));
      const target = els.find((el) => {
        if (el.disabled) return false;
        const txt = (el.innerText || el.textContent || '').replace(/\\s+/g, ' ').trim();
        return ${exact ? `txt === ${subJson}` : `txt.includes(${subJson})`};
      });
      if (!target) return false;
      target.scrollIntoView({ block: 'center', inline: 'nearest' });
      target.click();
      return true;
    })()`);
    assert.equal(clicked, true, `Failed to click element containing: ${substring}`);
    await sleep(120);
  }

  async setInputValue(selector, value) {
    const selJson = JSON.stringify(selector);
    const valJson = JSON.stringify(value);
    const ok = await this.eval(`(() => {
      const el = document.querySelector(${selJson});
      if (!el) return false;
      el.scrollIntoView({ block: 'center' });
      const proto = el.tagName === 'TEXTAREA'
        ? window.HTMLTextAreaElement.prototype
        : window.HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
      if (setter) setter.call(el, ${valJson});
      else el.value = ${valJson};
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    })()`);
    assert.equal(ok, true, `Input not found: ${selector}`);
    await sleep(80);
  }

  async checkLayoutAndImages(viewportLabel) {
    await sleep(300);
    const report = await this.eval(`(() => {
      const brokenImgs = Array.from(document.querySelectorAll('img')).filter((img) => {
        const style = window.getComputedStyle(img);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        return !img.complete || img.naturalWidth === 0;
      }).map((img) => img.getAttribute('src'));

      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      return {
        brokenImgs,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow,
      };
    })()`);

    assert.deepEqual(
      report.brokenImgs,
      [],
      `[${viewportLabel}] Broken visible <img> tags found: ${JSON.stringify(report.brokenImgs)}`
    );
    assert.ok(
      report.scrollWidth <= report.innerWidth,
      `[${viewportLabel}] Horizontal overflow detected: scrollWidth=${report.scrollWidth} > innerWidth=${report.innerWidth}`
    );
  }

  async assertRasterImagesLoaded(expectedPaths, contextLabel, { headerPaths = [] } = {}) {
    if (!requireRasterAssets) return;
    const expectedJson = JSON.stringify(expectedPaths);
    const headerJson = JSON.stringify(headerPaths);

    await this.waitFor(
      `(() => {
        const expected = ${expectedJson};
        const headerExpected = ${headerJson};
        const isImgLoaded = (img) => {
          const style = window.getComputedStyle(img);
          if (style.display === 'none' || style.visibility === 'hidden') return false;
          return img.complete && img.naturalWidth > 0;
        };
        const allImgs = Array.from(document.querySelectorAll('img'));
        const headerImgs = Array.from(document.querySelectorAll('header img'));
        const okAll = expected.every((p) =>
          allImgs.some((img) => img.getAttribute('src') === p && isImgLoaded(img))
        );
        const okHeader = headerExpected.every((p) =>
          headerImgs.some((img) => img.getAttribute('src') === p && isImgLoaded(img))
        );
        return okAll && okHeader;
      })()`,
      6000,
      `[${contextLabel}] required raster assets loaded (${expectedPaths.join(', ')})`
    );
  }

  assertNoConsoleErrors(contextLabel) {
    assert.deepEqual(
      this.pageExceptions,
      [],
      `[${contextLabel}] Uncaught page exceptions: ${JSON.stringify(this.pageExceptions)}`
    );
    assert.deepEqual(
      this.consoleErrors,
      [],
      `[${contextLabel}] Console errors: ${JSON.stringify(this.consoleErrors)}`
    );
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // Ignore close error
    }
  }
}

function killProcessTree(proc) {
  if (!proc || proc.killed) return;
  try {
    if (process.platform === 'win32' && proc.pid) {
      execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } else {
      proc.kill('SIGKILL');
    }
  } catch {
    // Process already exited
  }
}

async function run() {
  const previewPort = await getFreePort();
  const cdpPort = await getFreePort();
  const baseUrl = `http://127.0.0.1:${previewPort}`;
  const browserExe = findBrowserExecutable();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'de101-e2e-'));

  let previewProc = null;
  let browserProc = null;
  let cdp = null;

  try {
    console.log(`[E2E] Starting vite preview on ${baseUrl}...`);
    const viteBin = path.join(PROJECT_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
    previewProc = spawn(
      process.execPath,
      [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(previewPort), '--strictPort'],
      {
        cwd: PROJECT_ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
      }
    );

    await waitForHttpReady(baseUrl, 15000);
    console.log('[E2E] Launching headless browser...');

    browserProc = spawn(
      browserExe,
      [
        '--headless=new',
        `--remote-debugging-port=${cdpPort}`,
        `--user-data-dir=${userDataDir}`,
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-gpu',
        '--window-size=1280,800',
        'about:blank',
      ],
      {
        cwd: PROJECT_ROOT,
        stdio: 'ignore',
      }
    );

    const target = await waitForCdpTarget(cdpPort, 15000);
    cdp = await CdpSession.connect(target.webSocketDebuggerUrl);

    // =========================================================================
    // FLOW A: Showcase & Navigation (Desktop 1280x800 & Mobile 375x812)
    // =========================================================================
    console.log('[E2E] Flow A: Showcase & Navigation (1280x800 & 375x812)...');
    await cdp.setViewport(1280, 800, false);
    await cdp.goto(`${baseUrl}/`);
    await cdp.waitForText('Çifte Kalkanla Güçlen');
    await cdp.waitForText('Yasaklar Kapıyı Korur, Bilinçli Zihin Geleceği İnşa Eder');
    await cdp.waitForText('Karakterinle Geliş: Savaşsız Savunma Koleksiyonu');
    await cdp.waitForText('Kız Dedektif');
    await cdp.waitForText('Erkek Dedektif');
    await cdp.waitForText('Kanıt Büyüteçli Dijital Gözlük');
    await cdp.waitForText('Dijital Ehliyet Koruma Aurası');
    await cdp.waitForText('5 Duraklı Bilişsel Bağışıklık Yolculuğu');
    await cdp.assertRasterImagesLoaded(
      [
        '/media/showcase/hero-cifte-kalkan.jpg',
        '/media/showcase/showcase-savunma-gelisimi.jpg',
        '/media/characters/karakter-kiz-seviye-0.jpg',
        '/media/characters/karakter-erkek-seviye-0.jpg',
        ...EQUIPMENT_ICON_PATHS,
      ],
      'Flow A /'
    );
    await cdp.checkLayoutAndImages('Flow A Desktop 1280x800');

    // Mobile 375x812 check
    await cdp.setViewport(375, 812, true);
    await cdp.checkLayoutAndImages('Flow A Mobile 375x812');
    await cdp.setViewport(1280, 800, false);
    cdp.assertNoConsoleErrors('Flow A');
    console.log('[E2E] Flow A PASSED.');

    // =========================================================================
    // FLOW B: Registration & Starter Character Selection (R2)
    // =========================================================================
    console.log('[E2E] Flow B: Registration & Starter Character Selection...');
    await cdp.goto(`${baseUrl}/giris`);
    await cdp.waitForText('Dedektif Giriş ve Kayıt Merkezi');
    await cdp.assertRasterImagesLoaded(
      [
        '/media/characters/karakter-kiz-seviye-0.jpg',
        '/media/characters/karakter-erkek-seviye-0.jpg',
      ],
      'Flow B /giris starter selector'
    );

    await cdp.clickButtonByText('7. Sınıf', { exact: true });
    await cdp.setInputValue('#invite-code', 'DENEY2027');
    await cdp.setInputValue('#pin-input', '4829');
    await cdp.setInputValue('#pin-confirm', '4829');

    // Select 'erkek' starter character
    await cdp.clickButtonByText('Erkek Dedektif');
    const erkekPressed = await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) =>
        (b.innerText || '').includes('Erkek Dedektif')
      );
      return btn?.getAttribute('aria-pressed');
    })()`);
    assert.equal(erkekPressed, 'true', 'Erkek Dedektif starter button must be aria-pressed="true"');

    // Check both consent boxes
    await cdp.eval(`(() => {
      const boxes = Array.from(document.querySelectorAll('input[type="checkbox"]'));
      boxes.forEach((box) => {
        if (!box.checked) box.click();
      });
    })()`);

    await cdp.clickButtonByText('Anonim Dedektif Kodumu Oluştur');
    await cdp.waitForText('Dedektif Kodun Oluşturuldu!');
    await cdp.waitForText('Dedektif Karakter Kartı');
    await cdp.waitForText('Savunma Seviyesi: 0 / 5');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-erkek-seviye-0.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow B createdCard'
    );

    // Assert StudentCharacterCard is rendered outside cardRef (Anonim Kimlik Kartı)
    const outsideCardRef = await cdp.eval(`(() => {
      const headings = Array.from(document.querySelectorAll('h2'));
      const identityCard = headings.find((h) => h.innerText.includes('Bilişsel Bağışıklık Dedektifi'))?.closest('div.rounded-2xl');
      const charCard = headings.find((h) => h.innerText.includes('Dedektif Karakter Kartı'))?.closest('section');
      if (!identityCard || !charCard) return false;
      return !identityCard.contains(charCard);
    })()`);
    assert.equal(outsideCardRef, true, 'StudentCharacterCard must render outside cardRef');

    await cdp.clickButtonByText('Yolculuk Paneline Başla');
    await cdp.waitForText('Bilişsel Bağışıklık Yolculuk Panelin');
    await cdp.waitForText('Savunma Seviyesi: 0 / 5');

    // Reload and verify localStorage persistence
    await cdp.reload();
    await cdp.waitForText('Dedektif Karakter Kartı');
    await cdp.waitForText('Savunma Seviyesi: 0 / 5');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-erkek-seviye-0.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow B createdCard'
    );
    const persistedErkekOnPanel = await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) =>
        (b.innerText || '').trim() === 'Erkek Karakter'
      );
      return btn?.getAttribute('aria-pressed');
    })()`);
    assert.equal(persistedErkekOnPanel, 'true', 'Starter character gender must persist across reload');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-erkek-seviye-0.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow B /panel after reload',
      { headerPaths: ['/media/characters/karakter-erkek-seviye-0.jpg'] }
    );
    await cdp.checkLayoutAndImages('Flow B /panel');
    cdp.assertNoConsoleErrors('Flow B');
    console.log('[E2E] Flow B PASSED.');

    // =========================================================================
    // FLOW C (Part 1): Module 1 Completion & Defense Equipment Unlock (DK-D105)
    // =========================================================================
    console.log('[E2E] Flow C (Part 1): DK-D105 Module 1 -> dijital-gozluk unlock...');
    await cdp.eval(`sessionStorage.clear();`);
    await cdp.goto(`${baseUrl}/giris`);
    await cdp.clickButtonByText('Kodumla Giriş Yap');
    await cdp.setInputValue('#login-code', 'DK-D105');
    await cdp.setInputValue('#login-pin', '1234');
    await cdp.clickButtonByText('Laboratuvara Giriş Yap');

    await cdp.waitForText('Bilişsel Bağışıklık Yolculuk Panelin');
    await cdp.waitForText('DK-D105');
    await cdp.waitForText('Savunma Seviyesi: 0 / 5');

    await cdp.goto(`${baseUrl}/modul-1`);
    await cdp.waitForText('Modül 1: Sentetik Bellek ve Eko-Serap Laboratuvarı');

    // Step 1: Warmup pick
    await cdp.clickButtonByText('Kare B — Parlak Gün Batımı Gölü');
    await cdp.waitForText('Algoritmik Göz Kamaşması Yakalandı!');
    await cdp.clickButtonByText('Etkinlik 1.2: Sentetik Bellek (4 Tarih Vakası) Bölümüne Geç');

    // Helper for solving all 4 cases in Step 2 or Step 3 via real CDP pointer drag/release
    const solveEvidenceCases = async (cases, nextLabel) => {
      for (let i = 0; i < cases.length; i += 1) {
        const c = cases[i];
        await cdp.waitForText(c.title);
        await cdp.clickButtonByText('Hayır, şüpheli');
        await cdp.waitForText('Büyüteç Açık!');

        for (let fIdx = 0; fIdx < c.flaws.length; fIdx += 1) {
          const flaw = c.flaws[fIdx];
          const point = await cdp.eval(`(() => {
            const stage = document.querySelector('[role="application"]');
            if (!stage) return null;
            stage.scrollIntoView({ block: 'center', inline: 'nearest' });
            const rect = stage.getBoundingClientRect();
            return {
              x: rect.left + (${flaw.x} / 100) * rect.width,
              y: rect.top + (${flaw.y} / 100) * rect.height,
            };
          })()`);
          assert.ok(point, `Evidence stage not found for ${c.id}`);

          await cdp.send('Input.dispatchMouseEvent', {
            type: 'mousePressed',
            x: point.x,
            y: point.y,
            button: 'left',
            clickCount: 1,
          });
          await cdp.send('Input.dispatchMouseEvent', {
            type: 'mouseMoved',
            x: point.x,
            y: point.y,
            button: 'left',
          });
          await cdp.send('Input.dispatchMouseEvent', {
            type: 'mouseReleased',
            x: point.x,
            y: point.y,
            button: 'left',
            clickCount: 1,
          });
          await sleep(100);
        }

        await cdp.waitForText(`Bulunan Kanıt: ${c.flaws.length} / ${c.flaws.length}`);
        const isLast = i === cases.length - 1;
        await cdp.clickButtonByText(isLast ? 'Bu Bölümü Tamamla ve Devam Et' : nextLabel);
      }
    };

    // Step 2: 4 History Cases
    await solveEvidenceCases(MODUL1_HISTORY_CASES, 'Sıradaki Tarih Vakasına Geç');
    // Step 3: 4 Geography Cases
    await cdp.waitForText('Etkinlik 1.3 — Eko-Serap: 4 Coğrafya Vakası');
    await solveEvidenceCases(MODUL1_GEOGRAPHY_CASES, 'Sıradaki Coğrafya Vakasına Geç');

    // Step 4: Closing Classification, Values, Reflection
    await cdp.waitForText('Dedektiflik eğitimini tamamlamak üzeresin!');
    const boxTitleById = Object.fromEntries(
      MODUL1_CLOSING.classificationBoxes.map((b) => [b.id, b.title])
    );

    for (const card of MODUL1_CLOSING.classificationCards) {
      await cdp.clickButtonByText(card.text);
      const boxTitleJson = JSON.stringify(boxTitleById[card.correctBox]);
      const clickedBox = await cdp.eval(`(() => {
        const heading = Array.from(document.querySelectorAll('h3')).find(
          (h) => (h.innerText || '').trim() === ${boxTitleJson}
        );
        if (!heading) return false;
        const box = heading.closest('div.cursor-pointer');
        if (!box) return false;
        box.scrollIntoView({ block: 'center' });
        box.click();
        return true;
      })()`);
      assert.equal(clickedBox, true, `Could not click classification box for ${card.id}`);
      await sleep(90);
    }

    await cdp.waitForText('6 / 6 Yerleştirildi');
    await cdp.clickButtonByText('Doğru Bilgiye Saygı (Dürüstlük)');
    await cdp.clickButtonByText('Kültürel ve Doğal Mirasa Saygı');
    await cdp.setInputValue(
      'textarea',
      '1890 Osmanlı çarşısında klima ve plastik duba görmek beni çok şaşırttı.'
    );
    await cdp.clickButtonByText('Modül 1’i Tamamla ve Rozetini Al (+250 XP)');

    await cdp.waitForText('Yeni Savunma Ekipmanı Karakterine Eklendi!');
    await cdp.waitForText('Kanıt Büyüteçli Dijital Gözlük');
    await cdp.assertRasterImagesLoaded(
      ['/media/equipment/ekipman-1-gozluk.jpg'],
      'Flow C Part 1 /modul-1 unlock card'
    );

    await cdp.clickButtonByText('Karakter Kartını Gör');
    await cdp.waitForText('Bilişsel Bağışıklık Yolculuk Panelin');
    await cdp.waitForText('Savunma Seviyesi: 1 / 5');
    await cdp.waitForText('1 / 5 Açık');
    await cdp.waitForText('Aktif Savunma');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-erkek-seviye-1.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow C Part 1 /panel',
      { headerPaths: ['/media/characters/karakter-erkek-seviye-1.jpg'] }
    );
    await cdp.checkLayoutAndImages('Flow C Part 1 /panel');
    cdp.assertNoConsoleErrors('Flow C Part 1');
    console.log('[E2E] Flow C (Part 1) PASSED.');

    // =========================================================================
    // FLOW C (Part 2): Jury Demo -> Module 5 Exam -> ehliyet-aurasi unlock
    // =========================================================================
    console.log('[E2E] Flow C (Part 2): DK-JURI Module 5 -> ehliyet-aurasi unlock...');
    await cdp.eval(`sessionStorage.clear();`);
    await cdp.goto(`${baseUrl}/giris`);
    await cdp.clickButtonByText('Tek Tıkla Jüri Demo Moduna Geç');

    await cdp.waitForText('Bilişsel Bağışıklık Yolculuk Panelin');
    await cdp.waitForText('DK-JURI');
    await cdp.waitForText('Savunma Seviyesi: 4 / 5');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-kiz-seviye-4.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow C Part 2 /panel before modul-5',
      { headerPaths: ['/media/characters/karakter-kiz-seviye-4.jpg'] }
    );

    await cdp.goto(`${baseUrl}/modul-5`);
    await cdp.waitForText('Modül 5: Dijital Direksiyon — Ehliyet Sınavı');

    for (let idx = 0; idx < MODUL5_STOPS.length; idx += 1) {
      const stop = MODUL5_STOPS[idx];
      await cdp.waitForText(stop.title);

      if (stop.requires3S) {
        await cdp.clickButtonByText('Başlat', { exact: true });
        await sleep(250);
        await cdp.clickButtonByText('[S]ABİTLE & SESSİZE AL');
        await cdp.waitForText('SABİTLENDİ VE SESSİZE ALINDI');
      }

      // Select one 3 Değer Filtresi Pusulası pill for realistic engagement
      await cdp.clickButtonByText('Sevgi & Saygı');

      const correctOpt = stop.options.find((o) => o.isCorrect);
      assert.ok(correctOpt, `No correct option found for ${stop.id}`);
      await cdp.clickButtonByText(correctOpt.label);

      const isLastStop = idx === MODUL5_STOPS.length - 1;
      await cdp.clickButtonByText(isLastStop ? 'Sınav Sonucunu Gör' : 'Sonraki Durağa Geç');
    }

    await cdp.waitForText('Dijital Ehliyet 101 Belgeni Kazandın!');
    await cdp.waitForText('Yeni Savunma Ekipmanı Karakterine Eklendi!');
    await cdp.waitForText('Dijital Ehliyet Koruma Aurası');
    await cdp.assertRasterImagesLoaded(
      ['/media/equipment/ekipman-5-aura.jpg'],
      'Flow C Part 2 /modul-5 unlock card'
    );

    await cdp.clickButtonByText('Karakter Kartını Gör');
    await cdp.waitForText('Savunma Seviyesi: 5 / 5');
    await cdp.waitForText('5 / 5 Açık');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-kiz-seviye-5.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow C Part 2 /panel after modul-5',
      { headerPaths: ['/media/characters/karakter-kiz-seviye-5.jpg'] }
    );

    await cdp.goto(`${baseUrl}/mezuniyet`);
    await cdp.waitForText('Dijital Ehliyet 101 Belge Merkezi');
    await cdp.waitForText('Savunma Seviyesi: 5 / 5');
    await cdp.waitForText('Dijital Ehliyet Koruma Aurası');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-kiz-seviye-5.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow C Part 2 /mezuniyet',
      { headerPaths: ['/media/characters/karakter-kiz-seviye-5.jpg'] }
    );
    await cdp.checkLayoutAndImages('Flow C Part 2 /mezuniyet');
    cdp.assertNoConsoleErrors('Flow C Part 2');
    console.log('[E2E] Flow C (Part 2) PASSED.');

    // =========================================================================
    // FLOW D: Gender Switch Persistence on /panel
    // =========================================================================
    console.log('[E2E] Flow D: Gender Switch Persistence...');
    await cdp.goto(`${baseUrl}/panel`);
    await cdp.waitForText('Dedektif Karakter Kartı');

    const initialGirlPressed = await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) =>
        (b.innerText || '').trim() === 'Kız Karakter'
      );
      return btn?.getAttribute('aria-pressed');
    })()`);
    assert.equal(initialGirlPressed, 'true', 'DK-JURI should start as Kız Karakter');

    await cdp.clickButtonByText('Erkek Karakter', { exact: true });
    await cdp.waitFor(
      `Array.from(document.querySelectorAll('button')).find((b) => (b.innerText || '').trim() === 'Erkek Karakter')?.getAttribute('aria-pressed') === 'true'`,
      5000,
      'Erkek Karakter toggle'
    );
    await cdp.waitForText('Erkek Dedektif');

    await cdp.reload();
    await cdp.waitForText('Dedektif Karakter Kartı');
    const reloadedErkekPressed = await cdp.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find((b) =>
        (b.innerText || '').trim() === 'Erkek Karakter'
      );
      return btn?.getAttribute('aria-pressed');
    })()`);
    assert.equal(reloadedErkekPressed, 'true', 'Switched gender Erkek Karakter must persist across reload');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-erkek-seviye-5.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow D /panel switched erkek',
      { headerPaths: ['/media/characters/karakter-erkek-seviye-5.jpg'] }
    );

    // Toggle back to Kız Karakter and verify persistence as well
    await cdp.clickButtonByText('Kız Karakter', { exact: true });
    await cdp.waitFor(
      `Array.from(document.querySelectorAll('button')).find((b) => (b.innerText || '').trim() === 'Kız Karakter')?.getAttribute('aria-pressed') === 'true'`,
      5000,
      'Kız Karakter toggle'
    );
    await cdp.reload();
    await cdp.waitForText('Kız Dedektif');
    await cdp.assertRasterImagesLoaded(
      ['/media/characters/karakter-kiz-seviye-5.jpg', ...EQUIPMENT_ICON_PATHS],
      'Flow D /panel switched back kiz',
      { headerPaths: ['/media/characters/karakter-kiz-seviye-5.jpg'] }
    );
    cdp.assertNoConsoleErrors('Flow D');
    console.log('[E2E] Flow D PASSED.');

    console.log('[E2E] ALL 4 E2E FLOWS (A, B, C, D) PASSED SUCCESSFULLY!');
  } finally {
    if (cdp) cdp.close();
    killProcessTree(browserProc);
    killProcessTree(previewProc);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Best-effort temp cleanup
    }
  }
}

run().catch((err) => {
  console.error('[E2E] FAILED:', err);
  process.exit(1);
});
