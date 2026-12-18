// /about-appraiser/ — the E-E-A-T authority page. Two jobs: prove the human
// behind the signature, and hand the reader the sample deliverable.
import { CFG, BASE } from './site.mjs';
import { faqHtml, ctaBand, ext } from './pages.mjs';

const faq = [
  {
    q: 'What makes an appraiser &ldquo;qualified&rdquo; for a digital asset appraisal?',
    a: `<p>` + ext('https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFRcc67ec453a5e514/section-1.170A-17', 'Treas. Reg. § 1.170A-17') + ` requires education and experience in valuing the property type, independence from the transaction, and a fee that does not depend on the value concluded. In practice that means USPAP personal property training, a working method for pricing blockchain assets, and no financial stake in the number.</p>`,
  },
  {
    q: 'Do you cover all fifty states?',
    a: `<p>Yes. Engagements are accepted nationwide. Records are exchanged electronically and verification is performed from public ledger data, so the client&rsquo;s location changes the engagement letter, not the method.</p>`,
  },
  {
    q: 'Will you ever ask for a private key or exchange login?',
    a: `<p>No. Verification uses public ledger data, read-only statements, and signed representations. Any party requesting a private key or seed phrase in the course of an appraisal should be treated as fraudulent.</p>`,
  },
  {
    q: 'How does the firm stay independent?',
    a: `<p>QDAV sells valuations only. The firm does not trade digital assets, does not execute transactions for clients, does not custody client property, receives no referral compensation from exchanges or custodians, and does not prepare tax returns. Fees are fixed in advance and are never contingent on the value reached.</p>`,
  },
  {
    q: 'Can I see a completed report before engaging?',
    a: `<p>Yes. A redacted fifteen-page sample is published on this page. It shows the structure, the market approach, the reconciliation, and the Form 8283 fields, with the parties and identifying details removed.</p>`,
  },
];

