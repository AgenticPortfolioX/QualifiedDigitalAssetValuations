// Shared template pieces for the prerendered static pages.
// Every page is self-contained HTML: inline CSS, inline JSON-LD, no JS required
// to read the content. Scripts at the end are progressive enhancement only.
import fs from 'node:fs';
import path from 'node:path';

const CONFIG_PATH = path.join(process.cwd(), 'src', 'data', 'site-config.json');
export const CFG = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
export const BASE = CFG.baseUrl;

export function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const NAV = [
  { href: '/for-cpas/', label: 'For CPAs' },
  { href: '/for-attorneys/', label: 'For Attorneys' },
  { href: '/sdira-valuations/', label: 'SDIRA Valuations' },
  { href: '/about-appraiser/', label: 'The Appraiser' },
  { href: '/blog/', label: 'Insights' },
];

export const CSS = `
:root{
  --ink:#202124; --muted:#5f6368; --line:#e3e6ea; --paper:#fff; --wash:#f6f8fa;
  --blue:#1a73e8; --blue-dark:#1457b8; --yellow:#fbbc04;
  --measure:44rem;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  font-size:17px;line-height:1.62;-webkit-font-smoothing:antialiased}
img{max-width:100%;height:auto}
a{color:var(--blue);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.narrow{max-width:var(--measure);margin:0 auto;padding:0 22px}
.skip{position:absolute;left:-9999px}
.skip:focus{left:12px;top:12px;background:#fff;padding:10px 14px;border:1px solid var(--line);z-index:99}

/* header */
.site-header{border-bottom:1px solid var(--line);background:#fff;position:sticky;top:0;z-index:20}
.site-header .wrap{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:66px;flex-wrap:wrap;padding-top:8px;padding-bottom:8px}
.brand{display:flex;align-items:baseline;gap:9px;text-decoration:none}
.brand .mark{color:var(--blue);font-weight:900;letter-spacing:.16em;font-size:12px;text-transform:uppercase}
.brand .name{color:var(--ink);font-weight:800;font-size:15px;letter-spacing:-.01em}
.site-nav{display:flex;gap:22px;flex-wrap:wrap;align-items:center;font-size:14px;font-weight:600}
.site-nav a{color:var(--muted)}
.site-nav a:hover,.site-nav a[aria-current]{color:var(--ink);text-decoration:none}
.site-nav a.cta{background:var(--blue);color:#fff;padding:8px 15px;border-radius:7px}
.site-nav a.cta:hover{background:var(--blue-dark);color:#fff}

/* hero */
.hero{padding:54px 0 40px;border-bottom:1px solid var(--line)}
.kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--blue);font-weight:800;margin:0 0 14px}
h1{font-size:41px;line-height:1.1;letter-spacing:-.025em;margin:0 0 16px;font-weight:900;max-width:26ch}
.hero .lede{font-size:19.5px;color:#3c4043;max-width:40em;margin:0 0 8px}
.hero .meta{font-size:14px;color:var(--muted);margin-top:18px}
.hero .meta a{color:var(--muted);text-decoration:underline;text-decoration-color:var(--line)}

/* article */
article{padding:38px 0 20px}
.article-head{padding:44px 0 22px;border-bottom:1px solid var(--line);margin-bottom:30px}
.article-head h1{font-size:37px;max-width:34ch}
.article-meta{font-size:14px;color:var(--muted);margin:0}
.article-meta .pillar{display:inline-block;background:var(--wash);border:1px solid var(--line);border-radius:99px;padding:3px 10px;margin-right:10px;font-weight:600;color:#3c4043}
.prose{max-width:var(--measure);margin:0 auto}
.prose h2{font-size:26px;line-height:1.24;letter-spacing:-.015em;margin:38px 0 12px;font-weight:850}
.prose h3{font-size:20px;line-height:1.3;margin:28px 0 10px;font-weight:800}
.prose h4{font-size:17px;margin:22px 0 8px;font-weight:800}
.prose p{margin:0 0 17px}
.prose ul,.prose ol{margin:0 0 18px;padding-left:22px}
.prose li{margin-bottom:8px}
.prose blockquote{margin:22px 0;padding:4px 0 4px 18px;border-left:3px solid var(--blue);color:#3c4043;font-style:italic}
.prose table{width:100%;border-collapse:collapse;margin:20px 0 22px;font-size:14.5px;display:block;overflow-x:auto}
.prose th{background:#202124;color:#fff;text-align:left;padding:9px 11px;font-size:12.5px;letter-spacing:.05em;text-transform:uppercase}
.prose td{border-bottom:1px solid var(--line);padding:9px 11px;vertical-align:top}
.prose tr:nth-child(even) td{background:var(--wash)}
.prose code{background:var(--wash);padding:1px 5px;border-radius:4px;font-size:.92em}
.prose img{margin:20px 0;border-radius:8px}
.post-figure{margin:0 0 30px;padding:0}
.post-figure img{display:block;width:100%;height:auto;margin:0;border-radius:10px;border:1px solid var(--line);background:var(--wash)}
.post-figure figcaption{margin-top:8px;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:700}
.prose hr{border:none;border-top:1px solid var(--line);margin:30px 0}

/* blocks */
.cta-band{background:#0b0d10;color:#fff;padding:34px 0;margin:44px 0 0}
.cta-band h2{color:#fff;font-size:25px;margin:0 0 8px;font-weight:850}
.cta-band p{color:#b9c2cd;margin:0 0 18px;max-width:44em}
.btn{display:inline-block;background:var(--blue);color:#fff;font-weight:700;padding:13px 21px;border-radius:8px;font-size:15.5px}
.btn:hover{background:var(--blue-dark);text-decoration:none;color:#fff}
.btn.ghost{background:transparent;border:1px solid #3a4654;color:#fff}
.btn.ghost:hover{background:#fff;color:#0b0d10}
.btn-row{display:flex;gap:11px;flex-wrap:wrap}

.related{border-top:1px solid var(--line);margin-top:44px;padding-top:26px}
.related h2{font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:800;margin:0 0 16px}
.related ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.related li{margin:0}
.related a{font-weight:700;color:var(--ink);font-size:16.5px;line-height:1.35;display:block}
.related a:hover{color:var(--blue);text-decoration:none}
.related span{display:block;font-size:13.5px;color:var(--muted);margin-top:5px}

.service-card{border:1px solid var(--line);border-radius:12px;padding:22px;background:#fff}
.service-card h3{margin:0 0 8px;font-size:19px;font-weight:800}
.service-card p{margin:0 0 12px;color:#3c4043;font-size:15.5px}
.service-card a{font-weight:700;font-size:14.5px}

.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:24px 0}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:24px 0}

.faq{margin:14px 0 0}
.faq details{border-bottom:1px solid var(--line);padding:14px 0}
.faq summary{font-weight:750;font-size:17px;cursor:pointer;list-style:none}
.faq summary::-webkit-details-marker{display:none}
.faq summary::before{content:"+";color:var(--blue);font-weight:900;margin-right:10px}
.faq details[open] summary::before{content:"–"}
.faq .a{margin:10px 0 0 22px;color:#3c4043}

.cred-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:26px 0}
.cred{border:1px solid var(--line);border-radius:10px;padding:16px 18px;background:var(--wash)}
.cred strong{display:block;font-size:15.5px}
.cred span{font-size:13.5px;color:var(--muted)}

.callout{border-left:3px solid var(--blue);background:var(--wash);padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0}
.callout p:last-child{margin-bottom:0}

.post-list{list-style:none;padding:0;margin:28px 0}
.post-list li{border-bottom:1px solid var(--line);padding:20px 0}
.post-list a{font-size:20px;font-weight:800;color:var(--ink);line-height:1.3;display:block;letter-spacing:-.01em}
.post-list a:hover{color:var(--blue);text-decoration:none}
.post-list p{margin:8px 0 0;color:#3c4043;font-size:15.5px}
.post-list .d{font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.09em;font-weight:700;margin-top:6px}

/* footer */
footer.site{border-top:1px solid var(--line);padding:38px 0 48px;font-size:14px;color:var(--muted);margin-top:60px}
footer.site .cols{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:28px;margin-bottom:26px}
footer.site a{color:#3c4043}
footer.site h3{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:var(--ink);margin:0 0 10px}
footer.site ul{list-style:none;padding:0;margin:0}
footer.site li{margin-bottom:7px}
footer.site .legal{border-top:1px solid var(--line);padding-top:18px;font-size:12.8px;line-height:1.6;max-width:70em}

@media(max-width:820px){
  h1{font-size:31px}
  .article-head h1{font-size:28px}
  .hero .lede{font-size:18px}
  .grid-2,.grid-3,.cred-grid,footer.site .cols,.related ul{grid-template-columns:1fr}
  .site-nav{gap:14px;font-size:13px}
}
`;

