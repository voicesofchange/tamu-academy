// Touch targets and safe areas on an emulated Pixel 7 (Playwright emulation, not a real device).
// Compares the live site with a local build (npx vite --port 5173) and simulates
// safe-area insets through CDP. Usage: AXE_PATH=/path/to/axe.min.js NODE_PATH=$(npm root -g) node scripts/android-readiness/safe-area-taps.cjs
const { chromium, devices } = require('playwright');
const fs = require('fs');
const AXE = fs.readFileSync(process.env.AXE_PATH, 'utf8');
const PAGES = ['/', '/courses', '/courses/data-that-tells-a-story', '/courses/mental-health-community-and-culture/module-1', '/courses/government-analytics/module-1', '/contact', '/login', '/delete-account'];
const small = () => {
  const inline = (el) => el.tagName === 'A' && el.closest('p, li') && el.closest('p, li').innerText.trim().length > (el.innerText || '').trim().length + 15;
  return [...document.querySelectorAll('a[href], button, input, select, textarea, [role="button"], summary')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.classList.contains('tamu-skip-link') && !inline(el); })
    .map((el) => { const r = el.getBoundingClientRect(); const radio = el.type === 'radio' || el.type === 'checkbox'; return { t: (el.innerText || el.getAttribute('aria-label') || el.type || '').trim().replace(/\s+/g, ' ').slice(0, 30), w: r.width, h: r.height, radio }; });
};
(async () => {
  const b = await chromium.launch();
  let tot = { before: 0, after: 0, all: 0 };
  for (const path of PAGES) {
    const row = {};
    for (const [name, base] of [['live', 'https://tamuacademy.org'], ['branch', 'http://localhost:5173']]) {
      const ctx = await b.newContext({ ...devices['Pixel 7'] }); await ctx.route(/media\.base44\.com|youtube/, (r) => r.abort());
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(base + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
      const items = await p.evaluate(small);
      const under = items.filter((i) => (i.radio ? Math.min(i.w, i.h) < 22 : i.h < 44));
      row[name] = { n: items.length, under: under.length, ex: under.slice(0, 4).map((i) => `${i.t} ${Math.round(i.w)}x${Math.round(i.h)}`), coarse: await p.evaluate(() => matchMedia('(pointer: coarse)').matches), fits: await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), errs: errs.length };
      if (name === 'branch') { await p.addScriptTag({ content: AXE }); row.axe = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => v.id + ':' + v.nodes.length)); }
      await ctx.close();
    }
    console.log(`${path.padEnd(52)} under44 live ${row.live.under}/${row.live.n} -> branch ${row.branch.under}/${row.branch.n} | coarse ${row.branch.coarse} fits ${row.branch.fits} errs ${row.branch.errs} axe ${JSON.stringify(row.axe)} | left: ${row.branch.ex.join('; ')}`);
  }
  // Safe-area insets simulated through CDP, where Chromium supports it.
  const ctx = await b.newContext({ ...devices['Pixel 7'] }); const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  let sim = 'unsupported';
  try { await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 32, bottom: 24, left: 0, right: 0 } }); sim = 'ok'; } catch (e) { sim = 'unsupported: ' + e.message.slice(0, 80); }
  await p.goto('http://localhost:5173/courses', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const s = await p.evaluate(() => ({ headerPad: getComputedStyle(document.querySelector('header')).paddingTop, bodyPad: getComputedStyle(document.body).paddingBottom, guide: (() => { const g = [...document.querySelectorAll('button')].find((x) => getComputedStyle(x).position === 'fixed'); return g ? getComputedStyle(g).bottom : 'none'; })(), headerBottom: Math.round(document.querySelector('header').getBoundingClientRect().bottom) }));
  console.log('safe-area simulation', sim, JSON.stringify(s));
  await b.close();
})();
