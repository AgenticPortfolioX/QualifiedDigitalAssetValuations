#!/usr/bin/env node
/**
 * Static prerender for qdav.mba.
 *
 * Runs before `vite build` (package.json prebuild). Produces real HTML for every
 * route that a crawler or an answer engine needs to read without executing JS:
 *
 *   public/blog/<slug>/index.html   one per post, with its own <head>, JSON-LD,
 *                                   article body, related posts and service CTA
 *   public/blog/index.html          the article index / crawl hub
 *   public/for-cpas/index.html
 *   public/for-attorneys/index.html
 *   public/sdira-valuations/index.html
 *   public/about-appraiser/index.html
 *   public/sitemap.xml              every real URL, no fragments
 *   public/feed.xml                 RSS 2.0, latest 25 posts
 *   public/llms.txt                 base content + generated guide index
 *   public/robots.txt               feed declaration (idempotent)
 *   index.html                      semantic fallback markup inside #root
 *
 * Vite copies public/ verbatim into dist/, so all of the above ship as-is.
 */
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { CFG, BASE, esc, document as doc, orgNode, orgRef, breadcrumb, clampTitle, clampDesc, personRef, personNode, scrubPrivateAddress } from './static/site.mjs';
import { forCpas, forAttorneys, sdiraValuations, faqSchema } from './static/pages.mjs';
import { buyerPages } from './static/buyerPages.mjs';
import { aboutAppraiser } from './static/appraiser.mjs';
import { privacyPage, termsPage } from './static/legal.mjs';

const ROOT = process.cwd();
const PUB = path.join(ROOT, 'public');
const BLOG = path.join(PUB, 'blog');
const PAGE_LASTMOD = CFG.pagesLastmod || '2026-11-30';

marked.setOptions({ gfm: true, breaks: false });

const log = (...a) => console.log('[prerender]', ...a);

/* ------------------------------------------------------------------ utils */
function writeOut(relPath, content) {
  const full = path.join(PUB, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
  return full;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf(':');
    if (i < 0) continue;
    const key = t.slice(0, i).trim();
    let v = t.slice(i + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    data[key] = v;
  }
  return { data, body: raw.slice(m[0].length) };
}

function readJsonLoose(file) {
  const raw = fs.readFileSync(file, 'utf8').trim();
  try {
    return JSON.parse(raw);
  } catch {
    // Some schema files were committed base64-encoded. Decode and retry.
    try {
      const dec = Buffer.from(raw, 'base64').toString('utf8').trim();
      return JSON.parse(dec);
    } catch {
      return null;
    }
  }
}

function firstSentence(text = '', max = 230) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  const m = clean.match(/^(.{40,}?[.!?])(\s|$)/);
  const out = m ? m[1] : clean;
  return out.length > max ? out.slice(0, max - 1).trimEnd() + '…' : out;
}

/** Rewrite legacy hash routes and anchor links to the canonical clean paths. */
function fixLinks(html) {
  const hashMap = {
    quote: '/quote/',
    privacy: '/privacy/',
    terms: '/terms/',
    scope: '/services/',
    compliance: '/compliance-hub/',
    confirmation: '/confirmation/',
    about: '/about-appraiser/',
    blog: '/blog/',
  };
  let out = html
    .replace(/href="(?:https:\/\/qdav\.mba)?\/?#blog-post\/([a-z0-9-]+)"/gi, 'href="/blog/$1/"')
    .replace(/href="(?:https:\/\/qdav\.mba)?#blog-post\/([a-z0-9-]+)"/gi, 'href="/blog/$1/"');
  for (const [hash, path] of Object.entries(hashMap)) {
    out = out
      .replace(new RegExp(`href="(?:https:\\/\\/qdav\\.mba)?\\/?#${hash}"`, 'gi'), `href="${path}"`)
      .replace(new RegExp(`href="(?:https:\\/\\/qdav\\.mba)?#${hash}"`, 'gi'), `href="${path}"`)
      .replace(new RegExp(`href="#${hash}"`, 'gi'), `href="${path}"`);
  }
  return out.replace(/<a\s([^>]*href="https?:\/\/(?!qdav\.mba)[^"]+"[^>]*)>/gi, (m, attrs) => {
      let a = attrs;
      if (!/\brel=/i.test(a)) a += ' rel="noopener"';
      else if (!/noopener/i.test(a)) a = a.replace(/rel="([^"]*)"/i, 'rel="noopener $1"');
      if (!/\btarget=/i.test(a)) a += ' target="_blank"';
      return `<a ${a}>`;
    });
}