export const aboutAppraiser = {
  path: '/about-appraiser/',
  activePath: '/about-appraiser/',
  title: 'IRS Qualified Crypto Appraiser | Justin Gramke, MBA, CAMS',
  description:
    'MBA, CAMS, IRS qualified appraiser for Bitcoin and digital assets in all 50 states. Credentials, valuation method, and a redacted sample report.',
  h1: 'Justin Gramke, MBA, CAMS',
  kicker: 'The appraiser of record',
  lede:
    'Every QDAV report is signed by one appraiser who is accountable for the number in it. This page is the credential file behind that signature, the method the signature certifies, and a redacted report you can read before engaging the firm.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">The appraiser of record</p>
  <h1>Justin Gramke, MBA, CAMS</h1>
  <p class="lede">Every QDAV report is signed by one appraiser who is accountable for the number in it. This page is the credential file behind that signature, the method the signature certifies, and a redacted report you can read before engaging the firm.</p>
  <p class="meta">IRS Qualified Appraiser &middot; all 50 states &middot; ${CFG.phoneDisplay}</p>
</div></section>

<article><div class="prose">
  <h2>Credentials</h2>
  <div class="cred-grid">
    <div class="cred"><strong>MBA, University of Michigan</strong><span>Graduate business training in finance, accounting, and valuation theory.</span></div>
    <div class="cred"><strong>CAMS &mdash; Certified Anti-Money Laundering Specialist</strong><span>ACAMS certification; source-of-funds and transaction-pattern literacy that a valuation of private holdings depends on.</span></div>
    <div class="cred"><strong>15-Hour Personal Property USPAP</strong><span>The ` + ext('https://appraisalfoundation.org/', 'Appraisal Foundation') + `&rsquo;s personal property standards course, the training behind Standards 7 and 8 compliance.</span></div>
    <div class="cred"><strong>Certified Cryptocurrency Auditor</strong><span>Ledger forensics: custody verification, transaction tracing, and balance reconstruction at a bounded block height.</span></div>
    <div class="cred"><strong>IRS Qualified Appraiser</strong><span>Engaged as the qualified appraiser for Form 8283 Section B and Form 706/709 matters, in all fifty states.</span></div>
    <div class="cred"><strong>Practice discipline</strong><span>Valuations only. No trading, no custody, no referral fees, no return preparation, no contingent fees.</span></div>
  </div>

  <h2>Why this particular combination</h2>
  <p>Most appraisers come to digital assets from one side or the other. A personal property appraiser has the standards training and no ledger fluency. A crypto practitioner has the ledger fluency and no appraisal discipline. The gap between those two is where a report gets thin: a beautifully formatted appraisal that cannot prove what the wallet held, or a correct on-chain analysis with no defensible method statement behind the number.</p>
  <p>The USPAP training supplies the discipline — scope of work, approach selection, disclosure of assumptions, workfile retention. The audit and AML background supplies the evidence handling: what to verify, what to distrust, and how to document a reconstruction when records are incomplete. The valuation training supplies the part that is hardest to fake, which is knowing when a number is not supported by its own evidence.</p>

  <h2>Coverage</h2>
  <p>Engagements are accepted in all fifty states. Records move electronically and verification runs against public ledger data, so distance changes nothing about the evidence. Reports are delivered as signed PDFs with a register number, and the underlying workfile is retained under the ` + ext('https://appraisalfoundation.org/', 'USPAP Record Keeping Rule') + `.</p>

  <h2>The method, in brief</h2>
  <ol>
    <li><strong>Identify the property and the interest.</strong> Quantity, network, token standard, contract address, custody, and any restriction.</li>
    <li><strong>Verify custody from the ledger.</strong> Balances and transfers read at a bounded block height from two independent sources, archived with retrieval timestamps.</li>
    <li><strong>Select the approach.</strong> Market approach where an active market exists; documented reasoning where it does not. Income and cost approaches are considered and dismissed on the record rather than skipped.</li>
    <li><strong>Build the unit value from the primary marketplace.</strong> Volume-weighted closes from qualified venues, median adopted, cross-venue range tested for dispersion.</li>
    <li><strong>Decide the discounts explicitly.</strong> Position size against daily volume, transfer restrictions, and market depth, with the conclusion stated either way.</li>
    <li><strong>Reconcile and sign.</strong> One opinion of value, rounded once, with the assumptions it depends on named.</li>
  </ol>
  <p><a href="/blog/">The published guides</a> go deeper on each step, including the price evidence hierarchy and the valuation-date problem.</p>

  <h2>Read the deliverable before you retain the firm</h2>
  <p>A redacted fifteen-page sample of a completed qualified appraisal is published here. It documents a constructed case — 12.00000000 ETH and 9,000.000000 USDC contributed to a 501(c)(3), valued at $45,000.00 as of September 15, 2026 — with the parties, wallet addresses, and identifying details removed and the market data constructed.</p>

  <div class="grid-2">
    <div class="service-card" style="padding:0;overflow:hidden">
      <a href="QDAV-Sample-USPAP-Crypto-Appraisal.pdf"><img src="sample-cover.jpg" alt="Cover page of a redacted QDAV qualified appraisal of digital assets, showing the date of value and the opinion of value" width="1000" height="1294" style="margin:0;border-radius:0;display:block"></a>
      <div style="padding:16px 18px">
        <p style="margin:0 0 8px"><strong>Sample qualified appraisal</strong><br><span style="font-size:14px;color:#5f6368">15 pages &middot; 287 KB &middot; redacted</span></p>
        <a href="QDAV-Sample-USPAP-Crypto-Appraisal.pdf"><strong>Download the redacted sample qualified appraisal (PDF, 15 pages)</strong></a>
      </div>
    </div>
    <div>
      <p style="margin-top:0">What the sample contains:</p>
      <ul>
        <li>Engagement terms, intended use, and intended users</li>
        <li>Scope of work, including what was not done</li>
        <li>Property identification and on-chain custody verification</li>
        <li>The price evidence hierarchy and the market data table</li>
        <li>Liquidity analysis and the discount decision</li>
        <li>Form 8283 Section B fields and the appraiser declaration</li>
        <li>Assumptions, limiting conditions, and signature block</li>
      </ul>
      <p><a href="/blog/2026-11-20-price-evidence-hierarchy-valuation-date-principal-market/">Read the methodology behind the price evidence hierarchy</a></p>
    </div>
  </div>

  <h2>Independence and fees</h2>
  <p>Fees are fixed in the engagement letter and are never contingent on the value concluded, on the deduction claimed, or on the outcome of any examination. The firm has no interest in the property appraised and no relationship with the donee or counterparty beyond the assignment. Where a conflict exists, the engagement is declined rather than disclosed after the fact.</p>

  <h2>Questions about credentials and method</h2>
  ${faqHtml(faq)}
</div></article>
${ctaBand('Engage the appraiser', 'Send the asset, the quantity, the date of value, and the intended use. You will have a fixed fee, a scope, and a delivery date the same business day.')}
`,
  faq,
  service: {
    name: 'Qualified digital asset appraisal',
    description:
      'USPAP Standards 7 and 8 appraisals of cryptocurrency, tokens, and NFTs for IRS Form 8283 charitable contributions, Form 706 and 709 estate and gift reporting, self-directed IRA valuations, and litigation support, accepted in all fifty states.',
  },
  person: {
    '@type': 'Person',
    '@id': `${BASE}/about-appraiser/#person`,
    name: 'Justin Gramke',
    givenName: 'Justin',
    familyName: 'Gramke',
    honorificSuffix: 'MBA, CAMS',
    jobTitle: 'IRS Qualified Appraiser',
    description:
      'IRS qualified appraiser specializing in USPAP-compliant valuations of digital assets for charitable contributions, estates, self-directed retirement accounts, and litigation.',
    url: `${BASE}/about-appraiser/`,
    image: `${BASE}/banner.png`,
    worksFor: { '@id': `${BASE}/#organization` },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Michigan' },
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Master of Business Administration (MBA), University of Michigan' },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'CAMS — Certified Anti-Money Laundering Specialist (ACAMS)' },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certificate', name: '15-Hour Personal Property Uniform Standards of Professional Appraisal Practice (USPAP)' },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'Certified Cryptocurrency Auditor' },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: 'IRS Qualified Appraiser — engagements accepted in all 50 US states' },
    ],
    knowsAbout: [
      'USPAP Standards 7 and 8 personal property appraisal',
      'Treas. Reg. 1.170A-17 qualified appraisals',
      'IRS Form 8283 Section B charitable contributions',
      'IRS Form 706 date-of-death valuation',
      'Self-directed IRA fair market value reporting',
      'Blockchain custody verification and transaction forensics',
      'Fair market value determination for illiquid digital assets',
    ],
    areaServed: { '@type': 'Country', name: 'United States' },
  },
};