/**
 * The business is online and its street address is a private residence, so no
 * street line or ZIP code is ever published on the site (business profiles such
 * as Bing Places carry the full address). City and state stay.
 *   PRIVATE_ADDRESS_TEXT  "<number> <Name> <Cir|St|...>" before the city, plus the ZIP after "<city>, MI"
 *   PRIVATE_ADDRESS_KEYS  schema.org keys that carry the street or ZIP
 * Enforced on every deploy by scripts/seo-audit.mjs check 8.
 */
const CITY = String(CFG.address?.city || 'Auburn Hills').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const STREET_BEFORE_CITY = new RegExp(
  String.raw`\b\d{1,6}\s+(?:[A-Z][A-Za-z]+\s+){1,3}(?:Cir(?:cle)?|St(?:reet)?|Ave(?:nue)?|R(?:oa)?d|Dr(?:ive)?|Lane|Ln|Ct|Court|Blvd|Way|Pl(?:ace)?|Pkwy)\.?\s*(?:,|\||<br\s*\/?>)?\s*(?=${CITY})`,
  'g'
);
const ZIP_AFTER_STATE = new RegExp(String.raw`(${CITY},?\s*(?:MI|Michigan))\s+\d{5}(?:-\d{4})?`, 'g');
export const PRIVATE_ADDRESS_KEYS = ['streetAddress', 'postalCode'];

