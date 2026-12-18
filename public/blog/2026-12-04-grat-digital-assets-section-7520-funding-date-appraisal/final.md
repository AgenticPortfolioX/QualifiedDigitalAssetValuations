---
title: "The Hurdle Is Now 6.0 Percent: How a Grantor Retained Annuity Trust Funded With Digital Assets Is Valued, Why the Funding-Date Appraisal Decides Whether the Annuity Qualifies, and What the 2021 Chief Counsel Advice Warns About a Stale Number"
date: "2026-12-04"
description: "A GRAT funded with bitcoin or another digital asset is a valuation problem before it is an estate planning technique. This analysis sets out the Section 7520 rate that fixes the annuity, the funding-date appraisal that fixes the gift, the in-kind payment mechanics that keep the annuity qualified, and the disclosure rule that decides whether the IRS can reopen the return."
category: "QDAV"
author: "QDAV"
---

# The Hurdle Is Now 6.0 Percent

A grantor retained annuity trust is not a tax election. It is a purchase of time at a fixed price. The grantor hands an asset to an irrevocable trust, takes back a fixed annuity for a stated term, and whatever the trust is worth when the term ends passes to the family. The price is the Section 7520 rate, published monthly by the Internal Revenue Service. The quantity of time is the term. Everything else in the structure is machinery for fixing one number: the fair market value of the property on the day it went in.

For a client holding a concentrated position in bitcoin or a token that has done what bitcoin did, the GRAT remains the only transfer technique that moves appreciation without spending lifetime exemption. It also fails quietly. A GRAT funded on the wrong value, supported by the wrong document, or administered by a trustee who pays the annuity with the trust's own promissory note does not produce a small adjustment on audit. It produces a gift of the entire contribution, because Section 2702 values a retained interest that is not qualified at zero.

This analysis is written for the attorney, CPA, or fiduciary reviewing the structure who has never opened a block explorer, and it defines every term the conclusion depends on.

## Key Takeaways

- The Section 7520 rate for December 2026 is **6.0 percent** (Rev. Rul. 2026-24). That is the annual return the trust must beat before a dollar reaches the remainder beneficiaries.
- Under IRC Section 2702, a retained interest that is not a qualified annuity interest is valued at zero, and the entire transfer becomes a taxable gift.
- The gift is the funding-date fair market value minus the present value of the retained annuity. The funding-date value is the entering number for the whole structure, not a supporting exhibit.
- An annuity stated as a fixed percentage of the initial value "as finally determined for federal tax purposes," with the adjustment clause Treas. Reg. Section 25.2702-3(b)(2) requires, stays proportional if the Service revalues the asset. A stated dollar annuity does not.
- Form 8283 does not apply to a GRAT. Adequate disclosure under Treas. Reg. Section 301.6501(c)-1(f) does, and a Section 2702 transfer that is not adequately shown leaves the assessment period open indefinitely under IRC Section 6501(c)(9).

## Part One: What the Statute Actually Permits

Section 2702 applies when a grantor transfers property to a trust, retains an interest, and the remainder passes to a member of the grantor's family. The statute does not ask whether the retained interest is valuable. It asks whether it is qualified. If it is not a qualified interest, Section 2702(a)(2)(A) values it at zero, which makes the gift the full value of what went into the trust. If it is qualified, Section 2702(a)(2)(B) values it actuarially under Section 7520, and the gift is whatever is left.

A qualified annuity interest, under Section 2702(b)(1), is the right to receive fixed amounts payable not less frequently than annually. Treas. Reg. Section 25.2702-3 converts that sentence into conditions the document must satisfy. The annuity must be an irrevocable right to a fixed amount, payable at least annually. It may be stated as a dollar amount, or as a fixed fraction or percentage of the initial fair market value of the property transferred, "as finally determined for federal tax purposes." Each year's payment may exceed the prior year's by no more than 20 percent, and no payment may be satisfied with a note, another debt instrument, or an option. Additional contributions are prohibited outright. The interest must function exclusively as a qualified interest from creation, and no one other than the grantor may receive a distribution during the term.

