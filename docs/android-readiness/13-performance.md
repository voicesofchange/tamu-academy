# 13. Performance assessment

> These are Lighthouse 12 **lab** results: mobile form factor, simulated throttling (Moto G Power class,
> slow 4G). They are not field data. tamuacademy.org has no Chrome UX Report field data in this audit.
> Source: `evidence/lighthouse-summary.json`.

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Weight |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 71 | 100 | 96 | 100 | 3.8 s | 4.1 s | 300 ms | 0 | 388 KiB |
| Courses | 72 | 100 | 96 | 100 | 3.5 s | 4.5 s | 230 ms | 0 | 396 KiB |
| Data Story course | 73 | 100 | 96 | 100 | 3.6 s | 4.5 s | 210 ms | 0 | 406 KiB |
| Sauti module 1 | 71 | 100 | 96 | 69* | 3.7 s | 4.2 s | 280 ms | 0 | 459 KiB |

\* Module pages require enrolment and are meant to stay out of search results, so this SEO score is expected.

**How these compare with Google's Core Web Vitals "good" thresholds**
- **LCP** of 4.1–4.5 s is over the 2.5 s "good" threshold and in "needs improvement".
- **CLS** of 0 is good.
- **INP** was not measured in the lab. TBT of 210–300 ms suggests it is acceptable.

## Largest opportunities

| ID | Opportunity | Estimated saving | Effort |
|---|---|---|---|
| PERF-1 | Render-blocking Google Fonts stylesheet (two requests) and main CSS | about 1.3 s | Self-host the fonts (also fixes privacy item P-4). Preload one weight and subset the rest. |
| PERF-2 | Unused JavaScript in the 248 KB main bundle | 110–134 KiB | Lazy-load routes not needed on first paint (admin, Connections, course-specific chunks) |
| PERF-3 | Short cache lifetime on 2 resources | 36 KiB on repeat visits | Platform setting (Base44) |
| PERF-4 | Server response 260 ms | Fine | n/a |

Fixing PERF-1 and PERF-2 should bring mobile LCP close to 3 s. A TWA inherits the website's speed exactly,
so these improvements also improve the app.