const KEY = String.raw`"(?:${PRIVATE_ADDRESS_KEYS.join('|')})"\s*:\s*"[^"]*"`;

export function scrubPrivateAddress(text) {
  return String(text)
    .replace(STREET_BEFORE_CITY, '')
    .replace(ZIP_AFTER_STATE, '$1')
    .replace(new RegExp(String.raw`\s*${KEY}\s*,`, 'g'), '') // key followed by another key
    .replace(new RegExp(String.raw`,\s*${KEY}`, 'g'), '') //    last key in its object
    .replace(new RegExp(String.raw`\s*${KEY}`, 'g'), ''); //     only key in its object
}

/** Booking URL from site-config.json. Empty string until a real https URL is set. */
export function bookingUrl() {
  const u = String(CFG.bookingUrl || '').trim();
  return /^https:\/\//.test(u) ? u : '';
}

export function bookingAnchor(label = 'Book a 15-minute consult') {
  const u = bookingUrl();
  return u ? `<a href="${u}" rel="noopener" target="_blank" onclick="gtag('event','booking_click',{'method':'cal_com','url':'${u}'})">${label}</a>` : '';
}

export function gaLoader(ga4Id) {
  return `<script>
(function(){
  if (window.__QD_REDIRECTING) return; /* legacy hash redirect in progress: let the target page count the view */
  var id = ${JSON.stringify(ga4Id || '')};
  if (!/^G-[A-Z0-9]{6,}$/.test(id)) return; /* no valid Measurement ID: no tag loaded */
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
  gtag('js', new Date()); gtag('config', id);
})();
</script>`;
}

/**
 * Retired #hash addresses. Runs first in <head> so a bookmarked /#quote,
 * /#privacy or /#terms lands on the real page. Sets a flag that suppresses the
 * GA4 page_view on this hop so the destination counts exactly one view.
 */
export const LEGACY_HASH_SCRIPT = `<script>window.__QD_REDIRECTING=false;(function(){
  var map={quote:'/quote/',privacy:'/privacy/',terms:'/terms/',scope:'/services/',compliance:'/compliance-hub/',confirmation:'/confirmation/',blog:'/blog/',about:'/about-appraiser/'};
  function go(){
    var hash=String(location.hash||'');
    var h=hash.replace('#','');
    if(h.charAt(0)==='/') h=h.slice(1);
    h=h.split('/')[0].split('?')[0].toLowerCase();
    if(map[h]){window.__QD_REDIRECTING=true;location.replace(map[h]);return;}
    if(hash.toLowerCase().indexOf('#blog-post/')===0){
      var slug=hash.slice(11).split('#')[0].split('?')[0];
      if(slug){window.__QD_REDIRECTING=true;location.replace('/blog/'+slug+'/');}
    }
  }
  go();
  window.addEventListener('hashchange', go);
})();</script>`;