The zeroed-out GRAT uses these rules to their limit. The annuity is set so its present value equals the value contributed, leaving a taxable gift of approximately nothing. The Tax Court upheld the design in *Walton v. Commissioner*, 115 T.C. 589 (2000), and the Service acquiesced. Most drafters leave a small positive gift rather than an exact zero, to avoid an argument about substance, and file a [Form 709](https://www.irs.gov/forms-pubs/about-form-709) reporting it.

Three consequences matter for a [digital asset](https://www.irs.gov/filing/digital-assets) holder.

A GRAT is a grantor trust for income tax purposes under Sections 671 through 679. The grantor pays the tax on trust income, including staking rewards and airdrops that land in the trust, and that payment is itself a further transfer to the remainder beneficiaries that consumes no exemption.

A GRAT is not a vehicle for the generation-skipping transfer tax. Because the trust returns to the grantor's estate if the grantor dies during the term, the term is an estate tax inclusion period under Section 2642(f), and no GST exemption may be allocated until it closes. Part Seven treats this.

And a GRAT does not spend exemption, which is why it survives changes in the exemption. The 2026 federal estate, gift, and GST exemption is $15 million per person under the One Big Beautiful Bill Act, Public Law 119-21, made permanent and indexed for inflation from 2027. Clients above that line, and clients who own property in a state that imposes its own estate tax, still need to move appreciation out of the estate. The GRAT does that without asking the client to bet exemption on a volatile asset's current price.

## Part Two: The Rate, and Why 6.0 Percent Is a Different Conversation

Section 7520 sets the rate at 120 percent of the applicable federal mid-term rate for the month of the valuation date, rounded to the nearest two-tenths of one percent. For December 2026 the unrounded figure is 5.91 percent and the rate is 6.0 percent, in Rev. Rul. 2026-24. November 2026 was 6.2 percent (Rev. Rul. 2026-21). October was 5.6 percent. January 2026 was 4.6 percent.

The rate for the month of funding is the rate that applies. A family GRAT has no election to reach back: Section 7520(a) permits the two-month lookback only where a charitable deduction is allowable for part of the transfer, which a GRAT to children is not. If funding slips from November to December, the hurdle changes and the annuity must be recomputed before the document is signed.

The hurdle is easier to see in dollars. For a zeroed-out term-of-years annuity paid annually, the required payment is the funding value divided by the present value factor for the term at the rate. At 6.0 percent:

| Term | Present value factor | Annuity as % of initial value | Annual payment on $1,000,000 | Annual payment on $3,000,000 |
|---|---|---|---|---|
| 2 years | 1.8334 | 54.54% | $545,437 | $1,636,311 |
| 3 years | 2.6730 | 37.41% | $374,110 | $1,122,329 |
| 5 years | 4.2124 | 23.74% | $237,396 | $712,189 |
| 10 years | 7.3601 | 13.59% | $135,868 | $407,604 |

Read the two-year row against January's rate. At 4.6 percent, the same $3,000,000 funded into a two-year zeroed-out GRAT required an annuity of $1,604,276. At 6.0 percent it requires $1,636,311. The annual difference of $32,035 looks small. The difference that matters is the return the trust must earn. At 4.6 percent, the trust had to compound at 4.6 percent to leave anything. At 6.0 percent it must compound at 6.0 percent, and its payments total $3,272,622 over two years, 9.1 percent more than the $3,000,000 that funded it.

That is why the rate conversation in late 2026 is not the conversation of 2021, when the figure sat under two percent. A higher rate does not make a GRAT useless for a volatile asset; it narrows the room between a good outcome and no outcome, which is why the accuracy of the funding value matters more than it did.

## Part Three: The Arithmetic of the Gift, Worked

The gift is the fair market value of the property transferred, less the present value of the retained annuity, less the present value of any remainder retained by the grantor. In a zeroed-out GRAT the last two terms are constructed to consume the first, so the gift is nominal. In one line:

**Gift = FMV on the funding date − present value of the annuity − present value of any retained remainder**

Take a grantor who funds a two-year zeroed-out GRAT with $3,000,000 of bitcoin in December 2026, at 6.0 percent, with the annuity payable annually in kind. The annuity is $1,636,311 a year. Over two years the trust distributes $3,272,622 of value. What happens next depends on what the bitcoin does.

If the trust earns exactly 6.0 percent a year, the payments exhaust it and nothing passes. The family receives nothing, the grantor is made whole, and the only cost is drafting, administration, and the appraisal.

If the position rises 40 percent in year one and is flat in year two, the trust holds $4,200,000, pays $1,636,311, holds $2,563,689, pays the second annuity, and leaves $927,378 to the remainder beneficiaries — outside the estate, having consumed no exemption.

If the position falls 40 percent in year one, the trust holds $1,800,000, pays $1,636,311, and holds $163,689. It cannot pay the second annuity. The trust is exhausted, the GRAT ends with nothing for the remainder beneficiaries, and the grantor has received back roughly what was contributed, less costs.

That asymmetry is why the technique suits volatile assets. The downside is bounded by the costs of a structure that returns the asset; the upside is uncapped and passes outside the estate. Because the trust pays in kind, a drawdown means handing back a larger quantity of coin to satisfy a fixed dollar obligation, which is why some drafters fund a small cash reserve at inception, since additional contributions are barred later.

The planning response to the asymmetry is the rolling GRAT: a series of short two-year trusts, each funded with the annuity payments returned by the last. A single 100 percent year inside a two-year window can move more value than a decade of steady growth in a long trust, and a failed window costs only its own costs.

## Part Four: The Funding-Date Value Decides Whether the Annuity Qualifies

Everything above rests on one number the client will believe is obvious and that is not: the fair market value of the digital asset on the funding date.

Drafters take one of two routes, and the route determines what happens when the Service disagrees.

**A stated dollar annuity.** The document fixes the annual payment at, say, $1,636,311. If the Service later determines the contributed bitcoin was worth $3,600,000 rather than $3,000,000, the annuity that was zeroed out at the reported value is now too small relative to the real value. The gift is larger than reported, and a worse argument becomes available: that the retained interest was never a qualified annuity interest, because it did not function exclusively as one from creation, as Treas. Reg. Section 25.2702-3(d)(1) requires.

**A percentage annuity with an adjustment clause.** The document fixes the payment at 54.54 percent of the initial fair market value "as finally determined for federal tax purposes." Treas. Reg. Section 25.2702-3(b)(1)(ii)(B) permits that formulation, and Section 25.2702-3(b)(2) requires provisions meeting Treas. Reg. Section 1.664-2(a)(1)(iii) for adjusting the annuity if the initial value is later determined to be incorrect. If the Service revalues upward, the annuity rises with it, every payment is adjusted, and the gift stays where it was intended to be.

For an asset whose price is contested by design, the second route is the only defensible one. It also creates the obligation that makes the appraisal load-bearing: the adjustment only works if the file contains a value, a method, and a date, because the annuity cannot be recalculated against a number nobody can reconstruct.

Chief Counsel Advice 202152018 is the reference for doing it the other way. A company founder received five merger offers, and three days later created a two-year GRAT funded with company stock. The funding value came from an appraisal prepared roughly seven months earlier for a different purpose, a Section 409A valuation. The eventual tender price was nearly three times that figure. IRS counsel concluded the annuity, keyed to the stale value, was less than 34 cents on the dollar of what it should have been, that the grantor had not retained a qualified annuity interest, and that under Section 2702(a)(2)(A) the retained interest was valued at zero, making the entire transfer a gift. Chief Counsel Advice is not precedent, but it is how an examiner reads a file: a valuation prepared for another purpose, at another time, is not a funding-date appraisal.

Digital assets produce a specific version of that error. The client's evidence of value is a portfolio screen, a month-end custodian statement, or an exchange balance. Each is a figure produced by an intermediary, for a different purpose, at a different time, using a method the client cannot describe. Worse, on a market that trades continuously across dozens of venues there is no single price on the funding date: there is a distribution of prices, and the client will remember the highest one. The appraisal exists to fix one number, at one moment, on a stated basis, and to record the alternatives considered and rejected.

Two conditions attach to the funding itself. The appraiser must be independent: not the donor, not the donee, not a family member of either, and not an employee of either, as Treas. Reg. Section 301.6501(c)-1(f)(3)(i)(C) requires. And the funding should not occur after a transaction has effectively fixed the value. The founder funded three days after the offers arrived; a holder who funds the week a token lists on a major venue, or after announcing a sale of a large position, presents the same file.

## Part Five: What a Funding-Date Digital Asset Appraisal Has to Contain

A [qualified appraisal](https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFRcc67ec453a5e514/section-1.170A-17) of a digital asset is not a price print with a signature. Under [USPAP](https://appraisalfoundation.org/) Standards 9 and 10, the appraiser develops and reports an opinion of value with a defined subject, a defined date, a defined standard, and a stated basis for the conclusion. For a GRAT funding, the report must contain the following.

**The identity of the property.** A digital asset is identified by its network and, for a token, its contract address, not by a ticker symbol, since two tokens can share one. The report states the network, the contract address, the units, and the custody venue holding them at transfer.

**The valuation date, with a time and time zone.** A market with no closing bell has no closing price. The report fixes a date, a time, and a time zone, and states why that moment was chosen, typically the time the transfer was executed or settled. The transfer record and the appraisal must agree on it. A daily close is not sufficient, and neither is an average across a day when the price moved 20 percent inside it.

**The standard and the premise.** Fair market value is the price at which property would change hands between a willing buyer and a willing seller, neither under compulsion, both having reasonable knowledge of relevant facts, as Treas. Reg. Section 25.2512-1 states for gift tax and Section 20.2031-1(b) for estates. The premise is the property as actually held, in the quantity transferred, with any restriction attached at that moment.

**The principal market.** The report names the venue or venues where the units could actually have been sold at the size held, and explains the choice. A large position in a thin token is not sold at the price printed on a screen; the executable price at size is the evidence that matters. Our analysis of [the five tiers of price evidence under Treasury Regulation Section 20.2031-2](/blog/2026-11-20-price-evidence-hierarchy-valuation-date-principal-market/) sets out how that hierarchy applies to a twenty-four-hour market, and a funding report should read the same way.

**The price evidence, and the evidence rejected.** Executed trades on the named venue at or near the relevant size, order book depth, and the spread between venues are the core. Screenshots, index prints, and aggregator prices are secondary at best. The report records what was considered and why alternatives were not used, which is what lets a reviewer replicate the reasoning rather than accept the number.

**The adjustments, disclosed.** Withdrawal limits, a bridged position, a locked or vesting allocation, a transfer restriction, or a staking arrangement that encumbers the units all change what a willing buyer would pay. If a discount is taken, the report describes and supports it; if none is taken, the report says why the restriction did not matter.

**The conclusion, certification, and appraiser's qualifications.** The report states the value, the appraiser's certification and independence, and the appraiser's background, experience, education, and professional memberships, which Treas. Reg. Section 301.6501(c)-1(f)(3)(i) requires when an appraisal is submitted in lieu of the detailed method statement.

One boundary matters for anyone who has handled charitable gifts: [Form 8283](https://www.irs.gov/forms-pubs/about-form-8283) is a charitable substantiation form, it has no application to a transfer to a GRAT, and a client who has donated digital assets and recognizes the Section B routine should not expect the same paperwork.

## Part Six: Administering an Annuity Payable in Bitcoin

The trust document may permit the annuity to be satisfied in cash, in kind, or both. In-kind satisfaction is normal for a trust whose only asset is a volatile coin, and the regulation contemplates it. What the regulation forbids is satisfaction with the trust's own paper: Section 25.2702-3(b)(1)(i) provides that issuing a note, another debt instrument, an option, or a similar arrangement in satisfaction of the annuity does not constitute payment at all.

Five administrative rules follow, and each is a place where a well-drafted trust can still fail.

**Value on the date of distribution.** An in-kind payment of $1,636,311 requires transferring whatever quantity of the coin was worth that amount on the day of the transfer. That is a second valuation on a second date, and it belongs in the file. A trustee who transfers "about 40 coins" because that was the ratio at funding has not documented the payment.

**The 105-day window.** If the annuity is payable on the anniversary of the trust's creation, Section 25.2702-3(b)(4) treats a payment made within 105 days after the anniversary as timely. If it is payable on the trust's taxable year, the payment is due by the due date of the trust's return for that year, without extensions.

**The 20 percent ceiling.** Each year's payment may exceed the prior year's by no more than 20 percent, whether stated as a dollar figure or a percentage. A document that back-loads a large final payment fails to that extent.

**No additional contributions.** Section 25.2702-3(b)(5) requires the trust to prohibit additional contributions, and a grantor who sends more coin to cover a shortfall has made a contribution the trust was required to forbid.

**The power of substitution.** A trust that gives the grantor a nonfiduciary power to reacquire trust property by substituting other property of equivalent value is a grantor trust under Section 675(4)(C). The power has a second use here: after a sharp appreciation, the grantor can substitute cash or a stable asset for the appreciated coin, locking the gain inside the trust and protecting the remainder from a reversal; after a drawdown, the same power can restore the trust's ability to pay its annuity. Every substitution must be for equivalent value, documented, and supported by a valuation on the exchange date.

Two custody points finish the administration. The trust must actually hold the asset, which means the units move to a wallet controlled by the trustee and the grantor does not retain unilateral control of the keys; a grantor who keeps the seed phrase and describes the trust as holding the coin invites an argument that the transfer was incomplete and that Sections 2036 or 2038 pull the property back. And the transfer record must show what the trust received, net of network fees, because the appraisal values what arrived, not what left the exchange.

## Part Seven: The Failure Modes

**Death during the term.** If the grantor dies before the term ends, Section 2036(a)(1) brings the trust back into the gross estate, because the retained annuity ran for a period that did not end before death. The funding appraisal does not help: the estate needs a date-of-death fair market value and, if the alternate valuation date is elected, a second one six months later. Terms are set to a period the grantor can reasonably expect to survive, which is why two years is the common choice.

**The generation-skipping tax.** The term is an estate tax inclusion period under Section 2642(f), and no GST exemption may be allocated while it runs. When the period closes, the allocation uses the value at that time under Treas. Reg. Section 26.2642-2(a)(1), so the appreciation the GRAT produced is what consumes exemption. A GRAT is an estate tax technique, not a GST technique, and a plan that needs both should separate them.

**A hard fork.** A chain split produces two assets where the trust held one. The trust owns both unless the document says otherwise, and the new asset must be identified and valued if the remainder is to be reported accurately.

**Airdrops and staking rewards.** Because the trust is a grantor trust, income accruing inside it is taxed to the grantor, and the assets themselves pass with the remainder. Receiving them is not a prohibited additional contribution, because the grantor did not contribute them.

## Part Eight: The File the Attorney and CPA Assemble

The appraisal is one document in a set, and the set is what an examiner reads. The following should exist before the first annuity payment is due.

| Item | Why it matters | Who produces it |
|---|---|---|
| Trust instrument and annuity schedule | Establishes the qualified annuity interest and the adjustment mechanism required by Section 25.2702-3 | Drafting attorney |
| Executed funding record with date, time, units, and network fees | Ties the appraisal to the property the trust actually received | Grantor, trustee, or custodian |
| Funding-date appraisal with a USPAP 9 and 10 report | Fixes the initial value and supports the percentage annuity | Qualified appraiser |
| Section 7520 rate for the funding month | Fixes the annuity and the gift computation | IRS revenue ruling for the month |
| Grantor's basis and acquisition records | Needed for the gift tax return and the grantor trust reporting that follows | Grantor and CPA |
| Form 709 with the adequate disclosure statement | Starts the assessment period and reports the remainder gift | CPA |
| Annuity payment ledger with date-of-distribution values | Proves each payment was timely, complete, and correctly valued | Trustee |
| Substitution records, if the power is used | Supports equivalence and the valuation on the exchange date | Trustee and appraiser |

The disclosure item matters more than it usually receives: the penalty for getting it wrong is not a penalty but the absence of any deadline.

Form 709 is due April 15 of the year after the gift, extendable to October 15. Reporting the transfer starts the three-year assessment period only if the transfer is adequately disclosed. Treas. Reg. Section 301.6501(c)-1(f)(2) sets out what that requires: a description of the transferred property and any consideration received; the identity of and relationship between the transferor and each transferee; if the transfer is in trust, the trust's identification number and a description of its terms or a copy of the instrument; a detailed description of the method used to determine fair market value, including the data used, any restrictions considered, and any discounts claimed; and a statement of any position taken contrary to published guidance. Section 301.6501(c)-1(f)(3) allows an appraisal to be submitted in lieu of the method statement, provided the appraiser meets the independence and qualification requirements and the report contains the required elements.

For a digital asset, the method description in (f)(2)(iv) has no comfortable shortcut. The regulation's safe harbor is written for an interest actively traded on an established exchange, identified by a CUSIP and valued at the mean between the highest and lowest quoted selling prices on the valuation date. A token traded around the clock on venues that publish no closing price does not fit that sentence. The practical route is the full method description plus a compliant appraisal, which is why the funding report has to be written to be attached rather than summarized.

Then there is the provision that gives the exercise its edge. Section 6501(c)(9) provides that if a transfer subject to Section 2701 or Section 2702 is not adequately shown on the return, any tax on the transfer may be assessed at any time, and Treas. Reg. Section 301.6501(c)-1(e) says the same. A GRAT is a Section 2702 transfer. A GRAT reported with a number and no method was not adequately shown, and the Service is not limited to three years or six. The discipline that substantiates a gift is the same discipline set out in [our analysis of Form 709 reporting for digital asset gifts](/blog/2026-07-24-irs-form-709-gift-tax-digital-assets-crypto-valuation/) — except that here the cost of an incomplete file is an open statute rather than a disallowed deduction.

## Part Nine: When to Call the Appraiser

The engagement begins before the funding date. A retrospective appraisal is possible, but the trade data, venue records, custody statement, and transfer confirmation are cheaper and stronger when gathered at the time. Budget two to three weeks: the report must be effective as of the funding date, and the document must state the annuity before signature. Insist on fee independence, since an appraiser compensated on a contingency tied to the value concluded is not independent under the regulation or under USPAP, and ask for a schedule the CPA can attach without redaction.

For a fiduciary or tax adviser assembling a first digital asset GRAT, the sequence is: fix the rate for the funding month, draft the percentage annuity with the adjustment clause, engage the appraiser for the funding date, execute the transfer to the trustee's wallet, record what arrived, and file the return with the appraisal attached. The order matters. Reversing any two of those steps is how a structure designed to be zero becomes a gift of the whole.

For counsel who needs the valuation dated and documented before signature, [QDAV's attorneys and CPAs page](/for-attorneys/) sets out the engagement path.

## Frequently Asked Questions

### Does a GRAT funded with cryptocurrency need a qualified appraisal?

Yes, as a practical matter and usually as a documentary one. Section 2702 does not name an appraisal, but the gift is computed from the funding-date fair market value, and the percentage annuity with the adjustment clause depends on that value being stated and defensible. Without a funding-date appraisal the file contains a number without a method, which is the fact pattern that keeps the assessment period open under Section 6501(c)(9).

### What is the Section 7520 rate for December 2026?

6.0 percent, under Rev. Rul. 2026-24. November 2026 was 6.2 percent under Rev. Rul. 2026-21, October was 5.6 percent, and January 2026 was 4.6 percent. The rate for the month of funding is the one that applies, and a family GRAT cannot elect an earlier month.

### Can a GRAT annuity be paid in bitcoin?

Yes. The regulations permit in-kind satisfaction, and a trust holding only a digital asset will normally pay that way. The payment cannot be satisfied with the trust's own note, option, or similar instrument; the units distributed must be valued on the date of distribution; the payment must be made within 105 days after the anniversary date if the annuity runs on that basis; and no year's payment may exceed the prior year's by more than 20 percent.

### What happens if the IRS values the funding assets higher than reported?

If the annuity is stated as a percentage of the initial value as finally determined for federal tax purposes, with the adjustment clause the regulation requires, the annuity rises with the revaluation and the gift stays near zero. If the annuity is a fixed dollar amount, the gift increases by the difference, and the Service may also argue that the retained interest was never qualified — the position IRS counsel took in Chief Counsel Advice 202152018, where the retained interest was valued at zero and the entire transfer became a gift.

### What happens to a GRAT if the grantor dies during the term?

The trust is included in the gross estate under Section 2036(a)(1), because the grantor retained the right to the annuity for a period that did not end before death. The estate then needs a date-of-death fair market value of the assets, and an alternate valuation analysis if Section 2032 is elected. The intended transfer does not happen, which is why the term is set to a period the grantor can reasonably expect to survive.

### Can GST exemption be allocated to a GRAT?

Not during the term. The term is an estate tax inclusion period under Section 2642(f), and no allocation may be made until it closes. When it does close, the allocation uses the value at that time, so the appreciation the GRAT produced is what consumes the exemption. A GRAT is an estate tax technique; a plan that needs generation-skipping tax efficiency should use a different vehicle for that portion.

## Conclusion: The Number Is the Structure

A GRAT funded with a digital asset is often described as a bet on volatility. It is more accurately a bet on documentation. The rate is published, the statute is settled, and the annuity arithmetic is mechanical. What is not mechanical is the value of a position on a market that never closes, held in a wallet the client controls, reported to the trust on a screenshot. Every downstream number — the gift, the annuity, the payments, the remainder, and the exposure if the grantor dies during the term — is derived from that one determination.

At 6.0 percent the margin is thinner than it was in 2021, and a two-year zeroed-out GRAT on a $3,000,000 position must return more than $3,272,622 before anything passes. Getting the funding value right, dating it to a moment, stating the annuity as a percentage with the adjustment clause, and attaching a USPAP-compliant report to the return is what makes the structure behave the way the illustration promised. Getting it wrong does not produce a small correction. It produces a gift of the entire contribution, and an assessment period that never closes.

QDAV prepares funding-date and date-of-death determinations for grantor retained annuity trusts, intentionally defective grantor trusts, and direct gifts of digital assets under USPAP Standards 9 and 10, with fee independence and a report built to be attached to the return. The engagement begins with the funding date and works backward.
