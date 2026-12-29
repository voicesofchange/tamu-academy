const { chromium, devices } = require('playwright');
const fs = require('fs');
// Usage: AXE_PATH=/path/to/axe.min.js NODE_PATH=$(npm root -g) node scripts/android-readiness/mobile.cjs
const AXE = fs.readFileSync(process.env.AXE_PATH, 'utf8');
const PAGES = ['/', '/courses', '/about', '/contact', '/privacy', '/login', '/verify', '/connections',
  '/courses/data-that-tells-a-story', '/courses/sauti-za-soko/module-1', '/courses/government-analytics/module-1', '/courses/mental-health-community-and-culture/module-1'];
const DEVICES = [
  ['small-360 (Galaxy S5-class)', { ...devices['Galaxy S5'] }],
  ['standard (Pixel 7)', { ...devices['Pixel 7'] }],
  ['large (Galaxy S9+)', { ...devices['Galaxy S9+'] }],
  ['tablet (Galaxy Tab S4)', { ...devices['Galaxy Tab S4'] }],
  ['desktop 1366', { viewport: { width: 1366, height: 900 } }],
];
(async () => {
  const b = await chromium.launch();
  const out = [];
  for (const [dname, dev] of DEVICES) {
    const ctx = await b.newContext(dev);
    await ctx.route(/media\.base44\.com|youtube/, (r) => r.abort());
    for (const path of PAGES) {
      const p = await ctx.newPage();
      const errors = []; p.on('pageerror', (e) => errors.push(e.message));
      const cons = []; p.on('console', (m) => { if (m.type() === 'error') cons.push(m.text().slice(0, 120)); });
      let status = 0;
      try { const r = await p.goto('https://tamuacademy.org' + path, { waitUntil: 'networkidle', timeout: 45000 }); status = r ? r.status() : 0; } catch (e) { status = -1; }
      await p.waitForTimeout(1500);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } await new Promise((r) => setTimeout(r, 900)); window.scrollTo(0, 0); });
      const m = await p.evaluate(() => {
        const vw = window.innerWidth;
        const overflow = document.documentElement.scrollWidth > vw + 1;
        const offenders = [...document.querySelectorAll('body *')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > vw + 2 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 3).map((el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''));
        const targets = [...document.querySelectorAll('a[href], button, input, select, textarea, [role="button"], summary')].filter((el) => { const r = el.getBoundingClientRect(); const st = getComputedStyle(el); return r.width > 0 && r.height > 0 && st.visibility !== 'hidden'; });
        const small24 = targets.filter((el) => { const r = el.getBoundingClientRect(); return r.width < 24 || r.height < 24; });
        const small48 = targets.filter((el) => { const r = el.getBoundingClientRect(); return r.width < 48 || r.height < 48; });
        const texts = [...document.querySelectorAll('p, span, a, li, label, button, td, th, small')].filter((el) => el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2));
        const tiny = texts.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 12).length;
        return { overflow, offenders, targets: targets.length, small24: small24.length, small24ex: small24.slice(0, 2).map((el) => (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 30)), small48: small48.length, tiny, h: document.body.scrollHeight, text: document.body.innerText.length };
      });
      let axe = null;
      if (dname.startsWith('standard') || dname.startsWith('desktop')) {
        await p.addScriptTag({ content: AXE });
        axe = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id}:${v.nodes.length}`));
      }
      out.push({ device: dname, path, status, ...m, errors: errors.length, consoleErrors: cons.length, consoleSample: cons.slice(0, 2), axe });
      await p.close();
    }
    await ctx.close();
  }
  fs.writeFileSync(process.env.OUT || 'mobile-results.json', JSON.stringify(out, null, 1));
  for (const r of out) console.log(`${r.device.padEnd(28)} ${r.path.padEnd(55)} ${r.status} overflow:${r.overflow ? 'YES ' + r.offenders.join(',') : 'no'} tap<24:${r.small24} tap<48:${r.small48}/${r.targets} tiny:${r.tiny} err:${r.errors}/${r.consoleErrors}${r.axe ? ' axe:[' + r.axe.join(' ') + ']' : ''}`);
  await b.close();
})();