/** Vanilla chat assistant (public/chat.js). Deferred: it never blocks rendering. */
export const CHAT_SCRIPT = '<script src="/chat.js" defer></script>';

export function header(activePath) {
  const links = NAV.map(
    (n) =>
      `<a href="${n.href}"${n.href === activePath ? ' aria-current="page"' : ''}>${n.label}</a>`
  ).join('');
  return `<header class="site-header"><div class="wrap">
  <a class="brand" href="/"><span class="mark">QDAV</span><span class="name">${esc(CFG.brand)}</span></a>
  <nav class="site-nav" aria-label="Primary">${links}${bookingAnchor('Book a call')}<a class="cta" href="/quote/">Request a quote</a></nav>
</div></header>`;
}

export function footer() {
  return `<footer class="site">
  <div class="wrap">
    <div class="cols">
      <div>
        <h3>${esc(CFG.brand)}</h3>
        <p style="margin:0">Qualified appraisals of digital assets for charitable contributions, estates, self-directed retirement accounts, and litigation support. A DBA of ${esc(CFG.legalName)}.</p>
      </div>
      <div>
        <h3>Services</h3>
        <ul>
          <li><a href="/for-cpas/">For CPAs and tax preparers</a></li>
          <li><a href="/for-attorneys/">For estate and tax attorneys</a></li>
          <li><a href="/sdira-valuations/">SDIRA annual valuations</a></li>
          <li><a href="/about-appraiser/">The appraiser</a></li>
          <li><a href="/blog/">Insights</a></li>
        </ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li><a href="tel:${CFG.phoneE164}">${esc(CFG.phoneDisplay)}</a></li>
          <li><a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a></li>
          <li><a href="/quote/">the appraisal desk</a></li>
          <li>${esc(CFG.address.city)}, ${CFG.address.region} &middot; appraisals nationwide</li>
          ${bookingAnchor('Book a 15-minute consult') ? `<li>${bookingAnchor('Book a 15-minute consult')}</li>` : ''}
          <li><a href="/feed.xml">RSS feed</a></li>
        </ul>
      </div>
    </div>
    <p class="legal">${esc(CFG.brand)} provides valuation and appraisal services only, and does not provide legal, tax, or accounting advice. An opinion of value is issued under a signed engagement letter for the intended use and intended users identified in the report. Digital asset values change continuously; a valuation speaks only as of its stated date of value. &middot; <a href="/privacy/">Privacy Policy</a> &middot; <a href="/terms/">Terms of Service</a></p>
  </div>
</footer>`;
}

/**
 * Full static document.
 * opts: { title, description, canonical, robots, body, jsonLd (array|object),
 *         ogType, image, published, modified, activePath, noindex }
 */
