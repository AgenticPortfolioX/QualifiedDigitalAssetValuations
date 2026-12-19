// The four B2B conversion and authority pages. Each export is a pure data
// object: metadata, body HTML, and the FAQ pairs that also feed FAQPage JSON-LD.
import { CFG, BASE, bookingUrl, esc } from './site.mjs';

export function faqHtml(items) {
  return `<div class="faq">${items
    .map((f) => `<details><summary>${f.q}</summary><div class="a">${f.a}</div></details>`)
    .join('\n')}</div>`;
}

export function faqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q.replace(/<[^>]+>/g, ''),
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

export function ext(url, label) {
  return `<a href="${url}" rel="noopener" target="_blank">${label}</a>`;
}

export function ctaBand(headline, copy, primary = '/quote/') {
  const bUrl = bookingUrl();
  return `<section class="cta-band"><div class="wrap">
  <h2>${headline}</h2>
  <p>${copy}</p>
  <div class="btn-row">
    <a class="btn" href="${primary}">Request a quote</a>
    ${bUrl ? `<a class="btn ghost" href="${bUrl}" rel="noopener" target="_blank" onclick="gtag('event','booking_click',{'method':'cal_com','url':'${bUrl}'})">Book a 15-minute consult</a>` : ''}
    <a class="btn ghost" href="mailto:${esc(CFG.email)}?subject=Appraisal%20question">Email the firm</a>
  </div>
  <p class="meta" style="color:#8e99a6;font-size:13.5px;margin:16px 0 0">${CFG.phoneDisplay} &middot; ${CFG.address.city}, ${CFG.address.region}</p>
</div></section>`;
}

/* ------------------------------------------------------------------ CPAs */
const cpasFaq = [
  {
    q: 'My client wants to donate crypto worth more than $5,000. What do I actually need in the file?',
    a: `<p>A qualified appraisal prepared by a qualified appraiser, and a Form 8283 with Section B completed and Part IV signed by that appraiser. The appraisal must value the property as of the date of the contribution, use a defensible method, and carry the appraiser's declaration. Exchange exports, portfolio screenshots, and price-tracker printouts do not satisfy the requirement.</p>`,
  },
  {
    q: 'Can I sign the appraisal myself as the tax preparer?',
    a: `<p>You should not. Treas. Reg. § 1.170A-17 requires an independent qualified appraiser who is not the donor, the donee, or a party to the transaction, and whose compensation is not contingent on the value concluded. Signing Part IV also puts the appraiser's declaration, and the IRC § 6695A penalty exposure that comes with it, on the signer. A preparer engaged by the donor for the return is the wrong party to carry that role.</p>`,
  },
  {
    q: 'Do I have to work with the client&rsquo;s wallet or a blockchain explorer?',
    a: `<p>No. We take the intake directly from the client or from you, verify custody and quantity from public ledger data, and send back a finished report plus the signed Form 8283 Section B. You never need a node, an explorer, or an export tool. If the client cannot produce transaction data, we reconstruct what we can from the chain and document what remains a representation.</p>`,
  },
  {
    q: 'What if the prior-year basis is a mess?',
    a: `<p>That is a reconstruction, not an appraisal, and it is priced and scoped separately. We rebuild acquisition history from exchange statements, on-chain transfers, and the client&rsquo;s records, then reconcile it to the returns filed. Where the evidence does not support a number, the report says so rather than rounding to a plausible figure.</p>`,
  },
  {
    q: 'The client already has a CP2000. Is an appraisal still useful?',
    a: `<p>Usually, yes, and sometimes it is the only thing that closes it. The notice turns on a difference between reported and third-party numbers; the response has to answer that difference with evidence. A valuation report establishes fair market value on the relevant date, and a basis reconstruction addresses the omission or basis mismatch. We do not prepare the response or represent the client, but we produce the record the response rests on.</p>`,
  },
  {
    q: 'How fast can you turn a report around, and what does it cost?',
    a: `<p>Reports are typically delivered in 48 to 72 hours after the signed engagement letter and documents are received; rush delivery is available for filing deadlines. Fees are fixed per engagement and are never contingent on the value concluded, because a contingent fee disqualifies the appraisal.</p>`,
  },
];

