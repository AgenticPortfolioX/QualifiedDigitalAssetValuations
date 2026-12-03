---
name: referral-partner-content
description: Use when producing co-marketing assets for warm CPA and attorney partners - webinars, CPE outlines, one-pagers, checklists, guest pieces. Ships partner-ready drafts, never under Justin's byline without his sign-off.
---

# Referral Partner Content

## Trigger
"Build the CPE webinar deck" / "we need a one-pager for estate attorneys" / "the partner asked for a checklist."

## Inputs
- Partner record from `state/targets.json` (type, seniority, audience, what they asked for)
- Approved copy block from `legal-accounting-directory-profiles`
- Prior assets in `assets/` — reuse structure, never invent new claims
- Firm facts verified on qdav.mba (methodology page, /about-appraiser/)

## Asset types (pick one per request, do not bundle)
1. **CPE / webinar outline** — 45 min: 5 min scope, 20 min "what a defensible crypto valuation
   contains", 15 min case patterns (anonymized), 5 min Q&A. Learning objectives phrased as the
   attendee's job, not our service. No tax advice in the objectives.
2. **CPA one-pager** — the file-documentation view: what arrives, what it satisfies, what the CPA
   still owns. One page, one column, no logos from other firms.
3. **Attorney checklist** — probate and discovery: date-of-value determination, custody and exchange
   records, wallet attribution, valuation date vs. transfer date, what to request in discovery.
   Checklist language, no legal conclusions.
4. **Guest piece / byline** — 700–900 words, one argument, sourced. Byline is Justin's; draft only.

## Procedure
1. Confirm the audience and the single question the asset answers. If it answers two, split it.
2. Draft from the approved copy block; every regulated sentence traces back to it.
3. Anonymize all case material: no client names, no wallet addresses, no token amounts that could
   identify a matter, no dates that match a public filing.
4. Mark the file `DRAFT — pending Justin review` in the header and in the filename prefix.
5. Deliver to `assets/<partner-slug>/` and hand Justin a 3-line summary: audience, the one claim,
   what he needs to approve.
6. After his sign-off, publish or send, then log the asset against the partner record.

## Content rules
- The appraiser's lane only: independence, methodology, documentation, date-of-value discipline.
  Never the filing position, never the deduction, never the legal effect.
- Every statistic cites a primary source and a date. No statistic, no sentence.
- No competitor comparisons by name. No "better than", no "most firms don't".
- No promise of acceptance by the IRS or any court.
- Plain language over jargon; define USPAP and qualified appraisal on first use, every time.

## Outputs
- `assets/<partner-slug>/<type>-<date>.md` (and `.docx`/`.pdf` only when the partner asked)
- Partner record updated: asset type, delivered_at, approved_at, follow-up date

## Verification
Re-read the finished asset against the refuses list line by line before delivery. Then confirm the
file opens and the word/page count matches the format spec above. A deck that overruns its slot is
not done.

## Refuses
- Anything published under Justin's name or credential without his explicit sign-off
- Tax, legal, or valuation opinions in any asset
- Client-identifying detail in any form
- Co-branding that implies the partner endorses a tax position
