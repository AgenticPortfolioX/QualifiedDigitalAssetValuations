---
title: "Delivery Is the Contribution: How a Year-End Digital Asset Gift Acquires Its Date, the Four Clocks That Date Sets, and Why the Appraisal Must Be Signed Inside the Sixty Days Before It"
date: "2026-12-18"
description: "A digital asset gift counts in the tax year the charity actually receives it and the donor can no longer recall it, not the year the donor decides to give. This analysis works the delivery rule of Treasury Regulation Section 1.170A-1(b) through Londen, Morrison and Estate of Hoensheid, the seven ways a December crypto transfer misses the calendar year, the four clocks the date sets, and the Form 8283 file an attorney or CPA needs without opening a block explorer."
category: "QDAV"
author: "QDAV"
---

# Delivery Is the Contribution

December produces one question the rest of the year does not: will this gift count this year. The client has decided on Monday, the wallet is funded, the charity has said yes, and the preparer has penciled the deduction into a projection. None of that fixes the year. The year is fixed by the moment delivery is effected, and on a ledger that never closes, that moment has to be defined, evidenced, and dated before the clock runs out.

For a stock certificate the rule is more than fifty years old and completely settled. For a digital asset there is no certificate, no transfer agent, and no closing bell, so the same rule has to be carried across by analogy and then proved with records that did not exist when the rule was written. This analysis is written for the attorney, CPA, or fiduciary who has never opened a block explorer. Every term the conclusion depends on is defined before it is used.

## Key Takeaways

- Treasury Regulation Section 1.170A-1(b) provides that a contribution "is made at the time delivery is effected," and Section 1.170A-1(a) makes the date of a pledge irrelevant.
- Delivery means unconditional and beyond the donor's recall. The Tax Court has applied that test to stock certificates in *Londen*, *Morrison*, and *Estate of Hoensheid*, and the reasoning transfers to a wallet the donor can still open.
- For a digital asset, the conservative convention is the first confirmation in a block crediting the charity's address, by a donor who no longer holds the keys.
- The date sets four clocks at once: the tax year, the valuation date, the holding period, and the 60-day window in which a qualified appraisal must be signed.
- A contribution over $5,000 is reported on Form 8283 Section B, box "k," and requires a qualified appraisal; digital assets are not publicly traded securities for Form 8283 purposes.

## Part One: The Rule Is One Sentence From the Regulation