export const forCpas = {
  path: '/for-cpas/',
  activePath: '/for-cpas/',
  title: 'Crypto Appraisal for CPAs | Form 8283 Section B Support',
  description:
    'Qualified crypto appraisals for Form 8283 gifts over $5,000, 1099-DA basis gaps and CP2000 defense. An independent appraiser signs Part IV, not your firm.',
  h1: 'The digital asset file your CPA practice can hand to an examiner',
  kicker: 'For CPAs, EAs, and tax preparers',
  lede:
    'A client holds crypto, donates it, and the return now needs a qualified appraisal your firm is not positioned to sign. QDAV produces the report, completes Form 8283 Section B, and signs Part IV as the qualified appraiser.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">For CPAs, EAs, and tax preparers</p>
  <h1>The digital asset file your CPA practice can hand to an examiner</h1>
  <p class="lede">A client holds crypto, donates it, and the return now needs a qualified appraisal your firm is not positioned to sign. QDAV produces the report, completes Form 8283 Section B, and signs Part IV as the qualified appraiser.</p>
  <p class="meta">Fixed fee &middot; typically delivered in 48 to 72 hours after the signed engagement letter and documents are received &middot; <a href="/about-appraiser/">Credentials and methodology</a></p>
</div></section>

<article><div class="prose">
  <h2>Three files that land on a CPA&rsquo;s desk</h2>
  <p>Digital assets do not create many new tax problems. They create three specific ones, and each of them ends in the same place: a number that has to be defensible on a date.</p>

  <div class="grid-3">
    <div class="service-card"><h3>Donation over $5,000</h3><p>The client donated bitcoin or tokens to a charity and wants the deduction. The return needs a qualified appraisal and a ` + ext('https://www.irs.gov/forms-pubs/about-form-8283', 'Form 8283') + ` Section B that an examiner will accept.</p></div>
    <div class="service-card"><h3>Basis that does not reconstruct</h3><p>Years of transfers between wallets and exchanges, partial records, and a ` + ext('https://www.irs.gov/forms-pubs/about-form-1099-da', 'Form 1099-DA') + ` that reports proceeds without basis. The return needs a reconstruction that reconciles.</p></div>
    <div class="service-card"><h3>CP2000 or an examination</h3><p>An automated underreporter match or an Information Document Request asks for value and basis. The response needs a record, not an explanation.</p></div>
  </div>

  <h2>Why the preparer should not sign as the appraiser</h2>
  <p>` + ext('https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFRcc67ec453a5e514/section-1.170A-17', 'Treas. Reg. § 1.170A-17') + ` sets out who may prepare a qualified appraisal. The appraiser must be qualified by education and experience in the property type, must not be the donor, the donee, or a party to the transaction, must not be related to any of them, and must not be compensated in a way that depends on the value concluded. The Form 8283 Part IV declaration makes the appraiser attest to exactly those facts.</p>
  <p>Those requirements exist because a valuation signed by someone with a stake in the number is not a valuation. A preparer engaged by the donor to prepare the return, whose engagement renews on the client&rsquo;s satisfaction, is the relationship the independence test is designed to exclude. And the signature is not a formality: ` + ext('https://www.law.cornell.edu/uscode/text/26/6695A', 'IRC § 6695A') + ` imposes a penalty on an appraiser who prepares an appraisal that results in a substantial or gross valuation misstatement. Whoever signs Part IV carries that exposure personally and professionally.</p>

  <div class="callout">
    <p><strong>What that means in practice.</strong> Your firm stays the preparer. QDAV is the independent appraiser, signs Part IV, and stands behind the opinion. The return is stronger because two independent parties touched it, and your file has an appraisal that was not written by the person being paid to reach a number.</p>
  </div>

  <h2>What QDAV delivers</h2>
  <ul>
    <li><strong>A narrative appraisal report</strong> under USPAP Standards 7 and 8, stating the date of value, the rights appraised, the standard of value, the approach applied, the market evidence, and the reasoning that connects them.</li>
    <li><strong>Form 8283 Section B, Part I fields and Part IV signature</strong>, completed so the preparer is not transcribing appraisal language into a form.</li>
    <li><strong>A workfile</strong> containing the archived market snapshots, the ledger evidence, the retrieval timestamps, and the engagement terms, retained under the USPAP Record Keeping Rule.</li>
    <li><strong>A defensible date of value</strong>, tied to the transfer itself rather than to the date the client got around to calling.</li>
  </ul>

  <h2>See one before you send one</h2>
  <p>CPAs rarely refer an appraiser whose work product they have never read. A redacted fifteen-page sample of a completed qualified appraisal is published here — the engagement terms, the scope of work, the price evidence, the Form 8283 Section B fields, and the appraiser's declaration, with the parties removed.</p>
  <p><a href="/about-appraiser/QDAV-Sample-USPAP-Crypto-Appraisal.pdf"><strong>Download the redacted sample qualified appraisal (PDF, 15 pages)</strong></a> &middot; <a href="/about-appraiser/">Credentials and methodology behind it</a></p>

  <h2>What you never have to do</h2>
  <p>No wallet connection, no seed phrase, no node, no block explorer, no CSV cleanup, and no crypto vocabulary you have to learn in order to review the work. The report is written for a reader who knows tax law and does not know what a mempool is. If a term matters to the conclusion, it is defined in the report.</p>

  <h2>How the engagement runs</h2>
  <ol>
    <li><strong>Intake.</strong> You or the client provide the asset, the quantity, the transfer date, and the destination organization. We confirm scope and fix the fee in an engagement letter.</li>
    <li><strong>Verification.</strong> We verify quantity and custody from public ledger data at a bounded block height, using two independent sources, and confirm the transfer to the donee.</li>
    <li><strong>Valuation.</strong> We build the unit value from the primary active marketplace, test it against the cross-venue range, and document any discount decision rather than omitting it.</li>
    <li><strong>Report and signature.</strong> The report is issued with Form 8283 prepared for signature. Reports are typically delivered in 48 to 72 hours after the signed engagement letter and documents are received.</li>
  </ol>

  <h2>Where the risk actually sits</h2>
  <p>A charitable deduction of digital assets is examined on two facts: whether the property was valued on the right date by a qualified appraiser, and whether the value claimed is supportable. The first is procedural and binary. The second is where penalties live: ` + ext('https://www.law.cornell.edu/uscode/text/26/6662', 'IRC § 6662') + ` treats a claimed value of 150 percent or more of the correct value as a substantial valuation misstatement, and 200 percent or more as gross. A report that documents its evidence is what separates a defensible position from an argument.</p>

  <p class="meta">Related pages: <a href="/form-8283-crypto-appraisal/">Crypto appraisal for IRS Form 8283</a> &middot; <a href="/date-of-death-bitcoin-valuation/">Date-of-death Bitcoin valuation</a></p>

  <h2>Questions CPAs ask</h2>
  ${faqHtml(cpasFaq)}
</div></article>
${ctaBand('Ready to take the appraisal off your desk?', 'Send the asset, the quantity, the transfer date, and the date of value. You will have a fixed fee and a delivery date the same business day.')}
`,
  faq: cpasFaq,
  service: {
    name: 'Digital asset appraisal for CPAs and tax preparers',
    description:
      'Qualified appraisals under Treas. Reg. 1.170A-17 for Form 8283 Section B charitable contributions over $5,000, cost basis reconstruction, and valuation evidence for CP2000 and examination responses.',
  },
};

/* -------------------------------------------------------------- attorneys */
const attorneysFaq = [
  {
    q: 'The estate holds tokens that did not trade on the date of death. How is that valued?',
    a: `<p>By establishing what a willing buyer and willing seller would have paid on that date with reasonable knowledge of the facts. For an illiquid or privately held position we look at the last observable transaction, comparable protocol or token economics, lockup and vesting terms, and any transfer restriction, then apply and document a discount where the evidence supports one. What we do not do is substitute today&rsquo;s price or the price on the day the executor found the wallet.</p>`,
  },
  {
    q: 'Can the same report serve the Form 706 and the probate accounting?',
    a: `<p>Usually, yes, if the date of value and the property interest are the same. The report states its intended use and intended users, so if a court accounting needs a different date or a different interest, that is a separate engagement. We will tell you at intake rather than after delivery.</p>`,
  },
  {
    q: 'What about the alternate valuation date?',
    a: `<p>Available under IRC § 2032 when the election reduces both the gross estate and the estate tax. If the election is made, the valuation must be as of the date six months after death, and the assets that were disposed of in the interim are valued at the disposition price. We value to whichever date the fiduciary elects and say plainly which one the report uses.</p>`,
  },
  {
    q: 'Will the report hold up if the family disputes the value?',
    a: `<p>That is the design goal. The report separates fact from judgment, cites the evidence for every number, states the assumptions the opinion depends on, and keeps a workfile that can be produced. A valuation that cannot explain itself is not defensible in a fiduciary dispute, an audit, or a courtroom.</p>`,
  },
  {
    q: 'Do you provide expert testimony?',
    a: `<p>The report is written to be used by counsel, and the appraiser is available for deposition and testimony under a separate engagement. We do not accept an engagement conditioned on a particular conclusion.</p>`,
  },
];

export const forAttorneys = {
  path: '/for-attorneys/',
  activePath: '/for-attorneys/',
  title: 'Crypto Appraisal for Estates and Divorce | Form 706',
  description:
    'Date-of-death and gift-date crypto valuations for probate, Form 706 and 709, divorce and litigation support. USPAP Standards 7 and 8, all 50 states.',
  h1: 'Date-of-death and gift valuations that survive a fiduciary challenge',
  kicker: 'For estate, trust, and tax attorneys',
  lede:
    'The executor needs a number as of the date of death, on a return that will be examined, for property the family may not fully understand. QDAV builds the record the fiduciary can defend.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">For estate, trust, and tax attorneys</p>
  <h1>Date-of-death and gift valuations that survive a fiduciary challenge</h1>
  <p class="lede">The executor needs a number as of the date of death, on a return that will be examined, for property the family may not fully understand. QDAV builds the record the fiduciary can defend.</p>
  <p class="meta">Form 706 and 709 engagements &middot; illiquid positions &middot; <a href="/about-appraiser/">Appraiser credentials</a></p>
</div></section>

<article><div class="prose">
  <h2>Where digital assets break an estate file</h2>
  <p>The estate tax return wants one number for each asset on one date. Digital assets resist that in three ways: the wallet may hold positions nobody can price, the date of death may fall on a day the market moved violently, and the executor may have no records at all for assets acquired years earlier.</p>
  <p>Each of those is solvable with evidence. None of them is solvable with an assertion.</p>

  <div class="grid-3">
    <div class="service-card"><h3>` + ext('https://www.irs.gov/forms-pubs/about-form-706', 'Form 706') + `, date of death</h3><p>Fair market value as of the date of death under ` + ext('https://www.law.cornell.edu/uscode/text/26/2031', 'IRC § 2031') + `, including historical block-level verification of what the wallet held at that moment.</p></div>
    <div class="service-card"><h3>` + ext('https://www.irs.gov/forms-pubs/about-form-709', 'Form 709') + `, gifts</h3><p>Value as of the gift date for transfers to family trusts, donors-advised funds, and direct gifts, with adequate disclosure in mind.</p></div>
    <div class="service-card"><h3>Alternate valuation</h3><p>Six-month election under ` + ext('https://www.law.cornell.edu/uscode/text/26/2032', 'IRC § 2032') + `, valued to the elected date with interim dispositions handled correctly.</p></div>
  </div>

  <h2>Illiquid positions, handled as what they are</h2>
  <p>Not every token has a continuous market. Locked tokens, unvested grants, private placements, staking positions, LP interests, and NFTs with thin or no comparable sales all require more than a screen price, and several require a documented discount decision. Our approach:</p>
  <ul>
    <li><strong>Establish what trades and what does not.</strong> If the position has an active market, the market approach applies and we say so. If it does not, we do not pretend a screen price is evidence.</li>
    <li><strong>Build from the best available evidence.</strong> Last observable transaction, protocol economics, comparable instruments, redemption terms, and any contractual transfer restriction, each cited.</li>
    <li><strong>Document the discount or the absence of one.</strong> A missing discount is a decision, not an oversight, and the report states the reasoning either way.</li>
    <li><strong>Separate fact from judgment.</strong> Verified on-chain balances are fact. A liquidity discount is judgment, and the report labels it as such.</li>
  </ul>

  <h2>USPAP Standards 7 and 8, and the workfile</h2>
  <p>` + ext('https://appraisalfoundation.org/', 'USPAP Standard 7') + ` governs the development of a personal property appraisal; Standard 8 governs the report. Together they require identifying the client and intended users, stating the intended use and purpose, defining the property interest, selecting and supporting the approach, and disclosing the assumptions the opinion depends on. The Record Keeping Rule requires a workfile that supports the report and is retained for five years after the date of the report, or two years after final disposition of a judicial proceeding in which the appraisal was at issue.</p>
  <p>In a fiduciary matter this matters twice: once at filing, and once when someone asks how the executor arrived at the number.</p>

  <h2>What the fiduciary receives</h2>
  <ul>
    <li>A narrative appraisal report with an unambiguous opinion of value and an unambiguous date of value.</li>
    <li>Historical custody reconstruction: what the decedent controlled, when, and how that was verified.</li>
    <li>A per-position value schedule usable in the 706 or the accounting, with the method identified for each line.</li>
    <li>A stated assumption list, so counsel knows exactly which representations the opinion rests on.</li>
  </ul>

  <div class="callout">
    <p><strong>On the prudent investor rule and the power to adjust.</strong> A trustee who holds a volatile position, or who is asked to make an adjustment between principal and income, needs a defensible value before making the decision. A date-of-death report answers the estate tax question; a current-date engagement answers the fiduciary one. Tell us which question you are answering and we will scope to it.</p>
  </div>

  <h2>Turnaround and scope</h2>
  <p>Reports are typically delivered in 48 to 72 hours after the signed engagement letter and documents are received, with rush delivery for filing deadlines. Multi-account estates and heavy reconstruction take longer and are scoped before the engagement letter is signed. Fees are fixed and never contingent on the value concluded.</p>

  <p class="meta">Related pages: <a href="/estate-crypto-appraisal/">Estate and trust crypto appraisal</a> &middot; <a href="/divorce-crypto-valuation/">Divorce crypto valuation</a> &middot; <a href="/date-of-death-bitcoin-valuation/">Date-of-death Bitcoin valuation</a></p>

  <h2>Questions counsel ask</h2>
  ${faqHtml(attorneysFaq)}
</div></article>
${ctaBand('Send the estate inventory, get a scoped engagement', 'We will confirm what can be verified from the ledger, what has to be reconstructed from records, and what the fee and delivery date are &mdash; before you commit the fiduciary.')}
`,
  faq: attorneysFaq,
  service: {
    name: 'Digital asset estate and gift valuation',
    description:
      'USPAP Standards 7 and 8 valuations of digital assets for Form 706 date-of-death reporting, Form 709 gifts, alternate valuation date elections, probate and trust accountings, and fiduciary disputes.',
  },
};

