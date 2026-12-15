---
name: legal-accounting-directory-profiles
description: Use when building, claiming, or optimizing a directory profile that puts QDAV in front of attorneys and CPAs. Builds and maintains the directory inventory, drafts compliant profile copy, and verifies each listing is publicly live.
---

# Legal & Accounting Directory Profiles

## Trigger
"Get us listed where attorneys and CPAs actually search for an appraiser."

## Inputs
- `state/directories.json` (inventory: url, tier, claim status, login owner, fields complete, last_verified)
- `appraisals@qdav.mba` mailbox for verification emails (live site publishes this address; verify
  against qdav.mba before use)
- Canonical NAP from qdav.mba footer — copy it exactly, never retype from memory
- Justin's credential string: `Justin Gramke, MBA, CAMS` (verify against /about-appraiser/ before use)

## Procedure
1. **Inventory first.** For each tier, record name, URL, cost, claim path, and whether a QDAV listing
   already exists. Never create a duplicate listing; search the directory for "Qualified Digital
   Asset Valuations" and "qdav" before claiming.
   - Tier 1, attorney-facing expert/referral: JurisPro, ALM Experts (law.com/experts), HG.org,
     Lawyer Legion, Expert Institute, SEAK, Round Table Group, IMS ExpertServices
   - Tier 2, accounting/professional bodies: state CPA society referral lists (start with Michigan),
     cpadirectory.com, NACVA consultant finder, ASA "Find an Appraiser", NAJA
   - Tier 3, citation/entity: Google Business Profile, Bing Places, LinkedIn company page,
     BBB, Yelp, Apple Business Connect
2. **Claim or create**, one directory per pass. Use the shared mailbox; never invent a phone number
   or address. If a field is unknown, leave it blank and log the gap rather than guessing.
3. **Draft copy from the approved block** (below), tailored to that directory's audience and
   character limits. Same core sentence everywhere so entity matching stays clean.
4. **Submit**, then record `submitted_at` and expected review time in `directories.json`.
5. **Re-check weekly** until live; after live, verify quarterly that fields have not decayed.

## Approved copy block
> Qualified Digital Asset Valuations prepares independent, USPAP-compliant appraisal reports for
> cryptocurrency, NFTs, and other digital assets — for estate and probate settlement, charitable
> contribution substantiation, gift and income tax reporting, divorce, and litigation support.
> Reports are prepared to IRS qualified-appraisal standards and are delivered with the workfile
> documentation CPAs and attorneys need for Form 8283, Form 706, and Form 709 filings.

Forbidden strings: `IRS approved`, `IRS certified appraiser`, `guaranteed deduction`, `tax-free`,
`we will value your`, any specific valuation number, any IRS outcome claim, any superlative without
evidence ("#1", "leading", "best").

## Outputs
- `state/directories.json` updated by ID: status, url, live_url, fields_complete[], last_verified
- Profile copy archived to `drafts/directory-<slug>-<date>.md` with the exact text submitted

## Verification
Fetch `live_url` and assert: HTTP 200, business name string present in the HTML, city/state present,
and the profile is not behind a login. A "submitted" status is never reported as done. Log the
fetched byte offset or a grep hit as proof.

## Refuses
- Any profile copy that characterizes tax treatment or promises an IRS outcome
- Inventing reviews, client counts, case results, or credentials
- Creating a listing under a person's name other than Justin's actual credential line
- Paying for a listing without a price check to Justin first (pricing is a stop-and-ask)