The sentence that decides most December arguments is the first one in [Treasury Regulation Section 1.170A-1(b)](https://www.ecfr.gov/current/title-26/section-1.170A-1):

> Ordinarily, a contribution is made at the time delivery is effected.

The regulation then does what regulations in this area do. It gives examples drawn from the instruments of 1972, and they are all about checks and certificates. An unconditional delivery or mailing of a check that clears in due course is a contribution on the date of delivery or mailing. A properly endorsed stock certificate delivered or mailed to the charity or its agent is a gift on the date of delivery, or the date of mailing if it arrives in the ordinary course of the mails. If the donor instead hands the certificate to his bank or broker as his own agent, or to the issuing corporation or its agent, for transfer into the charity's name, the gift is completed on the date the stock is transferred on the books of the corporation.

Two principles sit under those examples. The first is that the deduction belongs to the year the payment is actually made: [IRC Section 170(a)](https://www.law.cornell.edu/uscode/text/26/170) allows a deduction for contributions "payment of which is made within the taxable year," and Section 1.170A-1(a) adds that the deduction is allowable "irrespective of the method of accounting employed or of the date on which the contribution is pledged." The second is that delivery requires an act that places the property beyond the donor's power to recall. An instruction is not a delivery. A promise to deliver is not a delivery. An agent's receipt of property the donor can still countermand is not a delivery.

The Tax Court has said so three times about shares, in three different chains of custody.

In *Londen v. Commissioner*, 45 T.C. 106 (1965), the donor delivered an executed stock certificate to his agent on December 30, 1959, with instructions to transfer the shares to a charity. The transfer was not effected until January 13, 1960. The court held the gift was not complete until January 13 and was deductible in 1960, stating that the date on which a donor directs his agent to transfer stock to a charity is not determinative of when a gift is complete. Delivery is complete when the stock is actually transferred, "for only then is the stock placed beyond the donor's control."

In *Morrison v. Commissioner*, T.C. Memo. 1987-112, the shares were registered in street name, so no endorsement was required. The donor telephoned her broker on February 12; the broker transferred the shares to the church's account on February 25. The gift was complete, and valued, on February 25, because the donor could have revoked her authorization before the transfer was posted.

In *Estate of Hoensheid v. Commissioner*, T.C. Memo. 2023-34, a Michigan donor testified that he had given shares to a donor-advised fund sponsor's account in June. The consent to assignment allowed him to transfer shares in the future but transferred nothing. The partially completed stock certificate sat on his desk until July, then in his lawyer's office, where his lawyer could have returned it on his instruction. The court found delivery on July 13, not June 11, quoted Michigan law for the rule that delivery must be "unconditional and must place the property within the dominion and control of the donee" and "beyond the power of recall by the donor," and disallowed the deduction for want of a qualified appraisal of a gift of more than $500,000.

Three cases, one test: could the donor still stop it.

## Part Two: What Delivery Means When the Asset Is a Balance on a Ledger

Notice 2014-21 treats convertible virtual currency as property, so Section 170 and the property regulations govern the gift. What changes is the mechanics. There is no certificate to endorse and no corporation's books to be entered. The ledger is the book of record, and the private key is the certificate.

Four terms carry the analysis, and a practitioner who has never opened a block explorer needs all four.

A **wallet** is a pair of cryptographic keys and the addresses derived from them; whoever holds the private key can move what the address holds, and a key held by a custodian is controlled by the custodian. A transaction is **signed** when the holder of the key authorizes the transfer of specific units from one address to another, and **broadcast** when it is sent to the network, which places it in a **mempool**, the waiting room of transactions that have been sent but not yet written down.

A transaction is **confirmed** when a miner or validator writes it into a **block**, the ledger's page. Bitcoin produces a block roughly every ten minutes, Ethereum roughly every twelve seconds, and the block header carries a timestamp in Unix time, which has no time zone, so a file should read it in UTC and state the local time beside it.

The distinction that matters is between the second state and the third. A broadcast transaction that has not been confirmed can be replaced by a second transaction paying a higher fee, if the wallet enabled that option, and it can sit unconfirmed for hours when the network is busy or the fee was set low. A donor whose transaction is still replaceable is a donor who can still recall the transfer, which is the precise question the Tax Court asked about the certificate on the desk in *Hoensheid*. Only at confirmation is the charity's address credited on the ledger and the units no longer at the donor's disposal.

No regulation, revenue ruling, or reported decision fixes the instant for a digital asset. The closest authority is the regulation's branch for property handed to the donor's broker as the donor's agent for transfer into the donee's name: the gift is complete on the date the asset is transferred on the books. On a blockchain the books are the ledger, so the defensible convention is that the contribution is made on the date the transfer is recorded, meaning the date of the block that confirms it. That is a convention, and a QDAV report says so in those words. It is also the only convention that survives the rule the cases actually apply, because it is the first moment at which the donor cannot recall the transfer, and it produces a date that can be proved from the chain rather than asserted from memory.

Two conditions attach to the receiving side.

**The charity must control the wallet.** If the donor is one of two signers on a multisig arrangement, holds a recovery phrase for a wallet opened in the charity's name, or can otherwise move the units back without the charity's participation, the transfer is not beyond recall whatever the ledger shows. The test is whether the charity could move the asset without the donor. A charity that has to ask the donor to approve a transaction does not have dominion and control.

**The charity must accept.** A gift acceptance policy that declines a particular token, a board that has not authorized the account, or an account the charity has not finished opening defeats the delivery regardless of what the chain records. Institutional practice among sponsors and processors now states the same test: a gift is complete when the asset is received and unconditionally removed from the donor's control. That is policy language rather than law, but it is a fair description of the rule the cases apply.

## Part Three: The Delivery Table

The regulation gives two branches, and neither names a digital asset. In practice a crypto gift is delivered in one of seven ways, and each fixes the date differently. The table is the working version of the rule.

| Method | The moment control passes | The record that proves it | Where it fails |
|---|---|---|---|
| Self-custody wallet to the charity's address | First confirmation crediting the charity's address | Transaction id, block height, block timestamp, both addresses, signed transfer instruction | Still unconfirmed at midnight; replacement fee still enabled; wrong address or wrong network |
| Exchange withdrawal to the charity's address | Exchange broadcasts it, and it confirms | Withdrawal confirmation with its reference number, transaction id, account statement | Withdrawal held for review and released in January |
| Exchange internal transfer to the charity's account | Credit to the charity's account on the exchange's books | Platform transfer confirmation, both account statements | Donor initiates on December 30, platform credits January 2 |
| Giving platform or processor acting for the charity | Processor receives it, and the donor cannot recall it | Processor receipt, transaction id, and the charity's own acknowledgment | Receipt issued by the platform, not the donee; platform holds the asset in its own name |
| Donor-advised fund sponsor | Sponsor or its custodian credits the fund | Sponsor's acknowledgment, which is the donee's | Sponsor's year-end cut-off for the asset; no acceptance of that token |
| NFT | Transfer of the token id recorded to the charity's wallet | Contract address, token id, transaction id, proof the wallet is the charity's | Listed on a marketplace rather than transferred; a pledge recorded as a donation |
| Staked or locked position | Exit and withdrawal to the donor, then transfer of the units; or a gift of the withdrawal claim itself | Validator exit record, unbonding record, transfer records | Unbonding queue crosses December 31; withdrawal address is fixed to the donor's |

Three of the seven produce most of the failures.

The **exchange withdrawal** is the one that looks safest and is not. The donor sees a pending withdrawal in an app and treats the gift as done. The exchange has not broadcast anything yet, and exchanges review withdrawals, sometimes for a day or more, especially for a first withdrawal to a new address. *Londen* covers this exactly: an instruction to the intermediary on December 30 that produces a transfer on January 13 is a January gift.

The **giving platform receipt** is the second. A processor that accepts crypto on a charity's behalf is the charity's agent, and delivery to an agent is delivery, but the record that substantiates the gift is the acknowledgment from the donee organization, not the platform's email. If the platform is holding the asset in its own name while the donor has not yet been debited, nothing has moved.

The **staked position** is the third. Units delegated to a validator cannot be transferred while they are staked. On Ethereum the validator must exit, pass through the exit queue, complete the unbonding period, and withdraw to the address set in the validator's withdrawal credentials. The donor must therefore explain what is being given: the units, once withdrawn and transferred, or a contractual claim against a staking arrangement, which is a different property with a different value and needs its own appraisal. The same question arises for a locked allocation, a vesting schedule, or a bridged position: the gift is of what can actually be transferred on the date.

For a donor-advised fund the analysis is the same as any other donee, with one difference that helps the client: the gift is complete when the sponsor accepts it, and the grant to a public charity can happen years later, with the valuation fixed at the contribution. [Our analysis of donor-advised funds and charitable remainder trusts](/blog/2026-09-18-digital-assets-donor-advised-funds-charitable-remainder-trusts-qualified-appraisal/) sets out how the sponsor's role changes the signature and the reporting.

## Part Four: The Four Clocks the Date Sets

One confirmation date starts four separate clocks, and they have to agree. A file in which the transfer, the appraisal, the acknowledgment, and the holding schedule point at different dates is a file that invites the examiner to pick the least favorable one.

| Clock | The rule | What a slip costs |
|---|---|---|
| Tax year | Section 170(a) allows the deduction for the taxable year of payment; Section 1.170A-1(a) ignores the pledge date | The year's deduction is gone, and the gift competes for the next year's contribution base |
| Valuation date | Treas. Reg. Section 1.170A-17(a)(5)(ii): the valuation effective date is the date of contribution | The appraisal values the wrong date, or has to be re-dated |
| Holding period | IRC Section 1222(3): long-term only if held more than one year | Short-term units deduct basis, not fair market value, under Section 170(e)(1)(A) |
| Appraisal window | Treas. Reg. Section 1.170A-17(a)(4): signed no earlier than 60 days before the contribution | An October appraisal cannot support a December 31 gift |

**The tax year.** A contribution of appreciated digital assets held more than a year is capital gain property, deductible at fair market value up to 30 percent of the contribution base under Section 170(b)(1)(C)(i), with the excess carried forward to each of the five succeeding years under Section 170(b)(1)(C)(ii). Those limits are computed on the contribution base of the year in which the contribution is made, which is the point most year-end projections miss. The 0.5 percent floor under Section 170(b)(1)(I) is also a per-year amount, and a floor amount is carried forward under Section 170(d)(1)(C) only from a year in which a percentage ceiling is exceeded. The 2/37 limitation of Section 68 then caps the benefit in the top bracket at about 35 cents per dollar. Both were worked through in the analysis of private foundation contributions and need no second derivation here; what matters today is that every one of those numbers belongs to the year the gift lands.

**The valuation date.** Fair market value is the price at which property would change hands between a willing buyer and a willing seller, neither under compulsion, both having reasonable knowledge of relevant facts. On a market that trades around the clock, that standard attaches to a moment, not a day. A 5 percent move on a $3.8 million position is $190,000 of deduction and about $66,500 of federal tax at the margin. The donor does not get to choose the better of two prices, and the price the charity later receives when it liquidates is irrelevant.

**The holding period.** Section 1222(3) defines long-term as held for more than one year, and the holding period runs from the day after acquisition through the day of disposition. Units acquired on December 31, 2025 are exactly one year old on December 31, 2026, which is not more than one year; the first day they are long-term is January 1, 2027. A gift of short-term units is a gift of ordinary income property, and Section 170(e)(1)(A) reduces the deduction by the amount that would not have been long-term capital gain, which for practical purposes is the whole of the appreciation. A client sitting on a December 2025 purchase should wait a few days rather than give away the step-up in value.

**The appraisal window.** Under Section 1.170A-17(a)(4), a qualified appraisal must be signed and dated by the qualified appraiser no earlier than 60 days before the date of contribution, and the donor must receive it before the due date of the return claiming the deduction, including extensions, or before the date an amended return is filed if the deduction is first claimed there. Under Section 1.170A-17(a)(5)(ii), an appraisal dated on or after the contribution must use the contribution date as its valuation effective date; an appraisal dated before the contribution must have an effective date no earlier than 60 days before it. Sixty days before December 31, 2026 is November 1, 2026. An appraisal signed in October is not a qualified appraisal for that gift, however sound its analysis. The ordering discipline is set out in [the appraisal intake file analysis](/blog/2026-11-03-digital-asset-appraisal-intake-file-attorneys-cpas/).

## Part Five: A Worked Year-End, With a Confirmation That Slips

The client has held 40 bitcoin since 2021 with an aggregate basis of $760,000. On December 31, 2026 the position is worth $3,800,000 at $95,000 per coin. Adjusted gross income is $2,000,000 and the donor itemizes and gives nothing else. The only question is whether the transfer confirms on December 31 or on January 2.

| Item | Confirmed December 31, 2026 | Confirmed January 2, 2027 |
|---|---|---|
| Deduction year | 2026 | 2027 |
| Valuation date | December 31, 2026 | January 2, 2027 |
| Year-one ceiling (30% of contribution base) | $600,000 | 30% of the 2027 contribution base |
| 0.5% floor absorbed | First $10,000 of the gift | In the 2027 year |
| Effective federal value of year one, at 35 cents | About $210,000 | None in 2026 |
| Carryover | $3,200,000 to 2027 through 2031 | Into 2028 through 2032 |
| Capacity at $2,000,000 of AGI over six years | $3,600,000 | $3,600,000, against a $3,800,000 gift |

The right-hand column is not a penalty; it is a delay, and a delay has a price. At a steady $2,000,000 of contribution base, six years of 30 percent capacity absorb $3,600,000, so $200,000 of the $3,800,000 is never deducted at value. If adjusted gross income falls in 2027, the shortfall is larger. And every carryover year requires the donor to attach a completed copy of the prior year's Form 8283 and, where an appraisal was required, a copy of the appraisal, which is one more thing that has to be locatable in April 2031.

The arithmetic also explains why a client should not leave the confirmation to chance. The valuation date is not chosen for the client's benefit in either direction. A confirmation that lands on January 2 after a 5 percent fall produces a $190,000 smaller deduction than the one the client priced in December. A confirmation that lands on January 2 after a 5 percent rise produces a larger one, and the client will have the same problem in reverse if the deduction was already spent on a projection.

There is a legitimate right-hand column: a client whose 2027 income will be far higher may prefer the gift in 2027. That is a decision, made on purpose and recorded. What the client should not do is decide on December 30 that the gift is a 2026 gift while the withdrawal sits in a review queue.

## Part Six: Pledges, Conditions, and the Sale Already in Motion

Three other things a December conversation produces, and all three are decided by the same emphasis on actual transfer.

**A pledge is not a payment.** Section 1.170A-1(a) gives the deduction "irrespective of ... the date on which the contribution is pledged," which is a way of saying the pledge date is irrelevant because the pledge itself is not a contribution. A signed letter committing five bitcoin to the campaign is a promise to make a gift. It becomes a deduction when the bitcoin moves.

**A promissory note is not a contribution.** [Publication 526](https://www.irs.gov/publications/p526) states the rule plainly: a note delivered to a charity is not a contribution until the payments on the note are made. The same publication treats options the same way, and for a conditional gift it provides that a contribution which depends on a future act or event is not deductible unless there is only a negligible chance the event will not happen, and that a contribution which could be undone by a later act or event is not deductible unless there is only a negligible chance it will be undone. A gift conditioned on the charity reaching a fundraising goal is the textbook conditional gift.

**The charity must take it.** Gift acceptance is not a formality. A board that has not authorized holding digital assets, a custodian that will not open the account, or a policy that refuses a particular token means the asset has no donee, and a transfer to an address the charity does not control is not a gift to the charity.

**The sale already in motion.** The assignment of income doctrine sits beside the delivery rule, and *Estate of Hoensheid* is now the reference. The donor there transferred shares two days before the closing of a sale to a third party. Because the price and the buyer were already fixed, the court held that the donor's right to the proceeds had become fixed before the gift, that the donor recognized the gain, and that the deduction was separately lost for want of a qualified appraisal. The standard the court applied is that a donor must bear at least some risk at the time of contribution that the sale will not close. A client with a signed term sheet, a buyer in the wings, or a token unlock with a buyer already identified should treat the gift as too late for that transaction. A charity that liquidates immediately after receiving a genuine gift is a different matter; the charity is tax-exempt, and its own decision to sell does not reach back to the donor.

## Part Seven: The Paper Follows the Date

Every record in the file is dated, and the dates have to agree with the transfer. Under the IRS Section 170 substantiation regime, three documents do the load-bearing work.

**The acknowledgment.** For a contribution of $250 or more, Section 170(f)(8)(A) allows no deduction unless the donor substantiates it with a contemporaneous written acknowledgment from the donee. Section 170(f)(8)(B) requires the acknowledgment to state the amount of cash and a description, but not the value, of any property contributed, whether the donee provided goods or services in exchange, and a description and good-faith estimate of the value of anything it did provide. Section 170(f)(8)(C) defines contemporaneous as obtained on or before the earlier of the date the return is filed or the due date, including extensions. A crypto acknowledgment should identify the asset by name and quantity, state the date the charity received it, and record the transaction id if the charity will include it. It should not state a value, because the donee's acknowledgment is not a valuation and a number in it creates no protection.

**Form 8283.** A noncash contribution over $500 is reported on [Form 8283](https://www.irs.gov/forms-pubs/about-form-8283). The form has two sections, and the placement matters: Section A is for publicly traded securities in any amount and for contributions of $5,000 or less per item or group of similar items; Section B is for everything else. The [Instructions for Form 8283](https://www.irs.gov/instructions/i8283) (Rev. December 2025) put digital assets at Section B, Part I, line 2, box "k," and define a digital asset as any digital representation of value recorded on a cryptographically secured distributed ledger. Publication 526 (2025) states the point a client will otherwise contest: "Digital assets are not publicly traded securities for the purposes of Form 8283, unless the digital asset is publicly traded stock or indebtedness." The Section A shortcut is not available for bitcoin, ether, a stable coin, or an NFT.

**The appraisal.** For a contribution of property over $5,000, Section 170(f)(11)(C) requires the donor to obtain a qualified appraisal and attach the information the Secretary requires. For a deduction over $500,000, Section 170(f)(11)(D) requires the qualified appraisal itself to be attached to the return. The appraiser signs Part IV, the declaration of appraiser, and certifies the independence and fitness required by Treas. Reg. Section 1.170A-17(b). The donee signs Part V, the acknowledgment of the charity, which confirms receipt and does not agree with the value. A file in which the charity's signature appears in Part IV is a file that will be restated.

**The appraisal does not yield to an exchange price.** [Chief Counsel Advice 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf) addressed a donor who claimed $10,000 for cryptocurrency based on the exchange price at the time of the donation and never obtained an appraisal. IRS counsel concluded the appraisal was required and that the reasonable cause exception did not apply, because the reasonable cause provision was not intended to give taxpayers a choice about whether to obtain a qualified appraisal. For a digital asset gifted in December, that means the appraisal is not a document to order after the CPA discovers it is missing.

**The carryover year.** The instructions require a donor claiming a carried-over noncash contribution to attach a completed copy of the Form 8283 from the prior year and, where an appraisal was required, a copy of the appraisal. A file assembled in December 2026 that cannot produce the appraisal again in 2029 has not finished the job.

## Part Eight: The December Checklist

The sequence below is written from the perspective of the person who has to tell the client whether 2026 is still available.

| Date | Step | Why it is on this date |
|---|---|---|
| By December 18 | Pull the lots and acquisition dates; build the holding-period schedule; confirm the recipient will accept the asset and obtain its receiving address | Short-term units deduct basis, and the lot determines the deduction before anything moves |
| By December 18 | Engage the appraiser; confirm the contribution date the report will use | The report cannot be signed earlier than 60 days before the gift; a December 31 gift opens the window on November 1 |
| December 22 to 23 | Begin any validator exit or unbonding; confirm whether a locked or vesting position can be assigned at all | The exit queue and unbonding period are not under the donor's control |
| December 26 to 29 | If the donor will not self-custody, submit the exchange withdrawal | Withdrawals are reviewed; a request on December 30 may not be broadcast until January |
| December 30 | Send from self-custody with a fee adequate for the next block or two; do not use a replacement-enabled transaction | A transaction that can be replaced is a transfer the donor can still recall |
| December 31, before noon Eastern | Verify the confirmation, record the block height and timestamp, and have the charity confirm receipt in writing the same day | The date is set at confirmation, and the Eastern-time day is what the donor's return reflects |
| January 2 to 15 | Obtain the acknowledgment if it was not issued with the receipt; order the appraisal if the appraiser was not already engaged | The acknowledgment may be obtained after year-end but must be held by the earlier of filing or the due date |

The appraisal deadline runs from the gift, not the calendar year. An appraiser engaged on December 28 cannot sign a qualified report before the gift with a value not yet fixed; the workable answer is a report dated on or after December 31, with the contribution date as its valuation effective date. And the acknowledgment is the donee's document: the donor may ask that the date of receipt and the transaction id be included, but the recipient's own gift acceptance process sets its form.

## Frequently Asked Questions

### What date is a cryptocurrency donation considered made for tax purposes?

The date delivery is effected. Treas. Reg. Section 1.170A-1(b) sets that rule, and the Tax Court applies it by asking when the property passed beyond the donor's power to recall. For a digital asset the conservative convention is the date of the block that confirms the transfer to an address the charity controls, recorded in UTC and stated in the donor's local time. The report, the acknowledgment, and the Form 8283 should all reflect that one date.

### Does a crypto donation count in 2026 if it is broadcast December 31 but confirms January 1?

Not on a conservative file. The transaction is still unconfirmed at midnight, may still be replaceable, and the charity's address is not yet credited on the ledger. No regulation or decision fixes the moment, so the question should never be the one that decides the year. Send earlier, set an adequate fee, and confirm before the end of the day.

### Is a pledge of bitcoin deductible?

No. Section 1.170A-1(a) provides that the deduction is allowed irrespective of the date on which the contribution is pledged, because the pledge is not a contribution at all. The deduction arrives when the bitcoin is delivered and the charity has control of it. The same rule applies to a promissory note, which Publication 526 treats as a contribution only as its payments are made.

### What date should the qualified appraisal use for a year-end crypto gift?

The date of contribution. Under Treas. Reg. Section 1.170A-17(a)(5)(ii) an appraisal dated on or after the contribution uses the contribution date as its valuation effective date, and an appraisal dated earlier must have an effective date no earlier than 60 days before the contribution. The report must also be signed no earlier than 60 days before the gift, which for a December 31, 2026 contribution means November 1 or later.

### Does the charity's acknowledgment fix the date of the gift?

No. The acknowledgment is evidence of receipt, not the operative fact. The operative fact is delivery. A carefully worded acknowledgment that states a date of receipt the transfer records contradict will not move the date, and an acknowledgment with the wrong date is a defect in the file rather than a correction of it.

### Can a client donate crypto to a charity before a sale the client has already arranged?

Only with care. Under the assignment of income doctrine, a donor must bear at least some risk at the time of contribution that the sale will not close. In *Estate of Hoensheid* the donor gave shares two days before a closing at a fixed price, and the court held that the right to the proceeds had been fixed before the gift, so the donor recognized the gain. A charity that decides on its own to liquidate after receiving an unconditional gift presents no such issue.

## Conclusion: The Date Is a Document, Not a Decision

A year-end digital asset gift succeeds or fails on a single fact that most clients believe they control and do not: the moment the asset left their control. The regulation has said since 1972 that a contribution is made when delivery is effected, and the Tax Court has spent sixty years asking whether the donor could still stop it. A ledger does not change that question. It only changes where the answer is written, and a file that can produce a transaction id, a block height, a timestamp, and a charity that holds the keys has answered it.

The consequences compound. The tax year fixes the contribution base the 30 percent ceiling is computed on. The valuation date fixes the number the deduction is measured by on a market that moves every hour. The holding period decides whether the client deducts fair market value or basis. And the 60-day appraisal window means that a gift made on December 31 has already opened and closed a window the donor may not know exists. None of that can be repaired in April.

QDAV prepares USPAP-compliant contribution-date determinations for gifts of digital assets under USPAP Standards 9 and 10, dated to the confirmation and supported by defensible data drawn from the venues where the position could actually have been sold at the size held. For firms with a December gift in progress, [the QDAV page for CPAs and tax preparers](/for-cpas/) sets out what the engagement needs and when to start it. The office can be reached at (248) 313-8955 or appraisals@qdav.mba.
