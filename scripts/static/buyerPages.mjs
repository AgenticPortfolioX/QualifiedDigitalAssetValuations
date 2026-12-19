// Five buyer-query landing pages. Each targets the exact query a CPA, attorney,
// or fiduciary types before a filing deadline. Copy approved by Justin Gramke
// 2026-12-14 with compliance edits: USPAP Standards 7 and 8, "qualified appraiser"
// phrasing (IRC 170(f)(11)(E) / Treas. Reg. 1.170A-17 on Form 8283), one turnaround
// standard (typically delivered in 48 to 72 hours after signed engagement letter and
// documents received) with rush available, Part III donor statement, CAMS on-chain flow
// analysis on the divorce page.
import { CFG } from './site.mjs';
import { faqHtml, ctaBand, ext } from './pages.mjs';

const SCOPE =
  '<p class="meta"><strong>Scope of engagement.</strong> QDAV provides independent fair market value opinions and appraisal reports only. QDAV does not provide legal, tax, or accounting advice, and nothing on this page is a substitute for the advice of your attorney or CPA. An appraisal is not a guarantee of any tax outcome or of acceptance by the IRS or any court. Every report is signed by Justin Gramke, MBA, CAMS, a qualified appraiser working in all 50 states.</p>';

const SCOPE_8283 =
  '<p class="meta"><strong>Scope of engagement.</strong> QDAV provides independent fair market value opinions and appraisal reports only. QDAV does not provide legal, tax, or accounting advice, and nothing on this page is a substitute for the advice of your attorney or CPA. An appraisal is not a guarantee of any tax outcome or of acceptance by the IRS. Every report is signed by Justin Gramke, MBA, CAMS, a qualified appraiser (IRC § 170(f)(11)(E); ' + ext('https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFRcc67ec453a5e514/section-1.170A-17', 'Treas. Reg. § 1.170A-17') + ') working in all 50 states.</p>';

const TURN = 'Fixed fee &middot; typically delivered in 48 to 72 hours after the signed engagement letter and documents are received &middot; rush available';

/* ------------------------------------------------------- Form 8283 */
const form8283Faq = [
  {
    q: 'Is a qualified appraisal required for a crypto donation under $5,000?',
    a: `<p>No. Below $5,000, Form 8283 Section A applies and a qualified appraisal is not required. Section B, and the qualified appraisal that supports it, begins above the $5,000 threshold.</p>`,
  },
  {
    q: 'What value is reported, and does the full value become a deduction?',
    a: `<p>The appraisal reports fair market value at the contribution date. Whether any part of that value is limited by basis or gain, or by the type of recipient, is a question for your CPA. QDAV provides the value opinion and takes no position on the resulting deduction.</p>`,
  },
  {
    q: 'Who signs what on Form 8283?',
    a: `<p>For Section B, four parts carry signatures or statements. Part I records the donated property. Part III is the donor statement. Part IV is the Declaration of Appraiser, signed by the qualified appraiser, and Part V is the Donee Acknowledgment, signed by the recipient organization. QDAV prepares the appraiser&rsquo;s portion as part of the appraisal package; the donor and the donee remain responsible for completing the rest.</p>`,
  },
  {
    q: 'The asset moved sharply between the donation and now. Does that matter?',
    a: `<p>No. The report is anchored to the contribution date and does not use later prices. A valuation on another date is a separate engagement.</p>`,
  },
];