const PILLARS = [
  { id: 'charitable', label: 'Charitable Contributions', re: /(charit|8283|donat|170\(|donor|foundation)/i, cta: '/for-cpas/' },
  { id: 'estate', label: 'Estate & Fiduciary', re: /(estate|706|709|trust|probate|fiduciar|step-?up|1014|death|inheritan|qtip|marital deduction|trustee)/i, cta: '/for-attorneys/' },
  { id: 'sdira', label: 'Self-Directed IRAs', re: /(sdira|self-directed|5498|\brmd\b|roth|retirement|ira\b)/i, cta: '/sdira-valuations/' },
  { id: 'audit', label: 'IRS Audit & Penalties', re: /(cp2000|audit|penalt|6662|6695a|examin|underreporter|1099-da|notice|deficiency|6201|6213)/i, cta: '/for-cpas/' },
  { id: 'method', label: 'Valuation Methodology', re: /(methodolog|fair market value|price evidence|valuation date|principal market|uspap|discount|blockage|liquidity)/i, cta: '/about-appraiser/' },
  { id: 'standards', label: 'Appraiser Standards', re: /(qualified appraiser|appraiser|credential|standard|competenc|ethic)/i, cta: '/about-appraiser/' },
  { id: 'compliance', label: 'Regulatory Compliance', re: /(fbar|8938|foreign|cross-border|finCEN|reporting)/i, cta: '/for-cpas/' },
];

function classify(text) {
  for (const p of PILLARS) if (p.re.test(text)) return p;
  return PILLARS[6];
}

/* ------------------------------------------------------------------ posts */
function loadPosts() {
  if (!fs.existsSync(BLOG)) return [];
  const posts = [];
  for (const dir of fs.readdirSync(BLOG)) {
    const folder = path.join(BLOG, dir);
    if (!fs.statSync(folder).isDirectory()) continue;
    const finalMd = path.join(folder, 'final.md');
    if (!fs.existsSync(finalMd)) continue;

    const raw = fs.readFileSync(finalMd, 'utf8');
    const { data, body } = parseFrontmatter(raw);

    const schemaFile = ['sdira_compliance_schema.json', 'schema.json']
      .map((n) => path.join(folder, n))
      .find((p) => fs.existsSync(p));
    const schema = schemaFile ? readJsonLoose(schemaFile) : null;

    let md = body.replace(/^\s*\*Published:[^\n]*\*\s*$/m, '').trim();

    // Pull the display H1 out of the body so the page has exactly one.
    const h1Match = md.match(/^#\s+(.+)$/m);
    const displayTitle = h1Match ? h1Match[1].trim() : (data.title || dir);
    md = md.replace(/^#\s+.+$/m, '').replace(/^\s*(---\s*)?/, '');

    const html = fixLinks(marked.parse(md));
    const date = (data.date || dir.slice(0, 10)).slice(0, 10);
    const description = data.description || data.meta_description || '';
    const pillar = classify(`${displayTitle} ${data.title || ''} ${description}`);

    // Feature images ship as compressed WebP at a fixed 1280x720, so the inline
    // <img> reserves the exact box (CLS) without a header parse.
    const imgW = 1280;
    const imgH = 720;
    const imgFile = fs.existsSync(path.join(folder, 'feature_image.webp'))
      ? 'feature_image.webp'
      : fs.existsSync(path.join(folder, 'feature_image.png'))
        ? 'feature_image.png'
        : null;

    posts.push({
      slug: dir,
      folder,
      url: `/blog/${dir}/`,
      absUrl: `${BASE}/blog/${dir}/`,
      imgW,
      imgH,
      title: data.title || displayTitle,
      displayTitle,
      description,
      date,
      category: data.category || 'QDAV',
      author: data.author || 'QDAV',
      pillar,
      html,
      schema,
      hasImage: !!imgFile,
      imgFile: imgFile || 'feature_image.webp',
    });
  }
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug < b.slug ? 1 : -1));
  return posts;
}

function relatedFor(post, posts, n = 2) {
  const scored = posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0;
      if (p.pillar.id === post.pillar.id) score += 100;
      // adjacent pillars that share a reader
      const adj = [
        ['charitable', 'audit'],
        ['estate', 'charitable'],
        ['estate', 'sdira'],
        ['audit', 'compliance'],
        ['method', 'standards'],
        ['sdira', 'estate'],
      ];
      if (adj.some(([a, b]) => (a === post.pillar.id && b === p.pillar.id) || (b === post.pillar.id && a === p.pillar.id))) score += 40;
      if (p.category === post.category) score += 5;
      // prefer recent but let pillar win
      const days = Math.abs((new Date(post.date) - new Date(p.date)) / 86400000);
      score += Math.max(0, 20 - days / 30);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, n).map((s) => s.p);
}

