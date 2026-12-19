/**
 * Regression test: every page load must send exactly ONE GA4 page_view, and the
 * retired #hash addresses must redirect to their real page without double-counting.
 * Analytics requests are intercepted and answered locally, so nothing reaches Google.
 *
 *   npm run build
 *   npx vite preview --port 4173 &
 *   node tests/ga-pageviews.test.mjs [baseUrl]
 *
 * Needs Playwright and Google Chrome. Set PLAYWRIGHT_PATH if playwright is not
 * resolvable from this folder.
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const BASE = process.argv[2] || 'http://localhost:4173';
// GA4 batches events and can hold them for about 5 seconds before sending.
const SETTLE_MS = 7000;

const browser = await chromium.launch({ channel: 'chrome' });
let failed = 0;

async function check(label, path, expectPath) {
  const context = await browser.newContext();
  const page = await context.newPage();
  let views = 0;
  await page.route(/\/g\/collect/, (route) => {
    const req = route.request();
    const params = [
      new URL(req.url()).searchParams,
      ...(req.postData() || '').split('\n').filter(Boolean).map((l) => new URLSearchParams(l)),
    ];
    for (const p of params) if (p.get('en') === 'page_view') views++;
    return route.fulfill({ status: 204, body: '' });
  });

  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForTimeout(SETTLE_MS);
  const landed = new URL(page.url()).pathname;
  const ok = views === 1 && (!expectPath || landed === expectPath);
  if (!ok) failed++;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${label}: page_views = ${views} (want 1), landed ${landed}${expectPath ? ` (want ${expectPath})` : ''}`
  );
  await context.close();
}

await check('home load', '/', '/');
await check('#quote redirect', '/#quote', '/quote/');
await check('#privacy redirect', '/#privacy', '/privacy/');
await check('static page load', '/for-cpas/', '/for-cpas/');
await check('quote app page', '/quote/', '/quote/');
await check('services app page', '/services/', '/services/');

await browser.close();
process.exit(failed ? 1 : 0);
