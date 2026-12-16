import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      const port = typeof addr === 'object' && addr ? addr.port : null;
      server.close((err) => (err ? reject(err) : resolve(port)));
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
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Headless Edge or Chrome executable not found.');
}

async function waitForHttpReady(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function waitForCdpTarget(cdpPort, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const page = (await res.json()).find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page;
      }
    } catch {
      // retry
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for CDP target on ${cdpPort}`);
}

class CdpSession {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.consoleErrors = [];
    this.pageExceptions = [];
    this.loadCount = 0;

    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id !== undefined) {
        const h = this.pending.get(msg.id);
        if (h) {
          this.pending.delete(msg.id);
          if (msg.error) h.reject(new Error(`CDP ${h.method}: ${msg.error.message}`));
          else h.resolve(msg.result);
        }
        return;
      }
      if (msg.method === 'Page.loadEventFired') {
        this.loadCount += 1;
      } else if (msg.method === 'Runtime.exceptionThrown') {
        const d = msg.params?.exceptionDetails;
        this.pageExceptions.push(d?.exception?.description || d?.text || 'Unknown exception');
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
        this.consoleErrors.push((msg.params.args || []).map((a) => a.value ?? a.description ?? '').join(' '));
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
    const r = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    }
    return r.result?.value;
  }

  resetErrors() {
    this.consoleErrors = [];
    this.pageExceptions = [];
  }

  async navigateAndWaitReady(url) {
    const origin = new URL(url).origin;
    await this.eval(`(() => {
      if (window.location.href.startsWith('http')) {
        window.__de101NavPending = true;
      }
    })()`);
    const targetLoadCount = this.loadCount + 1;
    await this.send('Page.navigate', { url });

    const deadline = Date.now() + 15000;
    while (Date.now() < deadline) {
      if (this.loadCount >= targetLoadCount) {
        try {
          const ready = await this.eval(`(() => {
            if (!window.location.href.startsWith(${JSON.stringify(origin)})) return false;
            if (window.__de101NavPending === true) return false;
            if (document.readyState !== 'complete') return false;
            return {
              hasBody: Boolean(document.body && document.body.innerText.trim().length > 0),
            };
          })()`);
          if (ready && (ready.hasBody || this.pageExceptions.length > 0)) {
            break;
          }
        } catch {
          // Ignore transient Execution context destroyed during document swap
        }
      }
      await sleep(75);
    }
    await sleep(200);
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

function killProcessTree(proc) {
  if (!proc || proc.killed) return;
  try {
    if (process.platform === 'win32' && proc.pid) {
      execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      proc.kill('SIGKILL');
    }
  } catch {
    // ignore
  }
}

async function run() {
  const previewPort = await getFreePort();
  const cdpPort = await getFreePort();
  const baseUrl = `http://127.0.0.1:${previewPort}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'de101-corrupt-'));

  let previewProc = null;
  let browserProc = null;
  let cdp = null;

  try {
    const viteBin = path.join(PROJECT_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
    previewProc = spawn(
      process.execPath,
      [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(previewPort), '--strictPort'],
      { cwd: PROJECT_ROOT, stdio: 'ignore' }
    );
    await waitForHttpReady(baseUrl, 15000);

    browserProc = spawn(
      findBrowserExecutable(),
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
      { cwd: PROJECT_ROOT, stdio: 'ignore' }
    );

    const target = await waitForCdpTarget(cdpPort, 15000);
    cdp = await CdpSession.connect(target.webSocketDebuggerUrl);

    await cdp.navigateAndWaitReady(`${baseUrl}/`);

    const corruptCases = [
      { label: 'non-array JSON object "{}"', raw: '{}' },
      { label: 'non-array JSON primitive "123"', raw: '123' },
      { label: 'array with null item "[null]"', raw: '[null]' },
      { label: 'array with nested array "[[]]"', raw: '[[]]' },
    ];

    for (const tc of corruptCases) {
      cdp.resetErrors();
      await cdp.eval(`(() => {
        sessionStorage.clear();
        localStorage.setItem('de101_students_v3', ${JSON.stringify(tc.raw)});
        localStorage.setItem('de101_assessments_v3', '{}');
        localStorage.setItem('de101_interactions_v5', '123');
        localStorage.setItem('de101_driving_ethics_v3', '[null]');
        localStorage.setItem('de101_phase7_assessments_v1', '"bad"');
        localStorage.setItem('de101_module5_results_v1', 'true');
        localStorage.setItem('de101_portal_settings_v1', '[]');
      })()`);

      await cdp.navigateAndWaitReady(`${baseUrl}/`);

      const result = await cdp.eval(`(() => {
        const parse = (k) => {
          try { return JSON.parse(localStorage.getItem(k)); } catch { return null; }
        };
        const students = parse('de101_students_v3');
        const assessments = parse('de101_assessments_v3');
        const interactions = parse('de101_interactions_v5');
        const driving = parse('de101_driving_ethics_v3');
        const phase7 = parse('de101_phase7_assessments_v1');
        const m5 = parse('de101_module5_results_v1');
        const settings = parse('de101_portal_settings_v1');
        return {
          textLen: (document.body?.innerText || '').trim().length,
          hasHeroText: (document.body?.innerText || '').includes('Çifte Kalkanla Güçlen'),
          isArray: Array.isArray(students),
          count: Array.isArray(students) ? students.length : 0,
          assessmentsOk: Array.isArray(assessments) && assessments.length > 0,
          interactionsOk: Array.isArray(interactions) && interactions.length > 0,
          drivingOk: Array.isArray(driving) && driving.length === 0,
          phase7Ok: Array.isArray(phase7) && phase7.length > 0,
          m5Ok: Array.isArray(m5) && m5.length > 0,
          settingsOk: Boolean(settings && typeof settings === 'object' && !Array.isArray(settings) && settings.inviteCodeDeney),
        };
      })()`);

      assert.deepEqual(
        cdp.pageExceptions,
        [],
        `[${tc.label}] ensureSeeded() crashed with uncaught exception: ${JSON.stringify(cdp.pageExceptions)}`
      );
      assert.deepEqual(
        cdp.consoleErrors,
        [],
        `[${tc.label}] Console errors occurred: ${JSON.stringify(cdp.consoleErrors)}`
      );
      assert.equal(result.hasHeroText, true, `[${tc.label}] App failed to render hero page (textLen=${result.textLen})`);
      assert.equal(result.isArray, true, `[${tc.label}] de101_students_v3 must be repaired to an array`);
      assert.ok(result.count >= 12, `[${tc.label}] Expected >= 12 seeded students, got ${result.count}`);
      assert.equal(result.assessmentsOk, true, `[${tc.label}] de101_assessments_v3 must be repaired to seeded array`);
      assert.equal(result.interactionsOk, true, `[${tc.label}] de101_interactions_v5 must be repaired to seeded array`);
      assert.equal(result.drivingOk, true, `[${tc.label}] de101_driving_ethics_v3 [null] must be filtered to []`);
      assert.equal(result.phase7Ok, true, `[${tc.label}] de101_phase7_assessments_v1 must be repaired to seeded array`);
      assert.equal(result.m5Ok, true, `[${tc.label}] de101_module5_results_v1 must be repaired to seeded array`);
      assert.equal(result.settingsOk, true, `[${tc.label}] de101_portal_settings_v1 [] must be repaired to DEFAULT_SETTINGS object`);
    }

    console.log('[REGRESSION] All corrupted storage recovery assertions passed.');
  } finally {
    if (cdp) cdp.close();
    killProcessTree(browserProc);
    killProcessTree(previewProc);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

run().catch((err) => {
  console.error('[REGRESSION FAILED]:', err.message);
  process.exit(1);
});
