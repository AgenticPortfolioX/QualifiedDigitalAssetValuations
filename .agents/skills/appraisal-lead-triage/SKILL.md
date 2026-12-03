---
name: appraisal-lead-triage
description: Use when an inbound appraisal request, referral, or reply needs scoring and routing. Scores fit 0-10, routes to book / nurture / refer out / decline, and replies without ever quoting a fee or an opinion of value.
---

# Appraisal Lead Triage

## Trigger
A new inquiry, referral intro, or reply lands in appraisals@qdav.mba, LinkedIn, or a directory form.

## Inputs
- The raw inquiry text and headers (never strip the sender domain)
- `state/leads.jsonl` (append-only)
- Service-page map (verified slugs): /for-cpas/, /for-attorneys/, /sdira-valuations/,
  /about-appraiser/, /blog/ — re-check `ls public/` before linking rather than trusting this list

## Score 0–10
| Dimension | Points |
|---|---|
| Purpose is a recognized §170/706/709, probate, divorce, or litigation need | 0–3 |
| Asset is identifiable (chain, token, wallet, exchange, custody, NFT collection) | 0–2 |
| Deadline is real and stated (filing date, court date, closing) | 0–2 |
| Decision-maker or referring professional identified | 0–2 |
| Jurisdiction is US and the engagement is lawful for us to accept | 0–1 |

Routing:
- **8–10 → A: book.** Reply within 2 business hours, offer two concrete slots, cc the referring pro.
- **5–7 → B: qualify.** Ask the three missing facts (purpose, date of value, deadline). No fee talk.
- **3–4 → C: nurture.** Send the relevant one-pager, add to a 30-day follow-up.
- **0–2 → D: decline.** Polite, specific, and refer out if a colleague fits better.

## Procedure
1. Record the inquiry verbatim in `leads.jsonl` with `received_at`, channel, and score breakdown.
2. Reply on the channel it arrived on. Acknowledge, restate the need in their words, ask for the
   missing facts. Never guess a date of value.
3. If A: book the call. Send a calendar hold plus a one-line agenda. Confirm the referring
   professional is copied — referrals that go quiet kill the referral relationship.
4. Log `routed`, then read the record back before reporting the lead as handled.
5. Hand the qualified file to Justin with a 5-line brief: who, purpose, assets, date of value,
   deadline, referrer. That is the boundary — the brief stops there.

## Reply rules
- Never estimate a fee, a range, or "typical cost". Pricing is Justin's call.
- Never estimate a value, a discount, or whether a deduction will hold up.
- Never say "we can get that deducted" or "the IRS will accept". Say: "the report is prepared to
  IRS qualified-appraisal standards; your CPA determines the filing position."
- Never advise on reporting obligations. "That's a question for your CPA or attorney."
- No PII beyond what the engagement requires; never forward wallet addresses or IDs to third parties.

## Outputs
- `leads.jsonl` append: `{id, received_at, channel, score, dims{}, route, reply_sent_at, status}`
- `drafts/lead-<id>-brief.md` — the 5-line handoff to Justin
- If C or B: entry in the 30-day follow-up queue with a reason

## Verification
Count `leads.jsonl` records against the inbox for the period. Every scored lead must have a
`routed` status and a reply timestamp, or an explicit `route: D` with a decline sent. A lead with
no reply is an open incident, not a lead.

## Refuses
- Fee quotes, turnaround promises, or scope commitments
- Any opinion of value, even informal, even "ballpark", even to a CPA
- Tax or legal advice on how to report or deduct
- Accepting an engagement where the purpose or jurisdiction is unclear
