const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const res = [];
  for (const [label, dev] of [['Pixel 7 portrait', devices['Pixel 7']], ['Pixel 7 landscape', devices['Pixel 7 landscape']]]) {
    for (const path of ['/', '/courses', '/contact', '/courses/mental-health-community-and-culture/module-1', '/courses/government-analytics/module-1', '/login']) {
      const ctx = await b.newContext({ ...dev }); await ctx.route(/media\.base44\.com|youtube/, (r) => r.abort());
      const p = await ctx.newPage();
      await p.goto('https://tamuacademy.org' + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
      const r = await p.evaluate(() => {
        const inline = (el) => el.tagName === 'A' && el.closest('p, li') && (el.closest('p, li').innerText.trim().length > (el.innerText || '').trim().length + 15);
        const t = [...document.querySelectorAll('a[href], button, input, select, textarea, [role="button"], summary')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; });
        const nonInline = t.filter((el) => !inline(el));
        const s24 = nonInline.filter((el) => { const r = el.getBoundingClientRect(); return r.width < 24 || r.height < 24; });
        const s48 = nonInline.filter((el) => { const r = el.getBoundingClientRect(); return r.width < 48 || r.height < 48; });
        const ex = s24.slice(0, 4).map((el) => { const r = el.getBoundingClientRect(); return `${(el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 26)} ${Math.round(r.width)}x${Math.round(r.height)}`; });
        const sizes = {}; [...document.querySelectorAll('body *')].forEach((el) => { if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2)) { const f = Math.round(parseFloat(getComputedStyle(el).fontSize)); if (f < 12) sizes[f] = (sizes[f] || 0) + 1; } });
        return { all: t.length, nonInline: nonInline.length, s24: s24.length, s48: s48.length, ex, tinySizes: sizes, overflow: document.documentElement.scrollWidth > innerWidth + 1 };
      });
      res.push({ label, path, ...r });
      console.log(`${label.padEnd(18)} ${path.padEnd(52)} controls:${r.nonInline} <24px:${r.s24} <48px:${r.s48} overflow:${r.overflow} tiny:${JSON.stringify(r.tinySizes)} | ${r.ex.join(' ; ')}`);
      await ctx.close();
    }
  }
  require('fs').writeFileSync('taps.json', JSON.stringify(res, null, 1));
  await b.close();
})();
