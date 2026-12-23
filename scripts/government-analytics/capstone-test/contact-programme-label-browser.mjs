// Contact form: a published course's programme option shows an updated label
// while its stored programme_interest value, backend validation and the
// ?programme= URL mapping are unchanged. Real browser against the dev server
// (npx vite --port 5173); the submission is intercepted, nothing is sent.
//   node scripts/government-analytics/capstone-test/contact-programme-label-browser.mjs
import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const STORED = 'Power, Policy and the Public Good (Pathway Under Development)';
const LABEL = 'Power, Policy and the Public Good (Course Available Now)';
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' | ' + extra : ''}`); };

const read = (p) => fs.readFileSync(new URL(`../../../${p}`, import.meta.url), 'utf8');
check('backend still accepts the stored value', read('base44/functions/submitContactInquiry/entry.ts').includes(`'${STORED}'`));
check('entity schema still lists the stored value', read('base44/entities/ContactInquiry.jsonc').includes(`"${STORED}"`));

const b = await chromium.launch();
const ctx = await b.newContext();
await ctx.route(/media\.base44\.com|youtube|ytimg|vimeo/, (r) => r.abort());
let submitted = null;
await ctx.route(/\/api\/apps\//, (r) => {
  const u = r.request().url();
  if (/submitContactInquiry/.test(u)) { submitted = JSON.parse(r.request().postData() || '{}'); return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ success: true }) }); }
  if (/User\/me/.test(u)) return r.fulfill({ status: 401, contentType: 'application/json', body: '{}' });
  return r.fulfill({ contentType: 'application/json', body: '[]' });
});
const p = await ctx.newPage();
await p.goto('http://localhost:5173/contact?type=programme-interest&programme=power-policy-public-good', { waitUntil: 'networkidle' });
await p.waitForTimeout(1200);
const opts = await p.$$eval('#field-programme option', (os) => os.map((o) => ({ value: o.value, text: o.textContent.trim() })));
const opt = opts.find((o) => o.value === STORED);
check('option keeps the stored value', !!opt);
check('option shows the available label', opt && opt.text === LABEL, opt && opt.text);
check('no option text still says "Under Development" for this course', !opts.some((o) => /Power, Policy/.test(o.text) && /Under Development/i.test(o.text)));
check('the Ubuntu option keeps its stored value and shows the partner-program label', opts.some((o) => o.value === 'Ubuntu and the Public Good (Proposed Pilot)' && o.text === 'Ubuntu and the Public Good (Facilitated Partner Program)'));
check('URL parameter still preselects the course', (await p.$eval('#field-programme', (s) => s.value)) === STORED);

const fields = await p.$$eval('input, textarea, select', (els) => els.map((e) => e.id || e.name));
const fill = async (re, v) => { const id = fields.find((f) => re.test(f)); if (id) await p.fill(`#${id}`, v).catch(() => {}); };
await fill(/name/i, 'Test Visitor'); await fill(/email/i, 'visitor@example.com'); await fill(/country/i, 'Kenya');
await fill(/message/i, 'I would like to learn more about this course and how it can support our community programme.');
const type = fields.find((f) => /type/i.test(f)); if (type) await p.selectOption(`#${type}`, { index: 1 }).catch(() => {});
for (const cb of await p.$$('input[type=checkbox]')) await cb.check().catch(() => {});
await p.click('button[type=submit]');
await p.waitForTimeout(1500);
check('submission sends the stored value, not the label', submitted && submitted.programme_interest === STORED, JSON.stringify(submitted && submitted.programme_interest));
await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
process.exit(results.every(Boolean) ? 0 : 1);