/* ------------------------------------------------------------------ SDIRA */
const sdiraFaq = [
  {
    q: 'Who actually needs the annual valuation?',
    a: `<p>The custodian has the Form 5498 reporting obligation, and the account holder is the one who gets asked for a number. If the account holds assets the custodian cannot price from a market feed, someone has to produce a supportable fair market value each year. That is the engagement.</p>`,
  },
  {
    q: 'What date does the valuation use?',
    a: `<p>December 31 for the annual Form 5498 reporting year, unless your custodian specifies a different convention. Roth conversions, in-plan events, and distributions use the transaction date, and those are separate engagements even when they fall in the same tax year.</p>`,
  },
  {
    q: 'Does this apply to ordinary bitcoin and ether?',
    a: `<p>Usually not. Custodians can price liquid assets from a market feed, and a formal appraisal adds little. It applies to hard-to-value positions: private placements, pre-launch tokens, SAFTs and SAFE-adjacent interests, locked or vesting tokens, staking and LP positions, and NFTs without a comparable market.</p>`,
  },
  {
    q: 'Does an appraisal fix the RMD problem?',
    a: `<p>It supplies the value the RMD calculation starts from as of the prior year-end. Whether the distribution satisfies the rules depends on the plan terms and the calculation, which is your administrator&rsquo;s and adviser&rsquo;s work. We do not calculate RMDs; we establish the value they use.</p>`,
  },
  {
    q: 'Is the report accepted by custodians?',
    a: `<p>It is written to be, and it is structured so a custodian can file from it: account identification, valuation date, per-position schedule, method statement, and a certification page. If a custodian has a specific template, send it at intake and we will match the fields.</p>`,
  },
];