export function document(opts) {
  const {
    title,
    description,
    canonical,
    body: bodyIn,
    jsonLd = [],
    ogType = 'website',
    image = `${BASE}/banner.png`,
    published,
    modified,
    activePath = '',
    noindex = false,
  } = opts;

  const ld = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter(Boolean)
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
    .join('\n');

  // Contact details are canonical from site-config everywhere in the output.
  // Legacy posts and their schema files are not a reliable source for NAP data.
  const reconcileContact = (s) =>
    scrubPrivateAddress(s)
      .replace(/\(?248\)?[\s.-]*955[\s-]?1491/g, CFG.phoneDisplay)
      .replace(/2489551491/g, CFG.phoneE164.replace('+1', ''))
      .replace(/appraisal@udav\.mba/gi, CFG.email);

  const body = reconcileContact(bodyIn);
  const finalLd = reconcileContact(ld);

  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
${LEGACY_HASH_SCRIPT}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="author" content="${esc(CFG.appraiser.honorific)}">
<link rel="alternate" type="application/rss+xml" title="${esc(CFG.feedTitle)}" href="${BASE}${CFG.feedPath}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(CFG.brand)}">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
${published ? `<meta property="article:published_time" content="${published}">\n` : ''}${modified ? `<meta property="article:modified_time" content="${modified}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<meta name="ga4-id" content="${esc(CFG.ga4Id || '')}">
<style>${CSS}</style>
${finalLd}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(activePath)}
${body}
${footer()}
${gaLoader(CFG.ga4Id)}
${CHAT_SCRIPT}
</body>
</html>`;
}

/** Hard SEO limits, measured on the HTML-escaped form because that is what ships. */
const escLen = (t) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').length;

export function clampTitle(s, max = 60) {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  if (escLen(t) <= max) return t;
  let cut = t;
  while (cut.length && escLen(cut) > max) cut = cut.slice(0, -1);
  const sp = cut.lastIndexOf(' ');
  return (sp > cut.length * 0.5 ? cut.slice(0, sp) : cut).replace(/[\s,;:|-]+$/, '');
}

export function clampDesc(s, max = 155) {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  if (escLen(t) <= max) return t;
  const stop = Math.max(t.lastIndexOf('. ', max), t.lastIndexOf('? ', max), t.lastIndexOf('! ', max));
  if (stop > max * 0.6) {
    const sentence = t.slice(0, stop + 1);
    if (escLen(sentence) <= max) return sentence;
  }
  let cut = t;
  while (cut.length && escLen(cut) > max - 1) cut = cut.slice(0, -1);
  const sp = cut.lastIndexOf(' ');
  return (sp > 0 ? cut.slice(0, sp) : cut).replace(/[\s,;:|-]+$/, '') + '\u2026';
}

/**
 * Author reference used by every Article node. It carries the @type and the
 * display name as well as the @id, so the author is a resolvable Person on the
 * Article itself and not merely a dangling pointer for parsers that do not
 * follow @id references. The canonical Person node stays at
 * /about-appraiser/#person.
 */
export function personRef() {
  return {
    '@type': 'Person',
    '@id': `${BASE}/about-appraiser/#person`,
    name: CFG.appraiser.honorific,
    url: `${BASE}/about-appraiser/`,
  };
}

export function personNode() {
  return {
    '@type': 'Person',
    '@id': `${BASE}/about-appraiser/#person`,
    name: CFG.appraiser.name,
    honorificSuffix: 'MBA, CAMS',
    jobTitle: CFG.appraiser.jobTitle,
    url: `${BASE}/about-appraiser/`,
    worksFor: orgRef(),
  };
}

/** Publisher reference: the firm publishes, the named appraiser authors. */
export function orgRef() {
  return {
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: CFG.brand,
    url: `${BASE}/`,
  };
}

export function orgNode() {
  // sameAs: owned social profiles plus live directory profile URLs once they go live
  // (site-config.json "sameAs", appended by ~/.hermes/scripts/qdav_sameas.py).
  const sameAs = Array.isArray(CFG.sameAs)
    ? CFG.sameAs.filter((u) => typeof u === 'string' && /^https:\/\//.test(u.trim())).map((u) => u.trim())
    : [];
  return {
    ...(sameAs.length ? { sameAs } : {}),
    '@type': ['Organization', 'ProfessionalService', 'FinancialService'],
    '@id': `${BASE}/#organization`,
    name: CFG.brand,
    alternateName: CFG.dba,
    legalName: CFG.legalName,
    url: `${BASE}/`,
    telephone: CFG.phoneE164,
    email: CFG.email,
    image: `${BASE}/banner.png`,
    logo: `${BASE}/banner.png`,
    priceRange: '$$$',
    address: {
      // City and state only: the business is online and the street address is
      // a private residence. Business profiles carry the full address.
      '@type': 'PostalAddress',
      addressLocality: CFG.address.city,
      addressRegion: CFG.address.region,
      addressCountry: CFG.address.country,
    },
    areaServed: { '@type': 'Country', name: 'United States' },
    knowsAbout: [
      'IRS Form 8283 noncash charitable contributions',
      'Treas. Reg. 1.170A-17 qualified appraiser standards',
      'Uniform Standards of Professional Appraisal Practice (USPAP)',
      'IRS Form 706 estate date-of-death valuation',
      'IRS Form 709 gift tax valuation',
      'Self-directed IRA annual fair market value (Form 5498)',
      'IRC Section 6695A appraiser penalties',
      'Form 1099-DA cost basis reporting',
    ],
    employee: { '@id': `${BASE}/about-appraiser/#person` },
  };
}

export function breadcrumb(trail) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${trail[trail.length - 1].url}#breadcrumb`,
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: t.url,
    })),
  };
}