function articleGraph(post, related) {
  const graph = [];

  // Start from the post's own schema graph if it parses.
  if (post.schema && Array.isArray(post.schema['@graph'])) {
    for (const node of post.schema['@graph']) graph.push(node);
  } else if (post.schema && post.schema['@type']) {
    graph.push(post.schema);
  }

  const hasArticle = graph.some((n) => [].concat(n['@type']).includes('Article'));
  if (!hasArticle) {
    graph.unshift({
      '@type': 'Article',
      '@id': `${post.absUrl}#article`,
      headline: post.title.slice(0, 110),
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'en-US',
      wordCount: post.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
      author: { '@id': `${BASE}/about-appraiser/#person` },
      publisher: orgRef(),
      mainEntityOfPage: { '@type': 'WebPage', '@id': post.absUrl },
      image: post.hasImage ? `${BASE}/blog/${post.slug}/${post.imgFile}` : `${BASE}/banner.png`,
    });
  }

  // Normalise every URL in the graph onto the clean route, and stamp the article.
  const normalised = JSON.parse(JSON.stringify(graph), (k, v) => {
    if (typeof v === 'string') {
      return v
        .replace(/#blog-post\/([a-z0-9-]+)/gi, '/blog/$1/')
        .replace(`${BASE}/#blog`, post.absUrl)
        .replace(`${BASE}/#article-${post.slug.slice(0, 10)}`, `${post.absUrl}#article`);
    }
    if ((k === 'mainEntityOfPage' || k === 'url') && typeof v === 'object' && v && v['@id']) {
      if (String(v['@id']).startsWith(`${BASE}/#blog`)) v['@id'] = post.absUrl;
    }
    return v;
  });

  // Drop leftover template entities (the legacy "Sage Financial" LocalBusiness
  // pointing at example.com). A placeholder business in the graph is worse than
  // no entity at all: it competes with the real firm for the same properties.
  const isPlaceholder = (node) => {
    const types = [].concat(node['@type'] || []);
    const orgish = types.some((t) => /LocalBusiness|Organization|ProfessionalService|FinancialService/.test(String(t)));
    return orgish && (/example\.com/i.test(JSON.stringify(node)) || /^sage financial$/i.test(String(node.name || '')));
  };
  const clean = normalised.filter((node) => node && typeof node === 'object' && !isPlaceholder(node));

  for (const node of clean) {
    // Legacy post schema files model the firm as a bare LocalBusiness at the
    // canonical #organization id. LocalBusiness is an Organization subtype, but
    // the publisher reference says Organization, so make the node say it too.
    if (node['@id'] === `${BASE}/#organization`) {
      const t = [].concat(node['@type'] || []);
      if (!t.includes('Organization')) node['@type'] = ['Organization', ...t];
    }
    if ([].concat(node['@type']).includes('Article')) {
      node.mainEntityOfPage = { '@type': 'WebPage', '@id': post.absUrl };
      node.url = post.absUrl;
      node.datePublished = node.datePublished || post.date;
      node.dateModified = node.dateModified || post.date;
      // E-E-A-T: the named appraiser authors the analysis, the firm publishes it.
      node.author = personRef();
      node.publisher = orgRef();
      if (!node.image) node.image = post.hasImage ? `${BASE}/blog/${post.slug}/${post.imgFile}` : `${BASE}/banner.png`;
      if (!node.inLanguage) node.inLanguage = 'en-US';
    }
  }

  // NAP authority: whatever a legacy schema file says, contact details ship from
  // site-config.json. A single wrong phone number in one post's LocalBusiness
  // node is enough to put two numbers in the same search snippet.
  const normaliseContact = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(normaliseContact);
    for (const k of ['telephone', 'email']) {
      if (typeof node[k] === 'string') {
        node[k] = k === 'telephone' ? CFG.phoneDisplay : CFG.email;
      }
    }
    if (node.contactPoint) normaliseContact(node.contactPoint);
    for (const v of Object.values(node)) if (v && typeof v === 'object') normaliseContact(v);
  };
  clean.forEach(normaliseContact);

  if (!clean.some((n) => n['@id'] === `${BASE}/about-appraiser/#person`)) clean.push(personNode());
  // Every reference to the firm (publisher, provider, isPartOf) needs a node on
  // the page that defines it, or the reference resolves to nothing.
  if (!clean.some((n) => n['@id'] === `${BASE}/#organization`)) clean.push(orgNode());

  clean.push(breadcrumb([
    { name: 'Home', url: `${BASE}/` },
    { name: 'Insights', url: `${BASE}/blog/` },
    { name: post.displayTitle.slice(0, 90), url: post.absUrl },
  ]));

  // Related posts as a lightweight ItemList for entity association.
  clean.push({
    '@type': 'ItemList',
    '@id': `${post.absUrl}#related`,
    name: 'Related analysis',
    itemListElement: related.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: r.absUrl,
      name: r.displayTitle,
    })),
  });

  return clean;
}

function relatedBlock(post, related) {
  if (!related.length) return '';
  return `<section class="related">
  <h2>Related analysis</h2>
  <ul>${related
    .map((r) => `<li><a href="${r.url}">${esc(r.displayTitle)}</a><span>${esc(r.pillar.label)} &middot; ${r.date}</span></li>`)
    .join('')}</ul>
</section>`;
}

function serviceCta(post) {
  const map = {
    '/for-cpas/': ['For CPAs and tax preparers', 'Qualified appraisals for Form 8283 Section B, basis reconstruction, and CP2000 responses.'],
    '/for-attorneys/': ['For estate and tax attorneys', 'Date-of-death and gift valuations under USPAP Standards 7 and 8.'],
    '/sdira-valuations/': ['For self-directed IRA holders', 'Annual fair market value for Form 5498, plus Roth conversion valuations.'],
    '/about-appraiser/': ['The appraiser and the method', 'Credentials, the price evidence hierarchy, and a redacted sample report.'],
  };
  const [label, copy] = map[post.pillar.cta] || map['/for-cpas/'];
  return `<div class="callout" style="margin-top:34px">
  <p style="margin:0 0 6px"><strong>${label}</strong></p>
  <p style="margin:0 0 10px">${copy}</p>
  <p style="margin:0"><a href="${post.pillar.cta}"><strong>See how an engagement works &rarr;</strong></a> &nbsp;&middot;&nbsp; <a href="/quote/">Request a quote</a></p>
</div>`;
}