export const form8283 = {
  path: '/form-8283-crypto-appraisal/',
  activePath: '/form-8283-crypto-appraisal/',
  title: 'Crypto Appraisal for IRS Form 8283 | Qualified Appraiser',
  description:
    'Qualified crypto appraisal for Form 8283 charitable donations over $5,000. USPAP Standards 7 and 8, Section B Part IV signed, all 50 states.',
  h1: 'Crypto Appraisal for IRS Form 8283',
  kicker: 'Charitable donations of digital assets',
  lede:
    'A qualified appraisal is required whenever a taxpayer claims a charitable deduction of more than $5,000 for donated cryptocurrency or other digital assets, and Form 8283 Section B is attached to the return. QDAV produces that appraisal and signs the Section B Part IV appraiser declaration.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Charitable donations of digital assets</p>
  <h1>Crypto Appraisal for IRS Form 8283</h1>
  <p class="lede">A qualified appraisal is required whenever a taxpayer claims a charitable deduction of more than $5,000 for donated cryptocurrency or other digital assets, and Form 8283 Section B is attached to the return. QDAV produces that appraisal and signs the Section B Part IV appraiser declaration.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>When a qualified appraisal is required</h2>
  <p>For a contribution of property with a claimed value above $5,000, no deduction is allowed unless the taxpayer obtains a qualified appraisal under ` + ext('https://www.law.cornell.edu/uscode/text/26/170', 'IRC § 170(f)(11)') + `. ` + ext('https://www.irs.gov/forms-pubs/about-form-8283', 'Form 8283') + ` Section B is attached to the return at that level, following the ` + ext('https://www.irs.gov/instructions/i8283', 'Form 8283 instructions') + `.</p>
  <p>For a claimed value above $500,000, the complete qualified appraisal report itself must also be attached to the return, under IRC § 170(f)(11)(D).</p>
  <p>` + ext('https://www.irs.gov/filing/digital-assets', 'Digital assets') + ` are treated as property for federal income tax purposes, so a donation of Bitcoin, tokens, or NFTs follows the qualified appraisal rules rather than the rules for cash.</p>

  <h2>What we deliver</h2>
  <ul>
    <li><strong>` + ext('https://appraisalfoundation.org/', 'USPAP-compliant (Standards 7 and 8)') + ` appraisal report</strong> covering every donated position.</li>
    <li><strong>Timestamped valuation methodology</strong> documenting the contribution date, the principal market selected, exchange pricing, and volume weighting.</li>
    <li><strong>Signed Form 8283 Section B Part IV declaration of appraiser</strong> as part of the report package.</li>
    <li><strong>Position-level schedule</strong> with quantities, cost or basis data where supplied, and fair market value at the contribution date.</li>
    <li><strong>Typically delivered in 48 to 72 hours after the signed engagement letter and documents are received</strong>, with rush turnaround available. All 50 states, handled remotely.</li>
  </ul>

  <h2>Valuation date and appraisal date</h2>
  <p>Two dates matter, and they are not the same date. The <strong>valuation date</strong> is the date the donation was completed and the property transferred. The <strong>appraisal date</strong> is the date the report is signed. Every calculation in the report is anchored to the contribution date.</p>

  <p class="meta">Related: <a href="/for-cpas/">For CPAs and tax preparers</a> &middot; <a href="/for-attorneys/">For estate and tax attorneys</a></p>

  <h2>Questions we are asked</h2>
  ${faqHtml(form8283Faq)}
  ${SCOPE_8283}
</div></article>
${ctaBand('Need the Form 8283 appraisal on a deadline?', 'Send the position, the date of contribution, and the recipient entity. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: form8283Faq,
  service: {
    name: 'Crypto appraisal for IRS Form 8283 charitable donations',
    description:
      'Qualified appraisal of donated digital assets over $5,000 under IRC 170(f)(11) and Treas. Reg. 1.170A-17, with Form 8283 Section B Part IV signed by a qualified appraiser.',
  },
};

/* --------------------------------------------- Date of death / 706 */
const dodFaq = [
  {
    q: 'What date is used if the executor elects alternate valuation?',
    a: `<p>Under IRC § 2032 the alternate date is generally six months after death, or the date property is distributed, sold, or exchanged within that window, whichever occurs first. The election is available only if it reduces both the gross estate and the estate tax. A different valuation date is a different engagement, and QDAV confirms the date in writing before work begins.</p>`,
  },
  {
    q: 'Which exchange price do you use when they disagree?',
    a: `<p>The report identifies the principal market and explains why, then shows the venue, the timestamp, and the weighting applied. Where no single market is defensible, the report presents the reconciliation rather than a single unsupported number.</p>`,
  },
  {
    q: 'How are staked, locked, or illiquid assets handled?',
    a: `<p>They are valued individually. Staked balances are valued with reference to the underlying position, and any lock-up, redemption delay, or marketability limitation is treated as a documented adjustment supported by evidence. Illiquidity is never applied as a blanket percentage.</p>`,
  },
  {
    q: 'Does the date-of-death value set my basis?',
    a: `<p>Generally, property acquired from a decedent takes a basis equal to its fair market value at the date of death, or the alternate valuation date if elected, under IRC § 1014. There are exceptions and interacting rules, and those are your CPA&rsquo;s and attorney&rsquo;s call. QDAV provides the value determination only.</p>`,
  },
];

export const dateOfDeath = {
  path: '/date-of-death-bitcoin-valuation/',
  activePath: '/date-of-death-bitcoin-valuation/',
  title: 'Date-of-Death Bitcoin Valuation | Form 706 & Basis',
  description:
    'USPAP date-of-death valuation of Bitcoin and crypto for Form 706 and Form 1041, with a timestamped exchange methodology across all 50 states.',
  h1: 'Date-of-Death Bitcoin and Cryptocurrency Valuation',
  kicker: 'Estates, Form 706, and stepped-up basis',
  lede:
    'When a decedent held Bitcoin or other digital assets, the estate reports their fair market value at the date of death on Form 706, and that same value generally becomes the beneficiaries&rsquo; basis under IRC § 1014. QDAV produces a USPAP appraisal of each position as of the statutory valuation date, with a methodology that fixes the price to that date and shows its work.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Estates, Form 706, and stepped-up basis</p>
  <h1>Date-of-Death Bitcoin and Cryptocurrency Valuation</h1>
  <p class="lede">When a decedent held Bitcoin or other digital assets, the estate reports their fair market value at the date of death on ` + ext('https://www.irs.gov/forms-pubs/about-form-706', 'Form 706') + `, and that same value generally becomes the beneficiaries&rsquo; basis under ` + ext('https://www.law.cornell.edu/uscode/text/26/1014', 'IRC § 1014') + `. QDAV produces a USPAP appraisal of each position as of the statutory valuation date, with a methodology that fixes the price to that date and shows its work.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>Why the exact date matters</h2>
  <p>Digital assets trade continuously and on many venues, so the same coin can show a different closing price on different exchanges on the same day. A report that simply cites &ldquo;the price on the date of death&rdquo; from one unnamed source invites an examiner&rsquo;s question and gives counsel nothing to defend with.</p>
  <p>QDAV documents the price source, the timestamp, and the reason that venue was treated as the principal market, then reconciles any exchange-to-exchange spread in the report itself.</p>

  <h2>What we deliver</h2>
  <ul>
    <li><strong>` + ext('https://appraisalfoundation.org/', 'USPAP-compliant (Standards 7 and 8)') + ` appraisal</strong> as of the date of death, or the alternate valuation date if the executor elects one under ` + ext('https://www.law.cornell.edu/uscode/text/26/2032', 'IRC § 2032') + `.</li>
    <li><strong>Timestamped price methodology:</strong> the principal market selected, the venues used, the time of the price, and the weighting applied across exchanges.</li>
    <li><strong>Position-level schedule</strong> covering exchange balances, self-custodied wallets, staking and locked balances, DeFi positions, and NFTs.</li>
    <li><strong>Treatment of illiquid and non-exchange-traded assets,</strong> including any discount supported by evidence rather than assumption.</li>
    <li><strong>Report formatted to support the Form 706 schedules</strong> and any ` + ext('https://www.irs.gov/forms-pubs/about-form-1041', 'Form 1041') + ` use by the estate. Typically delivered in 48 to 72 hours after the signed engagement letter and documents are received, rush available.</li>
  </ul>

  <p class="meta">Related: <a href="/for-attorneys/">For estate and tax attorneys</a> &middot; <a href="/estate-crypto-appraisal/">Estate and trust appraisals</a></p>

  <h2>Questions we are asked</h2>
  ${faqHtml(dodFaq)}
  ${SCOPE}
</div></article>
${ctaBand('Need a date-of-death valuation before the Form 706 is due?', 'Send the estate timeline, the approximate holdings, and the date of death. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: dodFaq,
  service: {
    name: 'Date-of-death cryptocurrency valuation for estates',
    description:
      'USPAP appraisal of Bitcoin and digital assets at date of death or alternate valuation date under IRC 2032, for Form 706 and stepped-up basis under IRC 1014.',
  },
};

/* ------------------------------------------------------- SDIRA */
const sdiraFaq = [
  {
    q: 'Why does the custodian need an appraisal at all?',
    a: `<p>Form 5498 reports the fair market value of the account as of December 31. Where the holdings have no reliable public price, the custodian cannot derive that figure itself, so it asks for a valuation it can report from. QDAV produces that opinion and the supporting schedule.</p>`,
  },
  {
    q: 'I converted mid-year. Which date gets valued?',
    a: `<p>The conversion date. A Roth conversion is measured on the value of the assets converted on the date of the transaction, and that is a separate valuation from the year-end figure. QDAV will value the conversion date and the December 31 date as distinct dates in the same engagement when both are needed.</p>`,
  },
  {
    q: 'Do you value an in-kind distribution the same way?',
    a: `<p>The distribution date is valued on its own terms, using the same documentation and methodology standard. What the distribution means for tax is a question for your CPA or attorney.</p>`,
  },
  {
    q: 'Can you coordinate directly with the custodian or my advisor?',
    a: `<p>Yes. QDAV will deliver in the format the custodian requests and will speak with your CPA, attorney, or custodian. The engagement, the fee, and the signed opinion remain between QDAV and the account holder.</p>`,
  },
];

export const sdiraYearEnd = {
  path: '/self-directed-ira-crypto-valuation/',
  activePath: '/self-directed-ira-crypto-valuation/',
  title: 'Crypto IRA Valuation | Year-End FMV for Form 5498',
  description:
    'Year-end fair market value for self-directed IRAs holding Bitcoin and crypto: Form 5498 support, Roth conversions, in-kind distributions. USPAP.',
  h1: 'Self-Directed IRA Year-End Crypto Valuation',
  kicker: 'Form 5498, Roth conversions, in-kind distributions',
  lede:
    'A self-directed IRA custodian must report the account&rsquo;s fair market value as of December 31 on Form 5498, and a Roth conversion or an in-kind distribution is measured by the value of the assets moved on the date of the transaction. QDAV produces the annual valuation the custodian files from and a separate value for any conversion or distribution date.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Form 5498, Roth conversions, in-kind distributions</p>
  <h1>Self-Directed IRA Year-End Crypto Valuation</h1>
  <p class="lede">A self-directed IRA custodian must report the account&rsquo;s fair market value as of December 31 on ` + ext('https://www.irs.gov/forms-pubs/about-form-5498', 'Form 5498') + `, and a Roth conversion or an in-kind distribution is measured by the value of the assets moved on the date of the transaction. QDAV produces the annual valuation the custodian files from and a separate value for any conversion or distribution date.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>Why a custodian needs a report and not a price screenshot</h2>
  <p>Custodians are required to report fair market value and are not positioned to determine it for assets a market feed does not price. For a ` + ext('https://www.irs.gov/retirement-plans/retirement-plans-faqs-regarding-iras', 'self-directed IRA') + ` holding Bitcoin, illiquid tokens, or positions that never trade on an open exchange, the custodian needs a value opinion it can rely on. An appraiser&rsquo;s report supplies that, and it is what supports the number if the account is later questioned.</p>

  <h2>What we deliver</h2>
  <ul>
    <li><strong>` + ext('https://appraisalfoundation.org/', 'USPAP-compliant (Standards 7 and 8)') + ` fair market value opinion</strong> as of December 31.</li>
    <li><strong>Position-level schedule</strong> listing each holding, quantity, valuation source, and value, in a format a custodian can file from.</li>
    <li><strong>Separate valuation at the Roth conversion date or in-kind distribution date</strong> where the transaction fell mid-year.</li>
    <li><strong>Methodology documented</strong> with the pricing venue, timestamp, and weighting, so the number is defensible rather than a screenshot.</li>
    <li><strong>Typically delivered in 48 to 72 hours after the signed engagement letter and documents are received</strong>, rush available for year-end and filing deadlines. All 50 states, handled remotely with the custodian and any advisor you name.</li>
  </ul>

  <p class="meta">Related: <a href="/for-cpas/">For CPAs and tax preparers</a> &middot; <a href="/sdira-valuations/">Self-directed IRA valuations</a></p>

  <h2>Questions we are asked</h2>
  ${faqHtml(sdiraFaq)}
  ${SCOPE}
</div></article>
${ctaBand('Need the year-end IRA valuation for the custodian?', 'Send the custodian name, the year-end date, and the holdings. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: sdiraFaq,
  service: {
    name: 'Self-directed IRA cryptocurrency year-end valuation',
    description:
      'Fair market value appraisal of self-directed IRA digital assets at December 31 for Form 5498 reporting, Roth conversions, and in-kind distributions.',
  },
};

/* ------------------------------------------------------ Divorce */
const divorceFaq = [
  {
    q: 'Which date has to be valued?',
    a: `<p>That is set by state law, the court, or the parties&rsquo; agreement, and commonly includes the date of separation, the date of filing, or the date of settlement. QDAV takes the dates from counsel in writing and values each one separately.</p>`,
  },
  {
    q: 'Can you trace coins purchased with marital funds?',
    a: `<p>QDAV documents wallet and exchange activity and the records behind it. Whether a particular asset is marital or separate property is a legal conclusion, and QDAV does not draw it. The report gives counsel the factual basis.</p>`,
  },
  {
    q: 'What if one spouse has not disclosed wallets or exchanges?',
    a: `<p>QDAV values what the record supports and states its assumptions in the report. Where records show an exchange account, QDAV&rsquo;s CAMS-certified on-chain flow analysis can trace transfers out of that known account to help counsel identify unverified addresses for formal discovery. Locating undisclosed assets remains a discovery question for counsel.</p>`,
  },
  {
    q: 'Will you testify?',
    a: `<p>Expert witness testimony is available as a separate engagement and is subject to the court&rsquo;s qualification requirements in the jurisdiction. Report preparation alone is the standard engagement.</p>`,
  },
];

export const divorceValuation = {
  path: '/divorce-crypto-valuation/',
  activePath: '/divorce-crypto-valuation/',
  title: 'Divorce Crypto Valuation | Litigation-Ready USPAP Report',
  description:
    'USPAP crypto and digital asset valuations for divorce: date-specific values, wallet and exchange verification, expert witness readiness. All 50 states.',
  h1: 'Cryptocurrency and Digital Asset Valuation for Divorce',
  kicker: 'Equitable distribution and litigation support',
  lede:
    'Family courts and the parties need a defensible value for digital assets at one or more specific dates, such as the date of separation, filing, or settlement, and often need to understand how assets were acquired and moved. QDAV produces date-specific, USPAP-compliant valuations and litigation-ready reports for family law counsel and their clients.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Equitable distribution and litigation support</p>
  <h1>Cryptocurrency and Digital Asset Valuation for Divorce</h1>
  <p class="lede">Family courts and the parties need a defensible value for ` + ext('https://www.irs.gov/filing/digital-assets', 'digital assets') + ` at one or more specific dates, such as the date of separation, filing, or settlement, and often need to understand how assets were acquired and moved. QDAV produces date-specific, USPAP-compliant valuations and litigation-ready reports for family law counsel and their clients.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>Why date-specific valuation matters</h2>
  <p>Digital assets move in value by the hour, and the difference between one court-selected date and another can be large. A valuation prepared for a date nobody asked about is not useful, and a single undated figure invites challenge.</p>
  <p>QDAV confirms the valuation date or dates in writing before beginning, and each date is valued on its own evidence. The standard of value applied is fair market value as described in ` + ext('https://www.irs.gov/pub/irs-pdf/p561.pdf', 'IRS Publication 561') + `.</p>

  <h2>What we deliver</h2>
  <ul>
    <li><strong>` + ext('https://appraisalfoundation.org/', 'USPAP-compliant (Standards 7 and 8)') + ` valuation</strong> as of each date the court, counsel, or applicable state law identifies.</li>
    <li><strong>Documented price methodology:</strong> principal market, venue, timestamp, exchange spread reconciliation, and any liquidity adjustment supported by evidence.</li>
    <li><strong>Wallet and exchange analysis</strong> that documents transfers, balances, and the records supporting each position, so counsel can see how the value was built.</li>
    <li><strong>Position-level schedule</strong> suitable for exhibits and discovery responses.</li>
    <li><strong>Litigation-ready reporting and expert witness testimony availability,</strong> subject to engagement and the court&rsquo;s qualification requirements. Typically delivered in 48 to 72 hours after the signed engagement letter and documents are received, rush available.</li>
  </ul>

  <p class="meta">Related: <a href="/for-attorneys/">For estate and tax attorneys</a> &middot; <a href="/estate-crypto-appraisal/">Estate and trust appraisals</a></p>

  <h2>Questions we are asked</h2>
  ${faqHtml(divorceFaq)}
  ${SCOPE}
</div></article>
${ctaBand('Need a date-specific valuation for a family law matter?', 'Send the valuation date or dates, the jurisdiction, and the holdings or records available. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: divorceFaq,
  service: {
    name: 'Cryptocurrency valuation for divorce and equitable distribution',
    description:
      'Date-specific USPAP valuation of digital assets for family law matters, with wallet and exchange analysis and litigation-ready reporting.',
  },
};

/* -------------------------------------------- Estate and trust */
const estateFaq = [
  {
    q: 'When does a trustee need an appraisal rather than a price screenshot?',
    a: `<p>When the value affects a tax filing, a distribution, a beneficiary&rsquo;s share, or a court accounting. A screenshot has no date integrity, no venue reconciliation, and no signed opinion, so it is difficult to rely on if a beneficiary or an examiner asks how the number was reached. An appraisal is the documented answer.</p>`,
  },
  {
    q: 'How is a distribution in kind valued?',
    a: `<p>At the date of distribution, using the same methodology standard as any other date. When assets are distributed unequally, or differing assets are distributed to different beneficiaries, values at a common date are what allow an allocation to be tested.</p>`,
  },
  {
    q: 'Can one appraisal serve both the estate tax return and the trust accounting?',
    a: `<p>Sometimes, where the valuation date and the position set match. Date-of-death scope and distribution-date scope are different dates, and each is valued separately and priced separately. QDAV confirms in writing which dates are covered before starting.</p>`,
  },
  {
    q: 'Does the appraisal address the estate&rsquo;s or trustee&rsquo;s legal duties?',
    a: `<p>No. QDAV provides the value opinion only. Questions of fiduciary duty, allocation, and tax treatment belong to the trustee&rsquo;s attorney and CPA.</p>`,
  },
];

export const estateAppraisal = {
  path: '/estate-crypto-appraisal/',
  activePath: '/estate-crypto-appraisal/',
  title: 'Estate and Trust Crypto Appraisal | Probate, Fiduciary',
  description:
    'USPAP cryptocurrency appraisals for probate, trust administration and fiduciary accounting: date-of-death, distribution and in-kind values.',
  h1: 'Estate and Trust Cryptocurrency Appraisal',
  kicker: 'Probate, trust administration, fiduciary accounting',
  lede:
    'Executors, trustees, and their counsel need a defensible value for digital assets held in a probate estate, a revocable or irrevocable trust, or an estate under administration, whether for the estate tax return, a distribution in kind, or a fiduciary accounting. QDAV produces USPAP-compliant appraisals for probate, trust administration, and fiduciary accounting purposes in all 50 states.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Probate, trust administration, fiduciary accounting</p>
  <h1>Estate and Trust Cryptocurrency Appraisal</h1>
  <p class="lede">Executors, trustees, and their counsel need a defensible value for digital assets held in a probate estate, a revocable or irrevocable trust, or an estate under administration, whether for the estate tax return (` + ext('https://www.irs.gov/forms-pubs/about-form-706', 'Form 706') + `), a distribution in kind, or a fiduciary accounting. QDAV produces USPAP-compliant appraisals for probate, trust administration, and fiduciary accounting purposes in all 50 states.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>Why fiduciaries need an independent appraisal</h2>
  <p>A fiduciary is accountable for the value placed on estate and trust assets, and ` + ext('https://www.irs.gov/filing/digital-assets', 'digital assets') + ` are the hardest to substantiate because they have no single public closing price and may sit with several custodians and self-managed wallets. An independent USPAP appraisal is what supports the accounting, the tax return, and a distribution that has to be defensible to beneficiaries.</p>

  <h2>What we deliver</h2>
  <ul>
    <li><strong>` + ext('https://appraisalfoundation.org/', 'USPAP-compliant (Standards 7 and 8)') + ` appraisal</strong> at the date of death, the alternate valuation date under ` + ext('https://www.law.cornell.edu/uscode/text/26/2032', 'IRC § 2032') + `, or the distribution date the fiduciary and counsel specify.</li>
    <li><strong>Valuation of wallets, exchange balances, staking positions, illiquid tokens,</strong> and interests in digital assets held through an entity or trust.</li>
    <li><strong>Documented methodology:</strong> principal market, venue, timestamp, spread reconciliation, and any discount supported by evidence.</li>
    <li><strong>Report structured for probate court filings, fiduciary accountings, and distribution schedules,</strong> with a position-level exhibit counsel can attach.</li>
    <li><strong>Coordination with the trustee&rsquo;s attorney and CPA,</strong> including delivery in the form the court or accountant requires. Typically delivered in 48 to 72 hours after the signed engagement letter and documents are received, rush available.</li>
  </ul>

  <p class="meta">Related: <a href="/for-attorneys/">For estate and tax attorneys</a> &middot; <a href="/date-of-death-bitcoin-valuation/">Date-of-death valuations</a></p>

  <h2>Questions we are asked</h2>
  ${faqHtml(estateFaq)}
  ${SCOPE}
</div></article>
${ctaBand('Need a valuation the court and the beneficiaries can both rely on?', 'Send the instrument, the valuation date or dates, and the holdings or records available. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: estateFaq,
  service: {
    name: 'Estate and trust cryptocurrency appraisal',
    description:
      'USPAP appraisal of digital assets for probate, trust administration, and fiduciary accounting at date of death, distribution, or alternate valuation date.',
  },
};


/* ------------------------------------------------ CP2000 (tax season) */
// Positioning guardrail (Justin, 2026-12-17): QDAV is NOT a transaction
// reconciliation or CSV-cleanup shop. This page is only about the point where a
// CP2000 response needs a defensible fair market value opinion from an
// independent qualified appraiser. Never compete with Koinly, CoinTracker, or a
// CPA's Form 8949 prep.
const cp2000Faq = [
  {
    q: 'Is QDAV going to reconcile my exchange history for the CP2000 response?',
    a: `<p>No. Reconciliation of exchange statements, cost basis, and Form 8949 lines belongs to your CPA or preparer. QDAV supplies one thing: an independent, signed appraisal opinion of fair market value on a stated date, with the evidence and workfile behind it.</p>`,
  },
  {
    q: 'When does a CP2000 response actually need an appraisal?',
    a: `<p>When the disagreement is about what property was worth on a date, or whether a claimed charitable deduction was properly substantiated. Examples include a donated digital asset over $5,000 without a qualified appraisal, a date-of-death value, or an illiquid token that has no exchange price to point at.</p>`,
  },
  {
    q: 'The notice is for a prior tax year. Can you still value that date?',
    a: `<p>Yes, where the evidence exists. A historical valuation is built from the market data, venue records, on-chain balances, and restrictions that applied on the date of value. Where the record is incomplete, the report states the assumption rather than inventing a number.</p>`,
  },
  {
    q: 'Does QDAV respond to the IRS on my behalf?',
    a: `<p>No. QDAV provides the appraisal report only and does not prepare the response, represent the taxpayer, or give tax or legal advice. Your CPA or attorney uses the report as the value evidence in the response they file.</p>`,
  },
];

export const cp2000Valuation = {
  path: '/cp2000-crypto-valuation/',
  activePath: '/cp2000-crypto-valuation/',
  title: 'CP2000 Crypto Valuation | Fair Market Value Evidence',
  description:
    'A CP2000 notice on digital assets can turn on value. Independent USPAP appraisals for illiquid tokens, historical pricing, or charitable deductions.',
  h1: 'An Independent Crypto Valuation for a CP2000 Notice',
  kicker: 'IRS notice response evidence',
  lede:
    'When a CP2000 notice disputes the value of digital assets, the response turns on a defensible fair market value on a specific date. QDAV prepares the independent appraisal report an examiner can follow, signed by a qualified appraiser under Treas. Reg. &sect; 1.170A-17.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">IRS notice response evidence</p>
  <h1>An Independent Crypto Valuation for a CP2000 Notice</h1>
  <p class="lede">When a CP2000 notice disputes the value of digital assets, the response turns on a defensible fair market value on a specific date. QDAV prepares the independent appraisal report an examiner can follow, signed by a qualified appraiser under Treas. Reg. &sect; 1.170A-17.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>What a CP2000 is, and what the response needs</h2>
  <p>The ${ext('https://www.irs.gov/individuals/understanding-your-cp2000-series-notice', 'CP2000 series notice')} is an automated underreporter proposal, not a bill. It compares third-party reported data against the return and proposes a change. Where the difference is about what property was worth on a date, the response has to answer with evidence of value, not an explanation of it.</p>
  <p>That evidence is an appraisal: a signed opinion of fair market value as of a stated date, with the principal market, the price evidence, and the workfile behind it. This page is about that one problem. QDAV does not prepare the response, reconcile exchange histories, or prepare Form 8949 lines.</p>

  <h2>Four situations where a value opinion decides the response</h2>
  <ul>
    <li><strong>A charitable deduction above $5,000 without a qualified appraisal.</strong> ${ext('https://www.law.cornell.edu/uscode/text/26/170', 'IRC &sect; 170(f)(11)')} disallows the deduction unless a qualified appraisal supports the ${ext('https://www.irs.gov/forms-pubs/about-form-8283', 'Form 8283')} Section B claim. A ${ext('https://www.irs.gov/instructions/i8283', 'Form 8283 instructions')} review starts with whether the appraisal exists and meets the rule.</li>
    <li><strong>Illiquid tokens or pre-market assets.</strong> Where no continuous market exists, a screen price is not evidence. The value has to be developed and documented.</li>
    <li><strong>A historical date with no clean price.</strong> Date of death, gift date, or donation date values are reconstructed from the market data and on-chain facts that applied that day.</li>
    <li><strong>Property received rather than sold.</strong> The value of digital assets received as payment, inheritance, or a distribution can be the disputed number.</li>
  </ul>

  <h2>What the appraisal file gives your CPA</h2>
  <ul>
    <li>A narrative report under ${ext('https://appraisalfoundation.org/', 'USPAP Standards 7 and 8')} with an unambiguous opinion of value and date of value.</li>
    <li>A documented methodology: principal market, venue, timestamp, and the price evidence considered and rejected.</li>
    <li>A <a href="/about-appraiser/">redacted sample report</a> your preparer can read before the engagement.</li>
  </ul>

  <h2>What QDAV does and does not do</h2>
  <p>QDAV is an independent appraisal practice. It does not prepare tax returns or the CP2000 response, does not represent the taxpayer before the IRS, and does not rebuild exchange transaction histories or clean up CSV exports. Those are the preparer's tasks. QDAV produces the value opinion and the workfile a preparer or examiner can test. See <a href="/for-cpas/">the page for CPAs and tax preparers</a>, or read the analysis of <a href="/blog/2026-11-27-cp2000-automated-underreporter-form-1099-da-digital-asset-valuation/">CP2000 notices and digital asset valuation</a>.</p>

  <h2>Questions we are asked</h2>
  ${faqHtml(cp2000Faq)}
  ${SCOPE}
</div></article>
${ctaBand('Does the notice turn on a date-specific value?', 'Send the notice date, the tax year, the asset, and the valuation date the notice relies on. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: cp2000Faq,
  service: {
    name: 'CP2000 digital asset valuation evidence',
    description:
      'Independent USPAP appraisal of digital assets as of a specified date for CP2000 notice responses: illiquid tokens, historical pricing, and charitable contribution substantiation.',
  },
};

/* -------------------------------------- Amended return (tax season) */
// Same guardrail: value evidence only, never return preparation or CSV cleanup.
const amendedFaq = [
  {
    q: 'Why would an amended return need an appraisal?',
    a: `<p>When the change depends on the value of digital assets at a stated date, such as a charitable deduction, an inherited position, or property received, the amended return needs defensible evidence of that value. An independent appraisal is that evidence.</p>`,
  },
  {
    q: 'Can a qualified appraisal be obtained after the original return was filed?',
    a: `<p>That depends on the position. For a charitable contribution, the qualified appraisal must generally be signed no earlier than 60 days before the contribution and received before the return (including a properly extended return) is filed. An appraisal obtained later can still support a valuation position, but it is litigation support, not the contemporaneous qualified appraisal. Your CPA should confirm which one the amended filing needs.</p>`,
  },
  {
    q: 'Is QDAV preparing the amended return or the 1040-X?',
    a: `<p>No. QDAV does not prepare returns, does not file amendments, and does not give tax advice. QDAV produces the appraisal report the preparer attaches or relies on.</p>`,
  },
  {
    q: 'What about missing pricing or an illiquid token?',
    a: `<p>That is the case where an independent opinion matters most. The report establishes the date, the principal market where one exists, the evidence used, and any restriction or discount documented rather than assumed.</p>`,
  },
];

export const amendedReturnValuation = {
  path: '/amended-return-crypto-valuation/',
  activePath: '/amended-return-crypto-valuation/',
  title: 'Amended Return Crypto Valuation | Fair Market Value Report',
  description:
    'A Form 1040-X that changes a digital asset value needs a defensible fair market value at the original date. Independent USPAP appraisal by QDAV.',
  h1: 'When an Amended Return Requires a Crypto Valuation',
  kicker: 'Amended filings and value evidence',
  lede:
    'An amended return that changes a digital asset value puts the original date back at issue. QDAV prepares an independent, USPAP-compliant appraisal of the fair market value as of that date, so the amended filing rests on a signed opinion rather than a reconstructed figure.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Amended filings and value evidence</p>
  <h1>When an Amended Return Requires a Crypto Valuation</h1>
  <p class="lede">An amended return that changes a digital asset value puts the original date back at issue. QDAV prepares an independent, USPAP-compliant appraisal of the fair market value as of that date, so the amended filing rests on a signed opinion rather than a reconstructed figure.</p>
  <p class="meta">${TURN} &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>Why an amended filing puts the date back in dispute</h2>
  <p>An amendment filed on a ${ext('https://www.irs.gov/forms-pubs/about-form-1040x', 'Form 1040-X')} invites the examiner to look at the changed item on its own terms. Where the change is a value, the question is what the asset was worth on the original date, not what it is worth now. A number copied from a later price or a portfolio screenshot does not answer that question.</p>

  <h2>Where a value opinion is the missing substantiation</h2>
  <ul>
    <li><strong>A charitable contribution of $5,000 or more.</strong> The deduction requires a qualified appraisal prepared by a qualified appraiser under ${ext('https://www.law.cornell.edu/uscode/text/26/170', 'IRC &sect; 170(f)(11)')}, with the ${ext('https://www.irs.gov/forms-pubs/about-form-8283', 'Form 8283')} Section B attached. The ${ext('https://www.irs.gov/instructions/i8283', 'Form 8283 instructions')} set out the signature and timing rules.</li>
    <li><strong>Inherited or gifted positions.</strong> A value fixed at the date of death or the gift date supports basis and reporting on the amended return. See <a href="/date-of-death-bitcoin-valuation/">date-of-death Bitcoin valuation</a>.</li>
    <li><strong>Illiquid tokens or positions with no clean price.</strong> Where no continuous market exists, the value must be developed, documented, and signed.</li>
    <li><strong>A position that relied on a value at a stated date.</strong> Litigation support, a fiduciary accounting, or a prior filing can be the reason the value is being revisited.</li>
  </ul>

  <h2>Timing, and why the appraisal date matters</h2>
  <p>For a charitable contribution the qualified appraisal has to be signed and dated no earlier than 60 days before the contribution and received before the return, including extensions, is filed. An amended return that adds or repairs that substantiation is a different procedural posture, and the rules do not automatically reset. Your CPA or attorney should confirm what the filing requires. QDAV dates the report accurately and does not backdate one.</p>

  <h2>What QDAV does and does not do</h2>
  <p>QDAV is an independent appraisal practice. It does not prepare the amended return, does not file a Form 1040-X, does not give tax or legal advice, and does not reconcile exchange records or clean up transaction exports. QDAV produces the value opinion and the workfile the preparer relies on. Start with <a href="/for-cpas/">the page for CPAs</a> or the <a href="/form-8283-crypto-appraisal/">Form 8283 crypto appraisal</a> page.</p>

  <h2>Questions we are asked</h2>
  ${faqHtml(amendedFaq)}
  ${SCOPE}
</div></article>
${ctaBand('Does the amended return turn on a value at a past date?', 'Send the tax year, the valuation date, the asset, and the filing type. You get a scope, a fixed fee not tied to the value, and a sample report.')}
`,
  faq: amendedFaq,
  service: {
    name: 'Amended return digital asset valuation',
    description:
      'Independent USPAP appraisal of digital assets as of the original valuation date for amended returns, charitable contribution substantiation, and value-based amended filings.',
  },
};

export const buyerPages = [
  form8283,
  dateOfDeath,
  sdiraYearEnd,
  divorceValuation,
  estateAppraisal,
  cp2000Valuation,
  amendedReturnValuation,
];
