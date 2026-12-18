#!/usr/bin/env node
/**
 * QDAV SEO/AEO cleanup audit.
 *
 * Verifies the six-item cleanup pass against the built site on disk, or against
 * the live site when run with --live.
 *
 *   node scripts/seo-audit.mjs            # audit public/
 *   node scripts/seo-audit.mjs --live     # audit https://qdav.mba
 *
 * Exits non-zero if any check fails, so it can gate a deploy.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const BASE = 'https://qdav.mba';
const LIVE = process.argv.includes('--live');
const PDF = 'about-appraiser/QDAV-Sample-USPAP-Crypto-Appraisal.pdf';

const LIMIT_TITLE = 60;
const LIMIT_DESC = 155;

const results = [];
const record = (name, ok, detail) => results.push({ name, ok, detail });
const unescape = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&mdash;/g, '—').replace(/&middot;/g, '·');

/* ------------------------------------------------------------- page loading */

async function loadPage(route) {
  if (!LIVE) {
    const file =
      route === ''
        ? path.join(ROOT, 'index.html')
        : /\.[a-z0-9]+$/i.test(route)
          ? path.join(PUB, route)
          : path.join(PUB, route, 'index.html');
    return fs.readFileSync(file, 'utf8');
  }
  const url = `${BASE}/${route}${route.includes('?') ? '&' : '?'}audit=${Date.now()}`;
  const res = await fetch(url, { headers: { 'cache-control': 'no-cache', 'user-agent': 'qdav-seo-audit' } });
  if (!res.ok) throw new Error(`${route} -> HTTP ${res.status}`);
  return res.text();
}