export const sdiraValuations = {
  path: '/sdira-valuations/',
  activePath: '/sdira-valuations/',
  title: 'Crypto IRA Valuation | Year-End FMV, Self-Directed IRAs',
  description:
    'Annual fair market value for self-directed IRAs holding Bitcoin and crypto: Roth conversions, in-kind distributions, custodian-ready Form 5498 support.',
  h1: 'Annual fair market value for a self-directed IRA, without the custodian chasing you',
  kicker: 'For SDIRA holders, custodians, and their advisers',
  lede:
    'December 31 arrives every year, the custodian needs a value for Form 5498, and the account holds positions no market feed can price. QDAV produces the annual valuation, the Roth conversion value, and the per-position schedule the custodian files from.',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">For SDIRA holders, custodians, and their advisers</p>
  <h1>Annual fair market value for a self-directed IRA, without the custodian chasing you</h1>
  <p class="lede">December 31 arrives every year, the custodian needs a value for Form 5498, and the account holds positions no market feed can price. QDAV produces the annual valuation, the Roth conversion value, and the per-position schedule the custodian files from.</p>
  <p class="meta">Annual engagement &middot; custodian-ready schedule &middot; <a href="/about-appraiser/">Appraiser credentials</a></p>
</div></section>

<article><div class="prose">
  <h2>What the account actually owes the custodian</h2>
  <p>A self-directed IRA custodian reports the account&rsquo;s fair market value on ` + ext('https://www.irs.gov/forms-pubs/about-form-5498', 'Form 5498') + ` each year. For liquid assets that is a data feed. For a private placement, a pre-launch token, a lockup, a staking position, or an NFT with no comparable sale, it is a valuation problem the custodian cannot solve and the account holder cannot ignore.</p>
  <p>The valuation also cascades. It sets the base for ` + ext('https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs', 'required minimum distributions') + ` from the following year, it establishes what moved in a Roth conversion, and it is the number that appears in an examination of the account.</p>

  <h2>Three engagements, distinguished</h2>
  <div class="grid-3">
    <div class="service-card"><h3>Annual FMV</h3><p>December 31 value of each position for Form 5498 reporting. The recurring annual engagement.</p></div>
    <div class="service-card"><h3>Roth conversion</h3><p>Fair market value on the conversion date, per position, for converting in-kind from a traditional to a Roth self-directed account.</p></div>
    <div class="service-card"><h3>Distribution or event</h3><p>Value on the date of an in-kind distribution, a ` + ext('https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-prohibited-transactions', 'prohibited-transaction') + ` review, or a plan event that requires a stated value.</p></div>
  </div>

  <h2>What makes a position hard to value</h2>
  <p>We treat these as distinct problems because they are:</p>
  <ul>
    <li><strong>No continuous market.</strong> A token that trades on one thin venue, or on none, has a price but not necessarily an evidentiary market.</li>
    <li><strong>Contractual restriction.</strong> Lockups, vesting schedules, and transfer restrictions change what a willing buyer would pay, and must be documented rather than assumed away.</li>
    <li><strong>Structural wrap.</strong> A SAFT, a fund interest, an LP unit, or a staking position represents a claim on something, and the valuation has to value the claim rather than a token ticker.</li>
    <li><strong>Illiquidity with a deadline.</strong> An NFT collection with three sales in ninety days can be valued, but not by a screen price.</li>
  </ul>

  <h2>What the custodian receives</h2>
  <ul>
    <li>The account identification and the valuation date, stated once and consistently.</li>
    <li>A per-position schedule with quantity, unit value, and total, so the 5498 lines are not a derivation exercise.</li>
    <li>A method statement for each position: market approach where a market exists, and the specific evidence and discount analysis where it does not.</li>
    <li>A certification page and, where a custodian template exists, the fields matched to it.</li>
  </ul>

  <div class="callout">
    <p><strong>Why not just use last year&rsquo;s number?</strong> Because the account changed, the market changed, and a stale value is the easiest thing for an examiner to unwind. An annual valuation is a fresh narrative for a fresh date, not a copy with a new date on it.</p>
  </div>

  <h2>The annual rhythm</h2>
  <p>Most clients run the engagement in January for the prior December 31 date, which leaves the custodian time to file. Positions are verified from the ledger or the custodian statement, valued to the reporting date, and delivered with the schedule. Clients with multiple accounts or a changing portfolio typically pre-book the recurring engagement so the date does not slip.</p>

  <p class="meta">Related page: <a href="/self-directed-ira-crypto-valuation/">Self-directed IRA year-end crypto valuation</a></p>

  <h2>Questions account holders ask</h2>
  ${faqHtml(sdiraFaq)}
</div></article>
${ctaBand('Book the December 31 valuation', 'Send the custodian, the account type, and the positions held. You will get a fixed annual fee and a delivery date that clears the filing window.')}
`,
  faq: sdiraFaq,
  service: {
    name: 'Self-directed IRA annual valuation',
    description:
      'Annual fair market value appraisals of hard-to-value digital assets held in self-directed IRAs for Form 5498 reporting, plus Roth conversion and in-kind distribution valuations.',
  },
};