function postPage(post, related) {
  const alt = esc(`Illustration for the QDAV analysis "${post.displayTitle.replace(/\s+/g, ' ').slice(0, 110)}"`);
  const figure = post.hasImage
    ? `<figure class="post-figure">
      <img src="/blog/${post.slug}/${post.imgFile}" alt="${alt}" width="${post.imgW}" height="${post.imgH}" loading="eager" decoding="async">
      <figcaption>${esc(post.pillar.label)} &middot; ${post.date}</figcaption>
    </figure>`
    : '';

  const body = `
<main id="main">
<article>
  <header class="article-head"><div class="narrow">
    <p class="article-meta"><span class="pillar">${esc(post.pillar.label)}</span>${post.date} &middot; ${esc(post.author)}</p>
    <h1>${esc(post.displayTitle)}</h1>
    ${post.description ? `<p class="lede" style="font-size:18px;color:#3c4043;max-width:40em">${esc(firstSentence(post.description, 220))}</p>` : ''}
  </div></header>
  <div class="prose">
    ${figure}
    ${post.html}
    ${serviceCta(post)}
    ${relatedBlock(post, related)}
  </div>
</article>
</main>`;

  return doc({
    title: clampTitle(`${post.displayTitle} | QDAV`, 60),
    description: clampDesc(firstSentence(post.description, 300), 155),
    canonical: post.absUrl,
    body,
    jsonLd: articleGraph(post, related),
    ogType: 'article',
    image: post.hasImage ? `${BASE}/blog/${post.slug}/${post.imgFile}` : `${BASE}/banner.png`,
    published: post.date,
    modified: post.date,
    activePath: '/blog/',
  });
}

