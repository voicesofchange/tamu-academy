const { chromium, devices } = require('playwright');
const PROFILES = [
  ['Unthrottled (datacentre)', null],
  ['4G (9 Mbps, 85 ms)', { download: 9e6 / 8, upload: 1.5e6 / 8, latency: 85 }],
  ['3G (1.6 Mbps, 300 ms)', { download: 1.6e6 / 8, upload: 0.75e6 / 8, latency: 300 }],
  ['Slow 3G (400 kbps, 400 ms)', { download: 4e5 / 8, upload: 4e5 / 8, latency: 400 }],
];
(async () => {
  const b = await chromium.launch();
  const rows = [];
  for (const [name, prof] of PROFILES) {
    for (const path of ['/', '/courses/sauti-za-soko/module-1']) {
      const ctx = await b.newContext({ ...devices['Pixel 7'] });
      const p = await ctx.newPage();
      const cdp = await ctx.newCDPSession(p);
      await cdp.send('Network.enable');
      if (prof) await cdp.send('Network.emulateNetworkConditions', { offline: false, downloadThroughput: prof.download, uploadThroughput: prof.upload, latency: prof.latency });
      let bytes = 0; let reqs = 0;
      cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; reqs += 1; });
      const t0 = Date.now();
      await p.goto('https://tamuacademy.org' + path, { waitUntil: 'commit', timeout: 120000 });
      let textAt = null;
      try { await p.waitForFunction(() => document.body && document.body.innerText.length > 400, null, { timeout: 120000 }); textAt = Date.now() - t0; } catch (e) {}
      try { await p.waitForLoadState('networkidle', { timeout: 120000 }); } catch (e) {}
      const idleAt = Date.now() - t0;
      rows.push({ name, path, textAt, idleAt, kb: Math.round(bytes / 1024), reqs });
      console.log(`${name.padEnd(28)} ${path.padEnd(36)} readable text at ${textAt ? (textAt / 1000).toFixed(1) + ' s' : 'never'} | settled ${(idleAt / 1000).toFixed(1)} s | ${Math.round(bytes / 1024)} KB in ${reqs} requests`);
      await ctx.close();
    }
  }
  // Intermittent connectivity: load home, go offline, navigate in-app, then reload.
  const ctx = await b.newContext({ ...devices['Pixel 7'] });
  const p = await ctx.newPage();
  await p.goto('https://tamuacademy.org/', { waitUntil: 'networkidle' });
  await ctx.setOffline(true);
  const link = p.locator('a[href="/courses"]').first();
  let inApp = 'no /courses link';
  if (await link.count()) { await link.click().catch(() => {}); await p.waitForTimeout(4000); const t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')); inApp = `url ${new URL(p.url()).pathname}; text ${t.length} chars: "${t.slice(0, 160)}"`; }
  console.log('OFFLINE in-app navigation to /courses ->', inApp);
  let reload = '';
  try { await p.reload({ timeout: 15000 }); reload = 'reloaded?!'; } catch (e) { reload = 'reload failed: ' + e.message.split('\n')[0].slice(0, 80); }
  console.log('OFFLINE reload ->', reload);
  await ctx.setOffline(false);
  require('fs').writeFileSync('network.json', JSON.stringify(rows, null, 1));
  await b.close();
})();
