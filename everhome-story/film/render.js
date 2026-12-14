// Renders the story film frame by frame on a virtual clock (1536x864 @1.25 = 1920x1080, 30 fps).
// node render.js <pageUrl> <outDir> <fromScene> <toScene>
const { chromium } = require('playwright');
const fs = require('fs');
const { build, FPS } = require('./timeline.js');

const [url, outDir, from, to] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const { scenes: S } = build();
const SHIM = `(() => {
  let vt = 0; const base = Date.now(); let tid = 1; const timers = new Map(); let rafs = [];
  performance.now = () => vt; Date.now = () => base + vt;
  window.setTimeout = (fn, ms = 0, ...a) => { const id = tid++; timers.set(id, { at: vt + Math.max(0, +ms || 0), fn: () => fn(...a) }); return id; };
  window.clearTimeout = (id) => { timers.delete(id); };
  window.setInterval = (fn, ms = 0, ...a) => { const id = tid++; const e = { at: vt + ms, fn: () => { e.at += Math.max(1, ms); timers.set(id, e); fn(...a); } }; timers.set(id, e); return id; };
  window.clearInterval = window.clearTimeout;
  window.requestAnimationFrame = (cb) => { const id = tid++; rafs.push({ id, cb }); return id; };
  window.cancelAnimationFrame = (id) => { rafs = rafs.filter((r) => r.id !== id); };
  const sync = () => document.getAnimations().forEach((a) => { if (a.__t0 === undefined) { a.__t0 = vt; a.pause(); } a.currentTime = vt - a.__t0; });
  window.__advance = (dt) => {
    const target = vt + dt;
    for (;;) { let n = null; for (const [id, t] of timers) if (t.at <= target && (!n || t.at < n[1].at)) n = [id, t]; if (!n) break; vt = Math.max(vt, n[1].at); timers.delete(n[0]); try { n[1].fn(); } catch (e) { console.error('timer', e.message); } sync(); }
    vt = target;
    const r = rafs; rafs = []; r.forEach((x) => { try { x.cb(vt); } catch (e) { console.error('raf', e.message); } });
    sync();
  };
})();`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1536, height: 864 }, deviceScaleFactor: 1.25 });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.addInitScript(SHIM);
  await p.goto(url);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  const c = await p.context().newCDPSession(p);
  const i0 = S.findIndex((s) => s.id === from), i1 = S.findIndex((s) => s.id === to);
  const t0 = Date.now();
  for (let i = i0; i <= i1; i++) {
    const sc = S[i];
    const f0 = Math.round(sc.start * FPS), n = Math.round((sc.start + sc.dur) * FPS) - f0;
    let ci = 0;
    for (let f = 0; f < n; f++) {
      const t = f / FPS;
      while (ci < sc.cues.length && sc.cues[ci][0] <= t + 1e-6) { await p.evaluate((code) => { try { (0, eval)(code); } catch (e) { console.error('cue', e.message, code); } }, sc.cues[ci][1]); ci++; }
      await p.evaluate(() => window.__advance(1000 / 30));
      const shot = await c.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, optimizeForSpeed: true, clip: { x: 0, y: 0, width: 1536, height: 864, scale: 1.25 } });
      fs.writeFileSync(`${outDir}/f${String(f0 + f).padStart(6, '0')}.jpg`, Buffer.from(shot.data, 'base64'));
    }
    console.log(sc.id, 'done', `${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await b.close();
  console.log('DONE', from, to);
})();