function blogIndex(posts) {
  const body = `
<main id="main">
<section class="hero"><div class="narrow">
  <p class="kicker">Insights</p>
  <h1>Digital asset valuation, documented</h1>
  <p class="lede">${posts.length} published analyses on the statutes, forms, and valuation questions that decide a digital asset appraisal. Written for the attorney or CPA who has to defend the number, not for a trading audience.</p>
</div></section>
<article><div class="prose" style="max-width:52rem">
  <ul class="post-list">
    ${posts
      .map(
        (p) => `<li>
      <a href="${p.url}">${esc(p.displayTitle)}</a>
      <p>${esc(firstSentence(p.description, 200))}</p>
      <div class="d">${p.date} &middot; ${esc(p.pillar.label)}</div>
    </li>`
      )
      .join('')}
  </ul>
</div></article>
</main>`;

  return doc({
    title: clampTitle('Insights — digital asset valuation analysis | QDAV', 60),
    description: clampDesc(
      'Every published QDAV analysis of digital asset valuation: Form 8283 charitable appraisals, Form 706 and 709 estate valuations, self-directed IRA reporting, IRS penalties, and USPAP methodology.',
      155
    ),
    canonical: `${BASE}/blog/`,
    body,
    jsonLd: [
      breadcrumb([
        { name: 'Home', url: `${BASE}/` },
        { name: 'Insights', url: `${BASE}/blog/` },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${BASE}/blog/#collection`,
        name: 'QDAV Insights',
        url: `${BASE}/blog/`,
        description: 'Published analyses of digital asset valuation, tax and estate reporting, and USPAP methodology.',
        isPartOf: orgRef(),
        hasPart: posts.slice(0, 25).map((p) => ({
          '@type': 'Article',
          headline: p.displayTitle,
          url: p.absUrl,
          datePublished: p.date,
        })),
      },
    ],
    activePath: '/blog/',
  });
}

/* ---------------------------------------------------- persona/static pages */
function staticPage(page, extraLd = []) {
  return doc({
    title: clampTitle(page.title, 60),
    description: clampDesc(page.description, 155),
    canonical: `${BASE}${page.path}`,
    body: `<main id="main">${page.body}</main>`,
    jsonLd: [
      {
        '@type': 'WebPage',
        '@id': `${BASE}${page.path}#webpage`,
        url: `${BASE}${page.path}`,
        name: page.title,
        description: page.description,
        inLanguage: 'en-US',
        isPartOf: orgRef(),
        publisher: orgRef(),
        about: orgRef(),
      },
      {
        '@type': 'Service',
        '@id': `${BASE}${page.path}#service`,
        name: page.service.name,
        description: page.service.description,
        serviceType: page.service.name,
        provider: orgRef(),
        areaServed: { '@type': 'Country', name: 'United States' },
        url: `${BASE}${page.path}`,
      },
      faqSchema(page.faq),
      breadcrumb([
        { name: 'Home', url: `${BASE}/` },
        { name: page.h1.replace(/<[^>]+>/g, '').slice(0, 80), url: `${BASE}${page.path}` },
      ]),
      orgNode(),
      ...extraLd,
    ],
    activePath: page.activePath,
  });
}

function legalPage(page) {
  return doc({
    title: clampTitle(page.title, 60),
    description: clampDesc(page.description, 155),
    canonical: `${BASE}${page.path}`,
    body: `<main id="main">${page.body}</main>`,
    jsonLd: [
      {
        '@type': 'WebPage',
        '@id': `${BASE}${page.path}#webpage`,
        url: `${BASE}${page.path}`,
        name: page.title,
        description: page.description,
        inLanguage: 'en-US',
        isPartOf: orgRef(),
        publisher: orgRef(),
        about: orgRef(),
      },
      breadcrumb([
        { name: 'Home', url: `${BASE}/` },
        { name: page.h1, url: `${BASE}${page.path}` },
      ]),
      orgNode(),
    ],
    activePath: page.activePath,
  });
}

/* ------------------------------------------------------------------- feeds */
function sitemap(posts) {
  const urls = [
    { loc: `${BASE}/`, lastmod: PAGE_LASTMOD, pri: '1.0', freq: 'weekly' },
    { loc: `${BASE}/for-cpas/`, lastmod: PAGE_LASTMOD, pri: '0.9', freq: 'monthly' },
    { loc: `${BASE}/for-attorneys/`, lastmod: PAGE_LASTMOD, pri: '0.9', freq: 'monthly' },
    { loc: `${BASE}/sdira-valuations/`, lastmod: PAGE_LASTMOD, pri: '0.9', freq: 'monthly' },
    { loc: `${BASE}/about-appraiser/`, lastmod: PAGE_LASTMOD, pri: '0.9', freq: 'monthly' },
    { loc: `${BASE}/quote/`, lastmod: PAGE_LASTMOD, pri: '0.9', freq: 'monthly' },
    { loc: `${BASE}/services/`, lastmod: PAGE_LASTMOD, pri: '0.6', freq: 'monthly' },
    { loc: `${BASE}/compliance-hub/`, lastmod: PAGE_LASTMOD, pri: '0.6', freq: 'monthly' },
    { loc: `${BASE}/privacy/`, lastmod: PAGE_LASTMOD, pri: '0.3', freq: 'yearly' },
    { loc: `${BASE}/terms/`, lastmod: PAGE_LASTMOD, pri: '0.3', freq: 'yearly' },
    ...['/form-8283-crypto-appraisal/', '/date-of-death-bitcoin-valuation/', '/self-directed-ira-crypto-valuation/',
        '/divorce-crypto-valuation/', '/estate-crypto-appraisal/', '/cp2000-crypto-valuation/',
        '/amended-return-crypto-valuation/'].map((p) => (
      { loc: `${BASE}${p}`, lastmod: PAGE_LASTMOD, pri: '0.9', freq: 'monthly' }
    )),
    { loc: `${BASE}/blog/`, lastmod: posts[0]?.date || PAGE_LASTMOD, pri: '0.8', freq: 'weekly' },
    ...posts.map((p) => ({ loc: p.absUrl, lastmod: p.date, pri: '0.7', freq: 'yearly' })),
    { loc: `${BASE}/about-appraiser/QDAV-Sample-USPAP-Crypto-Appraisal.pdf`, lastmod: PAGE_LASTMOD, pri: '0.5', freq: 'yearly' },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.pri}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

function rfc822(dateStr) {
  const d = new Date(`${dateStr}T12:00:00Z`);
  return d.toUTCString();
}

function feed(posts) {
  const items = posts.slice(0, 25);
  const build = new Date(`${items[0]?.date || PAGE_LASTMOD}T12:00:00Z`).toUTCString();
  const xmlEsc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEsc(CFG.feedTitle)} — ${xmlEsc(CFG.brand)}</title>
    <link>${BASE}/blog/</link>
    <atom:link href="${BASE}${CFG.feedPath}" rel="self" type="application/rss+xml" />
    <description>Digital asset valuation analysis: IRS Form 8283 charitable appraisals, Form 706 and 709 estate valuations, self-directed IRA reporting, penalties, and USPAP methodology.</description>
    <language>en-US</language>
    <lastBuildDate>${build}</lastBuildDate>
    <generator>QDAV static publisher</generator>
    <image><url>${BASE}/banner.png</url><title>${xmlEsc(CFG.brand)}</title><link>${BASE}/</link></image>
${items
  .map(
    (p) => `    <item>
      <title>${xmlEsc(p.displayTitle)}</title>
      <link>${p.absUrl}</link>
      <guid isPermaLink="true">${p.absUrl}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <category>${xmlEsc(p.pillar.label)}</category>
      <description>${xmlEsc(firstSentence(p.description, 400))}</description>
${p.hasImage ? `      <enclosure url="${BASE}/blog/${p.slug}/${p.imgFile}" type="image/webp" length="0" />\n` : ''}    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;
}

function llmsTxt(posts) {
  const base = fs.readFileSync(path.join(ROOT, 'scripts', 'static', 'llms-base.txt'), 'utf8').trimEnd();
  const guides = posts
    .slice(0, 60)
    .map((p) => `- ${p.displayTitle.replace(/\s+/g, ' ')}: ${p.absUrl} — ${firstSentence(p.description, 180)}`)
    .join('\n');

  return `${base}

## Extended Knowledge Base
- [Full extended knowledge base](${BASE}/llms-full.txt) — statutory authority, appraisal workflow, service index, compliance notes
- [Short index](${BASE}/llms.txt) — this file, the fast entry point for AI agents

## Core Service Pages
- [For CPAs and tax preparers](${BASE}/for-cpas/) — Form 8283 Section B, basis reconstruction, CP2000
- [For estate and tax attorneys](${BASE}/for-attorneys/) — Form 706 and 709 valuations
- [Self-directed IRA annual valuations](${BASE}/sdira-valuations/) — Form 5498, Roth conversions
- [The appraiser](${BASE}/about-appraiser/) — credentials, methodology, and the redacted sample report
- [All published analysis](${BASE}/blog/)
- [RSS feed of new analysis](${BASE}${CFG.feedPath})

## Published Guides and Research
${guides}
`;
}

/* ------------------------------------------------------------- home markup */
const HOME_MARKUP = `
<div id="prerender-home">
  <div class="ph-hero">
    <p class="ph-kicker">Qualified appraiser under Treas. Reg. &sect; 1.170A-17 &middot; USPAP Standards 7 and 8</p>
    <h1>QDAV: digital asset appraisals an examiner cannot argue with</h1>
    <p class="ph-lede">Qualified Digital Asset Valuations (QDAV) prepares independent, USPAP-compliant appraisals of Bitcoin, cryptocurrency, tokens, and NFTs for charitable contributions, estate and gift returns, self-directed IRAs, and litigation. One appraiser signs the report, certifies the number, and keeps the workfile, in all fifty states.</p>
    <p class="ph-cta"><a class="ph-btn" href="/quote/">Request a quote</a> <a class="ph-link" href="/about-appraiser/">See the credentials and a sample report</a>${CFG.bookingUrl ? ` <a class="ph-link" href="${esc(CFG.bookingUrl)}" rel="noopener" target="_blank">Book a 15-minute consult</a>` : ''}</p>
    <p class="ph-cta ph-more"><a class="ph-link" href="/services/">Scope and services</a> <a class="ph-link" href="/compliance-hub/">Compliance hub</a></p>
  </div>

  <section class="ph-sec">
    <h2>What QDAV does</h2>
    <p>QDAV is an independent appraisal practice for digital assets as personal property. Reports are prepared under USPAP Standards 7 and 8, signed by Justin Gramke, MBA, CAMS, a qualified appraiser under Treas. Reg. &sect; 1.170A-17 (IRC &sect; 170(f)(11)(E)). Engagements are fixed-fee, never contingent on the value concluded, and typically delivered in 48 to 72 hours after the signed engagement letter and documents are received. The firm does not prepare tax returns, does not provide legal or tax advice, and does not opine on tax treatment.</p>
  </section>

  <section class="ph-sec">
    <h2>Who QDAV works with</h2>
    <div class="ph-grid">
      <div class="ph-card"><h2><a href="/for-cpas/">For CPAs and tax preparers</a></h2><p>Form 8283 Section B donations over $5,000, cost basis reconstruction, and CP2000 responses. QDAV signs Part IV and carries the IRC 6695A exposure.</p></div>
      <div class="ph-card"><h2><a href="/for-attorneys/">For estate and tax attorneys</a></h2><p>Form 706 date-of-death and Form 709 gift valuations, alternate valuation elections, illiquid tokens and DeFi positions, USPAP Standards 7 and 8 workfile.</p></div>
      <div class="ph-card"><h2><a href="/sdira-valuations/">For self-directed IRAs</a></h2><p>Annual fair market value for Form 5498, Roth conversion values, and custodian-ready schedules for positions no market feed can price.</p></div>
      <div class="ph-card"><h2><a href="/about-appraiser/">The appraiser and the method</a></h2><p>Credentials, the price evidence hierarchy, the record-keeping rule, and a redacted fifteen-page sample qualified appraisal you can read before engaging the firm.</p></div>
    </div>
  </section>

  <section class="ph-sec">
    <h2>Guides by filing question</h2>
    <div class="ph-grid">
      <div class="ph-card"><h2><a href="/form-8283-crypto-appraisal/">Crypto appraisal for IRS Form 8283</a></h2><p>A qualified appraisal is required for a charitable donation of digital assets claimed above $5,000. QDAV signs the Section B Part IV declaration.</p></div>
      <div class="ph-card"><h2><a href="/date-of-death-bitcoin-valuation/">Date-of-death Bitcoin valuation</a></h2><p>Fair market value at the date of death for Form 706 and the stepped-up basis under IRC &sect; 1014, or the alternate valuation date under IRC &sect; 2032.</p></div>
      <div class="ph-card"><h2><a href="/self-directed-ira-crypto-valuation/">Self-directed IRA year-end valuation</a></h2><p>December 31 fair market value for Form 5498, plus a separate value at any Roth conversion or in-kind distribution date.</p></div>
      <div class="ph-card"><h2><a href="/divorce-crypto-valuation/">Divorce crypto valuation</a></h2><p>Date-specific, litigation-ready USPAP valuations for family law counsel, with wallet and exchange analysis documented for the record.</p></div>
      <div class="ph-card"><h2><a href="/estate-crypto-appraisal/">Estate and trust crypto appraisal</a></h2><p>Probate, trust administration, and fiduciary accounting values at the date of death, of distribution, or of the alternate valuation election.</p></div>
      <div class="ph-card"><h2><a href="/cp2000-crypto-valuation/">CP2000 crypto valuation</a></h2><p>Where an IRS notice turns on value: an independent value opinion for illiquid tokens, historical pricing, or charitable substantiation.</p></div>
      <div class="ph-card"><h2><a href="/amended-return-crypto-valuation/">Amended return crypto valuation</a></h2><p>When a Form 1040-X changes a digital asset value, a defensible fair market value as of the original date.</p></div>
      <div class="ph-card"><h2><a href="/blog/">Published analysis</a></h2><p>Statutes, forms, and valuation questions that decide an appraisal, written for the adviser who has to defend the number.</p></div>
    </div>
  </section>

  <section class="ph-sec">
    <h2>How a QDAV valuation is built</h2>
    <p>Every report rests on the same four steps. First, the property is identified by network and contract address, not by ticker. Second, custody and quantity are verified from public ledger data at a bounded block height using two independent sources. Third, the unit value is developed from the primary active marketplace with volume-weighted closes, then tested against the cross-venue range for dispersion. Fourth, any discount for size, lockup, or transfer restriction is documented as a decision, supported by evidence rather than assumed as a percentage.</p>
    <ul>
      <li>The valuation date, standard of value, and intended users are stated once, in writing, in the engagement letter and the report.</li>
      <li>Price evidence is ranked: executed trades, then binding quotes, then third-party venue data, each with a timestamp.</li>
      <li>The workfile, including market snapshots and the evidence relied on, is retained for five years under the USPAP Record Keeping Rule.</li>
    </ul>
  </section>

  <section class="ph-sec ph-faq">
    <h2>Frequently asked questions</h2>
    <h3>When is an IRS Form 8283 qualified appraisal required for cryptocurrency donations?</h3>
    <p>Under Internal Revenue Code Section 170(f)(11) and Treas. Reg. &sect; 1.170A-17, any charitable deduction for cryptocurrency, NFTs, or digital assets exceeding $5,000 requires a formal Qualified Appraisal prepared and signed by an independent Qualified Appraiser, along with Form 8283 Section B.</p>
    <h3>Can exchange prices or crypto tax software replace an IRS qualified appraisal?</h3>
    <p>No. In IRS Chief Counsel Advice (CCA 202302012), the IRS ruled that exchange price tickers (such as Coinbase or CoinMarketCap) or automated tax software reports do not satisfy the statutory qualified appraisal requirement for non-cash donations over $5,000.</p>
    <h3>Who qualifies as an IRS Qualified Appraiser for digital assets?</h3>
    <p>An IRS Qualified Appraiser must meet statutory education and experience requirements under Treas. Reg. &sect; 1.170A-17, hold verifiable credentials in appraisal practice, strictly adhere to USPAP (Uniform Standards of Professional Appraisal Practice), and maintain complete independence from the donor and recipient charity.</p>
    <h3>Why is an appraisal necessary for cryptocurrency in a Self-Directed IRA (SDIRA)?</h3>
    <p>SDIRA custodians require an independent annual Fair Market Value (FMV) appraisal to report asset values to the IRS on Form 5498, verify account solvency, and calculate Required Minimum Distributions (RMDs).</p>
  </section>

  <p class="ph-foot">${esc(CFG.phoneDisplay)} &middot; <a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a> &middot; ${esc(CFG.address.city)}, ${esc(CFG.address.region)} &middot; <a href="/about-appraiser/">Justin Gramke, MBA, CAMS</a>, qualified appraiser under Treas. Reg. &sect; 1.170A-17, all fifty states &middot; <a href="/privacy/">Privacy Policy</a> &middot; <a href="/terms/">Terms of Service</a></p>
</div>`.trim();

const HOME_CSS = `
<style id="prerender-home-style">
#prerender-home{position:absolute;inset:0;background:#fff;color:#202124;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;padding:56px 22px;overflow:auto;z-index:0}
#prerender-home .ph-hero{max-width:980px;margin:0 auto 34px}
#prerender-home .ph-kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#1a73e8;font-weight:800;margin:0 0 12px}
#prerender-home h1{font-size:40px;line-height:1.1;letter-spacing:-.025em;margin:0 0 14px;font-weight:900;max-width:24ch}
#prerender-home .ph-lede{font-size:18.5px;line-height:1.6;color:#3c4043;max-width:42em;margin:0 0 20px}
#prerender-home .ph-btn{display:inline-block;background:#1a73e8;color:#fff;font-weight:700;padding:12px 20px;border-radius:8px;text-decoration:none}
#prerender-home .ph-link{margin-left:16px;color:#1a73e8;font-weight:600;text-decoration:none}
#prerender-home .ph-grid{max-width:980px;margin:0 auto 18px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
#prerender-home .ph-card{border:1px solid #e3e6ea;border-radius:12px;padding:18px 20px}
#prerender-home .ph-card h2{font-size:18px;margin:0 0 8px;font-weight:800}
#prerender-home .ph-card h2 a{color:#202124;text-decoration:none}
#prerender-home .ph-card p{margin:0;font-size:15px;line-height:1.55;color:#3c4043}
#prerender-home .ph-cta{margin:0 0 12px}
#prerender-home .ph-more{margin:0 0 18px}
#prerender-home .ph-more .ph-link:first-child{margin-left:0}
#prerender-home .ph-foot{max-width:980px;margin:26px auto 0;font-size:13.5px;color:#5f6368}
#prerender-home .ph-sec{max-width:980px;margin:0 auto 30px}
#prerender-home .ph-sec>h2{font-size:22px;font-weight:850;margin:0 0 10px;letter-spacing:-.01em}
#prerender-home .ph-sec>p{font-size:15.5px;line-height:1.6;color:#3c4043;margin:0 0 12px}
#prerender-home .ph-sec ul{margin:0;padding-left:20px;color:#3c4043;font-size:15px;line-height:1.55}
#prerender-home .ph-sec li{margin-bottom:6px}
#prerender-home .ph-faq h3{font-size:16px;font-weight:800;margin:18px 0 4px}
#prerender-home .ph-faq p{font-size:15px;line-height:1.55;color:#3c4043;margin:0}
#prerender-home a{color:#1a73e8}
@media(max-width:800px){#prerender-home h1{font-size:30px}#prerender-home .ph-grid{grid-template-columns:1fr}}
</style>`;

function injectHome() {
  const idxPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(idxPath, 'utf8');

  // single source of truth for the GA4 id
  html = html.replace(/id=G-[A-Z0-9]{6,}/g, `id=${CFG.ga4Id}`);
  html = html.replace(/window\.GA_MEASUREMENT_ID \|\| 'G-[A-Z0-9]{6,}'/g, `window.GA_MEASUREMENT_ID || '${CFG.ga4Id}'`);

  // RSS autodiscovery + prerender style, once
  if (!html.includes('rel="alternate" type="application/rss+xml"')) {
    html = html.replace(
      '<link rel="canonical" href="https://qdav.mba/" />',
      `<link rel="canonical" href="https://qdav.mba/" />\n    <link rel="alternate" type="application/rss+xml" title="${CFG.feedTitle}" href="${BASE}${CFG.feedPath}" />`
    );
  }
  if (html.includes('prerender-home-style')) {
    html = html.replace(/<style id="prerender-home-style">[\s\S]*?<\/style>/, HOME_CSS.trim());
  } else {
    html = html.replace('</head>', `${HOME_CSS}\n  </head>`);
  }

  // replace the #root contents with fresh semantic markup
  const start = '<!--PRERENDER:START-->';
  const end = '<!--PRERENDER:END-->';
  const block = `${start}\n${HOME_MARKUP}\n${end}`;
  if (html.includes(start)) {
    html = html.replace(new RegExp(`${start}[\\s\\S]*?${end}`), block);
  } else {
    html = html.replace('<div id="root"></div>', `<div id="root">${block}</div>`);
  }
  fs.writeFileSync(idxPath, html);
}

function robots() {
  const p = path.join(PUB, 'robots.txt');
  let t = fs.readFileSync(p, 'utf8');
  if (!t.includes('feed.xml')) {
    t = t.replace(
      '# LLMs.txt Open Standard for AI Agent Discovery:',
      `# RSS feed:\n# ${BASE}${CFG.feedPath}\n\n# LLMs.txt Open Standard for AI Agent Discovery:`
    );
  }
  fs.writeFileSync(p, t);
}

/* -------------------------------------------------------------------- main */
/**
 * The raw post files (final.md, *.json) are served as-is from /blog/<slug>/,
 * so the private street address and ZIP are removed from them in place before
 * anything else reads them. A new post that carries the address is cleaned here.
 */
function scrubRawBlogFiles() {
  let changed = 0;
  for (const slug of fs.readdirSync(BLOG)) {
    const dir = path.join(BLOG, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const name of fs.readdirSync(dir)) {
      if (!/\.(md|json)$/i.test(name)) continue;
      const file = path.join(dir, name);
      const before = fs.readFileSync(file, 'utf8');
      const after = scrubPrivateAddress(before);
      if (after !== before) {
        fs.writeFileSync(file, after);
        changed++;
      }
    }
  }
  if (changed) log(`removed private street address / ZIP from ${changed} raw blog files`);
}

function main() {
  scrubRawBlogFiles();
  const posts = loadPosts();
  if (!posts.length) {
    console.error('[prerender] no posts found - aborting');
    process.exit(1);
  }

  // posts
  for (const post of posts) {
    const related = relatedFor(post, posts, 2);
    writeOut(path.join('blog', post.slug, 'index.html'), postPage(post, related));
  }

  // index + persona pages
  writeOut(path.join('blog', 'index.html'), blogIndex(posts));
  writeOut(path.join('for-cpas', 'index.html'), staticPage(forCpas));
  writeOut(path.join('for-attorneys', 'index.html'), staticPage(forAttorneys));
  writeOut(path.join('sdira-valuations', 'index.html'), staticPage(sdiraValuations));
  writeOut(
    path.join('about-appraiser', 'index.html'),
    staticPage(aboutAppraiser, [aboutAppraiser.person])
  );
  for (const page of buyerPages) {
    writeOut(path.join(page.path.replace(/^\/|\/$/g, ''), 'index.html'), staticPage(page));
  }
  writeOut('privacy/index.html', legalPage(privacyPage));
  writeOut('terms/index.html', legalPage(termsPage));

  // feeds and discovery files
  writeOut('sitemap.xml', sitemap(posts));
  writeOut('feed.xml', feed(posts));
  writeOut('llms.txt', llmsTxt(posts));
  robots();
  injectHome();

  log(`${posts.length} post pages`);
  log('indexes: /blog/ + 4 service pages + 7 buyer-query pages + /privacy/ + /terms/');
  log('sitemap.xml, feed.xml, llms.txt, robots.txt, index.html updated');
  const pillars = {};
  for (const p of posts) pillars[p.pillar.label] = (pillars[p.pillar.label] || 0) + 1;
  log('pillar distribution:', JSON.stringify(pillars));
}

main();