function listRoutes() {
  if (LIVE) {
    const sitemap = 'sitemap.xml';
    return loadPage(sitemap).then((xml) =>
      [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
        .map((m) => m[1].replace(`${BASE}/`, '').replace(BASE, ''))
        .filter((r) => !r.endsWith('.pdf') && !r.endsWith('.xml') && !r.endsWith('.txt'))
    );
  }
  const out = ['']; // homepage
  const walk = (dir, prefix = '') => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (['assets', 'node_modules'].includes(entry.name)) continue;
      if (fs.existsSync(path.join(dir, entry.name, 'index.html'))) out.push(`${prefix}${entry.name}/`);
      walk(path.join(dir, entry.name), `${prefix}${entry.name}/`);
    }
  };
  walk(PUB);
  return Promise.resolve([...new Set(out)]);
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`, 'i'));
  return m ? m[1] : null;
};

const ldNodes = (html) => {
  const nodes = [];
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1].trim());
      if (Array.isArray(data)) nodes.push(...data);
      else if (data && Array.isArray(data['@graph'])) nodes.push(...data['@graph']);
      else if (data) nodes.push(data);
    } catch {
      /* a malformed block is reported by the schema check below */
    }
  }
  return nodes;
};
const types = (n) => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']]);

/* ------------------------------------------------------------------ checks */

async function main() {
  const routes = await listRoutes();
  const pages = [];
  for (const route of routes) {
    try {
      pages.push({ route, html: await loadPage(route) });
    } catch (err) {
      record(`page fetch ${route}`, false, err.message);
    }
  }

  // 1. title <= 60 and description <= 155 on every page.
  const badTitle = [];
  const badDesc = [];
  for (const { route, html } of pages) {
    const t = html.match(/<title>([\s\S]*?)<\/title>/i);
    const d = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const title = t ? unescape(t[1].trim()) : '';
    const desc = d ? unescape(d[1].trim()) : '';
    if (!t || title.length > LIMIT_TITLE) badTitle.push(`${route || '/'} (${title.length}) ${title}`);
    if (!d || desc.length > LIMIT_DESC) badDesc.push(`${route || '/'} (${desc.length}) ${desc}`);
  }
  record('1a titles <= 60 chars', badTitle.length === 0, badTitle.length ? badTitle.join('\n') : `${pages.length} pages OK`);
  record('1b descriptions <= 155 chars', badDesc.length === 0, badDesc.length ? badDesc.join('\n') : `${pages.length} pages OK`);

  // 2. Twitter meta tags use name=, never property=.
  const badTw = [];
  for (const { route, html } of pages) {
    const n = (html.match(/<meta\s+property="twitter:/gi) || []).length;
    if (n) badTw.push(`${route || '/'}: ${n}`);
  }
  record('2 twitter meta uses name=', badTw.length === 0, badTw.length ? badTw.join('\n') : 'no property="twitter:*" anywhere');

  // 3. Feature image inline near the top of each article body, with alt + dims.
  const posts = pages.filter((p) => /^blog\/[^/]+\/$/.test(p.route));
  const badImg = [];
  for (const { route, html } of posts) {
    const main = html.split(/<main[^>]*>/i)[1] || '';
    const body = main.split(/<\/main>/i)[0] || '';
    const img = (body.match(/<img[^>]*feature_image\.(?:webp|png)[^>]*>/i) || [])[0];
    if (!img) {
      badImg.push(`${route}: no inline feature image`);
      continue;
    }
    const alt = attr(img, 'alt');
    const w = attr(img, 'width');
    const h = attr(img, 'height');
    const beforeFirstH2 = body.indexOf(img) < (body.search(/<h2/i) === -1 ? Infinity : body.search(/<h2/i));
    if (!alt || alt.trim().length < 20) badImg.push(`${route}: weak alt`);
    if (!w || !h || !/^\d+$/.test(w) || !/^\d+$/.test(h)) badImg.push(`${route}: missing width/height`);
    if (!beforeFirstH2) badImg.push(`${route}: image is below the first h2`);
  }
  record('3 feature image inline w/ alt + dims', badImg.length === 0, badImg.length ? badImg.join('\n') : `${posts.length} posts OK`);

  // 4. Article author is the named Person; publisher stays the Organization.
  const badAuthor = [];
  const badPublisher = [];
  for (const { route, html } of posts) {
    const nodes = ldNodes(html);
    const article = nodes.find((n) => types(n).includes('Article') || types(n).includes('BlogPosting'));
    if (!article) {
      badAuthor.push(`${route}: no Article node`);
      continue;
    }
    const author = article.author || {};
    const publisher = article.publisher || {};
    const authorOk =
      types(author).includes('Person') &&
      String(author['@id'] || '').endsWith('/about-appraiser/#person') &&
      /Justin Gramke/i.test(String(author.name || '')) &&
      /MBA, CAMS/.test(String(author.name || ''));
    if (!authorOk) badAuthor.push(`${route}: ${JSON.stringify(author)}`);
    const publisherOk = types(publisher).includes('Organization');
    if (!publisherOk) badPublisher.push(`${route}: ${JSON.stringify(publisher)}`);
    if (publisherOk && !nodes.some((n) => types(n).includes('Organization') && String(n['@id'] || '').endsWith('/#organization'))) {
      badPublisher.push(`${route}: publisher @id resolves to no Organization node`);
    }
  }
  record('4a Article author = Person Justin Gramke, MBA, CAMS', badAuthor.length === 0, badAuthor.length ? badAuthor.join('\n') : `${posts.length} posts OK`);
  record('4b Article publisher = Organization (defined on page)', badPublisher.length === 0, badPublisher.length ? badPublisher.join('\n') : `${posts.length} posts OK`);

  // 5. llms.txt and llms-full.txt link to each other.
  const llms = await loadPage('llms.txt');
  const llmsFull = await loadPage('llms-full.txt');
  const okLlms = /llms-full\.txt/.test(llms);
  const okFull = /llms\.txt/.test(llmsFull.replace(/llms-full\.txt/g, ''));
  record('5a llms.txt links llms-full.txt', okLlms, okLlms ? 'present' : 'missing link');
  record('5b llms-full.txt links llms.txt', okFull, okFull ? 'present' : 'missing backlink');

  // 6. Sample PDF is indexable and linked with descriptive anchor text.
  const pdfLinked = [];
  for (const route of ['about-appraiser/', 'for-cpas/']) {
    const page = pages.find((p) => p.route === route);
    if (!page) {
      pdfLinked.push(`${route}: page missing`);
      continue;
    }
    const anchors = [...page.html.matchAll(/<a[^>]*href="([^"]*QDAV-Sample-USPAP-Crypto-Appraisal\.pdf)"[^>]*>([\s\S]*?)<\/a>/gi)];
    const descriptive = anchors.find((m) => /sample/i.test(m[2]) && /appraisal/i.test(m[2]));
    if (!descriptive) pdfLinked.push(`${route}: no descriptive PDF anchor`);
  }
  record('6a PDF linked with descriptive anchors', pdfLinked.length === 0, pdfLinked.length ? pdfLinked.join('\n') : 'about-appraiser/ + for-cpas/ OK');

  let sitemap = '';
  try {
    sitemap = await loadPage('sitemap.xml');
  } catch {
    /* reported below */
  }
  record('6b PDF in sitemap', new RegExp(PDF.replace(/[.]/g, '\\.')).test(sitemap), sitemap.includes(PDF) ? 'listed' : 'not listed');

  if (LIVE) {
    const res = await fetch(`${BASE}/${PDF}?audit=${Date.now()}`, { method: 'HEAD' });
    const xrt = res.headers.get('x-robots-tag');
    record(
      '6c PDF indexable',
      res.ok && !/noindex/i.test(xrt || ''),
      `HTTP ${res.status}; x-robots-tag: ${xrt || '(none — indexable by default)'}`
    );
  } else {
    record('6c PDF file present', fs.existsSync(path.join(PUB, PDF)), fs.existsSync(path.join(PUB, PDF)) ? 'present' : 'missing');
  }

  // 7. Every page carries the real GA4 Measurement ID from site-config.json and
  //    no leftover placeholder ID (G-XXXXXXXXXX or the old G-QDAVTRACK1 sentinel).
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'site-config.json'), 'utf8'));
  const gaId = String(cfg.ga4Id || '');
  const placeholder = /G-(?:QDAVTRACK1|X{6,})/;
  const badGa = [];
  if (!/^G-[A-Z0-9]{6,}$/.test(gaId) || placeholder.test(gaId)) badGa.push(`site-config.json ga4Id is not a real ID: "${gaId}"`);
  for (const { route, html } of pages) {
    if (!html.includes(gaId)) badGa.push(`${route || '/'}: missing ${gaId}`);
    if (placeholder.test(html)) badGa.push(`${route || '/'}: contains a placeholder GA4 ID`);
  }
  record('7 GA4 ID real and on every page', badGa.length === 0, badGa.length ? badGa.join('\n') : `${gaId} on ${pages.length} pages, no placeholder`);

  // 8. No private street address or ZIP anywhere: pages, plus (locally) the raw
  //    blog files that are served as-is. Two independent tests: the shared
  //    scrubber must find nothing to remove, and no schema street/ZIP keys or
  //    "MI 12345" style ZIP may appear.
  const { scrubPrivateAddress } = await import('./static/site.mjs');
  const leak = /"(?:streetAddress|postalCode)"\s*:|\b(?:MI|Michigan)\s+\d{5}\b/;
  const files = pages.map((p) => ({ name: p.route || '/', text: p.html }));
  if (!LIVE) {
    for (const slug of fs.readdirSync(path.join(PUB, 'blog'))) {
      const dir = path.join(PUB, 'blog', slug);
      if (!fs.statSync(dir).isDirectory()) continue;
      for (const f of fs.readdirSync(dir).filter((n) => /\.(md|json)$/i.test(n))) {
        files.push({ name: `blog/${slug}/${f}`, text: fs.readFileSync(path.join(dir, f), 'utf8') });
      }
    }
    files.push({ name: 'llms.txt', text: llms }, { name: 'llms-full.txt', text: llmsFull });
  }
  const badAddr = files.filter((f) => leak.test(f.text) || scrubPrivateAddress(f.text) !== f.text).map((f) => f.name);
  record('8 no private street address / ZIP', badAddr.length === 0, badAddr.length ? badAddr.join('\n') : `${files.length} files clean`);

  // 9. Every og:image hosted on this site resolves (a missing share image
  //    silently breaks link previews and the Organization logo).
  const imgs = new Set();
  for (const { html } of pages) {
    for (const m of html.matchAll(/<meta\s+property="og:image"\s+content="([^"]+)"/gi)) if (m[1].startsWith(BASE)) imgs.add(m[1]);
  }
  const badImgs = [];
  for (const url of imgs) {
    const rel = decodeURIComponent(url.slice(BASE.length + 1));
    if (LIVE) {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok || !/^image\//.test(res.headers.get('content-type') || '')) badImgs.push(`${url} -> HTTP ${res.status}`);
    } else if (!fs.existsSync(path.join(PUB, rel))) badImgs.push(`${url} -> not in public/`);
  }
  record('9 og:image files exist', badImgs.length === 0, badImgs.length ? badImgs.join('\n') : `${imgs.size} images OK`);


  // ---------------------------------------------------------- Dec 17 gates

  const visibleText = (html) =>
    unescape(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
    )
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

  // 10. Every FAQPage question must exist in the visible page text (no hidden schema).
  const badFaq = [];
  for (const { route, html } of pages) {
    const vis = visibleText(html);
    for (const node of ldNodes(html)) {
      if (!types(node).includes('FAQPage')) continue;
      for (const q of node.mainEntity || []) {
        const name = String(q.name || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const probe = name.slice(0, 60).replace(/[§]/g, '');
        if (probe && !vis.replace(/[§]/g, '').includes(probe)) badFaq.push(`${route || '/'}: "${name.slice(0, 70)}"`);
      }
    }
  }
  record('10 no hidden FAQPage schema (every Q visible)', badFaq.length === 0, badFaq.length ? badFaq.join('\n') : `${pages.length} pages: all FAQ questions visible`);

  // 11. Outbound primary-source citations: 3-6 per post and >=3 per buyer/service page,
  //     every external link rel=noopener + target=_blank.
  const outboundOf = (html) => {
    const m = html.match(/<(?:article|main)[^>]*>([\s\S]*)<\/(?:article|main)>/i);
    const body = m ? m[1] : html;
    return [...body.matchAll(/<a\s([^>]*href="https?:\/\/(?!qdav\.mba)[^"]+"[^>]*)>/gi)].map((m2) => ({ attrs: m2[1], tag: m2[0] }));
  };
  const badOut = [];
  const outUrls = new Set();
  for (const { route, html } of pages) {
    if (route === '' || route === 'blog/' || /\.(pdf|xml|txt)$/i.test(route)) continue;
    const links = outboundOf(html);
    for (const l of links) {
      const href = (l.attrs.match(/href="([^"]+)"/i) || [])[1] || '';
      outUrls.add(href);
      if (!/rel="[^"]*noopener/i.test(l.attrs)) badOut.push(`${route || '/'}: no rel=noopener on ${href}`);
      if (!/target="_blank"/i.test(l.attrs)) badOut.push(`${route || '/'}: no target=_blank on ${href}`);
    }
    const isPost = /^blog\/[^/]+\/$/.test(route);
    const isBuyer = ['form-8283-crypto-appraisal/', 'date-of-death-bitcoin-valuation/', 'self-directed-ira-crypto-valuation/', 'divorce-crypto-valuation/', 'estate-crypto-appraisal/', 'cp2000-crypto-valuation/', 'amended-return-crypto-valuation/'].includes(route);
    const isService = ['for-cpas/', 'for-attorneys/', 'sdira-valuations/', 'about-appraiser/'].includes(route);
    if (isPost && (links.length < 3 || links.length > 6)) badOut.push(`${route}: ${links.length} outbound links (want 3-6)`);
    if ((isBuyer || isService) && links.length < 3) badOut.push(`${route}: ${links.length} outbound links (want >=3)`);
  }
  record('11 outbound citations 3-6/page, noopener + _blank', badOut.length === 0, badOut.length ? badOut.join('\n') : `${outUrls.size} unique primary sources, all pages in range`);

  // 12. Homepage: >700 visible words, all service + buyer-query + blog links, hero free of "IRS-qualified".
  const home = pages.find((p) => p.route === '');
  const homeChecks = [];
  if (!home) homeChecks.push('homepage missing');
  else {
    const words = visibleText(home.html).split(' ').filter(Boolean).length;
    if (words <= 700) homeChecks.push(`homepage visible words ${words} (want >700)`);
    const required = ['/for-cpas/', '/for-attorneys/', '/sdira-valuations/', '/about-appraiser/', '/blog/',
      '/form-8283-crypto-appraisal/', '/date-of-death-bitcoin-valuation/', '/self-directed-ira-crypto-valuation/',
      '/divorce-crypto-valuation/', '/estate-crypto-appraisal/'];
    for (const href of required) if (!home.html.includes(`href="${href}"`)) homeChecks.push(`homepage missing link ${href}`);
    const hero = (home.html.match(/<div class="ph-hero">[\s\S]*?<\/div>/) || [''])[0];
    if (/IRS[- ]qualified/i.test(hero)) homeChecks.push('hero still says IRS-qualified');
    const h1 = (home.html.match(/<h1>([\s\S]*?)<\/h1>/i) || [])[1] || '';
    if (!/QDAV/.test(h1)) homeChecks.push('H1 lacks QDAV');
    const firstP = (home.html.match(/<p class="ph-lede">([\s\S]*?)<\/p>/i) || [])[1] || '';
    if (!/Qualified Digital Asset Valuations \(QDAV\)/.test(firstP)) homeChecks.push('first paragraph lacks Qualified Digital Asset Valuations (QDAV)');
    const title = (home.html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
    if (!/QDAV/.test(title)) homeChecks.push('title lacks QDAV');
    const orgHasAlt = ldNodes(home.html).some((n) => types(n).includes('Organization') && /QDAV/i.test(String(n.alternateName || '')));
    if (!orgHasAlt) homeChecks.push('Organization schema alternateName lacks QDAV');
  }
  record('12 homepage >700 words, all links, hero terminology, QDAV brand signals', homeChecks.length === 0, homeChecks.length ? homeChecks.join('\n') : 'homepage OK (words, links, hero, QDAV title/H1/lede/schema)');

  // 13. Feature images are WebP and under 150 KB.
  const badWebp = [];
  if (!LIVE) {
    for (const slug of fs.readdirSync(path.join(PUB, 'blog'))) {
      const dir = path.join(PUB, 'blog', slug);
      if (!fs.statSync(dir).isDirectory() || !fs.existsSync(path.join(dir, 'final.md'))) continue;
      const wp = path.join(dir, 'feature_image.webp');
      if (!fs.existsSync(wp)) { badWebp.push(`${slug}: feature_image.webp missing`); continue; }
      const size = fs.statSync(wp).size;
      if (size > 150 * 1024) badWebp.push(`${slug}: ${size} bytes (over 150 KB)`);
      if (fs.existsSync(path.join(dir, 'feature_image.png'))) badWebp.push(`${slug}: stale feature_image.png present`);
    }
  }
  record('13 feature images WebP and <=150 KB', badWebp.length === 0, badWebp.length ? badWebp.join('\n') : 'all posts WebP under 150 KB');

  // 14. In-prose internal linking rule for posts dated >= 2026-12-18:
  //     2 links to /blog/... posts + 1 CTA link to a service/buyer page, inside the markdown prose.
  const badProse = [];
  const postsInScope = [];
  for (const { route, html } of posts) {
    const slug = route.replace(/^blog\/|\/$/g, '');
    const date = slug.slice(0, 10);
    if (date < '2026-12-18') continue;
    postsInScope.push(slug);
    let md = '';
    try {
      if (LIVE) md = await loadPage(`blog/${slug}/final.md`);
      else md = fs.readFileSync(path.join(PUB, 'blog', slug, 'final.md'), 'utf8');
    } catch { badProse.push(`${slug}: final.md not readable`); continue; }
    const blogLinks = [...md.matchAll(/\]\((\/blog\/[a-z0-9-]+\/)\)/g)].map((m) => m[1]);
    const ctaLinks = [...md.matchAll(/\]\((\/(?:for-cpas|for-attorneys|sdira-valuations|about-appraiser|form-8283-crypto-appraisal|date-of-death-bitcoin-valuation|self-directed-ira-crypto-valuation|divorce-crypto-valuation|estate-crypto-appraisal|cp2000-crypto-valuation|amended-return-crypto-valuation)\/)\)/g)];
    if (blogLinks.length < 2) badProse.push(`${slug}: ${blogLinks.length} in-prose /blog/ links (want >=2)`);
    if (ctaLinks.length < 1) badProse.push(`${slug}: no in-prose service/buyer CTA link`);
  }
  record('14 in-prose internal links (posts from 2026-12-18)', badProse.length === 0,
    badProse.length ? badProse.join('\n') : `${postsInScope.length} post(s) from 2026-12-18 checked; gate armed`);

  // 15. Outbound link HTTP status (live only).
  if (LIVE) {
    const bad = [];
    for (const url of outUrls) {
      let ok = false;
      for (let i = 0; i < 2 && !ok; i++) {
        try {
          const res = await fetch(url, { method: 'HEAD', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 qdav-seo-audit' } });
          ok = res.status === 200 || res.status === 206;
          if (!ok && res.status === 405) {
            const g = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 qdav-seo-audit' } });
            ok = g.status === 200;
          }
        } catch { /* retry */ }
      }
      if (!ok) bad.push(url);
    }
    record('15 outbound citation URLs return HTTP 200', bad.length === 0, bad.length ? bad.join('\n') : `${outUrls.size} unique outbound URLs OK`);
  }

  /* --------------------------------------------------------------- report */
  let failed = 0;
  console.log(`\nQDAV SEO/AEO audit — ${LIVE ? BASE : 'public/'} — ${pages.length} pages\n`);
  for (const r of results) {
    if (!r.ok) failed++;
    console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}`);
    for (const line of String(r.detail).split('\n')) console.log(`        ${line}`);
  }
  console.log(`\n${results.length - failed}/${results.length} checks passed\n`);
  process.exit(failed ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
